#!/usr/bin/env node
/**
 * css-inline.cjs — 把 src/styles/pages/<C>.css 内联进 src/r2t/<C>.vue 的 <style scoped>
 * 用法: node scripts/css-inline.cjs <组件名> [组件名...]
 * 幂等：已内联（无外链 src）的组件自动跳过。
 * 做法：CSS 剥离 [data-v-xxxxxxxx]，template 内硬编码 data-v- 属性同步剥离，
 *       keyframes 名字里的 hash（spin-xxx）保留，交由 Vue编译器统一重命名。
 */
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const names = process.argv.slice(2);
if (!names.length) { console.error('用法: node scripts/css-inline.cjs <组件名> [组件名...]'); process.exit(1); }

const RE_DV_ATTR = /\[data-v-[a-f0-9]{8}\]/g;              // CSS 属性选择器
const RE_TPL_DV = /\s+data-v-[a-f0-9]{8}(?:="[^"]*")?/g;   // 模板 data-v 属性

let changed = 0, skipped = 0, failed = 0;
for (const name of names) {
  const vuePath = path.join(ROOT, 'src/r2t', name + '.vue');
  const cssPath = path.join(ROOT, 'src/styles/pages', name + '.css');
  if (!fs.existsSync(vuePath)) { console.error(`FAIL ${name}: 找不到 ${vuePath}`); failed++; continue; }
  let vue = fs.readFileSync(vuePath, 'utf8');

  const tagRe = new RegExp(`<style scoped src="@/styles/pages/${name}\\.css"></style>`);
  if (!tagRe.test(vue)) { console.log(`SKIP ${name}: 无外链 style src（已内联或不适用）`); skipped++; continue; }
  if (!fs.existsSync(cssPath)) { console.error(`FAIL ${name}: 找不到 ${cssPath}`); failed++; continue; }

  let css = fs.readFileSync(cssPath, 'utf8');
  const beforeDv = (css.match(RE_DV_ATTR) || []).length;
  css = css.replace(RE_DV_ATTR, '');
  const afterPseudoCheck = /\[data-v-[a-f0-9]{8}\]/.test(css);

  // 模板段剥离硬编码 data-v（只动 <template> 段，避免误伤 script 字符串）
  // 注意：必须用贪婪匹配覆盖嵌套 <template>（v-slot），且替换也用贪婪，否则只替换第一段
  const tplMatch = vue.match(/(<template>)([\s\S]*)(<\/template>)/);
  let tplDv = 0;
  if (tplMatch) {
    const stripped = tplMatch[2].replace(RE_TPL_DV, '');
    tplDv = (tplMatch[2].match(RE_TPL_DV) || []).length;
    const newTpl = tplMatch[1] + stripped + tplMatch[3];
    vue = vue.replace(tplMatch[0], () => newTpl); // 函数形式避免 $ 序列被解释
  }

  // 断言：剥离后不能残留 data-v 属性选择器
  if (afterPseudoCheck) { console.error(`FAIL ${name}: CSS 仍残留 data-v 属性选择器`); failed++; continue; }

  const safeCss = css.trimEnd();
  vue = vue.replace(tagRe, `<style scoped>\n${safeCss}\n</style>`);
  fs.writeFileSync(vuePath, vue, 'utf8');
  console.log(`OK ${name}: CSS剥离 data-v=${beforeDv} 处, 模板剥离=${tplDv} 处, 内联字节=${safeCss.length}`);
  changed++;
}
console.log(`\n汇总: 改动 ${changed}, 跳过 ${skipped}, 失败 ${failed}`);
process.exit(failed ? 1 : 0);
