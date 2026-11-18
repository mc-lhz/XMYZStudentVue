<script>
/**
 * RatingItemDetailPage —— 逆向还原组件
 * 来源 chunk: RatingItemDetailPage-DgA5eFAm.js
 * 路由: /admin/rating/items/:itemId   name=admin-rating-item-detail   层级=6   需登录=是
 * 职责: 评分项目详情
 * 说明: 保留原编译后的 render 函数（真实 Vue3 运行时 API 调用）。
 *       转写为 template 风险极高且无法保证与原始 DOM/动画 100% 一致，
 *       故按还原规范保留 render 并标注；setup 业务逻辑为原产物逐句还原。
 */
/*!
 * 页面模块：评分项目详情（RatingItemDetailPage）
 * 路由：/admin/rating/items/:itemId   name=admin-rating-item-detail   层级=6   需登录=是
 * 功能：登录后的「评分项目详情」页面，承载该业务模块的视图与交互逻辑。
 * 来源：assets/RatingItemDetailPage-DgA5eFAm.js    站点：https://xmyzstudent.com/    日期：2026-07-21
 */
/* 导入：应用入口模块 —— Vue 运行时渲染辅助 / 全局状态(useUserStore) / 路由(useRouter) / Toast(useToast) 等 */
import { defineComponent, useUserStore, computed, useRoute, ref, watch, onMounted, useToast, useRouter, createElementBlock, createVNode, createElementVNode, createCommentVNode, Fragment, withCtx, unref, resolveComponent, renderList, toDisplayString, createTextVNode, normalizeClass, Transition, createBlock, withModifiers, openBlock, nextTick, applyScopeId } from "@/shared/runtime";
/* 导入：通用组件 —— 评分控件组件（星级/评分） */
import { getRatingItemsById2 as getRatingItemsById2, getCommentsById as getCommentsById, getRatingsById as getRatingsById, deleteComments as deleteComments, batchComments as batchComments, deleteRatings as deleteRatings, batchRatings as batchRatings } from "@/api/rating";
/* 导入：通用组件 —— 评分控件组件（星级/评分） */
import { statusLabel_zb48 } from "@/api/const/rating";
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
  itemInfoCardProps = {
    class: "item-info-card"
  },
  itemCoverProps = {
    key: 0,
    class: "item-cover"
  },
  srcaltProps = ["src", "alt"],
  itemDetailsProps = {
    class: "item-details"
  },
  itemBreadcrumbProps = {
    class: "item-breadcrumb"
  },
  breadcrumbCurrentProps = {
    key: 1,
    class: "breadcrumb-current"
  },
  itemTitleProps = {
    class: "item-title"
  },
  itemDescProps = {
    key: 0,
    class: "item-desc"
  },
  itemStatsProps = {
    class: "item-stats"
  },
  statProps = {
    class: "stat"
  },
  statValueProps = {
    class: "stat-value score"
  },
  statProps_2 = {
    class: "stat"
  },
  statValueProps_2 = {
    class: "stat-value"
  },
  statProps_3 = {
    class: "stat"
  },
  statValueProps_3 = {
    class: "stat-value"
  },
  statusTabsProps = {
    class: "status-tabs"
  },
  tabContentProps = {
    key: 0,
    class: "tab-content"
  },
  batchActionsProps = {
    key: 0,
    class: "batch-actions"
  },
  checkboxLabelProps = {
    class: "checkbox-label"
  },
  checkedProps = ["checked"],
  disabledProps = ["disabled"],
  loadingInlineProps = {
    key: 1,
    class: "loading-inline"
  },
  emptyInlineProps = {
    key: 2,
    class: "empty-inline"
  },
  commentsListProps = {
    key: 3,
    class: "comments-list"
  },
  itemCheckboxProps = {
    class: "item-checkbox"
  },
  checkedchangeProps = ["checked", "onChange"],
  commentContentProps = {
    class: "comment-content"
  },
  commentHeaderProps = {
    class: "comment-header"
  },
  commentUserProps = {
    class: "comment-user"
  },
  commentTimeProps = {
    class: "comment-time"
  },
  commentTextProps = {
    class: "comment-text"
  },
  commentMetaProps = {
    class: "comment-meta"
  },
  metaItemProps = {
    class: "meta-item"
  },
  metaItemProps_2 = {
    key: 0,
    class: "meta-item"
  },
  metaItemProps_3 = {
    key: 1,
    class: "meta-item"
  },
  clickProps = ["onClick"],
  tabContentProps_2 = {
    key: 1,
    class: "tab-content"
  },
  batchActionsProps_2 = {
    key: 0,
    class: "batch-actions"
  },
  checkboxLabelProps_2 = {
    class: "checkbox-label"
  },
  checkedProps_2 = ["checked"],
  disabledProps_2 = ["disabled"],
  loadingInlineProps_2 = {
    key: 1,
    class: "loading-inline"
  },
  emptyInlineProps_2 = {
    key: 2,
    class: "empty-inline"
  },
  ratingsListProps = {
    key: 3,
    class: "ratings-list"
  },
  itemCheckboxProps_2 = {
    class: "item-checkbox"
  },
  checkedchangeProps_2 = ["checked", "onChange"],
  ratingContentProps = {
    class: "rating-content"
  },
  ratingHeaderProps = {
    class: "rating-header"
  },
  ratingUserProps = {
    class: "rating-user"
  },
  ratingTimeProps = {
    class: "rating-time"
  },
  ratingScoreProps = {
    class: "rating-score"
  },
  starsProps = {
    class: "stars"
  },
  scoreValueProps = {
    class: "score-value"
  },
  clickProps_2 = ["onClick"],
  modalTitleProps = {
    class: "modal-title"
  },
  modalDescProps = {
    class: "modal-desc"
  },
  modalWarningProps = {
    key: 0,
    class: "modal-warning"
  },
  modalActionsProps = {
    class: "modal-actions"
  },
  disabledProps_3 = ["disabled"],
  disabledProps_4 = ["disabled"],
  Gt = defineComponent({
    __name: "RatingItemDetailPage",
    setup(item_3) {
      const useRouter1 = useRouter(),
        route = useRoute(),
        useUserStore1 = useUserStore(),
        useToast1 = useToast(),
        computedState = computed(() => Number(route.params.itemId)),
        isNumValue = ref(!0),
        categoryId_2 = ref(null),
        refVal3 = ref("comments"),
        list = ["comments", "ratings"],
        refVal4 = ref(""),
        isNumValue_2 = ref(!1);
      watch(refVal3, (watchSource, extra) => {
        if (!extra) return;
        const matchedIndex = list.indexOf(extra),
          matchedIndex_2 = list.indexOf(watchSource);
        refVal4.value = matchedIndex_2 > matchedIndex ? "left" : "right", isNumValue_2.value = !0, nextTick(() => {
          setTimeout(() => {
            isNumValue_2.value = !1, refVal4.value = "";
          }, 300);
        });
      });
      const items_2 = ref([]),
        total_2 = ref(0),
        page_2 = ref(1),
        pageSize = ref(20),
        isNumValue_3 = ref(!0),
        items_3 = ref([]),
        total_3 = ref(0),
        page_3 = ref(1),
        pageSize_2 = ref(20),
        isNumValue_4 = ref(!0),
        idsFilter = ref([]),
        idsFilter_2 = ref([]),
        isNumValue_5 = ref(!1),
        refVal19 = ref("comment"),
        refVal20 = ref(null),
        disabledFilter = ref(!1);
      async function loadData() {
        try {
          const ratingItemsById2Response = await getRatingItemsById2(computedState.value);
          ratingItemsById2Response.data.code === 200 ? categoryId_2.value = ratingItemsById2Response.data.data : (useToast1.error("获取评分项目信息失败"), useRouter1.push("/admin/rating"));
        } catch {
          useToast1.error("获取评分项目信息失败"), useRouter1.push("/admin/rating");
        }
      }
      async function loadData_2() {
        isNumValue_3.value = !0;
        try {
          const commentsByIdResponse = await getCommentsById({
            page: page_2.value,
            size: pageSize.value,
            ratingItemId: computedState.value
          });
          commentsByIdResponse.data.code === 200 ? (items_2.value = commentsByIdResponse.data.data.items, total_2.value = commentsByIdResponse.data.data.total) : useToast1.error(commentsByIdResponse.data.message || "获取评论列表失败");
        } catch {
          useToast1.error("获取评论列表失败");
        } finally {
          isNumValue_3.value = !1;
        }
      }
      async function loadData_3() {
        isNumValue_4.value = !0;
        try {
          const ratingsByIdResponse = await getRatingsById({
            page: page_3.value,
            size: pageSize_2.value,
            ratingItemId: computedState.value
          });
          ratingsByIdResponse.data.code === 200 ? (items_3.value = ratingsByIdResponse.data.data.items, total_3.value = ratingsByIdResponse.data.data.total) : useToast1.error(ratingsByIdResponse.data.message || "获取评分列表失败");
        } catch {
          useToast1.error("获取评分列表失败");
        } finally {
          isNumValue_4.value = !1;
        }
      }
      async function helperFn3() {
        isNumValue.value = !0;
        try {
          await loadData(), await Promise.all([loadData_2(), loadData_3()]);
        } finally {
          isNumValue.value = !1;
        }
      }
      function helperFn4(input_3) {
        const matchedIndex_3 = idsFilter.value.indexOf(input_3);
        matchedIndex_3 === -1 ? idsFilter.value.push(input_3) : idsFilter.value.splice(matchedIndex_3, 1);
      }
      function onChange_2() {
        idsFilter.value.length === items_2.value.length ? idsFilter.value = [] : idsFilter.value = items_2.value.map(item => item.id);
      }
      function helperFn6(input_4) {
        const matchedIndex_4 = idsFilter_2.value.indexOf(input_4);
        matchedIndex_4 === -1 ? idsFilter_2.value.push(input_4) : idsFilter_2.value.splice(matchedIndex_4, 1);
      }
      function onChange_3() {
        idsFilter_2.value.length === items_3.value.length ? idsFilter_2.value = [] : idsFilter_2.value = items_3.value.map(item_2 => item_2.id);
      }
      function helperFn8(input_5) {
        refVal19.value = "comment", refVal20.value = input_5, isNumValue_5.value = !0;
      }
      function onClick_2() {
        if (idsFilter.value.length === 0) {
          useToast1.warning("请先选择要删除的评论");
          return;
        }
        refVal19.value = "batch-comments", isNumValue_5.value = !0;
      }
      function helperFn10(input_6) {
        refVal19.value = "rating", refVal20.value = input_6, isNumValue_5.value = !0;
      }
      function onClick_3() {
        if (idsFilter_2.value.length === 0) {
          useToast1.warning("请先选择要删除的评分");
          return;
        }
        refVal19.value = "batch-ratings", isNumValue_5.value = !0;
      }
      async function onClick_4() {
        disabledFilter.value = !0;
        try {
          if (refVal19.value === "comment" && refVal20.value) {
            const commentsResponse = await deleteComments(refVal20.value);
            commentsResponse.data.code === 200 ? (useToast1.success("评论已删除"), await loadData_2(), await loadData()) : useToast1.error(commentsResponse.data.message || "删除失败");
          } else if (refVal19.value === "batch-comments") {
            const batchCommentsResult = await batchComments({
              ids: idsFilter.value
            });
            batchCommentsResult.data.code === 200 ? (useToast1.success(`已删除 ${idsFilter.value.length} 条评论`), idsFilter.value = [], await loadData_2(), await loadData()) : useToast1.error(batchCommentsResult.data.message || "删除失败");
          } else if (refVal19.value === "rating" && refVal20.value) {
            const ratingsResponse = await deleteRatings(refVal20.value);
            ratingsResponse.data.code === 200 ? (useToast1.success("评分已删除"), await loadData_3(), await loadData()) : useToast1.error(ratingsResponse.data.message || "删除失败");
          } else if (refVal19.value === "batch-ratings") {
            const batchRatingsResult = await batchRatings({
              ids: idsFilter_2.value
            });
            batchRatingsResult.data.code === 200 ? (useToast1.success(`已删除 ${idsFilter_2.value.length} 条评分`), idsFilter_2.value = [], await loadData_3(), await loadData()) : useToast1.error(batchRatingsResult.data.message || "删除失败");
          }
          isNumValue_5.value = !1, refVal20.value = null;
        } catch {
          useToast1.error("删除失败");
        } finally {
          disabledFilter.value = !1;
        }
      }
      function onClick_5() {
        isNumValue_5.value = !1, refVal20.value = null;
      }
      function onClick_6() {
        categoryId_2.value ? useRouter1.push(`/admin/rating/categories/${categoryId_2.value.categoryId}`) : useRouter1.push("/admin/rating");
      }
      function helperFn15(input_7) {
        return new Date(input_7).toLocaleDateString("zh-CN", {
          year: "numeric",
          month: "2-digit",
          day: "2-digit",
          hour: "2-digit",
          minute: "2-digit"
        });
      }
      function formatValue(input_8) {
        return input_8.toFixed(1);
      }
      function helperFn17(input_9) {
        return "★".repeat(input_9) + "☆".repeat(5 - input_9);
      }
      const computedState_2 = computed(() => {
        switch (refVal19.value) {
          case "comment":
            return {
              title: "确认删除评论",
              desc: "确定要删除这条评论吗？此操作不可撤销。",
              warning: "注意：会同时删除该评论的所有回复和点赞。"
            };
          case "batch-comments":
            return {
              title: "确认批量删除评论",
              desc: `确定要删除选中的 ${idsFilter.value.length} 条评论吗？此操作不可撤销。`,
              warning: "注意：会同时删除这些评论的所有回复和点赞。"
            };
          case "rating":
            return {
              title: "确认删除评分",
              desc: "确定要删除这条评分吗？此操作不可撤销。",
              warning: ""
            };
          case "batch-ratings":
            return {
              title: "确认批量删除评分",
              desc: `确定要删除选中的 ${idsFilter_2.value.length} 条评分吗？此操作不可撤销。`,
              warning: ""
            };
          default:
            return {
              title: "",
              desc: "",
              warning: ""
            };
        }
      });
      return onMounted(() => {
        if (!useUserStore1.isLoggedIn || !useUserStore1.canManageRating) {
          useToast1.error("无权访问此页面"), useRouter1.push("/");
          return;
        }
        helperFn3();
      }), /* 渲染函数：构建组件模板 DOM 结构 */(item_4, renderCache) => {
        const routerLinkComponent = resolveComponent("router-link");
        return openBlock(), createElementBlock("div", pageContainerProps, [createVNode(PageHeader, {
          "back-to": categoryId_2.value ? `/admin/rating/categories/${categoryId_2.value.categoryId}` : "/admin/rating"
        }, null, 8, ["back-to"]), createElementVNode("main", pageContentProps, [createElementVNode("div", contentContainerProps, [createElementVNode("div", breadcrumbWrapperProps, [createVNode(PageBreadcrumb)]), isNumValue.value ? (openBlock(), createElementBlock("div", loadingContainerProps, [...(renderCache[3] || (renderCache[3] = [createElementVNode("div", {
          class: "loading-spinner"
        }, null, -1), createElementVNode("p", null, "加载中...", -1)]))])) : categoryId_2.value ? (openBlock(), createElementBlock(Fragment, {
          key: 1
        }, [createElementVNode("div", itemInfoCardProps, [categoryId_2.value.imageUrl ? (openBlock(), createElementBlock("div", itemCoverProps, [createElementVNode("img", {
          src: categoryId_2.value.imageUrl,
          alt: categoryId_2.value.name
        }, null, 8, srcaltProps)])) : createCommentVNode("", !0), createElementVNode("div", itemDetailsProps, [createElementVNode("div", itemBreadcrumbProps, [createVNode(routerLinkComponent, {
          to: unref(statusLabel_zb48)(categoryId_2.value.breadcrumb).school.path,
          class: "breadcrumb-link"
        }, {
          default: withCtx(() => [createTextVNode(toDisplayString(unref(statusLabel_zb48)(categoryId_2.value.breadcrumb).school.name), 1)]),
          _: 1
        }, 8, ["to"]), (openBlock(!0), createElementBlock(Fragment, null, renderList(unref(statusLabel_zb48)(categoryId_2.value.breadcrumb).categories, isCurrent_2 => (openBlock(), createElementBlock(Fragment, {
          key: isCurrent_2.id
        }, [renderCache[4] || (renderCache[4] = createElementVNode("span", {
          class: "sep"
        }, "/", -1)), isCurrent_2.isCurrent ? (openBlock(), createElementBlock("span", breadcrumbCurrentProps, toDisplayString(isCurrent_2.name), 1)) : (openBlock(), createBlock(routerLinkComponent, {
          key: 0,
          to: isCurrent_2.path,
          class: "breadcrumb-link"
        }, {
          default: withCtx(() => [createTextVNode(toDisplayString(isCurrent_2.name), 1)]),
          _: 2
        }, 1032, ["to"]))], 64))), 128))]), createElementVNode("h1", itemTitleProps, toDisplayString(categoryId_2.value.name), 1), categoryId_2.value.description ? (openBlock(), createElementBlock("p", itemDescProps, toDisplayString(categoryId_2.value.description), 1)) : createCommentVNode("", !0), createElementVNode("div", itemStatsProps, [createElementVNode("div", statProps, [createElementVNode("span", statValueProps, [renderCache[5] || (renderCache[5] = createElementVNode("svg", {
          viewBox: "0 0 24 24",
          fill: "currentColor"
        }, [createElementVNode("polygon", {
          points: "12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"
        })], -1)), createTextVNode(" " + toDisplayString(formatValue(categoryId_2.value.averageScore)), 1)]), renderCache[6] || (renderCache[6] = createElementVNode("span", {
          class: "stat-label"
        }, "平均分", -1))]), createElementVNode("div", statProps_2, [createElementVNode("span", statValueProps_2, toDisplayString(categoryId_2.value.ratingCount), 1), renderCache[7] || (renderCache[7] = createElementVNode("span", {
          class: "stat-label"
        }, "评分数", -1))]), createElementVNode("div", statProps_3, [createElementVNode("span", statValueProps_3, toDisplayString(categoryId_2.value.commentCount), 1), renderCache[8] || (renderCache[8] = createElementVNode("span", {
          class: "stat-label"
        }, "评论数", -1))])])]), createElementVNode("button", {
          class: "back-btn",
          onClick: onClick_6
        }, [...(renderCache[9] || (renderCache[9] = [createElementVNode("svg", {
          viewBox: "0 0 24 24",
          fill: "none",
          stroke: "currentColor",
          "stroke-width": "2"
        }, [createElementVNode("polyline", {
          points: "15 18 9 12 15 6"
        })], -1), createTextVNode(" 返回 ", -1)]))])]), createElementVNode("div", statusTabsProps, [createElementVNode("button", {
          class: normalizeClass(["status-tab", {
            active: refVal3.value === "comments"
          }]),
          onClick: renderCache[0] || (renderCache[0] = input_10 => refVal3.value = "comments")
        }, " 评论管理 (" + toDisplayString(total_2.value) + ") ", 3), createElementVNode("button", {
          class: normalizeClass(["status-tab", {
            active: refVal3.value === "ratings"
          }]),
          onClick: renderCache[1] || (renderCache[1] = input_11 => refVal3.value = "ratings")
        }, " 评分管理 (" + toDisplayString(total_3.value) + ") ", 3)]), createElementVNode("div", {
          class: normalizeClass(["content-slide-wrapper", {
            "slide-left": isNumValue_2.value && refVal4.value === "left",
            "slide-right": isNumValue_2.value && refVal4.value === "right"
          }])
        }, [refVal3.value === "comments" ? (openBlock(), createElementBlock("div", tabContentProps, [items_2.value.length > 0 ? (openBlock(), createElementBlock("div", batchActionsProps, [createElementVNode("label", checkboxLabelProps, [createElementVNode("input", {
          type: "checkbox",
          checked: idsFilter.value.length === items_2.value.length && items_2.value.length > 0,
          onChange: onChange_2
        }, null, 40, checkedProps), renderCache[10] || (renderCache[10] = createTextVNode(" 全选 ", -1))]), createElementVNode("button", {
          class: "batch-btn danger",
          disabled: idsFilter.value.length === 0,
          onClick: onClick_2
        }, " 删除选中 (" + toDisplayString(idsFilter.value.length) + ") ", 9, disabledProps)])) : createCommentVNode("", !0), isNumValue_3.value ? (openBlock(), createElementBlock("div", loadingInlineProps, [...(renderCache[11] || (renderCache[11] = [createElementVNode("div", {
          class: "loading-spinner small"
        }, null, -1), createTextVNode(" 加载中... ", -1)]))])) : items_2.value.length === 0 ? (openBlock(), createElementBlock("div", emptyInlineProps, " 暂无评论 ")) : (openBlock(), createElementBlock("div", commentsListProps, [(openBlock(!0), createElementBlock(Fragment, null, renderList(items_2.value, user => (openBlock(), createElementBlock("div", {
          key: user.id,
          class: normalizeClass(["comment-item", {
            selected: idsFilter.value.includes(user.id)
          }])
        }, [createElementVNode("label", itemCheckboxProps, [createElementVNode("input", {
          type: "checkbox",
          checked: idsFilter.value.includes(user.id),
          onChange: item_5 => helperFn4(user.id)
        }, null, 40, checkedchangeProps)]), createElementVNode("div", commentContentProps, [createElementVNode("div", commentHeaderProps, [createElementVNode("span", commentUserProps, toDisplayString(user.nickname || user.username), 1), createElementVNode("span", commentTimeProps, toDisplayString(helperFn15(user.createdAt)), 1)]), createElementVNode("p", commentTextProps, toDisplayString(user.commentText), 1), createElementVNode("div", commentMetaProps, [createElementVNode("span", metaItemProps, [renderCache[12] || (renderCache[12] = createElementVNode("svg", {
          viewBox: "0 0 24 24",
          fill: "none",
          stroke: "currentColor",
          "stroke-width": "2",
          width: "14",
          height: "14"
        }, [createElementVNode("path", {
          d: "M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3zM7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3"
        })], -1)), createTextVNode(" " + toDisplayString(user.likeCount), 1)]), user.replyCount > 0 ? (openBlock(), createElementBlock("span", metaItemProps_2, toDisplayString(user.replyCount) + " 回复 ", 1)) : createCommentVNode("", !0), user.parentId ? (openBlock(), createElementBlock("span", metaItemProps_3, " 回复评论 ")) : createCommentVNode("", !0)])]), createElementVNode("button", {
          class: "delete-btn",
          onClick: item_6 => helperFn8(user.id)
        }, [...(renderCache[13] || (renderCache[13] = [createElementVNode("svg", {
          viewBox: "0 0 24 24",
          fill: "none",
          stroke: "currentColor",
          "stroke-width": "2"
        }, [createElementVNode("polyline", {
          points: "3 6 5 6 21 6"
        }), createElementVNode("path", {
          d: "M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"
        })], -1)]))], 8, clickProps)], 2))), 128))]))])) : createCommentVNode("", !0), refVal3.value === "ratings" ? (openBlock(), createElementBlock("div", tabContentProps_2, [items_3.value.length > 0 ? (openBlock(), createElementBlock("div", batchActionsProps_2, [createElementVNode("label", checkboxLabelProps_2, [createElementVNode("input", {
          type: "checkbox",
          checked: idsFilter_2.value.length === items_3.value.length && items_3.value.length > 0,
          onChange: onChange_3
        }, null, 40, checkedProps_2), renderCache[14] || (renderCache[14] = createTextVNode(" 全选 ", -1))]), createElementVNode("button", {
          class: "batch-btn danger",
          disabled: idsFilter_2.value.length === 0,
          onClick: onClick_3
        }, " 删除选中 (" + toDisplayString(idsFilter_2.value.length) + ") ", 9, disabledProps_2)])) : createCommentVNode("", !0), isNumValue_4.value ? (openBlock(), createElementBlock("div", loadingInlineProps_2, [...(renderCache[15] || (renderCache[15] = [createElementVNode("div", {
          class: "loading-spinner small"
        }, null, -1), createTextVNode(" 加载中... ", -1)]))])) : items_3.value.length === 0 ? (openBlock(), createElementBlock("div", emptyInlineProps_2, " 暂无评分 ")) : (openBlock(), createElementBlock("div", ratingsListProps, [(openBlock(!0), createElementBlock(Fragment, null, renderList(items_3.value, user_2 => (openBlock(), createElementBlock("div", {
          key: user_2.id,
          class: normalizeClass(["rating-item", {
            selected: idsFilter_2.value.includes(user_2.id)
          }])
        }, [createElementVNode("label", itemCheckboxProps_2, [createElementVNode("input", {
          type: "checkbox",
          checked: idsFilter_2.value.includes(user_2.id),
          onChange: item_7 => helperFn6(user_2.id)
        }, null, 40, checkedchangeProps_2)]), createElementVNode("div", ratingContentProps, [createElementVNode("div", ratingHeaderProps, [createElementVNode("span", ratingUserProps, toDisplayString(user_2.nickname || user_2.username), 1), createElementVNode("span", ratingTimeProps, toDisplayString(helperFn15(user_2.createdAt)), 1)]), createElementVNode("div", ratingScoreProps, [createElementVNode("span", starsProps, toDisplayString(helperFn17(user_2.stars)), 1), createElementVNode("span", scoreValueProps, toDisplayString(formatValue(user_2.score)) + " 分", 1)])]), createElementVNode("button", {
          class: "delete-btn",
          onClick: item_8 => helperFn10(user_2.id)
        }, [...(renderCache[16] || (renderCache[16] = [createElementVNode("svg", {
          viewBox: "0 0 24 24",
          fill: "none",
          stroke: "currentColor",
          "stroke-width": "2"
        }, [createElementVNode("polyline", {
          points: "3 6 5 6 21 6"
        }), createElementVNode("path", {
          d: "M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"
        })], -1)]))], 8, clickProps_2)], 2))), 128))]))])) : createCommentVNode("", !0)], 2)], 64)) : createCommentVNode("", !0)])]), createVNode(PageFooter), createVNode(Transition, {
          name: "modal-fade"
        }, {
          default: withCtx(() => [isNumValue_5.value ? (openBlock(), createElementBlock("div", {
            key: 0,
            class: "modal-overlay",
            onClick: withModifiers(onClick_5, ["self"])
          }, [createVNode(Transition, {
            name: "modal-scale",
            appear: ""
          }, {
            default: withCtx(() => [isNumValue_5.value ? (openBlock(), createElementBlock("div", {
              key: 0,
              class: "modal-content",
              onClick: renderCache[2] || (renderCache[2] = withModifiers(() => {}, ["stop"]))
            }, [createElementVNode("h3", modalTitleProps, toDisplayString(computedState_2.value.title), 1), createElementVNode("p", modalDescProps, toDisplayString(computedState_2.value.desc), 1), computedState_2.value.warning ? (openBlock(), createElementBlock("p", modalWarningProps, toDisplayString(computedState_2.value.warning), 1)) : createCommentVNode("", !0), createElementVNode("div", modalActionsProps, [createElementVNode("button", {
              class: "modal-btn cancel",
              onClick: onClick_5,
              disabled: disabledFilter.value
            }, " 取消 ", 8, disabledProps_3), createElementVNode("button", {
              class: "modal-btn confirm danger",
              onClick: onClick_4,
              disabled: disabledFilter.value
            }, toDisplayString(disabledFilter.value ? "删除中..." : "确认删除"), 9, disabledProps_4)])])) : createCommentVNode("", !0)]),
            _: 1
          })])) : createCommentVNode("", !0)]),
          _: 1
        })]);
      };
    }
  }),
  ea = applyScopeId(Gt, [["__scopeId", "data-v-168f8eb9"]]);

export { ea }
export default ea
</script>
