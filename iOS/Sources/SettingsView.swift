import SwiftUI
import UIKit

struct SettingsView: View {
    @EnvironmentObject private var model: AppModel
    @Environment(\.dismiss) private var dismiss

    var body: some View {
        NavigationView {
            Form {
                Section {
                    Stepper(value: $model.slotCount, in: 1...AppModel.maxSlots) {
                        Text("号位数量：\(model.slotCount)")
                    }
                    Text("iOS 不允许一个 App 多进程。这里一号位用系统持久数据仓，二号位起各用一个独立的不落盘数据仓，由 App 自己把 cookie 和 localStorage 存到沙盒（每 20 秒 / 退后台时）。号位越多内存越高，建议 3~5 个。")
                        .font(.footnote)
                        .foregroundColor(.secondary)
                } header: {
                    Text("多开")
                }

                Section {
                    Toggle("保持亮屏", isOn: $model.keepScreenOn)
                    Toggle("后台保活（定位常驻 + 音频兜底）", isOn: $model.backgroundKeepAlive)
                    HStack {
                        Text("保活状态")
                        Spacer()
                        Text(model.keepAliveStatus)
                            .font(.footnote)
                            .foregroundColor(.secondary)
                            .multilineTextAlignment(.trailing)
                    }
                    if model.keepAliveNeedsLocationPermission {
                        Button("打开定位权限设置（选「始终允许」）") {
                            if let url = URL(string: UIApplication.openSettingsURLString) {
                                UIApplication.shared.open(url)
                            }
                        }
                    }
                } header: {
                    Text("挂机")
                } footer: {
                    Text("后台保活对齐安卓版「前台服务常驻」的做法：\n· 主：常驻定位（UIBackgroundModes=location，持续定位 + 状态栏常驻定位箭头，等同安卓常驻通知；关闭自动暂停）。首次开启按提示给定位权限，选「始终允许」。定位只用来让系统保持 App 在后台运行，不读取、不保存、不上传。\n· 兜底：静音音频（UIBackgroundModes=audio，循环 1 秒全 0 WAV，来电/其他音频打断结束后自动接回，5 秒看门狗）。\n定位没授权时音频仍生效。App Store 不允许这种用法，只适合巨魔/自签。")
                        .font(.footnote)
                        .foregroundColor(.secondary)
                }

                Section {
                    HStack {
                        Text("当前号位")
                        Spacer()
                        Text("第 \(model.activeSlot) 号")
                            .foregroundColor(.secondary)
                    }
                    HStack {
                        Text("机器码")
                        Spacer()
                        Text(model.activeMachineCode)
                            .font(.system(.body, design: .monospaced))
                            .textSelection(.enabled)
                        Button("复制") {
                            UIPasteboard.general.string = model.activeMachineCode
                        }
                        .buttonStyle(.borderless)
                    }
                    Text("机器码 = sha256('jhx-mc-v1|UA|屏宽x屏高|语言') 前 12 位（脚本 MUD.zongshi.machineCode）。iOS 的 UA 和屏幕尺寸跟安卓不同，机器码必然变，旧激活码不能直接用；把这里的机器码给作者重新出码即可，脚本不用改。")
                        .font(.footnote)
                        .foregroundColor(.secondary)
                } header: {
                    Text("激活")
                }

                Section {
                    HStack {
                        Text("游戏地址")
                        Spacer()
                        Text(AppModel.gameURLString)
                            .font(.system(.footnote, design: .monospaced))
                            .foregroundColor(.secondary)
                    }
                    Button("刷新当前号位") { model.reloadActive() }
                } header: {
                    Text("连接")
                }

                Section {
                    Text("· 三号位起到十号位的数据存在沙盒 Application Support/JHXSlots/slotN.json，删 App 即清空。\n· 同一账号不能两台设备同时在线，会互踢。\n· App 被杀后重新打开会恢复各号位登录态，但脚本状态（是否在跑单）需要重新点开。")
                        .font(.footnote)
                        .foregroundColor(.secondary)
                } header: {
                    Text("说明")
                }
            }
            .navigationTitle("设置")
            .navigationBarTitleDisplayMode(.inline)
            .toolbar {
                ToolbarItem(placement: .confirmationAction) {
                    Button("完成") { dismiss() }
                }
            }
        }
        .onAppear { model.refreshKeepAliveStatus() }
        .onReceive(Timer.publish(every: 1, on: .main, in: .common).autoconnect()) { _ in
            model.refreshKeepAliveStatus()
        }
    }
}
