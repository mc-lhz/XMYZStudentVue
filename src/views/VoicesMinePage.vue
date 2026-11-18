<script>
/**
 * VoicesMinePage —— 逆向还原组件
 * 来源 chunk: VoicesMinePage-_C7Ryi_D.js
 * 路由: /voices/mine   name=voices-mine   层级=2   需登录=是
 * 职责: 我的档案袋
 * 说明: 保留原编译后的 render 函数（真实 Vue3 运行时 API 调用）。
 *       转写为 template 风险极高且无法保证与原始 DOM/动画 100% 一致，
 *       故按还原规范保留 render 并标注；setup 业务逻辑为原产物逐句还原。
 */
/*!
 * 页面模块：我的档案袋（VoicesMinePage）
 * 路由：/voices/mine   name=voices-mine   层级=2   需登录=是
 * 功能：登录后的「我的档案袋」页面，承载该业务模块的视图与交互逻辑。
 * 来源：assets/VoicesMinePage-_C7Ryi_D.js    站点：https://xmyzstudent.com/    日期：2026-07-21
 */
/* 导入：应用入口模块 —— Vue 运行时渲染辅助 / 全局状态(useUserStore) / 路由(useRouter) / Toast(useToast) 等 */
import { defineComponent, useUserStore, ref, onMounted, useRouter, createElementBlock, createBlock, createElementVNode, createVNode, unref, normalizeClass, createCommentVNode, Fragment, renderList, toDisplayString, createTextVNode, openBlock, applyScopeId } from "@/shared/runtime";
/* 导入：本地模块 voices-theme（站点内功能模块） */
import { showToast, VxBackButton, VxNoticeHostScoped, useVxToast } from "@/composables/voicesTheme";
/* 导入：本地模块 voices（站点内功能模块） */
import { getVoicesMineQuestions, getVoicesMineAnswers, getVoicesMineFavorites, helper_zb59 } from "@/api/voices";
/* 导入：本地模块 VxFooter（站点内功能模块） */
import { scopedStyle_zb2 } from "@/components/VxFooter.vue";
/* 导入：本地模块 VxLoading（站点内功能模块） */
import { scopedStyle_zb3 } from "@/components/VxLoading.vue";
/* 导入：本地模块 VxTabs.vue_vue_type_script_setup_true_lang（站点内功能模块） */
import { helper_zb4 } from "@/components/VxTabs.vue";
/* 模板属性配置：vx-topbar vx-topbar--center */
/* 模板属性配置：vx-container mine-container */
/* 模板属性配置：vx-empty */
/* 模板属性配置：mine-item-content vx-kaiti */
/* 模板属性配置：vx-card-meta */
/* 模板属性配置：mine-takedown */
/* 模板属性配置：vx-empty */
const VoicesMinePageConfig = {
    class: "vx-page"
  },
  VoicesMinePageConfig_2 = {
    key: 0,
    class: "vx-topbar vx-topbar--center"
  },
  VoicesMinePageConfig_3 = {
    class: "vx-container mine-container"
  },
  VoicesMinePageConfig_4 = {
    key: 0
  },
  VoicesMinePageConfig_5 = {
    key: 0,
    class: "vx-empty"
  },
  VoicesMinePageList = ["onClick"],
  VoicesMinePageConfig_6 = {
    class: "mine-item-content vx-kaiti"
  },
  VoicesMinePageConfig_7 = {
    class: "vx-card-meta"
  },
  VoicesMinePageConfig_8 = {
    key: 0,
    class: "mine-takedown"
  },
  VoicesMinePageConfig_9 = {
    key: 1
  },
  VoicesMinePageConfig_10 = {
    key: 0,
    class: "vx-empty"
  },
  clickProps = ["onClick"],
  mineItemQProps = {
    class: "mine-item-q"
  },
  mineItemContentProps = {
    class: "mine-item-content vx-kaiti"
  },
  vxCardMetaProps = {
    class: "vx-card-meta"
  },
  vxEmptyProps = {
    key: 0,
    class: "vx-empty"
  },
  clickProps_2 = ["onClick"],
  mineItemQProps_2 = {
    class: "mine-item-q"
  },
  mineItemContentProps_2 = {
    class: "mine-item-content vx-kaiti"
  },
  vxCardMetaProps_2 = {
    class: "vx-card-meta"
  },
  mineTakedownProps = {
    key: 0,
    class: "mine-takedown"
  },
  de = defineComponent({
    __name: "VoicesMinePage",
    setup(item) {
      const useRouter1 = useRouter(),
        useUserStore1 = useUserStore(),
        vxToast = useVxToast(),
        showToastResult = showToast(),
        modelValueFilter = ref("questions"),
        records_2 = ref([]),
        records_3 = ref([]),
        records_4 = ref([]),
        isNumValue = ref(!1);
      async function loadData() {
        try {
          const [localValue_2, localValue_3, localValue_4] = await Promise.all([getVoicesMineQuestions(1, 50), getVoicesMineAnswers(1, 50), getVoicesMineFavorites(1, 50)]);
          localValue_2.data.code === 200 && (records_2.value = localValue_2.data.data.records), localValue_3.data.code === 200 && (records_3.value = localValue_3.data.data.records), localValue_4.data.code === 200 && (records_4.value = localValue_4.data.data.records), isNumValue.value = !0;
        } catch {
          vxToast.error("档案袋加载失败");
        }
      }
      return onMounted(() => {
        if (!useUserStore1.isLoggedIn) {
          useUserStore1.openLoginModal(), useRouter1.replace("/voices");
          return;
        }
        loadData();
      }), /* 渲染函数：构建组件模板 DOM 结构 */(item_2, renderCache) => (openBlock(), createElementBlock("div", VoicesMinePageConfig, [unref(showToastResult) ? (openBlock(), createBlock(VxBackButton, {
        key: 1,
        to: "/voices",
        class: "vx-desk-back"
      })) : (openBlock(), createElementBlock("header", VoicesMinePageConfig_2, [createVNode(VxBackButton, {
        to: "/voices"
      }), renderCache[1] || (renderCache[1] = createElementVNode("span", {
        class: "vx-topbar-title"
      }, "我的档案袋", -1))])), createElementVNode("main", VoicesMinePageConfig_3, [createElementVNode("div", {
        class: normalizeClass(["mine-head", {
          "vx-desk-head": unref(showToastResult)
        }])
      }, [unref(showToastResult) ? (openBlock(), createElementBlock("h2", VoicesMinePageConfig_4, "我的档案袋")) : createCommentVNode("", !0), createVNode(helper_zb4, {
        modelValue: modelValueFilter.value,
        "onUpdate:modelValue": renderCache[0] || (renderCache[0] = input_2 => modelValueFilter.value = input_2),
        options: [{
          value: "questions",
          label: `我出的卷（${records_2.value.length}）`
        }, {
          value: "answers",
          label: `我交的答卷（${records_3.value.length}）`
        }, {
          value: "favorites",
          label: `我的收藏（${records_4.value.length}）`
        }]
      }, null, 8, ["modelValue", "options"])], 2), isNumValue.value ? modelValueFilter.value === "questions" ? (openBlock(), createElementBlock(Fragment, {
        key: 1
      }, [records_2.value.length === 0 ? (openBlock(), createElementBlock("div", VoicesMinePageConfig_5, " 还没出过题，去出第一道吧 ")) : createCommentVNode("", !0), (openBlock(!0), createElementBlock(Fragment, null, renderList(records_2.value, status_2 => (openBlock(), createElementBlock("div", {
        key: status_2.id,
        class: "vx-paper-card vx-paper-card--plain vx-paper-card--clickable mine-item",
        onClick: item_3 => status_2.status === 0 && unref(useRouter1).push(`/voices/question/${status_2.id}`)
      }, [createElementVNode("div", VoicesMinePageConfig_6, toDisplayString(status_2.content), 1), createElementVNode("div", VoicesMinePageConfig_7, [createElementVNode("span", null, [renderCache[2] || (renderCache[2] = createTextVNode(" 投给：", -1)), (openBlock(!0), createElementBlock(Fragment, null, renderList(status_2.targetIdentities, listItem => (openBlock(), createElementBlock("span", {
        key: listItem,
        class: "vx-target-chip",
        style: {
          "margin-right": "4px"
        }
      }, toDisplayString(unref(helper_zb59)(listItem)) + "卷", 1))), 128))]), status_2.status !== 0 ? (openBlock(), createElementBlock("span", VoicesMinePageConfig_8, "已下架")) : (openBlock(), createElementBlock("span", VoicesMinePageConfig_9, [renderCache[3] || (renderCache[3] = createTextVNode("已收 ", -1)), createElementVNode("b", null, toDisplayString(status_2.answerCount), 1), renderCache[4] || (renderCache[4] = createTextVNode(" 份答卷", -1))]))])], 8, VoicesMinePageList))), 128))], 64)) : modelValueFilter.value === "favorites" ? (openBlock(), createElementBlock(Fragment, {
        key: 2
      }, [records_4.value.length === 0 ? (openBlock(), createElementBlock("div", VoicesMinePageConfig_10, " 还没收藏过题目，看到喜欢的题点「收藏」就会出现在这里 ")) : createCommentVNode("", !0), (openBlock(!0), createElementBlock(Fragment, null, renderList(records_4.value, askerIdentityLabel_2 => (openBlock(), createElementBlock("div", {
        key: askerIdentityLabel_2.id,
        class: "vx-paper-card vx-paper-card--plain vx-paper-card--clickable mine-item",
        onClick: item_4 => unref(useRouter1).push(`/voices/question/${askerIdentityLabel_2.id}`)
      }, [createElementVNode("div", mineItemQProps, toDisplayString(askerIdentityLabel_2.askerIdentityLabel) + " 出的题", 1), createElementVNode("div", mineItemContentProps, toDisplayString(askerIdentityLabel_2.content), 1), createElementVNode("div", vxCardMetaProps, [createElementVNode("span", null, [renderCache[5] || (renderCache[5] = createTextVNode(" 投给：", -1)), (openBlock(!0), createElementBlock(Fragment, null, renderList(askerIdentityLabel_2.targetIdentities, listItem_2 => (openBlock(), createElementBlock("span", {
        key: listItem_2,
        class: "vx-target-chip",
        style: {
          "margin-right": "4px"
        }
      }, toDisplayString(unref(helper_zb59)(listItem_2)) + "卷", 1))), 128))]), createElementVNode("span", null, [renderCache[6] || (renderCache[6] = createTextVNode("已收 ", -1)), createElementVNode("b", null, toDisplayString(askerIdentityLabel_2.answerCount), 1), renderCache[7] || (renderCache[7] = createTextVNode(" 份答卷", -1))])])], 8, clickProps))), 128))], 64)) : (openBlock(), createElementBlock(Fragment, {
        key: 3
      }, [records_3.value.length === 0 ? (openBlock(), createElementBlock("div", vxEmptyProps, " 还没交过答卷，去答题大厅看看 ")) : createCommentVNode("", !0), (openBlock(!0), createElementBlock(Fragment, null, renderList(records_3.value, questionId_2 => (openBlock(), createElementBlock("div", {
        key: questionId_2.id,
        class: "vx-paper-card vx-paper-card--plain vx-paper-card--clickable mine-item",
        onClick: input_5 => unref(useRouter1).push(`/voices/question/${questionId_2.questionId}`)
      }, [createElementVNode("div", mineItemQProps_2, "问：" + toDisplayString(questionId_2.questionContent), 1), createElementVNode("div", mineItemContentProps_2, "答：" + toDisplayString(questionId_2.content), 1), createElementVNode("div", vxCardMetaProps_2, [createElementVNode("span", null, toDisplayString(new Date(questionId_2.createdAt).toLocaleDateString("zh-CN")), 1), questionId_2.status !== 0 ? (openBlock(), createElementBlock("span", mineTakedownProps, "已下架")) : createCommentVNode("", !0)])], 8, clickProps_2))), 128))], 64)) : (openBlock(), createBlock(scopedStyle_zb3, {
        key: 0,
        text: "翻档案中…"
      })), createVNode(scopedStyle_zb2)]), createVNode(VxNoticeHostScoped)]));
    }
  }),
  ye = applyScopeId(de, [["__scopeId", "data-v-7bb94021"]]);

export { ye }
export default ye
</script>
