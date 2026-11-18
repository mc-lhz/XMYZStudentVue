<script>
/**
 * VoicesAnswerPage —— 逆向还原组件
 * 来源 chunk: VoicesAnswerPage-Ddl_yrdt.js
 * 路由: /voices/answer   name=voices-answer   层级=2   需登录=否
 * 职责: 答题大厅
 * 说明: 保留原编译后的 render 函数（真实 Vue3 运行时 API 调用）。
 *       转写为 template 风险极高且无法保证与原始 DOM/动画 100% 一致，
 *       故按还原规范保留 render 并标注；setup 业务逻辑为原产物逐句还原。
 */
/*!
 * 页面模块：答题大厅（VoicesAnswerPage）
 * 路由：/voices/answer   name=voices-answer   层级=2   需登录=否
 * 功能：公开的「答题大厅」页面，承载该业务模块的视图与交互逻辑。
 * 来源：assets/VoicesAnswerPage-Ddl_yrdt.js    站点：https://xmyzstudent.com/    日期：2026-07-21
 */
/* 导入：应用入口模块 —— Vue 运行时渲染辅助 / 全局状态(useUserStore) / 路由(useRouter) / Toast(useToast) 等 */
import { defineComponent, useUserStore, ref, computed, watch, onMounted, onBeforeUnmount, createElementBlock, createBlock, createElementVNode, createVNode, unref, createCommentVNode, normalizeClass, toDisplayString, withCtx, Transition, Fragment, renderList, resolveComponentLoose, useRouter, createTextVNode, openBlock, applyScopeId } from "@/shared/runtime";
/* 导入：本地模块 voices-theme（站点内功能模块） */
import { showToast as showToast, VxBackButton, VxNoticeHostScoped as VxNoticeHostScoped, useVxToast as useVxToast } from "@/composables/voicesTheme";
/* 导入：本地模块 voices（站点内功能模块） */
import { getVoicesStatus as getVoicesStatus, getVoicesQuestions as getVoicesQuestions, helper_zb59, helper_zb50 as helper_zb50, helper_zb55 as helper_zb55 } from "@/api/voices";
/* 导入：本地模块 useVoiceIdentity（站点内功能模块） */
import { syncVoiceUserId as syncVoiceUserId, VxSealLine as VxSealLine, IdentityIcon as IdentityIcon, IdentityBindModalScoped as IdentityBindModalScoped } from "@/composables/useVoiceIdentity";
/* 导入：本地模块 VxLoading（站点内功能模块） */
import { scopedStyle_zb3 } from "@/components/VxLoading.vue";
/* 导入：本地模块 VxTabs.vue_vue_type_script_setup_true_lang（站点内功能模块） */
import { helper_zb4 } from "@/components/VxTabs.vue";
const vxPageProps = {
    class: "vx-page"
  },
  vxTopbarProps = {
    key: 0,
    class: "vx-topbar vx-topbar--center"
  },
  vxContainerProps = {
    class: "vx-container wall-container"
  },
  staticProps0 = {
    key: 0
  },
  targetFilterRowProps = {
    key: 0,
    class: "target-filter-row"
  },
  clickProps = ["onClick"],
  vxEmptyProps = {
    key: 0,
    class: "vx-empty"
  },
  clickProps_2 = ["onClick"],
  vxCornerStampProps = {
    key: 0,
    class: "vx-corner-stamp"
  },
  vxCornerStampProps_2 = {
    key: 1,
    class: "vx-corner-stamp"
  },
  vxExamHeadProps = {
    class: "vx-exam-head"
  },
  vxQuestionTextProps = {
    class: "vx-question-text wall-q"
  },
  vxCardMetaProps = {
    class: "vx-card-meta"
  },
  wallTargetsProps = {
    class: "wall-targets"
  },
  wallCountProps = {
    class: "wall-count"
  },
  wallBottomProps = {
    key: 3,
    class: "wall-bottom vx-kaiti"
  },
  VoicesAnswerPageConst0 = 10,
  VoicesAnswerPageConst1 = "vx-wall-guide-shown",
  He = defineComponent({
    __name: "VoicesAnswerPage",
    setup(input) {
      const useRouter1 = useRouter(),
        useUserStore1 = useUserStore(),
        toast = useVxToast(),
        {
          identity: syncVoiceUserIdResult,
          setIdentity: syncVoiceUserIdResult_2,
          syncFromServer: syncVoiceUserIdResult_3
        } = syncVoiceUserId(),
        showToastResult = showToast(),
        refVal = ref(null),
        scopeFilter = ref(useUserStore1.isLoggedIn && syncVoiceUserIdResult.value ? "mine" : "all"),
        sortFilter = ref("random"),
        list = [{
          value: "mine",
          label: "可能问我"
        }, {
          value: "all",
          label: "全部试卷"
        }],
        list2 = [{
          value: "random",
          label: "默认"
        }, {
          value: "latest",
          label: "最新"
        }, {
          value: "hot",
          label: "最热"
        }],
        refVal4 = ref([]),
        page_2 = ref(1),
        total_2 = ref(0),
        isNumValue = ref(!1);
      let num = 0;
      const refVal8 = ref(0),
        computedState = computed(() => sortFilter.value !== "random" && refVal4.value.length < total_2.value),
        computedState_2 = computed(() => !!(useUserStore1.isLoggedIn && syncVoiceUserIdResult.value)),
        computedState_3 = computed(() => sortFilter.value !== "random" && !computedState.value && !isNumValue.value && refVal4.value.length > 0),
        refVal9 = ref([]);
      function helperFn0(input_2) {
        const matchedIndex = refVal9.value.indexOf(input_2);
        matchedIndex >= 0 ? refVal9.value.splice(matchedIndex, 1) : refVal9.value.push(input_2), refVal4.value = [], total_2.value = 0, loadData(!0);
      }
      async function loadData(input_3 = !1) {
        const localValue_9 = ++num;
        input_3 && (page_2.value = 1), isNumValue.value = !0;
        try {
          const voicesQuestionsResponse = await getVoicesQuestions({
            scope: scopeFilter.value,
            sort: sortFilter.value,
            targets: scopeFilter.value === "all" ? refVal9.value : void 0,
            page: page_2.value,
            size: VoicesAnswerPageConst0
          });
          if (localValue_9 !== num) return;
          voicesQuestionsResponse.data.code === 200 ? (refVal4.value = input_3 ? voicesQuestionsResponse.data.data.records : [...refVal4.value, ...voicesQuestionsResponse.data.data.records], total_2.value = voicesQuestionsResponse.data.data.total, input_3 && (refVal8.value += 1)) : toast.error(voicesQuestionsResponse.data.message || "加载失败");
        } catch {
          localValue_9 === num && toast.error("网络错误，请稍后再试");
        } finally {
          localValue_9 === num && (isNumValue.value = !1);
        }
      }
      function helperFn3(input_4) {
        scopeFilter.value !== input_4 && (scopeFilter.value = input_4, refVal4.value = [], total_2.value = 0, loadData(!0));
      }
      function helperFn4(input_5) {
        sortFilter.value !== input_5 && (sortFilter.value = input_5, refVal4.value = [], total_2.value = 0, loadData(!0));
      }
      const refVal10 = ref(null);
      let invertedFlag = !1,
        localValue_7 = null;
      function helperFn5() {
        invertedFlag && computedState.value && !isNumValue.value && (page_2.value += 1, loadData());
      }
      watch(isNumValue, watchSource => {
        watchSource || helperFn5();
      });
      function onClick_2() {
        onClick_3(), sortFilter.value !== "random" && (sortFilter.value = "random"), loadData(!0);
      }
      const isNumValue_2 = ref(!1);
      function onClick_3() {
        isNumValue_2.value && (isNumValue_2.value = !1, localStorage.setItem(VoicesAnswerPageConst1, "1"));
      }
      const isNumValue_3 = ref(!1);
      function onClick_4() {
        if (!useUserStore1.isLoggedIn) {
          useUserStore1.openLoginModal();
          return;
        }
        isNumValue_3.value = !0;
      }
      function onBound_2(input_7) {
        syncVoiceUserIdResult_2(input_7), isNumValue_3.value = !1, scopeFilter.value = "mine", refVal4.value = [], total_2.value = 0, loadData(!0);
      }
      return onMounted(() => {
        loadData(!0), getVoicesStatus().then(response => {
          response.data.code === 200 && (refVal.value = response.data.data, useUserStore1.isLoggedIn && (syncVoiceUserIdResult_3(response.data.data.myIdentity), !response.data.data.myIdentity && scopeFilter.value === "mine" && (scopeFilter.value = "all", loadData(!0))));
        }).catch(() => {}), localStorage.getItem(VoicesAnswerPageConst1) || (isNumValue_2.value = !0), localValue_7 = new IntersectionObserver(input_8 => {
          invertedFlag = input_8[0]?.isIntersecting ?? !1, helperFn5();
        }, {
          rootMargin: "240px"
        }), refVal10.value && localValue_7.observe(refVal10.value);
      }), onBeforeUnmount(() => localValue_7?.disconnect()), /* 渲染函数：构建组件模板 DOM 结构 */(item, renderCache) => (openBlock(), createElementBlock("div", vxPageProps, [unref(showToastResult) ? (openBlock(), createBlock(VxBackButton, {
        key: 1,
        to: "/voices",
        class: "vx-desk-back"
      })) : (openBlock(), createElementBlock("header", vxTopbarProps, [createVNode(VxBackButton, {
        to: "/voices"
      }), renderCache[1] || (renderCache[1] = createElementVNode("span", {
        class: "vx-topbar-title"
      }, "答题大厅", -1))])), createElementVNode("main", vxContainerProps, [createElementVNode("div", {
        class: normalizeClass(["wall-toolbar", {
          "vx-desk-head": unref(showToastResult)
        }])
      }, [unref(showToastResult) ? (openBlock(), createElementBlock("h2", staticProps0, "答题大厅")) : createCommentVNode("", !0), computedState_2.value ? (openBlock(), createBlock(helper_zb4, {
        key: 1,
        options: list,
        "model-value": scopeFilter.value,
        "onUpdate:modelValue": helperFn3
      }, null, 8, ["model-value"])) : (openBlock(), createElementBlock("button", {
        key: 2,
        class: "wall-tip vx-kaiti",
        type: "button",
        onClick: onClick_4
      }, toDisplayString(unref(useUserStore1).isLoggedIn ? "登记身份后可筛选可能问你的试卷 →" : "登录并登记身份后即可作答 →"), 1)), createVNode(helper_zb4, {
        class: "wall-sort",
        options: list2,
        "model-value": sortFilter.value,
        "onUpdate:modelValue": helperFn4
      }, null, 8, ["model-value"])], 2), createVNode(Transition, {
        name: "target-row"
      }, {
        default: withCtx(() => [scopeFilter.value === "all" ? (openBlock(), createElementBlock("div", targetFilterRowProps, [renderCache[2] || (renderCache[2] = createElementVNode("span", {
          class: "target-filter-label"
        }, "只看投给：", -1)), (openBlock(!0), createElementBlock(Fragment, null, renderList(unref(helper_zb50), listItem => (openBlock(), createElementBlock("button", {
          key: listItem,
          type: "button",
          class: normalizeClass(["vx-target-option target-filter-option", {
            "vx-target-option--active": refVal9.value.includes(listItem)
          }]),
          onClick: input_9 => helperFn0(listItem)
        }, toDisplayString(unref(helper_zb59)(listItem)), 11, clickProps))), 128))])) : createCommentVNode("", !0)]),
        _: 1
      }), !isNumValue.value && refVal4.value.length === 0 ? (openBlock(), createElementBlock("div", vxEmptyProps, toDisplayString(scopeFilter.value === "mine" ? "还没有投放给你的试卷，去看看全部试卷吧" : "还没有人出题，去出第一道吧"), 1)) : createCommentVNode("", !0), (openBlock(), createElementBlock("div", {
        key: refVal8.value,
        class: "vx-grid"
      }, [(openBlock(!0), createElementBlock(Fragment, null, renderList(refVal4.value, (answeredByMe_2, renderCache_2) => (openBlock(), createElementBlock("div", {
        key: answeredByMe_2.id,
        class: "vx-paper-card vx-paper-card--clickable wall-card-in",
        style: resolveComponentLoose({
          animationDelay: `${renderCache_2 % VoicesAnswerPageConst0 * 45}ms`
        }),
        onClick: item_2 => unref(useRouter1).push(`/voices/question/${answeredByMe_2.id}`)
      }, [createVNode(VxSealLine), answeredByMe_2.answeredByMe ? (openBlock(), createElementBlock("span", vxCornerStampProps, "已答")) : answeredByMe_2.mine ? (openBlock(), createElementBlock("span", vxCornerStampProps_2, "我出的")) : createCommentVNode("", !0), createElementVNode("div", vxExamHeadProps, [createElementVNode("h3", null, [createVNode(IdentityIcon, {
        identity: answeredByMe_2.askerIdentity,
        size: 16
      }, null, 8, ["identity"]), createTextVNode(toDisplayString(unref(helper_zb55)(answeredByMe_2.askerIdentity)), 1)])]), createElementVNode("div", vxQuestionTextProps, toDisplayString(answeredByMe_2.content), 1), createElementVNode("div", vxCardMetaProps, [createElementVNode("span", wallTargetsProps, [(openBlock(!0), createElementBlock(Fragment, null, renderList(answeredByMe_2.targetIdentities, listItem_2 => (openBlock(), createElementBlock("span", {
        key: listItem_2,
        class: "vx-target-chip"
      }, toDisplayString(unref(helper_zb59)(listItem_2)) + "卷", 1))), 128))]), createElementVNode("span", wallCountProps, [renderCache[3] || (renderCache[3] = createTextVNode("已有 ", -1)), createElementVNode("b", null, toDisplayString(answeredByMe_2.answerCount), 1), renderCache[4] || (renderCache[4] = createTextVNode(" 人回答", -1))])])], 12, clickProps_2))), 128))])), createElementVNode("div", {
        ref_key: "sentinel",
        ref: refVal10,
        class: "wall-sentinel"
      }, null, 512), isNumValue.value && refVal4.value.length === 0 ? (openBlock(), createBlock(scopedStyle_zb3, {
        key: 1,
        text: "翻卷中…"
      })) : isNumValue.value && computedState.value ? (openBlock(), createBlock(scopedStyle_zb3, {
        key: 2,
        text: "翻卷中…"
      })) : computedState_3.value ? (openBlock(), createElementBlock("div", wallBottomProps, "—— 你已经到达底部啦！——")) : createCommentVNode("", !0)]), createElementVNode("button", {
        class: normalizeClass(["wall-refresh", {
          "wall-refresh--spinning": isNumValue.value && sortFilter.value === "random",
          "wall-refresh--guiding": isNumValue_2.value
        }]),
        type: "button",
        title: "换一批",
        "aria-label": "换一批",
        onClick: onClick_2
      }, [...(renderCache[5] || (renderCache[5] = [createElementVNode("svg", {
        width: "20",
        height: "20",
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        "stroke-width": "1.8",
        "stroke-linecap": "round",
        "stroke-linejoin": "round",
        "aria-hidden": "true"
      }, [createElementVNode("path", {
        d: "M21 12 a9 9 0 1 1 -2.64 -6.36"
      }), createElementVNode("path", {
        d: "M21 3 v5 h-5"
      })], -1)]))], 2), createVNode(Transition, {
        name: "guide-fade"
      }, {
        default: withCtx(() => [isNumValue_2.value ? (openBlock(), createElementBlock("div", {
          key: 0,
          class: "guide-mask",
          onClick: onClick_3
        }, [...(renderCache[6] || (renderCache[6] = [createElementVNode("div", {
          class: "guide-bubble vx-kaiti"
        }, [createTextVNode(" 当筛选器处于【默认】时，"), createElementVNode("br"), createTextVNode("可以点我刷新一组问题！ "), createElementVNode("span", {
          class: "guide-arrow"
        })], -1)]))])) : createCommentVNode("", !0)]),
        _: 1
      }), createVNode(Transition, {
        name: "vx-modal"
      }, {
        default: withCtx(() => [isNumValue_3.value ? (openBlock(), createBlock(IdentityBindModalScoped, {
          key: 0,
          onBound: onBound_2,
          onClose: renderCache[0] || (renderCache[0] = input_11 => isNumValue_3.value = !1)
        })) : createCommentVNode("", !0)]),
        _: 1
      }), createVNode(VxNoticeHostScoped)]));
    }
  }),
  Xe = applyScopeId(He, [["__scopeId", "data-v-692b188f"]]);

export { Xe }
export default Xe
</script>
