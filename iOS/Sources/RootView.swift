import SwiftUI
import WebKit

/// 主界面：紧凑单行顶栏（品牌 + 号位坞 + 刷新/设置）+ 圆角游戏卡片。
struct RootView: View {
    @EnvironmentObject private var model: AppModel
    @Environment(\.scenePhase) private var scenePhase
    @State private var showSettings = false

    private static let slotChars = ["壹", "贰", "叁", "肆", "伍", "陆", "柒", "捌", "玖", "拾"]

    var body: some View {
        ZStack {
            JHTheme.background.ignoresSafeArea()
            VStack(spacing: 0) {
                topBar
                webCard
            }
        }
        .preferredColorScheme(.dark)
        .sheet(isPresented: $showSettings) {
            SettingsView().environmentObject(model)
        }
        .onChange(of: scenePhase) { phase in
            model.onScenePhase(phase)
        }
        .onAppear {
            model.applyIdleTimer()
            model.applyKeepAlive()
        }
        .onReceive(Timer.publish(every: 2, on: .main, in: .common).autoconnect()) { _ in
            model.refreshKeepAliveStatus()
        }
        .onReceive(Timer.publish(every: 20, on: .main, in: .common).autoconnect()) { _ in
            model.saveAllSnapshots()
        }
    }

    // MARK: - 单行顶栏

    private var topBar: some View {
        HStack(spacing: 8) {
            brandMark

            slotDock

            glassCircle("arrow.clockwise", action: { model.reloadActive() })
            glassCircle("slider.horizontal.3", action: { showSettings = true })
        }
        .padding(.horizontal, 10)
        .padding(.top, 2)
        .padding(.bottom, 2)
    }

    private var brandMark: some View {
        Image("BrandLogo")
            .resizable()
            .interpolation(.high)
            .scaledToFill()
            .frame(width: 30, height: 30)
            .clipShape(RoundedRectangle(cornerRadius: 9, style: .continuous))
            .overlay(
                RoundedRectangle(cornerRadius: 9, style: .continuous)
                    .strokeBorder(Color.white.opacity(0.14), lineWidth: 0.8)
            )
            .overlay(alignment: .bottomTrailing) {
                Circle()
                    .fill(statusColor)
                    .frame(width: 8, height: 8)
                    .overlay(Circle().strokeBorder(JHTheme.night, lineWidth: 1.5))
                    .offset(x: 2, y: 2)
            }
            .shadow(color: Color.black.opacity(0.4), radius: 5, y: 2)
            .accessibilityLabel("江湖行 · \(keepAliveText)")
    }

    private var statusColor: Color {
        guard model.backgroundKeepAlive else { return JHTheme.dim }
        return KeepAliveLocation.shared.isRunning ? JHTheme.ok : JHTheme.accent
    }

    private var keepAliveText: String {
        guard model.backgroundKeepAlive else { return "保活已关" }
        return KeepAliveLocation.shared.isRunning ? "定位常驻" : "音频保活"
    }

    private func glassCircle(_ symbol: String, action: @escaping () -> Void) -> some View {
        Button(action: action) {
            Image(systemName: symbol)
                .font(.system(size: 12.5, weight: .semibold))
                .foregroundColor(JHTheme.ink.opacity(0.92))
                .frame(width: 30, height: 30)
                .background(Circle().fill(Color.white.opacity(0.07)))
                .overlay(Circle().strokeBorder(Color.white.opacity(0.12), lineWidth: 0.8))
        }
        .buttonStyle(.plain)
    }

    // MARK: - 号位坞（与顶栏同一行，可横向滑动）

    private var slotDock: some View {
        ScrollView(.horizontal, showsIndicators: false) {
            HStack(spacing: 2) {
                ForEach(1...max(1, model.slotCount), id: \.self) { slot in
                    slotChip(slot)
                }
            }
            .padding(3)
        }
        .frame(maxWidth: .infinity)
        .frame(height: 32)
        .background(Capsule().fill(Color.white.opacity(0.045)))
        .overlay(Capsule().strokeBorder(Color.white.opacity(0.08), lineWidth: 0.8))
    }

    private func slotChip(_ slot: Int) -> some View {
        let active = model.activeSlot == slot
        return Button {
            withAnimation(.easeOut(duration: 0.15)) { model.activeSlot = slot }
        } label: {
            Text(Self.slotChars[(slot - 1) % Self.slotChars.count])
                .font(.system(size: 13, weight: .bold, design: .rounded))
                .foregroundColor(active ? JHTheme.night : JHTheme.dim)
                .frame(width: 32, height: 26)
                .background(
                    Group {
                        if active {
                            Capsule().fill(JHTheme.accentGradient)
                        } else {
                            Capsule().fill(Color.clear)
                        }
                    }
                )
                .shadow(color: active ? JHTheme.accent.opacity(0.32) : .clear, radius: 5, y: 1)
        }
        .buttonStyle(.plain)
    }

    // MARK: - 游戏卡片

    private var webCard: some View {
        ZStack {
            Color.black
            ForEach(1...max(1, model.slotCount), id: \.self) { slot in
                SlotWebView(slot: slot)
                    .opacity(model.activeSlot == slot ? 1 : 0)
                    .allowsHitTesting(model.activeSlot == slot)
            }
        }
        .frame(maxWidth: .infinity, maxHeight: .infinity)
        .clipShape(RoundedRectangle(cornerRadius: 20, style: .continuous))
        .overlay(
            RoundedRectangle(cornerRadius: 20, style: .continuous)
                .strokeBorder(Color.white.opacity(0.10), lineWidth: 1)
        )
        .shadow(color: Color.black.opacity(0.55), radius: 18, y: 8)
        .padding(.horizontal, 10)
        .padding(.top, 6)
        .padding(.bottom, 8)
    }
}

/// 把一个号位的 WKWebView 交给 SwiftUI。WKWebView 由 AppModel 持有，视图重建不会丢会话。
struct SlotWebView: UIViewRepresentable {
    @EnvironmentObject private var model: AppModel
    let slot: Int

    func makeUIView(context: Context) -> WKWebView {
        let view = model.controller(for: slot).webView
        view.removeFromSuperview()
        return view
    }

    func updateUIView(_ uiView: WKWebView, context: Context) {}
}
