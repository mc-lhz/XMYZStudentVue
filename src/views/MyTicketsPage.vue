<script>
/**
 * MyTicketsPage —— 逆向还原组件
 * 来源 chunk: MyTicketsPage-DRUwk3BB.js
 * 路由: /ticket/my   name=my-tickets   层级=2   需登录=是
 * 职责: 我的票据
 * 说明: 保留原编译后的 render 函数（真实 Vue3 运行时 API 调用）。
 *       转写为 template 风险极高且无法保证与原始 DOM/动画 100% 一致，
 *       故按还原规范保留 render 并标注；setup 业务逻辑为原产物逐句还原。
 */
/*!
 * 页面模块：我的票据（MyTicketsPage）
 * 路由：/ticket/my   name=my-tickets   层级=2   需登录=是
 * 功能：登录后的「我的票据」页面，承载该业务模块的视图与交互逻辑。
 * 来源：assets/MyTicketsPage-DRUwk3BB.js    站点：https://xmyzstudent.com/    日期：2026-07-21
 */
/* 导入：应用入口模块 —— Vue 运行时渲染辅助 / 全局状态(useUserStore) / 路由(useRouter) / Toast(useToast) 等 */
import { defineComponent, useUserStore, ref, computed, onMounted, useRouter, createElementBlock, createVNode, createElementVNode, Fragment, resolveComponentLoose, normalizeClass, createCommentVNode, toDisplayString, unref, renderList, useToast, createTextVNode, openBlock, applyScopeId } from "@/shared/runtime";
/* 导入：票务接口模块 —— 票据查询 / 抢票 / 核销 / 验票 / 管理审核 等语义化 API */
import { getTicketsMy as getMyTickets } from "@/api/ticket";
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
/* 模板属性配置：loading-container */
/* 模板属性配置：status-tabs */
/* 模板属性配置：tickets-list */
/* 模板属性配置：ticket-left */
/* 模板属性配置：ticket-title */
/* 模板属性配置：ticket-subtitle */
/* 模板属性配置：ticket-code */
const MyTicketsPageConfig = {
    class: "page-container"
  },
  MyTicketsPageConfig_2 = {
    class: "page-content"
  },
  MyTicketsPageConfig_3 = {
    class: "content-container"
  },
  MyTicketsPageConfig_4 = {
    class: "breadcrumb-wrapper"
  },
  MyTicketsPageConfig_5 = {
    key: 0,
    class: "loading-container"
  },
  MyTicketsPageConfig_6 = {
    class: "status-tabs"
  },
  MyTicketsPageConfig_7 = {
    key: 0,
    class: "empty-container"
  },
  MyTicketsPageConfig_8 = {
    key: 1,
    class: "tickets-list"
  },
  MyTicketsPageList = ["onClick"],
  MyTicketsPageConfig_9 = {
    class: "ticket-left"
  },
  MyTicketsPageConfig_10 = {
    class: "ticket-title"
  },
  MyTicketsPageConfig_11 = {
    class: "ticket-subtitle"
  },
  MyTicketsPageList_2 = ["onClick"],
  MyTicketsPageConfig_12 = {
    class: "ticket-code"
  },
  tt = defineComponent({
    __name: "MyTicketsPage",
    setup(event) {
      const useRouter1 = useRouter(),
        useUserStore1 = useUserStore(),
        useToast1 = useToast(),
        isNumValue = ref(!0),
        tickets_2 = ref([]),
        refVal3 = ref("all"),
        computedState = computed(() => ["all", "pending", "confirmed", "used"].indexOf(refVal3.value)),
        computedState_2 = computed(() => refVal3.value === "all" ? tickets_2.value : tickets_2.value.filter(item => item.status === refVal3.value));
      /* 调用接口：获取我的票据列表（异步请求） */
      async function loadData() {
        try {
          const myTickets = await getMyTickets();
          myTickets.data.code === 200 ? tickets_2.value = myTickets.data.data.tickets : useToast1.error(myTickets.data.message || "获取票据列表失败");
        } catch {
          useToast1.error("获取票据列表失败");
        } finally {
          isNumValue.value = !1;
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
      function navigateTo(targetId) {
        useRouter1.push(`/ticket/${targetId}`);
      }
      async function helperFn3(event_2, extra) {
        extra.stopPropagation();
        try {
          await navigator.clipboard.writeText(event_2), useToast1.success("票据码已复制");
        } catch {
          useToast1.error("复制失败，请手动复制");
        }
      }
      return onMounted(() => {
        if (!useUserStore1.isLoggedIn) {
          useUserStore1.openLoginModal("请先登录以查看票据"), useRouter1.push("/ticket");
          return;
        }
        loadData();
      }), /* 渲染函数：构建组件模板 DOM 结构 */(item_2, renderCache) => (openBlock(), createElementBlock("div", MyTicketsPageConfig, [createVNode(PageHeader, {
        "back-to": "/ticket"
      }), createElementVNode("main", MyTicketsPageConfig_2, [createElementVNode("div", MyTicketsPageConfig_3, [createElementVNode("div", MyTicketsPageConfig_4, [createVNode(PageBreadcrumb)]), renderCache[12] || (renderCache[12] = createElementVNode("h1", {
        class: "page-title desktop-only"
      }, "我的票据", -1)), isNumValue.value ? (openBlock(), createElementBlock("div", MyTicketsPageConfig_5, [...(renderCache[5] || (renderCache[5] = [createElementVNode("div", {
        class: "loading-spinner"
      }, null, -1), createElementVNode("p", null, "加载中...", -1)]))])) : (openBlock(), createElementBlock(Fragment, {
        key: 1
      }, [createElementVNode("div", MyTicketsPageConfig_6, [createElementVNode("div", {
        class: "tab-slider",
        style: resolveComponentLoose({
          transform: `translateX(${computedState.value * 100}%)`
        })
      }, null, 4), createElementVNode("button", {
        class: normalizeClass(["status-tab", {
          active: refVal3.value === "all"
        }]),
        onClick: renderCache[0] || (renderCache[0] = input_5 => refVal3.value = "all")
      }, " 全部 ", 2), createElementVNode("button", {
        class: normalizeClass(["status-tab", {
          active: refVal3.value === "pending"
        }]),
        onClick: renderCache[1] || (renderCache[1] = input_6 => refVal3.value = "pending")
      }, " 待审核 ", 2), createElementVNode("button", {
        class: normalizeClass(["status-tab", {
          active: refVal3.value === "confirmed"
        }]),
        onClick: renderCache[2] || (renderCache[2] = input_7 => refVal3.value = "confirmed")
      }, " 已确认 ", 2), createElementVNode("button", {
        class: normalizeClass(["status-tab", {
          active: refVal3.value === "used"
        }]),
        onClick: renderCache[3] || (renderCache[3] = input_8 => refVal3.value = "used")
      }, " 已使用 ", 2)]), computedState_2.value.length === 0 ? (openBlock(), createElementBlock("div", MyTicketsPageConfig_7, [renderCache[6] || (renderCache[6] = createElementVNode("div", {
        class: "empty-icon"
      }, [createElementVNode("svg", {
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        "stroke-width": "1.5"
      }, [createElementVNode("path", {
        d: "M15 5v2m0 4v2m0 4v2M5 5a2 2 0 00-2 2v3a2 2 0 110 4v3a2 2 0 002 2h14a2 2 0 002-2v-3a2 2 0 110-4V7a2 2 0 00-2-2H5z"
      })])], -1)), createElementVNode("h2", null, toDisplayString(refVal3.value === "all" ? "暂无票据" : "暂无相关票据"), 1), createElementVNode("p", null, toDisplayString(refVal3.value === "all" ? "去参加活动抢票吧" : "没有找到该状态的票据"), 1), refVal3.value === "all" ? (openBlock(), createElementBlock("button", {
        key: 0,
        class: "browse-btn",
        onClick: renderCache[4] || (renderCache[4] = input_9 => unref(useRouter1).push("/ticket"))
      }, " 浏览活动 ")) : createCommentVNode("", !0)])) : (openBlock(), createElementBlock("div", MyTicketsPageConfig_8, [(openBlock(!0), createElementBlock(Fragment, null, renderList(computedState_2.value, status_2 => (openBlock(), createElementBlock("div", {
        key: status_2.id,
        class: normalizeClass(["ticket-card", checkCondition(status_2.status).class]),
        onClick: input_10 => navigateTo(status_2.activityId)
      }, [renderCache[9] || (renderCache[9] = createElementVNode("div", {
        class: "ticket-punch left"
      }, null, -1)), createElementVNode("div", MyTicketsPageConfig_9, [createElementVNode("div", {
        class: normalizeClass(["ticket-status-badge", checkCondition(status_2.status).class])
      }, toDisplayString(checkCondition(status_2.status).label), 3), createElementVNode("div", MyTicketsPageConfig_10, toDisplayString(status_2.activityName), 1), createElementVNode("div", MyTicketsPageConfig_11, toDisplayString(status_2.sessionName), 1)]), renderCache[10] || (renderCache[10] = createElementVNode("div", {
        class: "ticket-divider"
      }, [createElementVNode("div", {
        class: "divider-line"
      })], -1)), createElementVNode("div", {
        class: "ticket-right",
        onClick: input_11 => helperFn3(status_2.ticketCode, input_11)
      }, [renderCache[7] || (renderCache[7] = createElementVNode("div", {
        class: "ticket-code-label"
      }, "票码", -1)), createElementVNode("div", MyTicketsPageConfig_12, toDisplayString(status_2.ticketCode), 1), renderCache[8] || (renderCache[8] = createElementVNode("div", {
        class: "ticket-copy-hint"
      }, [createElementVNode("svg", {
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        "stroke-width": "2"
      }, [createElementVNode("rect", {
        x: "9",
        y: "9",
        width: "13",
        height: "13",
        rx: "2",
        ry: "2"
      }), createElementVNode("path", {
        d: "M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1"
      })]), createTextVNode(" 点击复制 ")], -1))], 8, MyTicketsPageList_2), renderCache[11] || (renderCache[11] = createElementVNode("div", {
        class: "ticket-punch right"
      }, null, -1))], 10, MyTicketsPageList))), 128))]))], 64))])]), createVNode(PageFooter)]));
    }
  }),
  nt = applyScopeId(tt, [["__scopeId", "data-v-0813b2b6"]]);

export { nt }
export default nt
</script>
