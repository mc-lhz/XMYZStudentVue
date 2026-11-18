import { createRequire } from 'node:module'
const require = createRequire(import.meta.url)
const { chromium } = require(require('child_process').execSync('npm root -g',{encoding:'utf8'}).trim()+'/playwright')

const browser = await chromium.launch({ headless: true, args: ['--no-sandbox'] })
const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 } })
const page = await ctx.newPage()

const routes = [
  '/', '/ticket', '/ticket/my', '/ticket/1', '/ringtone', '/grade', '/community',
  '/community/search', '/wall', '/community/category/1', '/community/major/1',
  '/community/minor/1', '/community/item/1', '/community/collection/1',
  '/community/contributions', '/design-system', '/profile', '/messages',
  '/auth/qq/callback', '/admin/tickets', '/admin/banners', '/admin/rating',
  '/admin/museum', '/admin/tally', '/admin/debate', '/admin/voices',
  '/vote', '/vote/display', '/tally/screen/1', '/voices', '/voices/answer',
  '/voices/mine', '/voices/question/1', '/nonexistent-page-xyz',
]
let totalErr = 0, ok = 0
for (const path of routes) {
  const errors = []
  const offErr = (e) => errors.push(e.message.slice(0,120))
  const offConsole = (m) => { if (m.type()==='error') errors.push(m.text().slice(0,120)) }
  page.on('pageerror', offErr); page.on('console', offConsole)
  try {
    await page.goto('http://localhost:5173/XMYZStudent' + path, { waitUntil: 'domcontentloaded', timeout: 15000 })
    await page.waitForTimeout(500)
    const len = (await page.locator('#app').innerHTML().catch(()=>'')).length
    const fatal = errors.filter(e => !/Failed to load resource|404|net::ERR|status of 4|status of 5|XMLHttpRequest|CORS|Network Error|WebSocket|api.xmyzstudent|banners|CORS policy|ERR_FAILED/i.test(e))
    if (fatal.length===0 && len>50) ok++
    else { totalErr++; console.log(`  ✗ ${path}: len=${len} errs=${fatal.slice(0,2).join(' | ')}`) }
  } catch(e) { totalErr++; console.log(`  ✗ ${path}: 导航失败 ${e.message.slice(0,80)}`) }
  page.off('pageerror', offErr); page.off('console', offConsole)
}
console.log(`\n结果: ${ok}/${routes.length} 路由无致命错误渲染成功；${totalErr} 个有问题`)
await browser.close()
process.exit(totalErr > 0 ? 1 : 0)
