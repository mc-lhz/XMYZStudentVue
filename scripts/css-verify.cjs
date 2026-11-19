#!/usr/bin/env node
/**
 * css-verify.cjs — CSS 内联三项专项校验
 * 用法: node scripts/css-verify.cjs <组件名> [组件名...]
 *   A) data-v 残留 = 0（组件的 template 与 <style> 内均不得有 data-v-xxxxxxxx）
 *   B) <style scoped> 覆盖：组件必须有内联 <style scoped> 且无外链 src
 *   C) 规则静态等价：内联 CSS（去空白）与原 CSS（去 [data-v-xxx] + 去空白）逐字节一致
 */
const fs = require('fs');
const path = require('path');
const ROOT = path.resolve(__dirname, '..');
const names = process.argv.slice(2);
let pass = 0, fail = 0;
const failMsg = [];

const norm = s => s.replace(/\s+/g, ' ').trim();
const stripDv = s => s.replace(/\[data-v-[a-f0-9]{8}\]/g, '');

for (const name of names) {
  const vue = fs.readFileSync(path.join(ROOT, 'src/r2t', name + '.vue'), 'utf8');
  const cssPath = path.join(ROOT, 'src/styles/pages', name + '.css');

  // A: data-v 残留（只看 template + style 段，排除 script 里可能的字符串引用）
  const styleBlock = (vue.match(/<style scoped>([\s\S]*?)<\/style>/) || [])[1] || '';
  // 贪婪匹配覆盖嵌套 <template>（v-slot）
  const tplBlock = (vue.match(/<template>([\s\S]*)<\/template>/) || [])[1] || '';
  const dvResidual = (styleBlock + tplBlock).match(/data-v-[a-f0-9]{8}/g) || [];
  const aOK = dvResidual.length === 0;
  if (!aOK) failMsg.push(`${name}: A data-v残留=${dvResidual.length}`);

  // B: 内联 <style scoped> 覆盖，且无外链 src
  const hasInline = /<style scoped>[\s\S]*?<\/style>/.test(vue);
  const hasExternal = /<style scoped src=/.test(vue);
  const bOK = hasInline && !hasExternal;
  if (!bOK) failMsg.push(`${name}: B 内联=${hasInline} 外链残留=${hasExternal}`);

  // C: 规则静态等价（若原始 CSS 存在则比对；无原始 CSS 的组件跳过 C 记为 N/A）
  let cOK = true, cNA = false;
  if (fs.existsSync(cssPath)) {
    const orig = stripDv(fs.readFileSync(cssPath, 'utf8'));
    cOK = norm(orig) === norm(styleBlock);
    if (!cOK) failMsg.push(`${name}: C 规则不等价 orig=${norm(orig).length} inline=${norm(styleBlock).length}`);
  } else {
    cNA = true; // 原始无独立 CSS（补回填组件另算）
  }

  const ok = aOK && bOK && cOK;
  console.log(`${ok ? 'PASS' : 'FAIL'} ${name}: A=${aOK?'0':'X'} B=${bOK?'inline':'X'} C=${cNA?'N/A':(cOK?'等价':'X')}`);
  ok ? pass++ : fail++;
}
console.log(`\nCSS专项汇总: PASS=${pass} FAIL=${fail}`);
if (failMsg.length) { console.log('失败明细:'); failMsg.forEach(m => console.log('  - ' + m)); }
process.exit(fail ? 1 : 0);
