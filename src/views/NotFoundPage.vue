<script>
/**
 * NotFoundPage —— 逆向还原组件
 * 来源 chunk: NotFoundPage-CmMFNuM7.js
 * 路由: /:pathMatch(.*)*   name=not-found   层级=1   需登录=否
 * 职责: 页面未找到
 * 说明: 保留原编译后的 render 函数（真实 Vue3 运行时 API 调用）。
 *       转写为 template 风险极高且无法保证与原始 DOM/动画 100% 一致，
 *       故按还原规范保留 render 并标注；setup 业务逻辑为原产物逐句还原。
 */
/*!
 * 页面模块：页面未找到（NotFoundPage）
 * 路由：/:pathMatch(.*)*   name=not-found   层级=1   需登录=否
 * 功能：公开的「页面未找到」页面，承载该业务模块的视图与交互逻辑。
 * 来源：assets/NotFoundPage-CmMFNuM7.js    站点：https://xmyzstudent.com/    日期：2026-07-21
 */
/* 导入：应用入口模块 —— Vue 运行时渲染辅助 / 全局状态(useUserStore) / 路由(useRouter) / Toast(useToast) 等 */
import { defineComponent, createElementBlock, createElementVNode, useRouter, openBlock, applyScopeId } from "@/shared/runtime";
const NotFoundPageConfig = {
    class: "not-found"
  },
  NotFoundPageConst1 = defineComponent({
    __name: "NotFoundPage",
    setup(renderContext) {
      const useRouter1 = useRouter();
      function onClick_2() {
        useRouter1.push("/");
      }
      return /* 渲染函数：构建组件模板 DOM 结构 */(renderContext_2, renderCache) => (openBlock(), createElementBlock("div", NotFoundPageConfig, [createElementVNode("div", {
        class: "content"
      }, [renderCache[0] || (renderCache[0] = createElementVNode("h1", {
        class: "code"
      }, "404", -1)), renderCache[1] || (renderCache[1] = createElementVNode("p", {
        class: "message"
      }, "页面不存在", -1)), createElementVNode("button", {
        class: "btn",
        onClick: onClick_2
      }, "返回首页")])]));
    }
  }),
  NotFoundPageConst2 = applyScopeId(NotFoundPageConst1, [["__scopeId", "data-v-7840b945"]]);

export { NotFoundPageConst2 }
export default NotFoundPageConst2
</script>
