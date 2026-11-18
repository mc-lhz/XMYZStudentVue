<script>
/**
 * DormManagePage —— 逆向还原组件
 * 来源 chunk: DormManagePage-C3ncVEQm.js
 * 路由: /admin/dorm   name=admin-dorm   层级=2   需登录=是
 * 职责: 宿舍管理
 * 说明: 保留原编译后的 render 函数（真实 Vue3 运行时 API 调用）。
 *       转写为 template 风险极高且无法保证与原始 DOM/动画 100% 一致，
 *       故按还原规范保留 render 并标注；setup 业务逻辑为原产物逐句还原。
 */
/*!
 * 页面模块：宿舍管理（DormManagePage）
 * 路由：/admin/dorm   name=admin-dorm   层级=2   需登录=是
 * 功能：登录后的「宿舍管理」页面，承载该业务模块的视图与交互逻辑。
 * 来源：assets/DormManagePage-C3ncVEQm.js    站点：https://xmyzstudent.com/    日期：2026-07-21
 */
/* 导入：应用入口模块 —— Vue 运行时渲染辅助 / 全局状态(useUserStore) / 路由(useRouter) / Toast(useToast) 等 */
import { defineComponent, useUserStore, ref, watch, onMounted, useToast, useRouter, createElementBlock, createVNode, createElementVNode, createStaticVNode, Fragment, normalizeClass, createCommentVNode, toDisplayString, createTextVNode, renderList, withCtx, Transition, withModifiers, withDirectives, vModelText, deepDirectiveOptions, openBlock, nextTick, applyScopeId } from "@/shared/runtime";
/* 导入：本地模块 dorm（站点内功能模块） */
import { getCampuses as getCampuses, getBuildings as getBuildings, getResourceTimePeriods as getResourceTimePeriods, createAdminCampuses as createAdminCampuses, updateAdminCampuses as updateAdminCampuses, deleteAdminCampuses as deleteAdminCampuses, createAdminBuildings as createAdminBuildings, updateAdminBuildings as updateAdminBuildings, deleteAdminBuildings as deleteAdminBuildings, getBuildingsTimePeriods as getBuildingsTimePeriods, deleteAdminBuildingsTimePeriods as deleteAdminBuildingsTimePeriods, createAdminBuildingsTimePeriods as createAdminBuildingsTimePeriods, createAdminResourceTimePeriods as createAdminResourceTimePeriods, updateAdminResourceTimePeriods as updateAdminResourceTimePeriods, deleteAdminResourceTimePeriods as deleteAdminResourceTimePeriods } from "@/api/dorm";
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
  statusTabsProps = {
    class: "status-tabs"
  },
  tabHeaderProps = {
    class: "tab-header"
  },
  tabCountProps = {
    class: "tab-count"
  },
  emptyContainerProps = {
    key: 0,
    class: "empty-container"
  },
  itemsListProps = {
    key: 1,
    class: "items-list"
  },
  itemInfoProps = {
    class: "item-info"
  },
  itemHeaderProps = {
    class: "item-header"
  },
  itemNameProps = {
    class: "item-name"
  },
  itemMetaProps = {
    class: "item-meta"
  },
  metaItemProps = {
    class: "meta-item"
  },
  metaItemProps_2 = {
    class: "meta-item"
  },
  itemActionsProps = {
    class: "item-actions"
  },
  clickProps = ["onClick"],
  clickProps_2 = ["onClick"],
  clickProps_3 = ["onClick"],
  tabHeaderProps_2 = {
    class: "tab-header"
  },
  tabCountProps_2 = {
    class: "tab-count"
  },
  emptyContainerProps_2 = {
    key: 0,
    class: "empty-container"
  },
  itemsListProps_2 = {
    key: 1,
    class: "items-list"
  },
  itemInfoProps_2 = {
    class: "item-info"
  },
  itemHeaderProps_2 = {
    class: "item-header"
  },
  itemNameProps_2 = {
    class: "item-name"
  },
  itemMetaProps_2 = {
    class: "item-meta"
  },
  metaItemProps_3 = {
    class: "meta-item"
  },
  metaItemProps_4 = {
    class: "meta-item"
  },
  metaItemProps_5 = {
    class: "meta-item"
  },
  itemActionsProps_2 = {
    class: "item-actions"
  },
  clickProps_4 = ["onClick"],
  clickProps_5 = ["onClick"],
  clickProps_6 = ["onClick"],
  clickProps_7 = ["onClick"],
  tabHeaderProps_3 = {
    class: "tab-header"
  },
  tabCountProps_3 = {
    class: "tab-count"
  },
  emptyContainerProps_3 = {
    key: 0,
    class: "empty-container"
  },
  itemsListProps_3 = {
    key: 1,
    class: "items-list"
  },
  itemInfoProps_3 = {
    class: "item-info"
  },
  as = {
    class: "item-header"
  },
  itemNameProps_3 = {
    class: "item-name"
  },
  itemDescProps = {
    key: 0,
    class: "item-desc"
  },
  itemMetaProps_3 = {
    class: "item-meta"
  },
  metaItemProps_6 = {
    class: "meta-item"
  },
  metaItemProps_7 = {
    class: "meta-item"
  },
  metaItemProps_8 = {
    class: "meta-item"
  },
  itemActionsProps_3 = {
    class: "item-actions"
  },
  clickProps_8 = ["onClick"],
  clickProps_9 = ["onClick"],
  clickProps_10 = ["onClick"],
  modalTitleProps = {
    class: "modal-title"
  },
  formGroupProps = {
    class: "form-group"
  },
  formGroupProps_2 = {
    class: "form-group"
  },
  modalActionsProps = {
    class: "modal-actions"
  },
  disabledProps = ["disabled"],
  disabledProps_2 = ["disabled"],
  modalTitleProps_2 = {
    class: "modal-title"
  },
  formGroupProps_3 = {
    class: "form-group"
  },
  valueProps = ["value"],
  formGroupProps_4 = {
    class: "form-group"
  },
  formGroupProps_5 = {
    class: "form-group"
  },
  modalActionsProps_2 = {
    class: "modal-actions"
  },
  disabledProps_3 = ["disabled"],
  disabledProps_4 = ["disabled"],
  modalTitleProps_3 = {
    class: "modal-title"
  },
  formGroupProps_6 = {
    class: "form-group"
  },
  formGroupProps_7 = {
    class: "form-group"
  },
  formGroupProps_8 = {
    class: "form-group"
  },
  formGroupProps_9 = {
    class: "form-group"
  },
  modalActionsProps_3 = {
    class: "modal-actions"
  },
  disabledProps_5 = ["disabled"],
  disabledProps_6 = ["disabled"],
  modalTitleProps_4 = {
    class: "modal-title"
  },
  modalLoadingProps = {
    key: 0,
    class: "modal-loading"
  },
  timePeriodListProps = {
    key: 1,
    class: "time-period-list"
  },
  clickProps_11 = ["onClick"],
  tpInfoProps = {
    class: "tp-info"
  },
  tpNameProps = {
    class: "tp-name"
  },
  tpCodeProps = {
    class: "tp-code"
  },
  tpCheckProps = {
    class: "tp-check"
  },
  staticProps0 = {
    key: 0,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    "stroke-width": "3"
  },
  modalDescProps = {
    class: "modal-desc"
  },
  modalActionsProps_4 = {
    class: "modal-actions"
  },
  disabledProps_7 = ["disabled"],
  disabledProps_8 = ["disabled"],
  modalDescProps_2 = {
    class: "modal-desc"
  },
  modalActionsProps_5 = {
    class: "modal-actions"
  },
  disabledProps_9 = ["disabled"],
  disabledProps_10 = ["disabled"],
  modalDescProps_3 = {
    class: "modal-desc"
  },
  modalActionsProps_6 = {
    class: "modal-actions"
  },
  disabledProps_11 = ["disabled"],
  disabledProps_12 = ["disabled"],
  at = defineComponent({
    __name: "DormManagePage",
    setup(item_4) {
      const useRouter1 = useRouter(),
        useUserStore1 = useUserStore(),
        useToast1 = useToast(),
        isNumValue = ref(!0),
        refVal2 = ref("campus"),
        list = ["campus", "building", "timePeriod"],
        refVal3 = ref(""),
        isNumValue_2 = ref(!1);
      watch(refVal2, (watchSource, extra) => {
        if (!extra) return;
        const matchedIndex = list.indexOf(extra),
          matchedIndex_2 = list.indexOf(watchSource);
        refVal3.value = matchedIndex_2 > matchedIndex ? "left" : "right", isNumValue_2.value = !0, nextTick(() => {
          setTimeout(() => {
            isNumValue_2.value = !1, refVal3.value = "";
          }, 300);
        });
      });
      const refVal5 = ref([]),
        isNumValue_3 = ref(!1),
        refVal7 = ref("create"),
        refVal8 = ref(null),
        codeOptions = ref({
          name: "",
          code: ""
        }),
        disabledFilter = ref(!1),
        isNumValue_5 = ref(!1),
        refVal12 = ref(null),
        disabledFilter_2 = ref(!1),
        refVal14 = ref([]),
        isNumValue_7 = ref(!1),
        refVal16 = ref("create"),
        refVal17 = ref(null),
        campusIdOptions = ref({
          campusId: 0,
          name: "",
          code: ""
        }),
        disabledFilter_3 = ref(!1),
        isNumValue_9 = ref(!1),
        refVal21 = ref(null),
        disabledFilter_4 = ref(!1),
        isNumValue_11 = ref(!1),
        refVal24 = ref(null),
        refVal25 = ref([]),
        isNumValue_12 = ref(!1),
        refVal27 = ref([]),
        isNumValue_13 = ref(!1),
        refVal29 = ref("create"),
        refVal30 = ref(null),
        codeOptions_2 = ref({
          name: "",
          code: "",
          description: "",
          sortOrder: 0
        }),
        disabledFilter_5 = ref(!1),
        isNumValue_15 = ref(!1),
        refVal34 = ref(null),
        disabledFilter_6 = ref(!1);
      async function loadData() {
        try {
          const campusesResponse = await getCampuses();
          campusesResponse.data.code === 200 ? refVal5.value = campusesResponse.data.data : useToast1.error(campusesResponse.data.message || "获取校区列表失败");
        } catch {
          useToast1.error("获取校区列表失败");
        }
      }
      async function loadData_2() {
        try {
          const buildingsResponse = await getBuildings();
          buildingsResponse.data.code === 200 ? refVal14.value = buildingsResponse.data.data : useToast1.error(buildingsResponse.data.message || "获取宿舍楼列表失败");
        } catch {
          useToast1.error("获取宿舍楼列表失败");
        }
      }
      async function loadData_3() {
        try {
          const resourceTimePeriodsResponse = await getResourceTimePeriods();
          resourceTimePeriodsResponse.data.code === 200 ? refVal27.value = resourceTimePeriodsResponse.data.data : useToast1.error(resourceTimePeriodsResponse.data.message || "获取铃声时段列表失败");
        } catch {
          useToast1.error("获取铃声时段列表失败");
        }
      }
      async function helperFn3() {
        isNumValue.value = !0;
        try {
          await Promise.all([loadData(), loadData_2(), loadData_3()]);
        } finally {
          isNumValue.value = !1;
        }
      }
      function onClick_2() {
        refVal7.value = "create", refVal8.value = null, codeOptions.value = {
          name: "",
          code: ""
        }, isNumValue_3.value = !0;
      }
      function helperFn5(code_2) {
        refVal7.value = "edit", refVal8.value = code_2, codeOptions.value = {
          name: code_2.name,
          code: code_2.code
        }, isNumValue_3.value = !0;
      }
      function onClick_3() {
        isNumValue_3.value = !1, refVal8.value = null;
      }
      async function onClick_4() {
        if (!codeOptions.value.name.trim() || !codeOptions.value.code.trim()) {
          useToast1.error("请填写完整信息");
          return;
        }
        disabledFilter.value = !0;
        try {
          if (refVal7.value === "create") {
            const adminCampusesResponse = await createAdminCampuses(codeOptions.value);
            adminCampusesResponse.data.code === 200 ? (useToast1.success("校区创建成功"), onClick_3(), await loadData()) : useToast1.error(adminCampusesResponse.data.message || "创建失败");
          } else if (refVal8.value) {
            const obj = {
                name: codeOptions.value.name,
                code: codeOptions.value.code
              },
              adminCampusesResponse_2 = await updateAdminCampuses(refVal8.value.id, obj);
            adminCampusesResponse_2.data.code === 200 ? (useToast1.success("校区更新成功"), onClick_3(), await loadData()) : useToast1.error(adminCampusesResponse_2.data.message || "更新失败");
          }
        } catch {
          useToast1.error(refVal7.value === "create" ? "创建失败" : "更新失败");
        } finally {
          disabledFilter.value = !1;
        }
      }
      async function loadData_4(status_2) {
        try {
          const adminCampusesResponse_3 = await updateAdminCampuses(status_2.id, {
            status: status_2.status === 1 ? 0 : 1
          });
          adminCampusesResponse_3.data.code === 200 ? (useToast1.success(status_2.status === 1 ? "已禁用" : "已启用"), await loadData()) : useToast1.error(adminCampusesResponse_3.data.message || "操作失败");
        } catch {
          useToast1.error("操作失败");
        }
      }
      function helperFn9(input_5) {
        refVal12.value = input_5, isNumValue_5.value = !0;
      }
      async function onClick_5() {
        if (refVal12.value) {
          disabledFilter_2.value = !0;
          try {
            const adminCampusesResponse_4 = await deleteAdminCampuses(refVal12.value.id);
            adminCampusesResponse_4.data.code === 200 ? (useToast1.success("校区已删除"), isNumValue_5.value = !1, refVal12.value = null, await loadData()) : useToast1.error(adminCampusesResponse_4.data.message || "删除失败");
          } catch {
            useToast1.error("删除失败");
          } finally {
            disabledFilter_2.value = !1;
          }
        }
      }
      function onClick_6() {
        isNumValue_5.value = !1, refVal12.value = null;
      }
      function onClick_7() {
        const localValue_10 = refVal5.value[0];
        if (!localValue_10) {
          useToast1.warning("请先创建校区");
          return;
        }
        refVal16.value = "create", refVal17.value = null, campusIdOptions.value = {
          campusId: localValue_10.id,
          name: "",
          code: ""
        }, isNumValue_7.value = !0;
      }
      function helperFn13(campusId_2) {
        refVal16.value = "edit", refVal17.value = campusId_2, campusIdOptions.value = {
          campusId: campusId_2.campusId,
          name: campusId_2.name,
          code: campusId_2.code
        }, isNumValue_7.value = !0;
      }
      function onClick_8() {
        isNumValue_7.value = !1, refVal17.value = null;
      }
      async function onClick_9() {
        if (!campusIdOptions.value.name.trim() || !campusIdOptions.value.code.trim()) {
          useToast1.error("请填写完整信息");
          return;
        }
        disabledFilter_3.value = !0;
        try {
          if (refVal16.value === "create") {
            const adminBuildingsResponse = await createAdminBuildings(campusIdOptions.value);
            adminBuildingsResponse.data.code === 200 ? (useToast1.success("宿舍楼创建成功"), onClick_8(), await loadData_2()) : useToast1.error(adminBuildingsResponse.data.message || "创建失败");
          } else if (refVal17.value) {
            const obj = {
                campusId: campusIdOptions.value.campusId,
                name: campusIdOptions.value.name,
                code: campusIdOptions.value.code
              },
              adminBuildingsResponse_2 = await updateAdminBuildings(refVal17.value.id, obj);
            adminBuildingsResponse_2.data.code === 200 ? (useToast1.success("宿舍楼更新成功"), onClick_8(), await loadData_2()) : useToast1.error(adminBuildingsResponse_2.data.message || "更新失败");
          }
        } catch {
          useToast1.error(refVal16.value === "create" ? "创建失败" : "更新失败");
        } finally {
          disabledFilter_3.value = !1;
        }
      }
      async function loadData_5(status_3) {
        try {
          const adminBuildingsResponse_3 = await updateAdminBuildings(status_3.id, {
            status: status_3.status === 1 ? 0 : 1
          });
          adminBuildingsResponse_3.data.code === 200 ? (useToast1.success(status_3.status === 1 ? "已禁用" : "已启用"), await loadData_2()) : useToast1.error(adminBuildingsResponse_3.data.message || "操作失败");
        } catch {
          useToast1.error("操作失败");
        }
      }
      function helperFn17(input_8) {
        refVal21.value = input_8, isNumValue_9.value = !0;
      }
      async function onClick_10() {
        if (refVal21.value) {
          disabledFilter_4.value = !0;
          try {
            const adminBuildingsResponse_4 = await deleteAdminBuildings(refVal21.value.id);
            adminBuildingsResponse_4.data.code === 200 ? (useToast1.success("宿舍楼已删除"), isNumValue_9.value = !1, refVal21.value = null, await loadData_2()) : useToast1.error(adminBuildingsResponse_4.data.message || "删除失败");
          } catch {
            useToast1.error("删除失败");
          } finally {
            disabledFilter_4.value = !1;
          }
        }
      }
      function onClick_11() {
        isNumValue_9.value = !1, refVal21.value = null;
      }
      async function loadData_6(item_5) {
        refVal24.value = item_5, isNumValue_12.value = !0, isNumValue_11.value = !0;
        try {
          const buildingsTimePeriodsResponse = await getBuildingsTimePeriods(item_5.id);
          buildingsTimePeriodsResponse.data.code === 200 ? refVal25.value = buildingsTimePeriodsResponse.data.data : useToast1.error(buildingsTimePeriodsResponse.data.message || "获取时段列表失败");
        } catch {
          useToast1.error("获取时段列表失败");
        } finally {
          isNumValue_12.value = !1;
        }
      }
      function onClick_12() {
        isNumValue_11.value = !1, refVal24.value = null, refVal25.value = [];
      }
      function checkCondition(item_6) {
        return refVal25.value.some(item => item.id === item_6);
      }
      async function loadData_7(item_7) {
        if (!refVal24.value) return;
        const checkConditionResult = checkCondition(item_7.id);
        try {
          if (checkConditionResult) {
            const adminBuildingsTimePeriodsResponse = await deleteAdminBuildingsTimePeriods({
              buildingId: refVal24.value.id,
              timePeriodId: item_7.id
            });
            adminBuildingsTimePeriodsResponse.data.code === 200 ? (useToast1.success("已移除时段"), refVal25.value = refVal25.value.filter(item_2 => item_2.id !== item_7.id)) : useToast1.error(adminBuildingsTimePeriodsResponse.data.message || "操作失败");
          } else {
            const adminBuildingsTimePeriodsResponse_2 = await createAdminBuildingsTimePeriods({
              buildingId: refVal24.value.id,
              timePeriodId: item_7.id
            });
            adminBuildingsTimePeriodsResponse_2.data.code === 200 ? (useToast1.success("已添加时段"), refVal25.value.push(item_7)) : useToast1.error(adminBuildingsTimePeriodsResponse_2.data.message || "操作失败");
          }
        } catch {
          useToast1.error("操作失败");
        }
      }
      function onClick_13() {
        refVal29.value = "create", refVal30.value = null, codeOptions_2.value = {
          name: "",
          code: "",
          description: "",
          sortOrder: 0
        }, isNumValue_13.value = !0;
      }
      function helperFn25(code_3) {
        refVal29.value = "edit", refVal30.value = code_3, codeOptions_2.value = {
          name: code_3.name,
          code: code_3.code,
          description: code_3.description || "",
          sortOrder: code_3.sortOrder
        }, isNumValue_13.value = !0;
      }
      function onClick_14() {
        isNumValue_13.value = !1, refVal30.value = null;
      }
      async function onClick_15() {
        if (!codeOptions_2.value.name.trim() || !codeOptions_2.value.code.trim()) {
          useToast1.error("请填写完整信息");
          return;
        }
        disabledFilter_5.value = !0;
        try {
          if (refVal29.value === "create") {
            const adminResourceTimePeriodsResponse = await createAdminResourceTimePeriods(codeOptions_2.value);
            adminResourceTimePeriodsResponse.data.code === 200 ? (useToast1.success("铃声时段创建成功"), onClick_14(), await loadData_3()) : useToast1.error(adminResourceTimePeriodsResponse.data.message || "创建失败");
          } else if (refVal30.value) {
            const obj = {
                name: codeOptions_2.value.name,
                code: codeOptions_2.value.code,
                description: codeOptions_2.value.description,
                sortOrder: codeOptions_2.value.sortOrder
              },
              adminResourceTimePeriodsResponse_2 = await updateAdminResourceTimePeriods(refVal30.value.id, obj);
            adminResourceTimePeriodsResponse_2.data.code === 200 ? (useToast1.success("铃声时段更新成功"), onClick_14(), await loadData_3()) : useToast1.error(adminResourceTimePeriodsResponse_2.data.message || "更新失败");
          }
        } catch {
          useToast1.error(refVal29.value === "create" ? "创建失败" : "更新失败");
        } finally {
          disabledFilter_5.value = !1;
        }
      }
      async function loadData_8(status_4) {
        try {
          const adminResourceTimePeriodsResponse_3 = await updateAdminResourceTimePeriods(status_4.id, {
            status: status_4.status === 1 ? 0 : 1
          });
          adminResourceTimePeriodsResponse_3.data.code === 200 ? (useToast1.success(status_4.status === 1 ? "已禁用" : "已启用"), await loadData_3()) : useToast1.error(adminResourceTimePeriodsResponse_3.data.message || "操作失败");
        } catch {
          useToast1.error("操作失败");
        }
      }
      function helperFn29(input_14) {
        refVal34.value = input_14, isNumValue_15.value = !0;
      }
      async function onClick_16() {
        if (refVal34.value) {
          disabledFilter_6.value = !0;
          try {
            const adminResourceTimePeriodsResponse_4 = await deleteAdminResourceTimePeriods(refVal34.value.id);
            adminResourceTimePeriodsResponse_4.data.code === 200 ? (useToast1.success("铃声时段已删除"), isNumValue_15.value = !1, refVal34.value = null, await loadData_3()) : useToast1.error(adminResourceTimePeriodsResponse_4.data.message || "删除失败");
          } catch {
            useToast1.error("删除失败");
          } finally {
            disabledFilter_6.value = !1;
          }
        }
      }
      function onClick_17() {
        isNumValue_15.value = !1, refVal34.value = null;
      }
      function checkCondition_2(input_15) {
        return input_15 === 1 ? {
          label: "启用",
          class: "status-enabled"
        } : {
          label: "禁用",
          class: "status-disabled"
        };
      }
      function helperFn33(input_16) {
        return new Date(input_16).toLocaleDateString("zh-CN", {
          year: "numeric",
          month: "2-digit",
          day: "2-digit"
        });
      }
      function checkCondition_3(item_8) {
        return refVal5.value.find(item_3 => item_3.id === item_8)?.name || "未知校区";
      }
      return onMounted(() => {
        if (!useUserStore1.isLoggedIn || !useUserStore1.canManageCampaigns) {
          useToast1.error("无权访问此页面"), useRouter1.push("/");
          return;
        }
        helperFn3();
      }), /* 渲染函数：构建组件模板 DOM 结构 */(item_9, renderCache) => (openBlock(), createElementBlock("div", pageContainerProps, [createVNode(PageHeader, {
        "back-to": "/"
      }), createElementVNode("main", pageContentProps, [createElementVNode("div", contentContainerProps, [createElementVNode("div", breadcrumbWrapperProps, [createVNode(PageBreadcrumb)]), renderCache[35] || (renderCache[35] = createStaticVNode('<div class="page-header-section" data-v-b1c9bdaf><div class="header-main" data-v-b1c9bdaf><div class="header-text" data-v-b1c9bdaf><h1 class="page-title" data-v-b1c9bdaf>宿舍管理</h1><p class="page-subtitle" data-v-b1c9bdaf>管理校区、宿舍楼和铃声时段</p></div></div></div>', 1)), isNumValue.value ? (openBlock(), createElementBlock("div", loadingContainerProps, [...(renderCache[19] || (renderCache[19] = [createElementVNode("div", {
        class: "loading-spinner"
      }, null, -1), createElementVNode("p", null, "加载中...", -1)]))])) : (openBlock(), createElementBlock(Fragment, {
        key: 1
      }, [createElementVNode("div", statusTabsProps, [createElementVNode("button", {
        class: normalizeClass(["status-tab", {
          active: refVal2.value === "campus"
        }]),
        onClick: renderCache[0] || (renderCache[0] = input_18 => refVal2.value = "campus")
      }, " 校区 ", 2), createElementVNode("button", {
        class: normalizeClass(["status-tab", {
          active: refVal2.value === "building"
        }]),
        onClick: renderCache[1] || (renderCache[1] = input_19 => refVal2.value = "building")
      }, " 宿舍楼 ", 2), createElementVNode("button", {
        class: normalizeClass(["status-tab", {
          active: refVal2.value === "timePeriod"
        }]),
        onClick: renderCache[2] || (renderCache[2] = input_20 => refVal2.value = "timePeriod")
      }, " 铃声时段 ", 2)]), createElementVNode("div", {
        class: normalizeClass(["content-slide-wrapper", {
          "slide-left": isNumValue_2.value && refVal3.value === "left",
          "slide-right": isNumValue_2.value && refVal3.value === "right"
        }])
      }, [refVal2.value === "campus" ? (openBlock(), createElementBlock(Fragment, {
        key: 0
      }, [createElementVNode("div", tabHeaderProps, [createElementVNode("span", tabCountProps, "共 " + toDisplayString(refVal5.value.length) + " 个校区", 1), createElementVNode("button", {
        class: "action-button primary",
        onClick: onClick_2
      }, [...(renderCache[20] || (renderCache[20] = [createElementVNode("svg", {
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
      })], -1), createTextVNode(" 添加校区 ", -1)]))])]), refVal5.value.length === 0 ? (openBlock(), createElementBlock("div", emptyContainerProps, [renderCache[21] || (renderCache[21] = createElementVNode("div", {
        class: "empty-icon"
      }, [createElementVNode("svg", {
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        "stroke-width": "1.5"
      }, [createElementVNode("path", {
        d: "M3 21h18M3 7v14M21 7v14M6 11h4M6 15h4M14 11h4M14 15h4M12 3l9 4H3l9-4z"
      })])], -1)), renderCache[22] || (renderCache[22] = createElementVNode("h2", null, "暂无校区", -1)), renderCache[23] || (renderCache[23] = createElementVNode("p", null, "还没有创建任何校区", -1)), createElementVNode("button", {
        class: "empty-action-btn",
        onClick: onClick_2
      }, "创建第一个校区")])) : (openBlock(), createElementBlock("div", itemsListProps, [(openBlock(!0), createElementBlock(Fragment, null, renderList(refVal5.value, status_5 => (openBlock(), createElementBlock("div", {
        key: status_5.id,
        class: "item-card"
      }, [createElementVNode("div", itemInfoProps, [createElementVNode("div", itemHeaderProps, [createElementVNode("h3", itemNameProps, toDisplayString(status_5.name), 1), createElementVNode("span", {
        class: normalizeClass(["status-badge", checkCondition_2(status_5.status).class])
      }, toDisplayString(checkCondition_2(status_5.status).label), 3)]), createElementVNode("div", itemMetaProps, [createElementVNode("span", metaItemProps, "代码: " + toDisplayString(status_5.code), 1), renderCache[24] || (renderCache[24] = createElementVNode("span", {
        class: "meta-divider"
      }, "·", -1)), createElementVNode("span", metaItemProps_2, toDisplayString(helperFn33(status_5.createdAt)), 1)])]), createElementVNode("div", itemActionsProps, [createElementVNode("button", {
        class: normalizeClass(["action-btn toggle", {
          "is-enabled": status_5.status === 1
        }]),
        onClick: input_21 => loadData_4(status_5)
      }, toDisplayString(status_5.status === 1 ? "禁用" : "启用"), 11, clickProps), createElementVNode("button", {
        class: "action-btn edit",
        onClick: input_22 => helperFn5(status_5)
      }, "编辑", 8, clickProps_2), createElementVNode("button", {
        class: "action-btn delete",
        onClick: input_23 => helperFn9(status_5)
      }, "删除", 8, clickProps_3)])]))), 128))]))], 64)) : createCommentVNode("", !0), refVal2.value === "building" ? (openBlock(), createElementBlock(Fragment, {
        key: 1
      }, [createElementVNode("div", tabHeaderProps_2, [createElementVNode("span", tabCountProps_2, "共 " + toDisplayString(refVal14.value.length) + " 栋宿舍楼", 1), createElementVNode("button", {
        class: "action-button primary",
        onClick: onClick_7
      }, [...(renderCache[25] || (renderCache[25] = [createElementVNode("svg", {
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
      })], -1), createTextVNode(" 添加宿舍楼 ", -1)]))])]), refVal14.value.length === 0 ? (openBlock(), createElementBlock("div", emptyContainerProps_2, [renderCache[26] || (renderCache[26] = createStaticVNode('<div class="empty-icon" data-v-b1c9bdaf><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" data-v-b1c9bdaf><rect x="4" y="2" width="16" height="20" rx="2" data-v-b1c9bdaf></rect><line x1="9" y1="7" x2="15" y2="7" data-v-b1c9bdaf></line><line x1="9" y1="11" x2="15" y2="11" data-v-b1c9bdaf></line><line x1="9" y1="15" x2="15" y2="15" data-v-b1c9bdaf></line></svg></div><h2 data-v-b1c9bdaf>暂无宿舍楼</h2>', 2)), createElementVNode("p", null, toDisplayString(refVal5.value.length === 0 ? "请先创建校区" : "还没有创建任何宿舍楼"), 1), refVal5.value.length > 0 ? (openBlock(), createElementBlock("button", {
        key: 0,
        class: "empty-action-btn",
        onClick: onClick_7
      }, " 创建第一栋宿舍楼 ")) : createCommentVNode("", !0)])) : (openBlock(), createElementBlock("div", itemsListProps_2, [(openBlock(!0), createElementBlock(Fragment, null, renderList(refVal14.value, status_6 => (openBlock(), createElementBlock("div", {
        key: status_6.id,
        class: "item-card"
      }, [createElementVNode("div", itemInfoProps_2, [createElementVNode("div", itemHeaderProps_2, [createElementVNode("h3", itemNameProps_2, toDisplayString(status_6.name), 1), createElementVNode("span", {
        class: normalizeClass(["status-badge", checkCondition_2(status_6.status).class])
      }, toDisplayString(checkCondition_2(status_6.status).label), 3)]), createElementVNode("div", itemMetaProps_2, [createElementVNode("span", metaItemProps_3, toDisplayString(checkCondition_3(status_6.campusId)), 1), renderCache[27] || (renderCache[27] = createElementVNode("span", {
        class: "meta-divider"
      }, "·", -1)), createElementVNode("span", metaItemProps_4, "代码: " + toDisplayString(status_6.code), 1), renderCache[28] || (renderCache[28] = createElementVNode("span", {
        class: "meta-divider"
      }, "·", -1)), createElementVNode("span", metaItemProps_5, toDisplayString(helperFn33(status_6.createdAt)), 1)])]), createElementVNode("div", itemActionsProps_2, [createElementVNode("button", {
        class: "action-btn link",
        onClick: input_24 => loadData_6(status_6)
      }, "时段", 8, clickProps_4), createElementVNode("button", {
        class: normalizeClass(["action-btn toggle", {
          "is-enabled": status_6.status === 1
        }]),
        onClick: input_25 => loadData_5(status_6)
      }, toDisplayString(status_6.status === 1 ? "禁用" : "启用"), 11, clickProps_5), createElementVNode("button", {
        class: "action-btn edit",
        onClick: input_26 => helperFn13(status_6)
      }, "编辑", 8, clickProps_6), createElementVNode("button", {
        class: "action-btn delete",
        onClick: input_27 => helperFn17(status_6)
      }, "删除", 8, clickProps_7)])]))), 128))]))], 64)) : createCommentVNode("", !0), refVal2.value === "timePeriod" ? (openBlock(), createElementBlock(Fragment, {
        key: 2
      }, [createElementVNode("div", tabHeaderProps_3, [createElementVNode("span", tabCountProps_3, "共 " + toDisplayString(refVal27.value.length) + " 个时段", 1), createElementVNode("button", {
        class: "action-button primary",
        onClick: onClick_13
      }, [...(renderCache[29] || (renderCache[29] = [createElementVNode("svg", {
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
      })], -1), createTextVNode(" 添加时段 ", -1)]))])]), refVal27.value.length === 0 ? (openBlock(), createElementBlock("div", emptyContainerProps_3, [renderCache[30] || (renderCache[30] = createElementVNode("div", {
        class: "empty-icon"
      }, [createElementVNode("svg", {
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        "stroke-width": "1.5"
      }, [createElementVNode("circle", {
        cx: "12",
        cy: "12",
        r: "10"
      }), createElementVNode("polyline", {
        points: "12 6 12 12 16 14"
      })])], -1)), renderCache[31] || (renderCache[31] = createElementVNode("h2", null, "暂无铃声时段", -1)), renderCache[32] || (renderCache[32] = createElementVNode("p", null, "还没有创建任何铃声时段", -1)), createElementVNode("button", {
        class: "empty-action-btn",
        onClick: onClick_13
      }, "创建第一个时段")])) : (openBlock(), createElementBlock("div", itemsListProps_3, [(openBlock(!0), createElementBlock(Fragment, null, renderList(refVal27.value, status_7 => (openBlock(), createElementBlock("div", {
        key: status_7.id,
        class: "item-card"
      }, [createElementVNode("div", itemInfoProps_3, [createElementVNode("div", as, [createElementVNode("h3", itemNameProps_3, toDisplayString(status_7.name), 1), createElementVNode("span", {
        class: normalizeClass(["status-badge", checkCondition_2(status_7.status).class])
      }, toDisplayString(checkCondition_2(status_7.status).label), 3)]), status_7.description ? (openBlock(), createElementBlock("p", itemDescProps, toDisplayString(status_7.description), 1)) : createCommentVNode("", !0), createElementVNode("div", itemMetaProps_3, [createElementVNode("span", metaItemProps_6, "代码: " + toDisplayString(status_7.code), 1), renderCache[33] || (renderCache[33] = createElementVNode("span", {
        class: "meta-divider"
      }, "·", -1)), createElementVNode("span", metaItemProps_7, "排序: " + toDisplayString(status_7.sortOrder), 1), renderCache[34] || (renderCache[34] = createElementVNode("span", {
        class: "meta-divider"
      }, "·", -1)), createElementVNode("span", metaItemProps_8, toDisplayString(helperFn33(status_7.createdAt)), 1)])]), createElementVNode("div", itemActionsProps_3, [createElementVNode("button", {
        class: normalizeClass(["action-btn toggle", {
          "is-enabled": status_7.status === 1
        }]),
        onClick: input_28 => loadData_8(status_7)
      }, toDisplayString(status_7.status === 1 ? "禁用" : "启用"), 11, clickProps_8), createElementVNode("button", {
        class: "action-btn edit",
        onClick: input_29 => helperFn25(status_7)
      }, "编辑", 8, clickProps_9), createElementVNode("button", {
        class: "action-btn delete",
        onClick: input_30 => helperFn29(status_7)
      }, "删除", 8, clickProps_10)])]))), 128))]))], 64)) : createCommentVNode("", !0)], 2)], 64))])]), createVNode(PageFooter), createVNode(Transition, {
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
            class: "modal-content",
            onClick: renderCache[5] || (renderCache[5] = withModifiers(() => {}, ["stop"]))
          }, [createElementVNode("h3", modalTitleProps, toDisplayString(refVal7.value === "create" ? "添加校区" : "编辑校区"), 1), createElementVNode("div", formGroupProps, [renderCache[36] || (renderCache[36] = createElementVNode("label", {
            class: "form-label"
          }, "校区名称", -1)), withDirectives(createElementVNode("input", {
            "onUpdate:modelValue": renderCache[3] || (renderCache[3] = input_31 => codeOptions.value.name = input_31),
            type: "text",
            class: "form-input",
            placeholder: "例如：南校区",
            maxlength: "50"
          }, null, 512), [[vModelText, codeOptions.value.name]])]), createElementVNode("div", formGroupProps_2, [renderCache[37] || (renderCache[37] = createElementVNode("label", {
            class: "form-label"
          }, "校区代码", -1)), withDirectives(createElementVNode("input", {
            "onUpdate:modelValue": renderCache[4] || (renderCache[4] = input_32 => codeOptions.value.code = input_32),
            type: "text",
            class: "form-input",
            placeholder: "例如：SOUTH",
            maxlength: "20"
          }, null, 512), [[vModelText, codeOptions.value.code]])]), createElementVNode("div", modalActionsProps, [createElementVNode("button", {
            class: "modal-btn cancel",
            onClick: onClick_3,
            disabled: disabledFilter.value
          }, "取消", 8, disabledProps), createElementVNode("button", {
            class: "modal-btn confirm",
            onClick: onClick_4,
            disabled: disabledFilter.value
          }, toDisplayString(disabledFilter.value ? "保存中..." : "保存"), 9, disabledProps_2)])])) : createCommentVNode("", !0)]),
          _: 1
        })])) : createCommentVNode("", !0)]),
        _: 1
      }), createVNode(Transition, {
        name: "modal-fade"
      }, {
        default: withCtx(() => [isNumValue_7.value ? (openBlock(), createElementBlock("div", {
          key: 0,
          class: "modal-overlay",
          onClick: withModifiers(onClick_8, ["self"])
        }, [createVNode(Transition, {
          name: "modal-scale",
          appear: ""
        }, {
          default: withCtx(() => [isNumValue_7.value ? (openBlock(), createElementBlock("div", {
            key: 0,
            class: "modal-content",
            onClick: renderCache[9] || (renderCache[9] = withModifiers(() => {}, ["stop"]))
          }, [createElementVNode("h3", modalTitleProps_2, toDisplayString(refVal16.value === "create" ? "添加宿舍楼" : "编辑宿舍楼"), 1), createElementVNode("div", formGroupProps_3, [renderCache[38] || (renderCache[38] = createElementVNode("label", {
            class: "form-label"
          }, "所属校区", -1)), withDirectives(createElementVNode("select", {
            "onUpdate:modelValue": renderCache[6] || (renderCache[6] = input_33 => campusIdOptions.value.campusId = input_33),
            class: "form-select"
          }, [(openBlock(!0), createElementBlock(Fragment, null, renderList(refVal5.value, listItem => (openBlock(), createElementBlock("option", {
            key: listItem.id,
            value: listItem.id
          }, toDisplayString(listItem.name), 9, valueProps))), 128))], 512), [[deepDirectiveOptions, campusIdOptions.value.campusId]])]), createElementVNode("div", formGroupProps_4, [renderCache[39] || (renderCache[39] = createElementVNode("label", {
            class: "form-label"
          }, "宿舍楼名称", -1)), withDirectives(createElementVNode("input", {
            "onUpdate:modelValue": renderCache[7] || (renderCache[7] = input_34 => campusIdOptions.value.name = input_34),
            type: "text",
            class: "form-input",
            placeholder: "例如：1号楼",
            maxlength: "50"
          }, null, 512), [[vModelText, campusIdOptions.value.name]])]), createElementVNode("div", formGroupProps_5, [renderCache[40] || (renderCache[40] = createElementVNode("label", {
            class: "form-label"
          }, "宿舍楼代码", -1)), withDirectives(createElementVNode("input", {
            "onUpdate:modelValue": renderCache[8] || (renderCache[8] = input_35 => campusIdOptions.value.code = input_35),
            type: "text",
            class: "form-input",
            placeholder: "例如：B1",
            maxlength: "20"
          }, null, 512), [[vModelText, campusIdOptions.value.code]])]), createElementVNode("div", modalActionsProps_2, [createElementVNode("button", {
            class: "modal-btn cancel",
            onClick: onClick_8,
            disabled: disabledFilter_3.value
          }, "取消", 8, disabledProps_3), createElementVNode("button", {
            class: "modal-btn confirm",
            onClick: onClick_9,
            disabled: disabledFilter_3.value
          }, toDisplayString(disabledFilter_3.value ? "保存中..." : "保存"), 9, disabledProps_4)])])) : createCommentVNode("", !0)]),
          _: 1
        })])) : createCommentVNode("", !0)]),
        _: 1
      }), createVNode(Transition, {
        name: "modal-fade"
      }, {
        default: withCtx(() => [isNumValue_13.value ? (openBlock(), createElementBlock("div", {
          key: 0,
          class: "modal-overlay",
          onClick: withModifiers(onClick_14, ["self"])
        }, [createVNode(Transition, {
          name: "modal-scale",
          appear: ""
        }, {
          default: withCtx(() => [isNumValue_13.value ? (openBlock(), createElementBlock("div", {
            key: 0,
            class: "modal-content",
            onClick: renderCache[14] || (renderCache[14] = withModifiers(() => {}, ["stop"]))
          }, [createElementVNode("h3", modalTitleProps_3, toDisplayString(refVal29.value === "create" ? "添加铃声时段" : "编辑铃声时段"), 1), createElementVNode("div", formGroupProps_6, [renderCache[41] || (renderCache[41] = createElementVNode("label", {
            class: "form-label"
          }, "时段名称", -1)), withDirectives(createElementVNode("input", {
            "onUpdate:modelValue": renderCache[10] || (renderCache[10] = input_36 => codeOptions_2.value.name = input_36),
            type: "text",
            class: "form-input",
            placeholder: "例如：起床铃",
            maxlength: "50"
          }, null, 512), [[vModelText, codeOptions_2.value.name]])]), createElementVNode("div", formGroupProps_7, [renderCache[42] || (renderCache[42] = createElementVNode("label", {
            class: "form-label"
          }, "时段代码", -1)), withDirectives(createElementVNode("input", {
            "onUpdate:modelValue": renderCache[11] || (renderCache[11] = input_37 => codeOptions_2.value.code = input_37),
            type: "text",
            class: "form-input",
            placeholder: "例如：WAKE_UP",
            maxlength: "20"
          }, null, 512), [[vModelText, codeOptions_2.value.code]])]), createElementVNode("div", formGroupProps_8, [renderCache[43] || (renderCache[43] = createElementVNode("label", {
            class: "form-label"
          }, "时段描述", -1)), withDirectives(createElementVNode("textarea", {
            "onUpdate:modelValue": renderCache[12] || (renderCache[12] = input_38 => codeOptions_2.value.description = input_38),
            class: "form-textarea",
            placeholder: "例如：早上起床铃声",
            maxlength: "200",
            rows: "3"
          }, null, 512), [[vModelText, codeOptions_2.value.description]])]), createElementVNode("div", formGroupProps_9, [renderCache[44] || (renderCache[44] = createElementVNode("label", {
            class: "form-label"
          }, "排序顺序", -1)), withDirectives(createElementVNode("input", {
            "onUpdate:modelValue": renderCache[13] || (renderCache[13] = input_39 => codeOptions_2.value.sortOrder = input_39),
            type: "number",
            class: "form-input",
            placeholder: "数值越小越靠前"
          }, null, 512), [[vModelText, codeOptions_2.value.sortOrder, void 0, {
            number: !0
          }]])]), createElementVNode("div", modalActionsProps_3, [createElementVNode("button", {
            class: "modal-btn cancel",
            onClick: onClick_14,
            disabled: disabledFilter_5.value
          }, "取消", 8, disabledProps_5), createElementVNode("button", {
            class: "modal-btn confirm",
            onClick: onClick_15,
            disabled: disabledFilter_5.value
          }, toDisplayString(disabledFilter_5.value ? "保存中..." : "保存"), 9, disabledProps_6)])])) : createCommentVNode("", !0)]),
          _: 1
        })])) : createCommentVNode("", !0)]),
        _: 1
      }), createVNode(Transition, {
        name: "modal-fade"
      }, {
        default: withCtx(() => [isNumValue_11.value ? (openBlock(), createElementBlock("div", {
          key: 0,
          class: "modal-overlay",
          onClick: withModifiers(onClick_12, ["self"])
        }, [createVNode(Transition, {
          name: "modal-scale",
          appear: ""
        }, {
          default: withCtx(() => [isNumValue_11.value ? (openBlock(), createElementBlock("div", {
            key: 0,
            class: "modal-content modal-lg",
            onClick: renderCache[15] || (renderCache[15] = withModifiers(() => {}, ["stop"]))
          }, [createElementVNode("h3", modalTitleProps_4, "管理铃声时段 - " + toDisplayString(refVal24.value?.name), 1), renderCache[47] || (renderCache[47] = createElementVNode("p", {
            class: "modal-subtitle"
          }, "选择该宿舍楼适用的铃声时段", -1)), isNumValue_12.value ? (openBlock(), createElementBlock("div", modalLoadingProps, [...(renderCache[45] || (renderCache[45] = [createElementVNode("div", {
            class: "loading-spinner"
          }, null, -1), createElementVNode("p", null, "加载中...", -1)]))])) : (openBlock(), createElementBlock("div", timePeriodListProps, [(openBlock(!0), createElementBlock(Fragment, null, renderList(refVal27.value, code_4 => (openBlock(), createElementBlock("div", {
            key: code_4.id,
            class: normalizeClass(["time-period-item", {
              "is-linked": checkCondition(code_4.id)
            }]),
            onClick: input_40 => loadData_7(code_4)
          }, [createElementVNode("div", tpInfoProps, [createElementVNode("span", tpNameProps, toDisplayString(code_4.name), 1), createElementVNode("span", tpCodeProps, toDisplayString(code_4.code), 1)]), createElementVNode("div", tpCheckProps, [checkCondition(code_4.id) ? (openBlock(), createElementBlock("svg", staticProps0, [...(renderCache[46] || (renderCache[46] = [createElementVNode("polyline", {
            points: "20 6 9 17 4 12"
          }, null, -1)]))])) : createCommentVNode("", !0)])], 10, clickProps_11))), 128))])), createElementVNode("div", {
            class: "modal-actions"
          }, [createElementVNode("button", {
            class: "modal-btn cancel",
            onClick: onClick_12
          }, "完成")])])) : createCommentVNode("", !0)]),
          _: 1
        })])) : createCommentVNode("", !0)]),
        _: 1
      }), createVNode(Transition, {
        name: "modal-fade"
      }, {
        default: withCtx(() => [isNumValue_5.value ? (openBlock(), createElementBlock("div", {
          key: 0,
          class: "modal-overlay",
          onClick: withModifiers(onClick_6, ["self"])
        }, [createVNode(Transition, {
          name: "modal-scale",
          appear: ""
        }, {
          default: withCtx(() => [isNumValue_5.value ? (openBlock(), createElementBlock("div", {
            key: 0,
            class: "modal-content",
            onClick: renderCache[16] || (renderCache[16] = withModifiers(() => {}, ["stop"]))
          }, [renderCache[48] || (renderCache[48] = createElementVNode("h3", {
            class: "modal-title"
          }, "确认删除", -1)), createElementVNode("p", modalDescProps, ' 确定要删除校区"' + toDisplayString(refVal12.value?.name) + '"吗？此操作不可撤销。 ', 1), createElementVNode("div", modalActionsProps_4, [createElementVNode("button", {
            class: "modal-btn cancel",
            onClick: onClick_6,
            disabled: disabledFilter_2.value
          }, "取消", 8, disabledProps_7), createElementVNode("button", {
            class: "modal-btn confirm danger",
            onClick: onClick_5,
            disabled: disabledFilter_2.value
          }, toDisplayString(disabledFilter_2.value ? "删除中..." : "确认删除"), 9, disabledProps_8)])])) : createCommentVNode("", !0)]),
          _: 1
        })])) : createCommentVNode("", !0)]),
        _: 1
      }), createVNode(Transition, {
        name: "modal-fade"
      }, {
        default: withCtx(() => [isNumValue_9.value ? (openBlock(), createElementBlock("div", {
          key: 0,
          class: "modal-overlay",
          onClick: withModifiers(onClick_11, ["self"])
        }, [createVNode(Transition, {
          name: "modal-scale",
          appear: ""
        }, {
          default: withCtx(() => [isNumValue_9.value ? (openBlock(), createElementBlock("div", {
            key: 0,
            class: "modal-content",
            onClick: renderCache[17] || (renderCache[17] = withModifiers(() => {}, ["stop"]))
          }, [renderCache[49] || (renderCache[49] = createElementVNode("h3", {
            class: "modal-title"
          }, "确认删除", -1)), createElementVNode("p", modalDescProps_2, ' 确定要删除宿舍楼"' + toDisplayString(refVal21.value?.name) + '"吗？此操作不可撤销。 ', 1), createElementVNode("div", modalActionsProps_5, [createElementVNode("button", {
            class: "modal-btn cancel",
            onClick: onClick_11,
            disabled: disabledFilter_4.value
          }, "取消", 8, disabledProps_9), createElementVNode("button", {
            class: "modal-btn confirm danger",
            onClick: onClick_10,
            disabled: disabledFilter_4.value
          }, toDisplayString(disabledFilter_4.value ? "删除中..." : "确认删除"), 9, disabledProps_10)])])) : createCommentVNode("", !0)]),
          _: 1
        })])) : createCommentVNode("", !0)]),
        _: 1
      }), createVNode(Transition, {
        name: "modal-fade"
      }, {
        default: withCtx(() => [isNumValue_15.value ? (openBlock(), createElementBlock("div", {
          key: 0,
          class: "modal-overlay",
          onClick: withModifiers(onClick_17, ["self"])
        }, [createVNode(Transition, {
          name: "modal-scale",
          appear: ""
        }, {
          default: withCtx(() => [isNumValue_15.value ? (openBlock(), createElementBlock("div", {
            key: 0,
            class: "modal-content",
            onClick: renderCache[18] || (renderCache[18] = withModifiers(() => {}, ["stop"]))
          }, [renderCache[50] || (renderCache[50] = createElementVNode("h3", {
            class: "modal-title"
          }, "确认删除", -1)), createElementVNode("p", modalDescProps_3, ' 确定要删除铃声时段"' + toDisplayString(refVal34.value?.name) + '"吗？此操作不可撤销。 ', 1), createElementVNode("div", modalActionsProps_6, [createElementVNode("button", {
            class: "modal-btn cancel",
            onClick: onClick_17,
            disabled: disabledFilter_6.value
          }, "取消", 8, disabledProps_11), createElementVNode("button", {
            class: "modal-btn confirm danger",
            onClick: onClick_16,
            disabled: disabledFilter_6.value
          }, toDisplayString(disabledFilter_6.value ? "删除中..." : "确认删除"), 9, disabledProps_12)])])) : createCommentVNode("", !0)]),
          _: 1
        })])) : createCommentVNode("", !0)]),
        _: 1
      })]));
    }
  }),
  dt = applyScopeId(at, [["__scopeId", "data-v-b1c9bdaf"]]);

export { dt }
export default dt
</script>
