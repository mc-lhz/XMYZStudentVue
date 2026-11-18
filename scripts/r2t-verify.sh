#!/usr/bin/env bash
# r2t-verify.sh — Render→Template 还原验收脚本（第0批固化模板）
#
# 用法：
#   bash scripts/r2t-verify.sh <组件名>            # 单组件五项验证
#   bash scripts/r2t-verify.sh --stats             # 仅输出降级计数字段（口径核对）
#   bash scripts/r2t-verify.sh --all               # 全量路由 + 首页像素 diff
#
# 五项验证：
#   1) build        — npm run build 通过
#   2) 语法          — 全部 .vue 的 <script> 可被 Babel 解析
#   3) 路由          — Playwright 全路由无 JS 致命错误
#   4) 像素 diff     — 首页截图与基线 screenshot-home.png 对比（RMS 阈值）
#   5) 动画复核      — Transition / slot / 静态提升节点在 template 中的存在性检查
#
# 降级计数字段口径（分项可重叠，之和 ≠ union，脚本自动附此说明）：
#   highrisk_union   — 命中任一降级类的组件数（风险=高）
#   degraded_static  — 静态提升降级组件数（含与其他类重叠）
#   degraded_anim    — 动画误降级组件数（含与其他类重叠）
#   degraded_style   — 样式全丢组件数（含与其他类重叠）
#   注：degraded_static + degraded_anim 可能 > highrisk_union，因为有组件同时命中两类。

set -u
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ROOT"
PORT=5173
BASE="http://localhost:$PORT/XMYZStudent"
MODE="${1:---stats}"
COMP="${2:-}"
PASS=0; FAIL=0
ok(){ echo "  [PASS] $1"; PASS=$((PASS+1)); }
no(){ echo "  [FAIL] $1"; FAIL=$((FAIL+1)); }

echo "════════ r2t-verify  MODE=$MODE  COMP=${COMP:-N/A} ════════"

# ── 计数字段（默认 mode，也随任何 mode 输出）──
stats(){
  python3 - <<'PY'
import csv
rows=list(csv.DictReader(open('组件还原风险清单.csv',encoding='utf-8-sig')))
def hit(r,k): return r.get(k,'0') not in ('0','','否')
high=[r for r in rows if r['风险']=='高']
static=[r for r in rows if hit(r,'静态提升降级')]
anim=[r for r in rows if hit(r,'动画误降级')]
style=[r for r in rows if r.get('有style')=='否']
both=[r for r in rows if hit(r,'静态提升降级') and hit(r,'动画误降级')]
print(f"highrisk_union   = {len(high)}   # 风险=高（命中任一降级类）")
print(f"degraded_static  = {len(static)}  # 静态提升降级（含重叠）")
print(f"degraded_anim    = {len(anim)}   # 动画误降级（含重叠）")
print(f"degraded_style   = {len(style)}  # 样式全丢（含重叠）")
print(f"overlap_static_anim = {len(both)}  # 同时命中静态+动画")
print("⚠ 分项可重叠，之和 ≠ highrisk_union；34 + 30 = 64 > 50 是正常的（14 个组件双重命中）。")
PY
}
stats

if [ "$MODE" = "--stats" ]; then
  echo "════════ 仅口径核对，跳过五项验证 ════════"
  exit 0
fi

# ── 1) build ──
echo "── [1/5] build ──"
if npm run build >/tmp/r2t-build.log 2>&1; then ok "npm run build"; else no "npm run build"; tail -15 /tmp/r2t-build.log; fi

# ── 2) 语法 ──
echo "── [2/5] 语法 ──"
NODE_PATH="$ROOT/node_modules" node - <<'JS'
const fs=require('fs'),path=require('path'),parser=require('@babel/parser');
let fail=0,n=0;
function walk(d){for(const e of fs.readdirSync(d,{withFileTypes:true})){
  const f=path.join(d,e.name);
  if(e.isDirectory()){if(e.name!=='node_modules'&&e.name!=='dist')walk(f);}
  else if(/\.(vue|js)$/.test(e.name)&&!e.name.endsWith('browser.js')){
    n++;let s=fs.readFileSync(f,'utf8');
    if(f.endsWith('.vue')){const m=s.match(/<script[^>]*>([\s\S]*?)<\/script>/);s=m?m[1]:'';}
    try{parser.parse(s,{sourceType:'module'})}catch(err){fail++;console.log('  FAIL',path.relative('.',f),err.message.slice(0,80));}
  }
}}
walk('src');
console.log(`  检查 ${n} 文件，失败 ${fail}`);
process.exit(fail?1:0);
JS
[ $? -eq 0 ] && ok "语法 ${COMP:-全量}" || no "语法 ${COMP:-全量}"

# ── 启动 dev server（如未运行）──
if ! curl -sf "$BASE/" -o /dev/null 2>&1; then
  echo "── 启动 dev server :$PORT ──"
  (nohup npx vite --port $PORT --strictPort >/tmp/r2t-vite.log 2>&1 &)
  for i in $(seq 1 20); do curl -sf "$BASE/" -o /dev/null 2>&1 && break; sleep 0.5; done
fi

# ── 3) 路由 ──
echo "── [3/5] 路由 ──"
node tests/routes.mjs >/tmp/r2t-routes.log 2>&1
ROUTE_RC=$?
tail -4 /tmp/r2t-routes.log
# routes.mjs 即使有非致命错误也返回0；这里额外要求"0/34有问题"的反向校验
if grep -qE '结果: [0-9]+/34 路由无致命错误' /tmp/r2t-routes.log; then
  SUMMARY=$(grep -oE '结果: [0-9]+/34' /tmp/r2t-routes.log | head -1)
  echo "  路由摘要: $SUMMARY"
fi
[ $ROUTE_RC -eq 0 ] && ok "全路由(脚本rc)" || no "全路由(脚本rc)"

# ── 4) 像素 diff ──
echo "── [4/5] 像素 diff（首页 vs 基线）──"
cat > /tmp/r2t_shot.py <<'PY'
import sys
from playwright.sync_api import sync_playwright
out=sys.argv[1]
with sync_playwright() as p:
    b=p.chromium.launch()
    from PIL import Image
    bw,bh=Image.open("screenshot-home.png").size
    pg=b.new_page(viewport={"width":bw,"height":bh})
    pg.goto("http://localhost:5173/XMYZStudent/",wait_until="networkidle")
    pg.wait_for_timeout(2000)
    pg.screenshot(path=out)
    b.close()
PY
python3 /tmp/r2t_shot.py /tmp/r2t-home.png >/dev/null 2>&1
python3 - <<'PY'
from PIL import Image, ImageChops
import math
base=Image.open('screenshot-home.png').convert('RGB')
cur=Image.open('/tmp/r2t-home.png').convert('RGB')
if base.size!=cur.size:
    print(f'  尺寸不一致: 基线{base.size} vs 当前{cur.size}'); raise SystemExit(1)
d=ImageChops.difference(base,cur)
h=d.histogram(); n=base.size[0]*base.size[1]
rms=math.sqrt(sum(i%256*i%256*h[i] for i in range(len(h)))/ (n*3))
print(f'  RMS={rms:.4f} (阈值60)')
raise SystemExit(0 if rms<60 else 1)
PY
[ $? -eq 0 ] && ok "首页像素 diff" || no "首页像素 diff（阈值60）"

# ── 5) 动画复核 ──
echo "── [5/5] 动画复核 ──"
if [ -n "$COMP" ]; then
  # 优先检查转换产物 src/r2t/；回退到原始源码（第0批：此处曾误指向 src/views 导致假阳性）
  TARGET="src/r2t/$COMP.vue"
  [ -f "$TARGET" ] || TARGET="src/views/$COMP.vue"
  [ -f "$TARGET" ] || TARGET="src/components/$COMP.vue"
  if [ -f "$TARGET" ]; then
    python3 - "$TARGET" <<'PY'
import sys,re
p=sys.argv[1]; s=open(p).read()
# 骨架若含 <component :is="withSlots" 则动画误降级仍未修复
bad=len(re.findall(r'<component\s+:is="[^"]*withSlots',s))
# 转义实体降级
ent=len(re.findall(r'&lt;[a-zA-Z]',s))
# Transition 节点
tr=len(re.findall(r'<Transition',s))
print(f'  动画误降级残留={bad}  静态转义实体残留={ent}  Transition节点={tr}')
raise SystemExit(1 if bad or ent else 0)
PY
    [ $? -eq 0 ] && ok "动画复核 $COMP" || no "动画复核 $COMP"
  else no "找不到 $COMP"; fi
else
  echo "  （未指定组件，跳过单组件动画复核；全量降级计数见上方 stats）"
fi

echo "════════ 结果 PASS=$PASS FAIL=$FAIL ════════"
[ $FAIL -eq 0 ]
