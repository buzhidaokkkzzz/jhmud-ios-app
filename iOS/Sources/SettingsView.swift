import SwiftUI
import UIKit

/// 设置页：夜航青蓝玻璃卡片（多开 / 挂机 / 连接）。
struct SettingsView: View {
    @EnvironmentObject private var model: AppModel
    @Environment(\.dismiss) private var dismiss

    var body: some View {
        ZStack {
            JHTheme.background.ignoresSafeArea()
            Circle()
                .fill(JHTheme.accent.opacity(0.16))
                .frame(width: 280, height: 280)
                .blur(radius: 110)
                .offset(x: -110, y: -220)
                .ignoresSafeArea()
                .allowsHitTesting(false)
            VStack(spacing: 0) {
                sheetHeader
                ScrollView(showsIndicators: false) {
                    VStack(spacing: 16) {
                        slotCard
                        keepAliveCard
                        connectionCard
                        Text("后台保活 = 常驻定位（主，等同安卓前台服务常驻，状态栏显示定位箭头）+ 静音音频（兜底）。定位仅用于保持后台运行，不读取、不保存、不上传；首次开启请选「始终允许」。App Store 不允许此类用法，仅适合巨魔 / 自签。")
                            .font(.system(size: 10.5))
                            .foregroundColor(JHTheme.dim.opacity(0.9))
                            .lineSpacing(3)
                            .padding(.horizontal, 6)
                            .padding(.top, 2)
                        doneButton
                    }
                    .padding(.horizontal, 16)
                    .padding(.top, 6)
                    .padding(.bottom, 26)
                }
            }
        }
        .onAppear { model.refreshKeepAliveStatus() }
        .onReceive(Timer.publish(every: 1, on: .main, in: .common).autoconnect()) { _ in
            model.refreshKeepAliveStatus()
        }
    }

    private var headerSubtitle: String {
        let v = Bundle.main.infoDictionary?["CFBundleShortVersionString"] as? String ?? ""
        return v.isEmpty ? "江湖行 · 多开控制台" : "江湖行 v\(v) · 多开控制台"
    }

    // MARK: - 栏头

    private var sheetHeader: some View {
        HStack(alignment: .center) {
            VStack(alignment: .leading, spacing: 2) {
                Text("设置")
                    .font(.system(size: 24, weight: .heavy, design: .rounded))
                    .kerning(3)
                    .foregroundColor(JHTheme.ink)
                Text(headerSubtitle)
                    .font(.system(size: 11))
                    .foregroundColor(JHTheme.dim)
            }
            Spacer()
            Button {
                dismiss()
            } label: {
                Image(systemName: "xmark")
                    .font(.system(size: 12, weight: .bold))
                    .foregroundColor(JHTheme.ink.opacity(0.9))
                    .frame(width: 32, height: 32)
                    .background(Circle().fill(Color.white.opacity(0.08)))
                    .overlay(Circle().strokeBorder(Color.white.opacity(0.10), lineWidth: 1))
            }
            .buttonStyle(.plain)
        }
        .padding(.horizontal, 20)
        .padding(.top, 22)
        .padding(.bottom, 10)
    }

    // MARK: - 多开

    private var slotCard: some View {
        GlassPanel(title: "多开", icon: "square.stack.3d.up.fill") {
            HStack(spacing: 10) {
                VStack(alignment: .leading, spacing: 3) {
                    Text("号位数量")
                        .font(.system(size: 14, weight: .medium))
                        .foregroundColor(JHTheme.ink)
                    Text("一号位用系统持久仓，其余各号位独立数据仓 + 快照落盘")
                        .font(.system(size: 10.5))
                        .foregroundColor(JHTheme.dim)
                        .fixedSize(horizontal: false, vertical: true)
                }
                Spacer(minLength: 8)
                HStack(spacing: 8) {
                    roundStep("minus") {
                        if model.slotCount > 1 { model.slotCount -= 1 }
                    }
                    Text("\(model.slotCount)")
                        .font(.system(size: 19, weight: .heavy, design: .rounded))
                        .foregroundColor(JHTheme.ink)
                        .frame(minWidth: 24)
                    roundStep("plus") {
                        if model.slotCount < AppModel.maxSlots { model.slotCount += 1 }
                    }
                }
            }
            .padding(.vertical, 13)
        }
    }

    private func roundStep(_ symbol: String, action: @escaping () -> Void) -> some View {
        Button(action: action) {
            Image(systemName: symbol)
                .font(.system(size: 12, weight: .bold))
                .foregroundColor(JHTheme.accentSoft)
                .frame(width: 34, height: 34)
                .background(Circle().fill(JHTheme.accent.opacity(0.14)))
                .overlay(Circle().strokeBorder(JHTheme.accent.opacity(0.38), lineWidth: 1))
        }
        .buttonStyle(.plain)
    }

    // MARK: - 挂机

    private var keepAliveCard: some View {
        GlassPanel(title: "挂机", icon: "bolt.circle.fill") {
            toggleRow("保持亮屏", isOn: $model.keepScreenOn)
            GlassDivider()
            toggleRow("后台保活", isOn: $model.backgroundKeepAlive)
            GlassDivider()
            HStack(spacing: 10) {
                Text("保活状态")
                    .font(.system(size: 14, weight: .medium))
                    .foregroundColor(JHTheme.ink)
                Spacer(minLength: 8)
                statusBadge
            }
            .padding(.vertical, 13)
            if model.keepAliveNeedsLocationPermission && model.backgroundKeepAlive {
                GlassDivider()
                HStack(spacing: 10) {
                    Text("定位权限未给「始终允许」")
                        .font(.system(size: 13))
                        .foregroundColor(JHTheme.accent)
                    Spacer(minLength: 8)
                    Button("去设置授权") {
                        if let url = URL(string: UIApplication.openSettingsURLString) {
                            UIApplication.shared.open(url)
                        }
                    }
                    .font(.system(size: 12.5, weight: .semibold))
                    .foregroundColor(JHTheme.ink)
                    .padding(.horizontal, 12)
                    .frame(height: 30)
                    .background(Capsule().fill(JHTheme.accent.opacity(0.18)))
                    .overlay(Capsule().strokeBorder(JHTheme.accent.opacity(0.45), lineWidth: 1))
                    .buttonStyle(.plain)
                }
                .padding(.vertical, 13)
            }
        }
    }

    private func toggleRow(_ title: String, isOn: Binding<Bool>) -> some View {
        HStack {
            Text(title)
                .font(.system(size: 14, weight: .medium))
                .foregroundColor(JHTheme.ink)
            Spacer()
            JHXToggle(isOn: isOn)
        }
        .padding(.vertical, 12)
    }

    private var statusGreen: Bool {
        model.backgroundKeepAlive && KeepAliveLocation.shared.isRunning
    }

    private var statusBadge: some View {
        let tint = statusGreen ? JHTheme.ok : JHTheme.accent
        return HStack(spacing: 6) {
            Circle().fill(tint).frame(width: 6, height: 6)
            Text(model.keepAliveStatus)
                .font(.system(size: 11, weight: .medium))
                .foregroundColor(statusGreen ? Color(red: 0.62, green: 0.90, blue: 0.76) : JHTheme.accentSoft)
                .lineLimit(1)
                .minimumScaleFactor(0.75)
        }
        .padding(.horizontal, 10)
        .padding(.vertical, 5)
        .background(Capsule().fill(tint.opacity(0.12)))
        .overlay(Capsule().strokeBorder(tint.opacity(0.30), lineWidth: 1))
    }

    // MARK: - 连接

    private var connectionCard: some View {
        GlassPanel(title: "连接", icon: "dot.radiowaves.left.and.right") {
            HStack(spacing: 10) {
                VStack(alignment: .leading, spacing: 3) {
                    Text("游戏地址")
                        .font(.system(size: 14, weight: .medium))
                        .foregroundColor(JHTheme.ink)
                    Text("锁死不可改")
                        .font(.system(size: 10.5))
                        .foregroundColor(JHTheme.dim)
                }
                Spacer(minLength: 8)
                Text("175.178.190.184")
                    .font(.system(size: 12, design: .monospaced))
                    .foregroundColor(JHTheme.cyan.opacity(0.9))
            }
            .padding(.vertical, 13)
            GlassDivider()
            HStack(spacing: 10) {
                VStack(alignment: .leading, spacing: 3) {
                    Text("刷新当前号位")
                        .font(.system(size: 14, weight: .medium))
                        .foregroundColor(JHTheme.ink)
                    Text("带 _app_refresh 参数，绕过缓存")
                        .font(.system(size: 10.5))
                        .foregroundColor(JHTheme.dim)
                }
                Spacer(minLength: 8)
                Button("刷新") {
                    model.reloadActive()
                }
                .font(.system(size: 12.5, weight: .semibold))
                .foregroundColor(JHTheme.ink)
                .padding(.horizontal, 14)
                .frame(height: 32)
                .background(Capsule().fill(JHTheme.accent.opacity(0.16)))
                .overlay(Capsule().strokeBorder(JHTheme.accent.opacity(0.40), lineWidth: 1))
                .buttonStyle(.plain)
            }
            .padding(.vertical, 13)
        }
    }

    // MARK: - 完成

    private var doneButton: some View {
        Button {
            dismiss()
        } label: {
            Text("完成")
                .font(.system(size: 15, weight: .bold, design: .rounded))
                .foregroundColor(JHTheme.night)
                .frame(maxWidth: .infinity)
                .frame(height: 48)
                .background(
                    Capsule().fill(JHTheme.accentGradient)
                )
                .shadow(color: JHTheme.accent.opacity(0.30), radius: 12, y: 5)
        }
        .buttonStyle(.plain)
        .padding(.top, 6)
    }
}

// MARK: - 通用组件

/// 玻璃卡片：左上是强调色小图标 + 栏目标题，下方为卡片内容。
struct GlassPanel<Content: View>: View {
    let title: String
    let icon: String
    let content: Content

    init(_ title: String, icon: String, @ViewBuilder content: () -> Content) {
        self.title = title
        self.icon = icon
        self.content = content()
    }

    init(title: String, icon: String, @ViewBuilder content: () -> Content) {
        self.title = title
        self.icon = icon
        self.content = content()
    }

    var body: some View {
        VStack(alignment: .leading, spacing: 8) {
            HStack(spacing: 8) {
                Image(systemName: icon)
                    .font(.system(size: 11, weight: .bold))
                    .foregroundColor(JHTheme.accent)
                    .frame(width: 24, height: 24)
                    .background(
                        RoundedRectangle(cornerRadius: 8, style: .continuous)
                            .fill(JHTheme.accent.opacity(0.14))
                    )
                Text(title)
                    .font(.system(size: 13, weight: .bold, design: .rounded))
                    .kerning(3)
                    .foregroundColor(JHTheme.ink.opacity(0.92))
            }
            .padding(.horizontal, 4)

            VStack(spacing: 0) { content }
                .padding(.horizontal, 15)
                .background(
                    RoundedRectangle(cornerRadius: 20, style: .continuous)
                        .fill(JHTheme.cardFill)
                )
                .overlay(
                    RoundedRectangle(cornerRadius: 20, style: .continuous)
                        .strokeBorder(JHTheme.cardStroke, lineWidth: 1)
                )
        }
    }
}

struct GlassDivider: View {
    var body: some View {
        Rectangle()
            .fill(JHTheme.divider)
            .frame(height: 1)
    }
}

/// 胶囊开关：开启为珊瑚橙渐变 + 深色圆钮，关闭为半透明白轨。
struct JHXToggle: View {
    @Binding var isOn: Bool

    var body: some View {
        Button {
            withAnimation(.easeInOut(duration: 0.16)) { isOn.toggle() }
        } label: {
            ZStack(alignment: isOn ? .trailing : .leading) {
                Capsule()
                    .fill(isOn ? AnyShapeStyle(JHTheme.accentGradient) : AnyShapeStyle(Color.white.opacity(0.14)))
                    .frame(width: 50, height: 30)

                Circle()
                    .fill(isOn ? JHTheme.night : Color.white.opacity(0.85))
                    .frame(width: 24, height: 24)
                    .padding(3)
                    .shadow(color: Color.black.opacity(0.25), radius: 2, y: 1)
            }
            .overlay(
                Capsule().strokeBorder(Color.white.opacity(isOn ? 0.0 : 0.08), lineWidth: 1)
            )
        }
        .buttonStyle(.plain)
    }
}
