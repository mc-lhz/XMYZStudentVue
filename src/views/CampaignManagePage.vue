<script>
/**
 * CampaignManagePage —— 逆向还原组件
 * 来源 chunk: CampaignManagePage-CIstESeP.js
 * 路由: /admin/campaigns   name=admin-campaigns   层级=2   需登录=是
 * 职责: 活动管理
 * 说明: 保留原编译后的 render 函数（真实 Vue3 运行时 API 调用）。
 *       转写为 template 风险极高且无法保证与原始 DOM/动画 100% 一致，
 *       故按还原规范保留 render 并标注；setup 业务逻辑为原产物逐句还原。
 */
/*!
 * 页面模块：活动管理（CampaignManagePage）
 * 路由：/admin/campaigns   name=admin-campaigns   层级=2   需登录=是
 * 功能：登录后的「活动管理」页面，承载该业务模块的视图与交互逻辑。
 * 来源：assets/CampaignManagePage-CIstESeP.js    站点：https://xmyzstudent.com/    日期：2026-07-21
 */
/* 导入：应用入口模块 —— Vue 运行时渲染辅助 / 全局状态(useUserStore) / 路由(useRouter) / Toast(useToast) 等 */
import { defineComponent, useUserStore, ref, watch, onMounted, useToast, useRouter, createElementBlock, createVNode, createElementVNode, createTextVNode, Fragment, createStaticVNode, renderList, withCtx, Transition, toDisplayString, createCommentVNode, normalizeClass, withModifiers, withDirectives, vModelText, deepDirectiveOptions, deepWatchOptions, openBlock, applyScopeId } from "@/shared/runtime";
/* 导入：本地模块 campaign（站点内功能模块） */
import { getCampaigns as getCampaigns, getCampaignsById as getCampaignsById, createAdminCampaigns as createAdminCampaigns, updateAdminCampaigns as updateAdminCampaigns, activateAdminCampaigns as activateAdminCampaigns, closeAdminCampaigns as closeAdminCampaigns, stageOperationAdminCampaigns as stageOperationAdminCampaigns } from "@/api/campaign";
/* 导入：本地模块 dorm（站点内功能模块） */
import { getCampuses as getCampuses, getResourceTimePeriods as getResourceTimePeriods, getCampusesBuildingsById } from "@/api/dorm";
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
  emptyContainerProps = {
    key: 0,
    class: "empty-container"
  },
  campaignsListProps = {
    key: 1,
    class: "campaigns-list"
  },
  campaignInfoProps = {
    class: "campaign-info"
  },
  campaignHeaderProps = {
    class: "campaign-header"
  },
  campaignNameProps = {
    class: "campaign-name"
  },
  badgesProps = {
    class: "badges"
  },
  as = {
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
  campaignActionsProps = {
    class: "campaign-actions"
  },
  stageOperationsProps = {
    class: "stage-operations"
  },
  disabledclickProps = ["disabled", "onClick"],
  manageActionsProps = {
    class: "manage-actions"
  },
  disabledclickProps_2 = ["disabled", "onClick"],
  disabledclickProps_3 = ["disabled", "onClick"],
  disabledclickProps_4 = ["disabled", "onClick"],
  modalTitleProps = {
    class: "modal-title"
  },
  modalLoadingProps = {
    key: 0,
    class: "modal-loading"
  },
  formSectionProps = {
    class: "form-section"
  },
  formGroupProps = {
    class: "form-group"
  },
  formGroupProps_2 = {
    class: "form-group"
  },
  formGroupProps_3 = {
    class: "form-group"
  },
  valueProps = ["value"],
  formSectionProps_2 = {
    class: "form-section"
  },
  formGroupProps_4 = {
    class: "form-group"
  },
  selectionListProps = {
    class: "selection-list"
  },
  valueProps_2 = ["value"],
  selectionNameProps = {
    class: "selection-name"
  },
  selectionCodeProps = {
    class: "selection-code"
  },
  selectionEmptyProps = {
    key: 0,
    class: "selection-empty"
  },
  formGroupProps_5 = {
    class: "form-group"
  },
  selectionLoadingProps = {
    key: 0,
    class: "selection-loading"
  },
  selectionListProps_2 = {
    key: 1,
    class: "selection-list"
  },
  valueProps_3 = ["value"],
  selectionNameProps_2 = {
    class: "selection-name"
  },
  selectionCodeProps_2 = {
    class: "selection-code"
  },
  selectionEmptyProps_2 = {
    key: 0,
    class: "selection-empty"
  },
  selectionEmptyProps_3 = {
    key: 1,
    class: "selection-empty"
  },
  selectionActionsProps = {
    key: 2,
    class: "selection-actions"
  },
  formSectionProps_3 = {
    class: "form-section"
  },
  formGroupProps_6 = {
    class: "form-group"
  },
  formLabelProps = {
    class: "form-label checkbox-label disabled-checkbox"
  },
  stageHeaderProps = {
    class: "stage-header"
  },
  stageLabelProps = {
    class: "stage-label"
  },
  stageNumberProps = {
    class: "stage-number"
  },
  stageTypeProps = {
    class: "stage-type"
  },
  stageTimesProps = {
    class: "stage-times"
  },
  formGroupProps_7 = {
    class: "form-group"
  },
  updatemodelValueProps = ["onUpdate:modelValue"],
  formGroupProps_8 = {
    class: "form-group"
  },
  updatemodelValueProps_2 = ["onUpdate:modelValue"],
  stageExtraConfigProps = {
    key: 0,
    class: "stage-extra-config"
  },
  configRowProps = {
    class: "config-row"
  },
  formLabelProps_2 = {
    class: "form-label checkbox-label"
  },
  updatemodelValueProps_3 = ["onUpdate:modelValue"],
  configDetailsInnerProps = {
    class: "config-details-inner"
  },
  formRowProps = {
    class: "form-row"
  },
  formGroupProps_9 = {
    class: "form-group half"
  },
  updatemodelValueProps_4 = ["onUpdate:modelValue"],
  formRowProps_2 = {
    class: "form-row"
  },
  formGroupProps_10 = {
    class: "form-group half"
  },
  updatemodelValueProps_5 = ["onUpdate:modelValue"],
  formGroupProps_11 = {
    class: "form-group half"
  },
  updatemodelValueProps_6 = ["onUpdate:modelValue"],
  configRowProps_2 = {
    class: "config-row"
  },
  formLabelProps_3 = {
    class: "form-label checkbox-label"
  },
  updatemodelValueProps_7 = ["onUpdate:modelValue"],
  configDetailsInnerProps_2 = {
    class: "config-details-inner"
  },
  checkboxGroupProps = {
    class: "checkbox-group"
  },
  valueupdatemodelValueProps = ["value", "onUpdate:modelValue"],
  stageExtraConfigProps_2 = {
    key: 1,
    class: "stage-extra-config"
  },
  formRowProps_3 = {
    class: "form-row"
  },
  formGroupProps_12 = {
    class: "form-group half"
  },
  updatemodelValueProps_8 = ["onUpdate:modelValue"],
  configRowProps_3 = {
    class: "config-row"
  },
  formLabelProps_4 = {
    class: "form-label checkbox-label"
  },
  updatemodelValueProps_9 = ["onUpdate:modelValue"],
  configDetailsInnerProps_3 = {
    class: "config-details-inner"
  },
  formRowProps_4 = {
    class: "form-row"
  },
  formGroupProps_13 = {
    class: "form-group half"
  },
  updatemodelValueProps_10 = ["onUpdate:modelValue"],
  formRowProps_5 = {
    class: "form-row"
  },
  formGroupProps_14 = {
    class: "form-group half"
  },
  updatemodelValueProps_11 = ["onUpdate:modelValue"],
  formGroupProps_15 = {
    class: "form-group half"
  },
  updatemodelValueProps_12 = ["onUpdate:modelValue"],
  modalActionsProps = {
    class: "modal-actions"
  },
  disabledProps = ["disabled"],
  disabledProps_2 = ["disabled"],
  modalTitleProps_2 = {
    class: "modal-title"
  },
  modalDescProps = {
    class: "modal-desc"
  },
  modalActionsProps_2 = {
    class: "modal-actions"
  },
  disabledProps_3 = ["disabled"],
  disabledProps_4 = ["disabled"],
  Ft = defineComponent({
    __name: "CampaignManagePage",
    setup(seconds) {
      const useRouter1 = useRouter(),
        useUserStore1 = useUserStore(),
        useToast1 = useToast(),
        isNumValue = ref(!0),
        refVal2 = ref([]),
        refVal3 = ref([]),
        refVal4 = ref([]),
        refVal5 = ref([]),
        isNumValue_2 = ref(!1),
        isNumValue_3 = ref(!1),
        refVal8 = ref("create"),
        refVal9 = ref(null),
        disabledFilter = ref(!1),
        isNumValue_5 = ref(!1),
        list = [{
          value: "dormitory",
          label: "宿舍楼"
        }, {
          value: "bed",
          label: "床位号"
        }, {
          value: "student_id",
          label: "学号"
        }];
      function helperFn0() {
        return {
          has_limit: !0,
          limit_scope: "period",
          min_count: 1,
          max_count: 3
        };
      }
      const entryOptions = ref({
        title: "",
        description: "",
        campusId: null,
        timePeriodIds: [],
        buildingIds: [],
        globalConfig: {
          auto_stage_transition: !0
        },
        stages: [{
          stageType: "submission",
          stageName: "投稿阶段",
          startTime: "",
          endTime: "",
          description: "用户提交铃声歌曲",
          submissionRules: helperFn0(),
          require_user_info: !1,
          user_info_fields: []
        }, {
          stageType: "review",
          stageName: "审核阶段",
          startTime: "",
          endTime: "",
          description: "管理员审核投稿"
        }, {
          stageType: "voting",
          stageName: "投票阶段",
          startTime: "",
          endTime: "",
          description: "用户投票选择铃声",
          votingRules: {
            has_limit: !0,
            limit_scope: "period",
            min_count: 1,
            max_count: 1
          },
          voting_mode: "unified"
        }, {
          stageType: "result",
          stageName: "结果公示",
          startTime: "",
          endTime: "",
          description: "公示投票结果"
        }]
      });
      watch(() => entryOptions.value.campusId, async watchSource => {
        if (watchSource) {
          isNumValue_2.value = !0;
          try {
            const campusesBuildingsByIdResponse = await getCampusesBuildingsById(watchSource);
            campusesBuildingsByIdResponse.data.code === 200 && (refVal5.value = campusesBuildingsByIdResponse.data.data, refVal8.value === "create" && (entryOptions.value.buildingIds = []));
          } catch (value) {
            console.error("获取宿舍楼列表失败", value);
          } finally {
            isNumValue_2.value = !1;
          }
        } else refVal5.value = [], entryOptions.value.buildingIds = [];
      });
      const isNumValue_6 = ref(!1),
        entryOptions_2 = ref(null),
        disabledFilter_2 = ref(!1),
        obj = {
          pending: "待开始",
          active: "进行中",
          completed: "已完成",
          draft: "草稿",
          cancelled: "已取消",
          closed: "已关闭",
          archived: "已归档"
        },
        obj2 = {
          pending: "status-pending",
          active: "status-active",
          completed: "status-completed",
          draft: "status-draft",
          cancelled: "status-cancelled",
          closed: "status-closed",
          archived: "status-archived"
        },
        obj3 = {
          pending: "stage-pending",
          active: "stage-active",
          completed: "stage-completed"
        };
      function checkCondition(input_3) {
        return obj[input_3] || input_3;
      }
      function checkCondition_2(input_4) {
        return obj2[input_4] || "";
      }
      function checkCondition_3(currentStage_2) {
        return currentStage_2.currentStage ? {
          label: currentStage_2.currentStage.stageName,
          class: obj3[currentStage_2.currentStage.status] || "stage-pending"
        } : {
          label: "未开始",
          class: "stage-pending"
        };
      }
      function helperFn4(input_6) {
        return new Date(input_6).toLocaleDateString("zh-CN", {
          year: "numeric",
          month: "2-digit",
          day: "2-digit"
        });
      }
      function formatTime(seconds_2) {
        if (!seconds_2) return "";
        const date = new Date(seconds_2),
          timezoneOffset = date.getTimezoneOffset(),
          localValue_2 = Math.abs(Math.floor(timezoneOffset / 60)),
          localValue_3 = Math.abs(timezoneOffset % 60),
          text = `${timezoneOffset <= 0 ? "+" : "-"}${String(localValue_2).padStart(2, "0")}:${String(localValue_3).padStart(2, "0")}`,
          fullYear = date.getFullYear(),
          localValue_4 = String(date.getMonth() + 1).padStart(2, "0"),
          localValue_5 = String(date.getDate()).padStart(2, "0"),
          localValue_6 = String(date.getHours()).padStart(2, "0"),
          we = String(date.getMinutes()).padStart(2, "0"),
          localValue_7 = String(date.getSeconds()).padStart(2, "0");
        return `${fullYear}-${localValue_4}-${localValue_5}T${localValue_6}:${we}:${localValue_7}${text}`;
      }
      function formatTime_2(input_8) {
        if (!input_8) return "";
        const date = new Date(input_8),
          fullYear = date.getFullYear(),
          localValue_8 = String(date.getMonth() + 1).padStart(2, "0"),
          localValue_9 = String(date.getDate()).padStart(2, "0"),
          localValue_10 = String(date.getHours()).padStart(2, "0"),
          localValue_11 = String(date.getMinutes()).padStart(2, "0");
        return `${fullYear}-${localValue_8}-${localValue_9}T${localValue_10}:${localValue_11}`;
      }
      async function loadData() {
        try {
          const campusesResponse = await getCampuses();
          campusesResponse.data.code === 200 && (refVal3.value = campusesResponse.data.data);
        } catch (value_2) {
          console.error("获取校区列表失败", value_2);
        }
      }
      async function loadData_2() {
        try {
          const resourceTimePeriodsResponse = await getResourceTimePeriods();
          resourceTimePeriodsResponse.data.code === 200 && (refVal4.value = resourceTimePeriodsResponse.data.data);
        } catch (value_3) {
          console.error("获取时段列表失败", value_3);
        }
      }
      async function loadData_3() {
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
      function onClick_2() {
        refVal8.value = "create", refVal9.value = null, helperFn14(), isNumValue_3.value = !0;
      }
      function checkCondition_4(config_2) {
        const config = config_2.config;
        if (config_2.stageType === "submission") {
          const localValue_16 = config?.rules;
          return {
            submissionRules: localValue_16 ? {
              has_limit: localValue_16.has_limit,
              limit_scope: localValue_16.limit_scope || "period",
              min_count: localValue_16.min_count ?? null,
              max_count: localValue_16.max_count ?? null
            } : helperFn0(),
            require_user_info: config?.require_user_info || !1,
            user_info_fields: config?.user_info_fields || []
          };
        }
        if (config_2.stageType === "voting") {
          const localValue_17 = config?.rules;
          return {
            votingRules: localValue_17 ? {
              has_limit: localValue_17.has_limit,
              limit_scope: localValue_17.limit_scope || "period",
              min_count: localValue_17.min_count ?? null,
              max_count: localValue_17.max_count ?? null
            } : {
              has_limit: !0,
              limit_scope: "period",
              min_count: 1,
              max_count: 1
            },
            voting_mode: config?.voting_mode || "unified"
          };
        }
        return {};
      }
      async function loadData_4(item_3) {
        refVal8.value = "edit", refVal9.value = item_3, isNumValue_5.value = !0, isNumValue_3.value = !0;
        try {
          const campaignsByIdResponse = await getCampaignsById(item_3.id);
          if (campaignsByIdResponse.data.code !== 200) {
            useToast1.error(campaignsByIdResponse.data.message || "获取活动详情失败"), isNumValue_3.value = !1;
            return;
          }
          const data = campaignsByIdResponse.data.data;
          if (data.campus?.id) try {
            const campusesBuildingsByIdResponse_2 = await getCampusesBuildingsById(data.campus.id);
            campusesBuildingsByIdResponse_2.data.code === 200 && (refVal5.value = campusesBuildingsByIdResponse_2.data.data);
          } catch (value_4) {
            console.error("获取宿舍楼列表失败", value_4);
          }
          entryOptions.value = {
            title: data.title,
            description: data.description,
            campusId: data.campus?.id || null,
            timePeriodIds: data.timePeriods?.map(item_4 => item_4.id) || [],
            buildingIds: data.buildings?.map(item_5 => item_5.id) || [],
            globalConfig: {
              auto_stage_transition: data.globalConfig?.auto_stage_transition ?? !0
            },
            stages: data.stages?.map(stageType_2 => ({
              stageType: stageType_2.stageType,
              stageName: stageType_2.stageName,
              startTime: formatTime_2(stageType_2.startTime),
              endTime: stageType_2.endTime ? formatTime_2(stageType_2.endTime) : "",
              description: stageType_2.description || "",
              ...checkCondition_4(stageType_2)
            })) || helperFn13()
          };
        } catch {
          useToast1.error("获取活动详情失败"), isNumValue_3.value = !1;
        } finally {
          isNumValue_5.value = !1;
        }
      }
      function helperFn13() {
        return [{
          stageType: "submission",
          stageName: "投稿阶段",
          startTime: "",
          endTime: "",
          description: "用户提交铃声歌曲",
          submissionRules: helperFn0(),
          require_user_info: !1,
          user_info_fields: []
        }, {
          stageType: "review",
          stageName: "审核阶段",
          startTime: "",
          endTime: "",
          description: "管理员审核投稿"
        }, {
          stageType: "voting",
          stageName: "投票阶段",
          startTime: "",
          endTime: "",
          description: "用户投票选择铃声",
          votingRules: {
            has_limit: !0,
            limit_scope: "period",
            min_count: 1,
            max_count: 1
          },
          voting_mode: "unified"
        }, {
          stageType: "result",
          stageName: "结果公示",
          startTime: "",
          endTime: "",
          description: "公示投票结果"
        }];
      }
      function helperFn14() {
        entryOptions.value = {
          title: "",
          description: "",
          campusId: null,
          timePeriodIds: [],
          buildingIds: [],
          globalConfig: {
            auto_stage_transition: !1
          },
          stages: helperFn13()
        }, refVal5.value = [];
      }
      function onClick_3() {
        isNumValue_3.value = !1, refVal9.value = null;
      }
      function checkCondition_5(stageType_3) {
        if (stageType_3.stageType === "submission") {
          const obj1 = {};
          if (stageType_3.submissionRules) {
            const obj4 = {
              has_limit: stageType_3.submissionRules.has_limit
            };
            stageType_3.submissionRules.has_limit && (obj4.limit_scope = stageType_3.submissionRules.limit_scope, stageType_3.submissionRules.min_count !== null && (obj4.min_count = stageType_3.submissionRules.min_count), stageType_3.submissionRules.max_count !== null && (obj4.max_count = stageType_3.submissionRules.max_count)), obj1.rules = obj4;
          }
          return stageType_3.require_user_info && (obj1.require_user_info = !0, obj1.user_info_fields = stageType_3.user_info_fields || []), obj1;
        }
        if (stageType_3.stageType === "voting") {
          const obj1 = {};
          if (stageType_3.votingRules) {
            const obj4 = {
              has_limit: stageType_3.votingRules.has_limit
            };
            stageType_3.votingRules.has_limit && (obj4.limit_scope = stageType_3.votingRules.limit_scope, stageType_3.votingRules.min_count !== null && (obj4.min_count = stageType_3.votingRules.min_count), stageType_3.votingRules.max_count !== null && (obj4.max_count = stageType_3.votingRules.max_count)), obj1.rules = obj4;
          }
          return stageType_3.voting_mode && (obj1.voting_mode = stageType_3.voting_mode), obj1;
        }
        return {};
      }
      async function onClick_4() {
        if (!entryOptions.value.title.trim()) {
          useToast1.error("请填写活动标题");
          return;
        }
        if (!entryOptions.value.description.trim()) {
          useToast1.error("请填写活动描述");
          return;
        }
        if (!entryOptions.value.campusId) {
          useToast1.error("请选择校区");
          return;
        }
        if (entryOptions.value.timePeriodIds.length === 0) {
          useToast1.error("请选择至少一个铃声时段");
          return;
        }
        if (entryOptions.value.buildingIds.length === 0) {
          useToast1.error("请选择至少一栋宿舍楼");
          return;
        }
        for (const startTime_2 of entryOptions.value.stages) {
          if (!startTime_2.startTime || !startTime_2.endTime) {
            useToast1.error(`请填写${startTime_2.stageName}的时间`);
            return;
          }
          if (new Date(startTime_2.startTime) >= new Date(startTime_2.endTime)) {
            useToast1.error(`${startTime_2.stageName}的开始时间必须早于结束时间`);
            return;
          }
        }
        disabledFilter.value = !0;
        try {
          const stageTypeList = entryOptions.value.stages.map(item => ({
            stageType: item.stageType,
            stageName: item.stageName,
            startTime: formatTime(item.startTime),
            endTime: formatTime(item.endTime),
            description: item.description,
            config: checkCondition_5(item)
          }));
          if (refVal8.value === "create") {
            const obj1 = {
                title: entryOptions.value.title,
                description: entryOptions.value.description,
                campusId: entryOptions.value.campusId,
                timePeriodIds: entryOptions.value.timePeriodIds,
                buildingIds: entryOptions.value.buildingIds,
                globalConfig: entryOptions.value.globalConfig,
                stages: stageTypeList
              },
              adminCampaignsResponse = await createAdminCampaigns(obj1);
            adminCampaignsResponse.data.code === 200 ? (useToast1.success("活动创建成功"), onClick_3(), await loadData_3()) : useToast1.error(adminCampaignsResponse.data.message || "创建失败");
          } else if (refVal9.value) {
            const obj1 = {
                title: entryOptions.value.title,
                description: entryOptions.value.description,
                campusId: entryOptions.value.campusId,
                timePeriodIds: entryOptions.value.timePeriodIds,
                buildingIds: entryOptions.value.buildingIds,
                globalConfig: entryOptions.value.globalConfig,
                stages: stageTypeList
              },
              adminCampaignsResponse_2 = await updateAdminCampaigns(refVal9.value.id, obj1);
            adminCampaignsResponse_2.data.code === 200 ? (useToast1.success("活动更新成功"), onClick_3(), await loadData_3()) : useToast1.error(adminCampaignsResponse_2.data.message || "更新失败");
          }
        } catch {
          useToast1.error(refVal8.value === "create" ? "创建失败" : "更新失败");
        } finally {
          disabledFilter.value = !1;
        }
      }
      function helperFn19(entry, extra) {
        const activateOptionsEntry = {
          activate: {
            title: "开始活动",
            message: `确定要开始活动"${entry.title}"吗？活动将进入投稿阶段。`
          },
          close: {
            title: "关闭活动",
            message: `确定要关闭活动"${entry.title}"吗？关闭后活动将无法继续。`
          },
          next: {
            title: "进入下一阶段",
            message: `确定要将活动"${entry.title}"推进到下一阶段吗？`
          },
          previous: {
            title: "返回上一阶段",
            message: `确定要将活动"${entry.title}"返回到上一阶段吗？`
          }
        }[extra];
        entryOptions_2.value = {
          campaign: entry,
          type: extra,
          title: activateOptionsEntry.title,
          message: activateOptionsEntry.message
        }, isNumValue_6.value = !0;
      }
      async function onClick_5() {
        if (!entryOptions_2.value) return;
        disabledFilter_2.value = !0;
        const {
          campaign: localValue_26,
          type: localValue_27
        } = entryOptions_2.value;
        try {
          let activateAdminCampaignsResult;
          if (localValue_27 === "activate" ? activateAdminCampaignsResult = await activateAdminCampaigns(localValue_26.id) : localValue_27 === "close" ? activateAdminCampaignsResult = await closeAdminCampaigns(localValue_26.id) : activateAdminCampaignsResult = await stageOperationAdminCampaigns(localValue_26.id, {
            operation: localValue_27
          }), activateAdminCampaignsResult.data.code === 200) {
            const obj1 = {
              activate: "活动已开始",
              close: "活动已关闭",
              next: "已进入下一阶段",
              previous: "已返回上一阶段"
            };
            useToast1.success(obj1[localValue_27]), isNumValue_6.value = !1, entryOptions_2.value = null, await loadData_3();
          } else useToast1.error(activateAdminCampaignsResult.data.message || "操作失败");
        } catch {
          useToast1.error("操作失败");
        } finally {
          disabledFilter_2.value = !1;
        }
      }
      function onClick_6() {
        isNumValue_6.value = !1, entryOptions_2.value = null;
      }
      function checkCondition_6(status_2) {
        const list1 = [];
        if (status_2.status === "closed" || status_2.status === "completed" || status_2.status === "cancelled" || status_2.status === "archived") return list1;
        if (status_2.status === "pending" || status_2.status === "draft") return list1.push({
          label: "开始活动",
          operationType: "activate",
          btnType: "primary"
        }), list1;
        if (status_2.status === "active" && status_2.currentStage) {
          const stageType = status_2.currentStage.stageType;
          stageType !== "submission" && list1.push({
            label: "上一阶段",
            operationType: "previous",
            btnType: "secondary"
          }), stageType !== "result" && list1.push({
            label: "下一阶段",
            operationType: "next",
            btnType: "info"
          }), list1.push({
            label: "关闭活动",
            operationType: "close",
            btnType: "danger"
          });
        }
        return list1;
      }
      function checkCondition_7(status_3) {
        return status_3.status === "pending" || status_3.status === "draft";
      }
      function checkCondition_8(currentStage_3) {
        const localValue_30 = currentStage_3.currentStage?.stageType;
        return localValue_30 === "submission" || localValue_30 === "review";
      }
      function checkCondition_9(currentStage_4) {
        return currentStage_4.currentStage?.stageType === "submission" ? "查看投稿结果" : "审核";
      }
      function checkCondition_10(currentStage_5) {
        const localValue_31 = currentStage_5.currentStage?.stageType;
        return localValue_31 === "voting" || localValue_31 === "result";
      }
      function navigateTo(item_6) {
        useRouter1.push(`/admin/campaigns/${item_6.id}/review`);
      }
      function navigateTo_2(item_7) {
        useRouter1.push(`/admin/campaigns/${item_7.id}/results`);
      }
      return onMounted(async () => {
        if (!useUserStore1.isLoggedIn || !useUserStore1.canManageCampaigns) {
          useToast1.error("无权访问此页面"), useRouter1.push("/");
          return;
        }
        await Promise.all([loadData_3(), loadData(), loadData_2()]);
      }), /* 渲染函数：构建组件模板 DOM 结构 */(item_8, renderCache) => (openBlock(), createElementBlock("div", pageContainerProps, [createVNode(PageHeader, {
        "back-to": "/"
      }), createElementVNode("main", pageContentProps, [createElementVNode("div", contentContainerProps, [createElementVNode("div", breadcrumbWrapperProps, [createVNode(PageBreadcrumb)]), createElementVNode("div", {
        class: "page-header-section"
      }, [createElementVNode("div", {
        class: "header-main"
      }, [renderCache[11] || (renderCache[11] = createElementVNode("div", {
        class: "header-text"
      }, [createElementVNode("h1", {
        class: "page-title"
      }, "活动管理"), createElementVNode("p", {
        class: "page-subtitle"
      }, "管理铃声征集投票活动")], -1)), createElementVNode("button", {
        class: "action-button primary desktop-only",
        onClick: onClick_2
      }, [...(renderCache[10] || (renderCache[10] = [createElementVNode("svg", {
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        "stroke-width": "2"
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
      })], -1), createTextVNode(" 创建活动 ", -1)]))])])]), isNumValue.value ? (openBlock(), createElementBlock("div", loadingContainerProps, [...(renderCache[12] || (renderCache[12] = [createElementVNode("div", {
        class: "loading-spinner"
      }, null, -1), createElementVNode("p", null, "加载中...", -1)]))])) : (openBlock(), createElementBlock(Fragment, {
        key: 1
      }, [refVal2.value.length === 0 ? (openBlock(), createElementBlock("div", emptyContainerProps, [renderCache[13] || (renderCache[13] = createStaticVNode('<div class="empty-icon" data-v-cf66f48d><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" data-v-cf66f48d><path d="M9 18V5l12-2v13" data-v-cf66f48d></path><circle cx="6" cy="18" r="3" data-v-cf66f48d></circle><circle cx="18" cy="16" r="3" data-v-cf66f48d></circle></svg></div><h2 data-v-cf66f48d>暂无活动</h2><p data-v-cf66f48d>还没有创建任何活动</p>', 3)), createElementVNode("button", {
        class: "empty-action-btn",
        onClick: onClick_2
      }, "创建第一个活动")])) : (openBlock(), createElementBlock("div", campaignsListProps, [(openBlock(!0), createElementBlock(Fragment, null, renderList(refVal2.value, entry_2 => (openBlock(), createElementBlock("div", {
        key: entry_2.id,
        class: "campaign-card"
      }, [createElementVNode("div", campaignInfoProps, [createElementVNode("div", campaignHeaderProps, [createElementVNode("h3", campaignNameProps, toDisplayString(entry_2.title), 1), createElementVNode("div", badgesProps, [entry_2.currentStage ? (openBlock(), createElementBlock("span", {
        key: 0,
        class: normalizeClass(["stage-badge", checkCondition_3(entry_2).class])
      }, toDisplayString(checkCondition_3(entry_2).label), 3)) : createCommentVNode("", !0), createElementVNode("span", {
        class: normalizeClass(["status-badge", checkCondition_2(entry_2.status)])
      }, toDisplayString(checkCondition(entry_2.status)), 3)])]), createElementVNode("p", as, toDisplayString(entry_2.description), 1), createElementVNode("div", campaignMetaProps, [createElementVNode("span", metaItemProps, " 校区: " + toDisplayString(entry_2.campus?.name || "未设置"), 1), renderCache[14] || (renderCache[14] = createElementVNode("span", {
        class: "meta-divider"
      }, "|", -1)), createElementVNode("span", metaItemProps_2, toDisplayString(helperFn4(entry_2.createdAt)), 1)])]), createElementVNode("div", campaignActionsProps, [createElementVNode("div", stageOperationsProps, [(openBlock(!0), createElementBlock(Fragment, null, renderList(checkCondition_6(entry_2), operationType_2 => (openBlock(), createElementBlock("button", {
        key: operationType_2.operationType,
        class: normalizeClass(["action-btn", operationType_2.btnType]),
        disabled: disabledFilter_2.value,
        onClick: input_23 => helperFn19(entry_2, operationType_2.operationType)
      }, toDisplayString(operationType_2.label), 11, disabledclickProps))), 128))]), createElementVNode("div", manageActionsProps, [checkCondition_8(entry_2) ? (openBlock(), createElementBlock("button", {
        key: 0,
        class: "action-btn review",
        disabled: disabledFilter_2.value,
        onClick: input_24 => navigateTo(entry_2)
      }, toDisplayString(checkCondition_9(entry_2)), 9, disabledclickProps_2)) : createCommentVNode("", !0), checkCondition_10(entry_2) ? (openBlock(), createElementBlock("button", {
        key: 1,
        class: "action-btn results",
        disabled: disabledFilter_2.value,
        onClick: input_25 => navigateTo_2(entry_2)
      }, " 结果 ", 8, disabledclickProps_3)) : createCommentVNode("", !0), checkCondition_7(entry_2) ? (openBlock(), createElementBlock("button", {
        key: 2,
        class: "action-btn edit",
        disabled: disabledFilter_2.value,
        onClick: input_26 => loadData_4(entry_2)
      }, " 编辑 ", 8, disabledclickProps_4)) : createCommentVNode("", !0)])])]))), 128))]))], 64))])]), createVNode(PageFooter), createElementVNode("button", {
        class: "floating-create-btn mobile-only",
        onClick: onClick_2
      }, [...(renderCache[15] || (renderCache[15] = [createElementVNode("svg", {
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
      })], -1), createElementVNode("span", null, "创建活动", -1)]))]), createVNode(Transition, {
        name: "modal-fade"
      }, {
        default: withCtx(() => [isNumValue_3.value ? (openBlock(), createElementBlock("div", {
          key: 0,
          class: "modal-overlay",
          onClick: withModifiers(onClick_3, ["self"])
        }, [createVNode(Transition, {
          name: "modal-scale",
          appear: ""
        }, {
          default: withCtx(() => [isNumValue_3.value ? (openBlock(), createElementBlock("div", {
            key: 0,
            class: "modal-content modal-lg",
            onClick: renderCache[8] || (renderCache[8] = withModifiers(() => {}, ["stop"]))
          }, [createElementVNode("h3", modalTitleProps, toDisplayString(refVal8.value === "create" ? "创建活动" : "编辑活动"), 1), isNumValue_5.value ? (openBlock(), createElementBlock("div", modalLoadingProps, [...(renderCache[16] || (renderCache[16] = [createElementVNode("div", {
            class: "loading-spinner"
          }, null, -1), createElementVNode("p", null, "加载活动详情...", -1)]))])) : (openBlock(), createElementBlock(Fragment, {
            key: 1
          }, [createElementVNode("div", formSectionProps, [renderCache[21] || (renderCache[21] = createElementVNode("h4", {
            class: "form-section-title"
          }, "基本信息", -1)), createElementVNode("div", formGroupProps, [renderCache[17] || (renderCache[17] = createElementVNode("label", {
            class: "form-label"
          }, "活动标题 *", -1)), withDirectives(createElementVNode("input", {
            "onUpdate:modelValue": renderCache[0] || (renderCache[0] = input_27 => entryOptions.value.title = input_27),
            type: "text",
            class: "form-input",
            placeholder: "例如：2024秋季宿舍铃声征集",
            maxlength: "100"
          }, null, 512), [[vModelText, entryOptions.value.title]])]), createElementVNode("div", formGroupProps_2, [renderCache[18] || (renderCache[18] = createElementVNode("label", {
            class: "form-label"
          }, "活动描述 *", -1)), withDirectives(createElementVNode("textarea", {
            "onUpdate:modelValue": renderCache[1] || (renderCache[1] = input_28 => entryOptions.value.description = input_28),
            class: "form-textarea",
            placeholder: "描述活动内容和规则",
            maxlength: "500",
            rows: "3"
          }, null, 512), [[vModelText, entryOptions.value.description]])]), createElementVNode("div", formGroupProps_3, [renderCache[20] || (renderCache[20] = createElementVNode("label", {
            class: "form-label"
          }, "所属校区 *", -1)), withDirectives(createElementVNode("select", {
            "onUpdate:modelValue": renderCache[2] || (renderCache[2] = input_29 => entryOptions.value.campusId = input_29),
            class: "form-select"
          }, [renderCache[19] || (renderCache[19] = createElementVNode("option", {
            value: null,
            disabled: ""
          }, "请选择校区", -1)), (openBlock(!0), createElementBlock(Fragment, null, renderList(refVal3.value, listItem => (openBlock(), createElementBlock("option", {
            key: listItem.id,
            value: listItem.id
          }, toDisplayString(listItem.name), 9, valueProps))), 128))], 512), [[deepDirectiveOptions, entryOptions.value.campusId]])])]), createElementVNode("div", formSectionProps_2, [renderCache[27] || (renderCache[27] = createElementVNode("h4", {
            class: "form-section-title"
          }, "活动范围", -1)), createElementVNode("div", formGroupProps_4, [renderCache[22] || (renderCache[22] = createElementVNode("label", {
            class: "form-label"
          }, "铃声时段 *", -1)), renderCache[23] || (renderCache[23] = createElementVNode("p", {
            class: "form-hint"
          }, "选择本次活动包含的铃声时段", -1)), createElementVNode("div", selectionListProps, [(openBlock(!0), createElementBlock(Fragment, null, renderList(refVal4.value, code_2 => (openBlock(), createElementBlock("label", {
            key: code_2.id,
            class: normalizeClass(["selection-item", {
              selected: entryOptions.value.timePeriodIds.includes(code_2.id)
            }])
          }, [withDirectives(createElementVNode("input", {
            type: "checkbox",
            value: code_2.id,
            "onUpdate:modelValue": renderCache[3] || (renderCache[3] = input_30 => entryOptions.value.timePeriodIds = input_30),
            class: "selection-checkbox"
          }, null, 8, valueProps_2), [[deepWatchOptions, entryOptions.value.timePeriodIds]]), createElementVNode("span", selectionNameProps, toDisplayString(code_2.name), 1), createElementVNode("span", selectionCodeProps, toDisplayString(code_2.code), 1)], 2))), 128)), refVal4.value.length === 0 ? (openBlock(), createElementBlock("div", selectionEmptyProps, " 暂无铃声时段，请先在宿舍管理中创建 ")) : createCommentVNode("", !0)])]), createElementVNode("div", formGroupProps_5, [renderCache[25] || (renderCache[25] = createElementVNode("label", {
            class: "form-label"
          }, "宿舍楼 *", -1)), renderCache[26] || (renderCache[26] = createElementVNode("p", {
            class: "form-hint"
          }, "选择本次活动覆盖的宿舍楼（请先选择校区）", -1)), isNumValue_2.value ? (openBlock(), createElementBlock("div", selectionLoadingProps, [...(renderCache[24] || (renderCache[24] = [createElementVNode("div", {
            class: "loading-spinner-sm"
          }, null, -1), createElementVNode("span", null, "加载中...", -1)]))])) : (openBlock(), createElementBlock("div", selectionListProps_2, [(openBlock(!0), createElementBlock(Fragment, null, renderList(refVal5.value, code_3 => (openBlock(), createElementBlock("label", {
            key: code_3.id,
            class: normalizeClass(["selection-item", {
              selected: entryOptions.value.buildingIds.includes(code_3.id)
            }])
          }, [withDirectives(createElementVNode("input", {
            type: "checkbox",
            value: code_3.id,
            "onUpdate:modelValue": renderCache[4] || (renderCache[4] = input_31 => entryOptions.value.buildingIds = input_31),
            class: "selection-checkbox"
          }, null, 8, valueProps_3), [[deepWatchOptions, entryOptions.value.buildingIds]]), createElementVNode("span", selectionNameProps_2, toDisplayString(code_3.name), 1), createElementVNode("span", selectionCodeProps_2, toDisplayString(code_3.code), 1)], 2))), 128)), entryOptions.value.campusId ? refVal5.value.length === 0 ? (openBlock(), createElementBlock("div", selectionEmptyProps_3, " 该校区暂无宿舍楼 ")) : createCommentVNode("", !0) : (openBlock(), createElementBlock("div", selectionEmptyProps_2, " 请先选择校区 "))])), refVal5.value.length > 0 ? (openBlock(), createElementBlock("div", selectionActionsProps, [createElementVNode("button", {
            type: "button",
            class: "selection-action-btn",
            onClick: renderCache[5] || (renderCache[5] = item_9 => entryOptions.value.buildingIds = refVal5.value.map(item_2 => item_2.id))
          }, " 全选 "), createElementVNode("button", {
            type: "button",
            class: "selection-action-btn",
            onClick: renderCache[6] || (renderCache[6] = input_33 => entryOptions.value.buildingIds = [])
          }, " 取消全选 ")])) : createCommentVNode("", !0)])]), createElementVNode("div", formSectionProps_3, [renderCache[46] || (renderCache[46] = createElementVNode("h4", {
            class: "form-section-title"
          }, "阶段配置", -1)), createElementVNode("div", formGroupProps_6, [createElementVNode("label", formLabelProps, [withDirectives(createElementVNode("input", {
            "onUpdate:modelValue": renderCache[7] || (renderCache[7] = input_34 => entryOptions.value.globalConfig.auto_stage_transition = input_34),
            type: "checkbox",
            class: "form-checkbox",
            disabled: "",
            checked: ""
          }, null, 512), [[deepWatchOptions, entryOptions.value.globalConfig.auto_stage_transition]]), renderCache[28] || (renderCache[28] = createTextVNode(" 启用阶段自动转换 ", -1))]), renderCache[29] || (renderCache[29] = createElementVNode("p", {
            class: "form-hint"
          }, "阶段将在到达设定时间时自动转换到下一阶段（默认开启）", -1))]), (openBlock(!0), createElementBlock(Fragment, null, renderList(entryOptions.value.stages, (stageType_4, renderCache_2) => (openBlock(), createElementBlock("div", {
            key: stageType_4.stageType,
            class: "stage-config"
          }, [createElementVNode("div", stageHeaderProps, [createElementVNode("div", stageLabelProps, [createElementVNode("span", stageNumberProps, toDisplayString(renderCache_2 + 1), 1), createElementVNode("span", stageTypeProps, toDisplayString(stageType_4.stageName), 1)]), createElementVNode("div", stageTimesProps, [createElementVNode("div", formGroupProps_7, [renderCache[30] || (renderCache[30] = createElementVNode("label", {
            class: "form-label-sm"
          }, "开始时间", -1)), withDirectives(createElementVNode("input", {
            "onUpdate:modelValue": input_35 => stageType_4.startTime = input_35,
            type: "datetime-local",
            class: "form-input"
          }, null, 8, updatemodelValueProps), [[vModelText, stageType_4.startTime]])]), createElementVNode("div", formGroupProps_8, [renderCache[31] || (renderCache[31] = createElementVNode("label", {
            class: "form-label-sm"
          }, "结束时间", -1)), withDirectives(createElementVNode("input", {
            "onUpdate:modelValue": input_36 => stageType_4.endTime = input_36,
            type: "datetime-local",
            class: "form-input"
          }, null, 8, updatemodelValueProps_2), [[vModelText, stageType_4.endTime]])])])]), stageType_4.stageType === "submission" && stageType_4.submissionRules ? (openBlock(), createElementBlock("div", stageExtraConfigProps, [createElementVNode("div", configRowProps, [createElementVNode("label", formLabelProps_2, [withDirectives(createElementVNode("input", {
            "onUpdate:modelValue": input_37 => stageType_4.submissionRules.has_limit = input_37,
            type: "checkbox",
            class: "form-checkbox"
          }, null, 8, updatemodelValueProps_3), [[deepWatchOptions, stageType_4.submissionRules.has_limit]]), renderCache[32] || (renderCache[32] = createTextVNode(" 启用投稿数量限制 ", -1))])]), createElementVNode("div", {
            class: normalizeClass(["config-details", {
              expanded: stageType_4.submissionRules.has_limit
            }])
          }, [createElementVNode("div", configDetailsInnerProps, [createElementVNode("div", formRowProps, [createElementVNode("div", formGroupProps_9, [renderCache[34] || (renderCache[34] = createElementVNode("label", {
            class: "form-label-sm"
          }, "限制范围", -1)), withDirectives(createElementVNode("select", {
            "onUpdate:modelValue": input_38 => stageType_4.submissionRules.limit_scope = input_38,
            class: "form-select"
          }, [...(renderCache[33] || (renderCache[33] = [createElementVNode("option", {
            value: "period"
          }, "每个时段分别限制", -1), createElementVNode("option", {
            value: "activity"
          }, "整个活动总限制", -1)]))], 8, updatemodelValueProps_4), [[deepDirectiveOptions, stageType_4.submissionRules.limit_scope]])])]), createElementVNode("div", formRowProps_2, [createElementVNode("div", formGroupProps_10, [renderCache[35] || (renderCache[35] = createElementVNode("label", {
            class: "form-label-sm"
          }, "最少投稿数", -1)), withDirectives(createElementVNode("input", {
            "onUpdate:modelValue": input_39 => stageType_4.submissionRules.min_count = input_39,
            type: "number",
            class: "form-input",
            min: "0",
            placeholder: "不限"
          }, null, 8, updatemodelValueProps_5), [[vModelText, stageType_4.submissionRules.min_count, void 0, {
            number: !0
          }]])]), createElementVNode("div", formGroupProps_11, [renderCache[36] || (renderCache[36] = createElementVNode("label", {
            class: "form-label-sm"
          }, "最多投稿数", -1)), withDirectives(createElementVNode("input", {
            "onUpdate:modelValue": input_40 => stageType_4.submissionRules.max_count = input_40,
            type: "number",
            class: "form-input",
            min: "1",
            placeholder: "不限"
          }, null, 8, updatemodelValueProps_6), [[vModelText, stageType_4.submissionRules.max_count, void 0, {
            number: !0
          }]])])])])], 2), createElementVNode("div", configRowProps_2, [createElementVNode("label", formLabelProps_3, [withDirectives(createElementVNode("input", {
            "onUpdate:modelValue": input_41 => stageType_4.require_user_info = input_41,
            type: "checkbox",
            class: "form-checkbox"
          }, null, 8, updatemodelValueProps_7), [[deepWatchOptions, stageType_4.require_user_info]]), renderCache[37] || (renderCache[37] = createTextVNode(" 需要填写用户信息 ", -1))])]), createElementVNode("div", {
            class: normalizeClass(["config-details", {
              expanded: stageType_4.require_user_info
            }])
          }, [createElementVNode("div", configDetailsInnerProps_2, [renderCache[38] || (renderCache[38] = createElementVNode("label", {
            class: "form-label-sm"
          }, "选择需要的信息字段", -1)), createElementVNode("div", checkboxGroupProps, [(openBlock(), createElementBlock(Fragment, null, renderList(list, listItem_2 => createElementVNode("label", {
            key: listItem_2.value,
            class: "checkbox-item"
          }, [withDirectives(createElementVNode("input", {
            type: "checkbox",
            value: listItem_2.value,
            "onUpdate:modelValue": input_42 => stageType_4.user_info_fields = input_42,
            class: "form-checkbox"
          }, null, 8, valueupdatemodelValueProps), [[deepWatchOptions, stageType_4.user_info_fields]]), createTextVNode(" " + toDisplayString(listItem_2.label), 1)])), 64))])])], 2)])) : createCommentVNode("", !0), stageType_4.stageType === "voting" && stageType_4.votingRules ? (openBlock(), createElementBlock("div", stageExtraConfigProps_2, [createElementVNode("div", formRowProps_3, [createElementVNode("div", formGroupProps_12, [renderCache[40] || (renderCache[40] = createElementVNode("label", {
            class: "form-label-sm"
          }, "投票模式", -1)), withDirectives(createElementVNode("select", {
            "onUpdate:modelValue": input_43 => stageType_4.voting_mode = input_43,
            class: "form-select"
          }, [...(renderCache[39] || (renderCache[39] = [createElementVNode("option", {
            value: "unified"
          }, "统一投票（海沧校区）", -1), createElementVNode("option", {
            value: "per_building"
          }, "分宿舍投票（思明校区）", -1)]))], 8, updatemodelValueProps_8), [[deepDirectiveOptions, stageType_4.voting_mode]])])]), createElementVNode("div", configRowProps_3, [createElementVNode("label", formLabelProps_4, [withDirectives(createElementVNode("input", {
            "onUpdate:modelValue": input_44 => stageType_4.votingRules.has_limit = input_44,
            type: "checkbox",
            class: "form-checkbox"
          }, null, 8, updatemodelValueProps_9), [[deepWatchOptions, stageType_4.votingRules.has_limit]]), renderCache[41] || (renderCache[41] = createTextVNode(" 启用投票数量限制 ", -1))])]), createElementVNode("div", {
            class: normalizeClass(["config-details", {
              expanded: stageType_4.votingRules.has_limit
            }])
          }, [createElementVNode("div", configDetailsInnerProps_3, [createElementVNode("div", formRowProps_4, [createElementVNode("div", formGroupProps_13, [renderCache[43] || (renderCache[43] = createElementVNode("label", {
            class: "form-label-sm"
          }, "限制范围", -1)), withDirectives(createElementVNode("select", {
            "onUpdate:modelValue": input_45 => stageType_4.votingRules.limit_scope = input_45,
            class: "form-select"
          }, [...(renderCache[42] || (renderCache[42] = [createElementVNode("option", {
            value: "period"
          }, "每个时段分别限制", -1), createElementVNode("option", {
            value: "activity"
          }, "整个活动总限制", -1)]))], 8, updatemodelValueProps_10), [[deepDirectiveOptions, stageType_4.votingRules.limit_scope]])])]), createElementVNode("div", formRowProps_5, [createElementVNode("div", formGroupProps_14, [renderCache[44] || (renderCache[44] = createElementVNode("label", {
            class: "form-label-sm"
          }, "最少投票数", -1)), withDirectives(createElementVNode("input", {
            "onUpdate:modelValue": input_46 => stageType_4.votingRules.min_count = input_46,
            type: "number",
            class: "form-input",
            min: "0",
            placeholder: "不限"
          }, null, 8, updatemodelValueProps_11), [[vModelText, stageType_4.votingRules.min_count, void 0, {
            number: !0
          }]])]), createElementVNode("div", formGroupProps_15, [renderCache[45] || (renderCache[45] = createElementVNode("label", {
            class: "form-label-sm"
          }, "最多投票数", -1)), withDirectives(createElementVNode("input", {
            "onUpdate:modelValue": input_47 => stageType_4.votingRules.max_count = input_47,
            type: "number",
            class: "form-input",
            min: "1",
            placeholder: "不限"
          }, null, 8, updatemodelValueProps_12), [[vModelText, stageType_4.votingRules.max_count, void 0, {
            number: !0
          }]])])])])], 2)])) : createCommentVNode("", !0)]))), 128))]), createElementVNode("div", modalActionsProps, [createElementVNode("button", {
            class: "modal-btn cancel",
            onClick: onClick_3,
            disabled: disabledFilter.value
          }, "取消", 8, disabledProps), createElementVNode("button", {
            class: "modal-btn confirm",
            onClick: onClick_4,
            disabled: disabledFilter.value
          }, toDisplayString(disabledFilter.value ? "保存中..." : "保存"), 9, disabledProps_2)])], 64))])) : createCommentVNode("", !0)]),
          _: 1
        })])) : createCommentVNode("", !0)]),
        _: 1
      }), createVNode(Transition, {
        name: "modal-fade"
      }, {
        default: withCtx(() => [isNumValue_6.value ? (openBlock(), createElementBlock("div", {
          key: 0,
          class: "modal-overlay",
          onClick: withModifiers(onClick_6, ["self"])
        }, [createVNode(Transition, {
          name: "modal-scale",
          appear: ""
        }, {
          default: withCtx(() => [isNumValue_6.value ? (openBlock(), createElementBlock("div", {
            key: 0,
            class: "modal-content",
            onClick: renderCache[9] || (renderCache[9] = withModifiers(() => {}, ["stop"]))
          }, [createElementVNode("h3", modalTitleProps_2, toDisplayString(entryOptions_2.value?.title), 1), createElementVNode("p", modalDescProps, toDisplayString(entryOptions_2.value?.message), 1), createElementVNode("div", modalActionsProps_2, [createElementVNode("button", {
            class: "modal-btn cancel",
            onClick: onClick_6,
            disabled: disabledFilter_2.value
          }, "取消", 8, disabledProps_3), createElementVNode("button", {
            class: normalizeClass(["modal-btn confirm", {
              danger: entryOptions_2.value?.type === "close"
            }]),
            onClick: onClick_5,
            disabled: disabledFilter_2.value
          }, toDisplayString(disabledFilter_2.value ? "处理中..." : "确认"), 11, disabledProps_4)])])) : createCommentVNode("", !0)]),
          _: 1
        })])) : createCommentVNode("", !0)]),
        _: 1
      })]));
    }
  }),
  Gt = applyScopeId(Ft, [["__scopeId", "data-v-cf66f48d"]]);

export { Gt }
export default Gt
</script>
