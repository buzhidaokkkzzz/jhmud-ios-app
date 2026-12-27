import SwiftUI
import WebKit

/// 主界面：墨金头部（品牌 + 状态 + 号位药丸）+ 圆角游戏卡片。
struct RootView: View {
    @EnvironmentObject private var model: AppModel
    @Environment(\.scenePhase) private var scenePhase
    @State private var showSettings = false

    private static let slotChars = ["壹", "贰", "叁", "肆", "伍", "陆", "柒", "捌", "玖", "拾"]

    var body: some View {
        ZStack {
            JHTheme.background.ignoresSafeArea()
            RadialGradient(colors: [JHTheme.gold.opacity(0.14), .clear], center: .top,
                           startRadius: 0, endRadius: 330)
                .ignoresSafeArea()
            VStack(spacing: 0) {
                header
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

    // MARK: - 头部

    private var header: some View {
        VStack(spacing: 12) {
            HStack(spacing: 10) {
                Image("BrandLogo")
                    .resizable()
                    .interpolation(.high)
                    .scaledToFill()
                    .frame(width: 40, height: 40)
                    .clipShape(RoundedRectangle(cornerRadius: 11, style: .continuous))
                    .overlay(
                        RoundedRectangle(cornerRadius: 11, style: .continuous)
                            .strokeBorder(JHTheme.gold.opacity(0.55), lineWidth: 1)
                    )
                    .shadow(color: Color.black.opacity(0.55), radius: 6, y: 3)

                VStack(alignment: .leading, spacing: 4) {
                    Text("江湖行")
                        .font(.system(size: 20, weight: .heavy, design: .serif))
                        .kerning(3)
                        .foregroundColor(JHTheme.goldLight)
                    HStack(spacing: 5) {
                        Circle()
                            .fill(JHTheme.green)
                            .frame(width: 6, height: 6)
                            .shadow(color: JHTheme.green.opacity(0.9), radius: 3)
                        Text(subtitle)
                            .font(.system(size: 10.5))
                            .foregroundColor(JHTheme.textDim)
                            .lineLimit(1)
                    }
                }

                Spacer(minLength: 4)

                circleButton("arrow.clockwise") { model.reloadActive() }
                circleButton("gearshape.fill") { showSettings = true }
            }
            .padding(.horizontal, 14)

            slotBar
        }
        .padding(.top, 4)
    }

    private var subtitle: String {
        "\(model.activeSlot) 号位 · \(keepAliveText) · 多开挂机"
    }

    private var keepAliveText: String {
        guard model.backgroundKeepAlive else { return "保活关闭" }
        return KeepAliveLocation.shared.isRunning ? "定位常驻" : "音频保活"
    }

    private func circleButton(_ symbol: String, action: @escaping () -> Void) -> some View {
        Button(action: action) {
            Image(systemName: symbol)
                .font(.system(size: 14, weight: .semibold))
                .foregroundColor(JHTheme.gold)
                .frame(width: 34, height: 34)
                .background(Circle().fill(Color.white.opacity(0.05)))
                .overlay(Circle().strokeBorder(JHTheme.gold.opacity(0.3), lineWidth: 1))
        }
        .buttonStyle(.plain)
    }

    private var slotBar: some View {
        ScrollView(.horizontal, showsIndicators: false) {
            HStack(spacing: 6) {
                ForEach(1...max(1, model.slotCount), id: \.self) { slot in
                    slotChip(slot)
                }
            }
            .padding(.horizontal, 14)
            .padding(.vertical, 2)
        }
    }

    private func slotChip(_ slot: Int) -> some View {
        let active = model.activeSlot == slot
        return Button {
            model.activeSlot = slot
        } label: {
            Text(Self.slotChars[(slot - 1) % Self.slotChars.count])
                .font(.system(size: 14, weight: .heavy, design: .serif))
                .foregroundColor(active ? Color(red: 0.14, green: 0.10, blue: 0.05)
                                        : Color(red: 0.73, green: 0.68, blue: 0.55))
                .frame(minWidth: 38)
                .frame(height: 30)
                .padding(.horizontal, 4)
                .background(
                    Group {
                        if active {
                            RoundedRectangle(cornerRadius: 9, style: .continuous)
                                .fill(JHTheme.goldGradient)
                        } else {
                            RoundedRectangle(cornerRadius: 9, style: .continuous)
                                .fill(Color.white.opacity(0.04))
                        }
                    }
                )
                .overlay(
                    RoundedRectangle(cornerRadius: 9, style: .continuous)
                        .strokeBorder(active ? JHTheme.goldLight.opacity(0.9) : JHTheme.gold.opacity(0.18),
                                      lineWidth: 1)
                )
                .shadow(color: active ? JHTheme.gold.opacity(0.35) : .clear, radius: 6, y: 2)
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
        .clipShape(RoundedRectangle(cornerRadius: 18, style: .continuous))
        .overlay(
            RoundedRectangle(cornerRadius: 18, style: .continuous)
                .strokeBorder(JHTheme.gold.opacity(0.32), lineWidth: 1)
        )
        .shadow(color: Color.black.opacity(0.55), radius: 18, y: 8)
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
