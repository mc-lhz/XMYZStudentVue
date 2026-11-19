#!/usr/bin/env bash
# css-inline-batch.sh — CSS 内联单批流水线：内联→CSS专项→build→五项验收→commit→日志
# 用法: bash scripts/css-inline-batch.sh <批次号> <组件1> <组件2> ...
set -u
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ROOT"
BATCH="${1:?用法: css-inline-batch.sh <批次号> <组件...>}"
shift
COMPS=("$@")
TS=$(date '+%Y-%m-%d %H:%M %Z')

echo "════════ batch $BATCH | ${#COMPS[@]} 组件 ════════"

# 1) 内联
if ! node scripts/css-inline.cjs "${COMPS[@]}"; then
  echo "FAIL batch $BATCH 内联失败"; exit 1
fi
# 2) CSS 专项
if ! node scripts/css-verify.cjs "${COMPS[@]}"; then
  echo "内联失败回滚"; git checkout -- src/r2t; exit 1
fi
# 3) build
if ! npm run build >/tmp/css-batch-build.log 2>&1; then
  echo "build 失败回滚"; tail -15 /tmp/css-batch-build.log; git checkout -- src/r2t; exit 1
fi
# 4) 五项验收
V=$(bash scripts/r2t-verify.sh --all 2>&1)
echo "$V" | grep -E 'PASS|FAIL|检查|结果:|RMS' || true
if echo "$V" | grep -q '\[FAIL\]'; then
  echo "五项验收失败回滚"; git checkout -- src/r2t; exit 1
fi
# 5) commit
git add src/r2t
git commit -m "refactor(r2t-css): inline batch $BATCH - ${#COMPS[@]} components" -q
SHA=$(git rev-parse --short HEAD)
# 6) 日志
echo "[$TS] stage 3 | batch $BATCH | ${COMPS[*]} | 阶段 内联+验收+提交 | 结果 OK | $SHA; CSS专项${#COMPS[@]}/${#COMPS[@]}, build✅ 五项全PASS" >> progress/r2t-css-progress.md
git add progress/r2t-css-progress.md
git commit -m "refactor(r2t-css): progress log batch $BATCH" -q
echo "════════ batch $BATCH DONE $SHA ════════"
