<script>
/**
 * MessageManagePage —— 逆向还原组件
 * 来源 chunk: MessageManagePage-CzHBToWV.js
 * 路由: /admin/messages   name=admin-messages   层级=2   需登录=是
 * 职责: 消息管理
 * 说明: 保留原编译后的 render 函数（真实 Vue3 运行时 API 调用）。
 *       转写为 template 风险极高且无法保证与原始 DOM/动画 100% 一致，
 *       故按还原规范保留 render 并标注；setup 业务逻辑为原产物逐句还原。
 */
/*!
 * 页面模块：消息管理（MessageManagePage）
 * 路由：/admin/messages   name=admin-messages   层级=2   需登录=是
 * 功能：登录后的「消息管理」页面，承载该业务模块的视图与交互逻辑。
 * 来源：assets/MessageManagePage-CzHBToWV.js    站点：https://xmyzstudent.com/    日期：2026-07-21
 */
/* 导入：应用入口模块 —— Vue 运行时渲染辅助 / 全局状态(useUserStore) / 路由(useRouter) / Toast(useToast) 等 */
import { http, defineComponent, useUserStore, ref, computed, watch, onMounted, useToast, useRouter, createElementBlock, createVNode, createElementVNode, createCommentVNode, normalizeClass, withDirectives, deepDirectiveOptions, Fragment, renderList, vModelText, toDisplayString, createStaticVNode, withCtx, Transition, withModifiers, openBlock, applyScopeId } from "@/shared/runtime";
/* 导入：通用组件 —— 页面公共头部组件 */
import { PageHeader } from "@/components/PageHeader.vue";
/* 导入：通用组件 —— 页面公共底部组件 */
import { PageFooter } from "@/components/PageFooter.vue";
/* 导入：通用组件 —— 面包屑导航组件 */
import { PageBreadcrumb } from "@/components/PageBreadcrumb.vue";
function getMessagesTemplates(type_2, extra) {
  return http.get("/admin/messages/templates", {
    params: {
      type: type_2,
      status: extra
    }
  });
}
function createMessagesTemplates(payload) {
  return http.post("/admin/messages/templates", payload);
}
function updateMessagesTemplates(targetId, extra_2) {
  return http.put(`/admin/messages/templates/${targetId}`, extra_2);
}
function deleteMessagesTemplates(targetId_2) {
  return http.delete(`/admin/messages/templates/${targetId_2}`);
}
function getMessages(userId_2 = {}) {
  return http.get("/admin/messages", {
    params: {
      userId: userId_2.userId,
      type: userId_2.type,
      isRead: userId_2.isRead,
      keyword: userId_2.keyword,
      page: userId_2.page || 1,
      size: userId_2.size || 20
    }
  });
}
function sendMessages(payload_2) {
  return http.post("/admin/messages/send", payload_2);
}
function sendMessages_2(payload_3) {
  return http.post("/admin/messages/broadcast", payload_3);
}
function deleteMessages(targetId_3) {
  return http.delete(`/admin/messages/${targetId_3}`);
}
function deleteMessagesBatch(data_3) {
  return http.delete("/admin/messages/batch", {
    data: data_3
  });
}
function getMessagesStats() {
  return http.get("/admin/messages/stats");
}
const messageManagePageProps = {
    class: "message-manage-page"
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
  tabsSectionProps = {
    class: "tabs-section"
  },
  tabsScrollProps = {
    class: "tabs-scroll"
  },
  tabContentProps = {
    key: 0,
    class: "tab-content"
  },
  filterBarProps = {
    class: "filter-bar"
  },
  valueProps = ["value"],
  batchBarProps = {
    key: 0,
    class: "batch-bar"
  },
  batchCountProps = {
    class: "batch-count"
  },
  disabledProps = ["disabled"],
  loadingContainerProps = {
    key: 1,
    class: "loading-container"
  },
  emptyContainerProps = {
    key: 2,
    class: "empty-container"
  },
  messagesListProps = {
    key: 3,
    class: "messages-list"
  },
  listHeaderProps = {
    class: "list-header"
  },
  checkboxLabelProps = {
    class: "checkbox-label"
  },
  checkedProps = ["checked"],
  clickProps = ["onClick"],
  checkedchangeProps = ["checked", "onChange"],
  colUserProps = {
    class: "col-user"
  },
  colTypeProps = {
    class: "col-type"
  },
  colTitleProps = {
    class: "col-title"
  },
  colStatusProps = {
    class: "col-status"
  },
  statusReadProps = {
    key: 0,
    class: "status-read"
  },
  statusUnreadProps = {
    key: 1,
    class: "status-unread"
  },
  colTimeProps = {
    class: "col-time"
  },
  clickProps_2 = ["onClick"],
  paginationProps = {
    key: 4,
    class: "pagination"
  },
  disabledProps_2 = ["disabled"],
  pageInfoProps = {
    class: "page-info"
  },
  disabledProps_3 = ["disabled"],
  tabContentProps_2 = {
    key: 1,
    class: "tab-content"
  },
  filterBarProps_2 = {
    class: "filter-bar"
  },
  valueProps_2 = ["value"],
  loadingContainerProps_2 = {
    key: 0,
    class: "loading-container"
  },
  emptyContainerProps_2 = {
    key: 1,
    class: "empty-container"
  },
  templatesListProps = {
    key: 2,
    class: "templates-list"
  },
  templateHeaderProps = {
    class: "template-header"
  },
  templateCodeProps = {
    class: "template-code"
  },
  statusBadgeProps = {
    key: 0,
    class: "status-badge enabled"
  },
  statusBadgeProps_2 = {
    key: 1,
    class: "status-badge disabled"
  },
  templateTitleProps = {
    class: "template-title"
  },
  templateContentProps = {
    class: "template-content"
  },
  templateFooterProps = {
    class: "template-footer"
  },
  templateTimeProps = {
    class: "template-time"
  },
  templateActionsProps = {
    class: "template-actions"
  },
  clickProps_3 = ["onClick"],
  clickProps_4 = ["onClick"],
  tabContentProps_3 = {
    key: 2,
    class: "tab-content"
  },
  sendFormProps = {
    class: "send-form"
  },
  formGroupProps = {
    class: "form-group"
  },
  valueProps_3 = ["value"],
  formGroupProps_2 = {
    class: "form-group"
  },
  formGroupProps_3 = {
    class: "form-group"
  },
  formGroupProps_4 = {
    class: "form-group"
  },
  formActionsProps = {
    class: "form-actions"
  },
  disabledProps_4 = ["disabled"],
  disabledProps_5 = ["disabled"],
  tabContentProps_4 = {
    key: 3,
    class: "tab-content"
  },
  loadingContainerProps_3 = {
    key: 0,
    class: "loading-container"
  },
  statsGridProps = {
    key: 1,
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
  as = {
    class: "stat-card wide"
  },
  typeStatsProps = {
    class: "type-stats"
  },
  typeStatProps = {
    class: "type-stat"
  },
  typeCountProps = {
    class: "type-count"
  },
  typeStatProps_2 = {
    class: "type-stat"
  },
  typeCountProps_2 = {
    class: "type-count"
  },
  typeStatProps_3 = {
    class: "type-stat"
  },
  typeCountProps_3 = {
    class: "type-count"
  },
  typeStatProps_4 = {
    class: "type-stat"
  },
  typeCountProps_4 = {
    class: "type-count"
  },
  drawerHeaderProps = {
    class: "drawer-header"
  },
  drawerTitleProps = {
    class: "drawer-title"
  },
  drawerMetaProps = {
    class: "drawer-meta"
  },
  drawerBodyProps = {
    class: "drawer-body"
  },
  drawerFooterProps = {
    class: "drawer-footer"
  },
  statusReadProps_2 = {
    key: 0,
    class: "status-read"
  },
  statusUnreadProps_2 = {
    key: 1,
    class: "status-unread"
  },
  drawerHeaderProps_2 = {
    class: "drawer-header"
  },
  drawerTitleTextProps = {
    class: "drawer-title-text"
  },
  formGroupProps_5 = {
    class: "form-group"
  },
  disabledProps_6 = ["disabled"],
  formGroupProps_6 = {
    class: "form-group"
  },
  valueProps_4 = ["value"],
  formGroupProps_7 = {
    class: "form-group"
  },
  formGroupProps_8 = {
    class: "form-group"
  },
  formGroupProps_9 = {
    class: "form-group"
  },
  formActionsProps_2 = {
    class: "form-actions"
  },
  disabledProps_7 = ["disabled"],
  modalMessageProps = {
    class: "modal-message"
  },
  modalActionsProps = {
    class: "modal-actions"
  },
  disabledProps_8 = ["disabled"],
  Ps = defineComponent({
    __name: "MessageManagePage",
    setup(item_6) {
      const useRouter1 = useRouter(),
        useUserStore1 = useUserStore(),
        useToast1 = useToast(),
        refVal = ref("messages"),
        records_2 = ref([]),
        isNumValue = ref(!1),
        page_2 = ref(1),
        total_2 = ref(0),
        pageSize = ref(20),
        refVal7 = ref(""),
        refVal8 = ref(""),
        refVal9 = ref([]),
        disabledFilter = ref(!1),
        isNumValue_3 = ref(!1),
        entry = ref(null),
        refVal13 = ref([]),
        isNumValue_4 = ref(!1),
        refVal15 = ref(""),
        isNumValue_5 = ref(!1),
        disabledFilter_2 = ref(!1),
        refVal18 = ref(null),
        codeOptions = ref({
          code: "",
          titleTemplate: "",
          contentTemplate: "",
          type: "system",
          status: 1
        }),
        disabledFilter_3 = ref(!1),
        isNumValue_8 = ref(!1),
        typeOptions = ref(null),
        disabledFilter_4 = ref(!1),
        entryOptions = ref({
          userIds: "",
          type: "system",
          title: "",
          content: ""
        }),
        disabledFilter_5 = ref(!1),
        disabledFilter_6 = ref(!1),
        totalMessages_2 = ref(null),
        isNumValue_12 = ref(!1),
        list = [{
          value: "ticket",
          label: "抢票"
        }, {
          value: "rating",
          label: "社区"
        }, {
          value: "contribution",
          label: "反馈"
        }, {
          value: "system",
          label: "系统"
        }],
        computedState = computed(() => records_2.value.length === 0 ? !1 : records_2.value.every(item => refVal9.value.includes(item.id)));
      async function loadData() {
        isNumValue.value = !0;
        try {
          const localValue = await getMessages({
            type: refVal7.value || void 0,
            keyword: refVal8.value || void 0,
            page: page_2.value,
            size: pageSize.value
          });
          localValue.data.code === 200 ? (records_2.value = localValue.data.data.records, total_2.value = localValue.data.data.total) : useToast1.error(localValue.data.message || "获取消息列表失败");
        } catch {
          useToast1.error("获取消息列表失败");
        } finally {
          isNumValue.value = !1;
        }
      }
      function helperFn12(input_11) {
        entry.value = input_11, isNumValue_3.value = !0;
      }
      function helperFn13(input_12) {
        const matchedIndex = refVal9.value.indexOf(input_12);
        matchedIndex === -1 ? refVal9.value.push(input_12) : refVal9.value.splice(matchedIndex, 1);
      }
      function onChange_2() {
        computedState.value ? refVal9.value = [] : refVal9.value = records_2.value.map(item_2 => item_2.id);
      }
      async function onClick_2() {
        if (refVal9.value.length !== 0) {
          disabledFilter.value = !0;
          try {
            const deleteMessagesBatchResult = await deleteMessagesBatch(refVal9.value);
            deleteMessagesBatchResult.data.code === 200 ? (useToast1.success("删除成功"), refVal9.value = [], loadData()) : useToast1.error(deleteMessagesBatchResult.data.message || "删除失败");
          } catch {
            useToast1.error("删除失败");
          } finally {
            disabledFilter.value = !1;
          }
        }
      }
      async function helperFn16(id_2) {
        typeOptions.value = {
          type: "message",
          id: id_2,
          name: "此消息"
        }, isNumValue_8.value = !0;
      }
      async function loadData_2() {
        isNumValue_4.value = !0;
        try {
          const getMessagesTemplatesResult = await getMessagesTemplates(refVal15.value || void 0);
          getMessagesTemplatesResult.data.code === 200 ? refVal13.value = getMessagesTemplatesResult.data.data : useToast1.error(getMessagesTemplatesResult.data.message || "获取模板列表失败");
        } catch {
          useToast1.error("获取模板列表失败");
        } finally {
          isNumValue_4.value = !1;
        }
      }
      function onClick_3() {
        disabledFilter_2.value = !1, refVal18.value = null, codeOptions.value = {
          code: "",
          titleTemplate: "",
          contentTemplate: "",
          type: "system",
          status: 1
        }, isNumValue_5.value = !0;
      }
      function helperFn19(code_2) {
        disabledFilter_2.value = !0, refVal18.value = code_2, codeOptions.value = {
          code: code_2.code,
          titleTemplate: code_2.titleTemplate,
          contentTemplate: code_2.contentTemplate,
          type: code_2.type,
          status: code_2.status
        }, isNumValue_5.value = !0;
      }
      function onClick_4() {
        isNumValue_5.value = !1, refVal18.value = null;
      }
      async function onClick_5() {
        if (!codeOptions.value.code.trim()) {
          useToast1.warning("请输入模板代码");
          return;
        }
        if (!codeOptions.value.titleTemplate.trim()) {
          useToast1.warning("请输入标题模板");
          return;
        }
        if (!codeOptions.value.contentTemplate.trim()) {
          useToast1.warning("请输入内容模板");
          return;
        }
        disabledFilter_3.value = !0;
        try {
          if (disabledFilter_2.value && refVal18.value) {
            const updateMessagesTemplatesResult = await updateMessagesTemplates(refVal18.value.id, {
              titleTemplate: codeOptions.value.titleTemplate,
              contentTemplate: codeOptions.value.contentTemplate,
              type: codeOptions.value.type,
              status: codeOptions.value.status
            });
            updateMessagesTemplatesResult.data.code === 200 ? (useToast1.success("更新成功"), onClick_4(), loadData_2()) : useToast1.error(updateMessagesTemplatesResult.data.message || "更新失败");
          } else {
            const createMessagesTemplatesResult = await createMessagesTemplates({
              code: codeOptions.value.code,
              titleTemplate: codeOptions.value.titleTemplate,
              contentTemplate: codeOptions.value.contentTemplate,
              type: codeOptions.value.type,
              status: codeOptions.value.status
            });
            createMessagesTemplatesResult.data.code === 200 ? (useToast1.success("创建成功"), onClick_4(), loadData_2()) : useToast1.error(createMessagesTemplatesResult.data.message || "创建失败");
          }
        } catch {
          useToast1.error(disabledFilter_2.value ? "更新失败" : "创建失败");
        } finally {
          disabledFilter_3.value = !1;
        }
      }
      function helperFn22(code_3) {
        typeOptions.value = {
          type: "template",
          id: code_3.id,
          name: code_3.code
        }, isNumValue_8.value = !0;
      }
      async function onClick_6() {
        if (typeOptions.value) {
          disabledFilter_4.value = !0;
          try {
            if (typeOptions.value.type === "template") {
              const deleteMessagesTemplatesResult = await deleteMessagesTemplates(typeOptions.value.id);
              deleteMessagesTemplatesResult.data.code === 200 ? (useToast1.success("删除成功"), loadData_2()) : useToast1.error(deleteMessagesTemplatesResult.data.message || "删除失败");
            } else {
              const deleteMessagesResult = await deleteMessages(typeOptions.value.id);
              deleteMessagesResult.data.code === 200 ? (useToast1.success("删除成功"), loadData(), isNumValue_3.value && (isNumValue_3.value = !1)) : useToast1.error(deleteMessagesResult.data.message || "删除失败");
            }
            isNumValue_8.value = !1, typeOptions.value = null;
          } catch {
            useToast1.error("删除失败");
          } finally {
            disabledFilter_4.value = !1;
          }
        }
      }
      async function onClick_7() {
        if (!entryOptions.value.userIds.trim()) {
          useToast1.warning("请输入用户ID");
          return;
        }
        if (!entryOptions.value.title.trim()) {
          useToast1.warning("请输入标题");
          return;
        }
        if (!entryOptions.value.content.trim()) {
          useToast1.warning("请输入内容");
          return;
        }
        const filteredItems = entryOptions.value.userIds.split(/[,，\s]+/).map(item_3 => parseInt(item_3.trim())).filter(item_4 => !isNaN(item_4));
        if (filteredItems.length === 0) {
          useToast1.warning("请输入有效的用户ID");
          return;
        }
        disabledFilter_5.value = !0;
        try {
          const sendMessagesResult = await sendMessages({
            userIds: filteredItems,
            type: entryOptions.value.type,
            title: entryOptions.value.title,
            content: entryOptions.value.content
          });
          sendMessagesResult.data.code === 200 ? (useToast1.success(sendMessagesResult.data.data || "发送成功"), entryOptions.value = {
            userIds: "",
            type: "system",
            title: "",
            content: ""
          }) : useToast1.error(sendMessagesResult.data.message || "发送失败");
        } catch {
          useToast1.error("发送失败");
        } finally {
          disabledFilter_5.value = !1;
        }
      }
      async function onClick_8() {
        if (!entryOptions.value.title.trim()) {
          useToast1.warning("请输入标题");
          return;
        }
        if (!entryOptions.value.content.trim()) {
          useToast1.warning("请输入内容");
          return;
        }
        disabledFilter_6.value = !0;
        try {
          const sendMessagesResult_2 = await sendMessages_2({
            title: entryOptions.value.title,
            content: entryOptions.value.content
          });
          sendMessagesResult_2.data.code === 200 ? (useToast1.success(sendMessagesResult_2.data.data || "广播任务已提交"), entryOptions.value = {
            userIds: "",
            type: "system",
            title: "",
            content: ""
          }) : useToast1.error(sendMessagesResult_2.data.message || "广播失败");
        } catch {
          useToast1.error("广播失败");
        } finally {
          disabledFilter_6.value = !1;
        }
      }
      async function loadData_3() {
        isNumValue_12.value = !0;
        try {
          const getMessagesStatsResult = await getMessagesStats();
          getMessagesStatsResult.data.code === 200 ? totalMessages_2.value = getMessagesStatsResult.data.data : useToast1.error(getMessagesStatsResult.data.message || "获取统计信息失败");
        } catch {
          useToast1.error("获取统计信息失败");
        } finally {
          isNumValue_12.value = !1;
        }
      }
      function formatValue(input_16) {
        return new Date(input_16).toLocaleString("zh-CN");
      }
      function checkCondition_2(input_17) {
        return list.find(item_5 => item_5.value === input_17)?.label || input_17;
      }
      return watch(refVal, watchSource => {
        watchSource === "messages" && records_2.value.length === 0 ? loadData() : watchSource === "templates" && refVal13.value.length === 0 ? loadData_2() : watchSource === "stats" && loadData_3();
      }), watch([refVal7, refVal8], () => {
        page_2.value = 1, refVal9.value = [], loadData();
      }), watch(refVal15, () => {
        loadData_2();
      }), onMounted(() => {
        if (!useUserStore1.isLoggedIn || !useUserStore1.canManageMessages) {
          useToast1.error("无权访问此页面"), useRouter1.push("/");
          return;
        }
        loadData();
      }), /* 渲染函数：构建组件模板 DOM 结构 */(item_7, renderCache) => (openBlock(), createElementBlock("div", messageManagePageProps, [createVNode(PageHeader, {
        "back-to": "/"
      }), createElementVNode("main", pageContentProps, [createElementVNode("div", contentContainerProps, [createElementVNode("div", breadcrumbWrapperProps, [createVNode(PageBreadcrumb)]), createElementVNode("div", tabsSectionProps, [createElementVNode("div", tabsScrollProps, [createElementVNode("button", {
        class: normalizeClass(["tab-btn", {
          active: refVal.value === "messages"
        }]),
        onClick: renderCache[0] || (renderCache[0] = input_19 => refVal.value = "messages")
      }, " 消息列表 ", 2), createElementVNode("button", {
        class: normalizeClass(["tab-btn", {
          active: refVal.value === "templates"
        }]),
        onClick: renderCache[1] || (renderCache[1] = input_20 => refVal.value = "templates")
      }, " 模板管理 ", 2), createElementVNode("button", {
        class: normalizeClass(["tab-btn", {
          active: refVal.value === "send"
        }]),
        onClick: renderCache[2] || (renderCache[2] = input_21 => refVal.value = "send")
      }, " 发送消息 ", 2), createElementVNode("button", {
        class: normalizeClass(["tab-btn", {
          active: refVal.value === "stats"
        }]),
        onClick: renderCache[3] || (renderCache[3] = input_22 => refVal.value = "stats")
      }, " 统计 ", 2)])]), refVal.value === "messages" ? (openBlock(), createElementBlock("div", tabContentProps, [createElementVNode("div", filterBarProps, [withDirectives(createElementVNode("select", {
        "onUpdate:modelValue": renderCache[4] || (renderCache[4] = input_23 => refVal7.value = input_23),
        class: "filter-select"
      }, [renderCache[28] || (renderCache[28] = createElementVNode("option", {
        value: ""
      }, "全部类型", -1)), (openBlock(), createElementBlock(Fragment, null, renderList(list, listItem => createElementVNode("option", {
        key: listItem.value,
        value: listItem.value
      }, toDisplayString(listItem.label), 9, valueProps)), 64))], 512), [[deepDirectiveOptions, refVal7.value]]), withDirectives(createElementVNode("input", {
        "onUpdate:modelValue": renderCache[5] || (renderCache[5] = input_24 => refVal8.value = input_24),
        type: "text",
        class: "filter-input",
        placeholder: "搜索标题或内容..."
      }, null, 512), [[vModelText, refVal8.value]])]), refVal9.value.length > 0 ? (openBlock(), createElementBlock("div", batchBarProps, [createElementVNode("span", batchCountProps, "已选择 " + toDisplayString(refVal9.value.length) + " 条", 1), createElementVNode("button", {
        class: "batch-btn danger",
        disabled: disabledFilter.value,
        onClick: onClick_2
      }, toDisplayString(disabledFilter.value ? "删除中..." : "批量删除"), 9, disabledProps)])) : createCommentVNode("", !0), isNumValue.value ? (openBlock(), createElementBlock("div", loadingContainerProps, [...(renderCache[29] || (renderCache[29] = [createElementVNode("div", {
        class: "loading-spinner"
      }, null, -1), createElementVNode("p", null, "加载中...", -1)]))])) : records_2.value.length === 0 ? (openBlock(), createElementBlock("div", emptyContainerProps, [...(renderCache[30] || (renderCache[30] = [createElementVNode("p", null, "暂无消息", -1)]))])) : (openBlock(), createElementBlock("div", messagesListProps, [createElementVNode("div", listHeaderProps, [createElementVNode("label", checkboxLabelProps, [createElementVNode("input", {
        type: "checkbox",
        checked: computedState.value,
        onChange: onChange_2
      }, null, 40, checkedProps)]), renderCache[31] || (renderCache[31] = createStaticVNode('<span class="col-user" data-v-62c1fa07>用户</span><span class="col-type" data-v-62c1fa07>类型</span><span class="col-title" data-v-62c1fa07>标题</span><span class="col-status" data-v-62c1fa07>状态</span><span class="col-time" data-v-62c1fa07>时间</span><span class="col-action" data-v-62c1fa07>操作</span>', 6))]), (openBlock(!0), createElementBlock(Fragment, null, renderList(records_2.value, entry_2 => (openBlock(), createElementBlock("div", {
        key: entry_2.id,
        class: "list-item",
        onClick: input_25 => helperFn12(entry_2)
      }, [createElementVNode("label", {
        class: "checkbox-label",
        onClick: renderCache[6] || (renderCache[6] = withModifiers(() => {}, ["stop"]))
      }, [createElementVNode("input", {
        type: "checkbox",
        checked: refVal9.value.includes(entry_2.id),
        onChange: item_8 => helperFn13(entry_2.id)
      }, null, 40, checkedchangeProps)]), createElementVNode("span", colUserProps, toDisplayString(entry_2.username), 1), createElementVNode("span", colTypeProps, [createElementVNode("span", {
        class: normalizeClass(["type-badge", `type-${entry_2.type}`])
      }, toDisplayString(checkCondition_2(entry_2.type)), 3)]), createElementVNode("span", colTitleProps, toDisplayString(entry_2.title), 1), createElementVNode("span", colStatusProps, [entry_2.isRead ? (openBlock(), createElementBlock("span", statusReadProps, "已读")) : (openBlock(), createElementBlock("span", statusUnreadProps, "未读"))]), createElementVNode("span", colTimeProps, toDisplayString(formatValue(entry_2.createdAt)), 1), createElementVNode("span", {
        class: "col-action",
        onClick: renderCache[7] || (renderCache[7] = withModifiers(() => {}, ["stop"]))
      }, [createElementVNode("button", {
        class: "action-btn",
        onClick: item_9 => helperFn16(entry_2.id)
      }, "删除", 8, clickProps_2)])], 8, clickProps))), 128))])), total_2.value > pageSize.value ? (openBlock(), createElementBlock("div", paginationProps, [createElementVNode("button", {
        class: "page-btn",
        disabled: page_2.value === 1,
        onClick: renderCache[8] || (renderCache[8] = input_28 => {
          page_2.value--, loadData();
        })
      }, " 上一页 ", 8, disabledProps_2), createElementVNode("span", pageInfoProps, toDisplayString(page_2.value) + " / " + toDisplayString(Math.ceil(total_2.value / pageSize.value)), 1), createElementVNode("button", {
        class: "page-btn",
        disabled: page_2.value >= Math.ceil(total_2.value / pageSize.value),
        onClick: renderCache[9] || (renderCache[9] = input_29 => {
          page_2.value++, loadData();
        })
      }, " 下一页 ", 8, disabledProps_3)])) : createCommentVNode("", !0)])) : createCommentVNode("", !0), refVal.value === "templates" ? (openBlock(), createElementBlock("div", tabContentProps_2, [createElementVNode("div", filterBarProps_2, [withDirectives(createElementVNode("select", {
        "onUpdate:modelValue": renderCache[10] || (renderCache[10] = input_30 => refVal15.value = input_30),
        class: "filter-select"
      }, [renderCache[32] || (renderCache[32] = createElementVNode("option", {
        value: ""
      }, "全部类型", -1)), (openBlock(), createElementBlock(Fragment, null, renderList(list, listItem_2 => createElementVNode("option", {
        key: listItem_2.value,
        value: listItem_2.value
      }, toDisplayString(listItem_2.label), 9, valueProps_2)), 64))], 512), [[deepDirectiveOptions, refVal15.value]]), createElementVNode("button", {
        class: "primary-btn",
        onClick: onClick_3
      }, "新建模板")]), isNumValue_4.value ? (openBlock(), createElementBlock("div", loadingContainerProps_2, [...(renderCache[33] || (renderCache[33] = [createElementVNode("div", {
        class: "loading-spinner"
      }, null, -1), createElementVNode("p", null, "加载中...", -1)]))])) : refVal13.value.length === 0 ? (openBlock(), createElementBlock("div", emptyContainerProps_2, [...(renderCache[34] || (renderCache[34] = [createElementVNode("p", null, "暂无模板", -1)]))])) : (openBlock(), createElementBlock("div", templatesListProps, [(openBlock(!0), createElementBlock(Fragment, null, renderList(refVal13.value, code_4 => (openBlock(), createElementBlock("div", {
        key: code_4.id,
        class: "template-card"
      }, [createElementVNode("div", templateHeaderProps, [createElementVNode("span", templateCodeProps, toDisplayString(code_4.code), 1), createElementVNode("span", {
        class: normalizeClass(["type-badge", `type-${code_4.type}`])
      }, toDisplayString(checkCondition_2(code_4.type)), 3), code_4.status === 1 ? (openBlock(), createElementBlock("span", statusBadgeProps, "启用")) : (openBlock(), createElementBlock("span", statusBadgeProps_2, "禁用"))]), createElementVNode("div", templateTitleProps, toDisplayString(code_4.titleTemplate), 1), createElementVNode("div", templateContentProps, toDisplayString(code_4.contentTemplate), 1), createElementVNode("div", templateFooterProps, [createElementVNode("span", templateTimeProps, toDisplayString(formatValue(code_4.updatedAt)), 1), createElementVNode("div", templateActionsProps, [createElementVNode("button", {
        class: "action-btn",
        onClick: input_31 => helperFn19(code_4)
      }, "编辑", 8, clickProps_3), createElementVNode("button", {
        class: "action-btn danger",
        onClick: input_32 => helperFn22(code_4)
      }, "删除", 8, clickProps_4)])])]))), 128))]))])) : createCommentVNode("", !0), refVal.value === "send" ? (openBlock(), createElementBlock("div", tabContentProps_3, [createElementVNode("div", sendFormProps, [createElementVNode("div", formGroupProps, [renderCache[35] || (renderCache[35] = createElementVNode("label", {
        class: "form-label"
      }, "消息类型", -1)), withDirectives(createElementVNode("select", {
        "onUpdate:modelValue": renderCache[11] || (renderCache[11] = input_33 => entryOptions.value.type = input_33),
        class: "form-select"
      }, [(openBlock(), createElementBlock(Fragment, null, renderList(list, listItem_3 => createElementVNode("option", {
        key: listItem_3.value,
        value: listItem_3.value
      }, toDisplayString(listItem_3.label), 9, valueProps_3)), 64))], 512), [[deepDirectiveOptions, entryOptions.value.type]])]), createElementVNode("div", formGroupProps_2, [renderCache[36] || (renderCache[36] = createElementVNode("label", {
        class: "form-label"
      }, "接收用户ID（多个用逗号分隔）", -1)), withDirectives(createElementVNode("input", {
        "onUpdate:modelValue": renderCache[12] || (renderCache[12] = input_34 => entryOptions.value.userIds = input_34),
        type: "text",
        class: "form-input",
        placeholder: "例如: 1, 2, 3"
      }, null, 512), [[vModelText, entryOptions.value.userIds]])]), createElementVNode("div", formGroupProps_3, [renderCache[37] || (renderCache[37] = createElementVNode("label", {
        class: "form-label"
      }, "标题", -1)), withDirectives(createElementVNode("input", {
        "onUpdate:modelValue": renderCache[13] || (renderCache[13] = input_35 => entryOptions.value.title = input_35),
        type: "text",
        class: "form-input",
        placeholder: "请输入消息标题"
      }, null, 512), [[vModelText, entryOptions.value.title]])]), createElementVNode("div", formGroupProps_4, [renderCache[38] || (renderCache[38] = createElementVNode("label", {
        class: "form-label"
      }, "内容", -1)), withDirectives(createElementVNode("textarea", {
        "onUpdate:modelValue": renderCache[14] || (renderCache[14] = input_36 => entryOptions.value.content = input_36),
        class: "form-textarea",
        placeholder: "请输入消息内容",
        rows: "5"
      }, null, 512), [[vModelText, entryOptions.value.content]])]), createElementVNode("div", formActionsProps, [createElementVNode("button", {
        class: "primary-btn",
        disabled: disabledFilter_5.value,
        onClick: onClick_7
      }, toDisplayString(disabledFilter_5.value ? "发送中..." : "发送给指定用户"), 9, disabledProps_4), createElementVNode("button", {
        class: "secondary-btn",
        disabled: disabledFilter_6.value,
        onClick: onClick_8
      }, toDisplayString(disabledFilter_6.value ? "广播中..." : "广播给所有用户"), 9, disabledProps_5)])])])) : createCommentVNode("", !0), refVal.value === "stats" ? (openBlock(), createElementBlock("div", tabContentProps_4, [isNumValue_12.value ? (openBlock(), createElementBlock("div", loadingContainerProps_3, [...(renderCache[39] || (renderCache[39] = [createElementVNode("div", {
        class: "loading-spinner"
      }, null, -1), createElementVNode("p", null, "加载中...", -1)]))])) : totalMessages_2.value ? (openBlock(), createElementBlock("div", statsGridProps, [createElementVNode("div", statCardProps, [createElementVNode("div", statValueProps, toDisplayString(totalMessages_2.value.totalMessages), 1), renderCache[40] || (renderCache[40] = createElementVNode("div", {
        class: "stat-label"
      }, "总消息数", -1))]), createElementVNode("div", statCardProps_2, [createElementVNode("div", statValueProps_2, toDisplayString(totalMessages_2.value.unreadMessages), 1), renderCache[41] || (renderCache[41] = createElementVNode("div", {
        class: "stat-label"
      }, "未读消息", -1))]), createElementVNode("div", statCardProps_3, [createElementVNode("div", statValueProps_3, toDisplayString(totalMessages_2.value.readMessages), 1), renderCache[42] || (renderCache[42] = createElementVNode("div", {
        class: "stat-label"
      }, "已读消息", -1))]), createElementVNode("div", statCardProps_4, [createElementVNode("div", statValueProps_4, toDisplayString(totalMessages_2.value.todaySent), 1), renderCache[43] || (renderCache[43] = createElementVNode("div", {
        class: "stat-label"
      }, "今日发送", -1))]), createElementVNode("div", as, [renderCache[48] || (renderCache[48] = createElementVNode("div", {
        class: "stat-label"
      }, "按类型分布", -1)), createElementVNode("div", typeStatsProps, [createElementVNode("div", typeStatProps, [renderCache[44] || (renderCache[44] = createElementVNode("span", {
        class: "type-badge type-ticket"
      }, "抢票", -1)), createElementVNode("span", typeCountProps, toDisplayString(totalMessages_2.value.typeStats.ticket), 1)]), createElementVNode("div", typeStatProps_2, [renderCache[45] || (renderCache[45] = createElementVNode("span", {
        class: "type-badge type-rating"
      }, "社区", -1)), createElementVNode("span", typeCountProps_2, toDisplayString(totalMessages_2.value.typeStats.rating), 1)]), createElementVNode("div", typeStatProps_3, [renderCache[46] || (renderCache[46] = createElementVNode("span", {
        class: "type-badge type-contribution"
      }, "反馈", -1)), createElementVNode("span", typeCountProps_3, toDisplayString(totalMessages_2.value.typeStats.contribution), 1)]), createElementVNode("div", typeStatProps_4, [renderCache[47] || (renderCache[47] = createElementVNode("span", {
        class: "type-badge type-system"
      }, "系统", -1)), createElementVNode("span", typeCountProps_4, toDisplayString(totalMessages_2.value.typeStats.system), 1)])])])])) : createCommentVNode("", !0)])) : createCommentVNode("", !0)])]), createVNode(PageFooter), createVNode(Transition, {
        name: "drawer-fade"
      }, {
        default: withCtx(() => [isNumValue_3.value ? (openBlock(), createElementBlock("div", {
          key: 0,
          class: "drawer-overlay",
          onClick: renderCache[18] || (renderCache[18] = input_37 => isNumValue_3.value = !1)
        }, [createVNode(Transition, {
          name: "drawer-slide"
        }, {
          default: withCtx(() => [isNumValue_3.value && entry.value ? (openBlock(), createElementBlock("div", {
            key: 0,
            class: "drawer-content",
            onClick: renderCache[17] || (renderCache[17] = withModifiers(() => {}, ["stop"]))
          }, [createElementVNode("div", drawerHeaderProps, [createElementVNode("span", {
            class: normalizeClass(["type-badge", `type-${entry.value.type}`])
          }, toDisplayString(checkCondition_2(entry.value.type)), 3), createElementVNode("button", {
            class: "drawer-close",
            onClick: renderCache[15] || (renderCache[15] = input_38 => isNumValue_3.value = !1)
          }, [...(renderCache[49] || (renderCache[49] = [createElementVNode("svg", {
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
          })], -1)]))])]), createElementVNode("h3", drawerTitleProps, toDisplayString(entry.value.title), 1), createElementVNode("div", drawerMetaProps, [createElementVNode("span", null, "用户: " + toDisplayString(entry.value.username) + " (ID: " + toDisplayString(entry.value.userId) + ")", 1), createElementVNode("span", null, toDisplayString(formatValue(entry.value.createdAt)), 1)]), createElementVNode("div", drawerBodyProps, toDisplayString(entry.value.content), 1), createElementVNode("div", drawerFooterProps, [entry.value.isRead ? (openBlock(), createElementBlock("span", statusReadProps_2, "已读")) : (openBlock(), createElementBlock("span", statusUnreadProps_2, "未读")), createElementVNode("button", {
            class: "action-btn danger",
            onClick: renderCache[16] || (renderCache[16] = item_10 => helperFn16(entry.value.id))
          }, " 删除 ")])])) : createCommentVNode("", !0)]),
          _: 1
        })])) : createCommentVNode("", !0)]),
        _: 1
      }), createVNode(Transition, {
        name: "drawer-fade"
      }, {
        default: withCtx(() => [isNumValue_5.value ? (openBlock(), createElementBlock("div", {
          key: 0,
          class: "drawer-overlay",
          onClick: onClick_4
        }, [createVNode(Transition, {
          name: "drawer-slide"
        }, {
          default: withCtx(() => [isNumValue_5.value ? (openBlock(), createElementBlock("div", {
            key: 0,
            class: "drawer-content",
            onClick: renderCache[24] || (renderCache[24] = withModifiers(() => {}, ["stop"]))
          }, [createElementVNode("div", drawerHeaderProps_2, [createElementVNode("h3", drawerTitleTextProps, toDisplayString(disabledFilter_2.value ? "编辑模板" : "新建模板"), 1), createElementVNode("button", {
            class: "drawer-close",
            onClick: onClick_4
          }, [...(renderCache[50] || (renderCache[50] = [createElementVNode("svg", {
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
          })], -1)]))])]), createElementVNode("div", formGroupProps_5, [renderCache[51] || (renderCache[51] = createElementVNode("label", {
            class: "form-label"
          }, "模板代码 *", -1)), withDirectives(createElementVNode("input", {
            "onUpdate:modelValue": renderCache[19] || (renderCache[19] = input_40 => codeOptions.value.code = input_40),
            type: "text",
            class: "form-input",
            placeholder: "例如: TICKET_GRAB_SUCCESS",
            disabled: disabledFilter_2.value
          }, null, 8, disabledProps_6), [[vModelText, codeOptions.value.code]])]), createElementVNode("div", formGroupProps_6, [renderCache[52] || (renderCache[52] = createElementVNode("label", {
            class: "form-label"
          }, "消息类型", -1)), withDirectives(createElementVNode("select", {
            "onUpdate:modelValue": renderCache[20] || (renderCache[20] = input_41 => codeOptions.value.type = input_41),
            class: "form-select"
          }, [(openBlock(), createElementBlock(Fragment, null, renderList(list, listItem_4 => createElementVNode("option", {
            key: listItem_4.value,
            value: listItem_4.value
          }, toDisplayString(listItem_4.label), 9, valueProps_4)), 64))], 512), [[deepDirectiveOptions, codeOptions.value.type]])]), createElementVNode("div", formGroupProps_7, [renderCache[53] || (renderCache[53] = createElementVNode("label", {
            class: "form-label"
          }, "标题模板 *", -1)), withDirectives(createElementVNode("input", {
            "onUpdate:modelValue": renderCache[21] || (renderCache[21] = input_42 => codeOptions.value.titleTemplate = input_42),
            type: "text",
            class: "form-input",
            placeholder: "支持 {变量名}"
          }, null, 512), [[vModelText, codeOptions.value.titleTemplate]])]), createElementVNode("div", formGroupProps_8, [renderCache[54] || (renderCache[54] = createElementVNode("label", {
            class: "form-label"
          }, "内容模板 *", -1)), withDirectives(createElementVNode("textarea", {
            "onUpdate:modelValue": renderCache[22] || (renderCache[22] = input_43 => codeOptions.value.contentTemplate = input_43),
            class: "form-textarea",
            placeholder: "支持 {变量名}",
            rows: "4"
          }, null, 512), [[vModelText, codeOptions.value.contentTemplate]])]), createElementVNode("div", formGroupProps_9, [renderCache[56] || (renderCache[56] = createElementVNode("label", {
            class: "form-label"
          }, "状态", -1)), withDirectives(createElementVNode("select", {
            "onUpdate:modelValue": renderCache[23] || (renderCache[23] = input_44 => codeOptions.value.status = input_44),
            class: "form-select"
          }, [...(renderCache[55] || (renderCache[55] = [createElementVNode("option", {
            value: 1
          }, "启用", -1), createElementVNode("option", {
            value: 0
          }, "禁用", -1)]))], 512), [[deepDirectiveOptions, codeOptions.value.status]])]), createElementVNode("div", formActionsProps_2, [createElementVNode("button", {
            class: "secondary-btn",
            onClick: onClick_4
          }, "取消"), createElementVNode("button", {
            class: "primary-btn",
            disabled: disabledFilter_3.value,
            onClick: onClick_5
          }, toDisplayString(disabledFilter_3.value ? "保存中..." : "保存"), 9, disabledProps_7)])])) : createCommentVNode("", !0)]),
          _: 1
        })])) : createCommentVNode("", !0)]),
        _: 1
      }), createVNode(Transition, {
        name: "modal-fade"
      }, {
        default: withCtx(() => [isNumValue_8.value ? (openBlock(), createElementBlock("div", {
          key: 0,
          class: "modal-overlay",
          onClick: renderCache[27] || (renderCache[27] = input_45 => isNumValue_8.value = !1)
        }, [createVNode(Transition, {
          name: "modal-scale"
        }, {
          default: withCtx(() => [isNumValue_8.value ? (openBlock(), createElementBlock("div", {
            key: 0,
            class: "modal-content",
            onClick: renderCache[26] || (renderCache[26] = withModifiers(() => {}, ["stop"]))
          }, [renderCache[57] || (renderCache[57] = createElementVNode("h3", {
            class: "modal-title"
          }, "确认删除", -1)), createElementVNode("p", modalMessageProps, "确定要删除 " + toDisplayString(typeOptions.value?.name) + " 吗？此操作不可恢复。", 1), createElementVNode("div", modalActionsProps, [createElementVNode("button", {
            class: "modal-btn cancel",
            onClick: renderCache[25] || (renderCache[25] = input_46 => isNumValue_8.value = !1)
          }, "取消"), createElementVNode("button", {
            class: "modal-btn confirm",
            disabled: disabledFilter_4.value,
            onClick: onClick_6
          }, toDisplayString(disabledFilter_4.value ? "删除中..." : "确定"), 9, disabledProps_8)])])) : createCommentVNode("", !0)]),
          _: 1
        })])) : createCommentVNode("", !0)]),
        _: 1
      })]));
    }
  }),
  Ns = applyScopeId(Ps, [["__scopeId", "data-v-62c1fa07"]]);

export { Ns }
export default Ns
</script>
