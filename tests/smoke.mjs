import { createRequire } from 'node:module'
const require = createRequire(import.meta.url)
const { chromium } = require(require('child_process').execSync('npm root -g', {encoding:'utf8'}).trim() + '/playwright')

const browser = await chromium.launch({ headless: true, args: ['--no-sandbox'] })
const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 } })
const page = await ctx.newPage()
const errors = []
page.on('console', m => { if (m.type() === 'error') errors.push('[console] ' + m.text().slice(0,200)) })
page.on('pageerror', e => errors.push('[pageerror] ' + e.message.slice(0,200)))

const routes = [
  ['/', '首页'],
  ['/community', '评分社区'],
  ['/ticket', '活动抢票'],
  ['/design-system', '设计系统'],
  ['/voices', '跨代留声'],
]

for (const [path, label] of routes) {
  errors.length = 0
  try {
    await page.goto('http://localhost:5173/XMYZStudent' + path, { waitUntil: 'domcontentloaded', timeout: 20000 })
    await page.waitForTimeout(1200)
    const title = await page.title()
    const appHtml = await page.locator('#app').innerHTML().catch(() => '')
    const appLen = appHtml.length
    const text = (await page.locator('#app').innerText().catch(() => '')).replace(/\s+/g,' ').slice(0,120)
    console.log(`\n[${label}] ${path}`)
    console.log(`  title: ${title}`)
    console.log(`  #app innerHTML 长度: ${appLen}`)
    console.log(`  可见文本: ${text}`)
    console.log(`  错误数: ${errors.length}`)
    errors.slice(0,3).forEach(e => console.log('   ' + e))
  } catch (e) {
    console.log(`\n[${label}] ${path} 导航失败: ${e.message.slice(0,150)}`)
  }
}
await browser.close()
