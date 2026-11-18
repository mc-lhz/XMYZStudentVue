<script>
/**
 * AdminTicketReviewPage —— 逆向还原组件
 * 来源 chunk: AdminTicketReviewPage-BtJ0fmnA.js
 * 路由: /admin/tickets/:id/review   name=admin-tickets-review   层级=4   需登录=是
 * 职责: 审票管理
 * 说明: 保留原编译后的 render 函数（真实 Vue3 运行时 API 调用）。
 *       转写为 template 风险极高且无法保证与原始 DOM/动画 100% 一致，
 *       故按还原规范保留 render 并标注；setup 业务逻辑为原产物逐句还原。
 */
/*!
 * 页面模块：审票管理（AdminTicketReviewPage）
 * 路由：/admin/tickets/:id/review   name=admin-tickets-review   层级=4   需登录=是
 * 功能：登录后的「审票管理」页面，承载该业务模块的视图与交互逻辑。
 * 来源：assets/AdminTicketReviewPage-BtJ0fmnA.js    站点：https://xmyzstudent.com/    日期：2026-07-21
 */
/* 导入：应用入口模块 —— Vue 运行时渲染辅助 / 全局状态(useUserStore) / 路由(useRouter) / Toast(useToast) 等 */
import { defineComponent, useUserStore, computed, useRoute, ref, watch, onMounted, useToast, useRouter, createElementBlock, createVNode, createElementVNode, createCommentVNode, Fragment, toDisplayString, normalizeClass, createTextVNode, withDirectives, deepDirectiveOptions, renderList, withModifiers, vModelText, openBlock, applyScopeId } from "@/shared/runtime";
/* 导入：票务接口模块 —— 票据查询 / 抢票 / 核销 / 验票 / 管理审核 等语义化 API */
import { reviewAdminTicketActivities as getAdminTicketActivityReviews, reviewAdminTicketTickets as reviewTicket, batchReviewAdminTicketTickets as batchReviewTicket, exportAdminTicketActivity, getAdminTicketActivitiesById as getAdminTicketActivity } from "@/api/ticket";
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
  pageSubtitleProps = {
    class: "page-subtitle"
  },
  filterSectionProps = {
    class: "filter-section"
  },
  filterRowProps = {
    class: "filter-row"
  },
  statusTabsProps = {
    class: "status-tabs"
  },
  disabledProps = ["disabled"],
  sessionFilterProps = {
    key: 0,
    class: "session-filter"
  },
  valueProps = ["value"],
  batchActionsProps = {
    key: 0,
    class: "batch-actions"
  },
  selectAllProps = {
    class: "select-all"
  },
  checkedProps = ["checked"],
  batchButtonsProps = {
    class: "batch-buttons"
  },
  disabledProps_2 = ["disabled"],
  disabledProps_3 = ["disabled"],
  emptyContainerProps = {
    key: 1,
    class: "empty-container"
  },
  ticketsListProps = {
    key: 2,
    class: "tickets-list"
  },
  ticketCheckboxProps = {
    key: 0,
    class: "ticket-checkbox"
  },
  checkedchangeProps = ["checked", "onChange"],
  ticketInfoProps = {
    class: "ticket-info"
  },
  ticketHeaderProps = {
    class: "ticket-header"
  },
  clickProps = ["onClick"],
  ticketUserProps = {
    class: "ticket-user"
  },
  userNameProps = {
    class: "user-name"
  },
  userIdProps = {
    class: "user-id"
  },
  ticketMetaProps = {
    class: "ticket-meta"
  },
  ticketExtraProps = {
    key: 0,
    class: "ticket-extra"
  },
  ticketActionsProps = {
    key: 1,
    class: "ticket-actions"
  },
  clickProps_2 = ["onClick"],
  clickProps_3 = ["onClick"],
  paginationProps = {
    key: 3,
    class: "pagination"
  },
  disabledProps_4 = ["disabled"],
  pageInfoProps = {
    class: "page-info"
  },
  disabledProps_5 = ["disabled"],
  modalContentProps = {
    class: "modal-content"
  },
  modalTitleProps = {
    class: "modal-title"
  },
  modalDescProps = {
    class: "modal-desc"
  },
  as = {
    class: "form-group"
  },
  modalActionsProps = {
    class: "modal-actions"
  },
  disabledProps_6 = ["disabled"],
  disabledProps_7 = ["disabled"],
  is = defineComponent({
    __name: "AdminTicketReviewPage",
    setup(us) {
      const useRouter1 = useRouter(),
        route = useRoute(),
        useUserStore1 = useUserStore(),
        useToast1 = useToast(),
        computedState = computed(() => Number(route.params.id)),
        isNumValue = ref(!0),
        disabledFilter = ref(!1),
        sessions_2 = ref(null),
        tickets_2 = ref([]),
        total_2 = ref(0),
        refVal6 = ref(1),
        refVal7 = ref(20),
        refVal8 = ref("pending"),
        refVal9 = ref("all"),
        disabledFilter_2 = ref(!1),
        refVal11 = ref([]),
        computedState_2 = computed(() => tickets_2.value.length === 0 ? !1 : tickets_2.value.every(item => refVal11.value.includes(item.id))),
        isNumValue_4 = ref(!1),
        actionFilter = ref("approve"),
        refVal14 = ref(""),
        refVal15 = ref([]);
      /* 调用接口：获取单个活动管理详情（异步请求） */
      async function loadData() {
        try {
          const adminTicketActivity = await getAdminTicketActivity(computedState.value);
          adminTicketActivity.data.code === 200 ? sessions_2.value = adminTicketActivity.data.data : (useToast1.error(adminTicketActivity.data.message || "获取活动信息失败"), useRouter1.push("/admin/tickets"));
        } catch {
          useToast1.error("获取活动信息失败"), useRouter1.push("/admin/tickets");
        }
      }
      /* 调用接口：获取活动审核列表（异步请求） */
      async function loadData_2() {
        try {
          const branchValue = refVal8.value === "all" ? void 0 : refVal8.value,
            branchValue_5 = refVal9.value === "all" ? void 0 : refVal9.value,
            adminTicketActivityReviews = await getAdminTicketActivityReviews(computedState.value, refVal6.value, refVal7.value, branchValue, branchValue_5);
          adminTicketActivityReviews.data.code === 200 ? (tickets_2.value = adminTicketActivityReviews.data.data.tickets, total_2.value = adminTicketActivityReviews.data.data.total) : useToast1.error(adminTicketActivityReviews.data.message || "获取票据列表失败");
        } catch {
          useToast1.error("获取票据列表失败");
        } finally {
          isNumValue.value = !1;
        }
      }
      async function helperFn2() {
        isNumValue.value = !0, await loadData(), await loadData_2();
      }
      function onChange_2() {
        computedState_2.value ? refVal11.value = [] : refVal11.value = tickets_2.value.map(item_2 => item_2.id);
      }
      function helperFn4(input) {
        const matchedIndex = refVal11.value.indexOf(input);
        matchedIndex > -1 ? refVal11.value.splice(matchedIndex, 1) : refVal11.value.push(input);
      }
      function helperFn5(item_3, extra) {
        refVal15.value = [item_3.id], actionFilter.value = extra, refVal14.value = "", isNumValue_4.value = !0;
      }
      function helperFn6(input_3) {
        if (refVal11.value.length === 0) {
          useToast1.error("请先选择票据");
          return;
        }
        refVal15.value = [...refVal11.value], actionFilter.value = input_3, refVal14.value = "", isNumValue_4.value = !0;
      }
      /* 调用接口：审核单张票据、批量审核票据（异步请求） */
      async function onClick_2() {
        if (refVal15.value.length !== 0) {
          disabledFilter.value = !0;
          try {
            if (refVal15.value.length === 1) {
              const localValue_5 = refVal15.value[0];
              if (localValue_5 === void 0) return;
              const reviewTicketResult = await reviewTicket(localValue_5, {
                action: actionFilter.value,
                adminNote: refVal14.value || void 0
              });
              reviewTicketResult.data.code === 200 ? (useToast1.success("审核成功"), isNumValue_4.value = !1, refVal11.value = [], loadData_2()) : useToast1.error(reviewTicketResult.data.message || "审核失败");
            } else {
              const batchReviewTicketResult = await batchReviewTicket({
                ticketIds: refVal15.value,
                action: actionFilter.value,
                adminNote: refVal14.value || void 0
              });
              batchReviewTicketResult.data.code === 200 ? (useToast1.success(`审核完成：成功 ${batchReviewTicketResult.data.data.success_count} 张，失败 ${batchReviewTicketResult.data.data.failed_count} 张`), isNumValue_4.value = !1, refVal11.value = [], loadData_2()) : useToast1.error(batchReviewTicketResult.data.message || "审核失败");
            }
          } catch {
            useToast1.error("审核失败");
          } finally {
            disabledFilter.value = !1;
          }
        }
      }
      function checkCondition(label_2) {
        return {
          pending: {
            label: "待审核",
            class: "status-pending"
          },
          confirmed: {
            label: "已确认",
            class: "status-confirmed"
          },
          used: {
            label: "已使用",
            class: "status-used"
          },
          cancelled: {
            label: "已取消",
            class: "status-cancelled"
          }
        }[label_2] || {
          label: label_2,
          class: ""
        };
      }
      function formatValue(input_5) {
        return new Date(input_5).toLocaleString("zh-CN", {
          month: "2-digit",
          day: "2-digit",
          hour: "2-digit",
          minute: "2-digit"
        });
      }
      function helperFn10(input_6) {
        navigator.clipboard.writeText(input_6).then(() => {
          useToast1.success("已复制票码");
        });
      }
      /* 调用接口：导出活动数据（异步请求） */
      async function onClick_3() {
        if (!disabledFilter_2.value) {
          disabledFilter_2.value = !0;
          try {
            const branchValue_6 = refVal8.value === "all" ? void 0 : refVal8.value,
              branchValue_7 = refVal9.value === "all" ? void 0 : refVal9.value,
              exportAdminTicketActivityResult = await exportAdminTicketActivity(computedState.value, branchValue_6, branchValue_7);
            exportAdminTicketActivityResult.success ? useToast1.success("导出成功") : useToast1.error(exportAdminTicketActivityResult.error || "导出失败，请稍后重试");
          } catch {
            useToast1.error("导出失败，请稍后重试");
          } finally {
            disabledFilter_2.value = !1;
          }
        }
      }
      return watch(refVal8, () => {
        refVal6.value = 1, refVal11.value = [], loadData_2();
      }), watch(refVal9, () => {
        refVal6.value = 1, refVal11.value = [], loadData_2();
      }), onMounted(() => {
        if (!useUserStore1.isLoggedIn || !useUserStore1.canManageTickets) {
          useToast1.error("无权访问此页面"), useRouter1.push("/");
          return;
        }
        helperFn2();
      }), /* 渲染函数：构建组件模板 DOM 结构 */(item_4, renderCache) => (openBlock(), createElementBlock("div", pageContainerProps, [createVNode(PageHeader, {
        "back-to": `/admin/tickets/${computedState.value}`
      }, null, 8, ["back-to"]), createElementVNode("main", pageContentProps, [createElementVNode("div", contentContainerProps, [createElementVNode("div", breadcrumbWrapperProps, [createVNode(PageBreadcrumb)]), isNumValue.value ? (openBlock(), createElementBlock("div", loadingContainerProps, [...(renderCache[12] || (renderCache[12] = [createElementVNode("div", {
        class: "loading-spinner"
      }, null, -1), createElementVNode("p", null, "加载中...", -1)]))])) : (openBlock(), createElementBlock(Fragment, {
        key: 1
      }, [createElementVNode("div", pageHeaderSectionProps, [renderCache[13] || (renderCache[13] = createElementVNode("h1", {
        class: "page-title"
      }, "审票管理", -1)), createElementVNode("p", pageSubtitleProps, toDisplayString(sessions_2.value?.name), 1)]), createElementVNode("div", filterSectionProps, [createElementVNode("div", filterRowProps, [createElementVNode("div", statusTabsProps, [createElementVNode("button", {
        class: normalizeClass(["status-tab", {
          active: refVal8.value === "pending"
        }]),
        onClick: renderCache[0] || (renderCache[0] = input_7 => refVal8.value = "pending")
      }, " 待审核 ", 2), createElementVNode("button", {
        class: normalizeClass(["status-tab", {
          active: refVal8.value === "confirmed"
        }]),
        onClick: renderCache[1] || (renderCache[1] = input_8 => refVal8.value = "confirmed")
      }, " 已确认 ", 2), createElementVNode("button", {
        class: normalizeClass(["status-tab", {
          active: refVal8.value === "used"
        }]),
        onClick: renderCache[2] || (renderCache[2] = input_9 => refVal8.value = "used")
      }, " 已使用 ", 2), createElementVNode("button", {
        class: normalizeClass(["status-tab", {
          active: refVal8.value === "all"
        }]),
        onClick: renderCache[3] || (renderCache[3] = input_10 => refVal8.value = "all")
      }, " 全部 ", 2)]), createElementVNode("button", {
        class: "export-btn",
        onClick: onClick_3,
        disabled: disabledFilter_2.value
      }, [renderCache[14] || (renderCache[14] = createElementVNode("svg", {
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
      })], -1)), createTextVNode(" " + toDisplayString(disabledFilter_2.value ? "导出中..." : "导出"), 1)], 8, disabledProps)]), sessions_2.value && sessions_2.value.sessions.length > 1 ? (openBlock(), createElementBlock("div", sessionFilterProps, [renderCache[16] || (renderCache[16] = createElementVNode("label", {
        class: "filter-label"
      }, "档期：", -1)), withDirectives(createElementVNode("select", {
        "onUpdate:modelValue": renderCache[4] || (renderCache[4] = input_11 => refVal9.value = input_11),
        class: "filter-select"
      }, [renderCache[15] || (renderCache[15] = createElementVNode("option", {
        value: "all"
      }, "全部档期", -1)), (openBlock(!0), createElementBlock(Fragment, null, renderList(sessions_2.value.sessions, listItem => (openBlock(), createElementBlock("option", {
        key: listItem.id,
        value: listItem.id
      }, toDisplayString(listItem.name), 9, valueProps))), 128))], 512), [[deepDirectiveOptions, refVal9.value]])])) : createCommentVNode("", !0)]), tickets_2.value.length > 0 && refVal8.value === "pending" ? (openBlock(), createElementBlock("div", batchActionsProps, [createElementVNode("label", selectAllProps, [createElementVNode("input", {
        type: "checkbox",
        checked: computedState_2.value,
        onChange: onChange_2
      }, null, 40, checkedProps), renderCache[17] || (renderCache[17] = createElementVNode("span", null, "全选", -1))]), createElementVNode("div", batchButtonsProps, [createElementVNode("button", {
        class: "batch-btn approve",
        disabled: refVal11.value.length === 0,
        onClick: renderCache[5] || (renderCache[5] = input_12 => helperFn6("approve"))
      }, " 批量通过 (" + toDisplayString(refVal11.value.length) + ") ", 9, disabledProps_2), createElementVNode("button", {
        class: "batch-btn reject",
        disabled: refVal11.value.length === 0,
        onClick: renderCache[6] || (renderCache[6] = input_13 => helperFn6("reject"))
      }, " 批量驳回 (" + toDisplayString(refVal11.value.length) + ") ", 9, disabledProps_3)])])) : createCommentVNode("", !0), tickets_2.value.length === 0 ? (openBlock(), createElementBlock("div", emptyContainerProps, [renderCache[18] || (renderCache[18] = createElementVNode("div", {
        class: "empty-icon"
      }, [createElementVNode("svg", {
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        "stroke-width": "1.5"
      }, [createElementVNode("path", {
        d: "M9 12l2 2 4-4"
      }), createElementVNode("rect", {
        x: "3",
        y: "4",
        width: "18",
        height: "18",
        rx: "2",
        ry: "2"
      })])], -1)), renderCache[19] || (renderCache[19] = createElementVNode("h2", null, "暂无票据", -1)), createElementVNode("p", null, "没有" + toDisplayString(refVal8.value === "all" ? "" : "该状态的") + "票据", 1)])) : (openBlock(), createElementBlock("div", ticketsListProps, [(openBlock(!0), createElementBlock(Fragment, null, renderList(tickets_2.value, user => (openBlock(), createElementBlock("div", {
        key: user.id,
        class: normalizeClass(["ticket-card", {
          selected: refVal11.value.includes(user.id)
        }])
      }, [refVal8.value === "pending" ? (openBlock(), createElementBlock("div", ticketCheckboxProps, [createElementVNode("input", {
        type: "checkbox",
        checked: refVal11.value.includes(user.id),
        onChange: item_5 => helperFn4(user.id)
      }, null, 40, checkedchangeProps)])) : createCommentVNode("", !0), createElementVNode("div", ticketInfoProps, [createElementVNode("div", ticketHeaderProps, [createElementVNode("span", {
        class: "ticket-code",
        onClick: input_15 => helperFn10(user.ticketCode)
      }, toDisplayString(user.ticketCode), 9, clickProps), createElementVNode("span", {
        class: normalizeClass(["status-badge", checkCondition(user.status).class])
      }, toDisplayString(checkCondition(user.status).label), 3)]), createElementVNode("div", ticketUserProps, [createElementVNode("span", userNameProps, toDisplayString(user.nickname || user.username), 1), createElementVNode("span", userIdProps, "@" + toDisplayString(user.username), 1)]), createElementVNode("div", ticketMetaProps, [createElementVNode("span", null, toDisplayString(user.sessionName), 1), renderCache[20] || (renderCache[20] = createElementVNode("span", {
        class: "meta-divider"
      }, "·", -1)), createElementVNode("span", null, toDisplayString(formatValue(user.createdAt)), 1)]), user.userInfo && Object.keys(user.userInfo).length > 0 ? (openBlock(), createElementBlock("div", ticketExtraProps, [(openBlock(!0), createElementBlock(Fragment, null, renderList(user.userInfo, (listItem_2, renderCache_2) => (openBlock(), createElementBlock("span", {
        key: renderCache_2,
        class: "extra-item"
      }, toDisplayString(renderCache_2) + ": " + toDisplayString(listItem_2), 1))), 128))])) : createCommentVNode("", !0)]), user.status === "pending" ? (openBlock(), createElementBlock("div", ticketActionsProps, [createElementVNode("button", {
        class: "action-btn approve",
        onClick: input_16 => helperFn5(user, "approve")
      }, " 通过 ", 8, clickProps_2), createElementVNode("button", {
        class: "action-btn reject",
        onClick: input_17 => helperFn5(user, "reject")
      }, " 驳回 ", 8, clickProps_3)])) : createCommentVNode("", !0)], 2))), 128))])), total_2.value > refVal7.value ? (openBlock(), createElementBlock("div", paginationProps, [createElementVNode("button", {
        class: "page-btn",
        disabled: refVal6.value === 1,
        onClick: renderCache[7] || (renderCache[7] = input_18 => {
          refVal6.value--, loadData_2();
        })
      }, " 上一页 ", 8, disabledProps_4), createElementVNode("span", pageInfoProps, toDisplayString(refVal6.value) + " / " + toDisplayString(Math.ceil(total_2.value / refVal7.value)), 1), createElementVNode("button", {
        class: "page-btn",
        disabled: refVal6.value >= Math.ceil(total_2.value / refVal7.value),
        onClick: renderCache[8] || (renderCache[8] = input_19 => {
          refVal6.value++, loadData_2();
        })
      }, " 下一页 ", 8, disabledProps_5)])) : createCommentVNode("", !0)], 64))])]), createVNode(PageFooter), isNumValue_4.value ? (openBlock(), createElementBlock("div", {
        key: 0,
        class: "modal-overlay",
        onClick: renderCache[11] || (renderCache[11] = withModifiers(input_20 => isNumValue_4.value = !1, ["self"]))
      }, [createElementVNode("div", modalContentProps, [createElementVNode("h3", modalTitleProps, toDisplayString(actionFilter.value === "approve" ? "确认通过" : "确认驳回"), 1), createElementVNode("p", modalDescProps, toDisplayString(refVal15.value.length === 1 ? "即将审核 1 张票据" : `即将批量审核 ${refVal15.value.length} 张票据`), 1), createElementVNode("div", as, [renderCache[21] || (renderCache[21] = createElementVNode("label", {
        class: "form-label"
      }, "备注（可选）", -1)), withDirectives(createElementVNode("textarea", {
        "onUpdate:modelValue": renderCache[9] || (renderCache[9] = input_21 => refVal14.value = input_21),
        class: "form-textarea",
        placeholder: "添加审核备注...",
        rows: "2"
      }, null, 512), [[vModelText, refVal14.value]])]), createElementVNode("div", modalActionsProps, [createElementVNode("button", {
        class: "modal-btn cancel",
        onClick: renderCache[10] || (renderCache[10] = input_22 => isNumValue_4.value = !1),
        disabled: disabledFilter.value
      }, " 取消 ", 8, disabledProps_6), createElementVNode("button", {
        class: normalizeClass(["modal-btn confirm", {
          danger: actionFilter.value === "reject"
        }]),
        onClick: onClick_2,
        disabled: disabledFilter.value
      }, toDisplayString(disabledFilter.value ? "处理中..." : actionFilter.value === "approve" ? "确认通过" : "确认驳回"), 11, disabledProps_7)])])])) : createCommentVNode("", !0)]));
    }
  }),
  fs = applyScopeId(is, [["__scopeId", "data-v-866c3ef1"]]);

export { fs }
export default fs
</script>
