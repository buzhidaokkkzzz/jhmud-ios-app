# 江湖行 · 苹果版方案（v0.1）

输入：`江湖行_完整源码与工具_v0.1.5_20261227.zip`（安卓 v0.1.5，versionCode 18；脚本 悬赏 v1.7.1 / 宗师 v8.1.2，418,624 字节）
以及 `E:/江湖行项目/01-客户端源码`（Windows 桌面 Electron 客户端）。

> **v0.1.5（2026-12-27）**：界面与图标**全部原创重做，不沿用旧项目任何素材/设计** —— ① 新主题「夜航青蓝」（靛蓝夜色 + 珊瑚橙强调色，`Theme/RootView/SettingsView` 重写）；② 新 App 图标「拂晓渡江」由 `iOS/Tools/make_icon.py` 纯矢量形状程序绘制（1024，不含任何外部图片）；③ 启动底色随新配色更新；④ 设置页顶部显示版本号；⑤ 顶栏收成**单行紧凑条**（30pt 图标 + 号位坞 + 30pt 圆钮，状态并入图标右下角圆点），去掉两行大头与背景光晕，游戏区多出约 60pt；⑥ 清理源码注释里残留的旧术语。
>
> （沿自 v0.1.2：`bot.js` 已删激活码功能，`zs.license.v1` 门禁 / 机器码 / 激活码输入 UI 全部移除，宗师直接可用；411,330 字节，md5 `24223ec2d588f451bc871672a325113f`）

**结论：能。** 两条路，难度完全不同：

| 路线 | 目标设备 | 改什么 | 难度 | 状态 |
|---|---|---|---|---|
| A. macOS 桌面版 | Mac（M 系列 / Intel） | 只加一个 mac 入口 + electron-builder 打包 | 低（半天） | `macOS/` 已给脚本，未在 Mac 上实跑 |
| B. iPhone / iPad 版（巨魔 TrollStore 安装） | iOS 14.0 beta2–16.6.1 / 16.7 RC / 17.0 | 重写原生外壳（Java → Swift），`bot.js` 去激活码后复用；免账号未签名 IPA + 常驻定位保活（音频兜底） | 中（1~2 天，需 Mac 或 GitHub Actions） | `iOS/` 完整 XcodeGen 工程；v0.1.0~0.1.5 均由 Actions 编译出包；v0.1.5 见最新 main run |

---

## 一、iOS 版：做了什么

安卓 App 共 4,734 行 Java，拆开看只有三件事：**WebView 装游戏页**、**注入 bot.js**、**原生保活/恢复**。前两件在 iOS 上是一比一映射的，第三件 v0.1.1 起按安卓「前台服务常驻」思路用常驻定位（主）+ 静音音频（兜底）实现（见下）。

| 安卓（JiangHuXingPersonalApp） | iOS（`iOS/Sources/`） | 说明 |
|---|---|---|
| `BaseSlotActivity` + `SlotRuntime`：WebView、加载、注入 | `SlotController.swift` | `WKNavigationDelegate`：didFinish 注入 `bot.js`，2 秒后 `JH_FONT_SET` |
| `WebSafety`：只允许 `http://175.178.190.184/`，其它 http(s) 外跳 | `SlotController.isAllowed` + `decidePolicyFor` | 同一套白名单 |
| `shouldInterceptRequest` 喂 `mud.local` 字体 | `BotInjector.swift` | iOS 拦不了 https，改为删掉 `FONTS.hsr.url` + 前置 `JH_FONT_B64.hsr`，脚本走 Blob URL（v1.68 桌面版同路） |
| 10 个 Activity/进程 + 10 个前台 Service | 1 个 App 内 10 个 WKWebView | 1 号位用系统持久数据仓；2~10 号位用 `nonPersistent()` + 自管 cookie/localStorage 快照（`SlotPersistence.swift`，20 秒 / 退后台落盘） |
| `SlotControl` 多开数量 1~10（AtomicFile） | `AppModel.slotCount`（UserDefaults） | 调小时先存快照再销毁 WebView |
| （iOS 版独立设计） | `RootView.swift`、`SettingsView.swift`、`Theme.swift` | **原创「夜航青蓝」主题**（与旧项目及其他版本无关）：单行紧凑顶栏（30pt 图标 + 状态圆点 + 号位胶囊坞 + 30pt 刷新/设置圆钮，无大标题两行头）+ 圆角游戏卡片；设置页为玻璃卡片（珊瑚橙开关 / 圆形步进 / 状态徽标 / 胶囊按钮）；非当前号位 `opacity 0` 但留在视图树，切号位不重载 |
| `JH_FONT_SET(0)`（脚本内部固定切 `hsr`） | didFinish 后 `JH_FONT_SET(1)` | 等价 |
| `ReleaseSecurity` / 激活码 | 不需要 | v0.1.2 起 `bot.js` 已删掉激活码功能（见下），App 不再显示机器码 |

`bot.js` 用到的全是标准浏览器 API（`localStorage`、JSONP、纯 JS sha256，无 `prompt`/无 `webkit.messageHandlers`/无 `GM_xmlhttpRequest`）。v0.1.2 已**删除激活码功能**：`zs.license.v1` 存储、`licActive/machineCode/activationForKey/checkKey/sha256hex`、`runZongshi / monitorTick / startRun` 三处门禁、面板「激活/激活码」两行与对应绑定脚本全部移除（`node --check` 通过，410 KB → 411,330 字节，md5 `24223ec2d588f451bc871672a325113f`）；原始带激活版本备份在 `_旧版参考_勿混入新项目/bot_v1.7.1_原版带激活.js`。

### 目录

```
江湖行_苹果版方案/          ← 整个目录直接当 GitHub 仓库根
├── .github/workflows/build-ipa.yml   云端出巨魔 IPA（macos-15 runner）
├── .gitignore / .gitattributes       忽略构建产物；统一 LF；bot.js 不做换行/文本转换
├── README.md
├── iOS/
│   ├── project.yml          XcodeGen 工程描述（bundle id com.jianghuxing.personal.ios，iOS 15+，iPhone+iPad；UIBackgroundModes=location+audio；AppIcon）
│   ├── ExportOptions.plist  pack-ipa.sh 用的导出模板（可选，证书路线）
│   ├── build-sim.sh         模拟器编译自检（不签名，不需要开发者账号）
│   ├── pack-trollstore.sh   ★ 巨魔用：零签名 IPA，不需要账号/证书
│   ├── pack-ipa.sh          证书路线 IPA（TEAM_ID=xxxx ./pack-ipa.sh，可选）
│   ├── Sources/
│   │   ├── JiangHuXingApp.swift
│   │   ├── AppModel.swift
│   │   ├── RootView.swift         夜航青蓝：单行紧凑顶栏（图标+号位坞+按钮）+ 游戏卡片
│   │   ├── SettingsView.swift     玻璃卡片设置页（JHXToggle / GlassPanel）
│   │   ├── Theme.swift            JHTheme 配色与渐变（靛蓝 + 珊瑚橙）
│   │   ├── SlotController.swift
│   │   ├── SlotPersistence.swift
│   │   ├── KeepAliveLocation.swift 常驻定位后台保活（主，对齐安卓前台服务常驻）
│   │   ├── KeepAliveAudio.swift   静音音频后台保活（兜底，不碰游戏页/脚本）
│   │   └── BotInjector.swift
│   ├── Tools/make_icon.py     原创图标生成脚本（PIL 纯几何绘制「拂晓渡江」，无外部素材）
│   ├── Resources/
│   │   ├── Assets.xcassets   AppIcon（1024，原创「拂晓渡江」：朝阳/远山/江面/帆船）、BrandLogo、LaunchBackground
│   │   ├── bot.js            ← 悬赏v1.7.1_宗师v8.1.2 · 已删激活码（411,330 B）
│   │   └── honkai-star-rail.woff2  ← 1.99 MB，运行时转 base64 内联进脚本
│   └── Support/             xcodegen generate 时自动生成 Info.plist（ATS 放行明文 HTTP）
└── macOS/
    ├── mac-entry.js
    └── build-mac.sh
```

### 巨魔（TrollStore）路线 —— 免账号、永久不过期

**前提先核对 iOS 版本**：TrollStore 2.x（当前 2.1.1，2026-04-01）只支持 **iOS 14.0 beta2 – 16.6.1、16.7 RC(20H18)、17.0**；**17.0.1 及以后（含 18 / 26 系列）永远不支持**（CoreTrust 洞 17.0.1 已修）。先装好 TrollStore 再往下。

**在 GitHub 上搭建（推荐：不用 Mac、不用 Apple 账号、不用证书）**

仓库已在本地 `git init` 并提交好 `main`，只差加 remote 推送：

```bash
cd 江湖行_苹果版方案
git remote add origin https://github.com/<你的账号>/<仓库名>.git
git push -u origin main
```

1. **push 即自动构建**：`push` 到 `main` 触发 `build-trollstore-ipa`（`macos-15` runner：装 xcodegen → `iOS/pack-trollstore.sh` → 上传 Artifact，保留 30 天，并把 IPA 同步到 `ipa-download` 分支作固定直链）。跑完进 Actions → 该次运行 → 底部 **Artifacts** → `jianghuxing-trollstore-ipa` → 解压得到 `JiangHuXing-v<版本>-trollstore.ipa`。
2. **共存包**：Actions → `build-trollstore-ipa` → **Run workflow** → `slot` 填 `02`（或 03…10）→ 产物 `JiangHuXing-v<版本>-trollstore-slot02.ipa`（bundle id `…ios02`，可与主包同装）。
3. **要直链安装（可选）**：`git tag ipa-v0.1.5 && git push origin ipa-v0.1.5` → workflow 自动建 GitHub Release 并把 IPA 挂上去；Release 页对 IPA 右键复制链接，Safari 打开 `apple-magnifier://install?url=<该直链>` 直接调起巨魔安装。固定直链（每次 main 构建覆盖）：`https://github.com/buzhidaokkkzzz/jhmud-ios-app/raw/ipa-download/JiangHuXing-v0.1.5-trollstore.ipa`
   - 直链要 **public** 仓库（private 的 Release 资源需登录才能下载）；private 就下 Artifact 再传手机。
4. 云端产物是**未签名 IPA**，只适合巨魔/自签，不适合 App Store；全程不需要任何签名密钥/Secret。

workflow 触发：`push main`（主包）/ `workflow_dispatch`（可填 slot）/ `push tag ipa-*`（建 Release）。文件：`.github/workflows/build-ipa.yml`。

**本机有 Mac 时出包**（不需要 Apple ID、证书、描述文件；输出未签名 IPA，巨魔安装时自己重签）：

```bash
brew install xcodegen          # 只需一次
cd iOS
./pack-trollstore.sh           # → build/JiangHuXing-v0.1.5-trollstore.ipa
SLOT=02 ./pack-trollstore.sh   # → 第 02 份，bundle id …ios02 / 名称「江湖行多开版 02」，可与主包同装
```

**装到手机**（三选一）：
1. IPA 用 AirDrop / 网盘 / 数据线进「文件」App → 点 IPA → 分享 → TrollStore（或直接打开时选 TrollStore）。
2. 把 IPA 扔到任意 HTTP 直链，Safari 打开 `apple-magnifier://install?url=<IPA 直链>` → 直接拉起巨魔安装（巨魔 2.0.12+ 内置支持的 URL Scheme）。
3. 打开 TrollStore → Apps/Files 里选 IPA 安装。

**巨魔带来的变化**
- 装完**永久有效**，不用 7 天重签、不限 3 个 App，不用开发者账号。
- **卸载只能在 TrollStore 的 Apps 列表里删**（系统设置里删不掉）。
- 巨魔不解除后台限制，但**后台保活是可以实现的**；v0.1.1 起（v0.1.2 沿用）对齐安卓版「前台服务常驻」的做法（默认开，设置里可关；**不改游戏页面、不改脚本**）：
  - `KeepAliveLocation.swift`（主）：`UIBackgroundModes=location` + `CLLocationManager` 持续定位（`allowsBackgroundLocationUpdates`、`pausesLocationUpdatesAutomatically=false`、`showsBackgroundLocationIndicator=true`）。状态栏常驻定位箭头 = 安卓常驻通知的等价物，系统把 App 当正在提供后台定位，退后台 / 锁屏不挂起。需要定位权限 **始终允许**（设置页有状态与一键跳设置）；位置只用于保活，不读取、不保存、不上传；
  - `KeepAliveAudio.swift`（兜底）：`UIBackgroundModes=audio` + `AVAudioSession(.playback)` + `AVAudioPlayer` 循环播 1 秒全 0 WAV；定位没授权时音频仍保活。来电/其它音频打断后自动接回，音频路由变化 / media services 重置自动恢复，5 秒看门狗自动重启；
  - 纯原生 API，无越狱/巨魔专属 entitlement 依赖，巨魔包和普通自签包都能用。
  - 改动：`Info.plist` 增加 `UIBackgroundModes = [location, audio]` 与两条定位用途说明、`AppModel.backgroundKeepAlive` 开关（默认开）、设置页保活状态行。
- **多开共存**：`SLOT=01…10` 各出一份 IPA 装到同一台手机（bundle id 不同，互不覆盖），每份 App 内部还能再开多号位。相当于把安卓的 slot01–slot10 flavors 直接搬过来。

### 证书路线（不用巨魔、也能用同一份工程）

```bash
brew install xcodegen
cd iOS
./build-sim.sh                 # 先验编译（模拟器，不签名）
open JiangHuXing.xcodeproj     # 选自己的 Team，插真机点 Run（免费 Apple ID 可用，7 天过期）
TEAM_ID=你的10位团队ID ./pack-ipa.sh   # 出签名 IPA（免费号 7 天）
```

### iOS 上的 4 个硬限制（改代码绕不过）

1. **后台保活对齐安卓「前台服务常驻」：定位常驻为主 + 静音音频兜底（已实现，不走页面/脚本）。** iOS 没有前台服务，等价做法是系统允许的后台定位通道：`UIBackgroundModes=location` + 持续定位，状态栏常驻定位箭头（相当于安卓的常驻通知），退后台/锁屏不挂起，进程和 WKWebView 连接都在；需授权「始终允许」。兜底为 `UIBackgroundModes=audio` 静音循环（打断恢复 + 看门狗）。详见 `KeepAliveLocation.swift` / `KeepAliveAudio.swift`。
2. **激活码已删除（v0.1.2）。** 原始 `bot.js`（v0.1.5）在宗师模块加了机器码绑定激活门禁（`zs.license.v1`）；v0.1.2 已把模块、三处门禁与面板 UI 全部删掉，宗师功能直接可用，App 不再显示机器码。如需回退带激活的原版：`_旧版参考_勿混入新项目/bot_v1.7.1_原版带激活.js`。
3. **多开是"单进程多 WebView"。** 不能像安卓那样一号位一进程一 Service。2~10 号位的 `nonPersistent` 数据仓不会自动落盘，所以 cookie 和 localStorage（含字号等）由 App 自己快照到 `Application Support/JHXSlots/slotN.json`；App 被杀时最多丢最近 20 秒的写入。10 个 WKWebView 内存很高，建议 3~5 个。
4. **分发走巨魔，不走 App Store。** App Store 过不了（WebView 套壳 + 游戏自动化 + 定位/静音保活）。巨魔（TrollStore）路线：免账号、免签名、装完永久、可装 10 份共存（见上）；但**只支持 iOS 14.0 beta2–16.6.1 / 16.7 RC / 17.0**，17.0.1+ 无解。系统超范围的退路：免费 Apple ID 自签（7 天重签、≤3 个 App，保活同样可用）或 99 美元/年账号。

---

## 二、macOS 桌面版：做了什么

`01-客户端源码` 本身就是 Electron 跨平台代码（`game-view.js` 已兼容新版 `WebContentsView`，非 win32 不建托盘），缺的只是 mac 入口和打包配置：

`macOS/mac-entry.js`（与现有 `linux-entry.js` 同思路）
- 数据目录：`~/Library/Application Support/jianghu-desktop`
- `main.js` 会 `Menu.setApplicationMenu(null)`，macOS 上会让 ⌘C/⌘V/⌘Q/⌘H 失效 → 这里补回「应用 / 编辑 / 窗口」最小菜单
- 点 Dock 图标把隐藏/最小化的主窗口找回来（`app.on('activate')`）

`macOS/build-mac.sh`（必须在 Mac 上跑）
```bash
./build-mac.sh /path/to/01-客户端源码 [输出目录]
# → 江湖行-1.1.0-mac-arm64.zip / .dmg
#    江湖行-1.1.0-mac-x64.zip   / .dmg
```
脚本做的事：拷贝源码到临时目录 → 写入 `mac-entry.js`、改 `package.json`（main、productName、electron-builder 配置）→ `npm i`（electron 22.3.27 + electron-builder 24）→ `electron-builder --mac --arm64 --x64 --dir` → `codesign --sign -` ad-hoc 签名（Apple Silicon 必须）→ `ditto` 打 zip、`hdiutil` 打 dmg。

注意事项：
- 需要 Node 18+，首次会下载两个架构的 Electron（约 180 MB）。
- 未做 Apple Developer ID 签名 + 公证：别人第一次打开要右键 → 打开（或 `xattr -dr com.apple.quarantine /Applications/江湖行.app`）。要正式分发需 99 美元/年账号，在 `package.json` 的 build 配置里加 `mac.identity` 与 notarize。
- 应用图标默认是 Electron 图标；把 1024×1024 的 `icon.icns` 放到构建目录 `build/` 即生效（现有 `brand_logo.png` 只有 512×512）。
- 想在 mac 上出"多开 + 自动启动"，继续用 `JIANGHU_AUTOSTART=N` 环境变量或原版配置即可，逻辑没动。

---

## 三、验证状态（如实）

| 项 | 状态 |
|---|---|
| zip 解包、源码/脚本核对（md5、版本、URL、注入点、JS 桥） | 已做（本机 Windows） |
| `mac-entry.js` Node 语法检查、字体 url 正则替换验证 | 已做（`node --check`；`mud.local` 1 处 → 0 处） |
| Swift 工程编译（GitHub Actions `macos-15` / Xcode 16.4 / iOS 18.5 SDK） | **已通过**：v0.1.0 run 52081447060、v0.1.1 run 52086449244/52091255534；v0.1.2~v0.1.5（去激活 + 原创界面/图标）见最新 main run |
| `pack-trollstore.sh` 出 IPA / 巨魔安装 | 出包 **已验证**（Release ipa-v0.1.0 / ipa-v0.1.1，包内结构已核对）；真机 TrollStore 安装 **NOT RUN** |
| 后台保活（v0.1.1 常驻定位为主 + 音频兜底） | 已实现：`KeepAliveLocation.swift`（requestAlways→持续定位、状态栏箭头、不自动暂停）+ `KeepAliveAudio.swift`；**真机锁屏/后台实测 NOT RUN** |
| 去激活脚本（v0.1.2） | 已做：`bot.js` 删 7 处激活相关代码块，`node --check` 通过，残留匹配 0，411,330 B / md5 `24223ec2…` |
| 原创界面 / 图标（v0.1.5） | 已完成：夜航青蓝主题（`Theme/RootView/SettingsView` 全部重写）+ `Assets.xcassets`（`make_icon.py` 自绘 AppIcon 1024 / BrandLogo / LaunchBackground）、`ASSETCATALOG_COMPILER_APPICON_NAME=AppIcon`；**真机观感与图标显示待装包确认** |
| `build-mac.sh` 出 dmg | **NOT RUN** — 同上，需在 Mac 上执行 |
| 安卓原生辅助功能（Cookie 重置、诊断导出、Watchdog 状态机、断线重连探针、SessionGuard） | 未移植（iOS 版只做了加载失败 6 秒×5 次自动重试；这些可在验证通过后按需补） |
