import SwiftUI

/// 江湖行 · 墨金主题（与游戏内暗金风格统一）
enum JHTheme {
    static let bgTop = Color(red: 0.051, green: 0.071, blue: 0.051)      // #0D120D
    static let bgBottom = Color(red: 0.027, green: 0.039, blue: 0.027)   // #070A07
    static let goldLight = Color(red: 0.965, green: 0.890, blue: 0.706)  // #F6E3B4
    static let gold = Color(red: 0.847, green: 0.718, blue: 0.478)       // #D8B77A
    static let goldDeep = Color(red: 0.725, green: 0.557, blue: 0.310)   // #B98E4F
    static let inkText = Color(red: 0.937, green: 0.902, blue: 0.812)    // #EFE6CF
    static let textDim = Color(red: 0.604, green: 0.616, blue: 0.537)    // #9A9D89
    static let green = Color(red: 0.373, green: 0.816, blue: 0.541)      // #5FD08A
    static let red = Color(red: 0.910, green: 0.560, blue: 0.440)

    static let goldGradient = LinearGradient(colors: [goldLight, goldDeep], startPoint: .top, endPoint: .bottom)
    static let background = LinearGradient(colors: [bgTop, bgBottom], startPoint: .top, endPoint: .bottom)

    static let cardFill = Color.white.opacity(0.032)
    static let cardStroke = gold.opacity(0.20)
    static let rowDivider = Color.white.opacity(0.05)
}
