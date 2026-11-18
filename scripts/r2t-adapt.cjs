/**
 * r2t-adapt.cjs — 把 Wakaru .vue 骨架适配为项目可运行组件（第0批固化模板）
 *
 * 用法: node scripts/r2t-adapt.cjs <骨架.vue> <输出.vue> <组件名>
 *
 * 做三件事（结构可用性，不碰模板语义）：
 *   1) import 路径映射：hash 文件名 → 项目模块别名
 *      - ./PageHeader-xxx.js  → @/components/PageHeader.vue
 *      - ./ticket-xxx.js      → @/api/ticket
 *      - ./index-xxx.js       → @/shared/runtime（符号名 applyDirectives→withDirectives 等）
 *   2) CSS 回填：<style scoped src="@/styles/pages/<组件名>.css">
 *   3) 降级项检测：转义实体 / withSlots 动画误降级 → 报告到 stderr（不自动改，交人工/第1批）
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

let s = fs.readFileSync(src, 'utf8')

// ── 1) import 路径映射 ──
const componentNames = ['PageHeader', 'PageFooter', 'PageBreadcrumb', 'ToastContainer', 'VxTabs', 'VxLoading', 'FeedbackDrawer', 'PrivacyPolicyModal', 'LoginModal', 'MusicPlayer', 'VxFooter']
const apiBundles = {
  ticket: ['reviewAdminTicketActivities', 'reviewAdminTicketTickets', 'batchReviewAdminTicketTickets', 'exportAdminTicketActivity', 'getAdminTicketActivitiesById', 'verifyAdminTicket', 'useAdminTicketVerify'],
  campaign: ['getCampaigns', 'getCampaign', 'createCampaign', 'updateCampaign', 'deleteCampaign'],
  user: ['useUserStore', 'login', 'logout', 'getUserInfo'],
}

let mapped = 0
s = s.replace(/import\s*\{([^}]+)\}\s*from\s*["']\.\/([\w-]+)\.js["'];?/g, (full, names, file) => {
  const syms = names.split(',').map((x) => x.trim()).filter(Boolean)
  // 组件 import
  const compMatch = file.match(/^([A-Za-z]+)-/)
  if (compMatch && componentNames.includes(compMatch[1])) {
    mapped++
    return `import { ${names.trim()} } from "@/components/${compMatch[1]}.vue";`
  }
  // index runtime bundle
  if (file.startsWith('index-')) {
    const fixed = syms.map((n) => (n === 'applyDirectives' ? 'withDirectives' : n)).join(', ')
    mapped++
    return `import { ${fixed} } from "@/shared/runtime";`
  }
  // api bundle：按符号归属推断模块
  let apiMod = null
  for (const [mod, syms2] of Object.entries(apiBundles)) {
    if (syms.some((n) => syms2.includes(n))) { apiMod = mod; break }
  }
  if (apiMod) { mapped++; return `import { ${names.trim()} } from "@/api/${apiMod}";` }
  // 兜底：保留但标 TODO
  return `/* TODO r2t: 未映射 import */ ${full}`
})

// 合并重复的 @/shared/runtime import（骨架每个符号一行）
const runtimeImports = []
s = s.replace(/^import \{ ([^}]+) \} from "@\/shared\/runtime";$/gm, (_, names) => {
  runtimeImports.push(...names.split(',').map((x) => x.trim()))
  return ''
})
if (runtimeImports.length) {
  const uniq = [...new Set(runtimeImports)].join(', ')
  s = `import { ${uniq} } from "@/shared/runtime";\n` + s
}

// ── 2) CSS 回填 ──
const cssPath = `@/styles/pages/${compName}.css`
const styleTag = `\n<style scoped src="${cssPath}"></style>\n`
if (!/<style/.test(s)) s = s.trimEnd() + '\n' + styleTag

// ── 3) 降级检测（报告，不自动改）──
const escaped = (s.match(/&lt;[a-zA-Z<]/g) || []).length
const animBad = (s.match(/<component\s+:is="[^"]*withSlots/g) || []).length
const tmplCount = (s.match(/<template[\s>]/g) || []).length
if (escaped) console.error(`  ⚠ ${compName}: ${escaped} 处静态提升转义实体（需人工改回真实节点）`)
if (animBad) console.error(`  ⚠ ${compName}: ${animBad} 处 withSlots 动画误降级（需改回 <Transition>）`)
if (tmplCount > 1) console.error(`  ⚠ ${compName}: ${tmplCount} 个 <template> 段（Wakaru 畸形输出，需检查配对）`)

fs.mkdirSync(path.dirname(dst), { recursive: true })
fs.writeFileSync(dst, s)
console.log(`  ✓ ${compName}: import映射 ${mapped} 处, CSS回填 ${cssPath}, 模板段 ${tmplCount}`)
