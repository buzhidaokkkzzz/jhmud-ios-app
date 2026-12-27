#!/usr/bin/env bash
# 模拟器编译自检（不签名，不需要开发者账号）：在 Mac 上执行
set -euo pipefail
cd "$(dirname "$0")"

if ! command -v xcodegen >/dev/null 2>&1; then
  echo "缺少 xcodegen，先执行: brew install xcodegen"
  exit 1
fi

xcodegen generate
xcodebuild -project JiangHuXing.xcodeproj -scheme JiangHuXing -configuration Debug \
  -destination 'generic/platform=iOS Simulator' -derivedDataPath build build

echo "OK -> build/Build/Products/Debug-iphonesimulator/JiangHuXing.app"
