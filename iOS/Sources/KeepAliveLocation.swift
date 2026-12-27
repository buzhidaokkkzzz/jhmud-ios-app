import CoreLocation
import UIKit

/// 后台保活（对应安卓版「前台服务常驻」）：`UIBackgroundModes = location` + `CLLocationManager` 持续定位。
///
/// 效果：系统把 App 当作正在提供后台定位（状态栏常驻定位箭头，类似安卓的常驻通知），
/// 退后台 / 锁屏后不挂起，进程、WKWebView、网络连接继续跑；`showsBackgroundLocationIndicator = true`
/// 让这个常驻状态始终可见，`pausesLocationUpdatesAutomatically = false` 防止静止时被系统自动暂停。
///
/// 权限：需要「定位：始终允许」。位置只用于保持后台运行，不读取、不保存、不上传。
/// 未授权时静音音频保活仍会兜底（见 AppModel.applyKeepAlive）。
final class KeepAliveLocation: NSObject, CLLocationManagerDelegate {
    static let shared = KeepAliveLocation()

    private let manager = CLLocationManager()
    private var enabled = false
    private(set) var isRunning = false
    private(set) var statusText = "未开启"

    private override init() {
        super.init()
        manager.delegate = self
        manager.desiredAccuracy = kCLLocationAccuracyThreeKilometers
        manager.distanceFilter = kCLDistanceFilterNone
        manager.pausesLocationUpdatesAutomatically = false
        manager.activityType = .otherNavigation
        manager.showsBackgroundLocationIndicator = true
    }

    /// 若因权限不足没跑起来，给设置页一个「去开定位」的提示
    var needsPermission: Bool {
        guard enabled, !isRunning else { return false }
        switch manager.authorizationStatus {
        case .authorizedAlways:
            return false
        default:
            return true
        }
    }

    func setEnabled(_ on: Bool) {
        onMain {
            self.enabled = on
            if on {
                self.start()
            } else {
                self.stop()
            }
        }
    }

    // MARK: - 内部

    private func onMain(_ block: @escaping () -> Void) {
        if Thread.isMainThread { block() } else { DispatchQueue.main.async(execute: block) }
    }

    private func start() {
        switch manager.authorizationStatus {
        case .authorizedAlways:
            beginUpdates()
        case .authorizedWhenInUse:
            // 仅「使用期间」：要求升级为「始终允许」（弹系统确认框，选「改为始终允许」）
            manager.requestAlwaysAuthorization()
            statusText = "仅「使用期间」授权：需改为「始终允许」"
        case .notDetermined:
            manager.requestWhenInUseAuthorization()
            statusText = "等待定位授权：请选「始终允许」"
        case .denied, .restricted:
            isRunning = false
            statusText = "定位未授权：去 设置→隐私→定位 选「始终允许」"
        @unknown default:
            isRunning = false
            statusText = "定位状态未知"
        }
    }

    private func beginUpdates() {
        if !isRunning {
            manager.allowsBackgroundLocationUpdates = true
            manager.pausesLocationUpdatesAutomatically = false
            manager.showsBackgroundLocationIndicator = true
            manager.startUpdatingLocation()
            isRunning = true
        }
        statusText = "定位常驻运行中（状态栏有定位箭头）"
    }

    private func stop() {
        manager.stopUpdatingLocation()
        isRunning = false
        statusText = "已关闭"
    }

    // MARK: - CLLocationManagerDelegate（回调在主线程）

    func locationManagerDidChangeAuthorization(_ manager: CLLocationManager) {
        guard enabled else { return }
        switch manager.authorizationStatus {
        case .authorizedAlways:
            beginUpdates()
        case .authorizedWhenInUse:
            manager.requestAlwaysAuthorization()
            statusText = "仅「使用期间」授权：需改为「始终允许」"
        case .denied, .restricted:
            isRunning = false
            statusText = "定位被拒：去 设置→隐私→定位 选「始终允许」"
        case .notDetermined:
            break
        @unknown default:
            break
        }
    }

    /// 位置只用来喂住后台运行，不读取、不保存、不上传
    func locationManager(_ manager: CLLocationManager, didUpdateLocations locations: [CLLocation]) {
        // 什么都不做
    }

    func locationManager(_ manager: CLLocationManager, didFailWithError error: Error) {
        // 定位失败不影响后台继续运行；权限被收回时由 didChangeAuthorization 更新状态
    }
}
