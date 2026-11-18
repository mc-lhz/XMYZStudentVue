<script>
/**
 * MessagesPage —— 逆向还原组件
 * 来源 chunk: MessagesPage-BIpOxa43.js
 * 路由: /messages   name=messages   层级=2   需登录=是
 * 职责: 我的消息
 * 说明: 保留原编译后的 render 函数（真实 Vue3 运行时 API 调用）。
 *       转写为 template 风险极高且无法保证与原始 DOM/动画 100% 一致，
 *       故按还原规范保留 render 并标注；setup 业务逻辑为原产物逐句还原。
 */
/*!
 * 页面模块：我的消息（MessagesPage）
 * 路由：/messages   name=messages   层级=2   需登录=是
 * 功能：登录后的「我的消息」页面，承载该业务模块的视图与交互逻辑。
 * 来源：assets/MessagesPage-BIpOxa43.js    站点：https://xmyzstudent.com/    日期：2026-07-21
 */
/* 导入：应用入口模块 —— Vue 运行时渲染辅助 / 全局状态(useUserStore) / 路由(useRouter) / Toast(useToast) 等 */
import { http, defineComponent, useUserStore, ref, computed, watch, onMounted, useToast, useRouter, onUnmounted, createElementBlock, createVNode, createElementVNode, Fragment, renderList, withCtx, Transition, toDisplayString, createCommentVNode, TransitionGroup, normalizeClass, createTextVNode, resolveComponentLoose, withModifiers, openBlock, applyScopeId } from "@/shared/runtime";
/* 导入：通用组件 —— 页面公共头部组件 */
import { PageHeader } from "@/components/PageHeader.vue";
/* 导入：通用组件 —— 页面公共底部组件 */
import { PageFooter } from "@/components/PageFooter.vue";
/* 导入：通用组件 —— 面包屑导航组件 */
import { PageBreadcrumb } from "@/components/PageBreadcrumb.vue";
function getMessages(isRead_2 = {}) {
  return http.get("/messages", {
    params: {
      type: isRead_2.type,
      isRead: isRead_2.isRead,
      page: isRead_2.page || 1,
      size: isRead_2.size || 20
    }
  });
}
function getMessagesUnreadCount() {
  return http.get("/messages/unread-count");
}
function updateMessagesRead(targetId_2) {
  return http.put(`/messages/${targetId_2}/read`);
}
function updateMessagesReadAll(type_2) {
  return http.put("/messages/read-all", null, {
    params: type_2 ? {
      type: type_2
    } : void 0
  });
}
function deleteMessages(targetId_3) {
  return http.delete(`/messages/${targetId_3}`);
}
const messagesPageProps = {
    class: "messages-page"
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
  clickProps = ["onClick"],
  tabBadgeProps = {
    key: 0,
    class: "tab-badge"
  },
  unreadBarProps = {
    key: 0,
    class: "unread-bar"
  },
  unreadTextProps = {
    class: "unread-text"
  },
  disabledProps = ["disabled"],
  loadingContainerProps = {
    key: 0,
    class: "loading-container"
  },
  emptyContainerProps = {
    key: 1,
    class: "empty-container"
  },
  messagesListProps = {
    key: 2,
    class: "messages-list"
  },
  clickProps_2 = ["onClick"],
  clicktouchstarttouchmoveProps = ["onClick", "onTouchstart", "onTouchmove", "onTouchend"],
  unreadIndicatorProps = {
    key: 0,
    class: "unread-indicator"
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
  staticProps2 = {
    key: 2,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    "stroke-width": "2"
  },
  staticProps3 = {
    key: 3,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    "stroke-width": "2"
  },
  messageContentProps = {
    class: "message-content"
  },
  messageHeaderProps = {
    class: "message-header"
  },
  messageTitleProps = {
    class: "message-title"
  },
  messageTimeProps = {
    class: "message-time"
  },
  messageTextProps = {
    class: "message-text"
  },
  messageQuoteProps = {
    key: 0,
    class: "message-quote"
  },
  quoteTextProps = {
    class: "quote-text"
  },
  loadMoreProps = {
    key: 0,
    class: "load-more"
  },
  disabledProps_2 = ["disabled"],
  noMoreProps = {
    key: 1,
    class: "no-more"
  },
  drawerHeaderProps = {
    class: "drawer-header"
  },
  drawerTitleProps = {
    class: "drawer-title"
  },
  drawerTimeProps = {
    class: "drawer-time"
  },
  drawerBodyProps = {
    class: "drawer-body"
  },
  drawerQuoteProps = {
    key: 0,
    class: "drawer-quote"
  },
  drawerQuoteTextProps = {
    class: "drawer-quote-text"
  },
  drawerActionsProps = {
    class: "drawer-actions"
  },
  disabledProps_3 = ["disabled"],
  MessagesPageConst0 = 80,
  yt = defineComponent({
    __name: "MessagesPage",
    setup(event) {
      const useRouter1 = useRouter(),
        useUserStore1 = useUserStore(),
        useToast1 = useToast(),
        isNumValue = ref(!0),
        disabledFilter = ref(!1),
        isNumValue_3 = ref(!1),
        records_2 = ref([]),
        totalOptions = ref({
          total: 0,
          ticket: 0,
          rating: 0,
          contribution: 0,
          system: 0
        }),
        page_2 = ref(1),
        pageSize = ref(20),
        total_2 = ref(0),
        computedState = computed(() => records_2.value.length < total_2.value),
        refVal9 = ref("all"),
        disabledFilter_2 = ref(!1),
        id_2 = ref(null),
        isNumValue_5 = ref(!1),
        entry = ref(null),
        refVal14 = ref(null),
        minValue = ref(0),
        clientX_2 = ref(0),
        clientY_2 = ref(0),
        isNumValue_6 = ref(!1),
        list = [{
          value: "all",
          label: "全部"
        }, {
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
        }];
      function checkCondition_2(input_6) {
        return input_6 === "all" ? totalOptions.value.total : totalOptions.value[input_6] || 0;
      }
      async function loadData(input_7 = !1) {
        input_7 && (page_2.value = 1, isNumValue_3.value = !0);
        try {
          const localValue = await getMessages({
            type: refVal9.value === "all" ? void 0 : refVal9.value,
            page: page_2.value,
            size: pageSize.value
          });
          localValue.data.code === 200 ? (input_7 || page_2.value === 1 ? records_2.value = localValue.data.data.records : records_2.value.push(...localValue.data.data.records), total_2.value = localValue.data.data.total) : useToast1.error(localValue.data.message || "获取消息失败");
        } catch {
          useToast1.error("获取消息失败");
        } finally {
          isNumValue.value = !1, isNumValue_3.value = !1, disabledFilter.value = !1;
        }
      }
      async function loadData_2() {
        try {
          const getMessagesUnreadCountResult = await getMessagesUnreadCount();
          getMessagesUnreadCountResult.data.code === 200 && (totalOptions.value = getMessagesUnreadCountResult.data.data);
        } catch {}
      }
      async function onClick_2() {
        disabledFilter.value || !computedState.value || (disabledFilter.value = !0, page_2.value++, await loadData());
      }
      async function helperFn11(isRead_3) {
        if (entry.value = isRead_3, isNumValue_5.value = !0, !isRead_3.isRead) try {
          await updateMessagesRead(isRead_3.id), isRead_3.isRead = !0, loadData_2();
        } catch {}
      }
      function onClick_3() {
        isNumValue_5.value = !1, entry.value = null;
      }
      async function onClick_4() {
        if (!disabledFilter_2.value) {
          disabledFilter_2.value = !0;
          try {
            const branchValue = refVal9.value === "all" ? void 0 : refVal9.value,
              updateMessagesReadAllResult = await updateMessagesReadAll(branchValue);
            updateMessagesReadAllResult.data.code === 200 ? (useToast1.success("已全部标记为已读"), records_2.value.forEach(item => {
              (refVal9.value === "all" || item.type === refVal9.value) && (item.isRead = !0);
            }), loadData_2()) : useToast1.error(updateMessagesReadAllResult.data.message || "操作失败");
          } catch {
            useToast1.error("操作失败");
          } finally {
            disabledFilter_2.value = !1;
          }
        }
      }
      async function loadData_3(isRead_4, extra) {
        if (id_2.value !== isRead_4.id) {
          id_2.value = isRead_4.id;
          try {
            const deleteMessagesResult = await deleteMessages(isRead_4.id);
            deleteMessagesResult.data.code === 200 ? (useToast1.success("删除成功"), records_2.value = records_2.value.filter(item_2 => item_2.id !== isRead_4.id), total_2.value--, isRead_4.isRead || loadData_2(), entry.value?.id === isRead_4.id && onClick_3()) : useToast1.error(deleteMessagesResult.data.message || "删除失败");
          } catch {
            useToast1.error("删除失败");
          } finally {
            id_2.value = null;
          }
        }
      }
      function navigateTo(ratingItemId_2) {
        if (onClick_3(), ratingItemId_2.ratingItemId) {
          useRouter1.push(`/community/item/${ratingItemId_2.ratingItemId}`);
          return;
        }
        if (!(!ratingItemId_2.targetType || !ratingItemId_2.targetId)) switch (ratingItemId_2.targetType) {
          case "ticket":
            useRouter1.push("/ticket/my");
            break;
          case "activity":
            useRouter1.push(`/ticket/${ratingItemId_2.targetId}`);
            break;
          case "comment":
            useRouter1.push("/community");
            break;
          case "contribution":
            useRouter1.push("/community/contributions");
            break;
        }
      }
      function helperFn16(input_11) {
        switch (input_11) {
          case "ticket":
            return "ticket";
          case "rating":
            return "star";
          case "contribution":
            return "edit";
          case "system":
            return "bell";
          default:
            return "bell";
        }
      }
      function helperFn17(targetId_4) {
        return `type-${targetId_4}`;
      }
      function helperFn18(touches_2, extra_2) {
        refVal14.value && refVal14.value !== extra_2 && helperFn21();
        const touchesEntry = touches_2.touches[0];
        touchesEntry && (clientX_2.value = touchesEntry.clientX, clientY_2.value = touchesEntry.clientY, refVal14.value = extra_2, isNumValue_6.value = !1);
      }
      function calcValue(touches_3, extra_3) {
        if (refVal14.value !== extra_3) return;
        const touchesEntry_2 = touches_3.touches[0];
        if (!touchesEntry_2) return;
        const diffValue = clientX_2.value - touchesEntry_2.clientX;
        Math.abs(touchesEntry_2.clientY - clientY_2.value) > Math.abs(diffValue) && !isNumValue_6.value || (isNumValue_6.value = !0, diffValue > 0 ? (minValue.value = Math.min(diffValue, MessagesPageConst0 + 20), touches_3.preventDefault()) : minValue.value = Math.max(diffValue * .3, -20));
      }
      function helperFn20(input_15) {
        refVal14.value === input_15 && (minValue.value >= MessagesPageConst0 ? minValue.value = MessagesPageConst0 : helperFn21());
      }
      function helperFn21() {
        minValue.value = 0, refVal14.value = null, isNumValue_6.value = !1;
      }
      function helperFn22(input_16) {
        helperFn21(), loadData_3(input_16);
      }
      function helperFn23(item_4) {
        if (refVal14.value === item_4.id && minValue.value > 10) {
          helperFn21();
          return;
        }
        helperFn11(item_4);
      }
      function handleClick(target_2) {
        refVal14.value && minValue.value > 0 && (target_2.target.closest(".message-item") || helperFn21());
      }
      function calcValue_2(input_19) {
        const date = new Date(input_19),
          diffValue_2 = new Date().getTime() - date.getTime(),
          roundedValue = Math.floor(diffValue_2 / 6e4),
          roundedValue_2 = Math.floor(diffValue_2 / 36e5),
          roundedValue_3 = Math.floor(diffValue_2 / 864e5);
        return roundedValue < 1 ? "刚刚" : roundedValue < 60 ? `${roundedValue}分钟前` : roundedValue_2 < 24 ? `${roundedValue_2}小时前` : roundedValue_3 < 7 ? `${roundedValue_3}天前` : date.toLocaleDateString("zh-CN", {
          month: "2-digit",
          day: "2-digit"
        });
      }
      return watch(refVal9, () => {
        records_2.value = [], isNumValue.value = !0, loadData(!0);
      }), onMounted(async () => {
        if (document.addEventListener("click", handleClick), !useUserStore1.isLoggedIn) {
          useToast1.error("请先登录"), useRouter1.push("/");
          return;
        }
        await Promise.all([loadData(), loadData_2()]);
      }), onUnmounted(() => {
        document.removeEventListener("click", handleClick);
      }), /* 渲染函数：构建组件模板 DOM 结构 */(item_5, renderCache) => (openBlock(), createElementBlock("div", messagesPageProps, [createVNode(PageHeader, {
        "back-to": "/profile"
      }), createElementVNode("main", pageContentProps, [createElementVNode("div", contentContainerProps, [createElementVNode("div", breadcrumbWrapperProps, [createVNode(PageBreadcrumb)]), createElementVNode("div", tabsSectionProps, [createElementVNode("div", tabsScrollProps, [(openBlock(), createElementBlock(Fragment, null, renderList(list, listItem => createElementVNode("button", {
        key: listItem.value,
        class: normalizeClass(["tab-btn", {
          active: refVal9.value === listItem.value
        }]),
        onClick: input_20 => refVal9.value = listItem.value
      }, [createTextVNode(toDisplayString(listItem.label) + " ", 1), checkCondition_2(listItem.value) > 0 ? (openBlock(), createElementBlock("span", tabBadgeProps, toDisplayString(checkCondition_2(listItem.value) > 99 ? "99+" : checkCondition_2(listItem.value)), 1)) : createCommentVNode("", !0)], 10, clickProps)), 64))])]), createVNode(Transition, {
        name: "fade"
      }, {
        default: withCtx(() => [totalOptions.value.total > 0 ? (openBlock(), createElementBlock("div", unreadBarProps, [createElementVNode("span", unreadTextProps, toDisplayString(totalOptions.value.total) + " 条未读消息 ", 1), createElementVNode("button", {
          class: "mark-all-btn",
          disabled: disabledFilter_2.value,
          onClick: onClick_4
        }, toDisplayString(disabledFilter_2.value ? "处理中..." : "全部已读"), 9, disabledProps)])) : createCommentVNode("", !0)]),
        _: 1
      }), isNumValue.value ? (openBlock(), createElementBlock("div", loadingContainerProps, [...(renderCache[3] || (renderCache[3] = [createElementVNode("div", {
        class: "loading-spinner"
      }, null, -1), createElementVNode("p", null, "加载中...", -1)]))])) : records_2.value.length === 0 ? (openBlock(), createElementBlock("div", emptyContainerProps, [renderCache[4] || (renderCache[4] = createElementVNode("div", {
        class: "empty-icon"
      }, [createElementVNode("svg", {
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        "stroke-width": "1.5"
      }, [createElementVNode("path", {
        d: "M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"
      }), createElementVNode("path", {
        d: "M13.73 21a2 2 0 0 1-3.46 0"
      })])], -1)), renderCache[5] || (renderCache[5] = createElementVNode("h2", null, "暂无消息", -1)), createElementVNode("p", null, toDisplayString(refVal9.value === "all" ? "您还没有收到任何消息" : "该类型暂无消息"), 1)])) : (openBlock(), createElementBlock("div", messagesListProps, [createVNode(TransitionGroup, {
        name: "message-list"
      }, {
        default: withCtx(() => [(openBlock(!0), createElementBlock(Fragment, null, renderList(records_2.value, entry_2 => (openBlock(), createElementBlock("div", {
          key: entry_2.id,
          class: normalizeClass(["message-item", {
            deleting: id_2.value === entry_2.id
          }])
        }, [createElementVNode("div", {
          class: "swipe-action",
          style: resolveComponentLoose({
            opacity: refVal14.value === entry_2.id ? Math.min(minValue.value / MessagesPageConst0, 1) : 0
          }),
          onClick: input_21 => helperFn22(entry_2)
        }, [...(renderCache[6] || (renderCache[6] = [createElementVNode("svg", {
          viewBox: "0 0 24 24",
          fill: "none",
          stroke: "currentColor",
          "stroke-width": "2"
        }, [createElementVNode("polyline", {
          points: "3 6 5 6 21 6"
        }), createElementVNode("path", {
          d: "M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"
        })], -1), createElementVNode("span", null, "删除", -1)]))], 12, clickProps_2), createElementVNode("div", {
          class: normalizeClass(["message-card", {
            unread: !entry_2.isRead
          }]),
          style: resolveComponentLoose({
            transform: refVal14.value === entry_2.id ? `translateX(-${minValue.value}px)` : "translateX(0)"
          }),
          onClick: input_22 => helperFn23(entry_2),
          onTouchstart: item_6 => helperFn18(item_6, entry_2.id),
          onTouchmove: item_7 => calcValue(item_7, entry_2.id),
          onTouchend: item_8 => helperFn20(entry_2.id)
        }, [entry_2.isRead ? createCommentVNode("", !0) : (openBlock(), createElementBlock("div", unreadIndicatorProps)), createElementVNode("div", {
          class: normalizeClass(["message-icon", helperFn17(entry_2.type)])
        }, [helperFn16(entry_2.type) === "ticket" ? (openBlock(), createElementBlock("svg", staticProps0, [...(renderCache[7] || (renderCache[7] = [createElementVNode("path", {
          d: "M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z"
        }, null, -1), createElementVNode("path", {
          d: "M13 5v2"
        }, null, -1), createElementVNode("path", {
          d: "M13 17v2"
        }, null, -1), createElementVNode("path", {
          d: "M13 11v2"
        }, null, -1)]))])) : helperFn16(entry_2.type) === "star" ? (openBlock(), createElementBlock("svg", staticProps1, [...(renderCache[8] || (renderCache[8] = [createElementVNode("polygon", {
          points: "12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"
        }, null, -1)]))])) : helperFn16(entry_2.type) === "edit" ? (openBlock(), createElementBlock("svg", staticProps2, [...(renderCache[9] || (renderCache[9] = [createElementVNode("path", {
          d: "M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"
        }, null, -1), createElementVNode("path", {
          d: "M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"
        }, null, -1)]))])) : (openBlock(), createElementBlock("svg", staticProps3, [...(renderCache[10] || (renderCache[10] = [createElementVNode("path", {
          d: "M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"
        }, null, -1), createElementVNode("path", {
          d: "M13.73 21a2 2 0 0 1-3.46 0"
        }, null, -1)]))]))], 2), createElementVNode("div", messageContentProps, [createElementVNode("div", messageHeaderProps, [createElementVNode("h3", messageTitleProps, toDisplayString(entry_2.title), 1), createElementVNode("span", messageTimeProps, toDisplayString(calcValue_2(entry_2.createdAt)), 1)]), createElementVNode("p", messageTextProps, toDisplayString(entry_2.content), 1), entry_2.originalComment ? (openBlock(), createElementBlock("div", messageQuoteProps, [renderCache[11] || (renderCache[11] = createElementVNode("span", {
          class: "quote-icon"
        }, '"', -1)), createElementVNode("span", quoteTextProps, toDisplayString(entry_2.originalComment), 1)])) : createCommentVNode("", !0)]), renderCache[12] || (renderCache[12] = createElementVNode("div", {
          class: "message-arrow"
        }, [createElementVNode("svg", {
          viewBox: "0 0 24 24",
          fill: "none",
          stroke: "currentColor",
          "stroke-width": "2"
        }, [createElementVNode("polyline", {
          points: "9 18 15 12 9 6"
        })])], -1))], 46, clicktouchstarttouchmoveProps)], 2))), 128))]),
        _: 1
      }), computedState.value ? (openBlock(), createElementBlock("div", loadMoreProps, [createElementVNode("button", {
        class: "load-more-btn",
        disabled: disabledFilter.value,
        onClick: onClick_2
      }, toDisplayString(disabledFilter.value ? "加载中..." : "加载更多"), 9, disabledProps_2)])) : records_2.value.length > 0 ? (openBlock(), createElementBlock("div", noMoreProps, " 没有更多消息了 ")) : createCommentVNode("", !0)]))])]), createVNode(PageFooter), createVNode(Transition, {
        name: "drawer-fade"
      }, {
        default: withCtx(() => [isNumValue_5.value ? (openBlock(), createElementBlock("div", {
          key: 0,
          class: "drawer-overlay",
          onClick: onClick_3
        }, [createVNode(Transition, {
          name: "drawer-slide"
        }, {
          default: withCtx(() => [isNumValue_5.value && entry.value ? (openBlock(), createElementBlock("div", {
            key: 0,
            class: "drawer-content",
            onClick: renderCache[2] || (renderCache[2] = withModifiers(() => {}, ["stop"]))
          }, [createElementVNode("div", drawerHeaderProps, [createElementVNode("div", {
            class: normalizeClass(["drawer-type", helperFn17(entry.value.type)])
          }, toDisplayString(list.find(item_3 => item_3.value === entry.value.type)?.label || "消息"), 3), createElementVNode("button", {
            class: "drawer-close",
            onClick: onClick_3
          }, [...(renderCache[13] || (renderCache[13] = [createElementVNode("svg", {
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
          })], -1)]))])]), createElementVNode("h3", drawerTitleProps, toDisplayString(entry.value.title), 1), createElementVNode("div", drawerTimeProps, toDisplayString(new Date(entry.value.createdAt).toLocaleString("zh-CN")), 1), createElementVNode("div", drawerBodyProps, toDisplayString(entry.value.content), 1), entry.value.originalComment ? (openBlock(), createElementBlock("div", drawerQuoteProps, [renderCache[14] || (renderCache[14] = createElementVNode("div", {
            class: "drawer-quote-label"
          }, "原评论", -1)), createElementVNode("div", drawerQuoteTextProps, '"' + toDisplayString(entry.value.originalComment) + '"', 1)])) : createCommentVNode("", !0), createElementVNode("div", drawerActionsProps, [entry.value.ratingItemId || entry.value.targetType && entry.value.targetId ? (openBlock(), createElementBlock("button", {
            key: 0,
            class: "drawer-btn primary",
            onClick: renderCache[0] || (renderCache[0] = input_26 => navigateTo(entry.value))
          }, " 查看详情 ")) : createCommentVNode("", !0), createElementVNode("button", {
            class: "drawer-btn danger",
            disabled: id_2.value === entry.value.id,
            onClick: renderCache[1] || (renderCache[1] = input_27 => loadData_3(entry.value))
          }, toDisplayString(id_2.value === entry.value.id ? "删除中..." : "删除消息"), 9, disabledProps_3)])])) : createCommentVNode("", !0)]),
          _: 1
        })])) : createCommentVNode("", !0)]),
        _: 1
      })]));
    }
  }),
  wt = applyScopeId(yt, [["__scopeId", "data-v-b730bb07"]]);

export { wt }
export default wt
</script>
