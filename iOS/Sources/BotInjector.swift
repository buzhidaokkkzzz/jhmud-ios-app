import Foundation

/// 把 Resources/bot.js 变成可直接 evaluateJavaScript 的最终脚本。
///
/// 安卓版靠 `shouldInterceptRequest` 拦截 `https://mud.local/assets/fonts/main.woff2`
/// 返回内置 WOFF2；iOS 的 WKWebView 不能拦截 https 请求，所以这里把 `FONTS.hsr` 里的
/// 远程 url 去掉，并在脚本最前面放 `window.JH_FONT_B64 = {hsr: '<base64>'}`
/// —— 脚本的 `fontUrl()` 会自动回落到 Blob URL（与 v1.68 桌面内联字体同一条路）。
enum BotInjector {
    private static var cached: String?

    static func script() -> String {
        if let cached { return cached }
        guard let botURL = Bundle.main.url(forResource: "bot", withExtension: "js"),
              let raw = try? String(contentsOf: botURL, encoding: .utf8) else {
            cached = ""
            return ""
        }
        var source = raw

        // 1) 去掉 https://mud.local/... 的字体 url（支持单/双引号）
        if let regex = try? NSRegularExpression(pattern: #"url:\s*['"]https://mud\.local/[^'"]*['"]\s*,?\s*"#) {
            let range = NSRange(source.startIndex..., in: source)
            source = regex.stringByReplacingMatches(in: source, range: range, withTemplate: "")
        }

        // 2) 前置内联字体（base64 约 2.7 MB，脚本总长约 3.1 MB）
        if let fontURL = Bundle.main.url(forResource: "honkai-star-rail", withExtension: "woff2"),
           let fontData = try? Data(contentsOf: fontURL) {
            let b64 = fontData.base64EncodedString()
            source = "window.JH_FONT_B64={hsr:'\(b64)'};\n" + source
        }

        cached = source
        return source
    }
}
