#!/usr/bin/env bash
# r2t-batch.sh — 批次流水线：CLI反编译(串行) → 骨架适配 → 单文件编译校验
# 复用第0~2批固化的 r2t-adapt.cjs；不修改验收判定（验收由 r2t-verify.sh 独立完成）。
#
# 用法: bash scripts/r2t-batch.sh <组件hash1> <组件hash2> <组件hash3> ...
#   例: bash scripts/r2t-batch.sh CampaignManagePage-CIstESeP GradePage-BbPP7xQB
# 组件hash即 assets/<hash>.js 的文件名（不含.js），产物名 = hash 去掉 '-<hash后缀>'。
set -u
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ROOT"
ASSETS=/workspace/XMYZStudent/assets
TMP=/tmp/r2t-batch-$$
mkdir -p "$TMP"
FAIL=0

for idx in "$@"; do
  chunk="$ASSETS/${idx}.js"
  echo "════════ $idx ════════"
  if [ ! -f "$chunk" ]; then echo "  ✗ chunk不存在: $chunk"; FAIL=$((FAIL+1)); continue; fi
  # 产物名：取 '-' 前主名；特殊名原样
  base="${idx%%-*}"
  case "$idx" in
    VxTabs*) base="VxTabs" ;;
    useVoiceIdentity*) base="useVoiceIdentity" ;;
    voices-theme*) base="voices-theme" ;;
  esac
  outdir="$TMP/$base"; mkdir -p "$outdir"

  # Step2: CLI反编译（绝对路径原地）
  status=$(cd "$ASSETS" && NODE_PATH="$ROOT/node_modules" npx --yes @wakaru/cli@1.16.0 "$chunk" --vue-sfc --json -o "$outdir/out.js" 2>/dev/null | python3 -c "import sys,json;print(json.load(sys.stdin).get('status','ERR'))" 2>/dev/null || echo "JSON_FAIL")
  echo "  CLI: $status"
  sidecar="$outdir/${idx}.vue"
  [ -f "$sidecar" ] || { echo "  ✗ sidecar未产出"; FAIL=$((FAIL+1)); continue; }

  # Step3: 骨架适配
  node scripts/r2t-adapt.cjs "$sidecar" "src/r2t/${base}.vue" "$base" || { echo "  ✗ 适配失败"; FAIL=$((FAIL+1)); continue; }

  # 单文件编译校验
  NODE_PATH="$ROOT/node_modules" node - "$base" <<'JS' || { echo "  ✗ 编译校验失败"; FAIL=$((FAIL+1)); continue; }
const {parse,compileTemplate,compileScript}=require('@vue/compiler-sfc'),fs=require('fs');
const name=process.argv[2], s=fs.readFileSync(`src/r2t/${name}.vue`,'utf8');
const {descriptor,errors}=parse(s,{filename:name+'.vue'});
let te=[],se=[];
try{te=compileTemplate({source:descriptor.template.content,filename:name+'.vue',id:name}).errors}catch(e){te=[e.message]}
if(descriptor.scriptSetup){try{compileScript(descriptor,{id:name})}catch(e){se=[e.message]}}
if(errors.length||te.length||se.length){console.error('  编译错误:',errors.length,te.length,se.length,te.slice(0,2));process.exit(1)}
console.log(`  ✓ 编译校验通过 (template段${(s.match(/<template[ >]/g)||[]).length})`);
JS
done

echo "════════ 流水线完成，失败数=$FAIL ════════"
exit $FAIL
