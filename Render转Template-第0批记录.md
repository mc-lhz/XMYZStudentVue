# Render→Template 还原 · 第 0 批记录

> 分支：`refactor/render-to-template`
> 目标：单线程走通全流程，压出可复用模板；**不冲数量**，定稿结论等第 1 批跑完再下。
> 状态：✅ 第 0 批完成（试点组件 `AdminTicketReviewPage` 五项验证 5/5 PASS）

---

## 1. CLI 正确调用方式（已定位）

### 1.1 确切命令

```bash
# 关键：输入必须是「原始 chunk 在原地」的绝对路径
cd /workspace/XMYZStudent
npx @wakaru/cli@1.16.0 \
  /workspace/XMYZStudent/assets/<Component>-<hash>.js \
  --vue-sfc -o out.js

# 产物：out.js（反编译JS） + 同目录 <Component>-<hash>.vue（sidecar）
```

### 1.2 三个踩坑点（都已验证）

| 现象 | 根因 | 正确做法 |
|---|---|---|
| `-o 目录` 报 `Is a directory` | `-o` 只接受文件路径，目录仅在 `--unpack` 时可用 | `-o out.js`（文件） |
| 输出只有 `.js`，无 `.vue` sidecar | **输入用了相对路径 / 复制到别处**——Wakaru 需从同目录 `index-xxx.js` 解析 `withScopeId` 等运行时符号 | 输入必须在 `/workspace/XMYZStudent/assets/` 原地，且用绝对路径 |
| JSON 状态 `decompiled` 而非 `vue_sfc_source_js` | 同上，丢了 chunk 上下文 | 同上 |

验证：同一 chunk 原地跑 → `status=vue_sfc_source_js` + 产出 sidecar；复制到 /tmp 后跑 → `status=decompiled`，无 sidecar。

### 1.3 语义化源码不能作为 Wakaru 输入

实测：把当前语义化源码（`src/views/*.vue` 的 script，用 `@/shared/runtime` + `applyScopeId` 桥接层）放到 assets 原地跑 Wakaru → `decompiled`，无法识别。
**结论**：Wakaru 只认原始编译产物的 `withScopeId` 特征，语义化源码喂不进去。语义化的价值在"人工审查骨架"阶段，不在"喂 Wakaru"阶段。

---

## 2. 当前产物 vs 历史产物 diff 结论

| 对比项 | 结果 |
|---|---|
| 当前 CLI 重生成 `AdminVerifyPage-BoopLU4m.vue` vs 历史 `wakaru_batch/` 同名文件 | **逐行完全一致**（`diff` 退出码 0） |
| 结论 | 当前工具链（1.16.0）可稳定复现历史骨架产物，无版本漂移 |

### 变量名的准确表述（修正此前汇报）

- 骨架变量名**没有被压成单字母**——保留为 `refVal2`…`refVal10`、`useUserStore1`、`val2`、`zz11` 这类编译后名字（语义弱但可读）。
- 此前报告"二次 mangle 成单字母"只在**喂 dist 二次压缩产物**时成立；对原始 chunk 不成立。
- **但这不构成"推翻 65% 降级"的证据**：样本量=1，且降级率统计（静态提升 34/77、动画 30/77）与变量名是两件事。按用户要求，65% 高危占比维持为**待第 1 批复测项**，定稿结论等第 1 批跑完再下。

---

## 3. 术语与计数口径（必须修正的表述）

**此前错误表述**："65% 组件会出现动画降级" —— 错。65% 是 `高风险组件占比 50/77`，不是降级率。

**验收脚本采用的口径**（`scripts/r2t-verify.sh --stats`）：

| 字段 | 定义 | 实测值 |
|---|---|---|
| `highrisk_union` | 命中任一降级类的组件数（风险=高） | 50 |
| `degraded_static` | 静态提升降级组件数（含与其他类重叠） | 34 |
| `degraded_anim` | 动画误降级组件数（含与其他类重叠） | 30 |
| `degraded_style` | 样式全丢组件数（含与其他类重叠） | 77 |

**重叠说明**（脚本自动输出）：`34 + 30 = 64 > 50`，因为 14 个组件同时命中静态提升 + 动画降级。分项可重叠，之和 ≠ union。已核实风险清单 77 行，三数字与定义完全吻合，无需修正。

---

## 4. 五项验证脚本（可复用性已验证）

`scripts/r2t-verify.sh`，模式：

```bash
bash scripts/r2t-verify.sh --stats              # 仅口径核对
bash scripts/r2t-verify.sh --all <组件名>       # 全量五项验证
```

| 验证项 | 实现 | 第 0 批结果 |
|---|---|---|
| build | `npm run build` | ✅ PASS |
| 语法 | Babel 解析全部 .vue 的 script | ✅ 112 文件 0 错误 |
| 路由 | `tests/routes.mjs`（已补严格退出码） | ✅ 34/34 |
| 像素 diff | 首页截图 vs `screenshot-home.png`，RMS<60 | ✅ RMS=0.0000 |
| 动画复核 | 检测 `withSlots` 误降级 / `&lt;` 实体 / Transition 节点 | ✅ 0/0 |

配套 `scripts/r2t-adapt.cjs`：骨架→可运行组件（import 路径映射 + CSS 回填 + 降级项检测）。

### 修复的脚本自身缺陷（第 0 批暴露并固化）

1. 路由测试硬编码 5173，验证脚本用 5199 → 端口统一 5173；
2. `tests/routes.mjs` 无 `process.exit(totalErr)`，34 个失败仍返回 0 → 补严格退出码；
3. 像素 diff 基线 1366 宽 vs 截图 1280 宽 → 截图尺寸动态读基线。

---

## 5. 第 1 批候选清单（3 个模式互补组件）

第 1 批**不做 17 个**，先 3 个刻意互补的组件，跑完才有资格说"实际质量比可行性分析乐观"：

| # | 要验证的模式 | 推荐组件 | 理由 |
|---|---|---|---|
| 1 | 无 Transition 公共组件（基线） | `PageHeader` / `ToastContainer` 等公共组件（低风险、结构清晰） | 验证骨架流程在最简单场景零降级 |
| 2 | 含 v-model 双向依赖 | 从 v-model≥3 的组件中选（如 `CampaignVotingPage` v-model2 偏低，改用 `MessagesPage` 类） | 验证双向绑定保真 |
| 3 | **静态提升降级 ≥1，兼具 Transition/slot 优先** | 首选 `AdminActivityDetailPage`（静态1+Transition1+插槽1，评分6）；备选 `GradePage`（静态3+动画2+插槽2，评分6） | 专打"DOM 内容错"这一最严重降级点 |

第 3 个候选池（静态提升降级≥1，按兼具 Transition/slot 排序）：

| 组件 | 评分 | 静态 | 动画 | Transition | 插槽 | v-model |
|---|---|---|---|---|---|---|
| DesignSystemPage | 8 | 14 | 11 | 2 | 13 | 6 |
| CategoryPage | 4 | 7 | 0 | 0 | 1 | 0 |
| GradePage | 6 | 3 | 2 | 0 | 2 | 2 |
| QQMusicManagePage | 6 | 3 | 2 | 0 | 2 | 0 |
| RatingSchoolsPage | 6 | 2 | 4 | 0 | 4 | 1 |
| CampaignSubmissionPage | 7 | 2 | 4 | 0 | 4 | 9 |
| DormManagePage | 7 | 2 | 14 | 0 | 14 | 9 |
| **AdminActivityDetailPage** | 6 | 1 | 0 | **1** | **1** | 16 |

> 首选 `AdminActivityDetailPage` 的原因：唯一同时具备"静态提升降级 + Transition + 插槽"三要素，正好覆盖用户指定的第 3 个模式。评分 6 偏高但模式互补价值最大；若第 1 批时间紧，可退选 `GradePage`（静态3 量更大但无 Transition）。

---

## 6. 第 0 批产物清单

- `scripts/r2t-verify.sh` —— 五项验证脚本（含口径字段）
- `scripts/r2t-adapt.cjs` —— 骨架适配 codemod
- `tests/routes.mjs` —— 补严格退出码
- `src/r2t/AdminTicketReviewPage.vue` —— 试点转换产物（骨架→template，隔离存放不污染现有版本）
- `Render转Template-第0批记录.md` —— 本文档
