<script>
/**
 * MuseumEventsPage —— 逆向还原组件
 * 来源 chunk: MuseumEventsPage-Czhbu_BO.js
 * 路由: /admin/museum/events   name=admin-museum-events   层级=3   需登录=是
 * 职责: 活动管理
 * 说明: 保留原编译后的 render 函数（真实 Vue3 运行时 API 调用）。
 *       转写为 template 风险极高且无法保证与原始 DOM/动画 100% 一致，
 *       故按还原规范保留 render 并标注；setup 业务逻辑为原产物逐句还原。
 */
/*!
 * 页面模块：活动管理（MuseumEventsPage）
 * 路由：/admin/museum/events   name=admin-museum-events   层级=3   需登录=是
 * 功能：登录后的「活动管理」页面，承载该业务模块的视图与交互逻辑。
 * 来源：assets/MuseumEventsPage-Czhbu_BO.js    站点：https://xmyzstudent.com/    日期：2026-07-21
 */
/* 导入：应用入口模块 —— Vue 运行时渲染辅助 / 全局状态(useUserStore) / 路由(useRouter) / Toast(useToast) 等 */
import { defineComponent, useUserStore, ref, watch, computed, onMounted, useToast, useRouter, createElementBlock, createVNode, createElementVNode, createCommentVNode, createTextVNode, withDirectives, vModelText, withKeys, deepDirectiveOptions, Fragment, renderList, normalizeClass, createStaticVNode, toDisplayString, withModifiers, unref, resolveComponentLoose, openBlock, nextTick, applyScopeId } from "@/shared/runtime";
/* 导入：本地模块 museum-BDeGDA-n（站点内功能模块） */
import { getAdminMuseumTags as getAdminMuseumTags, getAdminMuseumEvents as getAdminMuseumEvents, deleteAdminMuseumEvents as deleteAdminMuseumEvents, batchAdminMuseumEvents as batchAdminMuseumEvents, publishAdminMuseumEvents as publishAdminMuseumEvents, unpublishAdminMuseumEvents as unpublishAdminMuseumEvents, unfeatureAdminMuseumEvents as unfeatureAdminMuseumEvents, featureAdminMuseumEvents as featureAdminMuseumEvents } from "@/api/museum";
/* 导入：本地模块 museum（站点内功能模块） */
import { museumTypeLabel } from "@/api/const/museum";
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
  filterBarProps = {
    class: "filter-bar"
  },
  searchInputWrapperProps = {
    class: "search-input-wrapper"
  },
  valueProps = ["value"],
  statusTabsProps = {
    class: "status-tabs"
  },
  batchActionsProps = {
    key: 0,
    class: "batch-actions"
  },
  selectAllProps = {
    class: "select-all"
  },
  checkedProps = ["checked"],
  batchBtnsProps = {
    class: "batch-btns"
  },
  disabledProps = ["disabled"],
  disabledProps_2 = ["disabled"],
  disabledProps_3 = ["disabled"],
  disabledProps_4 = ["disabled"],
  loadingContainerProps = {
    key: 1,
    class: "loading-container"
  },
  emptyContainerProps = {
    key: 0,
    class: "empty-container"
  },
  eventsListProps = {
    key: 1,
    class: "events-list"
  },
  clickProps = ["onClick"],
  checkedchangeProps = ["checked", "onChange"],
  eventCoverProps = {
    class: "event-cover"
  },
  srcaltProps = ["src", "alt"],
  coverPlaceholderProps = {
    key: 1,
    class: "cover-placeholder"
  },
  featuredBadgeProps = {
    key: 2,
    class: "featured-badge"
  },
  eventInfoProps = {
    class: "event-info"
  },
  eventHeaderProps = {
    class: "event-header"
  },
  eventTitleProps = {
    class: "event-title"
  },
  eventSubtitleProps = {
    key: 0,
    class: "event-subtitle"
  },
  eventTagsProps = {
    key: 1,
    class: "event-tags"
  },
  eventMetaProps = {
    class: "event-meta"
  },
  metaItemProps = {
    class: "meta-item"
  },
  metaItemProps_2 = {
    key: 0,
    class: "meta-item"
  },
  metaItemProps_3 = {
    class: "meta-item"
  },
  metaItemProps_4 = {
    class: "meta-item"
  },
  eventActionsProps = {
    class: "event-actions"
  },
  clickProps_2 = ["onClick"],
  clickProps_3 = ["onClick"],
  clickProps_4 = ["onClick"],
  clickProps_5 = ["onClick"],
  clickProps_6 = ["onClick"],
  paginationProps = {
    key: 2,
    class: "pagination"
  },
  disabledProps_5 = ["disabled"],
  pageInfoProps = {
    class: "page-info"
  },
  disabledProps_6 = ["disabled"],
  modalContentProps = {
    class: "modal-content"
  },
  modalDescProps = {
    class: "modal-desc"
  },
  modalActionsProps = {
    class: "modal-actions"
  },
  disabledProps_7 = ["disabled"],
  disabledProps_8 = ["disabled"],
  Pe = defineComponent({
    __name: "MuseumEventsPage",
    setup(event) {
      const useRouter1 = useRouter(),
        useUserStore1 = useUserStore(),
        useToast1 = useToast(),
        isNumValue = ref(!0),
        list_2 = ref([]),
        adminMuseumTagsResponse = ref([]),
        total_2 = ref(0),
        page_2 = ref(1),
        pageSize = ref(20),
        refVal7 = ref("all"),
        refVal8 = ref(null),
        refVal9 = ref(""),
        list = ["all", 0, 1, 2],
        refVal10 = ref(""),
        isNumValue_2 = ref(!1);
      watch(refVal7, (watchSource, extra) => {
        if (extra === void 0) return;
        const matchedIndex = list.indexOf(extra),
          matchedIndex_2 = list.indexOf(watchSource);
        refVal10.value = matchedIndex_2 > matchedIndex ? "left" : "right", isNumValue_2.value = !0, page_2.value = 1, helperFn1(), nextTick(() => {
          setTimeout(() => {
            isNumValue_2.value = !1, refVal10.value = "";
          }, 300);
        });
      });
      const isNumValue_3 = ref(!1),
        refVal13 = ref(null),
        disabledFilter = ref(!1),
        idsFilter = ref([]),
        computedState = computed(() => list_2.value.length === 0 ? !1 : list_2.value.every(item => idsFilter.value.includes(item.id))),
        computedState_2 = computed(() => Math.ceil(total_2.value / pageSize.value));
      async function helperFn0() {
        try {
          adminMuseumTagsResponse.value = await getAdminMuseumTags({
            status: 1
          });
        } catch (value) {
          console.error("Failed to load tags:", value);
        }
      }
      async function helperFn1() {
        isNumValue.value = !0;
        try {
          const obj = {
            page: page_2.value,
            size: pageSize.value
          };
          refVal7.value !== "all" && (obj.status = refVal7.value), refVal8.value && (obj.tagId = refVal8.value), refVal9.value.trim() && (obj.keyword = refVal9.value.trim());
          const adminMuseumEventsResponse = await getAdminMuseumEvents(obj);
          list_2.value = adminMuseumEventsResponse.list, total_2.value = adminMuseumEventsResponse.total, idsFilter.value = [];
        } catch {
          useToast1.error("获取活动列表失败");
        } finally {
          isNumValue.value = !1;
        }
      }
      function onClick_2() {
        page_2.value = 1, helperFn1();
      }
      function onChange_2() {
        page_2.value = 1, helperFn1();
      }
      function helperFn4(input_3) {
        input_3 < 1 || input_3 > computedState_2.value || (page_2.value = input_3, helperFn1());
      }
      function onClick_3() {
        useRouter1.push("/admin/museum/events/create");
      }
      function navigateTo(item_3) {
        useRouter1.push(`/admin/museum/events/${item_3.id}/content`);
      }
      function navigateTo_2(event_2, extra_2) {
        extra_2.stopPropagation(), useRouter1.push(`/admin/museum/events/${event_2.id}/edit`);
      }
      async function helperFn8(event_3, extra_3) {
        extra_3.stopPropagation();
        try {
          await publishAdminMuseumEvents(event_3.id), useToast1.success("已发布"), helperFn1();
        } catch {
          useToast1.error("发布失败");
        }
      }
      async function helperFn9(event_4, extra_4) {
        extra_4.stopPropagation();
        try {
          await unpublishAdminMuseumEvents(event_4.id), useToast1.success("已下架"), helperFn1();
        } catch {
          useToast1.error("下架失败");
        }
      }
      async function helperFn10(isFeatured_2, extra_5) {
        extra_5.stopPropagation();
        try {
          isFeatured_2.isFeatured ? (await unfeatureAdminMuseumEvents(isFeatured_2.id), useToast1.success("已取消精选")) : (await featureAdminMuseumEvents(isFeatured_2.id), useToast1.success("已设为精选")), helperFn1();
        } catch {
          useToast1.error("操作失败");
        }
      }
      function helperFn11(event_5, extra_6) {
        extra_6.stopPropagation(), refVal13.value = event_5, isNumValue_3.value = !0;
      }
      async function onClick_4() {
        if (refVal13.value) {
          disabledFilter.value = !0;
          try {
            await deleteAdminMuseumEvents(refVal13.value.id), useToast1.success("删除成功"), isNumValue_3.value = !1, refVal13.value = null, helperFn1();
          } catch {
            useToast1.error("删除失败");
          } finally {
            disabledFilter.value = !1;
          }
        }
      }
      function onClick_5() {
        isNumValue_3.value = !1, refVal13.value = null;
      }
      function helperFn14(input_10) {
        const matchedIndex_3 = idsFilter.value.indexOf(input_10);
        matchedIndex_3 === -1 ? idsFilter.value.push(input_10) : idsFilter.value.splice(matchedIndex_3, 1);
      }
      function onChange_3() {
        computedState.value ? idsFilter.value = [] : idsFilter.value = list_2.value.map(item_2 => item_2.id);
      }
      async function helperFn16(action_2) {
        if (idsFilter.value.length === 0) {
          useToast1.error("请先选择要操作的活动");
          return;
        }
        const obj = {
          publish: "发布",
          unpublish: "下架",
          feature: "设为精选",
          unfeature: "取消精选",
          delete: "删除"
        };
        try {
          await batchAdminMuseumEvents({
            ids: idsFilter.value,
            action: action_2
          }), useToast1.success(`批量${obj[action_2]}成功`), helperFn1();
        } catch {
          useToast1.error(`批量${obj[action_2]}失败`);
        }
      }
      function helperFn17(input_12) {
        return new Date(input_12).toLocaleDateString("zh-CN", {
          year: "numeric",
          month: "2-digit",
          day: "2-digit"
        });
      }
      return onMounted(() => {
        if (!useUserStore1.isLoggedIn || !useUserStore1.canManageMuseum) {
          useToast1.error("无权访问此页面"), useRouter1.push("/");
          return;
        }
        helperFn0(), helperFn1();
      }), /* 渲染函数：构建组件模板 DOM 结构 */(item_4, renderCache) => (openBlock(), createElementBlock("div", pageContainerProps, [createVNode(PageHeader, {
        "back-to": "/admin/museum"
      }), createElementVNode("main", pageContentProps, [createElementVNode("div", contentContainerProps, [createElementVNode("div", breadcrumbWrapperProps, [createVNode(PageBreadcrumb)]), createElementVNode("div", {
        class: "page-header-section"
      }, [createElementVNode("div", {
        class: "header-main"
      }, [renderCache[14] || (renderCache[14] = createElementVNode("div", {
        class: "header-text"
      }, [createElementVNode("h1", {
        class: "page-title"
      }, "活动管理"), createElementVNode("p", {
        class: "page-subtitle"
      }, "创建和管理时间线活动")], -1)), createElementVNode("div", {
        class: "header-actions"
      }, [createElementVNode("button", {
        class: "action-button primary",
        onClick: onClick_3
      }, [...(renderCache[13] || (renderCache[13] = [createElementVNode("svg", {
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
      })], -1), createTextVNode(" 创建活动 ", -1)]))])])])]), createElementVNode("div", filterBarProps, [createElementVNode("div", searchInputWrapperProps, [renderCache[15] || (renderCache[15] = createElementVNode("svg", {
        class: "search-icon",
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        "stroke-width": "2"
      }, [createElementVNode("circle", {
        cx: "11",
        cy: "11",
        r: "8"
      }), createElementVNode("path", {
        d: "M21 21l-4.35-4.35"
      })], -1)), withDirectives(createElementVNode("input", {
        "onUpdate:modelValue": renderCache[0] || (renderCache[0] = input_13 => refVal9.value = input_13),
        type: "text",
        class: "search-input",
        placeholder: "搜索活动...",
        onKeyup: withKeys(onClick_2, ["enter"])
      }, null, 544), [[vModelText, refVal9.value]])]), withDirectives(createElementVNode("select", {
        "onUpdate:modelValue": renderCache[1] || (renderCache[1] = input_14 => refVal8.value = input_14),
        class: "filter-select",
        onChange: onChange_2
      }, [renderCache[16] || (renderCache[16] = createElementVNode("option", {
        value: null
      }, "全部标签", -1)), (openBlock(!0), createElementBlock(Fragment, null, renderList(adminMuseumTagsResponse.value, listItem => (openBlock(), createElementBlock("option", {
        key: listItem.id,
        value: listItem.id
      }, toDisplayString(listItem.name), 9, valueProps))), 128))], 544), [[deepDirectiveOptions, refVal8.value]]), createElementVNode("button", {
        class: "search-btn",
        onClick: onClick_2
      }, "搜索")]), createElementVNode("div", statusTabsProps, [createElementVNode("button", {
        class: normalizeClass(["status-tab", {
          active: refVal7.value === "all"
        }]),
        onClick: renderCache[2] || (renderCache[2] = input_15 => refVal7.value = "all")
      }, " 全部 ", 2), createElementVNode("button", {
        class: normalizeClass(["status-tab", {
          active: refVal7.value === 0
        }]),
        onClick: renderCache[3] || (renderCache[3] = input_16 => refVal7.value = 0)
      }, " 草稿 ", 2), createElementVNode("button", {
        class: normalizeClass(["status-tab", {
          active: refVal7.value === 1
        }]),
        onClick: renderCache[4] || (renderCache[4] = input_17 => refVal7.value = 1)
      }, " 已发布 ", 2), createElementVNode("button", {
        class: normalizeClass(["status-tab", {
          active: refVal7.value === 2
        }]),
        onClick: renderCache[5] || (renderCache[5] = input_18 => refVal7.value = 2)
      }, " 已下架 ", 2)]), list_2.value.length > 0 ? (openBlock(), createElementBlock("div", batchActionsProps, [createElementVNode("label", selectAllProps, [createElementVNode("input", {
        type: "checkbox",
        checked: computedState.value,
        onChange: onChange_3
      }, null, 40, checkedProps), renderCache[17] || (renderCache[17] = createElementVNode("span", null, "全选", -1))]), createElementVNode("div", batchBtnsProps, [createElementVNode("button", {
        class: "batch-btn publish",
        disabled: idsFilter.value.length === 0,
        onClick: renderCache[6] || (renderCache[6] = input_19 => helperFn16("publish"))
      }, " 批量发布 ", 8, disabledProps), createElementVNode("button", {
        class: "batch-btn unpublish",
        disabled: idsFilter.value.length === 0,
        onClick: renderCache[7] || (renderCache[7] = input_20 => helperFn16("unpublish"))
      }, " 批量下架 ", 8, disabledProps_2), createElementVNode("button", {
        class: "batch-btn feature",
        disabled: idsFilter.value.length === 0,
        onClick: renderCache[8] || (renderCache[8] = input_21 => helperFn16("feature"))
      }, " 批量精选 ", 8, disabledProps_3), createElementVNode("button", {
        class: "batch-btn delete",
        disabled: idsFilter.value.length === 0,
        onClick: renderCache[9] || (renderCache[9] = input_22 => helperFn16("delete"))
      }, " 批量删除 ", 8, disabledProps_4)])])) : createCommentVNode("", !0), isNumValue.value ? (openBlock(), createElementBlock("div", loadingContainerProps, [...(renderCache[18] || (renderCache[18] = [createElementVNode("div", {
        class: "loading-spinner"
      }, null, -1), createElementVNode("p", null, "加载中...", -1)]))])) : (openBlock(), createElementBlock("div", {
        key: 2,
        class: normalizeClass(["content-slide-wrapper", {
          "slide-left": isNumValue_2.value && refVal10.value === "left",
          "slide-right": isNumValue_2.value && refVal10.value === "right"
        }])
      }, [list_2.value.length === 0 ? (openBlock(), createElementBlock("div", emptyContainerProps, [renderCache[19] || (renderCache[19] = createStaticVNode('<div class="empty-icon" data-v-52b15986><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" data-v-52b15986><rect x="3" y="4" width="18" height="18" rx="2" ry="2" data-v-52b15986></rect><line x1="16" y1="2" x2="16" y2="6" data-v-52b15986></line><line x1="8" y1="2" x2="8" y2="6" data-v-52b15986></line><line x1="3" y1="10" x2="21" y2="10" data-v-52b15986></line></svg></div>', 1)), createElementVNode("h2", null, toDisplayString(refVal7.value === "all" ? "暂无活动" : "暂无相关活动"), 1), createElementVNode("p", null, toDisplayString(refVal7.value === "all" ? "还没有创建任何活动" : "没有找到该状态的活动"), 1), refVal7.value === "all" ? (openBlock(), createElementBlock("button", {
        key: 0,
        class: "empty-action-btn",
        onClick: onClick_3
      }, " 创建第一个活动 ")) : createCommentVNode("", !0)])) : (openBlock(), createElementBlock("div", eventsListProps, [(openBlock(!0), createElementBlock(Fragment, null, renderList(list_2.value, entry => (openBlock(), createElementBlock("div", {
        key: entry.id,
        class: "event-card",
        onClick: input_23 => navigateTo(entry)
      }, [createElementVNode("div", {
        class: "event-checkbox",
        onClick: renderCache[10] || (renderCache[10] = withModifiers(() => {}, ["stop"]))
      }, [createElementVNode("input", {
        type: "checkbox",
        checked: idsFilter.value.includes(entry.id),
        onChange: item_5 => helperFn14(entry.id)
      }, null, 40, checkedchangeProps)]), createElementVNode("div", eventCoverProps, [entry.coverUrl ? (openBlock(), createElementBlock("img", {
        key: 0,
        src: entry.coverUrl,
        alt: entry.title,
        class: "cover-image"
      }, null, 8, srcaltProps)) : (openBlock(), createElementBlock("div", coverPlaceholderProps, [...(renderCache[20] || (renderCache[20] = [createStaticVNode('<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" data-v-52b15986><rect x="3" y="4" width="18" height="18" rx="2" ry="2" data-v-52b15986></rect><line x1="16" y1="2" x2="16" y2="6" data-v-52b15986></line><line x1="8" y1="2" x2="8" y2="6" data-v-52b15986></line><line x1="3" y1="10" x2="21" y2="10" data-v-52b15986></line></svg>', 1)]))])), entry.isFeatured ? (openBlock(), createElementBlock("span", featuredBadgeProps, "精选")) : createCommentVNode("", !0)]), createElementVNode("div", eventInfoProps, [createElementVNode("div", eventHeaderProps, [createElementVNode("h3", eventTitleProps, toDisplayString(entry.title), 1), createElementVNode("span", {
        class: normalizeClass(["status-badge", unref(museumTypeLabel)(entry.status).class])
      }, toDisplayString(unref(museumTypeLabel)(entry.status).label), 3)]), entry.subtitle ? (openBlock(), createElementBlock("p", eventSubtitleProps, toDisplayString(entry.subtitle), 1)) : createCommentVNode("", !0), entry.tags && entry.tags.length > 0 ? (openBlock(), createElementBlock("div", eventTagsProps, [(openBlock(!0), createElementBlock(Fragment, null, renderList(entry.tags, color_2 => (openBlock(), createElementBlock("span", {
        key: color_2.id,
        class: "event-tag",
        style: resolveComponentLoose({
          backgroundColor: color_2.color + "20",
          color: color_2.color
        })
      }, toDisplayString(color_2.name), 5))), 128))])) : createCommentVNode("", !0), createElementVNode("div", eventMetaProps, [createElementVNode("span", metaItemProps, [renderCache[21] || (renderCache[21] = createStaticVNode('<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" data-v-52b15986><rect x="3" y="4" width="18" height="18" rx="2" ry="2" data-v-52b15986></rect><line x1="16" y1="2" x2="16" y2="6" data-v-52b15986></line><line x1="8" y1="2" x2="8" y2="6" data-v-52b15986></line><line x1="3" y1="10" x2="21" y2="10" data-v-52b15986></line></svg>', 1)), createTextVNode(" " + toDisplayString(helperFn17(entry.startDate)), 1)]), entry.location ? (openBlock(), createElementBlock("span", metaItemProps_2, [renderCache[22] || (renderCache[22] = createElementVNode("svg", {
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        "stroke-width": "2"
      }, [createElementVNode("path", {
        d: "M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"
      }), createElementVNode("circle", {
        cx: "12",
        cy: "10",
        r: "3"
      })], -1)), createTextVNode(" " + toDisplayString(entry.location), 1)])) : createCommentVNode("", !0), createElementVNode("span", metaItemProps_3, [renderCache[23] || (renderCache[23] = createElementVNode("svg", {
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        "stroke-width": "2"
      }, [createElementVNode("path", {
        d: "M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"
      }), createElementVNode("circle", {
        cx: "12",
        cy: "12",
        r: "3"
      })], -1)), createTextVNode(" " + toDisplayString(entry.viewCount), 1)]), createElementVNode("span", metaItemProps_4, [renderCache[24] || (renderCache[24] = createElementVNode("svg", {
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
      })], -1)), createTextVNode(" " + toDisplayString(entry.momentCount), 1)])])]), createElementVNode("div", eventActionsProps, [createElementVNode("button", {
        class: "action-btn edit",
        onClick: input_25 => navigateTo_2(entry, input_25)
      }, " 编辑 ", 8, clickProps_2), entry.status === 0 ? (openBlock(), createElementBlock("button", {
        key: 0,
        class: "action-btn publish",
        onClick: input_26 => helperFn8(entry, input_26)
      }, " 发布 ", 8, clickProps_3)) : createCommentVNode("", !0), entry.status === 1 ? (openBlock(), createElementBlock("button", {
        key: 1,
        class: "action-btn unpublish",
        onClick: input_27 => helperFn9(entry, input_27)
      }, " 下架 ", 8, clickProps_4)) : createCommentVNode("", !0), createElementVNode("button", {
        class: normalizeClass(["action-btn feature", {
          active: entry.isFeatured
        }]),
        onClick: input_28 => helperFn10(entry, input_28)
      }, toDisplayString(entry.isFeatured ? "取消精选" : "精选"), 11, clickProps_5), createElementVNode("button", {
        class: "action-btn delete",
        onClick: input_29 => helperFn11(entry, input_29)
      }, " 删除 ", 8, clickProps_6), renderCache[25] || (renderCache[25] = createElementVNode("div", {
        class: "arrow-icon"
      }, [createElementVNode("svg", {
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        "stroke-width": "2"
      }, [createElementVNode("polyline", {
        points: "9 18 15 12 9 6"
      })])], -1))])], 8, clickProps))), 128))])), computedState_2.value > 1 ? (openBlock(), createElementBlock("div", paginationProps, [createElementVNode("button", {
        class: "page-btn",
        disabled: page_2.value === 1,
        onClick: renderCache[11] || (renderCache[11] = input_30 => helperFn4(page_2.value - 1))
      }, " 上一页 ", 8, disabledProps_5), createElementVNode("span", pageInfoProps, toDisplayString(page_2.value) + " / " + toDisplayString(computedState_2.value), 1), createElementVNode("button", {
        class: "page-btn",
        disabled: page_2.value === computedState_2.value,
        onClick: renderCache[12] || (renderCache[12] = input_31 => helperFn4(page_2.value + 1))
      }, " 下一页 ", 8, disabledProps_6)])) : createCommentVNode("", !0)], 2))])]), createVNode(PageFooter), isNumValue_3.value ? (openBlock(), createElementBlock("div", {
        key: 0,
        class: "modal-overlay",
        onClick: withModifiers(onClick_5, ["self"])
      }, [createElementVNode("div", modalContentProps, [renderCache[26] || (renderCache[26] = createElementVNode("h3", {
        class: "modal-title"
      }, "确认删除", -1)), createElementVNode("p", modalDescProps, ' 确定要删除活动"' + toDisplayString(refVal13.value?.title) + '"吗？此操作不可撤销。 ', 1), createElementVNode("div", modalActionsProps, [createElementVNode("button", {
        class: "modal-btn cancel",
        onClick: onClick_5,
        disabled: disabledFilter.value
      }, " 取消 ", 8, disabledProps_7), createElementVNode("button", {
        class: "modal-btn confirm danger",
        onClick: onClick_4,
        disabled: disabledFilter.value
      }, toDisplayString(disabledFilter.value ? "删除中..." : "确认删除"), 9, disabledProps_8)])])])) : createCommentVNode("", !0)]));
    }
  }),
  Fe = applyScopeId(Pe, [["__scopeId", "data-v-52b15986"]]);

export { Fe }
export default Fe
</script>
