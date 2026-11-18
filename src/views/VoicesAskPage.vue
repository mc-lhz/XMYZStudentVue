<script>
/**
 * VoicesAskPage —— 逆向还原组件
 * 来源 chunk: VoicesAskPage-B00XFXVK.js
 * 路由: /voices/ask   name=voices-ask   层级=2   需登录=是
 * 职责: 我要出卷
 * 说明: 保留原编译后的 render 函数（真实 Vue3 运行时 API 调用）。
 *       转写为 template 风险极高且无法保证与原始 DOM/动画 100% 一致，
 *       故按还原规范保留 render 并标注；setup 业务逻辑为原产物逐句还原。
 */
/*!
 * 页面模块：我要出卷（VoicesAskPage）
 * 路由：/voices/ask   name=voices-ask   层级=2   需登录=是
 * 功能：登录后的「我要出卷」页面，承载该业务模块的视图与交互逻辑。
 * 来源：assets/VoicesAskPage-B00XFXVK.js    站点：https://xmyzstudent.com/    日期：2026-07-21
 */
/* 导入：应用入口模块 —— Vue 运行时渲染辅助 / 全局状态(useUserStore) / 路由(useRouter) / Toast(useToast) 等 */
import { defineComponent, useUserStore, ref, watch, computed, onMounted, useRouter, createElementBlock, createBlock, createElementVNode, createVNode, unref, createCommentVNode, withCtx, Transition, withDirectives, toDisplayString, createTextVNode, normalizeClass, vModelText, Fragment, renderList, resolveComponent, openBlock, applyScopeId } from "@/shared/runtime";
/* 导入：本地模块 voices-theme（站点内功能模块） */
import { showToast as showToast, useVxToast as useVxToast, VxBackButton, VxNoticeHostScoped as VxNoticeHostScoped } from "@/composables/voicesTheme";
/* 导入：本地模块 voices（站点内功能模块） */
import { helper_zb55 as helper_zb55, getVoicesStatus as getVoicesStatus, voiceIdentityTypeLabels, helper_zb50 as helper_zb50, createVoicesQuestions as createVoicesQuestions } from "@/api/voices";
/* 导入：本地模块 useVoiceIdentity（站点内功能模块） */
import { syncVoiceUserId as syncVoiceUserId, VxSealLine, IdentityIcon as IdentityIcon, VxPenScoped as VxPenScoped, IdentityBindModalScoped as IdentityBindModalScoped } from "@/composables/useVoiceIdentity";
/* 导入：本地模块 VxFooter（站点内功能模块） */
import { scopedStyle_zb2 as scopedStyle_zb2 } from "@/components/VxFooter.vue";
/* 导入：本地模块 VxLoading（站点内功能模块） */
import { scopedStyle_zb3 as scopedStyle_zb3 } from "@/components/VxLoading.vue";
/* 导入：本地模块 usePageScrollLock（站点内功能模块） */
import { usePageScrollLock as usePageScrollLock } from "@/composables/usePageScrollLock";
const vxPageProps = {
    class: "vx-page vx-page--lock"
  },
  vxTopbarProps = {
    key: 0,
    class: "vx-topbar vx-topbar--center"
  },
  vxContainerProps = {
    class: "vx-container ask-container"
  },
  vxDeskHeadProps = {
    key: 0,
    class: "vx-desk-head"
  },
  vxPaperCardProps = {
    key: "form",
    class: "vx-paper-card ask-paper"
  },
  vxExamHeadProps = {
    class: "vx-exam-head"
  },
  askByProps = {
    class: "ask-by"
  },
  vxKaitiProps = {
    key: 1,
    class: "vx-kaiti"
  },
  maxlengthProps = ["maxlength"],
  vxTargetSelectProps = {
    class: "vx-target-select"
  },
  clickProps = ["onClick"],
  askActionsProps = {
    class: "ask-actions"
  },
  disabledProps = ["disabled"],
  vxPaperCardProps_2 = {
    key: "done",
    class: "vx-paper-card ask-paper ask-done"
  },
  doneSubProps = {
    class: "done-sub"
  },
  askActionsProps_2 = {
    class: "ask-actions done-actions"
  },
  VoicesAskPageConst0 = 200,
  Me = 4,
  VoicesAskPageConst1 = "vx-draft-ask",
  Ae = defineComponent({
    __name: "VoicesAskPage",
    setup(input) {
      const useRouter1 = useRouter(),
        useUserStore1 = useUserStore(),
        toast = useVxToast(),
        {
          identity: syncVoiceUserIdResult,
          setIdentity: syncVoiceUserIdResult_2,
          syncFromServer: syncVoiceUserIdResult_3
        } = syncVoiceUserId();
      usePageScrollLock();
      const showToastResult = showToast(),
        isNumValue = ref(!1),
        isNumValue_2 = ref(!1),
        content_2 = ref(""),
        targets_2 = ref([]),
        isNumValue_3 = ref(!1),
        isNumValue_4 = ref(!1);
      try {
        const item = localStorage.getItem(VoicesAskPageConst1);
        if (item) {
          const parsedData = JSON.parse(item);
          content_2.value = parsedData.content ?? "", targets_2.value = parsedData.targets ?? [];
        }
      } catch {
        localStorage.removeItem(VoicesAskPageConst1);
      }
      watch([content_2, targets_2], () => {
        content_2.value.trim() || targets_2.value.length ? localStorage.setItem(VoicesAskPageConst1, JSON.stringify({
          content: content_2.value,
          targets: targets_2.value
        })) : localStorage.removeItem(VoicesAskPageConst1);
      }, {
        deep: !0
      });
      const refVal7 = ref([]),
        refVal8 = ref("paper-fold"),
        computedState = computed(() => syncVoiceUserIdResult.value ? helper_zb55(syncVoiceUserIdResult.value) : "＿＿的问题"),
        computedState_2 = computed(() => content_2.value.trim().length),
        computedState_3 = computed(() => !isNumValue_3.value && computedState_2.value >= Me && computedState_2.value <= VoicesAskPageConst0 && targets_2.value.length > 0);
      function helperFn0(input_2) {
        const matchedIndex = targets_2.value.indexOf(input_2);
        matchedIndex >= 0 ? targets_2.value.splice(matchedIndex, 1) : targets_2.value.push(input_2);
      }
      async function onClick_2() {
        if (computedState_3.value) {
          isNumValue_3.value = !0;
          try {
            const voicesQuestionsResponse = await createVoicesQuestions(content_2.value.trim(), [...targets_2.value].sort());
            voicesQuestionsResponse.data.code === 200 ? (refVal7.value = [...targets_2.value].sort(), refVal8.value = "paper-fold", isNumValue_4.value = !0, localStorage.removeItem(VoicesAskPageConst1)) : toast.error(voicesQuestionsResponse.data.message || "递交失败");
          } catch (value) {
            const localValue_9 = value;
            toast.error(localValue_9.response?.data?.message || "网络错误，请稍后再试");
          } finally {
            isNumValue_3.value = !1;
          }
        }
      }
      function onClick_3() {
        content_2.value = "", targets_2.value = [], localStorage.removeItem(VoicesAskPageConst1), refVal8.value = "paper-pass", isNumValue_4.value = !1;
      }
      onMounted(async () => {
        if (!useUserStore1.isLoggedIn) {
          useUserStore1.openLoginModal(), useRouter1.replace("/voices");
          return;
        }
        try {
          const voicesStatusResponse = await getVoicesStatus();
          if (voicesStatusResponse.data.code === 200) {
            if (!voicesStatusResponse.data.data.open) {
              toast.info("活动已结束，不再收卷"), useRouter1.replace("/voices");
              return;
            }
            syncVoiceUserIdResult_3(voicesStatusResponse.data.data.myIdentity), voicesStatusResponse.data.data.myIdentity || (isNumValue_2.value = !0);
          }
        } catch {
          toast.error("加载失败，请稍后再试");
        } finally {
          isNumValue.value = !0;
        }
      });
      function onBound_2(input_3) {
        syncVoiceUserIdResult_2(input_3), isNumValue_2.value = !1;
      }
      function onClose_2() {
        isNumValue_2.value = !1, syncVoiceUserIdResult.value || useRouter1.replace("/voices");
      }
      return /* 渲染函数：构建组件模板 DOM 结构 */(renderContext, renderCache) => {
        const routerLinkComponent = resolveComponent("router-link");
        return openBlock(), createElementBlock("div", vxPageProps, [unref(showToastResult) ? (openBlock(), createBlock(VxBackButton, {
          key: 1,
          to: "/voices",
          class: "vx-desk-back"
        })) : (openBlock(), createElementBlock("header", vxTopbarProps, [createVNode(VxBackButton, {
          to: "/voices"
        }), renderCache[1] || (renderCache[1] = createElementVNode("span", {
          class: "vx-topbar-title"
        }, "我要出卷", -1))])), createElementVNode("main", vxContainerProps, [unref(showToastResult) ? (openBlock(), createElementBlock("div", vxDeskHeadProps, [...(renderCache[2] || (renderCache[2] = [createElementVNode("h2", null, "我要出卷", -1)]))])) : createCommentVNode("", !0), createVNode(Transition, {
          name: refVal8.value,
          mode: "out-in"
        }, {
          default: withCtx(() => [!unref(syncVoiceUserIdResult) && !isNumValue.value ? (openBlock(), createBlock(scopedStyle_zb3, {
            key: "loading",
            text: "备卷中…"
          })) : isNumValue_4.value ? (openBlock(), createElementBlock("div", vxPaperCardProps_2, [createVNode(VxSealLine), renderCache[12] || (renderCache[12] = createElementVNode("div", {
            class: "done-stamp"
          }, "已收卷", -1)), renderCache[13] || (renderCache[13] = createElementVNode("h2", {
            class: "done-title vx-kaiti"
          }, "试卷已递交", -1)), createElementVNode("p", doneSubProps, [renderCache[9] || (renderCache[9] = createTextVNode(" 你的问题已进入答题大厅，等待 ", -1)), (openBlock(!0), createElementBlock(Fragment, null, renderList(refVal7.value, (listItem, renderCache_2) => (openBlock(), createElementBlock(Fragment, {
            key: listItem
          }, [createTextVNode(toDisplayString(renderCache_2 > 0 ? "、" : "") + toDisplayString(unref(voiceIdentityTypeLabels)[listItem]), 1)], 64))), 128)), renderCache[10] || (renderCache[10] = createTextVNode(" 来作答。收到答卷后可在「我的档案袋」查看。 ", -1))]), createElementVNode("div", askActionsProps_2, [createElementVNode("button", {
            class: "vx-btn",
            type: "button",
            onClick: onClick_3
          }, "再出一题"), createVNode(routerLinkComponent, {
            class: "vx-btn vx-btn--red",
            to: "/voices/answer"
          }, {
            default: withCtx(() => [...(renderCache[11] || (renderCache[11] = [createTextVNode("去答题大厅", -1)]))]),
            _: 1
          })])])) : (openBlock(), createElementBlock("div", vxPaperCardProps, [createVNode(VxSealLine), createElementVNode("div", vxExamHeadProps, [createElementVNode("h3", null, toDisplayString(computedState.value), 1), renderCache[3] || (renderCache[3] = createElementVNode("span", {
            class: "vx-stamp"
          }, "全国卷", -1))]), createElementVNode("div", askByProps, [renderCache[4] || (renderCache[4] = createTextVNode(" 出题人：", -1)), unref(syncVoiceUserIdResult) ? (openBlock(), createElementBlock("b", {
            key: 0,
            class: normalizeClass(["vx-kaiti", `vx-id-${unref(syncVoiceUserIdResult)}`])
          }, [createVNode(IdentityIcon, {
            identity: unref(syncVoiceUserIdResult),
            size: 17
          }, null, 8, ["identity"]), createTextVNode("一位匿名的" + toDisplayString(unref(voiceIdentityTypeLabels)[unref(syncVoiceUserIdResult)]), 1)], 2)) : (openBlock(), createElementBlock("span", vxKaitiProps, "（待登记）"))]), renderCache[6] || (renderCache[6] = createElementVNode("div", {
            class: "vx-field-label"
          }, "题 目", -1)), withDirectives(createElementVNode("textarea", {
            "onUpdate:modelValue": renderCache[0] || (renderCache[0] = input_4 => content_2.value = input_4),
            class: "vx-textarea ask-textarea",
            maxlength: VoicesAskPageConst0 + 20,
            rows: "4",
            placeholder: "写下你想问另一代人的问题，比如：幸福是什么？"
          }, null, 8, maxlengthProps), [[vModelText, content_2.value]]), createElementVNode("div", {
            class: normalizeClass(["vx-char-count", {
              "vx-char-count--over": computedState_2.value > VoicesAskPageConst0
            }])
          }, toDisplayString(computedState_2.value) + " / " + toDisplayString(VoicesAskPageConst0), 3), renderCache[7] || (renderCache[7] = createElementVNode("div", {
            class: "vx-field-label"
          }, "投 放 给（可多选）", -1)), createElementVNode("div", vxTargetSelectProps, [(openBlock(!0), createElementBlock(Fragment, null, renderList(unref(helper_zb50), listItem_2 => (openBlock(), createElementBlock("button", {
            key: listItem_2,
            type: "button",
            class: normalizeClass(["vx-target-option", {
              "vx-target-option--active": targets_2.value.includes(listItem_2)
            }]),
            onClick: input_5 => helperFn0(listItem_2)
          }, toDisplayString(unref(voiceIdentityTypeLabels)[listItem_2]), 11, clickProps))), 128))]), renderCache[8] || (renderCache[8] = createElementVNode("p", {
            class: "ask-hint"
          }, "小提示：你的问题将会指定投放给所选身份的人", -1)), createElementVNode("div", askActionsProps, [createElementVNode("button", {
            class: "vx-btn vx-btn--red",
            type: "button",
            disabled: !computedState_3.value,
            onClick: onClick_2
          }, [isNumValue_3.value ? (openBlock(), createElementBlock(Fragment, {
            key: 0
          }, [createVNode(VxPenScoped), renderCache[5] || (renderCache[5] = createTextVNode(" 递交中…", -1))], 64)) : (openBlock(), createElementBlock(Fragment, {
            key: 1
          }, [createTextVNode("递 交 试 卷")], 64))], 8, disabledProps)])]))]),
          _: 1
        }, 8, ["name"]), createVNode(scopedStyle_zb2)]), createVNode(Transition, {
          name: "vx-modal",
          appear: ""
        }, {
          default: withCtx(() => [isNumValue_2.value ? (openBlock(), createBlock(IdentityBindModalScoped, {
            key: 0,
            onBound: onBound_2,
            onClose: onClose_2
          })) : createCommentVNode("", !0)]),
          _: 1
        }), createVNode(VxNoticeHostScoped)]);
      };
    }
  }),
  Ue = applyScopeId(Ae, [["__scopeId", "data-v-bac938af"]]);

export { Ue }
export default Ue
</script>
