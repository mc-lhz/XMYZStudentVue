<script>
/**
 * VoicesHomePage —— 逆向还原组件
 * 来源 chunk: VoicesHomePage-DHCOephc.js
 * 路由: /voices   name=voices   层级=1   需登录=否
 * 职责: 跨代留声
 * 说明: 保留原编译后的 render 函数（真实 Vue3 运行时 API 调用）。
 *       转写为 template 风险极高且无法保证与原始 DOM/动画 100% 一致，
 *       故按还原规范保留 render 并标注；setup 业务逻辑为原产物逐句还原。
 */
/*!
 * 页面模块：跨代留声（VoicesHomePage）
 * 路由：/voices   name=voices   层级=1   需登录=否
 * 功能：公开的「跨代留声」页面，承载该业务模块的视图与交互逻辑。
 * 来源：assets/VoicesHomePage-DHCOephc.js    站点：https://xmyzstudent.com/    日期：2026-07-21
 */
/* 导入：应用入口模块 —— Vue 运行时渲染辅助 / 全局状态(useUserStore) / 路由(useRouter) / Toast(useToast) 等 */
import { defineComponent, useUserStore, ref, watch, onMounted, createElementBlock, createBlock, createElementVNode, createVNode, unref, createCommentVNode, createTextVNode, toDisplayString, Fragment, normalizeClass, useRouter, withKeys, withCtx, resolveComponent, renderList, Transition, openBlock, applyScopeId } from "@/shared/runtime";
/* 导入：本地模块 voices（站点内功能模块） */
import { helper_zb59, getVoicesStatus, helper_zb55 as helper_zb55, getVoicesQuestions as getVoicesQuestions } from "@/api/voices";
/* 导入：本地模块 useVoiceIdentity（站点内功能模块） */
import { syncVoiceUserId as syncVoiceUserId, IdentityIcon, VxSealLine, IdentityBindModalScoped as IdentityBindModalScoped } from "@/composables/useVoiceIdentity";
/* 导入：本地模块 voices-theme（站点内功能模块） */
import { showToast as showToast, VxBackButton, VxNoticeHostScoped as VxNoticeHostScoped } from "@/composables/voicesTheme";
/* 导入：本地模块 VxFooter（站点内功能模块） */
import { scopedStyle_zb2 as scopedStyle_zb2 } from "@/components/VxFooter.vue";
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
    class: "vx-container home-container"
  },
  homeGridProps = {
    class: "home-grid"
  },
  homeLeftProps = {
    class: "home-left"
  },
  heroProps = {
    class: "hero"
  },
  heroStatsProps = {
    class: "hero-stats"
  },
  identityLineProps = {
    class: "identity-line"
  },
  vxKaitiProps = {
    key: 1,
    class: "vx-kaiti identity-placeholder"
  },
  entriesProps = {
    class: "entries"
  },
  homeRightProps = {
    key: 0,
    class: "home-right vx-paper-card"
  },
  vxExamHeadProps = {
    class: "vx-exam-head panel-head"
  },
  panelListProps = {
    class: "panel-list"
  },
  clickkeydownProps = ["onClick", "onKeydown"],
  pqNumProps = {
    class: "pq-num"
  },
  pqBodyProps = {
    class: "pq-body"
  },
  pqTextProps = {
    class: "pq-text vx-kaiti"
  },
  pqMetaProps = {
    class: "pq-meta"
  },
  pqFromProps = {
    class: "pq-from"
  },
  pqCountProps = {
    class: "pq-count"
  },
  vxEmptyProps = {
    key: 0,
    class: "vx-empty"
  },
  VoicesHomePageConst0 = "vx-participant-count",
  St = defineComponent({
    __name: "VoicesHomePage",
    setup(input) {
      const useRouter1 = useRouter(),
        useUserStore1 = useUserStore(),
        {
          identity: syncVoiceUserIdResult,
          setIdentity: syncVoiceUserIdResult_2,
          syncFromServer: syncVoiceUserIdResult_3
        } = syncVoiceUserId(),
        showToastResult = showToast(),
        myIdentity_2 = ref(null),
        isNumValue = ref(!1),
        isNumValue_2 = ref(!1),
        refVal4 = ref(null),
        refVal5 = ref(null),
        refVal6 = ref(sessionStorage.getItem(VoicesHomePageConst0) ?? "--");
      async function syncStorage() {
        try {
          const voicesStatus = await getVoicesStatus();
          voicesStatus.data.code === 200 && (myIdentity_2.value = voicesStatus.data.data, refVal6.value = String(voicesStatus.data.data.participantCount), sessionStorage.setItem(VoicesHomePageConst0, refVal6.value), useUserStore1.isLoggedIn && syncVoiceUserIdResult_3(voicesStatus.data.data.myIdentity));
        } catch {} finally {
          if (isNumValue.value = !0, refVal5.value) {
            const refVal5Value = refVal5.value;
            refVal5.value = null, navigateTo(refVal5Value);
          }
        }
      }
      function navigateTo(input_2) {
        if (!useUserStore1.isLoggedIn) {
          useUserStore1.openLoginModal();
          return;
        }
        if (syncVoiceUserIdResult.value) {
          useRouter1.push(input_2);
          return;
        }
        if (!isNumValue.value) {
          refVal5.value = input_2;
          return;
        }
        refVal4.value = input_2, isNumValue_2.value = !0;
      }
      function onBound_2(input_3) {
        syncVoiceUserIdResult_2(input_3), myIdentity_2.value && (myIdentity_2.value.myIdentity = input_3, myIdentity_2.value.myIdentityLabel = helper_zb59(input_3)), isNumValue_2.value = !1, refVal4.value && (useRouter1.push(refVal4.value), refVal4.value = null);
      }
      const records_2 = ref([]),
        isNumValue_3 = ref(!1);
      let invertedFlag = !1;
      async function loadData() {
        if (!invertedFlag) {
          invertedFlag = !0;
          try {
            const voicesQuestionsResponse = await getVoicesQuestions({
              scope: "all",
              sort: "latest",
              page: 1,
              size: 12
            });
            voicesQuestionsResponse.data.code === 200 && (records_2.value = voicesQuestionsResponse.data.data.records);
          } catch {} finally {
            isNumValue_3.value = !0;
          }
        }
      }
      return watch(showToastResult, watchSource => watchSource && loadData(), {
        immediate: !0
      }), usePageScrollLock(), onMounted(syncStorage), /* 渲染函数：构建组件模板 DOM 结构 */(renderContext, renderCache) => {
        const routerLinkComponent = resolveComponent("router-link");
        return openBlock(), createElementBlock("div", vxPageProps, [unref(showToastResult) ? (openBlock(), createBlock(VxBackButton, {
          key: 1,
          to: "/",
          home: "",
          class: "vx-desk-back"
        })) : (openBlock(), createElementBlock("header", vxTopbarProps, [createVNode(VxBackButton, {
          to: "/",
          home: ""
        }), renderCache[8] || (renderCache[8] = createElementVNode("span", {
          class: "vx-topbar-title"
        }, "跨代留声", -1))])), createElementVNode("main", vxContainerProps, [createElementVNode("div", homeGridProps, [createElementVNode("div", homeLeftProps, [createElementVNode("section", heroProps, [renderCache[11] || (renderCache[11] = createElementVNode("h1", {
          class: "hero-title"
        }, "跨代留声", -1)), renderCache[12] || (renderCache[12] = createElementVNode("p", {
          class: "hero-sub vx-kaiti"
        }, [createTextVNode(" 初中生的大问题、高中生的中问题、大学生的小问题、社会人的老问题——"), createElementVNode("br"), createTextVNode(" 把你的问题投给另一代人，匿名出卷，匿名作答。 ")], -1)), createElementVNode("div", heroStatsProps, [renderCache[9] || (renderCache[9] = createTextVNode(" 已有 ", -1)), createElementVNode("b", null, toDisplayString(refVal6.value), 1), renderCache[10] || (renderCache[10] = createTextVNode(" 人参与活动 ", -1))])]), createElementVNode("div", identityLineProps, [unref(useUserStore1).isLoggedIn && unref(syncVoiceUserIdResult) ? (openBlock(), createElementBlock(Fragment, {
          key: 0
        }, [renderCache[14] || (renderCache[14] = createElementVNode("span", {
          class: "vx-kaiti"
        }, "考生身份：", -1)), createElementVNode("b", {
          class: normalizeClass(["vx-kaiti", `vx-id-${unref(syncVoiceUserIdResult)}`])
        }, [createVNode(IdentityIcon, {
          identity: unref(syncVoiceUserIdResult),
          size: 20
        }, null, 8, ["identity"]), createTextVNode(toDisplayString(unref(helper_zb59)(unref(syncVoiceUserIdResult))), 1)], 2), createElementVNode("button", {
          class: "archive-btn",
          type: "button",
          onClick: renderCache[0] || (renderCache[0] = input_5 => unref(useRouter1).push("/voices/mine"))
        }, [...(renderCache[13] || (renderCache[13] = [createElementVNode("svg", {
          width: "16",
          height: "16",
          viewBox: "0 0 24 24",
          fill: "none",
          stroke: "currentColor",
          "stroke-width": "1.7",
          "stroke-linecap": "round",
          "stroke-linejoin": "round",
          "aria-hidden": "true"
        }, [createElementVNode("path", {
          d: "M4 8 a2 2 0 0 1 2 -2 h4 l2 2 h6 a2 2 0 0 1 2 2 v8 a2 2 0 0 1 -2 2 H6 a2 2 0 0 1 -2 -2 Z"
        })], -1), createElementVNode("span", null, "档案袋", -1)]))])], 64)) : unref(useUserStore1).isLoggedIn && !isNumValue.value ? (openBlock(), createElementBlock("span", vxKaitiProps, "考生身份核对中…")) : unref(useUserStore1).isLoggedIn ? (openBlock(), createElementBlock(Fragment, {
          key: 2
        }, [renderCache[15] || (renderCache[15] = createElementVNode("span", {
          class: "vx-kaiti"
        }, "尚未登记考生身份", -1)), createElementVNode("button", {
          class: "vx-btn vx-btn--red vx-btn--sm",
          type: "button",
          onClick: renderCache[1] || (renderCache[1] = input_6 => isNumValue_2.value = !0)
        }, " 填写登记表 ")], 64)) : (openBlock(), createElementBlock(Fragment, {
          key: 3
        }, [renderCache[16] || (renderCache[16] = createElementVNode("span", {
          class: "vx-kaiti"
        }, "登录后即可出卷、答卷", -1)), createElementVNode("button", {
          class: "vx-btn vx-btn--sm",
          type: "button",
          onClick: renderCache[2] || (renderCache[2] = input_7 => unref(useUserStore1).openLoginModal())
        }, " 登录 ")], 64))]), createElementVNode("section", entriesProps, [createElementVNode("div", {
          class: "vx-paper-card entry-card",
          role: "button",
          tabindex: "0",
          onClick: renderCache[3] || (renderCache[3] = input_8 => navigateTo("/voices/ask")),
          onKeydown: renderCache[4] || (renderCache[4] = withKeys(input_9 => navigateTo("/voices/ask"), ["enter"]))
        }, [createVNode(VxSealLine), renderCache[17] || (renderCache[17] = createElementVNode("div", {
          class: "vx-exam-head"
        }, [createElementVNode("h3", null, "我要出卷"), createElementVNode("span", {
          class: "vx-stamp"
        }, "提问")], -1)), renderCache[18] || (renderCache[18] = createElementVNode("p", {
          class: "entry-desc vx-kaiti"
        }, "写下你想问另一代人的问题，选好投放对象，等他们来答。", -1)), renderCache[19] || (renderCache[19] = createElementVNode("div", {
          class: "entry-foot"
        }, "去出题 →", -1))], 32), createElementVNode("div", {
          class: "vx-paper-card entry-card",
          role: "button",
          tabindex: "0",
          onClick: renderCache[5] || (renderCache[5] = input_10 => unref(useRouter1).push("/voices/answer")),
          onKeydown: renderCache[6] || (renderCache[6] = withKeys(input_11 => unref(useRouter1).push("/voices/answer"), ["enter"]))
        }, [createVNode(VxSealLine), renderCache[20] || (renderCache[20] = createElementVNode("div", {
          class: "vx-exam-head"
        }, [createElementVNode("h3", null, "我要答卷"), createElementVNode("span", {
          class: "vx-stamp"
        }, "回答")], -1)), renderCache[21] || (renderCache[21] = createElementVNode("p", {
          class: "entry-desc vx-kaiti"
        }, "看看另一代人给你出了什么题，选题作答。", -1)), renderCache[22] || (renderCache[22] = createElementVNode("div", {
          class: "entry-foot"
        }, "进入答题大厅 →", -1))], 32)])]), unref(showToastResult) ? (openBlock(), createElementBlock("aside", homeRightProps, [createVNode(VxSealLine), createElementVNode("div", vxExamHeadProps, [renderCache[24] || (renderCache[24] = createElementVNode("h3", null, "考题速览", -1)), createVNode(routerLinkComponent, {
          class: "panel-link",
          to: "/voices/answer"
        }, {
          default: withCtx(() => [...(renderCache[23] || (renderCache[23] = [createTextVNode("进入答题大厅 →", -1)]))]),
          _: 1
        })]), createElementVNode("div", panelListProps, [(openBlock(!0), createElementBlock(Fragment, null, renderList(records_2.value, (content_2, renderCache_2) => (openBlock(), createElementBlock("div", {
          key: content_2.id,
          class: "pq",
          role: "button",
          tabindex: "0",
          onClick: item => unref(useRouter1).push(`/voices/question/${content_2.id}`),
          onKeydown: withKeys(item_2 => unref(useRouter1).push(`/voices/question/${content_2.id}`), ["enter"])
        }, [createElementVNode("span", pqNumProps, toDisplayString(renderCache_2 + 1) + ".", 1), createElementVNode("div", pqBodyProps, [createElementVNode("div", pqTextProps, toDisplayString(content_2.content), 1), createElementVNode("div", pqMetaProps, [createElementVNode("span", pqFromProps, [createVNode(IdentityIcon, {
          identity: content_2.askerIdentity,
          size: 14
        }, null, 8, ["identity"]), createTextVNode(toDisplayString(unref(helper_zb55)(content_2.askerIdentity)), 1)]), createElementVNode("span", pqCountProps, [renderCache[25] || (renderCache[25] = createTextVNode("已有 ", -1)), createElementVNode("b", null, toDisplayString(content_2.answerCount), 1), renderCache[26] || (renderCache[26] = createTextVNode(" 人作答", -1))])])])], 40, clickkeydownProps))), 128)), isNumValue_3.value && !records_2.value.length ? (openBlock(), createElementBlock("div", vxEmptyProps, " 还没有人出题，去出第一道吧 ")) : createCommentVNode("", !0)])])) : createCommentVNode("", !0)]), createVNode(scopedStyle_zb2, {
          class: "home-footer"
        })]), createVNode(Transition, {
          name: "vx-modal"
        }, {
          default: withCtx(() => [isNumValue_2.value ? (openBlock(), createBlock(IdentityBindModalScoped, {
            key: 0,
            onBound: onBound_2,
            onClose: renderCache[7] || (renderCache[7] = input_14 => {
              isNumValue_2.value = !1, refVal4.value = null;
            })
          })) : createCommentVNode("", !0)]),
          _: 1
        }), createVNode(VxNoticeHostScoped)]);
      };
    }
  }),
  qt = applyScopeId(St, [["__scopeId", "data-v-7d84659b"]]);

export { qt }
export default qt
</script>
