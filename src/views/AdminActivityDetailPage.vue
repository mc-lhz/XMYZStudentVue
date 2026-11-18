<script>
/**
 * AdminActivityDetailPage —— 逆向还原组件
 * 来源 chunk: AdminActivityDetailPage-BCWS0ItI.js
 * 路由: /admin/tickets/new   name=admin-tickets-new   层级=3   需登录=是
 * 职责: 创建活动
 * 说明: 保留原编译后的 render 函数（真实 Vue3 运行时 API 调用）。
 *       转写为 template 风险极高且无法保证与原始 DOM/动画 100% 一致，
 *       故按还原规范保留 render 并标注；setup 业务逻辑为原产物逐句还原。
 */
/*!
 * 页面模块：创建活动（AdminActivityDetailPage）
 * 路由：/admin/tickets/new   name=admin-tickets-new   层级=3   需登录=是
 * 功能：登录后的「创建活动」页面，承载该业务模块的视图与交互逻辑。
 * 来源：assets/AdminActivityDetailPage-BCWS0ItI.js    站点：https://xmyzstudent.com/    日期：2026-07-21
 */
/* 导入：应用入口模块 —— Vue 运行时渲染辅助 / 全局状态(useUserStore) / 路由(useRouter) / Toast(useToast) 等 */
import { defineComponent, useUserStore, computed, useRoute, ref, onMounted, useToast, useRouter, watch, createElementBlock, createVNode, createElementVNode, createCommentVNode, Fragment, toDisplayString, normalizeClass, createTextVNode, withDirectives, vModelText, createStaticVNode, deepWatchOptions, withCtx, TransitionGroup, renderList, unref, withModifiers, deepDirectiveOptions, directiveCreated, openBlock, applyScopeId } from "@/shared/runtime";
/* 导入：票务接口模块 —— 票据查询 / 抢票 / 核销 / 验票 / 管理审核 等语义化 API */
import { getAdminTicketActivitiesById as getAdminTicketActivity, getAdminTicketActivitiesStats as getAdminTicketActivityStats, createAdminTicketActivities as createAdminTicketActivity, updateAdminTicketActivities as updateAdminTicketActivity, createAdminTicketActivitiesStatus as setAdminTicketActivityStatus, updateAdminTicketSessions as updateAdminTicketSession, createAdminTicketActivitiesSessions as createAdminTicketSession, deleteAdminTicketActivities as deleteAdminTicketActivity, deleteAdminTicketSessions as deleteAdminTicketSession, exportAdminTicketActivity } from "@/api/ticket";
/* 导入：本地模块 file（站点内功能模块） */
import { uploadFiles as uploadFiles } from "@/api/file";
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
  pageHeaderSectionProps = {
    class: "page-header-section"
  },
  headerMainProps = {
    class: "header-main"
  },
  pageTitleProps = {
    class: "page-title"
  },
  pageSubtitleProps = {
    class: "page-subtitle"
  },
  headerStatusProps = {
    key: 0,
    class: "header-status"
  },
  mobileStatusBarProps = {
    key: 0,
    class: "mobile-status-bar"
  },
  statsSectionProps = {
    key: 1,
    class: "stats-section"
  },
  statsGridProps = {
    class: "stats-grid"
  },
  statCardProps = {
    class: "stat-card"
  },
  statValueProps = {
    class: "stat-value"
  },
  statCardProps_2 = {
    class: "stat-card"
  },
  statValueProps_2 = {
    class: "stat-value"
  },
  statCardProps_3 = {
    class: "stat-card"
  },
  statValueProps_3 = {
    class: "stat-value"
  },
  statCardProps_4 = {
    class: "stat-card"
  },
  statValueProps_4 = {
    class: "stat-value"
  },
  statsActionsProps = {
    class: "stats-actions"
  },
  disabledProps = ["disabled"],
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
  imagePreviewWrapperProps = {
    key: 0,
    class: "image-preview-wrapper"
  },
  srcProps = ["src"],
  imageActionsProps = {
    class: "image-actions"
  },
  disabledProps_2 = ["disabled"],
  uploadLoadingProps = {
    key: 0,
    class: "upload-loading"
  },
  formSectionProps_2 = {
    class: "form-section"
  },
  configGridProps = {
    class: "config-grid"
  },
  configItemProps = {
    class: "config-item"
  },
  configItemProps_2 = {
    class: "config-item"
  },
  configItemProps_3 = {
    class: "config-item"
  },
  formGroupProps_4 = {
    class: "form-group"
  },
  formSectionProps_3 = {
    class: "form-section"
  },
  sectionHeaderProps = {
    class: "section-header"
  },
  configToggleProps = {
    class: "config-toggle"
  },
  updatemodelValueProps = ["onUpdate:modelValue"],
  updatemodelValueProps_2 = ["onUpdate:modelValue"],
  valueProps = ["value"],
  fieldRequiredProps = {
    class: "field-required"
  },
  updatemodelValueProps_3 = ["onUpdate:modelValue"],
  clickProps = ["onClick"],
  formSectionProps_4 = {
    key: 2,
    class: "form-section"
  },
  emptySessionsProps = {
    key: 0,
    class: "empty-sessions"
  },
  sessionsListProps = {
    key: 1,
    class: "sessions-list"
  },
  sessionInfoProps = {
    class: "session-info"
  },
  sessionHeaderProps = {
    class: "session-header"
  },
  sessionNameProps = {
    class: "session-name"
  },
  sessionTimeProps = {
    class: "session-time"
  },
  sessionTicketsProps = {
    class: "session-tickets"
  },
  sessionActionsProps = {
    class: "session-actions"
  },
  clickProps_2 = ["onClick"],
  clickProps_3 = ["onClick"],
  actionSectionProps = {
    class: "action-section"
  },
  actionLeftProps = {
    class: "action-left"
  },
  actionRightProps = {
    class: "action-right"
  },
  disabledProps_3 = ["disabled"],
  modalContentProps = {
    class: "modal-content"
  },
  modalTitleProps = {
    class: "modal-title"
  },
  modalFormProps = {
    class: "modal-form"
  },
  formGroupProps_5 = {
    class: "form-group"
  },
  formGroupProps_6 = {
    class: "form-group"
  },
  formRowProps = {
    class: "form-row"
  },
  as = {
    class: "form-group"
  },
  formGroupProps_7 = {
    class: "form-group"
  },
  formGroupProps_8 = {
    class: "form-group"
  },
  modalActionsProps = {
    class: "modal-actions"
  },
  disabledProps_4 = ["disabled"],
  modalContentProps_2 = {
    class: "modal-content"
  },
  modalDescProps = {
    class: "modal-desc"
  },
  modalActionsProps_2 = {
    class: "modal-actions"
  },
  disabledProps_5 = ["disabled"],
  disabledProps_6 = ["disabled"],
  modalContentProps_3 = {
    class: "modal-content"
  },
  statusOptionsProps = {
    class: "status-options"
  },
  valueProps_2 = ["value"],
  statusOptionContentProps = {
    class: "status-option-content"
  },
  statusOptionLabelProps = {
    class: "status-option-label"
  },
  statusOptionDescProps = {
    class: "status-option-desc"
  },
  currentTagProps = {
    key: 0,
    class: "current-tag"
  },
  modalActionsProps_3 = {
    class: "modal-actions"
  },
  disabledProps_7 = ["disabled"],
  disabledProps_8 = ["disabled"],
  Ts = defineComponent({
    __name: "AdminActivityDetailPage",
    setup(item) {
      const useRouter1 = useRouter(),
        route = useRoute(),
        useUserStore1 = useUserStore(),
        useToast1 = useToast(),
        computedState = computed(() => !route.params.id || route.params.id === "new" || route.name === "admin-tickets-new"),
        computedState_2 = computed(() => computedState.value ? null : Number(route.params.id)),
        isNumValue = ref(!0),
        disabledFilter = ref(!1),
        description_2 = ref(null),
        totalTickets_2 = ref(null),
        descriptionOptions = ref({
          name: "",
          description: "",
          imageUrl: "",
          config: {
            require_campus_binding: !1,
            require_extra_info: !1,
            extra_info_fields: [],
            require_approval: !1,
            max_tickets_per_user: 1,
            auto_confirm_tickets: !0
          }
        }),
        isNumValue_3 = ref(!1),
        isNumValue_4 = ref(!1),
        id_2 = ref(null),
        descriptionOptions_2 = ref({
          name: "",
          description: "",
          startTime: "",
          endTime: "",
          totalTickets: 100
        }),
        isNumValue_5 = ref(!1),
        refVal11 = ref("activity"),
        refVal12 = ref(null),
        refVal13 = ref(""),
        disabledFilter_2 = ref(!1),
        disabledFilter_3 = ref(!1),
        refVal16 = ref(null),
        disabledFilter_4 = ref(!1),
        list = [{
          value: "text",
          label: "文本"
        }, {
          value: "number",
          label: "数字"
        }, {
          value: "email",
          label: "邮箱"
        }, {
          value: "phone",
          label: "手机号"
        }, {
          value: "textarea",
          label: "多行文本"
        }];
      /* 调用接口：获取单个活动管理详情、获取活动统计数据（异步请求） */
      async function loadData() {
        if (computedState.value) {
          isNumValue.value = !1;
          return;
        }
        try {
          const [localValue_2, localValue_3] = await Promise.all([getAdminTicketActivity(computedState_2.value), getAdminTicketActivityStats(computedState_2.value)]);
          if (localValue_2.data.code === 200) description_2.value = localValue_2.data.data, descriptionOptions.value.name = description_2.value.name, descriptionOptions.value.description = description_2.value.description || "", descriptionOptions.value.imageUrl = description_2.value.imageUrl || "", descriptionOptions.value.config = {
            ...description_2.value.config
          };else {
            useToast1.error(localValue_2.data.message || "获取活动详情失败"), useRouter1.push("/admin/tickets");
            return;
          }
          localValue_3.data.code === 200 && (totalTickets_2.value = localValue_3.data.data);
        } catch {
          useToast1.error("获取活动详情失败"), useRouter1.push("/admin/tickets");
        } finally {
          isNumValue.value = !1;
        }
      }
      /* 调用接口：创建票务活动、更新票务活动（异步请求） */
      async function onClick_2() {
        if (!descriptionOptions.value.name.trim()) {
          useToast1.error("请输入活动名称");
          return;
        }
        disabledFilter.value = !0;
        try {
          if (computedState.value) {
            const adminTicketActivity = await createAdminTicketActivity({
              name: descriptionOptions.value.name,
              description: descriptionOptions.value.description || void 0,
              imageUrl: descriptionOptions.value.imageUrl || void 0,
              config: descriptionOptions.value.config
            });
            adminTicketActivity.data.code === 200 ? (useToast1.success("活动创建成功"), useRouter1.replace(`/admin/tickets/${adminTicketActivity.data.data.id}`)) : useToast1.error(adminTicketActivity.data.message || "创建失败");
          } else {
            const adminTicketActivity = await updateAdminTicketActivity(computedState_2.value, {
              name: descriptionOptions.value.name,
              description: descriptionOptions.value.description || void 0,
              imageUrl: descriptionOptions.value.imageUrl || void 0,
              config: descriptionOptions.value.config
            });
            adminTicketActivity.data.code === 200 ? (useToast1.success("保存成功"), description_2.value = adminTicketActivity.data.data) : useToast1.error(adminTicketActivity.data.message || "保存失败");
          }
        } catch {
          useToast1.error("保存失败");
        } finally {
          disabledFilter.value = !1;
        }
      }
      const isNumValue_9 = ref(!1),
        disabledFilter_5 = ref(!1),
        status_2 = ref(null),
        list2 = [{
          value: "draft",
          label: "草稿",
          desc: "活动未发布，仅管理员可见"
        }, {
          value: "published",
          label: "已发布",
          desc: "活动已发布，用户可见但不可抢票"
        }, {
          value: "active",
          label: "进行中",
          desc: "活动进行中，用户可抢票"
        }, {
          value: "ended",
          label: "已结束",
          desc: "活动已结束，不可抢票"
        }, {
          value: "cancelled",
          label: "已取消",
          desc: "活动已取消"
        }];
      function onClick_3() {
        description_2.value && (status_2.value = description_2.value.status, isNumValue_9.value = !0);
      }
      /* 调用接口：设置活动状态（上/下线）（异步请求） */
      async function onClick_4() {
        if (!(!computedState_2.value || !status_2.value)) {
          disabledFilter_5.value = !0;
          try {
            const adminTicketActivityStatus = await setAdminTicketActivityStatus(computedState_2.value, status_2.value);
            adminTicketActivityStatus.data.code === 200 ? (useToast1.success("状态更新成功"), description_2.value = adminTicketActivityStatus.data.data, isNumValue_9.value = !1) : useToast1.error(adminTicketActivityStatus.data.message || "更新失败");
          } catch {
            useToast1.error("更新失败");
          } finally {
            disabledFilter_5.value = !1;
          }
        }
      }
      /* 调用接口：设置活动状态（上/下线）（异步请求） */
      async function loadData_2(input_2) {
        if (computedState_2.value) try {
          const adminTicketActivityStatus = await setAdminTicketActivityStatus(computedState_2.value, input_2);
          adminTicketActivityStatus.data.code === 200 ? (useToast1.success("状态更新成功"), description_2.value = adminTicketActivityStatus.data.data) : useToast1.error(adminTicketActivityStatus.data.message || "更新失败");
        } catch {
          useToast1.error("更新失败");
        }
      }
      function onClick_5() {
        isNumValue_4.value = !1, id_2.value = null, descriptionOptions_2.value = {
          name: "",
          description: "",
          startTime: "",
          endTime: "",
          totalTickets: 100
        }, isNumValue_3.value = !0;
      }
      function helperFn6(description_3) {
        isNumValue_4.value = !0, id_2.value = description_3.id, descriptionOptions_2.value = {
          name: description_3.name,
          description: description_3.description || "",
          startTime: helperFn7(description_3.startTime),
          endTime: helperFn7(description_3.endTime),
          totalTickets: description_3.totalTickets
        }, isNumValue_3.value = !0;
      }
      function helperFn7(input_4) {
        return new Date(input_4).toISOString().slice(0, 16);
      }
      /* 调用接口：更新活动场次、创建活动场次（异步请求） */
      async function onClick_6() {
        if (!descriptionOptions_2.value.name.trim()) {
          useToast1.error("请输入档期名称");
          return;
        }
        if (!descriptionOptions_2.value.startTime || !descriptionOptions_2.value.endTime) {
          useToast1.error("请选择开始和结束时间");
          return;
        }
        if (descriptionOptions_2.value.totalTickets < 1) {
          useToast1.error("票数至少为 1");
          return;
        }
        disabledFilter.value = !0;
        try {
          if (isNumValue_4.value && id_2.value) {
            const adminTicketSession = await updateAdminTicketSession(id_2.value, {
              name: descriptionOptions_2.value.name,
              description: descriptionOptions_2.value.description || void 0,
              startTime: descriptionOptions_2.value.startTime,
              endTime: descriptionOptions_2.value.endTime,
              totalTickets: descriptionOptions_2.value.totalTickets
            });
            adminTicketSession.data.code === 200 ? (useToast1.success("档期更新成功"), isNumValue_3.value = !1, loadData()) : useToast1.error(adminTicketSession.data.message || "更新失败");
          } else {
            const adminTicketSession = await createAdminTicketSession(computedState_2.value, {
              name: descriptionOptions_2.value.name,
              description: descriptionOptions_2.value.description || void 0,
              startTime: descriptionOptions_2.value.startTime,
              endTime: descriptionOptions_2.value.endTime,
              totalTickets: descriptionOptions_2.value.totalTickets
            });
            adminTicketSession.data.code === 200 ? (useToast1.success("档期创建成功"), isNumValue_3.value = !1, loadData()) : useToast1.error(adminTicketSession.data.message || "创建失败");
          }
        } catch {
          useToast1.error("保存失败");
        } finally {
          disabledFilter.value = !1;
        }
      }
      function helperFn9(input_5, extra, param2) {
        refVal11.value = input_5, refVal12.value = extra, refVal13.value = param2, isNumValue_5.value = !0;
      }
      /* 调用接口：删除活动、删除活动场次（异步请求） */
      async function onClick_7() {
        if (refVal12.value) {
          disabledFilter_2.value = !0;
          try {
            if (refVal11.value === "activity") {
              const adminTicketActivity = await deleteAdminTicketActivity(refVal12.value);
              adminTicketActivity.data.code === 200 ? (useToast1.success("活动已删除"), useRouter1.push("/admin/tickets")) : useToast1.error(adminTicketActivity.data.message || "删除失败");
            } else {
              const adminTicketSession = await deleteAdminTicketSession(refVal12.value);
              adminTicketSession.data.code === 200 ? (useToast1.success("档期已删除"), isNumValue_5.value = !1, loadData()) : useToast1.error(adminTicketSession.data.message || "删除失败");
            }
          } catch {
            useToast1.error("删除失败");
          } finally {
            disabledFilter_2.value = !1;
          }
        }
      }
      function onClick_8() {
        descriptionOptions.value.config.extra_info_fields || (descriptionOptions.value.config.extra_info_fields = []), descriptionOptions.value.config.extra_info_fields.push({
          name: `field_${Date.now()}`,
          label: "",
          type: "text",
          required: !1
        });
      }
      function helperFn12(input_6) {
        descriptionOptions.value.config.extra_info_fields.splice(input_6, 1);
      }
      function onClick_9() {
        computedState_2.value && useRouter1.push(`/admin/tickets/${computedState_2.value}/review`);
      }
      /* 调用接口：导出活动数据（异步请求） */
      async function onClick_10() {
        if (!(disabledFilter_4.value || !computedState_2.value)) {
          disabledFilter_4.value = !0;
          try {
            const exportAdminTicketActivityResult = await exportAdminTicketActivity(computedState_2.value);
            exportAdminTicketActivityResult.success ? useToast1.success("导出成功") : useToast1.error(exportAdminTicketActivityResult.error || "导出失败，请稍后重试");
          } catch {
            useToast1.error("导出失败，请稍后重试");
          } finally {
            disabledFilter_4.value = !1;
          }
        }
      }
      function onClick_11() {
        refVal16.value?.click();
      }
      async function onChange_2(target_2) {
        const target = target_2.target,
          localValue_6 = target.files?.[0];
        if (localValue_6) {
          if (!localValue_6.type.startsWith("image/")) {
            useToast1.error("请选择图片文件");
            return;
          }
          if (localValue_6.size > 10 * 1024 * 1024) {
            useToast1.error("图片大小不能超过 10MB");
            return;
          }
          disabledFilter_3.value = !0;
          try {
            const filesResponse = await uploadFiles(localValue_6, "activity_image");
            filesResponse.data.code === 200 ? (descriptionOptions.value.imageUrl = filesResponse.data.data.fileUrl, useToast1.success("图片上传成功")) : useToast1.error(filesResponse.data.message || "上传失败");
          } catch {
            useToast1.error("上传失败，请重试");
          } finally {
            disabledFilter_3.value = !1, target.value = "";
          }
        }
      }
      function onClick_12() {
        descriptionOptions.value.imageUrl = "";
      }
      function checkCondition(label_2) {
        return {
          draft: {
            label: "草稿",
            class: "status-draft"
          },
          published: {
            label: "已发布",
            class: "status-published"
          },
          active: {
            label: "进行中",
            class: "status-active"
          },
          ended: {
            label: "已结束",
            class: "status-ended"
          },
          cancelled: {
            label: "已取消",
            class: "status-cancelled"
          },
          waiting: {
            label: "等待中",
            class: "status-waiting"
          }
        }[label_2] || {
          label: label_2,
          class: ""
        };
      }
      function formatValue(input_9) {
        return new Date(input_9).toLocaleString("zh-CN", {
          year: "numeric",
          month: "2-digit",
          day: "2-digit",
          hour: "2-digit",
          minute: "2-digit"
        });
      }
      return onMounted(() => {
        if (!useUserStore1.isLoggedIn || !useUserStore1.canManageTickets) {
          useToast1.error("无权访问此页面"), useRouter1.push("/");
          return;
        }
        loadData();
      }), watch(() => route.params.id, () => {
        route.path.includes("/admin/tickets/") && loadData();
      }), watch(() => descriptionOptions.value.config.require_approval, watchSource => {
        watchSource && (descriptionOptions.value.config.auto_confirm_tickets = !1);
      }), watch(() => descriptionOptions.value.config.auto_confirm_tickets, watchSource_2 => {
        watchSource_2 && (descriptionOptions.value.config.require_approval = !1);
      }), /* 渲染函数：构建组件模板 DOM 结构 */(renderContext, renderCache) => (openBlock(), createElementBlock("div", pageContainerProps, [createVNode(PageHeader, {
        "back-to": "/admin/tickets"
      }), createElementVNode("main", pageContentProps, [createElementVNode("div", contentContainerProps, [createElementVNode("div", breadcrumbWrapperProps, [createVNode(PageBreadcrumb)]), isNumValue.value ? (openBlock(), createElementBlock("div", loadingContainerProps, [...(renderCache[22] || (renderCache[22] = [createElementVNode("div", {
        class: "loading-spinner"
      }, null, -1), createElementVNode("p", null, "加载中...", -1)]))])) : (openBlock(), createElementBlock(Fragment, {
        key: 1
      }, [createElementVNode("div", pageHeaderSectionProps, [createElementVNode("div", headerMainProps, [createElementVNode("div", null, [createElementVNode("h1", pageTitleProps, toDisplayString(computedState.value ? "创建活动" : "编辑活动"), 1), createElementVNode("p", pageSubtitleProps, toDisplayString(computedState.value ? "填写活动信息" : description_2.value?.name), 1)]), !computedState.value && description_2.value ? (openBlock(), createElementBlock("div", headerStatusProps, [createElementVNode("button", {
        class: normalizeClass(["status-badge-btn", checkCondition(description_2.value.status).class]),
        onClick: onClick_3
      }, [createTextVNode(toDisplayString(checkCondition(description_2.value.status).label) + " ", 1), renderCache[23] || (renderCache[23] = createElementVNode("svg", {
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        "stroke-width": "2"
      }, [createElementVNode("polyline", {
        points: "6 9 12 15 18 9"
      })], -1))], 2)])) : createCommentVNode("", !0)])]), !computedState.value && description_2.value ? (openBlock(), createElementBlock("div", mobileStatusBarProps, [renderCache[25] || (renderCache[25] = createElementVNode("span", {
        class: "mobile-status-label"
      }, "活动状态", -1)), createElementVNode("button", {
        class: normalizeClass(["status-badge-btn", checkCondition(description_2.value.status).class]),
        onClick: onClick_3
      }, [createTextVNode(toDisplayString(checkCondition(description_2.value.status).label) + " ", 1), renderCache[24] || (renderCache[24] = createElementVNode("svg", {
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        "stroke-width": "2"
      }, [createElementVNode("polyline", {
        points: "6 9 12 15 18 9"
      })], -1))], 2)])) : createCommentVNode("", !0), !computedState.value && totalTickets_2.value ? (openBlock(), createElementBlock("div", statsSectionProps, [createElementVNode("div", statsGridProps, [createElementVNode("div", statCardProps, [createElementVNode("div", statValueProps, toDisplayString(totalTickets_2.value.totalTickets), 1), renderCache[26] || (renderCache[26] = createElementVNode("div", {
        class: "stat-label"
      }, "总票数", -1))]), createElementVNode("div", statCardProps_2, [createElementVNode("div", statValueProps_2, toDisplayString(totalTickets_2.value.grabbedTickets), 1), renderCache[27] || (renderCache[27] = createElementVNode("div", {
        class: "stat-label"
      }, "已抢票", -1))]), createElementVNode("div", statCardProps_3, [createElementVNode("div", statValueProps_3, toDisplayString(totalTickets_2.value.pendingTickets), 1), renderCache[28] || (renderCache[28] = createElementVNode("div", {
        class: "stat-label"
      }, "待审核", -1))]), createElementVNode("div", statCardProps_4, [createElementVNode("div", statValueProps_4, toDisplayString(totalTickets_2.value.usedTickets), 1), renderCache[29] || (renderCache[29] = createElementVNode("div", {
        class: "stat-label"
      }, "已使用", -1))])]), createElementVNode("div", statsActionsProps, [totalTickets_2.value.pendingTickets > 0 ? (openBlock(), createElementBlock("button", {
        key: 0,
        class: "review-btn",
        onClick: onClick_9
      }, " 查看待审核票据 ")) : createCommentVNode("", !0), createElementVNode("button", {
        class: "export-btn",
        onClick: onClick_10,
        disabled: disabledFilter_4.value
      }, [renderCache[30] || (renderCache[30] = createElementVNode("svg", {
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        "stroke-width": "2"
      }, [createElementVNode("path", {
        d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"
      }), createElementVNode("polyline", {
        points: "7 10 12 15 17 10"
      }), createElementVNode("line", {
        x1: "12",
        y1: "15",
        x2: "12",
        y2: "3"
      })], -1)), createTextVNode(" " + toDisplayString(disabledFilter_4.value ? "导出中..." : "导出票据"), 1)], 8, disabledProps)])])) : createCommentVNode("", !0), createElementVNode("div", formSectionProps, [renderCache[36] || (renderCache[36] = createElementVNode("h2", {
        class: "section-title"
      }, "基本信息", -1)), createElementVNode("div", formGroupProps, [renderCache[31] || (renderCache[31] = createElementVNode("label", {
        class: "form-label"
      }, "活动名称 *", -1)), withDirectives(createElementVNode("input", {
        "onUpdate:modelValue": renderCache[0] || (renderCache[0] = input_12 => descriptionOptions.value.name = input_12),
        type: "text",
        class: "form-input",
        placeholder: "请输入活动名称"
      }, null, 512), [[vModelText, descriptionOptions.value.name]])]), createElementVNode("div", formGroupProps_2, [renderCache[32] || (renderCache[32] = createElementVNode("label", {
        class: "form-label"
      }, "活动描述", -1)), withDirectives(createElementVNode("textarea", {
        "onUpdate:modelValue": renderCache[1] || (renderCache[1] = input_13 => descriptionOptions.value.description = input_13),
        class: "form-textarea",
        placeholder: "请输入活动描述",
        rows: "3"
      }, null, 512), [[vModelText, descriptionOptions.value.description]])]), createElementVNode("div", formGroupProps_3, [renderCache[35] || (renderCache[35] = createElementVNode("label", {
        class: "form-label"
      }, "封面图片", -1)), createElementVNode("input", {
        ref_key: "imageInputRef",
        ref: refVal16,
        type: "file",
        accept: "image/*",
        class: "hidden-input",
        onChange: onChange_2
      }, null, 544), descriptionOptions.value.imageUrl ? (openBlock(), createElementBlock("div", imagePreviewWrapperProps, [createElementVNode("img", {
        src: descriptionOptions.value.imageUrl,
        alt: "封面预览",
        class: "preview-image"
      }, null, 8, srcProps), createElementVNode("div", imageActionsProps, [createElementVNode("button", {
        type: "button",
        class: "image-action-btn change",
        onClick: onClick_11,
        disabled: disabledFilter_3.value
      }, toDisplayString(disabledFilter_3.value ? "上传中..." : "更换图片"), 9, disabledProps_2), createElementVNode("button", {
        type: "button",
        class: "image-action-btn remove",
        onClick: onClick_12
      }, " 删除 ")])])) : (openBlock(), createElementBlock("div", {
        key: 1,
        class: "image-upload-area",
        onClick: onClick_11
      }, [disabledFilter_3.value ? (openBlock(), createElementBlock("div", uploadLoadingProps, [...(renderCache[33] || (renderCache[33] = [createElementVNode("div", {
        class: "loading-spinner small"
      }, null, -1), createElementVNode("span", null, "上传中...", -1)]))])) : (openBlock(), createElementBlock(Fragment, {
        key: 1
      }, [renderCache[34] || (renderCache[34] = createStaticVNode('<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" data-v-26169958><rect x="3" y="3" width="18" height="18" rx="2" ry="2" data-v-26169958></rect><circle cx="8.5" cy="8.5" r="1.5" data-v-26169958></circle><polyline points="21 15 16 10 5 21" data-v-26169958></polyline></svg><span data-v-26169958>点击上传封面图片</span><span class="upload-hint" data-v-26169958>支持 JPG、PNG、GIF，最大 10MB</span>', 3))], 64))]))])]), createElementVNode("div", formSectionProps_2, [renderCache[41] || (renderCache[41] = createElementVNode("h2", {
        class: "section-title"
      }, "活动配置", -1)), createElementVNode("div", configGridProps, [createElementVNode("label", configItemProps, [withDirectives(createElementVNode("input", {
        type: "checkbox",
        "onUpdate:modelValue": renderCache[2] || (renderCache[2] = input_14 => descriptionOptions.value.config.require_campus_binding = input_14)
      }, null, 512), [[deepWatchOptions, descriptionOptions.value.config.require_campus_binding]]), renderCache[37] || (renderCache[37] = createElementVNode("span", {
        class: "config-text"
      }, [createElementVNode("span", {
        class: "config-label"
      }, "需要绑定校园网"), createElementVNode("span", {
        class: "config-desc"
      }, "用户必须先绑定校园网账号才能抢票")], -1))]), createElementVNode("label", configItemProps_2, [withDirectives(createElementVNode("input", {
        type: "checkbox",
        "onUpdate:modelValue": renderCache[3] || (renderCache[3] = input_15 => descriptionOptions.value.config.require_approval = input_15)
      }, null, 512), [[deepWatchOptions, descriptionOptions.value.config.require_approval]]), renderCache[38] || (renderCache[38] = createElementVNode("span", {
        class: "config-text"
      }, [createElementVNode("span", {
        class: "config-label"
      }, "需要管理员审核"), createElementVNode("span", {
        class: "config-desc"
      }, "抢票后需要管理员审核通过才能使用")], -1))]), createElementVNode("label", configItemProps_3, [withDirectives(createElementVNode("input", {
        type: "checkbox",
        "onUpdate:modelValue": renderCache[4] || (renderCache[4] = input_16 => descriptionOptions.value.config.auto_confirm_tickets = input_16)
      }, null, 512), [[deepWatchOptions, descriptionOptions.value.config.auto_confirm_tickets]]), renderCache[39] || (renderCache[39] = createElementVNode("span", {
        class: "config-text"
      }, [createElementVNode("span", {
        class: "config-label"
      }, "自动确认票据"), createElementVNode("span", {
        class: "config-desc"
      }, "抢票成功后自动确认（无需审核时有效）")], -1))])]), createElementVNode("div", formGroupProps_4, [renderCache[40] || (renderCache[40] = createElementVNode("label", {
        class: "form-label"
      }, "每用户最大抢票数", -1)), withDirectives(createElementVNode("input", {
        "onUpdate:modelValue": renderCache[5] || (renderCache[5] = input_17 => descriptionOptions.value.config.max_tickets_per_user = input_17),
        type: "number",
        class: "form-input small",
        min: "1"
      }, null, 512), [[vModelText, descriptionOptions.value.config.max_tickets_per_user, void 0, {
        number: !0
      }]])])]), createElementVNode("div", formSectionProps_3, [createElementVNode("div", sectionHeaderProps, [renderCache[43] || (renderCache[43] = createElementVNode("h2", {
        class: "section-title"
      }, "额外信息收集", -1)), createElementVNode("label", configToggleProps, [withDirectives(createElementVNode("input", {
        type: "checkbox",
        "onUpdate:modelValue": renderCache[6] || (renderCache[6] = input_18 => descriptionOptions.value.config.require_extra_info = input_18)
      }, null, 512), [[deepWatchOptions, descriptionOptions.value.config.require_extra_info]]), renderCache[42] || (renderCache[42] = createElementVNode("span", null, "启用", -1))])]), descriptionOptions.value.config.require_extra_info ? (openBlock(), createElementBlock(Fragment, {
        key: 0
      }, [createVNode(TransitionGroup, {
        name: "field-list",
        tag: "div",
        class: "extra-fields-container"
      }, {
        default: withCtx(() => [(openBlock(!0), createElementBlock(Fragment, null, renderList(descriptionOptions.value.config.extra_info_fields, (required_2, renderCache_2) => (openBlock(), createElementBlock("div", {
          key: required_2.name,
          class: "extra-field-item"
        }, [withDirectives(createElementVNode("input", {
          "onUpdate:modelValue": input_19 => required_2.label = input_19,
          type: "text",
          class: "form-input",
          placeholder: "字段名称"
        }, null, 8, updatemodelValueProps), [[vModelText, required_2.label]]), withDirectives(createElementVNode("select", {
          "onUpdate:modelValue": input_20 => required_2.type = input_20,
          class: "form-select"
        }, [(openBlock(), createElementBlock(Fragment, null, renderList(list, listItem => createElementVNode("option", {
          key: listItem.value,
          value: listItem.value
        }, toDisplayString(listItem.label), 9, valueProps)), 64))], 8, updatemodelValueProps_2), [[deepDirectiveOptions, required_2.type]]), createElementVNode("label", fieldRequiredProps, [withDirectives(createElementVNode("input", {
          type: "checkbox",
          "onUpdate:modelValue": input_21 => required_2.required = input_21
        }, null, 8, updatemodelValueProps_3), [[deepWatchOptions, required_2.required]]), renderCache[44] || (renderCache[44] = createElementVNode("span", null, "必填", -1))]), createElementVNode("button", {
          class: "remove-field-btn",
          onClick: input_22 => helperFn12(renderCache_2)
        }, [...(renderCache[45] || (renderCache[45] = [createElementVNode("svg", {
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
        })], -1)]))], 8, clickProps)]))), 128))]),
        _: 1
      }), createElementVNode("button", {
        class: "add-field-btn",
        onClick: onClick_8
      }, [...(renderCache[46] || (renderCache[46] = [createElementVNode("svg", {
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
      })], -1), createTextVNode(" 添加字段 ", -1)]))])], 64)) : createCommentVNode("", !0)]), !computedState.value && description_2.value ? (openBlock(), createElementBlock("div", formSectionProps_4, [createElementVNode("div", {
        class: "section-header"
      }, [renderCache[48] || (renderCache[48] = createElementVNode("h2", {
        class: "section-title"
      }, "档期管理", -1)), createElementVNode("button", {
        class: "add-session-btn",
        onClick: onClick_5
      }, [...(renderCache[47] || (renderCache[47] = [createElementVNode("svg", {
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
      })], -1), createTextVNode(" 添加档期 ", -1)]))])]), description_2.value.sessions.length === 0 ? (openBlock(), createElementBlock("div", emptySessionsProps, [...(renderCache[49] || (renderCache[49] = [createElementVNode("p", null, "暂无档期，请添加档期", -1)]))])) : (openBlock(), createElementBlock("div", sessionsListProps, [(openBlock(!0), createElementBlock(Fragment, null, renderList(description_2.value.sessions, status_3 => (openBlock(), createElementBlock("div", {
        key: status_3.id,
        class: "session-card"
      }, [createElementVNode("div", sessionInfoProps, [createElementVNode("div", sessionHeaderProps, [createElementVNode("h3", sessionNameProps, toDisplayString(status_3.name), 1), createElementVNode("span", {
        class: normalizeClass(["status-badge small", checkCondition(status_3.status).class])
      }, toDisplayString(checkCondition(status_3.status).label), 3)]), createElementVNode("p", sessionTimeProps, toDisplayString(formatValue(status_3.startTime)) + " - " + toDisplayString(formatValue(status_3.endTime)), 1), createElementVNode("p", sessionTicketsProps, " 已售 " + toDisplayString(status_3.totalTickets - status_3.availableTickets) + " / " + toDisplayString(status_3.totalTickets) + " 票 ", 1)]), createElementVNode("div", sessionActionsProps, [createElementVNode("button", {
        class: "session-btn edit",
        onClick: input_23 => helperFn6(status_3)
      }, " 编辑 ", 8, clickProps_2), createElementVNode("button", {
        class: "session-btn delete",
        onClick: item_2 => helperFn9("session", status_3.id, status_3.name)
      }, " 删除 ", 8, clickProps_3)])]))), 128))]))])) : createCommentVNode("", !0), createElementVNode("div", actionSectionProps, [createElementVNode("div", actionLeftProps, [!computedState.value && description_2.value && (description_2.value.status === "draft" || description_2.value.status === "ended") ? (openBlock(), createElementBlock("button", {
        key: 0,
        class: "delete-btn",
        onClick: renderCache[7] || (renderCache[7] = item_3 => helperFn9("activity", description_2.value.id, description_2.value.name))
      }, " 删除活动 ")) : createCommentVNode("", !0)]), createElementVNode("div", actionRightProps, [createElementVNode("button", {
        class: "cancel-btn",
        onClick: renderCache[8] || (renderCache[8] = input_26 => unref(useRouter1).push("/admin/tickets"))
      }, " 取消 "), !computedState.value && description_2.value?.status === "draft" ? (openBlock(), createElementBlock("button", {
        key: 0,
        class: "publish-btn",
        onClick: renderCache[9] || (renderCache[9] = input_27 => loadData_2("published"))
      }, " 发布活动 ")) : createCommentVNode("", !0), createElementVNode("button", {
        class: "save-btn",
        onClick: onClick_2,
        disabled: disabledFilter.value
      }, toDisplayString(disabledFilter.value ? "保存中..." : "保存"), 9, disabledProps_3)])])], 64))])]), createVNode(PageFooter), isNumValue_3.value ? (openBlock(), createElementBlock("div", {
        key: 0,
        class: "modal-overlay",
        onClick: renderCache[16] || (renderCache[16] = withModifiers(input_28 => isNumValue_3.value = !1, ["self"]))
      }, [createElementVNode("div", modalContentProps, [createElementVNode("h3", modalTitleProps, toDisplayString(isNumValue_4.value ? "编辑档期" : "添加档期"), 1), createElementVNode("div", modalFormProps, [createElementVNode("div", formGroupProps_5, [renderCache[50] || (renderCache[50] = createElementVNode("label", {
        class: "form-label"
      }, "档期名称 *", -1)), withDirectives(createElementVNode("input", {
        "onUpdate:modelValue": renderCache[10] || (renderCache[10] = input_29 => descriptionOptions_2.value.name = input_29),
        type: "text",
        class: "form-input",
        placeholder: "如：第一场"
      }, null, 512), [[vModelText, descriptionOptions_2.value.name]])]), createElementVNode("div", formGroupProps_6, [renderCache[51] || (renderCache[51] = createElementVNode("label", {
        class: "form-label"
      }, "档期描述", -1)), withDirectives(createElementVNode("textarea", {
        "onUpdate:modelValue": renderCache[11] || (renderCache[11] = input_30 => descriptionOptions_2.value.description = input_30),
        class: "form-textarea",
        placeholder: "档期描述（可选）",
        rows: "2"
      }, null, 512), [[vModelText, descriptionOptions_2.value.description]])]), createElementVNode("div", formRowProps, [createElementVNode("div", as, [renderCache[52] || (renderCache[52] = createElementVNode("label", {
        class: "form-label"
      }, "开始时间 *", -1)), withDirectives(createElementVNode("input", {
        "onUpdate:modelValue": renderCache[12] || (renderCache[12] = input_31 => descriptionOptions_2.value.startTime = input_31),
        type: "datetime-local",
        class: "form-input"
      }, null, 512), [[vModelText, descriptionOptions_2.value.startTime]])]), createElementVNode("div", formGroupProps_7, [renderCache[53] || (renderCache[53] = createElementVNode("label", {
        class: "form-label"
      }, "结束时间 *", -1)), withDirectives(createElementVNode("input", {
        "onUpdate:modelValue": renderCache[13] || (renderCache[13] = input_32 => descriptionOptions_2.value.endTime = input_32),
        type: "datetime-local",
        class: "form-input"
      }, null, 512), [[vModelText, descriptionOptions_2.value.endTime]])])]), createElementVNode("div", formGroupProps_8, [renderCache[54] || (renderCache[54] = createElementVNode("label", {
        class: "form-label"
      }, "总票数 *", -1)), withDirectives(createElementVNode("input", {
        "onUpdate:modelValue": renderCache[14] || (renderCache[14] = input_33 => descriptionOptions_2.value.totalTickets = input_33),
        type: "number",
        class: "form-input small",
        min: "1"
      }, null, 512), [[vModelText, descriptionOptions_2.value.totalTickets, void 0, {
        number: !0
      }]])])]), createElementVNode("div", modalActionsProps, [createElementVNode("button", {
        class: "modal-btn cancel",
        onClick: renderCache[15] || (renderCache[15] = input_34 => isNumValue_3.value = !1)
      }, " 取消 "), createElementVNode("button", {
        class: "modal-btn confirm",
        onClick: onClick_6,
        disabled: disabledFilter.value
      }, toDisplayString(disabledFilter.value ? "保存中..." : "保存"), 9, disabledProps_4)])])])) : createCommentVNode("", !0), isNumValue_5.value ? (openBlock(), createElementBlock("div", {
        key: 1,
        class: "modal-overlay",
        onClick: renderCache[18] || (renderCache[18] = withModifiers(input_35 => isNumValue_5.value = !1, ["self"]))
      }, [createElementVNode("div", modalContentProps_2, [renderCache[55] || (renderCache[55] = createElementVNode("h3", {
        class: "modal-title"
      }, "确认删除", -1)), createElementVNode("p", modalDescProps, " 确定要删除" + toDisplayString(refVal11.value === "activity" ? "活动" : "档期") + '"' + toDisplayString(refVal13.value) + '"吗？此操作不可撤销。 ', 1), createElementVNode("div", modalActionsProps_2, [createElementVNode("button", {
        class: "modal-btn cancel",
        onClick: renderCache[17] || (renderCache[17] = input_36 => isNumValue_5.value = !1),
        disabled: disabledFilter_2.value
      }, " 取消 ", 8, disabledProps_5), createElementVNode("button", {
        class: "modal-btn confirm danger",
        onClick: onClick_7,
        disabled: disabledFilter_2.value
      }, toDisplayString(disabledFilter_2.value ? "删除中..." : "确认删除"), 9, disabledProps_6)])])])) : createCommentVNode("", !0), isNumValue_9.value ? (openBlock(), createElementBlock("div", {
        key: 2,
        class: "modal-overlay",
        onClick: renderCache[21] || (renderCache[21] = withModifiers(input_37 => isNumValue_9.value = !1, ["self"]))
      }, [createElementVNode("div", modalContentProps_3, [renderCache[56] || (renderCache[56] = createElementVNode("h3", {
        class: "modal-title"
      }, "切换活动状态", -1)), createElementVNode("div", statusOptionsProps, [(openBlock(), createElementBlock(Fragment, null, renderList(list2, desc_2 => createElementVNode("label", {
        key: desc_2.value,
        class: normalizeClass(["status-option", {
          active: status_2.value === desc_2.value,
          current: description_2.value?.status === desc_2.value
        }])
      }, [withDirectives(createElementVNode("input", {
        type: "radio",
        value: desc_2.value,
        "onUpdate:modelValue": renderCache[19] || (renderCache[19] = input_38 => status_2.value = input_38),
        class: "status-radio"
      }, null, 8, valueProps_2), [[directiveCreated, status_2.value]]), createElementVNode("div", statusOptionContentProps, [createElementVNode("span", statusOptionLabelProps, toDisplayString(desc_2.label), 1), createElementVNode("span", statusOptionDescProps, toDisplayString(desc_2.desc), 1)]), description_2.value?.status === desc_2.value ? (openBlock(), createElementBlock("span", currentTagProps, "当前")) : createCommentVNode("", !0)], 2)), 64))]), createElementVNode("div", modalActionsProps_3, [createElementVNode("button", {
        class: "modal-btn cancel",
        onClick: renderCache[20] || (renderCache[20] = input_39 => isNumValue_9.value = !1),
        disabled: disabledFilter_5.value
      }, " 取消 ", 8, disabledProps_7), createElementVNode("button", {
        class: "modal-btn confirm",
        onClick: onClick_4,
        disabled: disabledFilter_5.value || status_2.value === description_2.value?.status
      }, toDisplayString(disabledFilter_5.value ? "切换中..." : "确认切换"), 9, disabledProps_8)])])])) : createCommentVNode("", !0)]));
    }
  }),
  $s = applyScopeId(Ts, [["__scopeId", "data-v-26169958"]]);

export { $s }
export default $s
</script>
