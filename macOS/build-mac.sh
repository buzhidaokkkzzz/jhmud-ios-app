#!/usr/bin/env bash
# 把 Electron 桌面端（01-客户端源码）打成 macOS 版：arm64 + x64 两个 .app / .zip / .dmg
# 只能在 macOS 上跑（需要 hdiutil / ditto / codesign），需要 Node 18+ 与网络（装 Electron）
#
# 用法：
#   ./build-mac.sh /path/to/01-客户端源码 [输出目录]
# 产物：
#   <输出目录>/江湖行-<版本>-mac-arm64.zip / .dmg
#   <输出目录>/江湖行-<版本>-mac-x64.zip   / .dmg
set -euo pipefail

SRC="${1:?用法: ./build-mac.sh <01-客户端源码目录> [输出目录]}"
OUT="${2:-$PWD/dist}"
HERE="$(cd "$(dirname "$0")" && pwd)"
WORK="$HERE/.mac-build"

if [[ "$(uname -s)" != "Darwin" ]]; then
  echo "只能在 macOS 上执行（需要 hdiutil / codesign）"
  exit 1
fi

rm -rf "$WORK"
mkdir -p "$WORK"
cp -R "$SRC/." "$WORK/"
rm -rf "$WORK/node_modules" "$WORK/dist" "$WORK/data"
cp "$HERE/mac-entry.js" "$WORK/mac-entry.js"

# 生成 mac 用的 package.json（入口、名称、electron-builder 配置、依赖版本）
node - "$WORK" <<'NODE'
const fs = require("fs");
const path = require("path");
const dir = process.argv[2];
const file = path.join(dir, "package.json");
const pkg = JSON.parse(fs.readFileSync(file, "utf8"));
pkg.name = "jianghu-desktop";
pkg.productName = "江湖行";
pkg.main = "mac-entry.js";
pkg.description = "江湖行桌面客户端 · macOS 版（多会话 + 自动重连）";
pkg.license = "UNLICENSED";
pkg.private = true;
pkg.scripts = { ...(pkg.scripts || {}), "dist:mac": "electron-builder --mac --arm64 --x64 --publish never" };
// 保留原 package.json 里可能已经存在的字段，只覆盖必要的
pkg.devDependencies = { ...(pkg.devDependencies || {}), "electron": "22.3.27", "electron-builder": "^24.13.3" };
pkg.build = {
  appId: "com.jianghu.desktop",
  productName: "江湖行",
  directories: { output: "dist", buildResources: "build" },
  files: ["**/*", "!data{,/**}", "!dist{,/**}", "!build{,/**}", "!*.md"],
  asar: true,
  npmRebuild: false,
  mac: {
    category: "public.app-category.utilities",
    target: [{ target: "dir", arch: ["arm64", "x64"] }],
  },
};
fs.writeFileSync(file, JSON.stringify(pkg, null, 2) + "\n");
NODE

cd "$WORK"
npm install --no-audit --no-fund
npx electron-builder --mac --arm64 --x64 --dir --publish never

VERSION="$(node -p "require('./package.json').version")"
mkdir -p "$OUT"

pack_one() {
  local app="$1" arch="$2"
  [[ -d "$app" ]] || { echo "跳过：找不到 $app"; return 0; }
  # 未签名 + ad-hoc 签名：Apple Silicon 必须至少有 ad-hoc 签名才能启动
  codesign --force --deep --sign - "$app"
  local base="$OUT/江湖行-${VERSION}-mac-${arch}"
  rm -f "${base}.zip" "${base}.dmg"
  ditto -c -k --keepParent "$app" "${base}.zip"
  local tmp="$WORK/dmg-${arch}"
  rm -rf "$tmp" && mkdir -p "$tmp"
  cp -R "$app" "$tmp/"
  ln -s /Applications "$tmp/Applications"
  hdiutil create -volname "江湖行 ${VERSION}" -srcfolder "$tmp" -ov -format UDZO "${base}.dmg" >/dev/null
  echo "已生成：${base}.zip / ${base}.dmg"
}

pack_one "$WORK/dist/mac-arm64/江湖行.app" "arm64"
pack_one "$WORK/dist/mac/江湖行.app" "x64"

ls -lh "$OUT"
