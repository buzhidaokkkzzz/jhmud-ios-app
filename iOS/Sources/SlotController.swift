@preconcurrency import WebKit
import UIKit

/// 一个号位 = 一个 WKWebView + 一份独立数据仓。
/// 一号位用系统默认持久数据仓；二号位起用 nonPersistent 数据仓 + 本地快照（SlotPersistence）。
@MainActor
final class SlotController: NSObject, WKNavigationDelegate, WKUIDelegate {
    let slot: Int
    let webView: WKWebView
    let store: WKWebsiteDataStore
    private weak var model: AppModel?
    private let isIsolated: Bool
    private var retryCount = 0
    private var retryToken = 0

    /// 与安卓 injectAdaptiveViewport 同一段（BaseSlotActivity.java:490）
    private static let viewportScript = """
    (function(){try{var m=document.querySelector('meta[name=viewport]');if(!m){m=document.createElement('meta');m.name='viewport';(document.head||document.documentElement).appendChild(m);}m.content='width=device-width,initial-scale=1,maximum-scale=1,user-scalable=no,viewport-fit=cover';if(document.documentElement)document.documentElement.style.background='#000';if(document.body)document.body.style.background='#000';}catch(e){}})();
    """

    private static let dumpLocalStorageScript = """
    (function(){try{var o={};for(var i=0;i<localStorage.length;i++){var k=localStorage.key(i);o[k]=localStorage.getItem(k);}return JSON.stringify(o);}catch(e){return null;}})()
    """

    init(slot: Int, model: AppModel) {
        let isolated = slot > 1
        let snapshot = isolated ? SlotPersistence.load(slot: slot) : nil

        self.slot = slot
        self.model = model
        self.isIsolated = isolated
        self.store = isolated ? WKWebsiteDataStore.nonPersistent() : WKWebsiteDataStore.default()

        let config = WKWebViewConfiguration()
        config.websiteDataStore = store
        config.defaultWebpagePreferences.allowsContentJavaScript = true
        config.allowsInlineMediaPlayback = true
        config.mediaTypesRequiringUserActionForPlayback = []

        let contentController = WKUserContentController()
        if let snapshot, !snapshot.localStorage.isEmpty {
            Self.installLocalStorageRestore(snapshot.localStorage, into: contentController)
        }
        config.userContentController = contentController

        self.webView = WKWebView(frame: .zero, configuration: config)

        super.init()

        webView.navigationDelegate = self
        webView.uiDelegate = self
        webView.allowsBackForwardNavigationGestures = false
        webView.allowsLinkPreview = false
        webView.scrollView.contentInsetAdjustmentBehavior = .never
        webView.scrollView.keyboardDismissMode = .onDrag
        webView.backgroundColor = .black
        webView.isOpaque = true

        if let snapshot, !snapshot.cookies.isEmpty {
            restoreCookies(snapshot.cookies)
        }
        loadGame()
    }

    // MARK: - 数据仓恢复 / 快照

    /// 二号位起：在页面脚本执行前把上次的 localStorage 写回去（含 zs.license.v1 激活记录）
    private static func installLocalStorageRestore(_ values: [String: String], into controller: WKUserContentController) {
        guard let data = try? JSONSerialization.data(withJSONObject: values),
              let json = String(data: data, encoding: .utf8) else { return }
        let source = """
        (function(){try{if(location.origin==='\(AppModel.gameOrigin)'){var d=\(json);for(var k in d){try{if(!localStorage.getItem(k))localStorage.setItem(k,d[k]);}catch(e){}}}}catch(e){}})();
        """
        controller.addUserScript(WKUserScript(source: source, injectionTime: .atDocumentStart, forMainFrameOnly: true))
    }

    private func restoreCookies(_ records: [CookieRecord]) {
        let cookieStore = store.httpCookieStore
        for record in records {
            var props: [HTTPCookiePropertyKey: Any] = [
                .name: record.name,
                .value: record.value,
                .domain: record.domain,
                .path: record.path,
                .secure: record.secure ? "TRUE" : "FALSE",
            ]
            if let expires = record.expires {
                props[.expires] = Date(timeIntervalSince1970: expires)
            }
            if let cookie = HTTPCookie(properties: props) {
                cookieStore.setCookie(cookie, completionHandler: nil)
            }
        }
    }

    private func readLocalStorage() async -> [String: String]? {
        await withCheckedContinuation { (continuation: CheckedContinuation<[String: String]?, Never>) in
            webView.evaluateJavaScript(Self.dumpLocalStorageScript) { result, _ in
                if let text = result as? String,
                   let data = text.data(using: .utf8),
                   let object = try? JSONSerialization.jsonObject(with: data) as? [String: String] {
                    continuation.resume(returning: object)
                } else {
                    continuation.resume(returning: nil)
                }
            }
        }
    }

    private func readCookies() async -> [CookieRecord] {
        await withCheckedContinuation { (continuation: CheckedContinuation<[CookieRecord], Never>) in
            store.httpCookieStore.getAllCookies { cookies in
                let records = cookies.map {
                    CookieRecord(name: $0.name, value: $0.value, domain: $0.domain, path: $0.path,
                                 expires: $0.expiresDate?.timeIntervalSince1970,
                                 secure: $0.isSecure, httpOnly: $0.isHTTPOnly)
                }
                continuation.resume(returning: records)
            }
        }
    }

    /// 落盘当前号位的 cookie + localStorage。仅二号位起有意义（一号位走系统持久仓）。
    func saveSnapshot(completion: (() -> Void)? = nil) {
        guard isIsolated else {
            completion?()
            return
        }
        Task { @MainActor in
            let local = await readLocalStorage()
            let cookies = await readCookies()
            let existing = SlotPersistence.load(slot: slot)
            let snapshot = SlotSnapshot(
                cookies: cookies.isEmpty ? (existing?.cookies ?? []) : cookies,
                localStorage: local ?? existing?.localStorage ?? [:]
            )
            SlotPersistence.save(snapshot, slot: slot)
            completion?()
        }
    }

    // MARK: - 加载 / 注入

    func reload() {
        retryCount = 0
        retryToken &+= 1
        loadGame()
    }

    private func loadGame() {
        webView.load(URLRequest(url: AppModel.gameURL))
    }

    func destroy() {
        retryToken &+= 1
        webView.stopLoading()
        webView.navigationDelegate = nil
        webView.uiDelegate = nil
        webView.configuration.userContentController.removeAllUserScripts()
        webView.removeFromSuperview()
        if isIsolated {
            store.removeData(ofTypes: WKWebsiteDataStore.allWebsiteDataTypes(),
                             modifiedSince: .distantPast,
                             completionHandler: {})
        }
    }

    private func scheduleRetry() {
        guard retryCount < 5 else { return }
        retryCount += 1
        retryToken &+= 1
        let token = retryToken
        Task { @MainActor [weak self] in
            try? await Task.sleep(nanoseconds: 6_000_000_000)
            guard let self, self.retryToken == token else { return }
            self.loadGame()
        }
    }

    // MARK: - WKNavigationDelegate

    func webView(_ webView: WKWebView, didFinish navigation: WKNavigation!) {
        guard let url = webView.url, url.host?.lowercased() == AppModel.gameHost else { return }
        retryCount = 0
        retryToken &+= 1

        // 1) 视口修正
        webView.evaluateJavaScript(Self.viewportScript, completionHandler: nil)

        // 2) 注入 bot（与安卓 onPageFinished → evaluateJavascript 同一时机）
        let bot = BotInjector.script()
        if !bot.isEmpty {
            webView.evaluateJavaScript(bot, completionHandler: nil)
        }

        // 3) 2 秒后应用内嵌字体（与安卓 injectGameScript 里的 2 秒延时一致）
        Task { @MainActor [weak self] in
            try? await Task.sleep(nanoseconds: 2_000_000_000)
            guard let self, self.webView === webView else { return }
            webView.evaluateJavaScript("window.JH_FONT_SET&&window.JH_FONT_SET(1)", completionHandler: nil)
        }

        // 4) 3 秒后读机器码，供设置页显示 / 重新出激活码
        Task { @MainActor [weak self] in
            try? await Task.sleep(nanoseconds: 3_000_000_000)
            guard let self, self.webView === webView else { return }
            webView.evaluateJavaScript("(window.MUD&&MUD.zongshi&&MUD.zongshi.machineCode)?MUD.zongshi.machineCode():''") { [weak self] result, _ in
                guard let code = result as? String, !code.isEmpty else { return }
                Task { @MainActor in
                    guard let self else { return }
                    self.model?.updateMachineCode(code, slot: self.slot)
                }
            }
        }
    }

    func webView(_ webView: WKWebView, didFail navigation: WKNavigation!, withError error: Error) {
        scheduleRetry()
    }

    func webView(_ webView: WKWebView, didFailProvisionalNavigation navigation: WKNavigation!, withError error: Error) {
        let nsError = error as NSError
        if nsError.domain == NSURLErrorDomain && nsError.code == NSURLErrorCancelled { return }
        scheduleRetry()
    }

    // MARK: - 导航白名单（同安卓 WebSafety）

    private func isAllowed(_ url: URL) -> Bool {
        if url.scheme?.lowercased() == "about" { return true }
        guard let scheme = url.scheme?.lowercased(), scheme == "http" || scheme == "https" else { return false }
        guard url.host?.lowercased() == AppModel.gameHost else { return false }
        return url.user == nil && url.password == nil
    }

    func webView(_ webView: WKWebView, decidePolicyFor navigationAction: WKNavigationAction, decisionHandler: @escaping (WKNavigationActionPolicy) -> Void) {
        guard let url = navigationAction.request.url else {
            decisionHandler(.cancel)
            return
        }
        if isAllowed(url) {
            decisionHandler(.allow)
            return
        }
        if let scheme = url.scheme?.lowercased(), scheme == "http" || scheme == "https" {
            UIApplication.shared.open(url)
        }
        decisionHandler(.cancel)
    }

    /// target="_blank"：站内链接在当前号位打开，站外链接交给 Safari
    func webView(_ webView: WKWebView, createWebViewWith configuration: WKWebViewConfiguration,
                 for navigationAction: WKNavigationAction, windowFeatures: WKWindowFeatures) -> WKWebView? {
        if let url = navigationAction.request.url {
            if isAllowed(url) {
                webView.load(URLRequest(url: url))
            } else if let scheme = url.scheme?.lowercased(), scheme == "http" || scheme == "https" {
                UIApplication.shared.open(url)
            }
        }
        return nil
    }

    // MARK: - JS 弹窗（WKWebView 不实现这三个代理时 alert/confirm/prompt 会被静默吞掉）

    private static func topViewController() -> UIViewController? {
        let scenes = UIApplication.shared.connectedScenes.compactMap { $0 as? UIWindowScene }
        let window = scenes.flatMap { $0.windows }.first { $0.isKeyWindow } ?? scenes.flatMap { $0.windows }.first
        var top = window?.rootViewController
        while let presented = top?.presentedViewController {
            top = presented
        }
        return top
    }

    private func presentAlert(message: String, cancelTitle: String?, completion: @escaping (_ confirmed: Bool) -> Void) {
        guard let presenter = Self.topViewController() else {
            completion(cancelTitle == nil)
            return
        }
        let alert = UIAlertController(title: nil, message: message, preferredStyle: .alert)
        if let cancelTitle {
            alert.addAction(UIAlertAction(title: cancelTitle, style: .cancel) { _ in completion(false) })
        }
        alert.addAction(UIAlertAction(title: "好", style: .default) { _ in completion(true) })
        presenter.present(alert, animated: true)
    }

    private func presentPrompt(message: String, defaultText: String?, completion: @escaping (String?) -> Void) {
        guard let presenter = Self.topViewController() else {
            completion(defaultText)
            return
        }
        let alert = UIAlertController(title: nil, message: message, preferredStyle: .alert)
        alert.addTextField { $0.text = defaultText }
        alert.addAction(UIAlertAction(title: "取消", style: .cancel) { _ in completion(nil) })
        alert.addAction(UIAlertAction(title: "好", style: .default) { [weak alert] _ in
            completion(alert?.textFields?.first?.text)
        })
        presenter.present(alert, animated: true)
    }

    func webView(_ webView: WKWebView, runJavaScriptAlertPanelWithMessage message: String,
                 initiatedByFrame frame: WKFrameInfo, completionHandler: @escaping () -> Void) {
        presentAlert(message: message, cancelTitle: nil) { _ in completionHandler() }
    }

    func webView(_ webView: WKWebView, runJavaScriptConfirmPanelWithMessage message: String,
                 initiatedByFrame frame: WKFrameInfo, completionHandler: @escaping (Bool) -> Void) {
        presentAlert(message: message, cancelTitle: "取消") { confirmed in completionHandler(confirmed) }
    }

    func webView(_ webView: WKWebView, runJavaScriptTextInputPanelWithPrompt prompt: String,
                 defaultText: String?, initiatedByFrame frame: WKFrameInfo, completionHandler: @escaping (String?) -> Void) {
        presentPrompt(message: prompt, defaultText: defaultText) { text in completionHandler(text) }
    }
}
