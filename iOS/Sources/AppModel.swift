import SwiftUI
import WebKit

/// 全局状态：号位数量 / 当前号位 / 亮屏 / 各号位机器码 / WKWebView 控制器表。
@MainActor
final class AppModel: ObservableObject {
    // 与安卓版 LOCKED_URL 保持一致（BaseSlotActivity.java:55）
    static let gameURLString = "http://175.178.190.184/"
    static let gameHost = "175.178.190.184"
    static let gameOrigin = "http://175.178.190.184"
    static let maxSlots = 10

    static var gameURL: URL { URL(string: gameURLString)! }

    private enum Keys {
        static let slotCount = "slot_count"
        static let keepScreen = "keep_screen"
        static let keepAlive = "background_keep_alive"
    }

    private let defaults = UserDefaults.standard
    private var controllers: [Int: SlotController] = [:]

    /// 号位数量（1~10）。一号位用系统持久数据仓，二号位起用 nonPersistent + 快照落盘。
    @Published var slotCount: Int {
        didSet {
            let clamped = min(Self.maxSlots, max(1, slotCount))
            if clamped != slotCount {
                slotCount = clamped
                return
            }
            defaults.set(slotCount, forKey: Keys.slotCount)
            if activeSlot > slotCount { activeSlot = slotCount }
            pruneControllers()
        }
    }

    @Published var activeSlot: Int = 1

    /// 挂机时要保持亮屏（否则自动锁屏 = 挂起 = 脚本停）
    @Published var keepScreenOn: Bool {
        didSet {
            defaults.set(keepScreenOn, forKey: Keys.keepScreen)
            applyIdleTimer()
        }
    }

    /// 后台保活（对应安卓版前台服务常驻）：常驻定位为主 + 静音音频兜底，不碰游戏页/脚本
    @Published var backgroundKeepAlive: Bool {
        didSet {
            defaults.set(backgroundKeepAlive, forKey: Keys.keepAlive)
            applyKeepAlive()
        }
    }

    /// 设置页展示用：当前保活状态 / 是否缺定位权限
    @Published var keepAliveStatus: String = "未开启"
    @Published var keepAliveNeedsLocationPermission: Bool = false

    /// 各号位当前机器码（从页面脚本 MUD.zongshi.machineCode() 读出）
    @Published var machineCodes: [Int: String] = [:]

    init() {
        let store = UserDefaults.standard
        let savedCount = store.integer(forKey: Keys.slotCount)
        slotCount = (savedCount >= 1 && savedCount <= Self.maxSlots) ? savedCount : 1
        if store.object(forKey: Keys.keepScreen) == nil {
            keepScreenOn = true
        } else {
            keepScreenOn = store.bool(forKey: Keys.keepScreen)
        }
        if store.object(forKey: Keys.keepAlive) == nil {
            backgroundKeepAlive = true
        } else {
            backgroundKeepAlive = store.bool(forKey: Keys.keepAlive)
        }
    }

    var activeMachineCode: String {
        machineCodes[activeSlot] ?? "等待页面加载…"
    }

    func controller(for slot: Int) -> SlotController {
        if let existing = controllers[slot] { return existing }
        let controller = SlotController(slot: slot, model: self)
        controllers[slot] = controller
        return controller
    }

    func applyIdleTimer() {
        UIApplication.shared.isIdleTimerDisabled = keepScreenOn
    }

    /// 开关变化 / 回到前台时调用。保活全在原生层：常驻定位（等同安卓前台服务常驻，状态栏定位箭头可见）
    /// 为主，静音音频兜底；不向游戏页/脚本注入任何东西。
    func applyKeepAlive() {
        KeepAliveLocation.shared.setEnabled(backgroundKeepAlive)
        KeepAliveAudio.shared.setEnabled(backgroundKeepAlive)
        refreshKeepAliveStatus()
    }

    /// 设置页每秒刷新一次（定位授权弹框是异步的）
    func refreshKeepAliveStatus() {
        let text = KeepAliveLocation.shared.statusText
        if keepAliveStatus != text { keepAliveStatus = text }
        let needed = backgroundKeepAlive && KeepAliveLocation.shared.needsPermission
        if keepAliveNeedsLocationPermission != needed { keepAliveNeedsLocationPermission = needed }
    }

    /// 切后台/定时器每 20 秒调用：把二号位起的号位 cookie + localStorage 存盘
    func saveAllSnapshots() {
        for (slot, controller) in controllers where slot > 1 {
            controller.saveSnapshot()
        }
    }

    func reloadActive() {
        controllers[activeSlot]?.reload()
    }

    func updateMachineCode(_ code: String, slot: Int) {
        if machineCodes[slot] != code { machineCodes[slot] = code }
    }

    func onScenePhase(_ phase: ScenePhase) {
        switch phase {
        case .active:
            applyIdleTimer()
            // 回前台重新拉起定位/音频（可能被电话、系统回收打断过）
            applyKeepAlive()
        case .inactive, .background:
            // 注意：退后台时不能停 keep-alive（定位/音频），否则立刻被系统挂起；只有用户关开关才停
            UIApplication.shared.isIdleTimerDisabled = false
            saveAllSnapshots()
        @unknown default:
            break
        }
    }

    /// 号位数量调小：先把被裁掉号位的快照写完，再销毁它的 WKWebView/数据仓
    private func pruneControllers() {
        let keep = slotCount
        let removed = controllers.filter { $0.key > keep }
        for (slot, controller) in removed {
            controllers[slot] = nil
            machineCodes[slot] = nil
            controller.saveSnapshot { controller.destroy() }
        }
    }
}
