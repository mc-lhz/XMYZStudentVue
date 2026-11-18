<script>
/**
 * TicketDetailPage —— 逆向还原组件
 * 来源 chunk: TicketDetailPage-CT_rzMiP.js
 * 路由: /ticket/:id   name=ticket-detail   层级=2   需登录=否
 * 职责: 活动详情
 * 说明: 保留原编译后的 render 函数（真实 Vue3 运行时 API 调用）。
 *       转写为 template 风险极高且无法保证与原始 DOM/动画 100% 一致，
 *       故按还原规范保留 render 并标注；setup 业务逻辑为原产物逐句还原。
 */
/*!
 * 页面模块：活动详情（TicketDetailPage）
 * 路由：/ticket/:id   name=ticket-detail   层级=2   需登录=否
 * 功能：公开的「活动详情」页面，承载该业务模块的视图与交互逻辑。
 * 来源：assets/TicketDetailPage-CT_rzMiP.js    站点：https://xmyzstudent.com/    日期：2026-07-21
 */
/* 导入：应用入口模块 —— Vue 运行时渲染辅助 / 全局状态(useUserStore) / 路由(useRouter) / Toast(useToast) 等 */
import { defineComponent, useUserStore, computed, useRoute, ref, onMounted, onUnmounted, createElementBlock, createVNode, createElementVNode, createCommentVNode, Fragment, toDisplayString, normalizeClass, createTextVNode, renderList, withCtx, Transition, useToast, useRouter, withModifiers, withDirectives, vModelText, directiveHooks, openBlock, applyScopeId } from "@/shared/runtime";
/* 导入：票务接口模块 —— 票据查询 / 抢票 / 核销 / 验票 / 管理审核 等语义化 API */
import { getTicketActivitiesById as getTicketActivity, getTicketsMyActivityById as getMyActivityTickets, grabTickets as grabTicket } from "@/api/ticket";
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
  activityHeaderProps = {
    class: "activity-header"
  },
  activityCoverProps = {
    key: 0,
    class: "activity-cover"
  },
  srcaltProps = ["src", "alt"],
  activityInfoProps = {
    class: "activity-info"
  },
  activityTitleRowProps = {
    class: "activity-title-row"
  },
  activityTitleProps = {
    class: "activity-title"
  },
  activityDescProps = {
    key: 0,
    class: "activity-desc"
  },
  activityMetaProps = {
    class: "activity-meta"
  },
  metaTagProps = {
    key: 0,
    class: "meta-tag campus"
  },
  metaTagProps_2 = {
    key: 1,
    class: "meta-tag approval"
  },
  metaTagProps_3 = {
    class: "meta-tag limit"
  },
  campusNoticeProps = {
    key: 0,
    class: "campus-notice"
  },
  campusNoticeProps_2 = {
    key: 1,
    class: "campus-notice warning"
  },
  sessionsSectionProps = {
    class: "sessions-section"
  },
  emptySessionsProps = {
    key: 0,
    class: "empty-sessions"
  },
  sessionsListProps = {
    key: 1,
    class: "sessions-list"
  },
  sessionMainProps = {
    class: "session-main"
  },
  sessionInfoProps = {
    class: "session-info"
  },
  sessionNameProps = {
    class: "session-name"
  },
  sessionDescProps = {
    key: 0,
    class: "session-desc"
  },
  sessionTimeProps = {
    class: "session-time"
  },
  sessionStatsProps = {
    class: "session-stats"
  },
  ticketsCountProps = {
    class: "tickets-count"
  },
  availableProps = {
    class: "available"
  },
  totalProps = {
    class: "total"
  },
  sessionFooterProps = {
    class: "session-footer"
  },
  countdownProps = {
    key: 0,
    class: "countdown"
  },
  hasTicketHintProps = {
    key: 1,
    class: "has-ticket-hint"
  },
  disabledclickProps = ["disabled", "onClick"],
  grabFormProps = {
    class: "grab-form"
  },
  formLabelProps = {
    class: "form-label"
  },
  requiredProps = {
    key: 0,
    class: "required"
  },
  updatemodelValueplaceholderProps = ["onUpdate:modelValue", "placeholder"],
  updatemodelValuetypeplaceholderProps = ["onUpdate:modelValue", "type", "placeholder"],
  modalActionsProps = {
    class: "modal-actions"
  },
  disabledProps = ["disabled"],
  disabledProps_2 = ["disabled"],
  ticketCodeProps = {
    class: "ticket-code"
  },
  ticketCodeHintProps = {
    class: "ticket-code-hint"
  },
  ut = defineComponent({
    __name: "TicketDetailPage",
    setup(item_6) {
      const route = useRoute(),
        useRouter1 = useRouter(),
        useUserStore1 = useUserStore(),
        useToast1 = useToast(),
        computedState = computed(() => Number(route.params.id)),
        isNumValue = ref(!0),
        config_2 = ref(null),
        tickets_2 = ref([]),
        disabledFilter = ref(!1),
        refVal5 = ref(null),
        isNumValue_3 = ref(!1),
        refVal7 = ref({}),
        isNumValue_4 = ref(!1),
        ticketCode_2 = ref(""),
        refVal10 = ref({});
      let setIntervalResult = null;
      const computedState_2 = computed(() => config_2.value?.config?.require_campus_binding ?? !1),
        computedState_3 = computed(() => useUserStore1.campusBinding?.isBound ?? !1),
        computedState_4 = computed(() => useUserStore1.campusBinding?.isClassInfoExpired ?? !1),
        computedState_5 = computed(() => computedState_2.value ? computedState_3.value && !computedState_4.value : !0);
      /* 调用接口：获取活动详情（票务）、获取我参与的某活动票据（异步请求） */
      async function loadData() {
        try {
          const [localValue_3, localValue_4] = await Promise.all([getTicketActivity(computedState.value), getMyActivityTickets(computedState.value)]);
          localValue_3.data.code === 200 ? (config_2.value = localValue_3.data.data, helperFn1(), config_2.value?.config?.require_campus_binding && (await useUserStore1.fetchCampusBinding())) : (useToast1.error(localValue_3.data.message || "获取活动详情失败"), useRouter1.push("/ticket")), localValue_4.data.code === 200 && (tickets_2.value = localValue_4.data.data.tickets);
        } catch {
          useToast1.error("获取活动详情失败"), useRouter1.push("/ticket");
        } finally {
          isNumValue.value = !1;
        }
      }
      function helperFn1() {
        config_2.value?.config?.extra_info_fields && (refVal7.value = {}, config_2.value.config.extra_info_fields.forEach(item => {
          refVal7.value[item.name] = "";
        }));
      }
      function buildList(canGrab_2) {
        if (!canGrab_2.canGrab) {
          canGrab_2.status === "waiting" ? useToast1.info("该场次尚未开始抢票") : canGrab_2.status === "ended" ? useToast1.info("该场次已结束") : canGrab_2.availableTickets <= 0 && useToast1.info("该场次票已售罄");
          return;
        }
        if (tickets_2.value.find(item_2 => item_2.sessionId === canGrab_2.id && item_2.status !== "cancelled")) {
          useToast1.warning("您已有该场次的票据");
          return;
        }
        const numValue = config_2.value?.config?.max_tickets_per_user || 1;
        if (tickets_2.value.filter(item_3 => item_3.status !== "cancelled").length >= numValue) {
          useToast1.warning(`每人最多抢 ${numValue} 张票`);
          return;
        }
        if (config_2.value?.config?.require_campus_binding) {
          if (!useUserStore1.campusBinding?.isBound) {
            useToast1.warning("该活动需要绑定校园网账号");
            return;
          }
          if (useUserStore1.campusBinding?.isClassInfoExpired) {
            useToast1.warning("校园网账号需要更新，请重新绑定");
            return;
          }
        }
        refVal5.value = canGrab_2, config_2.value?.config?.require_extra_info && config_2.value.config.extra_info_fields?.length ? isNumValue_3.value = !0 : onClick_2();
      }
      /* 调用接口：抢票（锁定/下单名额）、获取我参与的某活动票据、获取活动详情（票务）（异步请求） */
      async function onClick_2() {
        if (refVal5.value) {
          if (config_2.value?.config?.require_extra_info && config_2.value.config.extra_info_fields?.length) {
            for (const required_2 of config_2.value.config.extra_info_fields) if (required_2.required && !refVal7.value[required_2.name]?.trim()) {
              useToast1.warning(`请填写${required_2.label}`);
              return;
            }
          }
          disabledFilter.value = !0;
          try {
            const obj = {
              sessionId: refVal5.value.id
            };
            config_2.value?.config?.require_extra_info && (obj.userInfo = {
              ...refVal7.value
            });
            const grabTicketResult = await grabTicket(obj);
            if (grabTicketResult.data.code === 200 && grabTicketResult.data.data.success) {
              isNumValue_3.value = !1, ticketCode_2.value = grabTicketResult.data.data.ticketCode || "", isNumValue_4.value = !0;
              const myActivityTickets = await getMyActivityTickets(computedState.value);
              myActivityTickets.data.code === 200 && (tickets_2.value = myActivityTickets.data.data.tickets);
              const ticketActivity = await getTicketActivity(computedState.value);
              ticketActivity.data.code === 200 && (config_2.value = ticketActivity.data.data);
            } else useToast1.error(grabTicketResult.data.data?.message || grabTicketResult.data.message || "抢票失败");
          } catch {
            useToast1.error("抢票失败，请重试");
          } finally {
            disabledFilter.value = !1;
          }
        }
      }
      function onClick_3() {
        isNumValue_3.value = !1, refVal5.value = null, helperFn1();
      }
      function onClick_4() {
        isNumValue_4.value = !1, ticketCode_2.value = "";
      }
      function onClick_5() {
        useRouter1.push("/ticket/my");
      }
      function onClick_6() {
        useRouter1.push("/profile");
      }
      function checkCondition(label_2) {
        return {
          active: {
            label: "进行中",
            class: "status-active"
          },
          published: {
            label: "即将开始",
            class: "status-published"
          },
          ended: {
            label: "已结束",
            class: "status-ended"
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
      function checkCondition_2(status_2) {
        return status_2.status === "cancelled" ? {
          label: "已取消",
          class: "session-cancelled"
        } : status_2.status === "ended" ? {
          label: "已结束",
          class: "session-ended"
        } : status_2.status === "waiting" ? {
          label: "未开始",
          class: "session-waiting"
        } : status_2.availableTickets <= 0 ? {
          label: "已售罄",
          class: "session-soldout"
        } : {
          label: "抢票中",
          class: "session-active"
        };
      }
      function formatValue(input_5) {
        return new Date(input_5).toLocaleString("zh-CN", {
          year: "numeric",
          month: "2-digit",
          day: "2-digit",
          hour: "2-digit",
          minute: "2-digit"
        });
      }
      function checkCondition_3(input_6) {
        const time = new Date().getTime(),
          diffValue = new Date(input_6).getTime() - time;
        if (diffValue <= 0) return "";
        const roundedValue = Math.floor(diffValue / (1e3 * 60 * 60 * 24)),
          roundedValue_2 = Math.floor(diffValue % (1e3 * 60 * 60 * 24) / (1e3 * 60 * 60)),
          roundedValue_3 = Math.floor(diffValue % (1e3 * 60 * 60) / (1e3 * 60)),
          roundedValue_4 = Math.floor(diffValue % (1e3 * 60) / 1e3);
        return roundedValue > 0 ? `${roundedValue}天${roundedValue_2}小时后开始` : roundedValue_2 > 0 ? `${roundedValue_2}小时${roundedValue_3}分钟后开始` : roundedValue_3 > 0 ? `${roundedValue_3}分${roundedValue_4}秒后开始` : `${roundedValue_4}秒后开始`;
      }
      function helperFn13() {
        if (!config_2.value?.sessions) return;
        const obj = {};
        config_2.value.sessions.forEach(item_4 => {
          item_4.status === "waiting" && (obj[item_4.id] = checkCondition_3(item_4.startTime));
        }), refVal10.value = obj;
      }
      function checkCondition_4(input_7) {
        return tickets_2.value.some(item_5 => item_5.sessionId === input_7 && item_5.status !== "cancelled");
      }
      return onMounted(() => {
        loadData(), setIntervalResult = setInterval(helperFn13, 1e3);
      }), onUnmounted(() => {
        setIntervalResult && clearInterval(setIntervalResult);
      }), /* 渲染函数：构建组件模板 DOM 结构 */(renderContext, renderCache) => (openBlock(), createElementBlock("div", pageContainerProps, [createVNode(PageHeader, {
        "back-to": "/ticket"
      }), createElementVNode("main", pageContentProps, [createElementVNode("div", contentContainerProps, [createElementVNode("div", breadcrumbWrapperProps, [createVNode(PageBreadcrumb)]), isNumValue.value ? (openBlock(), createElementBlock("div", loadingContainerProps, [...(renderCache[2] || (renderCache[2] = [createElementVNode("div", {
        class: "loading-spinner"
      }, null, -1), createElementVNode("p", null, "加载中...", -1)]))])) : config_2.value ? (openBlock(), createElementBlock(Fragment, {
        key: 1
      }, [createElementVNode("div", activityHeaderProps, [config_2.value.imageUrl ? (openBlock(), createElementBlock("div", activityCoverProps, [createElementVNode("img", {
        src: config_2.value.imageUrl,
        alt: config_2.value.name
      }, null, 8, srcaltProps)])) : createCommentVNode("", !0), createElementVNode("div", activityInfoProps, [createElementVNode("div", activityTitleRowProps, [createElementVNode("h1", activityTitleProps, toDisplayString(config_2.value.name), 1), createElementVNode("span", {
        class: normalizeClass(["status-tag", checkCondition(config_2.value.status).class])
      }, toDisplayString(checkCondition(config_2.value.status).label), 3)]), config_2.value.description ? (openBlock(), createElementBlock("p", activityDescProps, toDisplayString(config_2.value.description), 1)) : createCommentVNode("", !0), createElementVNode("div", activityMetaProps, [config_2.value.config.require_campus_binding ? (openBlock(), createElementBlock("span", metaTagProps, [...(renderCache[3] || (renderCache[3] = [createElementVNode("svg", {
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        "stroke-width": "2"
      }, [createElementVNode("path", {
        d: "M22 10v6M2 10l10-5 10 5-10 5z"
      }), createElementVNode("path", {
        d: "M6 12v5c3 3 9 3 12 0v-5"
      })], -1), createTextVNode(" 需绑定校园网 ", -1)]))])) : createCommentVNode("", !0), config_2.value.config.require_approval ? (openBlock(), createElementBlock("span", metaTagProps_2, [...(renderCache[4] || (renderCache[4] = [createElementVNode("svg", {
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        "stroke-width": "2"
      }, [createElementVNode("path", {
        d: "M9 12l2 2 4-4"
      }), createElementVNode("circle", {
        cx: "12",
        cy: "12",
        r: "10"
      })], -1), createTextVNode(" 需审核 ", -1)]))])) : createCommentVNode("", !0), createElementVNode("span", metaTagProps_3, [renderCache[5] || (renderCache[5] = createElementVNode("svg", {
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        "stroke-width": "2"
      }, [createElementVNode("path", {
        d: "M15 5v2m0 4v2m0 4v2M5 5a2 2 0 00-2 2v3a2 2 0 110 4v3a2 2 0 002 2h14a2 2 0 002-2v-3a2 2 0 110-4V7a2 2 0 00-2-2H5z"
      })], -1)), createTextVNode(" 每人限 " + toDisplayString(config_2.value.config.max_tickets_per_user) + " 张 ", 1)])])])]), computedState_2.value && !computedState_3.value ? (openBlock(), createElementBlock("div", campusNoticeProps, [renderCache[6] || (renderCache[6] = createElementVNode("svg", {
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        "stroke-width": "2"
      }, [createElementVNode("path", {
        d: "M22 10v6M2 10l10-5 10 5-10 5z"
      }), createElementVNode("path", {
        d: "M6 12v5c3 3 9 3 12 0v-5"
      })], -1)), renderCache[7] || (renderCache[7] = createElementVNode("span", null, "该活动需要绑定校园网账号", -1)), createElementVNode("button", {
        class: "notice-btn",
        onClick: onClick_6
      }, "前往绑定")])) : computedState_2.value && computedState_4.value ? (openBlock(), createElementBlock("div", campusNoticeProps_2, [renderCache[8] || (renderCache[8] = createElementVNode("svg", {
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        "stroke-width": "2"
      }, [createElementVNode("path", {
        d: "M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"
      }), createElementVNode("line", {
        x1: "12",
        y1: "9",
        x2: "12",
        y2: "13"
      }), createElementVNode("line", {
        x1: "12",
        y1: "17",
        x2: "12.01",
        y2: "17"
      })], -1)), renderCache[9] || (renderCache[9] = createElementVNode("span", null, "校园网账号需要更新，请重新绑定以更新高二分班信息", -1)), createElementVNode("button", {
        class: "notice-btn",
        onClick: onClick_6
      }, "前往更新")])) : createCommentVNode("", !0), tickets_2.value.length > 0 ? (openBlock(), createElementBlock("div", {
        key: 2,
        class: "my-tickets-notice",
        onClick: onClick_5
      }, [renderCache[10] || (renderCache[10] = createElementVNode("svg", {
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        "stroke-width": "2"
      }, [createElementVNode("path", {
        d: "M15 5v2m0 4v2m0 4v2M5 5a2 2 0 00-2 2v3a2 2 0 110 4v3a2 2 0 002 2h14a2 2 0 002-2v-3a2 2 0 110-4V7a2 2 0 00-2-2H5z"
      })], -1)), createElementVNode("span", null, "您已有 " + toDisplayString(tickets_2.value.length) + " 张票据", 1), renderCache[11] || (renderCache[11] = createElementVNode("svg", {
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        "stroke-width": "2"
      }, [createElementVNode("polyline", {
        points: "9 18 15 12 9 6"
      })], -1))])) : createCommentVNode("", !0), createElementVNode("section", sessionsSectionProps, [renderCache[16] || (renderCache[16] = createElementVNode("h2", {
        class: "section-title"
      }, "场次列表", -1)), config_2.value.sessions.length === 0 ? (openBlock(), createElementBlock("div", emptySessionsProps, [...(renderCache[12] || (renderCache[12] = [createElementVNode("p", null, "暂无场次信息", -1)]))])) : (openBlock(), createElementBlock("div", sessionsListProps, [(openBlock(!0), createElementBlock(Fragment, null, renderList(config_2.value.sessions, canGrab_3 => (openBlock(), createElementBlock("div", {
        key: canGrab_3.id,
        class: normalizeClass(["session-card", {
          "session-disabled": !canGrab_3.canGrab,
          "session-has-ticket": checkCondition_4(canGrab_3.id)
        }])
      }, [createElementVNode("div", sessionMainProps, [createElementVNode("div", sessionInfoProps, [createElementVNode("h3", sessionNameProps, toDisplayString(canGrab_3.name), 1), canGrab_3.description ? (openBlock(), createElementBlock("p", sessionDescProps, toDisplayString(canGrab_3.description), 1)) : createCommentVNode("", !0), createElementVNode("div", sessionTimeProps, [renderCache[13] || (renderCache[13] = createElementVNode("svg", {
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
      })], -1)), createTextVNode(" " + toDisplayString(formatValue(canGrab_3.startTime)) + " - " + toDisplayString(formatValue(canGrab_3.endTime)), 1)])]), createElementVNode("div", sessionStatsProps, [createElementVNode("div", ticketsCountProps, [createElementVNode("span", availableProps, toDisplayString(canGrab_3.availableTickets), 1), renderCache[14] || (renderCache[14] = createElementVNode("span", {
        class: "divider"
      }, "/", -1)), createElementVNode("span", totalProps, toDisplayString(canGrab_3.totalTickets), 1)]), renderCache[15] || (renderCache[15] = createElementVNode("div", {
        class: "tickets-label"
      }, "剩余/总数", -1))])]), createElementVNode("div", sessionFooterProps, [createElementVNode("span", {
        class: normalizeClass(["session-status", checkCondition_2(canGrab_3).class])
      }, toDisplayString(checkCondition_2(canGrab_3).label), 3), canGrab_3.status === "waiting" && refVal10.value[canGrab_3.id] ? (openBlock(), createElementBlock("span", countdownProps, toDisplayString(refVal10.value[canGrab_3.id]), 1)) : checkCondition_4(canGrab_3.id) ? (openBlock(), createElementBlock("span", hasTicketHintProps, " 已抢到 ")) : createCommentVNode("", !0), canGrab_3.canGrab && !checkCondition_4(canGrab_3.id) ? (openBlock(), createElementBlock("button", {
        key: 2,
        class: "grab-btn",
        disabled: disabledFilter.value || !computedState_5.value,
        onClick: input_8 => buildList(canGrab_3)
      }, " 立即抢票 ", 8, disabledclickProps)) : createCommentVNode("", !0)])], 2))), 128))]))])], 64)) : createCommentVNode("", !0)])]), createVNode(PageFooter), createVNode(Transition, {
        name: "modal-fade"
      }, {
        default: withCtx(() => [isNumValue_3.value ? (openBlock(), createElementBlock("div", {
          key: 0,
          class: "modal-overlay",
          onClick: onClick_3
        }, [createVNode(Transition, {
          name: "modal-scale"
        }, {
          default: withCtx(() => [isNumValue_3.value ? (openBlock(), createElementBlock("div", {
            key: 0,
            class: "modal-content grab-modal",
            onClick: renderCache[0] || (renderCache[0] = withModifiers(() => {}, ["stop"]))
          }, [renderCache[17] || (renderCache[17] = createElementVNode("h3", {
            class: "modal-title"
          }, "填写信息", -1)), renderCache[18] || (renderCache[18] = createElementVNode("p", {
            class: "modal-subtitle"
          }, "请填写以下信息完成抢票", -1)), createElementVNode("div", grabFormProps, [(openBlock(!0), createElementBlock(Fragment, null, renderList(config_2.value?.config?.extra_info_fields, required_3 => (openBlock(), createElementBlock("div", {
            key: required_3.name,
            class: "form-group"
          }, [createElementVNode("label", formLabelProps, [createTextVNode(toDisplayString(required_3.label) + " ", 1), required_3.required ? (openBlock(), createElementBlock("span", requiredProps, "*")) : createCommentVNode("", !0)]), required_3.type === "textarea" ? withDirectives((openBlock(), createElementBlock("textarea", {
            key: 0,
            "onUpdate:modelValue": input_9 => refVal7.value[required_3.name] = input_9,
            class: "form-textarea",
            placeholder: `请输入${required_3.label}`,
            rows: "3"
          }, null, 8, updatemodelValueplaceholderProps)), [[vModelText, refVal7.value[required_3.name]]]) : withDirectives((openBlock(), createElementBlock("input", {
            key: 1,
            "onUpdate:modelValue": input_10 => refVal7.value[required_3.name] = input_10,
            type: required_3.type === "phone" ? "tel" : required_3.type,
            class: "form-input",
            placeholder: `请输入${required_3.label}`
          }, null, 8, updatemodelValuetypeplaceholderProps)), [[directiveHooks, refVal7.value[required_3.name]]])]))), 128))]), createElementVNode("div", modalActionsProps, [createElementVNode("button", {
            class: "modal-btn cancel",
            onClick: onClick_3,
            disabled: disabledFilter.value
          }, "取消", 8, disabledProps), createElementVNode("button", {
            class: "modal-btn confirm",
            onClick: onClick_2,
            disabled: disabledFilter.value
          }, toDisplayString(disabledFilter.value ? "抢票中..." : "确认抢票"), 9, disabledProps_2)])])) : createCommentVNode("", !0)]),
          _: 1
        })])) : createCommentVNode("", !0)]),
        _: 1
      }), createVNode(Transition, {
        name: "modal-fade"
      }, {
        default: withCtx(() => [isNumValue_4.value ? (openBlock(), createElementBlock("div", {
          key: 0,
          class: "modal-overlay",
          onClick: onClick_4
        }, [createVNode(Transition, {
          name: "modal-scale"
        }, {
          default: withCtx(() => [isNumValue_4.value ? (openBlock(), createElementBlock("div", {
            key: 0,
            class: "modal-content success-modal",
            onClick: renderCache[1] || (renderCache[1] = withModifiers(() => {}, ["stop"]))
          }, [renderCache[19] || (renderCache[19] = createElementVNode("div", {
            class: "success-icon"
          }, [createElementVNode("svg", {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            "stroke-width": "2"
          }, [createElementVNode("path", {
            d: "M22 11.08V12a10 10 0 1 1-5.93-9.14"
          }), createElementVNode("polyline", {
            points: "22 4 12 14.01 9 11.01"
          })])], -1)), renderCache[20] || (renderCache[20] = createElementVNode("h3", {
            class: "modal-title"
          }, "抢票成功", -1)), renderCache[21] || (renderCache[21] = createElementVNode("p", {
            class: "ticket-code-label"
          }, "您的票据码", -1)), createElementVNode("div", ticketCodeProps, toDisplayString(ticketCode_2.value), 1), createElementVNode("p", ticketCodeHintProps, toDisplayString(config_2.value?.config?.require_approval ? "请等待管理员审核后方可使用" : "请妥善保管您的票据码"), 1), createElementVNode("div", {
            class: "modal-actions"
          }, [createElementVNode("button", {
            class: "modal-btn secondary",
            onClick: onClick_4
          }, "继续浏览"), createElementVNode("button", {
            class: "modal-btn confirm",
            onClick: onClick_5
          }, "查看票据")])])) : createCommentVNode("", !0)]),
          _: 1
        })])) : createCommentVNode("", !0)]),
        _: 1
      })]));
    }
  }),
  kt = applyScopeId(ut, [["__scopeId", "data-v-46c2a0c4"]]);

export { kt }
export default kt
</script>
