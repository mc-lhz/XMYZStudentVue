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

## API Mock（静态站点动态数据）

Pages 是纯静态托管，真实后端 `api.xmyzstudent.com` 会拒绝来自 `mc-lhz.github.io` 的跨域请求（CORS），导致动态数据全空。已实现前端 mock 层：

- `src/utils/mockAdapter.js`：axios mock adapter，按 URL 返回统一 `{code,message,data}` 结构；列表接口返回 `{records,items,total}` 分页结构，详情/统计返回对象。
- `src/utils/http.js`：`VITE_ENABLE_MOCK==='true'` 时挂载全局 adapter（覆盖 http 实例与 debate 独立实例）。
- `.env.mock`：`VITE_ENABLE_MOCK=true`；workflow build 加 `--mode mock` 加载它。
- **本地 dev 不启用 mock**，仍连真实后端；只有 Pages 构建（--mode mock）才注入。

实测：mock 模式下全 44 个静态路由零运行时错误，`/voices` 等数据页正常渲染，浏览器无 CORS / 失败请求 / 控制台错误。

## 本地验证结果（已实测）

- `npm run build -- --base=/XMYZStudentVue/ --mode mock` 构建通过，资源路径指向 `/XMYZStudentVue/assets/`。
- 五项验收全绿：build / 语法 / 路由 34/34 / 首页像素 RMS=0 / 动画 0 降级。
- 路由改动后本地 dev 行为不变（base 仍 `/XMYZStudent/`、不走 mock）。
