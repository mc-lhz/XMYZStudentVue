/*!
 * 模块：useVoiceIdentity（useVoiceIdentity-CU57DzMk.js）
 * 角色：站点内的功能模块，参与前端业务组装。
 * 来源：assets/useVoiceIdentity-CU57DzMk.js    站点：https://xmyzstudent.com/    日期：2026-07-21
 */
/* 导入：应用入口模块 —— Vue 运行时渲染辅助 / 全局状态(useUserStore) / 路由(useRouter) / Toast(useToast) 等 */
import { defineComponent, createElementBlock, Fragment, createStaticVNode, createElementVNode, openBlock, applyScopeId, ref, computed, withModifiers, normalizeClass, createVNode, createTextVNode, renderList, createCommentVNode, toDisplayString, unref, Transition, withCtx, onMounted, onBeforeUnmount, useUserStore } from "@/shared/runtime";
/* 导入：本地模块 voices（站点内功能模块） */
import { voiceIdentityTypeLabels, helper_zb50, createVoicesIdentity } from "@/api/voices";
/* 导入：本地模块 voices-theme（站点内功能模块） */
import { useVxToast } from "@/composables/voicesTheme";
/* 模板属性配置：bind-options */
/* 模板属性配置：bind-actions bind-dimmable */
/* 模板属性配置：vx-modal bind-confirm */
const useVoiceIdentityList = ["width", "height"],
  IdentityIcon = defineComponent({
    __name: "IdentityIcon",
    props: {
      identity: {},
      size: {
        default: 18
      }
    },
    setup(size_2) {
      return /* 渲染函数：构建组件模板 DOM 结构 */(renderContext_2, renderCache) => (openBlock(), createElementBlock("svg", {
        class: "vx-identity-icon",
        width: size_2.size,
        height: size_2.size,
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        "stroke-width": "1.7",
        "stroke-linecap": "round",
        "stroke-linejoin": "round",
        "aria-hidden": "true"
      }, [size_2.identity === 1 ? (openBlock(), createElementBlock(Fragment, {
        key: 0
      }, [renderCache[0] || (renderCache[0] = createStaticVNode('<path d="M9 7.5 C9 4.5 15 4.5 15 7.5"></path><rect x="5" y="7.5" width="14" height="12.5" rx="3"></rect><path d="M5 12.5 h14"></path><rect x="8.5" y="14.5" width="7" height="5.5" rx="1.5"></rect><path d="M12 14.5 v2"></path>', 5))], 64)) : size_2.identity === 2 ? (openBlock(), createElementBlock(Fragment, {
        key: 1
      }, [renderCache[1] || (renderCache[1] = createStaticVNode('<rect x="4.5" y="4.5" width="15" height="4.4" rx="1"></rect><rect x="6" y="8.9" width="14" height="4.4" rx="1"></rect><rect x="4" y="13.3" width="15.5" height="4.4" rx="1"></rect><path d="M16 4.5 v4.4"></path><path d="M9.5 8.9 v4.4"></path><path d="M14.5 13.3 v4.4"></path><path d="M7 20.8 h10"></path>', 7))], 64)) : size_2.identity === 3 ? (openBlock(), createElementBlock(Fragment, {
        key: 2
      }, [renderCache[2] || (renderCache[2] = createElementVNode("path", {
        d: "M12 4.5 L21.5 9 L12 13.5 L2.5 9 Z"
      }, null, -1)), renderCache[3] || (renderCache[3] = createElementVNode("path", {
        d: "M7 11.5 v3.8 c0 2 10 2 10 0 v-3.8"
      }, null, -1)), renderCache[4] || (renderCache[4] = createElementVNode("path", {
        d: "M21.5 9 v4.5"
      }, null, -1)), renderCache[5] || (renderCache[5] = createElementVNode("circle", {
        cx: "21.5",
        cy: "14.6",
        r: "0.9"
      }, null, -1))], 64)) : (openBlock(), createElementBlock(Fragment, {
        key: 3
      }, [renderCache[6] || (renderCache[6] = createElementVNode("path", {
        d: "M9.5 8.5 V7 c0-1.2 5-1.2 5 0 v1.5"
      }, null, -1)), renderCache[7] || (renderCache[7] = createElementVNode("rect", {
        x: "4",
        y: "8.5",
        width: "16",
        height: "11",
        rx: "2"
      }, null, -1)), renderCache[8] || (renderCache[8] = createElementVNode("path", {
        d: "M4 13.5 h16"
      }, null, -1)), renderCache[9] || (renderCache[9] = createElementVNode("path", {
        d: "M10.8 13.5 h2.4 v2 h-2.4 z"
      }, null, -1))], 64))], 8, useVoiceIdentityList));
    }
  }),
  useVoiceIdentityList_2 = ["width", "height"],
  local_zbe0 = defineComponent({
    __name: "VxPen",
    props: {
      size: {
        default: 14
      }
    },
    setup(size_3) {
      return /* 渲染函数：构建组件模板 DOM 结构 */(renderContext_4, renderCache_2) => (openBlock(), createElementBlock("svg", {
        class: "vx-pen-writing",
        width: size_3.size,
        height: size_3.size,
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        "stroke-width": "1.8",
        "stroke-linecap": "round",
        "stroke-linejoin": "round",
        "aria-hidden": "true"
      }, [...(renderCache_2[0] || (renderCache_2[0] = [createElementVNode("path", {
        d: "M4 20 l1.2 -4.2 L16.6 4.4 a2 2 0 0 1 2.8 0 l0.2 0.2 a2 2 0 0 1 0 2.8 L8.2 18.8 Z"
      }, null, -1), createElementVNode("path", {
        d: "M14.5 6.5 l3 3"
      }, null, -1)]))], 8, useVoiceIdentityList_2));
    }
  }),
  VxPenScoped = applyScopeId(local_zbe0, [["__scopeId", "data-v-b7bc9f6b"]]),
  local_zbe2 = {
    class: "bind-options"
  },
  local_zbe3 = ["disabled", "onClick"],
  local_zbe4 = {
    key: 0,
    class: "bind-stamp"
  },
  local_zbe5 = {
    class: "bind-actions bind-dimmable"
  },
  local_zbe6 = ["disabled"],
  local_zbe7 = ["disabled"],
  local_zbe8 = {
    class: "vx-modal bind-confirm"
  },
  bindConfirmTextProps = {
    class: "bind-confirm-text"
  },
  vxKaitiProps = {
    class: "vx-kaiti"
  },
  bindActionsProps = {
    class: "bind-actions"
  },
  disabledProps = ["disabled"],
  disabledProps_2 = ["disabled"],
  lt = defineComponent({
    __name: "IdentityBindModal",
    emits: ["bound", "close"],
    setup(input, {
      emit: input_2
    }) {
      const localValue = input_2,
        vxToast = useVxToast(),
        refVal = ref(null),
        disabledFilter = ref(!1),
        refVal3 = ref("select"),
        computedState = computed(() => refVal.value ? voiceIdentityTypeLabels[refVal.value] : "");
      function helperFn1() {
        refVal3.value === "select" && localValue("close");
      }
      async function onClick_2() {
        if (!(!refVal.value || disabledFilter.value)) {
          disabledFilter.value = !0;
          try {
            const voicesIdentity = await createVoicesIdentity(refVal.value);
            if (voicesIdentity.data.code === 200) {
              refVal3.value = "stamping";
              const refValValue = refVal.value;
              setTimeout(() => localValue("bound", refValValue), 1600);
            } else refVal3.value = "select", vxToast.error(voicesIdentity.data.message || "绑定失败");
          } catch {
            refVal3.value = "select", vxToast.error("网络错误，请稍后再试");
          } finally {
            disabledFilter.value = !1;
          }
        }
      }
      return /* 渲染函数：构建组件模板 DOM 结构 */(renderContext_5, renderCache_3) => (openBlock(), createElementBlock("div", {
        class: normalizeClass(["vx-modal-mask", {
          "bind-mask--stamping": refVal3.value === "stamping"
        }]),
        onClick: withModifiers(helperFn1, ["self"])
      }, [createElementVNode("div", {
        class: normalizeClass(["vx-modal", {
          "bind-modal--stamping": refVal3.value === "stamping"
        }])
      }, [renderCache_3[4] || (renderCache_3[4] = createElementVNode("div", {
        class: "vx-exam-head bind-dimmable"
      }, [createElementVNode("h3", null, "考生信息登记表")], -1)), renderCache_3[5] || (renderCache_3[5] = createElementVNode("p", {
        class: "bind-tip bind-dimmable"
      }, [createTextVNode(" 选择你现在的身份。登记后"), createElementVNode("b", null, "不可修改"), createTextVNode("，它将出现在你出的每一份卷子和每一份答卷上（全程匿名，只展示身份）。 ")], -1)), createElementVNode("div", local_zbe2, [(openBlock(!0), createElementBlock(Fragment, null, renderList(unref(helper_zb50), listItem => (openBlock(), createElementBlock("button", {
        key: listItem,
        class: normalizeClass(["bind-option", {
          "bind-option--active": refVal.value === listItem,
          "bind-option--dim": refVal3.value === "stamping" && refVal.value !== listItem,
          "bind-option--spot": refVal3.value === "stamping" && refVal.value === listItem
        }]),
        type: "button",
        disabled: refVal3.value !== "select",
        onClick: input_3 => refVal.value = listItem
      }, [createVNode(IdentityIcon, {
        identity: listItem,
        size: 30,
        class: "bind-option-icon"
      }, null, 8, ["identity"]), createElementVNode("span", null, toDisplayString(unref(voiceIdentityTypeLabels)[listItem]), 1), refVal3.value === "stamping" && refVal.value === listItem ? (openBlock(), createElementBlock("span", local_zbe4, "已登记")) : createCommentVNode("", !0)], 10, local_zbe3))), 128))]), createElementVNode("div", local_zbe5, [createElementVNode("button", {
        class: "vx-btn vx-btn--sm",
        type: "button",
        disabled: refVal3.value !== "select",
        onClick: renderCache_3[0] || (renderCache_3[0] = input_4 => localValue("close"))
      }, "再想想", 8, local_zbe6), createElementVNode("button", {
        class: "vx-btn vx-btn--red vx-btn--sm",
        type: "button",
        disabled: !refVal.value || refVal3.value !== "select",
        onClick: renderCache_3[1] || (renderCache_3[1] = input_5 => refVal3.value = "confirm")
      }, " 确认登记 ", 8, local_zbe7)])], 2), createVNode(Transition, {
        name: "vx-modal"
      }, {
        default: withCtx(() => [refVal3.value === "confirm" ? (openBlock(), createElementBlock("div", {
          key: 0,
          class: "bind-confirm-mask",
          onClick: renderCache_3[3] || (renderCache_3[3] = withModifiers(input_6 => refVal3.value = "select", ["self"]))
        }, [createElementVNode("div", local_zbe8, [createElementVNode("p", bindConfirmTextProps, [renderCache_3[6] || (renderCache_3[6] = createTextVNode(" 请再次确认：你的考生身份是 ", -1)), renderCache_3[7] || (renderCache_3[7] = createElementVNode("br", null, null, -1)), createElementVNode("b", vxKaitiProps, "「" + toDisplayString(computedState.value) + "」", 1), renderCache_3[8] || (renderCache_3[8] = createElementVNode("br", null, null, -1)), renderCache_3[9] || (renderCache_3[9] = createElementVNode("span", {
          class: "bind-confirm-sub"
        }, "登记后不可修改", -1))]), createElementVNode("div", bindActionsProps, [createElementVNode("button", {
          class: "vx-btn vx-btn--sm",
          type: "button",
          disabled: disabledFilter.value,
          onClick: renderCache_3[2] || (renderCache_3[2] = input_7 => refVal3.value = "select")
        }, " 返回修改 ", 8, disabledProps), createElementVNode("button", {
          class: "vx-btn vx-btn--red vx-btn--sm",
          type: "button",
          disabled: disabledFilter.value,
          onClick: onClick_2
        }, [disabledFilter.value ? (openBlock(), createElementBlock(Fragment, {
          key: 0
        }, [createVNode(VxPenScoped), renderCache_3[10] || (renderCache_3[10] = createTextVNode(" 登记中…", -1))], 64)) : (openBlock(), createElementBlock(Fragment, {
          key: 1
        }, [createTextVNode("确认无误")], 64))], 8, disabledProps_2)])])])) : createCommentVNode("", !0)]),
        _: 1
      })], 2));
    }
  }),
  IdentityBindModalScoped = applyScopeId(lt, [["__scopeId", "data-v-204de06a"]]),
  VxSealLine = defineComponent({
    __name: "VxSealLine",
    setup(input_8) {
      const refVal = ref(null),
        maxValue = ref(1);
      let localValue_2 = null;
      return onMounted(() => {
        refVal.value && (localValue_2 = new ResizeObserver(input_9 => {
          const numValue = input_9[0]?.contentRect.height ?? 0;
          maxValue.value = Math.max(1, Math.round(numValue / 230));
        }), localValue_2.observe(refVal.value));
      }), onBeforeUnmount(() => localValue_2?.disconnect()), /* 渲染函数：构建组件模板 DOM 结构 */(renderContext_7, renderCache_4) => (openBlock(), createElementBlock(Fragment, null, [renderCache_4[0] || (renderCache_4[0] = createElementVNode("span", {
        class: "vx-seal"
      }, null, -1)), createElementVNode("span", {
        ref_key: "el",
        ref: refVal,
        class: "vx-seal-text",
        "aria-hidden": "true"
      }, [(openBlock(!0), createElementBlock(Fragment, null, renderList(maxValue.value, listItem_2 => (openBlock(), createElementBlock("span", {
        key: listItem_2
      }, "密封线内不得答题"))), 128))], 512)], 64));
    }
  }),
  local_zbe9 = "vx-identity",
  useVoiceIdentityConst2 = ref(null);
let useVoiceIdentityConst3 = null;
function syncStorage() {
  const useUserStore1 = useUserStore();
  function helperFn4() {
    return useUserStore1.user?.id ?? null;
  }
  function syncStorage_2() {
    const localValue_4 = helperFn4();
    if (localValue_4 === null) {
      useVoiceIdentityConst2.value = null, useVoiceIdentityConst3 = null;
      return;
    }
    if (useVoiceIdentityConst3 !== localValue_4) {
      useVoiceIdentityConst3 = localValue_4, useVoiceIdentityConst2.value = null;
      try {
        const item = localStorage.getItem(local_zbe9);
        if (item) {
          const parsedData = JSON.parse(item);
          parsedData.userId === localValue_4 && (useVoiceIdentityConst2.value = parsedData.identity);
        }
      } catch {
        localStorage.removeItem(local_zbe9);
      }
    }
  }
  function syncStorage_3(identity_2) {
    useVoiceIdentityConst2.value = identity_2;
    const localValue_6 = helperFn4();
    localValue_6 !== null && identity_2 ? localStorage.setItem(local_zbe9, JSON.stringify({
      userId: localValue_6,
      identity: identity_2
    })) : localStorage.removeItem(local_zbe9);
  }
  function helperFn7(input_11) {
    input_11 !== useVoiceIdentityConst2.value && syncStorage_3(input_11);
  }
  return syncStorage_2(), {
    identity: useVoiceIdentityConst2,
    setIdentity: syncStorage_3,
    syncFromServer: helperFn7
  };
}
/* index 运行时导出（已语义化） */
export { IdentityBindModalScoped, VxPenScoped, IdentityIcon, VxSealLine, syncStorage as syncVoiceUserId };