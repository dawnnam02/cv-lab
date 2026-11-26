#!/bin/sh
# PPT 발표자료를 다시 만든다. 그림은 옆 폴더의 HTML 발표자료에서 이름(data-fig)으로 가져온다.
# 사용: NODE_MODULES=<node_modules 경로> SKILL_DIR=<pptx 스킬 경로> BUILD_DIR=<OneDrive 밖 임시 폴더> sh make.sh
# node_modules에는 pptxgenjs, react, react-dom, react-icons, sharp가 있어야 한다.
#
# 이 폴더는 OneDrive 안이다. 여기서 pptx를 여러 번 덮어쓰면 Office 동기화가 여러 판을 합칠 수 있으므로
# OneDrive 밖에서 만들고 미리보기를 확인한 뒤, PowerPoint가 닫혀 있을 때 한 번만 옮긴다.
set -e
cd "$(dirname "$0")"
DECK="../레이저삼각측량_레이저카메라_선정.pptx"
mkdir -p "$BUILD_DIR/preview"
OUT="$(cygpath -w "$BUILD_DIR/deck.pptx")" HTML="$(cygpath -w "$PWD/../레이저삼각측량_레이저카메라_선정.html")" NODE_PATH="$NODE_MODULES" node build_deck.js
PYTHONUTF8=1 python "$SKILL_DIR/scripts/office/validate.py" "$BUILD_DIR/deck.pptx"
powershell.exe -NoProfile -ExecutionPolicy Bypass -File render.ps1 "$(cygpath -w "$BUILD_DIR/deck.pptx")" "$(cygpath -w "$BUILD_DIR/preview")" 1600
echo "미리보기를 확인한 뒤 한 번만 옮긴다:  cp \"$BUILD_DIR/deck.pptx\" \"$DECK\""
