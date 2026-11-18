<script>
/**
 * VxTabs.vue_vue_type_script_setup_true_lang —— 逆向还原组件
 * 来源 chunk: VxTabs.vue_vue_type_script_setup_true_lang-fKsEzOL3.js
 * 职责: VxTabs.vue_vue_type_script_setup_true_lang
 * 说明: 保留原编译后的 render 函数（真实 Vue3 运行时 API 调用）。
 *       转写为 template 风险极高且无法保证与原始 DOM/动画 100% 一致，
 *       故按还原规范保留 render 并标注；setup 业务逻辑为原产物逐句还原。
 */
/*!
 * 模块：VxTabs.vue_vue_type_script_setup_true_lang（VxTabs.vue_vue_type_script_setup_true_lang-fKsEzOL3.js）
 * 角色：站点内的功能模块，参与前端业务组装。
 * 来源：assets/VxTabs.vue_vue_type_script_setup_true_lang-fKsEzOL3.js    站点：https://xmyzstudent.com/    日期：2026-07-21
 */
/* 导入：应用入口模块 —— Vue 运行时渲染辅助 / 全局状态(useUserStore) / 路由(useRouter) / Toast(useToast) 等 */
import { defineComponent, computed, createElementBlock, resolveComponentLoose, createElementVNode, Fragment, renderList, normalizeClass, toDisplayString, openBlock } from "@/shared/runtime";
const VxTabs_vue_vue_type_script_setup_true_langList = ["onClick"],
  helper_zb4 = defineComponent({
    __name: "VxTabs",
    props: {
      options: {},
      modelValue: {}
    },
    emits: ["update:modelValue"],
    setup(options_2, {
      emit: input_2
    }) {
      const localValue = options_2,
        localValue_2 = input_2,
        computedState = computed(() => {
          const matchedIndex = localValue.options.findIndex(item => item.value === localValue.modelValue);
          return matchedIndex < 0 ? 0 : matchedIndex;
        });
      return /* 渲染函数：构建组件模板 DOM 结构 */(renderContext, renderCache) => (openBlock(), createElementBlock("div", {
        class: "vx-tabs",
        style: resolveComponentLoose({
          "--vx-tabs-count": options_2.options.length,
          "--vx-tabs-index": computedState.value
        })
      }, [renderCache[0] || (renderCache[0] = createElementVNode("span", {
        class: "vx-tabs-slider"
      }, null, -1)), (openBlock(!0), createElementBlock(Fragment, null, renderList(options_2.options, listItem => (openBlock(), createElementBlock("button", {
        key: listItem.value,
        type: "button",
        class: normalizeClass(["vx-tab", {
          "vx-tab--active": listItem.value === options_2.modelValue
        }]),
        onClick: input_3 => localValue_2("update:modelValue", listItem.value)
      }, toDisplayString(listItem.label), 11, VxTabs_vue_vue_type_script_setup_true_langList))), 128))], 4));
    }
  });

export { helper_zb4 }
export default helper_zb4
</script>
