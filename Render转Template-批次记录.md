# Render→Template 还原 · 批次记录

> 分支：`refactor/render-to-template`
> 统计口径固定：highrisk_union=50 / degraded_static=34 / degraded_anim=30 / degraded_style=77；34+30=64>50 因 14 个组件兼具两类降级，并集为 50。

---

## Batch 1（2026-11-19 00:15 CST）— 三模式互补试点

### 选型（Step 1，先记录理由后执行）

| # | 组件 | 模式 | 选择理由 |
|---|---|---|---|
| 1 | `PageHeader-BWL8GUHB` | 无 Transition 公共组件基线 | 被引用最多的公共组件，降级项0、评分1，验证骨架流程在最简单场景保真 |
| 2 | `VoteDisplayPage-CKs9gANE` | v-model 双向绑定 | v-model×11 密集、无 Transition、降级项0，验证双向绑定保真 |
| 3 | `AdminActivityDetailPage-BCWS0ItI` | 静态提升+Transition+slot | 用户锁定；静态提升降级1 + Transition1 + 插槽1，专打"DOM内容错"最严重降级点 |

### CLI 反编译（串行，绝对路径原地）

```bash
cd /workspace/XMYZStudent
npx @wakaru/cli@1.16.0 /workspace/XMYZStudent/assets/<Comp>-<hash>.js --vue-sfc --json -o /tmp/r2t-b1/outN/out.js
```

三组件均 `status=vue_sfc_source_js`，sidecar .vue 正常产出，warnings 为空。

### 转换要点与 diff 摘要

| 组件 | 产物行数 | import映射 | 转义还原 | CSS回填 | 模板段 |
|---|---|---|---|---|---|
| PageHeader | 109 | 5 | 36（嵌套template内9处静态SVG） | `@/styles/pages/PageHeader.css` | 3（嵌套v-if正常） |
| VoteDisplayPage | 530 | 15 | 0 | `@/styles/pages/VoteDisplayPage.css` | 2（嵌套正常） |
| AdminActivityDetailPage | 767 | 23 | 24 | `@/styles/pages/AdminActivityDetailPage.css` | 5（嵌套正常） |

- **变量名保留**：骨架 `refValN` / `valN` / `zzN` 全部原样保留（符合"推断项标注"原则）。
- **降级项修复**：PageHeader 与 AdminActivityDetailPage 的静态提升转义（SVG 图标被 Wakaru 转成字面文本）已还原为真实节点——这是"65% 高危"里 DOM 内容错那一类，实测可修复。
- **import 通用映射**：`debate-*`/`ticket-*`/`file-*` 新符号、`useDebateSocket` 通过通用符号索引自动定位到 `@/api/*`、`@/composables/*`，无需硬编码。

### 五项验收（Step 4）

```
highrisk_union=50 / degraded_static=34 / degraded_anim=30 / degraded_style=77
（34+30=64>50 因 14 组件双重命中，并集 50）
```

| 验证项 | 结果 |
|---|---|
| 1) build | ✅ PASS |
| 2) 语法 | ✅ 115 文件 0 错误 |
| 3) 路由 | ✅ 34/34 |
| 4) 像素 diff | ✅ RMS=0.0000 |
| 5) 动画复核 | ✅ AdminActivityDetailPage 动画降级0 / 转义0 / Transition=1；PageHeader 0/0；VoteDisplayPage v-model=11 全保留 |

单文件 Vue 编译校验：3/3 组件 parse/template/script 均 0 错误。

### 过程中修复的脚本自身 bug（均单独提交）

1. `r2t-verify.sh` 第5项原检查 `src/views/<comp>.vue`（原始 render 源码，恒无降级→假阳性），改优先检查产物 `src/r2t/` — commit f0eb46a
2. `r2t-adapt.cjs` 通用化符号索引映射 + 静态 SVG 转义还原 + CSS 存在性检查 — commit d763c40
3. `r2t-adapt.cjs` 转义还原遗漏嵌套 template 段落（非贪婪正则截断）→ 全局标签形态兜底 — commit dbc8956

### 结论（对"65% 高危"的复测进展）

样本从 1 → 4（第0批1个 + 本批3个）。本批覆盖的三种模式中，**静态提升降级（DOM 内容错）实测可通过转义还原修复**，动画 Transition 完整保留、v-model 双向绑定完整保留。但样本量仍小，且尚未触及"真动态组件"与"大量 withSlots 误降级"的最难组件（如 DesignSystemPage 静态14+动画11+插槽13）；**"65% 高危"仍维持为待全量复测项，不下定稿结论**。
