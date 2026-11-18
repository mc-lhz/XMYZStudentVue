<script>
/**
 * CampaignSubmissionPage —— 逆向还原组件
 * 来源 chunk: CampaignSubmissionPage-H7M00izd.js
 * 路由: /ringtone/:id/submit   name=ringtone-submit   层级=2   需登录=是
 * 职责: 铃声投稿
 * 说明: 保留原编译后的 render 函数（真实 Vue3 运行时 API 调用）。
 *       转写为 template 风险极高且无法保证与原始 DOM/动画 100% 一致，
 *       故按还原规范保留 render 并标注；setup 业务逻辑为原产物逐句还原。
 */
/*!
 * 页面模块：铃声投稿（CampaignSubmissionPage）
 * 路由：/ringtone/:id/submit   name=ringtone-submit   层级=2   需登录=是
 * 功能：登录后的「铃声投稿」页面，承载该业务模块的视图与交互逻辑。
 * 来源：assets/CampaignSubmissionPage-H7M00izd.js    站点：https://xmyzstudent.com/    日期：2026-07-21
 */
/* 导入：应用入口模块 —— Vue 运行时渲染辅助 / 全局状态(useUserStore) / 路由(useRouter) / Toast(useToast) 等 */
import { defineComponent, useUserStore, computed, useRoute, ref, watch, onMounted, createElementBlock, createVNode, createElementVNode, createCommentVNode, Fragment, createStaticVNode, toDisplayString, createTextVNode, renderList, withCtx, Transition, useRouter, useToast, normalizeClass, withModifiers, withDirectives, vModelText, openBlock, applyScopeId } from "@/shared/runtime";
/* 导入：本地模块 campaign（站点内功能模块） */
import { getCampaignsById as getCampaignsById, getSubmissionsCampaignsById as getSubmissionsCampaignsById, searchMusic as searchMusic, getMusicDetail as getMusicDetail, createResourceSubmissions as createResourceSubmissions } from "@/api/campaign";
/* 导入：通用组件 —— 页面公共头部组件 */
import { PageHeader } from "@/components/PageHeader.vue";
/* 导入：通用组件 —— 页面公共底部组件 */
import { PageFooter } from "@/components/PageFooter.vue";
/* 导入：通用组件 —— 面包屑导航组件 */
import { PageBreadcrumb } from "@/components/PageBreadcrumb.vue";
/* 导入：本地模块 MusicPlayer-D（站点内功能模块） */
import { mathHelper_zb1 as mathHelper_zb1 } from "@/components/MusicPlayer.vue";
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
  campaignHeaderProps = {
    class: "campaign-header"
  },
  campaignTitleAreaProps = {
    class: "campaign-title-area"
  },
  campaignTitleProps = {
    class: "campaign-title"
  },
  campaignTagsProps = {
    class: "campaign-tags"
  },
  tagProps = {
    class: "tag campus"
  },
  tagProps_2 = {
    key: 0,
    class: "tag countdown"
  },
  campaignInfoAndSubmitProps = {
    class: "campaign-info-and-submit"
  },
  campaignLeftInfoProps = {
    class: "campaign-left-info"
  },
  campaignRulesProps = {
    class: "campaign-rules"
  },
  rulesValueProps = {
    class: "rules-value"
  },
  submissionsCardProps = {
    class: "submissions-card"
  },
  as = {
    class: "submissions-card-header"
  },
  submissionsCardCountProps = {
    class: "submissions-card-count"
  },
  emptySubmissionsProps = {
    key: 0,
    class: "empty-submissions"
  },
  submissionsByPeriodProps = {
    key: 1,
    class: "submissions-by-period"
  },
  clickProps = ["onClick"],
  periodHeaderLeftProps = {
    class: "period-header-left"
  },
  periodNameProps = {
    class: "period-name"
  },
  periodCountProps = {
    class: "period-count"
  },
  periodContentProps = {
    key: 0,
    class: "period-content"
  },
  submissionsListProps = {
    key: 0,
    class: "submissions-list"
  },
  musicCoverWrapperProps = {
    class: "music-cover-wrapper"
  },
  srcaltProps = ["src", "alt"],
  musicInfoProps = {
    class: "music-info"
  },
  musicNameProps = {
    class: "music-name"
  },
  musicSingerProps = {
    class: "music-singer"
  },
  submissionActionsProps = {
    class: "submission-actions"
  },
  hrefProps = ["href"],
  submitTimeProps = {
    class: "submit-time"
  },
  periodEmptyProps = {
    key: 1,
    class: "period-empty"
  },
  platformSelectorProps = {
    key: 0,
    class: "platform-selector"
  },
  tabContentWrapperProps = {
    key: 1,
    class: "tab-content-wrapper"
  },
  tabContentProps = {
    key: "qq-music",
    class: "tab-content"
  },
  searchBoxProps = {
    class: "search-box"
  },
  searchResultsProps = {
    class: "search-results"
  },
  searchLoadingProps = {
    key: 0,
    class: "search-loading"
  },
  searchHintProps = {
    key: 1,
    class: "search-hint"
  },
  searchEmptyProps = {
    key: 2,
    class: "search-empty"
  },
  resultsListProps = {
    key: 3,
    class: "results-list"
  },
  clickProps_2 = ["onClick"],
  musicDetailsProps = {
    class: "music-details"
  },
  musicTitleProps = {
    class: "music-title"
  },
  musicSubtitleProps = {
    key: 0,
    class: "music-subtitle"
  },
  musicArtistProps = {
    class: "music-artist"
  },
  tabContentProps_2 = {
    key: "custom",
    class: "tab-content"
  },
  customMusicFormProps = {
    class: "custom-music-form"
  },
  formRowProps = {
    class: "form-row"
  },
  formFieldProps = {
    class: "form-field required"
  },
  formFieldProps_2 = {
    class: "form-field required"
  },
  formRowProps_2 = {
    class: "form-row"
  },
  formFieldProps_3 = {
    class: "form-field"
  },
  formFieldProps_4 = {
    class: "form-field"
  },
  formFieldProps_5 = {
    class: "form-field"
  },
  formFieldProps_6 = {
    class: "form-field"
  },
  userInfoSectionProps = {
    key: 0,
    class: "user-info-section"
  },
  userInfoFormProps = {
    class: "user-info-form"
  },
  forProps = ["for"],
  idupdatemodelValueplaceholderProps = ["id", "onUpdate:modelValue", "placeholder"],
  periodSelectionProps = {
    class: "period-selection"
  },
  selectionHeaderProps = {
    class: "selection-header"
  },
  periodsGridProps = {
    class: "periods-grid"
  },
  checkeddisabledchangeProps = ["checked", "disabled", "onChange"],
  periodContentProps_2 = {
    class: "period-content"
  },
  periodLabelProps = {
    class: "period-label"
  },
  periodStatusProps = {
    class: "period-status"
  },
  modalActionsProps = {
    class: "modal-actions"
  },
  disabledProps = ["disabled"],
  detailLoadingProps = {
    key: 0,
    class: "detail-loading"
  },
  musicDetailCardProps = {
    key: 1,
    class: "music-detail-card"
  },
  srcaltProps_2 = ["src", "alt"],
  detailInfoProps = {
    class: "detail-info"
  },
  detailTitleProps = {
    class: "detail-title"
  },
  detailSingerProps = {
    class: "detail-singer"
  },
  detailMetaProps = {
    class: "detail-meta"
  },
  userInfoSectionProps_2 = {
    key: 2,
    class: "user-info-section"
  },
  userInfoFormProps_2 = {
    class: "user-info-form"
  },
  forProps_2 = ["for"],
  idupdatemodelValueplaceholderProps_2 = ["id", "onUpdate:modelValue", "placeholder"],
  periodSelectionProps_2 = {
    class: "period-selection"
  },
  selectionHeaderProps_2 = {
    class: "selection-header"
  },
  periodsGridProps_2 = {
    class: "periods-grid"
  },
  checkeddisabledchangeProps_2 = ["checked", "disabled", "onChange"],
  periodContentProps_3 = {
    class: "period-content"
  },
  periodLabelProps_2 = {
    class: "period-label"
  },
  periodStatusProps_2 = {
    class: "period-status"
  },
  modalActionsProps_2 = {
    class: "modal-actions"
  },
  disabledProps_2 = ["disabled"],
  qt = defineComponent({
    __name: "CampaignSubmissionPage",
    setup(item_4) {
      const route = useRoute(),
        useRouter1 = useRouter(),
        useUserStore1 = useUserStore(),
        useToast1 = useToast(),
        computedState = computed(() => Number(route.params.id)),
        isNumValue = ref(!0),
        entry = ref(null),
        timePeriods_2 = ref([]),
        lastUserInfo_2 = ref(null),
        refVal5 = ref("qq_music"),
        isNumValue_2 = ref(!1),
        refVal7 = ref(""),
        isNumValue_3 = ref(!1),
        isNumValue_4 = ref(!1),
        refVal10 = ref([]),
        setTimeoutResult = ref(null),
        songOptions = ref({
          song: "",
          singer: "",
          album: "",
          interval: "",
          cover: "",
          sourceUrl: ""
        }),
        refVal13 = ref(null),
        entry_2 = ref(null),
        isNumValue_5 = ref(!1),
        timePeriodIdsFilter = ref([]),
        refVal17 = ref(new Set());
      function helperFn0(input_2) {
        refVal17.value.has(input_2) ? refVal17.value.delete(input_2) : refVal17.value.add(input_2), refVal17.value = new Set(refVal17.value);
      }
      function helperFn1(input_3) {
        return refVal17.value.has(input_3);
      }
      const dormitoryOptions = ref({
          dormitory: "",
          bed: "",
          student_id: "",
          phone: ""
        }),
        isNumValue_6 = ref(!1),
        musicFilter = ref(null),
        computedState_2 = computed(() => entry.value?.currentStage ? entry.value.currentStage.config : null),
        computedState_3 = computed(() => computedState_2.value?.require_user_info === !0),
        computedState_4 = computed(() => computedState_2.value?.user_info_fields || []);
      function checkCondition(input_4) {
        return {
          dormitory: "宿舍号",
          bed: "床位号",
          student_id: "学号",
          phone: "手机号"
        }[input_4] || input_4;
      }
      function checkCondition_2(input_5) {
        return {
          dormitory: "例如：101",
          bed: "例如：1",
          student_id: "请输入学号",
          phone: "请输入手机号"
        }[input_5] || `请输入${checkCondition(input_5)}`;
      }
      function checkCondition_3() {
        if (!computedState_3.value) return !0;
        for (const localValue_2 of computedState_4.value) {
          const localValue_3 = dormitoryOptions.value[localValue_2];
          if (!localValue_3 || !localValue_3.trim()) return useToast1.error(`请填写${checkCondition(localValue_2)}`), !1;
        }
        return !0;
      }
      function helperFn6() {
        return songOptions.value.song?.trim() ? songOptions.value.singer?.trim() ? !0 : (useToast1.error("请填写歌手"), !1) : (useToast1.error("请填写歌曲名"), !1);
      }
      const computedState_5 = computed(() => refVal5.value === "custom"),
        computedState_6 = computed(() => {
          const localValue_4 = computedState_2.value;
          if (!localValue_4?.rules?.has_limit) return "不限投稿数量";
          const {
            limit_scope: rules,
            max_count: rules_2
          } = localValue_4.rules;
          return rules === "period" ? `每个时段最多投稿 ${rules_2} 首` : `整个活动最多投稿 ${rules_2} 首`;
        });
      function checkCondition_4(item_5) {
        return timePeriods_2.value.find(item => item.timePeriod.id === item_5)?.submissions?.length || 0;
      }
      function buildList(input_7) {
        const localValue_7 = computedState_2.value;
        if (!localValue_7?.rules?.has_limit) return !0;
        const {
          limit_scope: rules_3,
          max_count: rules_4
        } = localValue_7.rules;
        return rules_4 ? rules_3 === "period" ? checkCondition_4(input_7) < rules_4 : timePeriods_2.value.reduce((acc, cur) => acc + (cur.submissions?.length || 0), 0) < rules_4 : !0;
      }
      const computedState_7 = computed(() => entry.value?.timePeriods ? entry.value.timePeriods.filter(item_2 => buildList(item_2.id)) : []),
        computedState_8 = computed(() => timePeriods_2.value.reduce((acc_2, cur_2) => acc_2 + (cur_2.submissions?.length || 0), 0));
      async function loadData() {
        try {
          const campaignsByIdResponse = await getCampaignsById(computedState.value);
          campaignsByIdResponse.data.code === 200 ? (entry.value = campaignsByIdResponse.data.data, entry.value.currentStage?.stageType !== "submission" && (useToast1.error("当前不在投稿阶段"), useRouter1.push("/ringtone"))) : (useToast1.error(campaignsByIdResponse.data.message || "获取活动详情失败"), useRouter1.push("/ringtone"));
        } catch {
          useToast1.error("获取活动详情失败"), useRouter1.push("/ringtone");
        }
      }
      async function loadData_2() {
        try {
          const submissionsCampaignsByIdResponse = await getSubmissionsCampaignsById(computedState.value);
          if (submissionsCampaignsByIdResponse.data.code === 200) {
            const data = submissionsCampaignsByIdResponse.data.data;
            "timePeriods" in data ? (timePeriods_2.value = data.timePeriods, lastUserInfo_2.value = data.lastUserInfo || null) : (timePeriods_2.value = data, lastUserInfo_2.value = null);
          }
        } catch (value) {
          console.error("获取用户投稿失败", value);
        }
      }
      async function navigateTo() {
        if (!useUserStore1.isLoggedIn) {
          useUserStore1.openLoginModal("请先登录以参与投稿"), useRouter1.push("/ringtone");
          return;
        }
        isNumValue.value = !0;
        try {
          await loadData(), await loadData_2();
        } finally {
          isNumValue.value = !1;
        }
      }
      function onClick_2() {
        isNumValue_2.value = !0, refVal5.value = "qq_music", refVal7.value = "", refVal10.value = [], isNumValue_4.value = !1, refVal13.value = null, entry_2.value = null, timePeriodIdsFilter.value = [], songOptions.value = {
          song: "",
          singer: "",
          album: "",
          interval: "",
          cover: "",
          sourceUrl: ""
        }, computedState_3.value && lastUserInfo_2.value ? dormitoryOptions.value = {
          dormitory: lastUserInfo_2.value.dormitory || "",
          bed: lastUserInfo_2.value.bed || "",
          student_id: lastUserInfo_2.value.student_id || "",
          phone: lastUserInfo_2.value.phone || ""
        } : dormitoryOptions.value = {
          dormitory: "",
          bed: "",
          student_id: "",
          phone: ""
        };
      }
      function onClick_3() {
        isNumValue_2.value = !1, refVal5.value = "qq_music", refVal7.value = "", refVal10.value = [], refVal13.value = null, entry_2.value = null, timePeriodIdsFilter.value = [], songOptions.value = {
          song: "",
          singer: "",
          album: "",
          interval: "",
          cover: "",
          sourceUrl: ""
        };
      }
      function onInput_2() {
        if (setTimeoutResult.value && clearTimeout(setTimeoutResult.value), !refVal7.value.trim()) {
          refVal10.value = [], isNumValue_4.value = !1;
          return;
        }
        isNumValue_3.value = !0, isNumValue_4.value = !0, setTimeoutResult.value = setTimeout(() => {
          loadData_3();
        }, 500);
      }
      async function loadData_3() {
        if (refVal7.value.trim()) {
          isNumValue_3.value = !0;
          try {
            const musicResponse = await searchMusic(refVal7.value.trim(), 1, 50);
            if (musicResponse.data.code === 200) {
              const {
                data: data_2
              } = musicResponse.data.data;
              refVal10.value = data_2;
            } else useToast1.error(musicResponse.data.message || "搜索失败");
          } catch {
            useToast1.error("搜索失败");
          } finally {
            isNumValue_3.value = !1;
          }
        }
      }
      async function loadData_4(mid_2) {
        refVal13.value = mid_2, isNumValue_5.value = !0;
        try {
          const musicDetailResponse = await getMusicDetail(mid_2.mid || mid_2.id);
          musicDetailResponse.data.code === 200 ? entry_2.value = musicDetailResponse.data.data : (useToast1.error("获取歌曲详情失败"), refVal13.value = null);
        } catch {
          useToast1.error("获取歌曲详情失败"), refVal13.value = null;
        } finally {
          isNumValue_5.value = !1;
        }
      }
      function onClick_4() {
        refVal13.value = null, entry_2.value = null, timePeriodIdsFilter.value = [];
      }
      function helperFn18(input_9) {
        const matchedIndex = timePeriodIdsFilter.value.indexOf(input_9);
        matchedIndex === -1 ? timePeriodIdsFilter.value.push(input_9) : timePeriodIdsFilter.value.splice(matchedIndex, 1);
      }
      function onClick_5() {
        timePeriodIdsFilter.value.length === computedState_7.value.length ? timePeriodIdsFilter.value = [] : timePeriodIdsFilter.value = computedState_7.value.map(item_3 => item_3.id);
      }
      function onClick_6() {
        entry_2.value && (musicFilter.value = entry_2.value);
      }
      function onClose_2() {
        musicFilter.value = null;
      }
      async function onClick_7() {
        if (timePeriodIdsFilter.value.length === 0) {
          useToast1.error("请选择投稿时段");
          return;
        }
        if (computedState_5.value) {
          if (!helperFn6()) return;
        } else if (!refVal13.value) {
          useToast1.error("请选择歌曲");
          return;
        }
        if (checkCondition_3()) {
          isNumValue_6.value = !0;
          try {
            const obj = {};
            if (computedState_3.value) for (const localValue_18 of computedState_4.value) {
              const localValue_19 = dormitoryOptions.value[localValue_18];
              localValue_19 && (obj[localValue_18] = localValue_19.trim());
            }
            const obj2 = {
              campaignId: computedState.value,
              timePeriodIds: timePeriodIdsFilter.value,
              userInfo: Object.keys(obj).length > 0 ? obj : void 0
            };
            computedState_5.value ? (obj2.platform = "custom", obj2.customMusic = {
              song: songOptions.value.song.trim(),
              singer: songOptions.value.singer.trim(),
              album: songOptions.value.album?.trim() || void 0,
              interval: songOptions.value.interval?.trim() || void 0,
              cover: songOptions.value.cover?.trim() || void 0,
              sourceUrl: songOptions.value.sourceUrl?.trim() || void 0
            }) : (obj2.platform = "qq_music", obj2.musicServiceId = refVal13.value.id);
            const resourceSubmissionsResponse = await createResourceSubmissions(obj2);
            resourceSubmissionsResponse.data.code === 200 ? (useToast1.success("投稿成功"), onClick_3(), await loadData_2()) : useToast1.error(resourceSubmissionsResponse.data.message || "投稿失败");
          } catch {
            useToast1.error("投稿失败");
          } finally {
            isNumValue_6.value = !1;
          }
        }
      }
      function helperFn24(input_10) {
        return new Date(input_10).toLocaleDateString("zh-CN", {
          month: "numeric",
          day: "numeric",
          hour: "2-digit",
          minute: "2-digit"
        });
      }
      function calcValue(input_11) {
        if (!input_11) return "";
        const date = new Date(input_11),
          date2 = new Date(),
          diffValue = date.getTime() - date2.getTime();
        if (diffValue < 0) return "已结束";
        const roundedValue = Math.floor(diffValue / (1e3 * 60 * 60 * 24)),
          roundedValue_2 = Math.floor(diffValue % (1e3 * 60 * 60 * 24) / (1e3 * 60 * 60));
        return roundedValue > 0 ? `剩余 ${roundedValue}天${roundedValue_2}小时` : roundedValue_2 > 0 ? `剩余 ${roundedValue_2}小时` : `剩余 ${Math.floor(diffValue / 6e4)}分钟`;
      }
      return watch(() => useUserStore1.isLoggedIn, watchSource => {
        watchSource && navigateTo();
      }), onMounted(() => {
        navigateTo();
      }), /* 渲染函数：构建组件模板 DOM 结构 */(item_6, renderCache) => (openBlock(), createElementBlock("div", pageContainerProps, [createVNode(PageHeader, {
        "back-to": "/ringtone"
      }), createElementVNode("main", pageContentProps, [createElementVNode("div", contentContainerProps, [createElementVNode("div", breadcrumbWrapperProps, [createVNode(PageBreadcrumb)]), isNumValue.value ? (openBlock(), createElementBlock("div", loadingContainerProps, [...(renderCache[11] || (renderCache[11] = [createElementVNode("div", {
        class: "loading-spinner"
      }, null, -1), createElementVNode("p", null, "加载中...", -1)]))])) : entry.value ? (openBlock(), createElementBlock(Fragment, {
        key: 1
      }, [createElementVNode("div", campaignCardProps, [createElementVNode("div", campaignHeaderProps, [renderCache[13] || (renderCache[13] = createStaticVNode('<div class="campaign-badge" data-v-36d6b317><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" data-v-36d6b317><path d="M9 18V5l12-2v13" data-v-36d6b317></path><circle cx="6" cy="18" r="3" data-v-36d6b317></circle><circle cx="18" cy="16" r="3" data-v-36d6b317></circle></svg></div>', 1)), createElementVNode("div", campaignTitleAreaProps, [createElementVNode("h1", campaignTitleProps, toDisplayString(entry.value.title), 1), createElementVNode("div", campaignTagsProps, [createElementVNode("span", tagProps, toDisplayString(entry.value.campus?.name), 1), entry.value.currentStage?.endTime ? (openBlock(), createElementBlock("span", tagProps_2, [renderCache[12] || (renderCache[12] = createElementVNode("svg", {
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        "stroke-width": "2"
      }, [createElementVNode("circle", {
        cx: "12",
        cy: "12",
        r: "10"
      }), createElementVNode("polyline", {
        points: "12 6 12 12 16 14"
      })], -1)), createTextVNode(" " + toDisplayString(calcValue(entry.value.currentStage.endTime)), 1)])) : createCommentVNode("", !0)])])]), createElementVNode("div", campaignInfoAndSubmitProps, [createElementVNode("div", campaignLeftInfoProps, [createElementVNode("div", campaignRulesProps, [renderCache[14] || (renderCache[14] = createElementVNode("span", {
        class: "rules-label"
      }, "投稿限制", -1)), renderCache[15] || (renderCache[15] = createElementVNode("span", {
        class: "rules-divider"
      }, "·", -1)), createElementVNode("span", rulesValueProps, toDisplayString(computedState_6.value), 1)]), renderCache[16] || (renderCache[16] = createElementVNode("p", {
        class: "new-feature-tip"
      }, [createElementVNode("span", {
        class: "new-badge"
      }, "NEW"), createElementVNode("span", null, "支持QQ音乐搜索及自定义投稿")], -1))]), createElementVNode("button", {
        class: "submit-btn-compact",
        onClick: onClick_2
      }, [...(renderCache[17] || (renderCache[17] = [createElementVNode("svg", {
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        "stroke-width": "2.5"
      }, [createElementVNode("line", {
        x1: "12",
        y1: "5",
        x2: "12",
        y2: "19"
      }), createElementVNode("line", {
        x1: "5",
        y1: "12",
        x2: "19",
        y2: "12"
      })], -1)]))])])]), createElementVNode("section", submissionsCardProps, [createElementVNode("div", as, [renderCache[18] || (renderCache[18] = createElementVNode("h2", {
        class: "submissions-card-title"
      }, [createElementVNode("svg", {
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        "stroke-width": "2"
      }, [createElementVNode("path", {
        d: "M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"
      })]), createTextVNode(" 我的投稿 ")], -1)), createElementVNode("span", submissionsCardCountProps, toDisplayString(computedState_8.value) + " 首", 1)]), computedState_8.value === 0 ? (openBlock(), createElementBlock("div", emptySubmissionsProps, [...(renderCache[19] || (renderCache[19] = [createStaticVNode('<div class="empty-icon" data-v-36d6b317><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" data-v-36d6b317><path d="M9 18V5l12-2v13" data-v-36d6b317></path><circle cx="6" cy="18" r="3" data-v-36d6b317></circle><circle cx="18" cy="16" r="3" data-v-36d6b317></circle></svg></div><p data-v-36d6b317>暂无投稿</p><span data-v-36d6b317>快去搜索喜欢的歌曲投稿吧</span>', 3)]))])) : (openBlock(), createElementBlock("div", submissionsByPeriodProps, [(openBlock(!0), createElementBlock(Fragment, null, renderList(timePeriods_2.value, timePeriod_2 => (openBlock(), createElementBlock("div", {
        key: timePeriod_2.timePeriod.id,
        class: normalizeClass(["period-group", {
          expanded: helperFn1(timePeriod_2.timePeriod.id)
        }])
      }, [createElementVNode("button", {
        class: "period-header",
        onClick: item_7 => helperFn0(timePeriod_2.timePeriod.id)
      }, [createElementVNode("div", periodHeaderLeftProps, [createElementVNode("span", periodNameProps, toDisplayString(timePeriod_2.timePeriod.name), 1), createElementVNode("span", periodCountProps, toDisplayString(timePeriod_2.submissions?.length || 0) + " 首", 1)]), renderCache[20] || (renderCache[20] = createElementVNode("svg", {
        class: "expand-icon",
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        "stroke-width": "2"
      }, [createElementVNode("polyline", {
        points: "6 9 12 15 18 9"
      })], -1))], 8, clickProps), createVNode(Transition, {
        name: "expand"
      }, {
        default: withCtx(() => [helperFn1(timePeriod_2.timePeriod.id) ? (openBlock(), createElementBlock("div", periodContentProps, [timePeriod_2.submissions?.length ? (openBlock(), createElementBlock("div", submissionsListProps, [(openBlock(!0), createElementBlock(Fragment, null, renderList(timePeriod_2.submissions, music_2 => (openBlock(), createElementBlock("div", {
          key: music_2.id,
          class: "submission-item"
        }, [createElementVNode("div", musicCoverWrapperProps, [createElementVNode("img", {
          src: music_2.music.cover || "/default-cover.png",
          alt: music_2.music.song,
          class: "music-cover"
        }, null, 8, srcaltProps), music_2.music.platformName ? (openBlock(), createElementBlock("span", {
          key: 0,
          class: normalizeClass(["platform-tag", music_2.music.platform])
        }, toDisplayString(music_2.music.platformName), 3)) : createCommentVNode("", !0)]), createElementVNode("div", musicInfoProps, [createElementVNode("h4", musicNameProps, toDisplayString(music_2.music.song), 1), createElementVNode("p", musicSingerProps, toDisplayString(music_2.music.singer), 1)]), createElementVNode("div", submissionActionsProps, [music_2.music.sourceUrl ? (openBlock(), createElementBlock("a", {
          key: 0,
          href: music_2.music.sourceUrl,
          target: "_blank",
          rel: "noopener noreferrer",
          class: "play-link-btn",
          onClick: renderCache[0] || (renderCache[0] = withModifiers(() => {}, ["stop"]))
        }, [...(renderCache[21] || (renderCache[21] = [createElementVNode("svg", {
          viewBox: "0 0 24 24",
          fill: "currentColor"
        }, [createElementVNode("polygon", {
          points: "5 3 19 12 5 21 5 3"
        })], -1)]))], 8, hrefProps)) : createCommentVNode("", !0), createElementVNode("span", submitTimeProps, toDisplayString(helperFn24(music_2.createdAt)), 1)])]))), 128))])) : (openBlock(), createElementBlock("div", periodEmptyProps, [...(renderCache[22] || (renderCache[22] = [createElementVNode("span", null, "暂无投稿", -1)]))]))])) : createCommentVNode("", !0)]),
        _: 2
      }, 1024)], 2))), 128))]))])], 64)) : createCommentVNode("", !0)])]), createVNode(PageFooter), createVNode(mathHelper_zb1, {
        music: musicFilter.value,
        onClose: onClose_2
      }, null, 8, ["music"]), createVNode(Transition, {
        name: "modal-fade"
      }, {
        default: withCtx(() => [isNumValue_2.value ? (openBlock(), createElementBlock("div", {
          key: 0,
          class: "modal-overlay",
          onClick: withModifiers(onClick_3, ["self"])
        }, [createVNode(Transition, {
          name: "modal-slide",
          appear: ""
        }, {
          default: withCtx(() => [isNumValue_2.value ? (openBlock(), createElementBlock("div", {
            key: 0,
            class: "modal-content",
            onClick: renderCache[10] || (renderCache[10] = withModifiers(() => {}, ["stop"]))
          }, [renderCache[47] || (renderCache[47] = createElementVNode("div", {
            class: "modal-handle"
          }, null, -1)), createElementVNode("div", {
            class: "modal-header"
          }, [renderCache[24] || (renderCache[24] = createElementVNode("h3", {
            class: "modal-title"
          }, "投稿歌曲", -1)), createElementVNode("button", {
            class: "modal-close",
            onClick: onClick_3
          }, [...(renderCache[23] || (renderCache[23] = [createElementVNode("svg", {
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
          })], -1)]))])]), refVal13.value ? createCommentVNode("", !0) : (openBlock(), createElementBlock("div", platformSelectorProps, [createElementVNode("div", {
            class: normalizeClass(["platform-indicator", {
              "at-custom": computedState_5.value
            }])
          }, null, 2), createElementVNode("button", {
            class: normalizeClass(["platform-btn", {
              active: refVal5.value === "qq_music"
            }]),
            onClick: renderCache[1] || (renderCache[1] = input_14 => refVal5.value = "qq_music")
          }, " QQ音乐搜索 ", 2), createElementVNode("button", {
            class: normalizeClass(["platform-btn", {
              active: refVal5.value === "custom"
            }]),
            onClick: renderCache[2] || (renderCache[2] = input_15 => refVal5.value = "custom")
          }, " 自定义填写 ", 2)])), refVal13.value ? createCommentVNode("", !0) : (openBlock(), createElementBlock("div", tabContentWrapperProps, [createVNode(Transition, {
            name: "tab-fade",
            mode: "out-in"
          }, {
            default: withCtx(() => [computedState_5.value ? (openBlock(), createElementBlock("div", tabContentProps_2, [createElementVNode("div", customMusicFormProps, [createElementVNode("div", formRowProps, [createElementVNode("div", formFieldProps, [renderCache[31] || (renderCache[31] = createElementVNode("label", {
              for: "custom-song"
            }, "歌曲名", -1)), withDirectives(createElementVNode("input", {
              id: "custom-song",
              "onUpdate:modelValue": renderCache[4] || (renderCache[4] = input_16 => songOptions.value.song = input_16),
              type: "text",
              placeholder: "请输入歌曲名（必填）"
            }, null, 512), [[vModelText, songOptions.value.song]])]), createElementVNode("div", formFieldProps_2, [renderCache[32] || (renderCache[32] = createElementVNode("label", {
              for: "custom-singer"
            }, "歌手", -1)), withDirectives(createElementVNode("input", {
              id: "custom-singer",
              "onUpdate:modelValue": renderCache[5] || (renderCache[5] = input_17 => songOptions.value.singer = input_17),
              type: "text",
              placeholder: "请输入歌手（必填）"
            }, null, 512), [[vModelText, songOptions.value.singer]])])]), createElementVNode("div", formRowProps_2, [createElementVNode("div", formFieldProps_3, [renderCache[33] || (renderCache[33] = createElementVNode("label", {
              for: "custom-album"
            }, "专辑", -1)), withDirectives(createElementVNode("input", {
              id: "custom-album",
              "onUpdate:modelValue": renderCache[6] || (renderCache[6] = input_18 => songOptions.value.album = input_18),
              type: "text",
              placeholder: "可选"
            }, null, 512), [[vModelText, songOptions.value.album]])]), createElementVNode("div", formFieldProps_4, [renderCache[34] || (renderCache[34] = createElementVNode("label", {
              for: "custom-interval"
            }, "时长（秒）", -1)), withDirectives(createElementVNode("input", {
              id: "custom-interval",
              "onUpdate:modelValue": renderCache[7] || (renderCache[7] = input_19 => songOptions.value.interval = input_19),
              type: "text",
              placeholder: "例如：180"
            }, null, 512), [[vModelText, songOptions.value.interval]])])]), createElementVNode("div", formFieldProps_5, [renderCache[35] || (renderCache[35] = createElementVNode("label", {
              for: "custom-cover"
            }, "封面URL", -1)), withDirectives(createElementVNode("input", {
              id: "custom-cover",
              "onUpdate:modelValue": renderCache[8] || (renderCache[8] = input_20 => songOptions.value.cover = input_20),
              type: "text",
              placeholder: "可选，填写图片链接"
            }, null, 512), [[vModelText, songOptions.value.cover]])]), createElementVNode("div", formFieldProps_6, [renderCache[36] || (renderCache[36] = createElementVNode("label", {
              for: "custom-source-url"
            }, "播放链接", -1)), withDirectives(createElementVNode("input", {
              id: "custom-source-url",
              "onUpdate:modelValue": renderCache[9] || (renderCache[9] = input_21 => songOptions.value.sourceUrl = input_21),
              type: "text",
              placeholder: "可选，填写音乐播放链接"
            }, null, 512), [[vModelText, songOptions.value.sourceUrl]])])]), computedState_3.value && computedState_4.value.length > 0 ? (openBlock(), createElementBlock("div", userInfoSectionProps, [renderCache[37] || (renderCache[37] = createElementVNode("h4", {
              class: "section-label"
            }, "填写信息", -1)), createElementVNode("div", userInfoFormProps, [(openBlock(!0), createElementBlock(Fragment, null, renderList(computedState_4.value, listItem => (openBlock(), createElementBlock("div", {
              key: listItem,
              class: "form-field"
            }, [createElementVNode("label", {
              for: `custom-field-${listItem}`
            }, toDisplayString(checkCondition(listItem)), 9, forProps), withDirectives(createElementVNode("input", {
              id: `custom-field-${listItem}`,
              "onUpdate:modelValue": input_22 => dormitoryOptions.value[listItem] = input_22,
              type: "text",
              placeholder: checkCondition_2(listItem)
            }, null, 8, idupdatemodelValueplaceholderProps), [[vModelText, dormitoryOptions.value[listItem]]])]))), 128))])])) : createCommentVNode("", !0), createElementVNode("div", periodSelectionProps, [createElementVNode("div", selectionHeaderProps, [renderCache[38] || (renderCache[38] = createElementVNode("h4", {
              class: "selection-title"
            }, "选择投稿时段", -1)), computedState_7.value.length > 1 ? (openBlock(), createElementBlock("button", {
              key: 0,
              class: "select-all-btn",
              onClick: onClick_5
            }, toDisplayString(timePeriodIdsFilter.value.length === computedState_7.value.length ? "取消全选" : "全选"), 1)) : createCommentVNode("", !0)]), createElementVNode("div", periodsGridProps, [(openBlock(!0), createElementBlock(Fragment, null, renderList(entry.value?.timePeriods, listItem_2 => (openBlock(), createElementBlock("label", {
              key: listItem_2.id,
              class: normalizeClass(["period-item", {
                selected: timePeriodIdsFilter.value.includes(listItem_2.id),
                disabled: !buildList(listItem_2.id)
              }])
            }, [createElementVNode("input", {
              type: "checkbox",
              checked: timePeriodIdsFilter.value.includes(listItem_2.id),
              disabled: !buildList(listItem_2.id),
              onChange: item_8 => helperFn18(listItem_2.id)
            }, null, 40, checkeddisabledchangeProps), createElementVNode("div", periodContentProps_2, [createElementVNode("span", periodLabelProps, toDisplayString(listItem_2.name), 1), createElementVNode("span", periodStatusProps, [createTextVNode(toDisplayString(checkCondition_4(listItem_2.id)) + " 首 ", 1), buildList(listItem_2.id) ? createCommentVNode("", !0) : (openBlock(), createElementBlock(Fragment, {
              key: 0
            }, [createTextVNode("（已满）")], 64))])]), renderCache[39] || (renderCache[39] = createElementVNode("div", {
              class: "period-check"
            }, [createElementVNode("svg", {
              viewBox: "0 0 24 24",
              fill: "none",
              stroke: "currentColor",
              "stroke-width": "3"
            }, [createElementVNode("polyline", {
              points: "20 6 9 17 4 12"
            })])], -1))], 2))), 128))])]), createElementVNode("div", modalActionsProps, [createElementVNode("button", {
              class: "action-btn cancel",
              onClick: onClick_3
            }, "取消"), createElementVNode("button", {
              class: "action-btn confirm",
              disabled: timePeriodIdsFilter.value.length === 0 || isNumValue_6.value,
              onClick: onClick_7
            }, toDisplayString(isNumValue_6.value ? "提交中..." : `投稿到 ${timePeriodIdsFilter.value.length} 个时段`), 9, disabledProps)])])) : (openBlock(), createElementBlock("div", tabContentProps, [createElementVNode("div", searchBoxProps, [renderCache[25] || (renderCache[25] = createElementVNode("svg", {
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
              "onUpdate:modelValue": renderCache[3] || (renderCache[3] = input_24 => refVal7.value = input_24),
              type: "text",
              placeholder: "搜索歌曲名或歌手",
              onInput: onInput_2
            }, null, 544), [[vModelText, refVal7.value]])]), createElementVNode("div", searchResultsProps, [isNumValue_3.value ? (openBlock(), createElementBlock("div", searchLoadingProps, [...(renderCache[26] || (renderCache[26] = [createElementVNode("div", {
              class: "loading-spinner-sm"
            }, null, -1), createElementVNode("span", null, "搜索中...", -1)]))])) : refVal7.value ? isNumValue_4.value && refVal10.value.length === 0 ? (openBlock(), createElementBlock("div", searchEmptyProps, [...(renderCache[28] || (renderCache[28] = [createElementVNode("p", null, "未找到相关歌曲", -1), createElementVNode("span", null, "换个关键词试试", -1)]))])) : refVal10.value.length > 0 ? (openBlock(), createElementBlock("div", resultsListProps, [(openBlock(!0), createElementBlock(Fragment, null, renderList(refVal10.value, entry_3 => (openBlock(), createElementBlock("div", {
              key: entry_3.mid || entry_3.id,
              class: "music-item",
              onClick: input_25 => loadData_4(entry_3)
            }, [renderCache[29] || (renderCache[29] = createElementVNode("div", {
              class: "music-icon"
            }, [createElementVNode("svg", {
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
            })])], -1)), createElementVNode("div", musicDetailsProps, [createElementVNode("h4", musicTitleProps, [createTextVNode(toDisplayString(entry_3.title) + " ", 1), entry_3.subtitle ? (openBlock(), createElementBlock("span", musicSubtitleProps, toDisplayString(entry_3.subtitle), 1)) : createCommentVNode("", !0)]), createElementVNode("p", musicArtistProps, toDisplayString(entry_3.singer) + " · " + toDisplayString(entry_3.album), 1)]), renderCache[30] || (renderCache[30] = createElementVNode("svg", {
              class: "select-arrow",
              viewBox: "0 0 24 24",
              fill: "none",
              stroke: "currentColor",
              "stroke-width": "2"
            }, [createElementVNode("polyline", {
              points: "9 18 15 12 9 6"
            })], -1))], 8, clickProps_2))), 128))])) : createCommentVNode("", !0) : (openBlock(), createElementBlock("div", searchHintProps, [...(renderCache[27] || (renderCache[27] = [createElementVNode("svg", {
              viewBox: "0 0 24 24",
              fill: "none",
              stroke: "currentColor",
              "stroke-width": "1.5"
            }, [createElementVNode("circle", {
              cx: "11",
              cy: "11",
              r: "8"
            }), createElementVNode("line", {
              x1: "21",
              y1: "21",
              x2: "16.65",
              y2: "16.65"
            })], -1), createElementVNode("p", null, "输入歌曲名或歌手搜索", -1)]))]))])]))]),
            _: 1
          })])), refVal13.value && !computedState_5.value ? (openBlock(), createElementBlock(Fragment, {
            key: 2
          }, [createElementVNode("button", {
            class: "back-btn",
            onClick: onClick_4
          }, [...(renderCache[40] || (renderCache[40] = [createElementVNode("svg", {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            "stroke-width": "2"
          }, [createElementVNode("polyline", {
            points: "15 18 9 12 15 6"
          })], -1), createTextVNode(" 返回搜索 ", -1)]))]), isNumValue_5.value ? (openBlock(), createElementBlock("div", detailLoadingProps, [...(renderCache[41] || (renderCache[41] = [createElementVNode("div", {
            class: "loading-spinner-sm"
          }, null, -1), createElementVNode("span", null, "加载中...", -1)]))])) : entry_2.value ? (openBlock(), createElementBlock("div", musicDetailCardProps, [createElementVNode("img", {
            src: entry_2.value.cover,
            alt: entry_2.value.title,
            class: "detail-cover"
          }, null, 8, srcaltProps_2), createElementVNode("div", detailInfoProps, [createElementVNode("h3", detailTitleProps, toDisplayString(entry_2.value.title), 1), createElementVNode("p", detailSingerProps, toDisplayString(entry_2.value.singer), 1), createElementVNode("div", detailMetaProps, [createElementVNode("span", null, toDisplayString(entry_2.value.album), 1), renderCache[42] || (renderCache[42] = createElementVNode("span", null, "·", -1)), createElementVNode("span", null, toDisplayString(entry_2.value.interval), 1)])]), createElementVNode("button", {
            class: "play-btn",
            onClick: onClick_6
          }, [...(renderCache[43] || (renderCache[43] = [createElementVNode("svg", {
            viewBox: "0 0 24 24",
            fill: "currentColor"
          }, [createElementVNode("polygon", {
            points: "5 3 19 12 5 21 5 3"
          })], -1)]))])])) : createCommentVNode("", !0), computedState_3.value && computedState_4.value.length > 0 ? (openBlock(), createElementBlock("div", userInfoSectionProps_2, [renderCache[44] || (renderCache[44] = createElementVNode("h4", {
            class: "section-label"
          }, "填写信息", -1)), createElementVNode("div", userInfoFormProps_2, [(openBlock(!0), createElementBlock(Fragment, null, renderList(computedState_4.value, listItem_3 => (openBlock(), createElementBlock("div", {
            key: listItem_3,
            class: "form-field"
          }, [createElementVNode("label", {
            for: `field-${listItem_3}`
          }, toDisplayString(checkCondition(listItem_3)), 9, forProps_2), withDirectives(createElementVNode("input", {
            id: `field-${listItem_3}`,
            "onUpdate:modelValue": input_26 => dormitoryOptions.value[listItem_3] = input_26,
            type: "text",
            placeholder: checkCondition_2(listItem_3)
          }, null, 8, idupdatemodelValueplaceholderProps_2), [[vModelText, dormitoryOptions.value[listItem_3]]])]))), 128))])])) : createCommentVNode("", !0), createElementVNode("div", periodSelectionProps_2, [createElementVNode("div", selectionHeaderProps_2, [renderCache[45] || (renderCache[45] = createElementVNode("h4", {
            class: "selection-title"
          }, "选择投稿时段", -1)), computedState_7.value.length > 1 ? (openBlock(), createElementBlock("button", {
            key: 0,
            class: "select-all-btn",
            onClick: onClick_5
          }, toDisplayString(timePeriodIdsFilter.value.length === computedState_7.value.length ? "取消全选" : "全选"), 1)) : createCommentVNode("", !0)]), createElementVNode("div", periodsGridProps_2, [(openBlock(!0), createElementBlock(Fragment, null, renderList(entry.value?.timePeriods, listItem_4 => (openBlock(), createElementBlock("label", {
            key: listItem_4.id,
            class: normalizeClass(["period-item", {
              selected: timePeriodIdsFilter.value.includes(listItem_4.id),
              disabled: !buildList(listItem_4.id)
            }])
          }, [createElementVNode("input", {
            type: "checkbox",
            checked: timePeriodIdsFilter.value.includes(listItem_4.id),
            disabled: !buildList(listItem_4.id),
            onChange: item_9 => helperFn18(listItem_4.id)
          }, null, 40, checkeddisabledchangeProps_2), createElementVNode("div", periodContentProps_3, [createElementVNode("span", periodLabelProps_2, toDisplayString(listItem_4.name), 1), createElementVNode("span", periodStatusProps_2, [createTextVNode(toDisplayString(checkCondition_4(listItem_4.id)) + " 首 ", 1), buildList(listItem_4.id) ? createCommentVNode("", !0) : (openBlock(), createElementBlock(Fragment, {
            key: 0
          }, [createTextVNode("（已满）")], 64))])]), renderCache[46] || (renderCache[46] = createElementVNode("div", {
            class: "period-check"
          }, [createElementVNode("svg", {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            "stroke-width": "3"
          }, [createElementVNode("polyline", {
            points: "20 6 9 17 4 12"
          })])], -1))], 2))), 128))])]), createElementVNode("div", modalActionsProps_2, [createElementVNode("button", {
            class: "action-btn cancel",
            onClick: onClick_3
          }, "取消"), createElementVNode("button", {
            class: "action-btn confirm",
            disabled: timePeriodIdsFilter.value.length === 0 || isNumValue_6.value,
            onClick: onClick_7
          }, toDisplayString(isNumValue_6.value ? "提交中..." : `投稿到 ${timePeriodIdsFilter.value.length} 个时段`), 9, disabledProps_2)])], 64)) : createCommentVNode("", !0)])) : createCommentVNode("", !0)]),
          _: 1
        })])) : createCommentVNode("", !0)]),
        _: 1
      })]));
    }
  }),
  Lt = applyScopeId(qt, [["__scopeId", "data-v-36d6b317"]]);

export { Lt }
export default Lt
</script>
