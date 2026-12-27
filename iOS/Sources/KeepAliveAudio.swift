import AVFoundation
import UIKit

/// 后台保活（原生层实现，巨魔 / 自签 / 普通签名都能用，不向游戏页注入任何东西）。
///
/// 原理：`UIBackgroundModes = audio` + `AVAudioSession.Category.playback` + 循环播放全 0 的 WAV。
/// 系统把 App 当成"正在放音频"，退后台 / 锁屏后不挂起，进程、WKWebView 与网络连接都继续活着。
/// 配套处理：来电/其它 App 音频打断结束后自动接回，5 秒看门狗发现播放器掉了自动重启。
final class KeepAliveAudio {
    static let shared = KeepAliveAudio()

    private var player: AVAudioPlayer?
    private var watchdog: Timer?
    private var enabled = false
    private(set) var isRunning = false

    private init() {
        let center = NotificationCenter.default
        center.addObserver(self, selector: #selector(onInterruption(_:)),
                           name: AVAudioSession.interruptionNotification, object: nil)
        center.addObserver(self, selector: #selector(onRouteChange(_:)),
                           name: AVAudioSession.routeChangeNotification, object: nil)
        center.addObserver(self, selector: #selector(onMediaServicesReset(_:)),
                           name: AVAudioSession.mediaServicesWereResetNotification, object: nil)
    }

    /// 1 秒 8kHz 16bit 单声道全 0 采样 WAV（约 16 KB）
    static func silentWAV(seconds: Int = 1, sampleRate: Int = 8000) -> Data {
        let channels = 1
        let bitsPerSample = 16
        let byteRate = sampleRate * channels * bitsPerSample / 8
        let blockAlign = channels * bitsPerSample / 8
        let dataSize = byteRate * seconds
        var data = Data()
        func appendASCII(_ s: String) { data.append(contentsOf: Array(s.utf8)) }
        func appendU32(_ v: UInt32) { var x = v.littleEndian; withUnsafeBytes(of: &x) { data.append(contentsOf: $0) } }
        func appendU16(_ v: UInt16) { var x = v.littleEndian; withUnsafeBytes(of: &x) { data.append(contentsOf: $0) } }
        appendASCII("RIFF"); appendU32(UInt32(36 + dataSize)); appendASCII("WAVE")
        appendASCII("fmt "); appendU32(16); appendU16(1); appendU16(UInt16(channels))
        appendU32(UInt32(sampleRate)); appendU32(UInt32(byteRate))
        appendU16(UInt16(blockAlign)); appendU16(UInt16(bitsPerSample))
        appendASCII("data"); appendU32(UInt32(dataSize))
        data.append(Data(count: dataSize))
        return data
    }

    // MARK: - 对外接口

    func setEnabled(_ on: Bool) {
        onMain {
            self.enabled = on
            if on {
                self.start()
                self.startWatchdog()
            } else {
                self.stopWatchdog()
                self.stop()
            }
        }
    }

    /// 回前台 / 打断结束 / 看门狗：确保在播
    func ensureRunning() {
        onMain {
            guard self.enabled else { return }
            if self.player?.isPlaying != true { self.isRunning = false }
            self.start()
        }
    }

    // MARK: - 内部

    private func onMain(_ block: @escaping () -> Void) {
        if Thread.isMainThread { block() } else { DispatchQueue.main.async(execute: block) }
    }

    private func start() {
        guard !isRunning, player?.isPlaying != true else {
            isRunning = player?.isPlaying == true
            return
        }
        do {
            let session = AVAudioSession.sharedInstance()
            try session.setCategory(.playback, mode: .default, options: [.mixWithOthers])
            try session.setActive(true)
            let p = try AVAudioPlayer(data: Self.silentWAV())
            p.numberOfLoops = -1
            p.volume = 1.0 // 样本全 0，音量多大都是静音
            p.prepareToPlay()
            guard p.play() else {
                isRunning = false
                return
            }
            player = p
            isRunning = true
        } catch {
            isRunning = false
        }
    }

    private func stop() {
        player?.stop()
        player = nil
        isRunning = false
        try? AVAudioSession.sharedInstance().setActive(false, options: [.notifyOthersOnDeactivation])
    }

    private func startWatchdog() {
        stopWatchdog()
        let timer = Timer(timeInterval: 5, repeats: true) { [weak self] _ in
            self?.ensureRunning()
        }
        RunLoop.main.add(timer, forMode: .common)
        watchdog = timer
    }

    private func stopWatchdog() {
        watchdog?.invalidate()
        watchdog = nil
    }

    @objc private func onInterruption(_ notification: Notification) {
        guard enabled,
              let raw = notification.userInfo?[AVAudioSessionInterruptionTypeKey] as? UInt,
              let type = AVAudioSession.InterruptionType(rawValue: raw) else { return }
        switch type {
        case .began:
            // 被电话/其它音频打断：系统已暂停播放，等结束通知再接回
            isRunning = false
        case .ended:
            isRunning = false
            ensureRunning()
        @unknown default:
            break
        }
    }

    @objc private func onRouteChange(_ notification: Notification) {
        guard enabled else { return }
        // 拔耳机/切扬声器等会重建音频路由，重新拉一次更稳
        if player?.isPlaying != true { isRunning = false }
        ensureRunning()
    }

    @objc private func onMediaServicesReset(_ notification: Notification) {
        guard enabled else { return }
        player = nil
        isRunning = false
        ensureRunning()
    }
}
