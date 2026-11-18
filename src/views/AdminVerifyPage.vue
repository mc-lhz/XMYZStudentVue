<script>
/**
 * AdminVerifyPage —— 逆向还原组件
 * 来源 chunk: AdminVerifyPage-BoopLU4m.js
 * 路由: /admin/tickets/verify   name=admin-tickets-verify   层级=3   需登录=是
 * 职责: 验票核销
 * 说明: 保留原编译后的 render 函数（真实 Vue3 运行时 API 调用）。
 *       转写为 template 风险极高且无法保证与原始 DOM/动画 100% 一致，
 *       故按还原规范保留 render 并标注；setup 业务逻辑为原产物逐句还原。
 */
/*!
 * 页面模块：验票核销（AdminVerifyPage）
 * 路由：/admin/tickets/verify   name=admin-tickets-verify   层级=3   需登录=是
 * 功能：登录后的「验票核销」页面，承载该业务模块的视图与交互逻辑。
 * 来源：assets/AdminVerifyPage-BoopLU4m.js    站点：https://xmyzstudent.com/    日期：2026-07-21
 */
/* 导入：应用入口模块 —— Vue 运行时渲染辅助 / 全局状态(useUserStore) / 路由(useRouter) / Toast(useToast) 等 */
import { defineComponent, useUserStore, ref, onMounted, useToast, useRouter, createElementBlock, createVNode, createElementVNode, normalizeClass, createCommentVNode, toDisplayString, createTextVNode, Fragment, withDirectives, vModelText, renderList, nextTick, openBlock, applyScopeId } from "@/shared/runtime";
/* 导入：票务接口模块 —— 票据查询 / 抢票 / 核销 / 验票 / 管理审核 等语义化 API */
import { verifyAdminTicket as verifyTicket, useAdminTicketVerify as useTicket } from "@/api/ticket";
/* 导入：通用组件 —— 页面公共头部组件 */
import { PageHeader } from "@/components/PageHeader.vue";
/* 导入：通用组件 —— 页面公共底部组件 */
import { PageFooter } from "@/components/PageFooter.vue";
/* 导入：通用组件 —— 面包屑导航组件 */
import { PageBreadcrumb } from "@/components/PageBreadcrumb.vue";
/* 模板属性配置：page-container */
/* 模板属性配置：page-content */
/* 模板属性配置：content-container */
/* 模板属性配置：breadcrumb-wrapper */
const AdminVerifyPageConfig = {
    class: "page-container"
  },
  AdminVerifyPageConfig_2 = {
    class: "page-content"
  },
  AdminVerifyPageConfig_3 = {
    class: "content-container"
  },
  AdminVerifyPageConfig_4 = {
    class: "breadcrumb-wrapper"
  },
  AdminVerifyPageConfig_5 = {
    key: 0,
    class: "result-section"
  },
  resultIconProps = {
    class: "result-icon"
  },
  staticProps0 = {
    key: 0,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    "stroke-width": "2"
  },
  staticProps1 = {
    key: 1,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    "stroke-width": "2"
  },
  resultTitleProps = {
    class: "result-title"
  },
  resultDetailsProps = {
    key: 0,
    class: "result-details"
  },
  staticProps0_2 = {
    key: 0
  },
  searchSectionProps = {
    class: "search-section"
  },
  searchBoxProps = {
    class: "search-box"
  },
  disabledProps = ["disabled"],
  errorSectionProps = {
    key: 0,
    class: "error-section"
  },
  errorCardProps = {
    class: "error-card"
  },
  ticketSectionProps = {
    key: 1,
    class: "ticket-section"
  },
  ticketCardProps = {
    class: "ticket-card"
  },
  ticketHeaderProps = {
    class: "ticket-header"
  },
  ticketCodeProps = {
    class: "ticket-code"
  },
  ticketInfoProps = {
    class: "ticket-info"
  },
  infoRowProps = {
    class: "info-row"
  },
  infoValueProps = {
    class: "info-value"
  },
  infoRowProps_2 = {
    class: "info-row"
  },
  infoValueProps_2 = {
    class: "info-value"
  },
  infoRowProps_3 = {
    class: "info-row"
  },
  infoValueProps_3 = {
    class: "info-value"
  },
  infoRowProps_4 = {
    class: "info-row"
  },
  infoValueProps_4 = {
    class: "info-value"
  },
  infoRowProps_5 = {
    key: 0,
    class: "info-row"
  },
  infoValueProps_5 = {
    class: "info-value"
  },
  infoRowProps_6 = {
    key: 1,
    class: "info-row"
  },
  infoValueProps_6 = {
    class: "info-value"
  },
  extraInfoProps = {
    key: 0,
    class: "extra-info"
  },
  extraContentProps = {
    class: "extra-content"
  },
  extraLabelProps = {
    class: "extra-label"
  },
  extraValueProps = {
    class: "extra-value"
  },
  ticketActionsProps = {
    class: "ticket-actions"
  },
  disabledProps_2 = ["disabled"],
  statusHintProps = {
    key: 1,
    class: "status-hint"
  },
  De = defineComponent({
    __name: "AdminVerifyPage",
    setup(event) {
      const useRouter1 = useRouter(),
        useUserStore1 = useUserStore(),
        useToast1 = useToast(),
        refVal = ref(""),
        disabledFilter = ref(!1),
        disabledFilter_2 = ref(!1),
        user = ref(null),
        message_2 = ref(""),
        isNumValue_3 = ref(!1),
        successFilter = ref(!1),
        message_3 = ref(""),
        userNameOptions = ref({}),
        refVal10 = ref(null);
      /* 调用接口：验票查询（校验票码）（异步请求） */
      async function onClick_2() {
        const normalizedText = refVal.value.trim().toUpperCase();
        if (!normalizedText) {
          useToast1.error("请输入票码");
          return;
        }
        if (normalizedText.length !== 5) {
          useToast1.error("票码应为5位");
          return;
        }
        disabledFilter.value = !0, message_2.value = "", user.value = null;
        try {
          const verifyTicketResult = await verifyTicket(normalizedText);
          verifyTicketResult.data.code === 200 ? user.value = verifyTicketResult.data.data : message_2.value = verifyTicketResult.data.message || "未找到票据";
        } catch {
          message_2.value = "查询失败，请重试";
        } finally {
          disabledFilter.value = !1;
        }
      }
      /* 调用接口：核销票据（异步请求） */
      async function onClick_3() {
        if (user.value) {
          disabledFilter_2.value = !0;
          try {
            const ticket = await useTicket(user.value.ticketCode);
            if (ticket.data.code === 200) {
              const data = ticket.data.data;
              data.success ? (successFilter.value = !0, message_3.value = data.message || "核销成功", userNameOptions.value = {
                userName: data.userName,
                activityName: data.activityName,
                sessionName: data.sessionName,
                usedAt: data.usedAt
              }) : (successFilter.value = !1, message_3.value = data.message || "核销失败"), isNumValue_3.value = !0;
            } else useToast1.error(ticket.data.message || "核销失败");
          } catch {
            useToast1.error("核销失败，请重试");
          } finally {
            disabledFilter_2.value = !1;
          }
        }
      }
      function onClick_4() {
        refVal.value = "", user.value = null, message_2.value = "", isNumValue_3.value = !1, successFilter.value = !1, message_3.value = "", userNameOptions.value = {}, nextTick(() => {
          refVal10.value?.focus();
        });
      }
      function onClick_5() {
        isNumValue_3.value = !1, refVal.value = "", user.value = null, nextTick(() => {
          refVal10.value?.focus();
        });
      }
      function checkCondition(label_2) {
        return {
          pending: {
            label: "待审核",
            class: "status-pending",
            canUse: !1
          },
          confirmed: {
            label: "已确认",
            class: "status-confirmed",
            canUse: !0
          },
          used: {
            label: "已使用",
            class: "status-used",
            canUse: !1
          },
          cancelled: {
            label: "已取消",
            class: "status-cancelled",
            canUse: !1
          }
        }[label_2] || {
          label: label_2,
          class: "",
          canUse: !1
        };
      }
      function formatValue(input_3) {
        return new Date(input_3).toLocaleString("zh-CN", {
          year: "numeric",
          month: "2-digit",
          day: "2-digit",
          hour: "2-digit",
          minute: "2-digit"
        });
      }
      function onKeydown_2(event_2) {
        event_2.key === "Enter" && onClick_2();
      }
      return onMounted(() => {
        if (!useUserStore1.isLoggedIn || !useUserStore1.canManageTickets) {
          useToast1.error("无权访问此页面"), useRouter1.push("/");
          return;
        }
        refVal10.value?.focus();
      }), /* 渲染函数：构建组件模板 DOM 结构 */(renderContext, renderCache) => (openBlock(), createElementBlock("div", AdminVerifyPageConfig, [createVNode(PageHeader, {
        "back-to": "/admin/tickets"
      }), createElementVNode("main", AdminVerifyPageConfig_2, [createElementVNode("div", AdminVerifyPageConfig_3, [createElementVNode("div", AdminVerifyPageConfig_4, [createVNode(PageBreadcrumb)]), renderCache[16] || (renderCache[16] = createElementVNode("div", {
        class: "page-header-section"
      }, [createElementVNode("h1", {
        class: "page-title"
      }, "验票核销"), createElementVNode("p", {
        class: "page-subtitle"
      }, "输入票码查询并核销票据")], -1)), isNumValue_3.value ? (openBlock(), createElementBlock("div", AdminVerifyPageConfig_5, [createElementVNode("div", {
        class: normalizeClass(["result-card", {
          success: successFilter.value,
          error: !successFilter.value
        }])
      }, [createElementVNode("div", resultIconProps, [successFilter.value ? (openBlock(), createElementBlock("svg", staticProps0, [...(renderCache[1] || (renderCache[1] = [createElementVNode("path", {
        d: "M22 11.08V12a10 10 0 1 1-5.93-9.14"
      }, null, -1), createElementVNode("polyline", {
        points: "22 4 12 14.01 9 11.01"
      }, null, -1)]))])) : (openBlock(), createElementBlock("svg", staticProps1, [...(renderCache[2] || (renderCache[2] = [createElementVNode("circle", {
        cx: "12",
        cy: "12",
        r: "10"
      }, null, -1), createElementVNode("line", {
        x1: "15",
        y1: "9",
        x2: "9",
        y2: "15"
      }, null, -1), createElementVNode("line", {
        x1: "9",
        y1: "9",
        x2: "15",
        y2: "15"
      }, null, -1)]))]))]), createElementVNode("h2", resultTitleProps, toDisplayString(message_3.value), 1), successFilter.value && userNameOptions.value.userName ? (openBlock(), createElementBlock("div", resultDetailsProps, [createElementVNode("p", null, [renderCache[3] || (renderCache[3] = createElementVNode("strong", null, "用户：", -1)), createTextVNode(toDisplayString(userNameOptions.value.userName), 1)]), createElementVNode("p", null, [renderCache[4] || (renderCache[4] = createElementVNode("strong", null, "活动：", -1)), createTextVNode(toDisplayString(userNameOptions.value.activityName), 1)]), createElementVNode("p", null, [renderCache[5] || (renderCache[5] = createElementVNode("strong", null, "档期：", -1)), createTextVNode(toDisplayString(userNameOptions.value.sessionName), 1)]), userNameOptions.value.usedAt ? (openBlock(), createElementBlock("p", staticProps0_2, [renderCache[6] || (renderCache[6] = createElementVNode("strong", null, "核销时间：", -1)), createTextVNode(toDisplayString(formatValue(userNameOptions.value.usedAt)), 1)])) : createCommentVNode("", !0)])) : createCommentVNode("", !0), createElementVNode("button", {
        class: "continue-btn",
        onClick: onClick_5
      }, " 继续验票 ")], 2)])) : (openBlock(), createElementBlock(Fragment, {
        key: 1
      }, [createElementVNode("div", searchSectionProps, [createElementVNode("div", searchBoxProps, [withDirectives(createElementVNode("input", {
        ref_key: "inputRef",
        ref: refVal10,
        "onUpdate:modelValue": renderCache[0] || (renderCache[0] = input_5 => refVal.value = input_5),
        type: "text",
        class: "search-input",
        placeholder: "请输入5位票码",
        maxlength: "5",
        onKeydown: onKeydown_2
      }, null, 544), [[vModelText, refVal.value]]), createElementVNode("button", {
        class: "search-btn",
        onClick: onClick_2,
        disabled: disabledFilter.value
      }, toDisplayString(disabledFilter.value ? "查询中..." : "查询"), 9, disabledProps)]), renderCache[7] || (renderCache[7] = createElementVNode("p", {
        class: "search-hint"
      }, "输入票码后按回车或点击查询按钮", -1))]), message_2.value ? (openBlock(), createElementBlock("div", errorSectionProps, [createElementVNode("div", errorCardProps, [renderCache[8] || (renderCache[8] = createElementVNode("svg", {
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        "stroke-width": "2"
      }, [createElementVNode("circle", {
        cx: "12",
        cy: "12",
        r: "10"
      }), createElementVNode("line", {
        x1: "12",
        y1: "8",
        x2: "12",
        y2: "12"
      }), createElementVNode("line", {
        x1: "12",
        y1: "16",
        x2: "12.01",
        y2: "16"
      })], -1)), createElementVNode("p", null, toDisplayString(message_2.value), 1), createElementVNode("button", {
        class: "retry-btn",
        onClick: onClick_4
      }, "重新输入")])])) : createCommentVNode("", !0), user.value ? (openBlock(), createElementBlock("div", ticketSectionProps, [createElementVNode("div", ticketCardProps, [createElementVNode("div", ticketHeaderProps, [createElementVNode("div", ticketCodeProps, toDisplayString(user.value.ticketCode), 1), createElementVNode("span", {
        class: normalizeClass(["status-badge", checkCondition(user.value.status).class])
      }, toDisplayString(checkCondition(user.value.status).label), 3)]), createElementVNode("div", ticketInfoProps, [createElementVNode("div", infoRowProps, [renderCache[9] || (renderCache[9] = createElementVNode("span", {
        class: "info-label"
      }, "用户", -1)), createElementVNode("span", infoValueProps, toDisplayString(user.value.nickname || user.value.username), 1)]), createElementVNode("div", infoRowProps_2, [renderCache[10] || (renderCache[10] = createElementVNode("span", {
        class: "info-label"
      }, "活动", -1)), createElementVNode("span", infoValueProps_2, toDisplayString(user.value.activityName), 1)]), createElementVNode("div", infoRowProps_3, [renderCache[11] || (renderCache[11] = createElementVNode("span", {
        class: "info-label"
      }, "档期", -1)), createElementVNode("span", infoValueProps_3, toDisplayString(user.value.sessionName), 1)]), createElementVNode("div", infoRowProps_4, [renderCache[12] || (renderCache[12] = createElementVNode("span", {
        class: "info-label"
      }, "抢票时间", -1)), createElementVNode("span", infoValueProps_4, toDisplayString(formatValue(user.value.createdAt)), 1)]), user.value.confirmedAt ? (openBlock(), createElementBlock("div", infoRowProps_5, [renderCache[13] || (renderCache[13] = createElementVNode("span", {
        class: "info-label"
      }, "确认时间", -1)), createElementVNode("span", infoValueProps_5, toDisplayString(formatValue(user.value.confirmedAt)), 1)])) : createCommentVNode("", !0), user.value.usedAt ? (openBlock(), createElementBlock("div", infoRowProps_6, [renderCache[14] || (renderCache[14] = createElementVNode("span", {
        class: "info-label"
      }, "使用时间", -1)), createElementVNode("span", infoValueProps_6, toDisplayString(formatValue(user.value.usedAt)), 1)])) : createCommentVNode("", !0)]), user.value.userInfo && Object.keys(user.value.userInfo).length > 0 ? (openBlock(), createElementBlock("div", extraInfoProps, [renderCache[15] || (renderCache[15] = createElementVNode("h3", {
        class: "extra-title"
      }, "用户填写信息", -1)), createElementVNode("div", extraContentProps, [(openBlock(!0), createElementBlock(Fragment, null, renderList(user.value.userInfo, (listItem, renderCache_2) => (openBlock(), createElementBlock("div", {
        key: renderCache_2,
        class: "extra-row"
      }, [createElementVNode("span", extraLabelProps, toDisplayString(renderCache_2), 1), createElementVNode("span", extraValueProps, toDisplayString(listItem), 1)]))), 128))])])) : createCommentVNode("", !0), createElementVNode("div", ticketActionsProps, [createElementVNode("button", {
        class: "reset-btn",
        onClick: onClick_4
      }, " 重新查询 "), checkCondition(user.value.status).canUse ? (openBlock(), createElementBlock("button", {
        key: 0,
        class: "use-btn",
        onClick: onClick_3,
        disabled: disabledFilter_2.value
      }, toDisplayString(disabledFilter_2.value ? "核销中..." : "确认核销"), 9, disabledProps_2)) : (openBlock(), createElementBlock("div", statusHintProps, [user.value.status === "pending" ? (openBlock(), createElementBlock(Fragment, {
        key: 0
      }, [createTextVNode(" 该票据尚未审核通过，无法核销 ")], 64)) : user.value.status === "used" ? (openBlock(), createElementBlock(Fragment, {
        key: 1
      }, [createTextVNode(" 该票据已于 " + toDisplayString(formatValue(user.value.usedAt)) + " 使用 ", 1)], 64)) : user.value.status === "cancelled" ? (openBlock(), createElementBlock(Fragment, {
        key: 2
      }, [createTextVNode(" 该票据已被取消 ")], 64)) : createCommentVNode("", !0)]))])])])) : createCommentVNode("", !0)], 64))])]), createVNode(PageFooter)]));
    }
  }),
  Ke = applyScopeId(De, [["__scopeId", "data-v-7650d2f4"]]);

export { Ke }
export default Ke
</script>
