<script>
/**
 * RingtonePage —— 逆向还原组件
 * 来源 chunk: RingtonePage-DMJmC_vj.js
 * 路由: /ringtone   name=ringtone   层级=1   需登录=否
 * 职责: 宿舍铃声
 * 说明: 保留原编译后的 render 函数（真实 Vue3 运行时 API 调用）。
 *       转写为 template 风险极高且无法保证与原始 DOM/动画 100% 一致，
 *       故按还原规范保留 render 并标注；setup 业务逻辑为原产物逐句还原。
 */
/*!
 * 页面模块：宿舍铃声（RingtonePage）
 * 路由：/ringtone   name=ringtone   层级=1   需登录=否
 * 功能：公开的「宿舍铃声」页面，承载该业务模块的视图与交互逻辑。
 * 来源：assets/RingtonePage-DMJmC_vj.js    站点：https://xmyzstudent.com/    日期：2026-07-21
 */
/* 导入：应用入口模块 —— Vue 运行时渲染辅助 / 全局状态(useUserStore) / 路由(useRouter) / Toast(useToast) 等 */
import { defineComponent, useUserStore, ref, computed, onMounted, watch, createElementBlock, createVNode, createElementVNode, unref, createStaticVNode, Fragment, renderList, useToast, normalizeClass, createCommentVNode, toDisplayString, resolveComponentLoose, useRouter, openBlock, applyScopeId } from "@/shared/runtime";
/* 导入：本地模块 campaign（站点内功能模块） */
import { getCampaigns } from "@/api/campaign";
/* 导入：通用组件 —— 页面公共头部组件 */
import { PageHeader } from "@/components/PageHeader.vue";
/* 导入：通用组件 —— 页面公共底部组件 */
import { PageFooter } from "@/components/PageFooter.vue";
/* 模板属性配置：page-container */
/* 模板属性配置：page-content */
/* 模板属性配置：content-container */
/* 模板属性配置：loading-container */
/* 模板属性配置：empty-container */
/* 模板属性配置：campaigns-section */
/* 模板属性配置：campaigns-list */
/* 模板属性配置：campaign-steps */
/* 模板属性配置：steps-track */
/* 模板属性配置：step-dot */
/* 模板属性配置：step-label */
const RingtonePageConfig = {
    class: "page-container"
  },
  RingtonePageConfig_2 = {
    class: "page-content"
  },
  RingtonePageConfig_3 = {
    class: "content-container"
  },
  RingtonePageConfig_4 = {
    key: 0,
    class: "login-prompt"
  },
  RingtonePageConfig_5 = {
    key: 1,
    class: "loading-container"
  },
  RingtonePageConfig_6 = {
    key: 2,
    class: "empty-container"
  },
  RingtonePageConfig_7 = {
    key: 3,
    class: "campaigns-section"
  },
  RingtonePageConfig_8 = {
    class: "campaigns-list"
  },
  RingtonePageList = ["onClick"],
  RingtonePageConfig_9 = {
    class: "campaign-steps"
  },
  RingtonePageConfig_10 = {
    class: "steps-track"
  },
  RingtonePageConfig_11 = {
    class: "step-dot"
  },
  RingtonePageConfig_12 = {
    key: 0,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    "stroke-width": "3"
  },
  RingtonePageConfig_13 = {
    class: "step-label"
  },
  stepsLineProps = {
    class: "steps-line"
  },
  campaignInfoProps = {
    class: "campaign-info"
  },
  campaignTitleProps = {
    class: "campaign-title"
  },
  campaignDescProps = {
    key: 0,
    class: "campaign-desc"
  },
  campaignMetaProps = {
    class: "campaign-meta"
  },
  metaItemProps = {
    class: "meta-item"
  },
  ie = defineComponent({
    __name: "RingtonePage",
    setup(event) {
      const useRouter1 = useRouter(),
        useUserStore1 = useUserStore(),
        useToast1 = useToast(),
        isNumValue = ref(!0),
        refVal2 = ref([]),
        computedState = computed(() => refVal2.value.filter(item => item.status === "active"));
      async function loadData() {
        if (!useUserStore1.isLoggedIn) {
          refVal2.value = [], isNumValue.value = !1;
          return;
        }
        isNumValue.value = !0;
        try {
          const campaignsResponse = await getCampaigns();
          campaignsResponse.data.code === 200 ? refVal2.value = campaignsResponse.data.data : useToast1.error(campaignsResponse.data.message || "获取活动列表失败");
        } catch {
          useToast1.error("获取活动列表失败");
        } finally {
          isNumValue.value = !1;
        }
      }
      function checkCondition(currentStage_2) {
        if (!currentStage_2.currentStage) return !1;
        const stageType = currentStage_2.currentStage.stageType;
        return stageType === "submission" || stageType === "voting";
      }
      const list = [{
        key: "pending",
        label: "未开始"
      }, {
        key: "submission",
        label: "投稿"
      }, {
        key: "review",
        label: "审核"
      }, {
        key: "voting",
        label: "投票"
      }, {
        key: "ended",
        label: "结束"
      }];
      function helperFn2(currentStage_3) {
        if (!currentStage_3.currentStage) return 0;
        switch (currentStage_3.currentStage.stageType) {
          case "submission":
            return 1;
          case "review":
            return 2;
          case "voting":
            return 3;
          case "result":
            return 4;
          default:
            return 0;
        }
      }
      function navigateTo(currentStage_4) {
        if (!currentStage_4.currentStage) return;
        const stageType_2 = currentStage_4.currentStage.stageType;
        stageType_2 === "submission" ? useRouter1.push(`/ringtone/${currentStage_4.id}/submit`) : stageType_2 === "voting" && useRouter1.push(`/ringtone/${currentStage_4.id}/vote`);
      }
      return onMounted(() => {
        loadData();
      }), watch(() => useUserStore1.isLoggedIn, watchSource => {
        if (watchSource) {
          loadData();
          return;
        }
        refVal2.value = [], isNumValue.value = !1;
      }), /* 渲染函数：构建组件模板 DOM 结构 */(event_2, renderCache) => (openBlock(), createElementBlock("div", RingtonePageConfig, [createVNode(PageHeader, {
        "back-to": "/"
      }), createElementVNode("main", RingtonePageConfig_2, [createElementVNode("div", RingtonePageConfig_3, [renderCache[6] || (renderCache[6] = createElementVNode("h1", {
        class: "page-title desktop-only"
      }, "宿舍铃声", -1)), unref(useUserStore1).isLoggedIn ? isNumValue.value ? (openBlock(), createElementBlock("div", RingtonePageConfig_5, [...(renderCache[2] || (renderCache[2] = [createElementVNode("div", {
        class: "loading-spinner"
      }, null, -1), createElementVNode("p", null, "加载中...", -1)]))])) : computedState.value.length === 0 ? (openBlock(), createElementBlock("div", RingtonePageConfig_6, [...(renderCache[3] || (renderCache[3] = [createStaticVNode('<div class="empty-icon" data-v-a2630cc1><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" data-v-a2630cc1><path d="M9 18V5l12-2v13" data-v-a2630cc1></path><circle cx="6" cy="18" r="3" data-v-a2630cc1></circle><circle cx="18" cy="16" r="3" data-v-a2630cc1></circle></svg></div><h2 data-v-a2630cc1>暂无活动</h2><p data-v-a2630cc1>目前没有进行中的铃声征集活动</p>', 3)]))])) : (openBlock(), createElementBlock("div", RingtonePageConfig_7, [createElementVNode("div", RingtonePageConfig_8, [(openBlock(!0), createElementBlock(Fragment, null, renderList(computedState.value, entry => (openBlock(), createElementBlock("div", {
        key: entry.id,
        class: normalizeClass(["campaign-card", {
          clickable: checkCondition(entry)
        }]),
        onClick: input_6 => checkCondition(entry) && navigateTo(entry)
      }, [createElementVNode("div", RingtonePageConfig_9, [createElementVNode("div", RingtonePageConfig_10, [(openBlock(), createElementBlock(Fragment, null, renderList(list, (listItem, renderCache_2) => createElementVNode("div", {
        key: listItem.key,
        class: normalizeClass(["step-item", {
          active: renderCache_2 === helperFn2(entry),
          completed: renderCache_2 < helperFn2(entry)
        }])
      }, [createElementVNode("div", RingtonePageConfig_11, [renderCache_2 < helperFn2(entry) ? (openBlock(), createElementBlock("svg", RingtonePageConfig_12, [...(renderCache[4] || (renderCache[4] = [createElementVNode("polyline", {
        points: "20 6 9 17 4 12"
      }, null, -1)]))])) : createCommentVNode("", !0)]), createElementVNode("span", RingtonePageConfig_13, toDisplayString(listItem.label), 1)], 2)), 64))]), createElementVNode("div", stepsLineProps, [createElementVNode("div", {
        class: "steps-line-fill",
        style: resolveComponentLoose({
          width: `${helperFn2(entry) / (list.length - 1) * 100}%`
        })
      }, null, 4)])]), createElementVNode("div", campaignInfoProps, [createElementVNode("h3", campaignTitleProps, toDisplayString(entry.title), 1), entry.description ? (openBlock(), createElementBlock("p", campaignDescProps, toDisplayString(entry.description), 1)) : createCommentVNode("", !0), createElementVNode("div", campaignMetaProps, [createElementVNode("span", metaItemProps, toDisplayString(entry.campus?.name || "未知校区"), 1)])]), renderCache[5] || (renderCache[5] = createElementVNode("div", {
        class: "campaign-arrow"
      }, [createElementVNode("svg", {
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        "stroke-width": "2"
      }, [createElementVNode("polyline", {
        points: "9 18 15 12 9 6"
      })])], -1))], 10, RingtonePageList))), 128))])])) : (openBlock(), createElementBlock("div", RingtonePageConfig_4, [renderCache[1] || (renderCache[1] = createStaticVNode('<div class="prompt-icon" data-v-a2630cc1><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" data-v-a2630cc1><path d="M9 18V5l12-2v13" data-v-a2630cc1></path><circle cx="6" cy="18" r="3" data-v-a2630cc1></circle><circle cx="18" cy="16" r="3" data-v-a2630cc1></circle></svg></div><h2 data-v-a2630cc1>登录后查看活动</h2><p data-v-a2630cc1>登录账号即可参与铃声征集活动</p>', 3)), createElementVNode("button", {
        class: "login-btn",
        onClick: renderCache[0] || (renderCache[0] = input_7 => unref(useUserStore1).openLoginModal("请先登录以查看活动"))
      }, " 立即登录 ")]))])]), createVNode(PageFooter)]));
    }
  }),
  ve = applyScopeId(ie, [["__scopeId", "data-v-a2630cc1"]]);

export { ve }
export default ve
</script>
