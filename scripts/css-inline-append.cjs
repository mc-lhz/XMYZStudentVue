#!/usr/bin/env node
/**
 * css-inline-append.cjs — 为无外链 style 标签的组件追加内联 <style scoped>
 * 用法: node scripts/css-inline-append.cjs <组件名> [组件名...]
 * 从 src/styles/pages/<C>.css 读取，剥离 [data-v-xxx]，模板硬编码 data-v 剥离，
 * 追加 <style scoped> 到 </template> 之后。幂等：已有 <style 则跳过。
 */
const fs = require('fs');
const path = require('path');
const ROOT = path.resolve(__dirname, '..');
const names = process.argv.slice(2);
const RE_DV_ATTR = /\[data-v-[a-f0-9]{8}\]/g;
const RE_TPL_DV = /\s+data-v-[a-f0-9]{8}(?:="[^"]*")?/g;
let changed = 0, skipped = 0, failed = 0;
for (const name of names) {
  const vuePath = path.join(ROOT, 'src/r2t', name + '.vue');
  const cssPath = path.join(ROOT, 'src/styles/pages', name + '.css');
  if (!fs.existsSync(vuePath) || !fs.existsSync(cssPath)) { console.error(`FAIL ${name}: 文件缺失`); failed++; continue; }
  let vue = fs.readFileSync(vuePath, 'utf8');
  if (/<style/.test(vue)) { console.log(`SKIP ${name}: 已有 style`); skipped++; continue; }
  let css = fs.readFileSync(cssPath, 'utf8');
  const beforeDv = (css.match(RE_DV_ATTR) || []).length;
  css = css.replace(RE_DV_ATTR, '');
  // 模板 data-v 剥离（贪婪覆盖嵌套）
  const tplMatch = vue.match(/(<template>)([\s\S]*)(<\/template>)/);
  let tplDv = 0;
  if (tplMatch) {
    tplDv = (tplMatch[2].match(RE_TPL_DV) || []).length;
    const stripped = tplMatch[2].replace(RE_TPL_DV, '');
    vue = vue.replace(tplMatch[0], () => tplMatch[1] + stripped + tplMatch[3]);
  }
  if (/\[data-v-[a-f0-9]{8}\]/.test(css)) { console.error(`FAIL ${name}: CSS残留data-v`); failed++; continue; }
  vue = vue.trimEnd() + `\n\n<style scoped>\n${css.trimEnd()}\n</style>\n`;
  fs.writeFileSync(vuePath, vue, 'utf8');
  console.log(`OK ${name}: CSS剥离data-v=${beforeDv}, 模板剥离=${tplDv}, 追加内联字节=${css.length}`);
  changed++;
}
console.log(`\n汇总: 改动 ${changed}, 跳过 ${skipped}, 失败 ${failed}`);
process.exit(failed ? 1 : 0);
