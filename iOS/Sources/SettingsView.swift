import SwiftUI
import UIKit

/// 设置页：墨金卡片风格（多开 / 挂机 / 连接）。
struct SettingsView: View {
    @EnvironmentObject private var model: AppModel
    @Environment(\.dismiss) private var dismiss

    var body: some View {
        ZStack {
            JHTheme.background.ignoresSafeArea()
            RadialGradient(colors: [JHTheme.gold.opacity(0.10), .clear], center: .top,
                           startRadius: 0, endRadius: 300)
                .ignoresSafeArea()
            VStack(spacing: 0) {
                sheetHeader
                ScrollView(showsIndicators: false) {
                    VStack(spacing: 14) {
                        slotCard
                        keepAliveCard
                        connectionCard
                        Text("后台保活 = 常驻定位（主，等同安卓前台服务常驻，状态栏显示定位箭头）+ 静音音频（兜底）。定位仅用于保持后台运行，不读取、不保存、不上传；首次开启请选「始终允许」。App Store 不允许此类用法，仅适合巨魔 / 自签。")
                            .font(.system(size: 10.5))
                            .foregroundColor(JHTheme.textDim.opacity(0.9))
                            .lineSpacing(3)
                            .padding(.horizontal, 6)
                            .padding(.top, 2)
                        doneButton
                    }
                    .padding(.horizontal, 16)
                    .padding(.top, 4)
                    .padding(.bottom, 24)
                }
            }
        }
        .onAppear { model.refreshKeepAliveStatus() }
        .onReceive(Timer.publish(every: 1, on: .main, in: .common).autoconnect()) { _ in
            model.refreshKeepAliveStatus()
        }
    }

    // MARK: - 栏头

    private var sheetHeader: some View {
        HStack {
            Text("设置")
                .font(.system(size: 22, weight: .heavy, design: .serif))
                .kerning(4)
                .foregroundColor(JHTheme.goldLight)
            Spacer()
            Button {
                dismiss()
            } label: {
                Image(systemName: "xmark")
                    .font(.system(size: 12, weight: .bold))
                    .foregroundColor(JHTheme.gold)
                    .frame(width: 30, height: 30)
                    .background(Circle().fill(Color.white.opacity(0.07)))
            }
            .buttonStyle(.plain)
        }
        .padding(.horizontal, 20)
        .padding(.top, 22)
        .padding(.bottom, 12)
    }

    // MARK: - 多开

    private var slotCard: some View {
        SettingsCard("多开") {
            HStack(spacing: 10) {
                VStack(alignment: .leading, spacing: 3) {
                    Text("号位数量")
                        .font(.system(size: 14, weight: .medium))
                        .foregroundColor(JHTheme.inkText)
                    Text("一号位用系统持久仓，其余各号位独立数据仓 + 快照落盘")
                        .font(.system(size: 10.5))
                        .foregroundColor(JHTheme.textDim)
                        .fixedSize(horizontal: false, vertical: true)
                }
                Spacer(minLength: 8)
                HStack(spacing: 10) {
                    stepperButton("minus") {
                        if model.slotCount > 1 { model.slotCount -= 1 }
                    }
                    Text("\(model.slotCount)")
                        .font(.system(size: 17, weight: .bold))
                        .foregroundColor(JHTheme.goldLight)
                        .frame(minWidth: 22)
                    stepperButton("plus") {
                        if model.slotCount < AppModel.maxSlots { model.slotCount += 1 }
                    }
                }
            }
            .padding(.vertical, 12)
        }
    }

    private func stepperButton(_ symbol: String, action: @escaping () -> Void) -> some View {
        Button(action: action) {
            Image(systemName: symbol)
                .font(.system(size: 12, weight: .bold))
                .foregroundColor(JHTheme.goldLight)
                .frame(width: 30, height: 30)
                .background(RoundedRectangle(cornerRadius: 9, style: .continuous).fill(JHTheme.gold.opacity(0.12)))
                .overlay(
                    RoundedRectangle(cornerRadius: 9, style: .continuous)
                        .strokeBorder(JHTheme.gold.opacity(0.32), lineWidth: 1)
                )
        }
        .buttonStyle(.plain)
    }

    // MARK: - 挂机

    private var keepAliveCard: some View {
        SettingsCard("挂机") {
            toggleRow("保持亮屏", isOn: $model.keepScreenOn)
            RowDivider()
            toggleRow("后台保活", isOn: $model.backgroundKeepAlive)
            RowDivider()
            HStack(spacing: 10) {
                Text("保活状态")
                    .font(.system(size: 14, weight: .medium))
                    .foregroundColor(JHTheme.inkText)
                Spacer(minLength: 8)
                statusBadge
            }
            .padding(.vertical, 12)
            if model.keepAliveNeedsLocationPermission && model.backgroundKeepAlive {
                RowDivider()
                HStack(spacing: 10) {
                    Text("定位权限未给「始终允许」")
                        .font(.system(size: 13))
                        .foregroundColor(JHTheme.red)
                    Spacer(minLength: 8)
                    Button("去设置授权") {
                        if let url = URL(string: UIApplication.openSettingsURLString) {
                            UIApplication.shared.open(url)
                        }
                    }
                    .font(.system(size: 12.5, weight: .semibold))
                    .foregroundColor(JHTheme.goldLight)
                    .padding(.horizontal, 12)
                    .frame(height: 30)
                    .background(RoundedRectangle(cornerRadius: 9, style: .continuous).fill(JHTheme.gold.opacity(0.12)))
                    .overlay(
                        RoundedRectangle(cornerRadius: 9, style: .continuous)
                            .strokeBorder(JHTheme.gold.opacity(0.35), lineWidth: 1)
                    )
                    .buttonStyle(.plain)
                }
                .padding(.vertical, 12)
            }
        }
    }

    private func toggleRow(_ title: String, isOn: Binding<Bool>) -> some View {
        HStack {
            Text(title)
                .font(.system(size: 14, weight: .medium))
                .foregroundColor(JHTheme.inkText)
            Spacer()
            GoldSwitch(isOn: isOn)
        }
        .padding(.vertical, 12)
    }

    private var statusGreen: Bool {
        model.backgroundKeepAlive && KeepAliveLocation.shared.isRunning
    }

    private var statusBadge: some View {
        let tint = statusGreen ? JHTheme.green : JHTheme.red
        return HStack(spacing: 6) {
            Circle().fill(tint).frame(width: 6, height: 6)
            Text(model.keepAliveStatus)
                .font(.system(size: 11, weight: .medium))
                .foregroundColor(statusGreen ? Color(red: 0.56, green: 0.85, blue: 0.66) : JHTheme.red)
                .lineLimit(1)
                .minimumScaleFactor(0.75)
        }
        .padding(.horizontal, 9)
        .padding(.vertical, 5)
        .background(RoundedRectangle(cornerRadius: 9, style: .continuous).fill(tint.opacity(0.10)))
        .overlay(
            RoundedRectangle(cornerRadius: 9, style: .continuous)
                .strokeBorder(tint.opacity(0.28), lineWidth: 1)
        )
    }

    // MARK: - 连接

    private var connectionCard: some View {
        SettingsCard("连接") {
            HStack(spacing: 10) {
                VStack(alignment: .leading, spacing: 3) {
                    Text("游戏地址")
                        .font(.system(size: 14, weight: .medium))
                        .foregroundColor(JHTheme.inkText)
                    Text("锁死不可改")
                        .font(.system(size: 10.5))
                        .foregroundColor(JHTheme.textDim)
                }
                Spacer(minLength: 8)
                Text("175.178.190.184")
                    .font(.system(size: 12, design: .monospaced))
                    .foregroundColor(JHTheme.gold.opacity(0.85))
            }
            .padding(.vertical, 12)
            RowDivider()
            HStack(spacing: 10) {
                VStack(alignment: .leading, spacing: 3) {
                    Text("刷新当前号位")
                        .font(.system(size: 14, weight: .medium))
                        .foregroundColor(JHTheme.inkText)
                    Text("带 _app_refresh 参数，绕过缓存")
                        .font(.system(size: 10.5))
                        .foregroundColor(JHTheme.textDim)
                }
                Spacer(minLength: 8)
                Button("刷新") {
                    model.reloadActive()
                }
                .font(.system(size: 12.5, weight: .semibold))
                .foregroundColor(JHTheme.goldLight)
                .padding(.horizontal, 14)
                .frame(height: 32)
                .background(RoundedRectangle(cornerRadius: 10, style: .continuous).fill(JHTheme.gold.opacity(0.12)))
                .overlay(
                    RoundedRectangle(cornerRadius: 10, style: .continuous)
                        .strokeBorder(JHTheme.gold.opacity(0.35), lineWidth: 1)
                )
                .buttonStyle(.plain)
            }
            .padding(.vertical, 12)
        }
    }

    // MARK: - 完成

    private var doneButton: some View {
        Button {
            dismiss()
        } label: {
            Text("完成")
                .font(.system(size: 14, weight: .bold))
                .foregroundColor(Color(red: 0.14, green: 0.10, blue: 0.05))
                .frame(maxWidth: .infinity)
                .frame(height: 44)
                .background(
                    RoundedRectangle(cornerRadius: 14, style: .continuous)
                        .fill(JHTheme.goldGradient)
                )
                .shadow(color: JHTheme.gold.opacity(0.25), radius: 10, y: 4)
        }
        .buttonStyle(.plain)
        .padding(.top, 6)
    }
}

// MARK: - 通用组件

/// 带小标题的玻璃卡片
struct SettingsCard<Content: View>: View {
    let title: String
    let content: Content

    init(_ title: String, @ViewBuilder content: () -> Content) {
        self.title = title
        self.content = content()
    }

    var body: some View {
        VStack(alignment: .leading, spacing: 6) {
            HStack(spacing: 8) {
                Rectangle()
                    .fill(JHTheme.gold.opacity(0.6))
                    .frame(width: 14, height: 1)
                Text(title)
                    .font(.system(size: 12, weight: .semibold, design: .serif))
                    .kerning(4)
                    .foregroundColor(JHTheme.gold)
            }
            .padding(.horizontal, 4)

            VStack(spacing: 0) { content }
                .padding(.horizontal, 14)
                .background(
                    RoundedRectangle(cornerRadius: 16, style: .continuous)
                        .fill(JHTheme.cardFill)
                )
                .overlay(
                    RoundedRectangle(cornerRadius: 16, style: .continuous)
                        .strokeBorder(JHTheme.cardStroke, lineWidth: 1)
                )
        }
    }
}

struct RowDivider: View {
    var body: some View {
        Rectangle()
            .fill(JHTheme.rowDivider)
            .frame(height: 1)
    }
}

/// 金色开关
struct GoldSwitch: View {
    @Binding var isOn: Bool

    var body: some View {
        Button {
            isOn.toggle()
        } label: {
            ZStack(alignment: isOn ? .trailing : .leading) {
                Group {
                    if isOn {
                        Capsule().fill(JHTheme.goldGradient)
                    } else {
                        Capsule().fill(Color.white.opacity(0.10))
                    }
                }
                .frame(width: 46, height: 28)

                Circle()
                    .fill(isOn ? Color(red: 0.10, green: 0.08, blue: 0.05) : JHTheme.textDim)
                    .frame(width: 24, height: 24)
                    .padding(2)
            }
            .animation(.easeInOut(duration: 0.15), value: isOn)
        }
        .buttonStyle(.plain)
    }
}
