#!/usr/bin/env bash
# 真机 IPA 打包（自动签名，需要 Apple ID 团队 ID）：
#   TEAM_ID=XXXXXXXXXX ./pack-ipa.sh
# 免费 Apple ID 也可以：Xcode → Settings → Accounts 登录后团队 ID 见 Apple ID 详情页。
set -euo pipefail
cd "$(dirname "$0")"

: "${TEAM_ID:?用法: TEAM_ID=你的10位团队ID ./pack-ipa.sh}"

if ! command -v xcodegen >/dev/null 2>&1; then
  echo "缺少 xcodegen，先执行: brew install xcodegen"
  exit 1
fi

mkdir -p build
xcodegen generate
sed "s/__TEAM_ID__/${TEAM_ID}/" ExportOptions.plist > build/ExportOptions.plist

xcodebuild -project JiangHuXing.xcodeproj -scheme JiangHuXing -configuration Release \
  -destination 'generic/platform=iOS' -archivePath build/JiangHuXing.xcarchive archive \
  DEVELOPMENT_TEAM="${TEAM_ID}" CODE_SIGN_STYLE=Automatic -allowProvisioningUpdates

xcodebuild -exportArchive -archivePath build/JiangHuXing.xcarchive \
  -exportOptionsPlist build/ExportOptions.plist -exportPath build/ipa -allowProvisioningUpdates

ls -lh build/ipa
