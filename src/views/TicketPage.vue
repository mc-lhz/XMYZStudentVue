<script>
/**
 * TicketPage —— 逆向还原组件
 * 来源 chunk: TicketPage-Cyk7I6Py.js
 * 路由: /ticket   name=ticket   层级=1   需登录=否
 * 职责: 活动抢票
 * 说明: 保留原编译后的 render 函数（真实 Vue3 运行时 API 调用）。
 *       转写为 template 风险极高且无法保证与原始 DOM/动画 100% 一致，
 *       故按还原规范保留 render 并标注；setup 业务逻辑为原产物逐句还原。
 */
/*!
 * 页面模块：活动抢票（TicketPage）
 * 路由：/ticket   name=ticket   层级=1   需登录=否
 * 功能：公开的「活动抢票」页面，承载该业务模块的视图与交互逻辑。
 * 来源：assets/TicketPage-Cyk7I6Py.js    站点：https://xmyzstudent.com/    日期：2026-07-21
 */
/* 导入：应用入口模块 —— Vue 运行时渲染辅助 / 全局状态(useUserStore) / 路由(useRouter) / Toast(useToast) 等 */
import { defineComponent, useUserStore, ref, onMounted, watch, createElementBlock, createVNode, createElementVNode, unref, Fragment, renderList, createTextVNode, createStaticVNode, normalizeClass, toDisplayString, useToast, useRouter, createCommentVNode, openBlock, applyScopeId } from "@/shared/runtime";
/* 导入：票务接口模块 —— 票据查询 / 抢票 / 核销 / 验票 / 管理审核 等语义化 API */
import { getTicketActivities } from "@/api/ticket";
/* 导入：通用组件 —— 页面公共头部组件 */
import { PageHeader } from "@/components/PageHeader.vue";
/* 导入：通用组件 —— 页面公共底部组件 */
import { PageFooter } from "@/components/PageFooter.vue";
/* 模板属性配置：page-container */
/* 模板属性配置：page-content */
/* 模板属性配置：content-container */
/* 模板属性配置：login-prompt */
/* 模板属性配置：loading-container */
/* 模板属性配置：activities-section */
/* 模板属性配置：section-header */
const local_zba3 = {
    class: "page-container"
  },
  local_zba4 = {
    class: "page-content"
  },
  local_zba5 = {
    class: "content-container"
  },
  local_zba6 = {
    key: 0,
    class: "login-prompt"
  },
  local_zba7 = {
    key: 1,
    class: "loading-container"
  },
  local_zba8 = {
    key: 2,
    class: "activities-section"
  },
  local_zba9 = {
    class: "section-header"
  },
  filterTabsProps = {
    class: "filter-tabs"
  },
  clickProps = ["onClick"],
  emptyContainerProps = {
    key: 0,
    class: "empty-container"
  },
  clickProps_2 = ["onClick"],
  activityCoverProps = {
    class: "activity-cover"
  },
  srcaltProps = ["src", "alt"],
  coverPlaceholderProps = {
    key: 1,
    class: "cover-placeholder"
  },
  activityInfoProps = {
    class: "activity-info"
  },
  activityNameProps = {
    class: "activity-name"
  },
  activityDescProps = {
    key: 0,
    class: "activity-desc"
  },
  activityMetaProps = {
    class: "activity-meta"
  },
  metaItemProps = {
    class: "meta-item"
  },
  metaItemProps_2 = {
    class: "meta-item"
  },
  loadMoreProps = {
    key: 0,
    class: "load-more"
  },
  disabledProps = ["disabled"],
  noMoreProps = {
    key: 1,
    class: "no-more"
  },
  me = defineComponent({
    __name: "TicketPage",
    setup(input) {
      const useRouter1 = useRouter(),
        useUserStore1 = useUserStore(),
        useToast1 = useToast(),
        isNumValue = ref(!0),
        activities_2 = ref([]),
        total_2 = ref(0),
        refVal4 = ref(1),
        refVal5 = ref(10),
        disabledFilter = ref(!1),
        refVal7 = ref(void 0),
        isNumValue_3 = ref(!1),
        list = [{
          value: void 0,
          label: "进行中"
        }, {
          value: "all",
          label: "全部"
        }, {
          value: "ended",
          label: "已结束"
        }];
      /* 调用接口：获取活动列表（公开）（异步请求） */
      async function loadData(input_2 = !1) {
        if (!useUserStore1.isLoggedIn) {
          activities_2.value = [], total_2.value = 0, isNumValue.value = !1, disabledFilter.value = !1;
          return;
        }
        input_2 ? disabledFilter.value = !0 : isNumValue.value = !0;
        try {
          const ticketActivities = await getTicketActivities(refVal4.value, refVal5.value, refVal7.value);
          ticketActivities.data.code === 200 ? (input_2 ? activities_2.value.push(...ticketActivities.data.data.activities) : activities_2.value = ticketActivities.data.data.activities, total_2.value = ticketActivities.data.data.total) : useToast1.error(ticketActivities.data.message || "获取活动列表失败");
        } catch {
          useToast1.error("获取活动列表失败");
        } finally {
          isNumValue.value = !1, disabledFilter.value = !1;
        }
      }
      function onClick_2() {
        activities_2.value.length < total_2.value && !disabledFilter.value && (refVal4.value++, loadData(!0));
      }
      /* 调用接口：获取活动列表（公开）（异步请求） */
      async function loadData_2(input_3) {
        if (!(refVal7.value === input_3 || isNumValue_3.value)) {
          refVal7.value = input_3, refVal4.value = 1, isNumValue_3.value = !0;
          try {
            const ticketActivities = await getTicketActivities(1, refVal5.value, input_3);
            ticketActivities.data.code === 200 && (activities_2.value = ticketActivities.data.data.activities, total_2.value = ticketActivities.data.data.total);
          } catch {} finally {
            isNumValue_3.value = !1;
          }
        }
      }
      const fn = () => activities_2.value.length < total_2.value;
      function navigateTo(targetId) {
        useRouter1.push(`/ticket/${targetId}`);
      }
      function onClick_3() {
        useRouter1.push("/ticket/my");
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
      function helperFn7(input_6) {
        return new Date(input_6).toLocaleDateString("zh-CN", {
          month: "long",
          day: "numeric"
        });
      }
      return onMounted(() => {
        loadData();
      }), watch(() => useUserStore1.isLoggedIn, watchSource => {
        if (watchSource) {
          refVal4.value = 1, loadData();
          return;
        }
        activities_2.value = [], total_2.value = 0, refVal4.value = 1, isNumValue.value = !1, disabledFilter.value = !1, isNumValue_3.value = !1;
      }), /* 渲染函数：构建组件模板 DOM 结构 */(item, renderCache) => (openBlock(), createElementBlock("div", local_zba3, [createVNode(PageHeader, {
        "back-to": "/"
      }), createElementVNode("main", local_zba4, [createElementVNode("div", local_zba5, [renderCache[10] || (renderCache[10] = createElementVNode("h1", {
        class: "page-title desktop-only"
      }, "活动抢票", -1)), unref(useUserStore1).isLoggedIn ? isNumValue.value ? (openBlock(), createElementBlock("div", local_zba7, [...(renderCache[4] || (renderCache[4] = [createElementVNode("div", {
        class: "loading-spinner"
      }, null, -1), createElementVNode("p", null, "加载中...", -1)]))])) : (openBlock(), createElementBlock("div", local_zba8, [createElementVNode("div", local_zba9, [createElementVNode("div", filterTabsProps, [(openBlock(), createElementBlock(Fragment, null, renderList(list, listItem => createElementVNode("button", {
        key: listItem.value ?? "default",
        class: normalizeClass(["filter-tab", {
          active: refVal7.value === listItem.value
        }]),
        onClick: input_8 => loadData_2(listItem.value)
      }, toDisplayString(listItem.label), 11, clickProps)), 64))]), createElementVNode("button", {
        class: "my-tickets-btn",
        onClick: onClick_3
      }, [...(renderCache[5] || (renderCache[5] = [createElementVNode("svg", {
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        "stroke-width": "2"
      }, [createElementVNode("path", {
        d: "M15 5v2m0 4v2m0 4v2M5 5a2 2 0 00-2 2v3a2 2 0 110 4v3a2 2 0 002 2h14a2 2 0 002-2v-3a2 2 0 110-4V7a2 2 0 00-2-2H5z"
      })], -1), createTextVNode(" 我的票据 ", -1)]))])]), activities_2.value.length === 0 ? (openBlock(), createElementBlock("div", emptyContainerProps, [...(renderCache[6] || (renderCache[6] = [createStaticVNode('<div class="empty-icon" data-v-20f626b3><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" data-v-20f626b3><rect x="3" y="4" width="18" height="18" rx="2" ry="2" data-v-20f626b3></rect><line x1="16" y1="2" x2="16" y2="6" data-v-20f626b3></line><line x1="8" y1="2" x2="8" y2="6" data-v-20f626b3></line><line x1="3" y1="10" x2="21" y2="10" data-v-20f626b3></line></svg></div><h2 data-v-20f626b3>暂无活动</h2><p data-v-20f626b3>当前筛选条件下没有活动</p>', 3)]))])) : (openBlock(), createElementBlock(Fragment, {
        key: 1
      }, [createElementVNode("div", {
        class: normalizeClass(["activities-list", {
          "is-loading": isNumValue_3.value
        }])
      }, [(openBlock(!0), createElementBlock(Fragment, null, renderList(activities_2.value, imageUrl_2 => (openBlock(), createElementBlock("div", {
        key: imageUrl_2.id,
        class: "activity-card",
        onClick: item_2 => navigateTo(imageUrl_2.id)
      }, [createElementVNode("div", activityCoverProps, [imageUrl_2.imageUrl ? (openBlock(), createElementBlock("img", {
        key: 0,
        src: imageUrl_2.imageUrl,
        alt: imageUrl_2.name,
        class: "cover-image"
      }, null, 8, srcaltProps)) : (openBlock(), createElementBlock("div", coverPlaceholderProps, [...(renderCache[7] || (renderCache[7] = [createStaticVNode('<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" data-v-20f626b3><rect x="3" y="4" width="18" height="18" rx="2" ry="2" data-v-20f626b3></rect><line x1="16" y1="2" x2="16" y2="6" data-v-20f626b3></line><line x1="8" y1="2" x2="8" y2="6" data-v-20f626b3></line><line x1="3" y1="10" x2="21" y2="10" data-v-20f626b3></line></svg>', 1)]))])), createElementVNode("span", {
        class: normalizeClass(["status-badge", checkCondition(imageUrl_2.status).class])
      }, toDisplayString(checkCondition(imageUrl_2.status).label), 3)]), createElementVNode("div", activityInfoProps, [createElementVNode("h3", activityNameProps, toDisplayString(imageUrl_2.name), 1), imageUrl_2.description ? (openBlock(), createElementBlock("p", activityDescProps, toDisplayString(imageUrl_2.description), 1)) : createCommentVNode("", !0), createElementVNode("div", activityMetaProps, [createElementVNode("span", metaItemProps, toDisplayString(imageUrl_2.sessionCount) + " 场次", 1), renderCache[8] || (renderCache[8] = createElementVNode("span", {
        class: "meta-divider"
      }, "·", -1)), createElementVNode("span", metaItemProps_2, toDisplayString(helperFn7(imageUrl_2.createdAt)), 1)])]), renderCache[9] || (renderCache[9] = createElementVNode("div", {
        class: "activity-arrow"
      }, [createElementVNode("svg", {
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        "stroke-width": "2"
      }, [createElementVNode("polyline", {
        points: "9 18 15 12 9 6"
      })])], -1))], 8, clickProps_2))), 128))], 2), fn() ? (openBlock(), createElementBlock("div", loadMoreProps, [createElementVNode("button", {
        class: "load-more-btn",
        disabled: disabledFilter.value,
        onClick: onClick_2
      }, toDisplayString(disabledFilter.value ? "加载中..." : "加载更多"), 9, disabledProps)])) : (openBlock(), createElementBlock("div", noMoreProps, " 已经到底啦 "))], 64))])) : (openBlock(), createElementBlock("div", local_zba6, [renderCache[1] || (renderCache[1] = createElementVNode("div", {
        class: "prompt-icon"
      }, [createElementVNode("svg", {
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        "stroke-width": "1.5"
      }, [createElementVNode("path", {
        d: "M15 5v2m0 4v2m0 4v2M5 5a2 2 0 00-2 2v3a2 2 0 110 4v3a2 2 0 002 2h14a2 2 0 002-2v-3a2 2 0 110-4V7a2 2 0 00-2-2H5z"
      })])], -1)), renderCache[2] || (renderCache[2] = createElementVNode("h2", null, "登录后查看活动", -1)), renderCache[3] || (renderCache[3] = createElementVNode("p", null, "登录账号即可浏览和参与校园活动抢票", -1)), createElementVNode("button", {
        class: "login-btn",
        onClick: renderCache[0] || (renderCache[0] = input_10 => unref(useUserStore1).openLoginModal("请先登录以查看活动"))
      }, " 立即登录 ")]))])]), createVNode(PageFooter)]));
    }
  }),
  xe = applyScopeId(me, [["__scopeId", "data-v-20f626b3"]]);

export { xe }
export default xe
</script>
