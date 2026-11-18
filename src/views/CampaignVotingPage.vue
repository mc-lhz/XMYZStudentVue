<script>
/**
 * CampaignVotingPage —— 逆向还原组件
 * 来源 chunk: CampaignVotingPage-BZC-K1eF.js
 * 路由: /ringtone/:id/vote   name=ringtone-vote   层级=2   需登录=是
 * 职责: 铃声投票
 * 说明: 保留原编译后的 render 函数（真实 Vue3 运行时 API 调用）。
 *       转写为 template 风险极高且无法保证与原始 DOM/动画 100% 一致，
 *       故按还原规范保留 render 并标注；setup 业务逻辑为原产物逐句还原。
 */
/*!
 * 页面模块：铃声投票（CampaignVotingPage-BZC-K1eF）
 * 路由：/ringtone/:id/vote   name=ringtone-vote   层级=2   需登录=是
 * 功能：登录后的「铃声投票」页面，承载该业务模块的视图与交互逻辑。
 * 来源：assets/CampaignVotingPage-BZC-K1eF.js    站点：https://xmyzstudent.com/    日期：2026-07-21
 */
/* 导入：应用入口模块 —— Vue 运行时渲染辅助 / 全局状态(useUserStore) / 路由(useRouter) / Toast(useToast) 等 */
import { defineComponent, useUserStore, computed, useRoute, ref, cloneVNodeLoose, watch, onMounted, createElementBlock, createVNode, createElementVNode, createCommentVNode, Fragment, toDisplayString, renderList, createTextVNode, normalizeClass, createStaticVNode, useRouter, useToast, withDirectives, vModelText, withCtx, modalShowDef, withModifiers, Transition, openBlock, applyScopeId } from "@/shared/runtime";
/* 导入：本地模块 campaign（站点内功能模块） */
import { voteVoting as voteVoting, getCampaignsById as getCampaignsById, getVotingCampaignsConfig as getVotingCampaignsConfig, getVotingCampaignsMyVotes as getVotingCampaignsMyVotes, getVotingCampaignsOptions as getVotingCampaignsOptions } from "@/api/campaign";
/* 导入：通用组件 —— 页面公共头部组件 */
import { PageHeader } from "@/components/PageHeader.vue";
/* 导入：通用组件 —— 页面公共底部组件 */
import { PageFooter } from "@/components/PageFooter.vue";
/* 导入：通用组件 —— 面包屑导航组件 */
import { PageBreadcrumb } from "@/components/PageBreadcrumb.vue";
const pageContainerProps = {
    class: "page-container"
  },
  pageContentProps = {
    class: "page-content"
  },
  contentContainerProps = {
    class: "content-container"
  },
  breadcrumbWrapperProps = {
    class: "breadcrumb-wrapper"
  },
  loadingContainerProps = {
    key: 0,
    class: "loading-container"
  },
  campaignCardProps = {
    class: "campaign-card"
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
  metaItemProps_2 = {
    class: "meta-item"
  },
  metaItemProps_3 = {
    class: "meta-item countdown"
  },
  stepSectionProps = {
    key: 0,
    class: "step-section"
  },
  buildingsGridProps = {
    class: "buildings-grid"
  },
  clickProps = ["onClick"],
  buildingNameProps = {
    class: "building-name"
  },
  stepSectionProps_2 = {
    key: 1,
    class: "step-section"
  },
  userInfoFormProps = {
    key: 1,
    class: "user-info-form"
  },
  formFieldsProps = {
    class: "form-fields"
  },
  forProps = ["for"],
  idupdatemodelValueplaceholderProps = ["id", "onUpdate:modelValue", "placeholder"],
  votingPeriodsProps = {
    class: "voting-periods"
  },
  clickProps_2 = ["onClick"],
  periodLeftProps = {
    class: "period-left"
  },
  periodNameProps = {
    class: "period-name"
  },
  periodCountProps = {
    class: "period-count"
  },
  periodRightProps = {
    class: "period-right"
  },
  periodContentProps = {
    class: "period-content"
  },
  periodSearchProps = {
    class: "period-search"
  },
  updatemodelValueProps = ["onUpdate:modelValue"],
  clickProps_3 = ["onClick"],
  periodEmptyProps = {
    key: 0,
    class: "period-empty"
  },
  staticProps0 = {
    key: 0
  },
  staticProps1 = {
    key: 1
  },
  optionsGridProps = {
    key: 1,
    class: "options-grid"
  },
  clickProps_4 = ["onClick"],
  cardCoverWrapperProps = {
    class: "card-cover-wrapper"
  },
  srcaltProps = ["src", "alt"],
  cardVotesProps = {
    key: 0,
    class: "card-votes"
  },
  cardInfoProps = {
    class: "card-info"
  },
  cardTitleProps = {
    class: "card-title"
  },
  cardArtistProps = {
    class: "card-artist"
  },
  clickProps_5 = ["onClick"],
  submitBarProps = {
    class: "submit-bar"
  },
  submitInfoProps = {
    class: "submit-info"
  },
  submitProgressProps = {
    class: "submit-progress"
  },
  disabledProps = ["disabled"],
  stepSectionProps_3 = {
    key: 2,
    class: "step-section"
  },
  resultHeaderProps = {
    class: "result-header"
  },
  resultTimeProps = {
    key: 0,
    class: "result-time"
  },
  resultBuildingProps = {
    key: 1,
    class: "result-building"
  },
  resultVotesProps = {
    class: "result-votes"
  },
  votesListProps = {
    class: "votes-list"
  },
  votePeriodProps = {
    class: "vote-period"
  },
  voteMusicProps = {
    class: "vote-music"
  },
  srcaltProps_2 = ["src", "alt"],
  voteCoverPlaceholderProps = {
    key: 1,
    class: "vote-cover-placeholder"
  },
  voteInfoProps = {
    class: "vote-info"
  },
  voteNameProps = {
    class: "vote-name"
  },
  voteArtistProps = {
    class: "vote-artist"
  },
  CampaignVotingPageConst0 = 12,
  Zt = 12,
  Dt = defineComponent({
    __name: "CampaignVotingPage",
    setup(item_12) {
      const route = useRoute(),
        useRouter1 = useRouter(),
        useUserStore1 = useUserStore(),
        useToast1 = useToast(),
        campaignId = computed(() => Number(route.params.id)),
        loading = ref(!0),
        campaign = ref(null),
        votingConfig = ref(null),
        timePeriods = ref([]),
        myVotes = ref(null),
        viewState = ref("building"),
        selectedItem = ref(null),
        selections = ref(new Map()),
        submitting = ref(!1),
        expandedState = cloneVNodeLoose({}),
        cloneVNodeLooseResult = cloneVNodeLoose({}),
        periodKeys = cloneVNodeLoose({}),
        userInfoForm = cloneVNodeLoose({
          dormitory: "",
          bed: "",
          student_id: ""
        }),
        stageConfig = computed(() => campaign.value?.currentStage ? campaign.value.currentStage.config : null),
        votingMode = computed(() => {
          const localValue_2 = stageConfig.value?.voting_mode;
          return localValue_2 || votingConfig.value?.votingMode || "unified";
        }),
        isByBuilding = computed(() => votingMode.value === "per_building" || votingMode.value === "by_building"),
        buildings = computed(() => votingConfig.value?.buildings || []),
        voteLimit = computed(() => {
          const localValue_3 = stageConfig.value;
          return localValue_3?.rules?.has_limit ? {
            hasLimit: !0,
            limitScope: localValue_3.rules.limit_scope || "period",
            minCount: localValue_3.rules.min_count || 1,
            maxCount: localValue_3.rules.max_count || 1
          } : {
            hasLimit: !1,
            limitScope: "period",
            minCount: 1,
            maxCount: 1
          };
        }),
        requireUserInfo = computed(() => stageConfig.value?.rules?.require_user_info || !1),
        userInfoFields = computed(() => stageConfig.value?.rules?.user_info_fields || []),
        fieldLabels = {
          dormitory: "宿舍号",
          bed: "床位号",
          student_id: "学号"
        },
        userInfoComplete = computed(() => requireUserInfo.value ? userInfoFields.value.every(item => userInfoForm[item]?.trim()) : !0),
        limitHint = computed(() => {
          const {
            hasLimit: localValue_4,
            limitScope: localValue_5,
            minCount: localValue_6,
            maxCount: localValue_7
          } = voteLimit.value;
          return localValue_4 ? localValue_5 === "period" ? localValue_6 === localValue_7 ? `每个时段选择 ${localValue_7} 首` : `每个时段选择 ${localValue_6}-${localValue_7} 首` : localValue_6 === localValue_7 ? `总共选择 ${localValue_7} 首` : `总共选择 ${localValue_6}-${localValue_7} 首` : "每个时段选择一首歌曲";
        });
      function calcValue(input_2) {
        if (!input_2) return "";
        const date = new Date(input_2),
          date2 = new Date(),
          diffValue = date.getTime() - date2.getTime();
        if (diffValue < 0) return "已结束";
        const roundedValue = Math.floor(diffValue / (1e3 * 60 * 60 * 24)),
          roundedValue_2 = Math.floor(diffValue % (1e3 * 60 * 60 * 24) / (1e3 * 60 * 60));
        return roundedValue > 0 ? `剩余 ${roundedValue}天${roundedValue_2}小时` : roundedValue_2 > 0 ? `剩余 ${roundedValue_2}小时` : `剩余 ${Math.floor(diffValue / 6e4)}分钟`;
      }
      async function loadData() {
        try {
          const campaignsByIdResponse = await getCampaignsById(campaignId.value);
          campaignsByIdResponse.data.code === 200 ? (campaign.value = campaignsByIdResponse.data.data, campaign.value.currentStage?.stageType !== "voting" && (useToast1.warning("当前不在投票阶段"), useRouter1.push("/ringtone"))) : (useToast1.error(campaignsByIdResponse.data.message || "获取活动详情失败"), useRouter1.push("/ringtone"));
        } catch {
          useToast1.error("获取活动详情失败"), useRouter1.push("/ringtone");
        }
      }
      async function loadData_2() {
        try {
          const votingCampaignsConfigResponse = await getVotingCampaignsConfig(campaignId.value);
          votingCampaignsConfigResponse.data.code === 200 ? votingConfig.value = votingCampaignsConfigResponse.data.data : useToast1.error(votingCampaignsConfigResponse.data.message || "获取投票配置失败");
        } catch {
          useToast1.error("获取投票配置失败");
        }
      }
      async function loadData_3() {
        try {
          const votingCampaignsMyVotesResponse = await getVotingCampaignsMyVotes(campaignId.value);
          votingCampaignsMyVotesResponse.data.code === 200 && (myVotes.value = votingCampaignsMyVotesResponse.data.data);
        } catch (value) {
          console.error("获取我的投票失败", value);
        }
      }
      async function loadData_4(item_13) {
        try {
          const votingCampaignsOptionsResponse = await getVotingCampaignsOptions(campaignId.value, item_13);
          votingCampaignsOptionsResponse.data.code === 200 ? (timePeriods.value = votingCampaignsOptionsResponse.data.data, timePeriods.value.forEach((item_2, itemIndex) => {
            expandedState[item_2.timePeriod.id] = itemIndex === 0, cloneVNodeLooseResult[item_2.timePeriod.id] = CampaignVotingPageConst0;
          })) : useToast1.error(votingCampaignsOptionsResponse.data.message || "获取投票选项失败");
        } catch {
          useToast1.error("获取投票选项失败");
        }
      }
      async function navigateTo() {
        if (!useUserStore1.isLoggedIn) {
          useUserStore1.openLoginModal("请先登录以参与投票"), useRouter1.push("/ringtone");
          return;
        }
        loading.value = !0;
        try {
          await loadData(), await loadData_2(), await loadData_3(), myVotes.value ? (viewState.value = "result", isByBuilding.value && myVotes.value.buildingChoice ? await loadData_4(myVotes.value.buildingChoice) : isByBuilding.value || (await loadData_4())) : isByBuilding.value || (await loadData_4(), viewState.value = "voting");
        } finally {
          loading.value = !1;
        }
      }
      async function helperFn6(input_4) {
        selectedItem.value = input_4, loading.value = !0;
        try {
          await loadData_4(input_4), viewState.value = "voting";
        } finally {
          loading.value = !1;
        }
      }
      function onClick_2() {
        viewState.value = "building", selectedItem.value = null, selections.value.clear(), timePeriods.value = [];
      }
      function helperFn8(input_5) {
        expandedState[input_5] = !expandedState[input_5];
      }
      function helperFn9(input_6) {
        cloneVNodeLooseResult[input_6] = (cloneVNodeLooseResult[input_6] || CampaignVotingPageConst0) + Zt;
      }
      function buildList(timePeriod_2) {
        const localValue_15 = periodKeys[timePeriod_2.timePeriod.id]?.trim().toLowerCase();
        return localValue_15 ? timePeriod_2.options.filter(item_3 => {
          const staticText = item_3.music.song?.toLowerCase() || "",
            staticText_2 = item_3.music.singer?.toLowerCase() || "",
            staticText_3 = item_3.music.album?.toLowerCase() || "";
          return staticText.includes(localValue_15) || staticText_2.includes(localValue_15) || staticText_3.includes(localValue_15);
        }) : timePeriod_2.options;
      }
      function checkCondition(timePeriod_3) {
        const buildListResult = buildList(timePeriod_3),
          fallbackValue_4 = cloneVNodeLooseResult[timePeriod_3.timePeriod.id] || CampaignVotingPageConst0;
        return buildListResult.slice(0, fallbackValue_4);
      }
      function checkCondition_2(timePeriod_4) {
        const buildListResult_2 = buildList(timePeriod_4),
          fallbackValue_5 = cloneVNodeLooseResult[timePeriod_4.timePeriod.id] || CampaignVotingPageConst0;
        return buildListResult_2.length > fallbackValue_5;
      }
      function checkCondition_3(timePeriod_5) {
        const buildListResult_3 = buildList(timePeriod_5),
          fallbackValue_6 = cloneVNodeLooseResult[timePeriod_5.timePeriod.id] || CampaignVotingPageConst0;
        return buildListResult_3.length - fallbackValue_6;
      }
      function helperFn14(input_11) {
        return buildList(input_11).length;
      }
      function checkCondition_4(input_12) {
        return selections.value.get(input_12)?.size || 0;
      }
      const computedState = computed(() => {
        let num = 0;
        return selections.value.forEach(item_4 => {
          num += item_4.size;
        }), num;
      });
      function checkCondition_5(input_13) {
        const {
          hasLimit: localValue_25,
          limitScope: localValue_26,
          maxCount: localValue_27
        } = voteLimit.value;
        return localValue_25 ? localValue_26 === "period" ? checkCondition_4(input_13) < localValue_27 : computedState.value < localValue_27 : checkCondition_4(input_13) < 1;
      }
      function checkCondition_6(input_14) {
        const {
          hasLimit: localValue_28,
          limitScope: localValue_29,
          minCount: localValue_30
        } = voteLimit.value;
        return localValue_28 ? localValue_29 === "period" ? checkCondition_4(input_14) >= localValue_30 : !0 : checkCondition_4(input_14) >= 1;
      }
      function helperFn18(input_15, extra) {
        let localValue_31 = selections.value.get(input_15);
        if (localValue_31 || (localValue_31 = new Set(), selections.value.set(input_15, localValue_31)), localValue_31.has(extra)) localValue_31.delete(extra), localValue_31.size === 0 && selections.value.delete(input_15);else if (checkCondition_5(input_15)) localValue_31.add(extra);else if (voteLimit.value.limitScope === "period" && voteLimit.value.maxCount === 1) localValue_31.clear(), localValue_31.add(extra);else {
          useToast1.warning(voteLimit.value.limitScope === "period" ? `该时段最多选择 ${voteLimit.value.maxCount} 首` : `总共最多选择 ${voteLimit.value.maxCount} 首`);
          return;
        }
        selections.value = new Map(selections.value);
      }
      function checkCondition_7(input_16, extra_2) {
        return selections.value.get(input_16)?.has(extra_2) || !1;
      }
      const computedState_2 = computed(() => {
          let num = 0;
          return timePeriods.value.forEach(item_5 => {
            checkCondition_6(item_5.timePeriod.id) && num++;
          }), num;
        }),
        computedState_3 = computed(() => timePeriods.value.length),
        computedState_4 = computed(() => {
          if (!userInfoComplete.value) return !1;
          const {
            limitScope: localValue_32,
            minCount: localValue_33
          } = voteLimit.value;
          return localValue_32 === "activity" ? computedState.value >= localValue_33 : computedState_2.value === computedState_3.value;
        });
      async function onClick_3() {
        if (!userInfoComplete.value) {
          useToast1.error("请填写完整的用户信息");
          return;
        }
        if (!computedState_4.value) {
          const {
            limitScope: localValue_34,
            minCount: localValue_35
          } = voteLimit.value;
          localValue_34 === "activity" ? useToast1.error(`请至少选择 ${localValue_35} 首歌曲`) : useToast1.error("请完成所有时段的投票");
          return;
        }
        submitting.value = !0;
        try {
          const list = [];
          selections.value.forEach((item_6, itemIndex_2) => {
            item_6.forEach(item_7 => {
              list.push({
                timePeriodId: itemIndex_2,
                votingOptionId: item_7
              });
            });
          });
          const configObject = requireUserInfo.value ? {
              ...userInfoForm
            } : void 0,
            votingResponse = await voteVoting({
              campaignId: campaignId.value,
              buildingChoice: isByBuilding.value && selectedItem.value || void 0,
              votes: list,
              userInfo: configObject
            });
          votingResponse.data.code === 200 ? (useToast1.success("投票成功"), await loadData_3(), viewState.value = "result") : useToast1.error(votingResponse.data.message || "投票失败");
        } catch (value_2) {
          const localValue_38 = value_2;
          useToast1.error(localValue_38.response?.data?.message || "投票失败");
        } finally {
          submitting.value = !1;
        }
      }
      function helperFn21(input_17) {
        return new Date(input_17).toLocaleDateString("zh-CN", {
          year: "numeric",
          month: "long",
          day: "numeric",
          hour: "2-digit",
          minute: "2-digit"
        });
      }
      function checkCondition_8(input_18) {
        return buildings.value.find(item_8 => item_8.code === input_18)?.name || input_18;
      }
      function checkCondition_9(item_14) {
        if (!myVotes.value) return null;
        const matchedItem = myVotes.value.votes.find(item_9 => item_9.timePeriod.id === item_14);
        if (!matchedItem) return null;
        const matchedItem_2 = timePeriods.value.find(item_10 => item_10.timePeriod.id === item_14);
        return matchedItem_2 && matchedItem_2.options.find(item_11 => item_11.music.id === matchedItem.music.id) || null;
      }
      return watch(() => useUserStore1.isLoggedIn, watchSource => {
        watchSource && navigateTo();
      }), onMounted(() => {
        navigateTo();
      }), /* 渲染函数：构建组件模板 DOM 结构 */(item_15, renderCache) => (openBlock(), createElementBlock("div", pageContainerProps, [createVNode(PageHeader, {
        "back-to": "/ringtone"
      }), createElementVNode("main", pageContentProps, [createElementVNode("div", contentContainerProps, [createElementVNode("div", breadcrumbWrapperProps, [createVNode(PageBreadcrumb)]), loading.value ? (openBlock(), createElementBlock("div", loadingContainerProps, [...(renderCache[0] || (renderCache[0] = [createElementVNode("div", {
        class: "loading-spinner"
      }, null, -1), createElementVNode("p", null, "加载中...", -1)]))])) : campaign.value ? (openBlock(), createElementBlock(Fragment, {
        key: 1
      }, [createElementVNode("div", campaignCardProps, [createElementVNode("div", campaignInfoProps, [createElementVNode("h1", campaignTitleProps, toDisplayString(campaign.value.title), 1), campaign.value.description ? (openBlock(), createElementBlock("p", campaignDescProps, toDisplayString(campaign.value.description), 1)) : createCommentVNode("", !0), createElementVNode("div", campaignMetaProps, [createElementVNode("span", metaItemProps, toDisplayString(campaign.value.campus?.name), 1), renderCache[2] || (renderCache[2] = createElementVNode("span", {
        class: "meta-divider"
      }, "·", -1)), createElementVNode("span", metaItemProps_2, toDisplayString(limitHint.value), 1), campaign.value.currentStage?.endTime ? (openBlock(), createElementBlock(Fragment, {
        key: 0
      }, [renderCache[1] || (renderCache[1] = createElementVNode("span", {
        class: "meta-divider"
      }, "·", -1)), createElementVNode("span", metaItemProps_3, toDisplayString(calcValue(campaign.value.currentStage.endTime)), 1)], 64)) : createCommentVNode("", !0)])])]), renderCache[15] || (renderCache[15] = createElementVNode("div", {
        class: "vote-reminder",
        role: "note",
        "aria-label": "投票账号绑定提醒"
      }, [createElementVNode("div", {
        class: "vote-reminder-icon",
        "aria-hidden": "true"
      }, "!"), createElementVNode("div", {
        class: "vote-reminder-content"
      }, [createElementVNode("p", {
        class: "vote-reminder-title"
      }, "投票前请先确认账号绑定状态"), createElementVNode("p", {
        class: "vote-reminder-text"
      }, "根据最新规定，为防止刷票，投票账号必须至少绑定校园网或QQ账号其中之一才可进行投票")])], -1)), viewState.value === "building" && isByBuilding.value ? (openBlock(), createElementBlock("section", stepSectionProps, [createElementVNode("div", buildingsGridProps, [(openBlock(!0), createElementBlock(Fragment, null, renderList(buildings.value, code_2 => (openBlock(), createElementBlock("button", {
        key: code_2.id,
        class: "building-item",
        onClick: input_21 => helperFn6(code_2.code)
      }, [renderCache[3] || (renderCache[3] = createElementVNode("div", {
        class: "building-icon"
      }, [createElementVNode("svg", {
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        "stroke-width": "1.5"
      }, [createElementVNode("path", {
        d: "M3 21h18M5 21V7l8-4v18M13 21V3l6 3v15M9 9v.01M9 12v.01M9 15v.01M9 18v.01M17 9v.01M17 12v.01M17 15v.01M17 18v.01"
      })])], -1)), createElementVNode("span", buildingNameProps, toDisplayString(code_2.name), 1), renderCache[4] || (renderCache[4] = createElementVNode("svg", {
        class: "building-arrow",
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        "stroke-width": "2"
      }, [createElementVNode("polyline", {
        points: "9 18 15 12 9 6"
      })], -1))], 8, clickProps))), 128))])])) : createCommentVNode("", !0), viewState.value === "voting" ? (openBlock(), createElementBlock("section", stepSectionProps_2, [isByBuilding.value ? (openBlock(), createElementBlock("button", {
        key: 0,
        class: "back-link",
        onClick: onClick_2
      }, [...(renderCache[5] || (renderCache[5] = [createElementVNode("svg", {
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        "stroke-width": "2"
      }, [createElementVNode("polyline", {
        points: "15 18 9 12 15 6"
      })], -1), createTextVNode(" 更换宿舍楼 ", -1)]))])) : createCommentVNode("", !0), requireUserInfo.value ? (openBlock(), createElementBlock("div", userInfoFormProps, [renderCache[6] || (renderCache[6] = createElementVNode("h3", {
        class: "form-title"
      }, "填写信息", -1)), createElementVNode("div", formFieldsProps, [(openBlock(!0), createElementBlock(Fragment, null, renderList(userInfoFields.value, listItem => (openBlock(), createElementBlock("div", {
        key: listItem,
        class: "form-field"
      }, [createElementVNode("label", {
        for: `user-${listItem}`,
        class: "field-label"
      }, toDisplayString(fieldLabels[listItem] || listItem), 9, forProps), withDirectives(createElementVNode("input", {
        id: `user-${listItem}`,
        "onUpdate:modelValue": input_22 => userInfoForm[listItem] = input_22,
        type: "text",
        class: "field-input",
        placeholder: `请输入${fieldLabels[listItem] || listItem}`
      }, null, 8, idupdatemodelValueplaceholderProps), [[vModelText, userInfoForm[listItem]]])]))), 128))])])) : createCommentVNode("", !0), createElementVNode("div", votingPeriodsProps, [(openBlock(!0), createElementBlock(Fragment, null, renderList(timePeriods.value, timePeriod_6 => (openBlock(), createElementBlock("div", {
        key: timePeriod_6.timePeriod.id,
        class: normalizeClass(["period-group", {
          collapsed: !expandedState[timePeriod_6.timePeriod.id]
        }])
      }, [createElementVNode("button", {
        class: "period-header",
        onClick: item_16 => helperFn8(timePeriod_6.timePeriod.id)
      }, [createElementVNode("div", periodLeftProps, [createElementVNode("span", periodNameProps, toDisplayString(timePeriod_6.timePeriod.name), 1), createElementVNode("span", periodCountProps, toDisplayString(timePeriod_6.options.length) + "首可选", 1)]), createElementVNode("div", periodRightProps, [createElementVNode("span", {
        class: normalizeClass(["period-status", {
          completed: checkCondition_6(timePeriod_6.timePeriod.id),
          partial: checkCondition_4(timePeriod_6.timePeriod.id) > 0 && !checkCondition_6(timePeriod_6.timePeriod.id)
        }])
      }, toDisplayString(checkCondition_4(timePeriod_6.timePeriod.id)) + "/" + toDisplayString(voteLimit.value.maxCount), 3), renderCache[7] || (renderCache[7] = createElementVNode("svg", {
        class: "period-arrow",
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        "stroke-width": "2"
      }, [createElementVNode("polyline", {
        points: "6 9 12 15 18 9"
      })], -1))])], 8, clickProps_2), createVNode(Transition, {
        name: "period-slide"
      }, {
        default: withCtx(() => [withDirectives(createElementVNode("div", periodContentProps, [createElementVNode("div", periodSearchProps, [renderCache[9] || (renderCache[9] = createElementVNode("svg", {
          class: "search-icon",
          viewBox: "0 0 24 24",
          fill: "none",
          stroke: "currentColor",
          "stroke-width": "2"
        }, [createElementVNode("circle", {
          cx: "11",
          cy: "11",
          r: "8"
        }), createElementVNode("line", {
          x1: "21",
          y1: "21",
          x2: "16.65",
          y2: "16.65"
        })], -1)), withDirectives(createElementVNode("input", {
          "onUpdate:modelValue": item_17 => periodKeys[timePeriod_6.timePeriod.id] = item_17,
          type: "text",
          class: "search-input",
          placeholder: "搜索歌曲、歌手..."
        }, null, 8, updatemodelValueProps), [[vModelText, periodKeys[timePeriod_6.timePeriod.id]]]), periodKeys[timePeriod_6.timePeriod.id] ? (openBlock(), createElementBlock("button", {
          key: 0,
          class: "search-clear",
          onClick: item_18 => periodKeys[timePeriod_6.timePeriod.id] = ""
        }, [...(renderCache[8] || (renderCache[8] = [createElementVNode("svg", {
          viewBox: "0 0 24 24",
          fill: "none",
          stroke: "currentColor",
          "stroke-width": "2"
        }, [createElementVNode("line", {
          x1: "18",
          y1: "6",
          x2: "6",
          y2: "18"
        }), createElementVNode("line", {
          x1: "6",
          y1: "6",
          x2: "18",
          y2: "18"
        })], -1)]))], 8, clickProps_3)) : createCommentVNode("", !0)]), helperFn14(timePeriod_6) === 0 ? (openBlock(), createElementBlock("div", periodEmptyProps, [periodKeys[timePeriod_6.timePeriod.id] ? (openBlock(), createElementBlock("span", staticProps0, "没有找到匹配的歌曲")) : (openBlock(), createElementBlock("span", staticProps1, "暂无投票选项"))])) : (openBlock(), createElementBlock("div", optionsGridProps, [(openBlock(!0), createElementBlock(Fragment, null, renderList(checkCondition(timePeriod_6), candidate => (openBlock(), createElementBlock("div", {
          key: candidate.id,
          class: normalizeClass(["music-card", {
            selected: checkCondition_7(timePeriod_6.timePeriod.id, candidate.id)
          }]),
          onClick: item_19 => helperFn18(timePeriod_6.timePeriod.id, candidate.id)
        }, [createElementVNode("div", cardCoverWrapperProps, [createElementVNode("img", {
          src: candidate.music.cover,
          alt: candidate.music.song,
          class: "card-cover",
          loading: "lazy"
        }, null, 8, srcaltProps), renderCache[11] || (renderCache[11] = createElementVNode("div", {
          class: "card-check"
        }, [createElementVNode("svg", {
          viewBox: "0 0 24 24",
          fill: "none",
          stroke: "currentColor",
          "stroke-width": "3"
        }, [createElementVNode("polyline", {
          points: "20 6 9 17 4 12"
        })])], -1)), candidate.voteCount ? (openBlock(), createElementBlock("div", cardVotesProps, [renderCache[10] || (renderCache[10] = createElementVNode("svg", {
          viewBox: "0 0 24 24",
          fill: "currentColor"
        }, [createElementVNode("path", {
          d: "M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3zM7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3"
        })], -1)), createElementVNode("span", null, toDisplayString(candidate.voteCount), 1)])) : createCommentVNode("", !0)]), createElementVNode("div", cardInfoProps, [createElementVNode("h4", cardTitleProps, toDisplayString(candidate.music.song), 1), createElementVNode("p", cardArtistProps, toDisplayString(candidate.music.singer), 1)])], 10, clickProps_4))), 128))])), checkCondition_2(timePeriod_6) ? (openBlock(), createElementBlock("button", {
          key: 2,
          class: "load-more-btn",
          onClick: withModifiers(item_20 => helperFn9(timePeriod_6.timePeriod.id), ["stop"])
        }, " 加载更多 (" + toDisplayString(checkCondition_3(timePeriod_6)) + "首) ", 9, clickProps_5)) : createCommentVNode("", !0)], 512), [[modalShowDef, expandedState[timePeriod_6.timePeriod.id]]])]),
        _: 2
      }, 1024)], 2))), 128))]), createElementVNode("div", submitBarProps, [createElementVNode("div", submitInfoProps, [createElementVNode("span", submitProgressProps, toDisplayString(voteLimit.value.limitScope === "activity" ? `已选 ${computedState.value} 首` : `${computedState_2.value}/${computedState_3.value} 时段`), 1)]), createElementVNode("button", {
        class: normalizeClass(["submit-btn", {
          ready: computedState_4.value
        }]),
        disabled: !computedState_4.value || submitting.value,
        onClick: onClick_3
      }, toDisplayString(submitting.value ? "提交中..." : "确认投票"), 11, disabledProps)])])) : createCommentVNode("", !0), viewState.value === "result" ? (openBlock(), createElementBlock("section", stepSectionProps_3, [createElementVNode("div", resultHeaderProps, [renderCache[12] || (renderCache[12] = createStaticVNode('<div class="result-icon" data-v-dcca17ea><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" data-v-dcca17ea><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" data-v-dcca17ea></path><polyline points="22 4 12 14.01 9 11.01" data-v-dcca17ea></polyline></svg></div><h2 class="result-title" data-v-dcca17ea>投票成功</h2>', 2)), myVotes.value ? (openBlock(), createElementBlock("p", resultTimeProps, "投票时间：" + toDisplayString(helperFn21(myVotes.value.votedAt)), 1)) : createCommentVNode("", !0), isByBuilding.value && myVotes.value?.buildingChoice ? (openBlock(), createElementBlock("p", resultBuildingProps, " 投票宿舍楼：" + toDisplayString(checkCondition_8(myVotes.value.buildingChoice)), 1)) : createCommentVNode("", !0)]), createElementVNode("div", resultVotesProps, [renderCache[14] || (renderCache[14] = createElementVNode("h3", {
        class: "votes-title"
      }, "您的投票记录", -1)), createElementVNode("div", votesListProps, [(openBlock(!0), createElementBlock(Fragment, null, renderList(myVotes.value?.votes, timePeriod_7 => (openBlock(), createElementBlock("div", {
        key: timePeriod_7.timePeriod.id,
        class: "vote-item"
      }, [createElementVNode("div", votePeriodProps, toDisplayString(timePeriod_7.timePeriod.name), 1), createElementVNode("div", voteMusicProps, [checkCondition_9(timePeriod_7.timePeriod.id) ? (openBlock(), createElementBlock("img", {
        key: 0,
        src: checkCondition_9(timePeriod_7.timePeriod.id)?.music.cover,
        alt: timePeriod_7.music.song,
        class: "vote-cover"
      }, null, 8, srcaltProps_2)) : (openBlock(), createElementBlock("div", voteCoverPlaceholderProps, [...(renderCache[13] || (renderCache[13] = [createElementVNode("svg", {
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        "stroke-width": "1.5"
      }, [createElementVNode("path", {
        d: "M9 18V5l12-2v13"
      }), createElementVNode("circle", {
        cx: "6",
        cy: "18",
        r: "3"
      }), createElementVNode("circle", {
        cx: "18",
        cy: "16",
        r: "3"
      })], -1)]))])), createElementVNode("div", voteInfoProps, [createElementVNode("h4", voteNameProps, toDisplayString(timePeriod_7.music.song), 1), createElementVNode("p", voteArtistProps, toDisplayString(timePeriod_7.music.singer), 1)])])]))), 128))])])])) : createCommentVNode("", !0)], 64)) : createCommentVNode("", !0)])]), createVNode(PageFooter)]));
    }
  }),
  rs = applyScopeId(Dt, [["__scopeId", "data-v-dcca17ea"]]);

export { rs }
export default rs
</script>
