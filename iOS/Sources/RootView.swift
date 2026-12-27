import SwiftUI
import WebKit

struct RootView: View {
    @EnvironmentObject private var model: AppModel
    @Environment(\.scenePhase) private var scenePhase
    @State private var showSettings = false

    private static let gold = Color(red: 0.84, green: 0.72, blue: 0.47)
    private static let muted = Color(red: 0.64, green: 0.65, blue: 0.55)
    private static let background = Color(red: 0.09, green: 0.10, blue: 0.08)

    var body: some View {
        VStack(spacing: 0) {
            header

            // 所有号位的 WKWebView 同时挂载，非当前号位 opacity 0：
            // 这样非当前号位的 JS 计时器不会被回收，切号位也不重新加载。
            ZStack {
                Color.black
                ForEach(1...max(1, model.slotCount), id: \.self) { slot in
                    SlotWebView(slot: slot)
                        .opacity(model.activeSlot == slot ? 1 : 0)
                        .allowsHitTesting(model.activeSlot == slot)
                }
            }
            .frame(maxWidth: .infinity, maxHeight: .infinity)
        }
        .background(Self.background.ignoresSafeArea())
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
        .onReceive(Timer.publish(every: 20, on: .main, in: .common).autoconnect()) { _ in
            model.saveAllSnapshots()
        }
    }

    private var header: some View {
        HStack(spacing: 6) {
            ScrollView(.horizontal, showsIndicators: false) {
                HStack(spacing: 3) {
                    ForEach(1...max(1, model.slotCount), id: \.self) { slot in
                        Button {
                            model.activeSlot = slot
                        } label: {
                            Text(slotLabel(slot))
                                .font(.system(size: 11, weight: .bold, design: .serif))
                                .foregroundColor(model.activeSlot == slot ? Self.gold : Self.muted)
                                .padding(.horizontal, 7)
                                .frame(height: 28)
                                .background(model.activeSlot == slot ? Color(red: 0.24, green: 0.20, blue: 0.13) : Color(red: 0.14, green: 0.15, blue: 0.11))
                                .overlay(
                                    RoundedRectangle(cornerRadius: 4)
                                        .stroke(model.activeSlot == slot ? Self.gold : Self.muted.opacity(0.4), lineWidth: 1)
                                )
                        }
                    }
                }
                .padding(.vertical, 4)
            }
            Button("刷新") { model.reloadActive() }
                .font(.system(size: 13))
                .foregroundColor(Self.gold)
            Button("设置") { showSettings = true }
                .font(.system(size: 13))
                .foregroundColor(Self.gold)
        }
        .padding(.horizontal, 6)
        .background(Self.background)
    }

    private func slotLabel(_ slot: Int) -> String {
        let labels = ["壹号", "贰号", "叁号", "肆号", "伍号", "陆号", "柒号", "捌号", "玖号", "拾号"]
        return (slot >= 1 && slot <= labels.count) ? labels[slot - 1] : "\(slot)号"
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
