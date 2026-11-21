#!/usr/bin/env bash
# 外部注入 mock 层到构建产物 dist/ —— 不修改任何业务源码
# 复用上游 __dev-auth.js（XHR/fetch 拦截 + 登录态注入 + 缺失字段兜底代理），
# 增强为内联录制的上游真实 API 响应。
# 用法：bash scripts/inject/inject.sh <dist目录> <base路径>
#   base 路径默认 /XMYZStudentVue/，与 workflow 的 BASE_PATH 保持一致
set -euo pipefail

DIST="${1:-dist}"
BASE="${2:-/XMYZStudentVue/}"
SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"
# 规整 base：确保首尾都有斜杠
case "$BASE" in /*) ;; *) BASE="/$BASE";; esac
case "$BASE" in */) ;; *) BASE="$BASE/";; esac

if [ ! -f "$DIST/index.html" ]; then
  echo "[inject] 错误: $DIST/index.html 不存在"; exit 1
fi

# 1) 复制增强脚本到 dist 根（与 assets 平级）
cp "$SCRIPT_DIR/__dev-auth.js" "$DIST/__dev-auth.js"
echo "[inject] 已复制 __dev-auth.js -> $DIST/ (base=$BASE)"

# 2) 在 <head> 内、主 bundle script 之前注入引用（幂等：已存在则跳过）
if grep -q '__dev-auth.js' "$DIST/index.html"; then
  echo "[inject] index.html 已含注入引用，跳过"
else
  SRC="${BASE}__dev-auth.js"
  python3 - "$DIST/index.html" "$SRC" <<'PY'
import sys,re
p,src=sys.argv[1],sys.argv[2]
s=open(p,encoding='utf-8').read()
tag='<script src="%s"></script>' % src
m=re.search(r'(\s*)(<script type="module")',s)
if m:
    indent=m.group(1)
    s=s[:m.start()]+'\n'+indent+tag+'\n'+indent+m.group(2)+s[m.end():]
else:
    s=s.replace('</head>', '  '+tag+'\n  </head>')
open(p,'w',encoding='utf-8').write(s)
print('[inject] 已在 index.html 注入:',tag)
PY
fi

echo "[inject] 完成: dist 已注入外部 mock 层（业务源码零改动）"
