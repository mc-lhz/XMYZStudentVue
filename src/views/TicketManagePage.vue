<script>
/**
 * TicketManagePage —— 逆向还原组件
 * 来源 chunk: TicketManagePage-BzkRIMii.js
 * 路由: /admin/tickets   name=admin-tickets   层级=2   需登录=是
 * 职责: 票务管理
 * 说明: 保留原编译后的 render 函数（真实 Vue3 运行时 API 调用）。
 *       转写为 template 风险极高且无法保证与原始 DOM/动画 100% 一致，
 *       故按还原规范保留 render 并标注；setup 业务逻辑为原产物逐句还原。
 */
/*!
 * 页面模块：票务管理（TicketManagePage）
 * 路由：/admin/tickets   name=admin-tickets   层级=2   需登录=是
 * 功能：登录后的「票务管理」页面，承载该业务模块的视图与交互逻辑。
 * 来源：assets/TicketManagePage-BzkRIMii.js    站点：https://xmyzstudent.com/    日期：2026-07-21
 */
/* 导入：应用入口模块 —— Vue 运行时渲染辅助 / 全局状态(useUserStore) / 路由(useRouter) / Toast(useToast) 等 */
import { defineComponent, useUserStore, ref, watch, computed, onMounted, useToast, useRouter, createElementBlock, createVNode, createElementVNode, createCommentVNode, createTextVNode, Fragment, normalizeClass, createStaticVNode, toDisplayString, renderList, withModifiers, openBlock, nextTick, applyScopeId } from "@/shared/runtime";
/* 导入：票务接口模块 —— 票据查询 / 抢票 / 核销 / 验票 / 管理审核 等语义化 API */
import { getAdminTicketActivities, deleteAdminTicketActivities as deleteAdminTicketActivity, updateAdminTicketActivities as updateAdminTicketActivity } from "@/api/ticket";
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
  emptyContainerProps = {
    key: 0,
    class: "empty-container"
  },
  activitiesListProps = {
    key: 1,
    class: "activities-list"
  },
  clickProps = ["onClick"],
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
  activityHeaderProps = {
    class: "activity-header"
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
  metaItemProps_3 = {
    class: "meta-item"
  },
  activityActionsProps = {
    class: "activity-actions"
  },
  clickProps_2 = ["onClick"],
  clickProps_3 = ["onClick"],
  clickProps_4 = ["onClick"],
  modalContentProps = {
    class: "modal-content"
  },
  modalDescProps = {
    class: "modal-desc"
  },
  modalActionsProps = {
    class: "modal-actions"
  },
  disabledProps = ["disabled"],
  disabledProps_2 = ["disabled"],
  Ie = defineComponent({
    __name: "TicketManagePage",
    setup(event) {
      const useRouter1 = useRouter(),
        useUserStore1 = useUserStore(),
        useToast1 = useToast(),
        isNumValue = ref(!0),
        activities_2 = ref([]),
        total_2 = ref(0),
        refVal4 = ref(1),
        refVal5 = ref(20),
        refVal6 = ref("all"),
        list = ["all", "draft", "published", "active", "ended"],
        refVal7 = ref(""),
        isNumValue_2 = ref(!1);
      watch(refVal6, (watchSource, extra) => {
        if (!extra) return;
        const matchedIndex = list.indexOf(extra),
          matchedIndex_2 = list.indexOf(watchSource);
        refVal7.value = matchedIndex_2 > matchedIndex ? "left" : "right", isNumValue_2.value = !0, nextTick(() => {
          setTimeout(() => {
            isNumValue_2.value = !1, refVal7.value = "";
          }, 300);
        });
      });
      const isNumValue_3 = ref(!1),
        refVal10 = ref(null),
        disabledFilter = ref(!1),
        computedState = computed(() => refVal6.value === "all" ? activities_2.value : activities_2.value.filter(item => item.status === refVal6.value));
      /* 调用接口：管理员获取活动列表（异步请求） */
      async function loadData() {
        try {
          const adminTicketActivities = await getAdminTicketActivities(refVal4.value, refVal5.value);
          adminTicketActivities.data.code === 200 ? (activities_2.value = adminTicketActivities.data.data.activities, total_2.value = adminTicketActivities.data.data.total) : useToast1.error(adminTicketActivities.data.message || "获取活动列表失败");
        } catch {
          useToast1.error("获取活动列表失败");
        } finally {
          isNumValue.value = !1;
        }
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
          }
        }[label_2] || {
          label: label_2,
          class: ""
        };
      }
      /* 调用接口：更新票务活动（异步请求） */
      async function loadData_2(event_2, extra_2) {
        extra_2.stopPropagation();
        try {
          const adminTicketActivity = await updateAdminTicketActivity(event_2, {
            status: "published"
          });
          adminTicketActivity.data.code === 200 ? (useToast1.success("活动已发布"), loadData()) : useToast1.error(adminTicketActivity.data.message || "发布失败");
        } catch {
          useToast1.error("发布失败");
        }
      }
      /* 调用接口：更新票务活动（异步请求） */
      async function loadData_3(event_3, extra_3) {
        extra_3.stopPropagation();
        try {
          const adminTicketActivity = await updateAdminTicketActivity(event_3, {
            status: "active"
          });
          adminTicketActivity.data.code === 200 ? (useToast1.success("活动已激活"), loadData()) : useToast1.error(adminTicketActivity.data.message || "激活失败");
        } catch {
          useToast1.error("激活失败");
        }
      }
      function helperFn4(event_4, extra_4) {
        extra_4.stopPropagation(), refVal10.value = event_4, isNumValue_3.value = !0;
      }
      /* 调用接口：删除活动（异步请求） */
      async function onClick_2() {
        if (refVal10.value) {
          disabledFilter.value = !0;
          try {
            const adminTicketActivity = await deleteAdminTicketActivity(refVal10.value.id);
            adminTicketActivity.data.code === 200 ? (useToast1.success("活动已删除"), isNumValue_3.value = !1, refVal10.value = null, loadData()) : useToast1.error(adminTicketActivity.data.message || "删除失败");
          } catch {
            useToast1.error("删除失败");
          } finally {
            disabledFilter.value = !1;
          }
        }
      }
      function onClick_3() {
        isNumValue_3.value = !1, refVal10.value = null;
      }
      function navigateTo(targetId) {
        useRouter1.push(`/admin/tickets/${targetId}`);
      }
      function onClick_4() {
        useRouter1.push("/admin/tickets/new");
      }
      function onClick_5() {
        useRouter1.push("/admin/tickets/verify");
      }
      function helperFn10(input_8) {
        return new Date(input_8).toLocaleDateString("zh-CN", {
          year: "numeric",
          month: "2-digit",
          day: "2-digit"
        });
      }
      return onMounted(() => {
        if (!useUserStore1.isLoggedIn || !useUserStore1.canManageTickets) {
          useToast1.error("无权访问此页面"), useRouter1.push("/");
          return;
        }
        loadData();
      }), /* 渲染函数：构建组件模板 DOM 结构 */(item_2, renderCache) => (openBlock(), createElementBlock("div", pageContainerProps, [createVNode(PageHeader, {
        "back-to": "/"
      }), createElementVNode("main", pageContentProps, [createElementVNode("div", contentContainerProps, [createElementVNode("div", breadcrumbWrapperProps, [createVNode(PageBreadcrumb)]), createElementVNode("div", {
        class: "page-header-section"
      }, [createElementVNode("div", {
        class: "header-main"
      }, [renderCache[7] || (renderCache[7] = createElementVNode("div", {
        class: "header-text"
      }, [createElementVNode("h1", {
        class: "page-title"
      }, "票务管理"), createElementVNode("p", {
        class: "page-subtitle"
      }, "管理活动、档期和票据")], -1)), createElementVNode("div", {
        class: "header-actions"
      }, [createElementVNode("button", {
        class: "action-button secondary",
        onClick: onClick_5
      }, [...(renderCache[5] || (renderCache[5] = [createElementVNode("svg", {
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        "stroke-width": "2"
      }, [createElementVNode("path", {
        d: "M9 12l2 2 4-4"
      }), createElementVNode("rect", {
        x: "3",
        y: "4",
        width: "18",
        height: "18",
        rx: "2",
        ry: "2"
      })], -1), createTextVNode(" 验票 ", -1)]))]), createElementVNode("button", {
        class: "action-button primary",
        onClick: onClick_4
      }, [...(renderCache[6] || (renderCache[6] = [createElementVNode("svg", {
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
      })], -1), createTextVNode(" 创建活动 ", -1)]))])])])]), isNumValue.value ? (openBlock(), createElementBlock("div", loadingContainerProps, [...(renderCache[8] || (renderCache[8] = [createElementVNode("div", {
        class: "loading-spinner"
      }, null, -1), createElementVNode("p", null, "加载中...", -1)]))])) : (openBlock(), createElementBlock(Fragment, {
        key: 1
      }, [createElementVNode("div", statusTabsProps, [createElementVNode("button", {
        class: normalizeClass(["status-tab", {
          active: refVal6.value === "all"
        }]),
        onClick: renderCache[0] || (renderCache[0] = input_9 => refVal6.value = "all")
      }, " 全部 ", 2), createElementVNode("button", {
        class: normalizeClass(["status-tab", {
          active: refVal6.value === "draft"
        }]),
        onClick: renderCache[1] || (renderCache[1] = input_10 => refVal6.value = "draft")
      }, " 草稿 ", 2), createElementVNode("button", {
        class: normalizeClass(["status-tab", {
          active: refVal6.value === "published"
        }]),
        onClick: renderCache[2] || (renderCache[2] = input_11 => refVal6.value = "published")
      }, " 已发布 ", 2), createElementVNode("button", {
        class: normalizeClass(["status-tab", {
          active: refVal6.value === "active"
        }]),
        onClick: renderCache[3] || (renderCache[3] = input_12 => refVal6.value = "active")
      }, " 进行中 ", 2), createElementVNode("button", {
        class: normalizeClass(["status-tab", {
          active: refVal6.value === "ended"
        }]),
        onClick: renderCache[4] || (renderCache[4] = input_13 => refVal6.value = "ended")
      }, " 已结束 ", 2)]), createElementVNode("div", {
        class: normalizeClass(["content-slide-wrapper", {
          "slide-left": isNumValue_2.value && refVal7.value === "left",
          "slide-right": isNumValue_2.value && refVal7.value === "right"
        }])
      }, [computedState.value.length === 0 ? (openBlock(), createElementBlock("div", emptyContainerProps, [renderCache[9] || (renderCache[9] = createStaticVNode('<div class="empty-icon" data-v-68e0706d><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" data-v-68e0706d><rect x="3" y="4" width="18" height="18" rx="2" ry="2" data-v-68e0706d></rect><line x1="16" y1="2" x2="16" y2="6" data-v-68e0706d></line><line x1="8" y1="2" x2="8" y2="6" data-v-68e0706d></line><line x1="3" y1="10" x2="21" y2="10" data-v-68e0706d></line></svg></div>', 1)), createElementVNode("h2", null, toDisplayString(refVal6.value === "all" ? "暂无活动" : "暂无相关活动"), 1), createElementVNode("p", null, toDisplayString(refVal6.value === "all" ? "还没有创建任何活动" : "没有找到该状态的活动"), 1), refVal6.value === "all" ? (openBlock(), createElementBlock("button", {
        key: 0,
        class: "empty-action-btn",
        onClick: onClick_4
      }, " 创建第一个活动 ")) : createCommentVNode("", !0)])) : (openBlock(), createElementBlock("div", activitiesListProps, [(openBlock(!0), createElementBlock(Fragment, null, renderList(computedState.value, imageUrl_2 => (openBlock(), createElementBlock("div", {
        key: imageUrl_2.id,
        class: "activity-card",
        onClick: item_3 => navigateTo(imageUrl_2.id)
      }, [createElementVNode("div", activityCoverProps, [imageUrl_2.imageUrl ? (openBlock(), createElementBlock("img", {
        key: 0,
        src: imageUrl_2.imageUrl,
        alt: imageUrl_2.name,
        class: "cover-image"
      }, null, 8, srcaltProps)) : (openBlock(), createElementBlock("div", coverPlaceholderProps, [...(renderCache[10] || (renderCache[10] = [createStaticVNode('<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" data-v-68e0706d><rect x="3" y="4" width="18" height="18" rx="2" ry="2" data-v-68e0706d></rect><line x1="16" y1="2" x2="16" y2="6" data-v-68e0706d></line><line x1="8" y1="2" x2="8" y2="6" data-v-68e0706d></line><line x1="3" y1="10" x2="21" y2="10" data-v-68e0706d></line></svg>', 1)]))]))]), createElementVNode("div", activityInfoProps, [createElementVNode("div", activityHeaderProps, [createElementVNode("h3", activityNameProps, toDisplayString(imageUrl_2.name), 1), createElementVNode("span", {
        class: normalizeClass(["status-badge", checkCondition(imageUrl_2.status).class])
      }, toDisplayString(checkCondition(imageUrl_2.status).label), 3)]), imageUrl_2.description ? (openBlock(), createElementBlock("p", activityDescProps, toDisplayString(imageUrl_2.description), 1)) : createCommentVNode("", !0), createElementVNode("div", activityMetaProps, [createElementVNode("span", metaItemProps, toDisplayString(imageUrl_2.sessionCount) + " 场次", 1), renderCache[11] || (renderCache[11] = createElementVNode("span", {
        class: "meta-divider"
      }, "·", -1)), createElementVNode("span", metaItemProps_2, toDisplayString(imageUrl_2.soldTickets) + "/" + toDisplayString(imageUrl_2.totalTickets) + " 票", 1), renderCache[12] || (renderCache[12] = createElementVNode("span", {
        class: "meta-divider"
      }, "·", -1)), createElementVNode("span", metaItemProps_3, toDisplayString(helperFn10(imageUrl_2.createdAt)), 1)])]), createElementVNode("div", activityActionsProps, [imageUrl_2.status === "draft" ? (openBlock(), createElementBlock("button", {
        key: 0,
        class: "action-btn publish",
        onClick: item_4 => loadData_2(imageUrl_2.id, item_4)
      }, " 发布 ", 8, clickProps_2)) : createCommentVNode("", !0), imageUrl_2.status === "published" ? (openBlock(), createElementBlock("button", {
        key: 1,
        class: "action-btn activate",
        onClick: item_5 => loadData_3(imageUrl_2.id, item_5)
      }, " 激活 ", 8, clickProps_3)) : createCommentVNode("", !0), imageUrl_2.status === "draft" || imageUrl_2.status === "ended" ? (openBlock(), createElementBlock("button", {
        key: 2,
        class: "action-btn delete",
        onClick: input_17 => helperFn4(imageUrl_2, input_17)
      }, " 删除 ", 8, clickProps_4)) : createCommentVNode("", !0), renderCache[13] || (renderCache[13] = createElementVNode("div", {
        class: "arrow-icon"
      }, [createElementVNode("svg", {
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        "stroke-width": "2"
      }, [createElementVNode("polyline", {
        points: "9 18 15 12 9 6"
      })])], -1))])], 8, clickProps))), 128))]))], 2)], 64))])]), createVNode(PageFooter), isNumValue_3.value ? (openBlock(), createElementBlock("div", {
        key: 0,
        class: "modal-overlay",
        onClick: withModifiers(onClick_3, ["self"])
      }, [createElementVNode("div", modalContentProps, [renderCache[14] || (renderCache[14] = createElementVNode("h3", {
        class: "modal-title"
      }, "确认删除", -1)), createElementVNode("p", modalDescProps, ' 确定要删除活动"' + toDisplayString(refVal10.value?.name) + '"吗？此操作不可撤销。 ', 1), createElementVNode("div", modalActionsProps, [createElementVNode("button", {
        class: "modal-btn cancel",
        onClick: onClick_3,
        disabled: disabledFilter.value
      }, " 取消 ", 8, disabledProps), createElementVNode("button", {
        class: "modal-btn confirm",
        onClick: onClick_2,
        disabled: disabledFilter.value
      }, toDisplayString(disabledFilter.value ? "删除中..." : "确认删除"), 9, disabledProps_2)])])])) : createCommentVNode("", !0)]));
    }
  }),
  je = applyScopeId(Ie, [["__scopeId", "data-v-68e0706d"]]);

export { je }
export default je
</script>
