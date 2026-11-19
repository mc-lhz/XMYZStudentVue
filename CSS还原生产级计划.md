# CSS 还原生产级计划

> 目标：把当前"外链 + 带编译痕迹"的 CSS，还原为真正生产级 Vue 3 SFC 的 `<style scoped>` 内联形态，视觉与线上 100% 等价。
> 状态：**计划阶段（未执行改造）** · 生成时间 2026-11-19

---

## 一、现状诊断（实测数据）

CSS 目前**没有还原进 Vue 组件**，本质上仍是编译产物的外链样式表。五项证据：

| 现象 | 实测数据 | 后果 |
|---|---|---|
| CSS 外链、未内联 | 74 个独立 `.css` 文件；`r2t/` 72 个组件用 `<style scoped src="@/styles/pages/xxx.css">`；`main.js` 全局 `import` 73 个 CSS | 组件不是自包含的三件套 SFC，样式与模板分离 |
| 带编译痕迹 `data-v-` | CSS 中 `[data-v-xxxxxxxx]` 选择器约 6,768 处；74 个 scopeId 各属一个组件（跨组件共享 = 0） | 这是编译器生成物，不是源码；二次 `scoped` 会双重标记导致样式失效 |
| 5 个组件无样式引用 | `ScreenPage`/`useVoiceIdentity`/`voices-theme` 原始有独立 CSS 却漏回填；`VxFooter`/`VxTabs` 原始真无独立 CSS | 3 个组件样式缺失 |
| 全局 CSS 混入组件级样式 | `index.css`（57 KB）里夹带 4 组 scoped 样式：`toast`/`modal`/`home`/`privacy-overlay`（data-v-32132462 等） | 全局与组件样式职责混淆 |
| 动画 keyframes | 228 个 `@keyframes`；无任何 `:deep`/`::v-deep`/`>>>` | scoped 会重命名 keyframes，需随组件归位；无深度选择器是**利好** |

**更关键的结构问题**：线上路由指向 `src/views/`（67 个是 render 函数编译产物），样式靠 `main.js` 全局堆叠；而干净 template 形态的 `src/r2t/`（77 个三件套 SFC）被隔离、不接路由。

> 结论：CSS 内联的正确载体是 **`r2t/` 的 template 版本**——只有它有 `<template>`，才能让 Vue 编译器接管 scopeId。这一步正是 render→template 项目的收官环节。

---

## 二、目标定义（什么叫"对标生产级"）

| 维度 | 现状 | 目标 |
|---|---|---|
| 组件形态 | template 与样式分离 | 每个 SFC = `<template>` + `<script setup>` + `<style scoped>` 三件套，样式内联 |
| 源码洁净度 | 满屏 `[data-v-xxx]` | 源码级 CSS 零编译痕迹，scopeId 全部由编译器生成 |
| 样式作用域 | main.js 全局 73 个 import | 样式随组件走；全局只留 reset / 变量 / 主题 |
| 依赖方向 | 组件 → 外部 CSS 文件 | 组件自身携带样式，无外链 |
| 视觉与构建 | 基线 | 构建通过；全站像素 RMS ≈ 0；computed style 抽样一致 |

---

## 三、核心技术方案：`data-v-` 如何处置

这是整个计划成败的关键。三个方案对比：

| 方案 | 做法 | 评估 |
|---|---|---|
| A. 保留 data-v + scoped | CSS 原样内联进 `<style scoped>` | ❌ 编译器再加一层新 scopeId → `.a[data-v-旧][data-v-新]`，元素只有新 id → **样式全丢** |
| B. 剥离 data-v + scoped | CSS 剥离全部 `[data-v-xxx]` 后内联进 `<style scoped>`，模板内硬编码 `data-v-` 同步剥离 | ✅ 编译器统一注入同一个新 scopeId 到模板与样式，语义不变、源码干净——**推荐** |
| C. 保留 data-v + 非 scoped | CSS 原样内联进 `<style>`（不加 scoped） | ⚠️ 视觉等价最稳，但源码残留编译痕迹，不算"生产级干净"，仅作兜底 |

**选定方案 B**，依据三条实测前提：
1. `scopeId` 跨组件共享 = 0 → 每个 `data-v` 只服务自己的组件，剥离后由编译器重新生成，隔离语义不变；
2. 无 `:deep`/`::v-deep`/`>>>` → 不存在依赖旧 id 的跨组件穿透，剥离不会误伤；
3. `r2t/` 模板已是干净 template → 可同步剥离硬编码 `data-v-`（当前 35 个模板残留），让编译器统一接管。

**关键约束**：CSS 内的 `[data-v-xxx]` 必须**全部**剥离；否则与新 scopeId 叠加即失效。视觉等价由像素 diff + computed style 抽样双验收兜底。

**动画专项**：228 个 keyframes 需保证"定义与 `animation` 引用在同一 `<style scoped>` 块内"，让 Vue 同步重命名；散落在 `index.css` 的 keyframes 若被组件引用，须迁到对应组件或统一留全局——该项单列验收。

---

## 四、分阶段执行计划

| 阶段 | 内容 | 产物 / 验收 |
|---|---|---|
| **0. 基线固化** | 对当前线上全站逐页截图 + 采集关键元素 computed style，建立基线快照库 | 40+ 路由基线，作为后续像素/样式比对基准 |
| **1. 全局样式分离** | `index.css` 拆为：纯全局（reset/变量/主题）+ 4 组组件级 scoped 样式归位到对应组件 | 全局 CSS 无 `data-v`；4 组样式各归其主 |
| **2. 组件 CSS 内联（主批次）** | 74 个 CSS 逐个：剥离 `data-v-` → 内联进对应 `r2t/*.vue` 的 `<style scoped>`；模板同步剥离硬编码 `data-v-`；keyframes 随组件归位 | 74/74 内联；每批 build + 像素 diff + computed style 抽样 |
| **3. 补齐 5 个特殊组件** | `ScreenPage`/`useVoiceIdentity`/`voices-theme` 回填原始 CSS 并内联；`VxFooter`/`VxTabs` 确认无样式并记录 | 5/5 有结论，无遗漏 |
| **4. 从 main.js 移除全局 CSS import** | 内联完成后删除 73 个全局 `import`，只保留 `index.css` | main.js 仅 1 个样式入口 |
| **5. 切换路由到 r2t（决策项）** | 将路由 `import` 从 `@/views` 改为 `@/r2t`，让生产级版本真正上线 | 全站视觉回归通过后切换；保留 views 备份 |
| **6. 全量验收 + 报告** | 构建、语法、路由、像素、动画五项 + CSS 专项 | 生产级还原最终报告 |

**批次节奏**：阶段 2 按每批 3 个组件串行（沿用已验证的批次流水线），优先静态无动画组件，keyframes 组件（228 处）单独成批重点验收。

---

## 五、验收标准（对标生产级）

沿用五项基础验收，**新增 CSS 三项专项**：

1. **构建**：`npm run build` 通过；
2. **语法**：全量 `.vue` 的 script + template 编译零错误；
3. **路由**：全路由无 JS 致命错误；
4. **像素 diff**：逐页与基线 RMS < 阈值（关键提升：从"仅首页"扩展到"全站逐页"）；
5. **动画复核**：Transition 节点、keyframes 定义/引用配对、动画降级残留 = 0；
6. **CSS 专项 A**：源码 `[data-v-` 残留 = 0（编译痕迹清零）；
7. **CSS 专项 B**：`main.js` 样式 import = 1（仅全局）；组件 `<style scoped>` 内联覆盖 = 74/74；
8. **CSS 专项 C**：关键元素 computed style 抽样比对一致（抽样覆盖各组件高频 class）。

---

## 六、风险与回滚

| 风险 | 概率 | 对策 |
|---|---|---|
| 剥离 data-v 后视觉变化 | 中 | 逐批像素 diff + computed style 抽样；异常批次立即回退该组件 |
| keyframes 重命名后动画丢失 | 中 | 定义与引用同块；动画专项逐页复核；异常改留全局 |
| 静态提升节点样式错位 | 低 | 静态节点 data-v 同步剥离；静态页面重点比对 |
| main.js 移除 import 后漏样式 | 低 | 全站路由截图兜底，逐页比对 |

**回滚机制**：每个批次独立 commit（`refactor(css):` 前缀），失败仅回滚该批次；分支隔离，不动 `main`，不 push，直至全量验收通过。

---

## 七、决策项（建议默认值，可调整）

1. **主战场**：以 `r2t/` 为生产级载体（推荐）——意味着阶段 5 需把路由切到 `r2t`。若暂不切换，则 CSS 内联成果停留在隔离版本，线上仍是旧形态。
2. **方案取舍**：默认方案 B（剥离 + scoped）。若某组件出现无法解释的视觉差异，该组件降级为方案 C 兜底并记录。
3. **全局 keyframes**：默认跟随组件；仅当被多组件共享时留全局。

---

## 八、工作量估算

- 基线固化：0.5 人日
- 全局拆分：0.5 人日
- 组件内联：74 个 ÷ 3/批 ≈ 25 批，每批约 5 分钟（自动化 codemod + 验收），约 0.5~1 人日
- 特殊组件 + 动画专项：0.5 人日
- 路由切换 + 全量回归：0.5 人日
- **合计约 2.5~3 人日**，可由自动化流水线无人值守分批完成。

---

*数据口径基于实测：`src/styles/pages/` 74 个 CSS、`main.js` 73 个 import、`r2t/` 77 个 template 组件、原始 `assets/` 76 个 CSS chunk，scopeId 跨组件共享 = 0、深度选择器 = 0。*
