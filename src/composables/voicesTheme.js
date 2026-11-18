/*!
 * 模块：voices-theme（voices-theme-B9KdZorS.js）
 * 角色：站点内的功能模块，参与前端业务组装。
 * 来源：assets/voices-theme-B9KdZorS.js    站点：https://xmyzstudent.com/    日期：2026-07-21
 */
/* 导入：应用入口模块 —— Vue 运行时渲染辅助 / 全局状态(useUserStore) / 路由(useRouter) / Toast(useToast) 等 */
import { ref, defineComponent, createElementBlock, createElementVNode, useRouter, openBlock, createBlock, withCtx, Transition, createCommentVNode, unref, normalizeClass, toDisplayString, applyScopeId, onBeforeUnmount } from "@/shared/runtime";
const voicesConst0 = ref(null);
let voicesConst1 = 0,
  voicesConst2 = null;
function helperFn0(message_2, extra = "info", param2 = 2600) {
  voicesConst0.value = {
    id: ++voicesConst1,
    message: message_2,
    type: extra
  }, voicesConst2 && window.clearTimeout(voicesConst2), voicesConst2 = window.setTimeout(() => voicesConst0.value = null, param2);
}
function helperFn3() {
  voicesConst2 && window.clearTimeout(voicesConst2), voicesConst2 = null, voicesConst0.value = null;
}
function helperFn4() {
  return {
    current: voicesConst0,
    close: helperFn3,
    show: helperFn0,
    success: input_2 => helperFn0(input_2, "success"),
    error: input_3 => helperFn0(input_3, "error", 3200),
    info: input_4 => helperFn0(input_4, "info")
  };
}
/* 模板属性配置：vx-notice-stamp */
/* 模板属性配置：vx-notice-text vx-kaiti */
const voicesList = ["aria-label"],
  voicesConfig = {
    key: 0,
    width: "16",
    height: "16",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    "stroke-width": "1.9",
    "stroke-linecap": "round",
    "stroke-linejoin": "round",
    "aria-hidden": "true"
  },
  voicesConfig_2 = {
    key: 1,
    width: "16",
    height: "16",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    "stroke-width": "2",
    "stroke-linecap": "round",
    "stroke-linejoin": "round",
    "aria-hidden": "true"
  },
  VxBackButton = defineComponent({
    __name: "VxBackButton",
    props: {
      to: {},
      home: {
        type: Boolean
      }
    },
    setup(home_2) {
      const localValue = home_2,
        useRouter1 = useRouter();
      function onClick_2() {
        localValue.to ? useRouter1.push(localValue.to) : useRouter1.back();
      }
      return /* 渲染函数：构建组件模板 DOM 结构 */(renderContext, renderCache) => (openBlock(), createElementBlock("button", {
        class: "vx-back-circle",
        type: "button",
        "aria-label": home_2.home ? "回到主页" : "返回",
        onClick: onClick_2
      }, [home_2.home ? (openBlock(), createElementBlock("svg", voicesConfig, [...(renderCache[0] || (renderCache[0] = [createElementVNode("path", {
        d: "M4 11 L12 4 L20 11"
      }, null, -1), createElementVNode("path", {
        d: "M6 10 V19 a1 1 0 0 0 1 1 h10 a1 1 0 0 0 1-1 V10"
      }, null, -1), createElementVNode("path", {
        d: "M10 20 v-6 h4 v6"
      }, null, -1)]))])) : (openBlock(), createElementBlock("svg", voicesConfig_2, [...(renderCache[1] || (renderCache[1] = [createElementVNode("path", {
        d: "M15 5 L8 12 L15 19"
      }, null, -1)]))]))], 8, voicesList));
    }
  }),
  voicesConfig_3 = {
    class: "vx-notice-stamp"
  },
  voicesConfig_4 = {
    class: "vx-notice-text vx-kaiti"
  },
  voicesConst10 = defineComponent({
    __name: "VxNoticeHost",
    setup(item) {
      const {
          current: localValue_2,
          close: localValue_3
        } = helperFn4(),
        obj = {
          success: "已阅",
          error: "驳回",
          info: "提示"
        };
      return /* 渲染函数：构建组件模板 DOM 结构 */(item_2, renderCache_2) => (openBlock(), createBlock(Transition, {
        name: "vx-notice"
      }, {
        default: withCtx(() => [unref(localValue_2) ? (openBlock(), createElementBlock("div", {
          key: 0,
          class: "vx-notice-mask",
          onClick: renderCache_2[0] || (renderCache_2[0] = (...input_7) => unref(localValue_3) && unref(localValue_3)(...input_7))
        }, [(openBlock(), createElementBlock("div", {
          key: unref(localValue_2).id,
          class: normalizeClass(["vx-notice-card", `vx-notice-card--${unref(localValue_2).type}`])
        }, [createElementVNode("span", voicesConfig_3, toDisplayString(obj[unref(localValue_2).type]), 1), createElementVNode("p", voicesConfig_4, toDisplayString(unref(localValue_2).message), 1)], 2))])) : createCommentVNode("", !0)]),
        _: 1
      }));
    }
  }),
  VxNoticeHostScoped = applyScopeId(voicesConst10, [["__scopeId", "data-v-62cd8186"]]),
  voicesConst11 = "(min-width: 920px)";
function helperFn6() {
  const localValue_4 = window.matchMedia(voicesConst11),
    matches_2 = ref(localValue_4.matches),
    fn = matches_3 => {
      matches_2.value = matches_3.matches;
    };
  return localValue_4.addEventListener("change", fn), onBeforeUnmount(() => localValue_4.removeEventListener("change", fn)), matches_2;
}
/* index 运行时导出（已语义化） */
export { VxNoticeHostScoped, VxBackButton, helperFn4 as useVxToast, helperFn6 as showToast };