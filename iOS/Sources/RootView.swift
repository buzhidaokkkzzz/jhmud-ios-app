import SwiftUI
import WebKit

/// 主界面：夜航青蓝风格 —— 顶部品牌栏 + 号位胶囊坞 + 游戏卡片。
struct RootView: View {
    @EnvironmentObject private var model: AppModel
    @Environment(\.scenePhase) private var scenePhase
    @State private var showSettings = false

    private static let slotChars = ["壹", "贰", "叁", "肆", "伍", "陆", "柒", "捌", "玖", "拾"]

    var body: some View {
        ZStack {
            JHTheme.background.ignoresSafeArea()
            ambientGlow
            VStack(spacing: 0) {
                header
                slotDock
                    .padding(.top, 10)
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

    // MARK: - 背景光晕

    private var ambientGlow: some View {
        GeometryReader { geo in
            ZStack {
                Circle()
                    .fill(JHTheme.accent.opacity(0.22))
                    .frame(width: 260, height: 260)
                    .blur(radius: 90)
                    .offset(x: -geo.size.width * 0.28, y: -geo.size.height * 0.30)
                Circle()
                    .fill(JHTheme.cyan.opacity(0.16))
                    .frame(width: 300, height: 300)
                    .blur(radius: 110)
                    .offset(x: geo.size.width * 0.38, y: -geo.size.height * 0.22)
            }
        }
        .ignoresSafeArea()
        .allowsHitTesting(false)
    }

    // MARK: - 顶部品牌栏

    private var header: some View {
        HStack(spacing: 11) {
            Image("BrandLogo")
                .resizable()
                .interpolation(.high)
                .scaledToFill()
                .frame(width: 42, height: 42)
                .clipShape(RoundedRectangle(cornerRadius: 12, style: .continuous))
                .overlay(
                    RoundedRectangle(cornerRadius: 12, style: .continuous)
                        .strokeBorder(Color.white.opacity(0.16), lineWidth: 1)
                )
                .shadow(color: Color.black.opacity(0.45), radius: 8, y: 4)

            VStack(alignment: .leading, spacing: 5) {
                Text("江湖行")
                    .font(.system(size: 21, weight: .heavy, design: .rounded))
                    .kerning(2.5)
                    .foregroundColor(JHTheme.ink)
                statusChip
            }

            Spacer(minLength: 4)

            glassCircle("arrow.clockwise", action: { model.reloadActive() })
            glassCircle("slider.horizontal.3", action: { showSettings = true })
        }
        .padding(.horizontal, 16)
        .padding(.top, 6)
    }

    private var statusChip: some View {
        HStack(spacing: 6) {
            Circle()
                .fill(statusColor)
                .frame(width: 6, height: 6)
                .shadow(color: statusColor.opacity(0.9), radius: 3)
            Text("\(model.activeSlot) 号位 · \(keepAliveText)")
                .font(.system(size: 10.5, weight: .medium))
                .foregroundColor(JHTheme.dim)
                .lineLimit(1)
        }
        .padding(.horizontal, 8)
        .padding(.vertical, 3)
        .background(Capsule().fill(Color.white.opacity(0.06)))
        .overlay(Capsule().strokeBorder(JHTheme.accent.opacity(0.22), lineWidth: 0.8))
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
                .font(.system(size: 14, weight: .semibold))
                .foregroundColor(JHTheme.ink.opacity(0.92))
                .frame(width: 36, height: 36)
                .background(Circle().fill(Color.white.opacity(0.07)))
                .overlay(Circle().strokeBorder(Color.white.opacity(0.12), lineWidth: 1))
        }
        .buttonStyle(.plain)
    }

    // MARK: - 号位坞

    private var slotDock: some View {
        ScrollView(.horizontal, showsIndicators: false) {
            HStack(spacing: 4) {
                ForEach(1...max(1, model.slotCount), id: \.self) { slot in
                    slotChip(slot)
                }
            }
            .padding(4)
        }
        .background(
            Capsule()
                .fill(Color.white.opacity(0.045))
        )
        .overlay(
            Capsule()
                .strokeBorder(Color.white.opacity(0.08), lineWidth: 1)
        )
        .padding(.horizontal, 16)
        .frame(maxWidth: 430)
    }

    private func slotChip(_ slot: Int) -> some View {
        let active = model.activeSlot == slot
        return Button {
            withAnimation(.easeOut(duration: 0.16)) { model.activeSlot = slot }
        } label: {
            Text(Self.slotChars[(slot - 1) % Self.slotChars.count])
                .font(.system(size: 14, weight: .bold, design: .rounded))
                .foregroundColor(active ? JHTheme.night : JHTheme.dim)
                .frame(width: 40, height: 32)
                .background(
                    Group {
                        if active {
                            Capsule().fill(JHTheme.accentGradient)
                        } else {
                            Capsule().fill(Color.clear)
                        }
                    }
                )
                .shadow(color: active ? JHTheme.accent.opacity(0.35) : .clear, radius: 7, y: 2)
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
        .clipShape(RoundedRectangle(cornerRadius: 22, style: .continuous))
        .overlay(
            RoundedRectangle(cornerRadius: 22, style: .continuous)
                .strokeBorder(Color.white.opacity(0.10), lineWidth: 1)
        )
        .shadow(color: Color.black.opacity(0.55), radius: 20, y: 10)
        .padding(.horizontal, 12)
        .padding(.top, 12)
        .padding(.bottom, 10)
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
