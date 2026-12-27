#!/usr/bin/env bash
# 巨魔（TrollStore）专用：零签名 IPA，不需要 Apple 账号 / 证书 / 描述文件
#   ./pack-trollstore.sh             → 主包，bundle id com.jianghuxing.personal.ios
#   SLOT=02 ./pack-trollstore.sh     → 第 02 份，bundle id ...ios02，可与主包及其它份共存
# 要求：macOS + Xcode（或 GitHub Actions 的 macos runner，见 .github/workflows/build-ipa.yml）
set -euo pipefail
cd "$(dirname "$0")"

SLOT="${SLOT:-}"
if [[ -n "$SLOT" ]]; then
  BUNDLE_ID="com.jianghuxing.personal.ios${SLOT}"
  DISPLAY_NAME="江湖行多开版 ${SLOT}"
  TAG="-slot${SLOT}"
else
  BUNDLE_ID="com.jianghuxing.personal.ios"
  DISPLAY_NAME="江湖行多开版"
  TAG=""
fi

if ! command -v xcodegen >/dev/null 2>&1; then
  echo "缺少 xcodegen，先执行: brew install xcodegen"
  exit 1
fi

rm -rf build
xcodegen generate
# Info.plist 是 xcodegen 生成的，改显示名（不同份号装在同一台机器上靠它区分）
/usr/libexec/PlistBuddy -c "Set :CFBundleDisplayName ${DISPLAY_NAME}" Support/Info.plist

# 不签名直接编 iphoneos（Release）：巨魔安装时自己用 CoreTrust 机制重签，不能带 get-task-allow
xcodebuild -project JiangHuXing.xcodeproj -scheme JiangHuXing -configuration Release \
  -sdk iphoneos -destination 'generic/platform=iOS' -derivedDataPath build \
  PRODUCT_BUNDLE_IDENTIFIER="${BUNDLE_ID}" \
  CODE_SIGNING_ALLOWED=NO CODE_SIGNING_REQUIRED=NO CODE_SIGN_IDENTITY="" \
  DEVELOPMENT_TEAM="" build

APP="build/Build/Products/Release-iphoneos/JiangHuXing.app"
[[ -d "$APP" ]] || { echo "构建产物不存在: $APP"; exit 1; }

rm -rf build/ipa
mkdir -p build/ipa/Payload
cp -R "$APP" build/ipa/Payload/

VER=$(grep -m1 -E '^[[:space:]]*MARKETING_VERSION:' project.yml | sed -E 's/.*"([^"]+)".*/\1/')
IPA="build/JiangHuXing-v${VER}-trollstore${TAG}.ipa"
rm -f "$IPA"
(cd build/ipa && zip -qry "../$(basename "$IPA")" Payload)

echo "已生成：${IPA} ($(du -h "${IPA}" | cut -f1))"
