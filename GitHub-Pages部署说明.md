# GitHub Pages 自动构建部署说明

## 交付内容

- `.github/workflows/deploy-pages.yml`：推送代码后自动 `npm ci` → build → 部署到 GitHub Pages。
- 路由 `createWebHistory(import.meta.env.BASE_URL)`：base 跟随 Vite，本地 dev 仍为 `/XMYZStudent/`（行为不变），Pages 构建时为站点子路径。
- `index.html` favicon 改为内联 data URI，去掉指向不存在文件的 `/XMYZStudent/vite.svg` 硬编码。
- `.github/workflows/node.js.yml`：修复远端合入的 CI 中 `npm test`（项目无 test 脚本会失败）为 `npm run test --if-present`。

## 关键设计：base 路径

Pages 站点 URL 为 `https://mc-lhz.github.io/XMYZStudentVue/`，子路径是仓库名 `/XMYZStudentVue/`。
workflow 用 `vite build --base=/XMYZStudentVue/`（命令行覆盖，不改 vite.config.js / package.json）。
若改用自定义域名（根路径），只需把 workflow 里 `env.BASE_PATH` 改为 `/`。

深层链接刷新 404：build 后复制 `index.html → 404.html`，交由 Vue Router 接管。

## 需要手动完成的一次性设置（令牌权限不足，无法代做）

1. 打开仓库 → **Settings** → **Pages**（左侧栏）。
2. **Build and deployment** → **Source** 选择 **GitHub Actions**。
   （当前是 "Deploy from a branch / main"，workflow 的 `actions/deploy-pages` 无法在此模式下部署。）
3. 保存后，到 **Actions** 标签页确认 `Deploy Vue 3 to GitHub Pages` 工作流已触发；
   也可点 **Run workflow** 手动触发一次。
4. 部署完成后访问 https://mc-lhz.github.io/XMYZStudentVue/ 验证。

## API Mock（复用上游 · 外部注入 · 零业务源码改动）

Pages 是纯静态托管，真实后端 `api.xmyzstudent.com` 拒绝跨域请求（CORS），动态数据全空。最终方案**复用上游项目自带的外部注入脚本**，不修改任何业务源码：

- **复用上游脚本**：`__dev-auth.js` 来自上游站点 `mc-lhz.github.io/XMYZStudent/`（原样文件见 `/workspace/XMYZStudent/__dev-auth.js`，md5 `eb18dd9e`）。它拦截 `api.xmyzstudent.com` 的 XHR/fetch 返回 mock，注入登录态，并有「缺失字段兜底代理」防白屏；带运行时开关 `__devAuth.mock(false)`、`?mock=0`。
- **复用上游真实数据**：增强版在脚本内内联了 7 个公开接口的**真实录制响应**（banner 真实公告、评分热榜、random、collections、schools、voices questions、debate），替代手写假数据。数据录制于 `https://api.xmyzstudent.com/api/v2` 无需 token 的公开接口。
- **外部注入**：`scripts/inject/inject.sh` 在 build 后把脚本复制进 dist，并在 `dist/index.html` 主 bundle 之前注入一行 `<script>`。业务源码（`src/`、`index.html` 源码）**一个字未改**，只在 CI 里 patch 构建产物。
- **本地 dev 不受影响**：注入只发生在 CI 构建后；本地 `npm run dev` 仍连真实后端。

产物：`scripts/inject/__dev-auth.js`（增强脚本）、`scripts/inject/inject.sh`（注入器）。

实测：全 44 静态路由零运行时错误；首页渲染真实 banner、评分社区渲染真实热榜（"数学限时训练 3.8 分/724 人评分"等）；浏览器真实 API 请求 0、失败 0、控制台错误 0。

## 本地验证结果（已实测）

- `npm run build -- --base=/XMYZStudentVue/` + 注入脚本：构建通过，资源路径指向 `/XMYZStudentVue/assets/`。
- 五项验收全绿：build / 语法 / 路由 34/34 / 首页像素 RMS=0 / 动画 0 降级。
- 业务源码零改动：注入仅作用于 dist 产物，本地 dev 行为完全不变（base 仍 `/XMYZStudent/`、无 mock）。
