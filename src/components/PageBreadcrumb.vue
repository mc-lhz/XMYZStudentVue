<script>
/**
 * PageBreadcrumb —— 逆向还原组件
 * 来源 chunk: PageBreadcrumb-BfFUydNi.js
 * 职责: PageBreadcrumb
 * 说明: 保留原编译后的 render 函数（真实 Vue3 运行时 API 调用）。
 *       转写为 template 风险极高且无法保证与原始 DOM/动画 100% 一致，
 *       故按还原规范保留 render 并标注；setup 业务逻辑为原产物逐句还原。
 */
/*!
 * 通用组件：PageBreadcrumb
 * 角色：面包屑导航组件，被多个页面复用（通过 X as P 导出）。
 * 来源：assets/PageBreadcrumb-BfFUydNi.js    站点：https://xmyzstudent.com/    日期：2026-07-21
 */
/* 导入：应用入口模块 —— Vue 运行时渲染辅助 / 全局状态(useUserStore) / 路由(useRouter) / Toast(useToast) 等 */
import { defineComponent, computed, resolveList, useRoute, createElementBlock, Fragment, renderList, createCommentVNode, createBlock, withCtx, createTextVNode, toDisplayString, resolveComponent, openBlock, applyScopeId } from "@/shared/runtime";
/* 模板属性配置：breadcrumb-current */
const PageBreadcrumbConfig = {
    class: "breadcrumb",
    "aria-label": "面包屑导航"
  },
  local_zb80 = {
    key: 0,
    class: "breadcrumb-sep"
  },
  local_zb81 = {
    key: 2,
    class: "breadcrumb-current"
  },
  local_zb82 = defineComponent({
    __name: "PageBreadcrumb",
    props: {
      items: {}
    },
    setup(input) {
      const localValue = input,
        route = useRoute(),
        computedState = computed(() => localValue.items && localValue.items.length > 0 ? localValue.items : resolveList(route.name));
      return /* 渲染函数：构建组件模板 DOM 结构 */(renderContext, renderCache) => {
        const routerLinkComponent = resolveComponent("router-link");
        return openBlock(), createElementBlock("nav", PageBreadcrumbConfig, [(openBlock(!0), createElementBlock(Fragment, null, renderList(computedState.value, (entry, renderCache_2) => (openBlock(), createElementBlock(Fragment, {
          key: entry.path
        }, [renderCache_2 > 0 ? (openBlock(), createElementBlock("span", local_zb80, "/")) : createCommentVNode("", !0), renderCache_2 < computedState.value.length - 1 ? (openBlock(), createBlock(routerLinkComponent, {
          key: 1,
          to: entry.path,
          class: "breadcrumb-link"
        }, {
          default: withCtx(() => [createTextVNode(toDisplayString(entry.title), 1)]),
          _: 2
        }, 1032, ["to"])) : (openBlock(), createElementBlock("span", local_zb81, toDisplayString(entry.title), 1))], 64))), 128))]);
      };
    }
  }),
  PageBreadcrumb = applyScopeId(local_zb82, [["__scopeId", "data-v-1507b835"]]);

export { PageBreadcrumb }
export default PageBreadcrumb
</script>
