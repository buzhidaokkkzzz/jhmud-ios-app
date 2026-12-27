import SwiftUI

/// 江湖行 · 夜航青蓝主题（独立设计：靛蓝夜色 + 珊瑚橙强调色）
enum JHTheme {
    static let bgTop = Color(red: 0.043, green: 0.102, blue: 0.173)      // #0B1A2C
    static let bgBottom = Color(red: 0.031, green: 0.086, blue: 0.145)   // #081625
    static let accent = Color(red: 1.000, green: 0.478, blue: 0.349)     // #FF7A59
    static let accentSoft = Color(red: 1.000, green: 0.706, blue: 0.541) // #FFB48A
    static let coralDeep = Color(red: 0.949, green: 0.361, blue: 0.239)  // #F25C3D
    static let cyan = Color(red: 0.361, green: 0.784, blue: 0.910)       // #5CC8E8
    static let ink = Color(red: 0.918, green: 0.949, blue: 0.980)        // #EAF2FA
    static let dim = Color(red: 0.549, green: 0.639, blue: 0.722)        // #8CA3B8
    static let ok = Color(red: 0.310, green: 0.839, blue: 0.612)         // #4FD69C
    static let night = Color(red: 0.039, green: 0.086, blue: 0.149)      // #0A1626

    static let accentGradient = LinearGradient(
        colors: [Color(red: 1.0, green: 0.643, blue: 0.478), coralDeep],
        startPoint: .topLeading,
        endPoint: .bottomTrailing
    )
    static let background = LinearGradient(
        colors: [bgTop, bgBottom],
        startPoint: .top,
        endPoint: .bottom
    )

    static let cardFill = Color.white.opacity(0.055)
    static let cardStroke = Color.white.opacity(0.10)
    static let divider = Color.white.opacity(0.07)
}
