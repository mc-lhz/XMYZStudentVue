/**
 * r2t-adapt.cjs — 把 Wakaru .vue 骨架适配为项目可运行组件
 *
 * 用法: node scripts/r2t-adapt.cjs <骨架.vue> <输出.vue> <组件名>
 *
 * 做三件事（结构可用性，不碰模板语义）：
 *   1) import 路径映射（通用符号索引）：
 *      - index-xxx.js       → @/shared/runtime（applyDirectives→withDirectives 别名修正）
 *      - <Component>-xxx.js → @/components/<Component>.vue
 *      - 其余 hash 文件      → 逐符号在 src/{api,composables,store,shared} 查导出模块
 *   2) 静态提升转义还原：<template> 段内 &lt;/&gt;/&quot; 等实体还原为真实 SVG/节点
 *   3) CSS 回填：<style scoped src="@/styles/pages/<组件名>.css">（仅当样式文件存在）
 *
 * 不做：变量名语义化（骨架保留 refValN 等，符合"推断项标注"原则）
 */
const fs = require('fs')
const path = require('path')

const [src, dst, compName] = process.argv.slice(2)
if (!src || !dst || !compName) {
  console.error('用法: node r2t-adapt.cjs <骨架.vue> <输出.vue> <组件名>')
  process.exit(2)
}
const ROOT = path.resolve(__dirname, '..')

// ── 构建符号索引：导出名 → 模块路径 ──
const symbolIndex = {}
function indexExports(file, modPath) {
  let txt
  try { txt = fs.readFileSync(file, 'utf8') } catch (e) { return }
  // export { a as b, c, ... } —— 同时登记原名与别名作为 key，值始终是模块路径 modPath
  for (const m of txt.matchAll(/export\s*\{([^}]+)\}/g)) {
    for (const item of m[1].split(',')) {
      const parts = item.trim().split(/\s+as\s+/).map((x) => (x || '').trim())
      const orig = parts[0], expAlias = parts[1]
      if (/^[A-Za-z_$][\w$]*$/.test(orig)) symbolIndex[orig] = modPath
      if (expAlias && /^[A-Za-z_$][\w$]*$/.test(expAlias)) symbolIndex[expAlias] = modPath
    }
  }
  // export function/const/let/class foo
  for (const m of txt.matchAll(/export\s+(?:async\s+)?(?:function|const|let|class)\s+([A-Za-z_$][\w$]*)/g)) {
    symbolIndex[m[1]] = modPath
  }
}
for (const dir of ['api', 'composables', 'store', 'shared']) {
  const d = path.join(ROOT, 'src', dir)
  if (!fs.existsSync(d)) continue
  for (const f of fs.readdirSync(d)) {
    if (!f.endsWith('.js') || f === 'browser.js') continue
    indexExports(path.join(d, f), `@/${dir}/${f.replace(/\.js$/, '')}`)
  }
}
// runtime 的显式导出（最低优先级，仅当别处查不到）
indexExports(path.join(ROOT, 'src/shared/runtime.js'), '@/shared/runtime')

let s = fs.readFileSync(src, 'utf8')

// ── 1) import 映射 ──
const componentNames = new Set(['PageHeader','PageFooter','PageBreadcrumb','ToastContainer',
  'VxTabs','VxLoading','VxFooter','FeedbackDrawer','PrivacyPolicyModal','LoginModal',
  'MusicPlayer','VxHeader','VxMenu','AppHeader','AppFooter'])
const RUNTIME_ALIAS = { applyDirectives: 'withDirectives' }
let mapped = 0, unresolved = []

s = s.replace(/import\s*\{([^}]+)\}\s*from\s*["']\.\/([\w-]+)\.js["'];?/g, (full, names, file) => {
  const syms = names.split(',').map((x) => x.trim()).filter(Boolean)
  // a) index runtime bundle
  if (file.startsWith('index-')) {
    const fixed = syms.map((n) => RUNTIME_ALIAS[n] || n).join(', ')
    mapped++
    return `import { ${fixed} } from "@/shared/runtime";`
  }
  // b) 组件 import
  const compMatch = file.match(/^([A-Za-z]+)-/)
  if (compMatch && componentNames.has(compMatch[1])) {
    mapped++
    return `import { ${names.trim()} } from "@/components/${compMatch[1]}.vue";`
  }
  // b2) browser-*.js → 第三方 QR 库桥接 @/utils/browser（mathHelper_zb5 等导出符号）
  if (file.startsWith('browser-')) {
    mapped++
    return `import { ${names.trim()} } from "@/utils/browser";`
  }
  // c) 逐符号查符号索引，按模块分组（兼容 `A as B` 别名语法）
  const groups = {}
  for (const sym of syms) {
    // 查索引时原名与别名都试（源文件可能只导出原名，骨架 import 时另起别名）
    const aliasM = sym.match(/^([A-Za-z_$][\w$]*)\s+as\s+([A-Za-z_$][\w$]*)$/)
    let mod = symbolIndex[sym]
    if (!mod && aliasM) mod = symbolIndex[aliasM[1]] || symbolIndex[aliasM[2]]
    if (mod) (groups[mod] ||= []).push(sym)
    else unresolved.push(sym)
  }
  const keys = Object.keys(groups)
  if (keys.length) {
    mapped++
    return keys.map((mod) => `import { ${groups[mod].join(', ')} } from "${mod}";`).join('\n')
  }
  return `/* TODO r2t: 未映射 import ${names.trim()} from ${file} */`
})

// 合并重复的 @/shared/runtime import
const runtimeSyms = []
s = s.replace(/^\s*import \{ ([^}]+) \} from "@\/shared\/runtime";\s*$/gm, (_, names) => {
  runtimeSyms.push(...names.split(',').map((x) => x.trim()))
  return ''
})
if (runtimeSyms.length) {
  const uniq = [...new Set(runtimeSyms)].join(', ')
  s = `import { ${uniq} } from "@/shared/runtime";\n` + s
}

// ── 2) 静态提升转义还原 ──
// 先按 template 段处理，再全局兜底：Wakaru 的嵌套 <template> 会让非贪婪正则
// 在第一处 </template> 截断，导致后续段落内的静态 SVG 仍被转义（PageHeader 曾漏 9 处）。
// 兜底只还原「&lt; 后跟标签字符」的形态，避免误伤 script 里的普通数据字符串。
let unescaped = 0
const entityCount = (t) => (t.match(/&(?:lt|gt|quot|#39|apos);/g) || []).length
const beforeEnt = entityCount(s)
s = s.replace(/&lt;([a-zA-Z/!])/g, '<$1')
     .replace(/&gt;/g, '>')
     .replace(/&quot;/g, '"')
     .replace(/&(?:apos|#39);/g, "'")
unescaped = beforeEnt - entityCount(s)

// ── 2.5) 动画误降级修复：<component :is="withSlots" ...> → <Transition ...> ──
// withSlots 在 runtime 中是 Transition 的确定 re-export（非猜测映射）。
// Wakaru 把 <Transition> 反编译成动态组件写法，运行时等价但语义退化，机械还原。
// 仅当 :is 值恰为 withSlots 时替换；其它 :is 动态组件保持不动。
let animFixed = 0
// 前置校验：仅当所有 <component :is="…"> 都是 withSlots、且开/闭标签数相等时，
// 才能安全地把对应 </component> 也改成 </Transition>；否则不动（避免误伤真动态组件）。
const compOpenAll = (s.match(/<component\s+:is=/g) || []).length
const compOpenSlots = (s.match(/<component\s+:is="withSlots"/g) || []).length
const compClose = (s.match(/<\/component>/g) || []).length
const safeToFix = compOpenAll === compOpenSlots && compOpenSlots === compClose
if (safeToFix && compOpenSlots) {
  s = s.replace(/<component\s+:is="withSlots"(\s[^>]*?)?(\/?)>/g, (full, attrs = '', slash = '') => {
    animFixed++
    return `<Transition${attrs}${slash ? ' ' + slash : ''}>`
  })
  s = s.replace(/<\/component>/g, '</Transition>')
} else if (compOpenSlots) {
  console.error(`  ⚠ ${compName}: withSlots降级${compOpenSlots}处但开/闭标签不匹配(开${compOpenAll}/闭${compClose})，跳过自动修复，需人工`)
}
// 移除 withSlots import（可能与其他符号同行，需从 import 列表剔除）
if (animFixed) {
  s = s.replace(/import\s*\{([^}]+)\}\s*from\s*["']@\/shared\/runtime["'];?/g, (full, names) => {
    const kept = names.split(',').map((x) => x.trim()).filter((x) => x && x !== 'withSlots')
    if (!kept.length) return ''
    return `import { ${kept.join(', ')} } from "@/shared/runtime";`
  })
  // 清除空的 import 行
  s = s.replace(/import\s*\{\s*\}\s*from\s*["'][^"']+["'];?\s*/g, '')
}

// ── 3) CSS 回填（仅当样式文件存在）──
const cssRel = `src/styles/pages/${compName}.css`
let cssNote = '无对应样式文件（跳过）'
if (fs.existsSync(path.join(ROOT, cssRel))) {
  const styleTag = `\n<style scoped src="@/styles/pages/${compName}.css"></style>\n`
  if (!/<style/.test(s)) { s = s.trimEnd() + '\n' + styleTag; cssNote = `@/styles/pages/${compName}.css` }
} else {
  // 公共组件可能在 styles/components 或内联，检查备用路径
  const alt = `src/styles/${compName}.css`
  if (fs.existsSync(path.join(ROOT, alt))) {
    const styleTag = `\n<style scoped src="@/styles/${compName}.css"></style>\n`
    if (!/<style/.test(s)) { s = s.trimEnd() + '\n' + styleTag; cssNote = `@/styles/${compName}.css` }
  }
}

// ── 4) 降级检测（报告）──
const animBad = (s.match(/<component\s+:is="[^"]*withSlots/g) || []).length
const tmplCount = (s.match(/<template[\s>]/g) || []).length
const entLeft = (s.match(/&lt;[a-zA-Z]/g) || []).length
if (animBad) console.error(`  ⚠ ${compName}: ${animBad} 处 withSlots 动画误降级残留（未修复）`)
if (entLeft) console.error(`  ⚠ ${compName}: ${entLeft} 处转义实体残留`)
if (tmplCount > 1) console.error(`  ⚠ ${compName}: ${tmplCount} 个 <template> 段（含嵌套则正常）`)
if (unresolved.length) console.error(`  ⚠ ${compName}: 未映射符号 [${[...new Set(unresolved)].join(', ')}]`)

fs.mkdirSync(path.dirname(dst), { recursive: true })
fs.writeFileSync(dst, s)
console.log(`  ✓ ${compName}: import映射 ${mapped} 处, 转义还原 ${unescaped} 处, 动画降级修复 ${animFixed} 处, CSS ${cssNote}, 模板段 ${tmplCount}`)
