<script>
/**
 * RatingCollectionDetailPage —— 逆向还原组件
 * 来源 chunk: RatingCollectionDetailPage-Cp3atiBr.js
 * 路由: /admin/rating/collections/:collectionId   name=admin-rating-collection-detail   层级=4   需登录=是
 * 职责: 合集详情
 * 说明: 保留原编译后的 render 函数（真实 Vue3 运行时 API 调用）。
 *       转写为 template 风险极高且无法保证与原始 DOM/动画 100% 一致，
 *       故按还原规范保留 render 并标注；setup 业务逻辑为原产物逐句还原。
 */
/*!
 * 页面模块：合集详情（RatingCollectionDetailPage）
 * 路由：/admin/rating/collections/:collectionId   name=admin-rating-collection-detail   层级=4   需登录=是
 * 功能：登录后的「合集详情」页面，承载该业务模块的视图与交互逻辑。
 * 来源：assets/RatingCollectionDetailPage-Cp3atiBr.js    站点：https://xmyzstudent.com/    日期：2026-07-21
 */
/* 导入：应用入口模块 —— Vue 运行时渲染辅助 / 全局状态(useUserStore) / 路由(useRouter) / Toast(useToast) 等 */
import { defineComponent, useUserStore, computed, useRoute, ref, onMounted, useToast, useRouter, createElementBlock, createVNode, createElementVNode, createCommentVNode, Fragment, toDisplayString, createTextVNode, renderList, withCtx, Transition, unref, withModifiers, withDirectives, vModelText, normalizeClass, openBlock, applyScopeId } from "@/shared/runtime";
/* 导入：通用组件 —— 评分控件组件（星级/评分） */
import { getCollectionsById2 as getCollectionsById2, getCollectionsItemsById as getCollectionsItemsById, getRatingItemsById as getRatingItemsById, createCollectionsItems as createCollectionsItems, sortCollectionsItems as sortCollectionsItems, deleteCollectionsItems as deleteCollectionsItems } from "@/api/rating";
/* 导入：通用组件 —— 评分控件组件（星级/评分） */
import { statusLabel_zb49, getRatingPathName as getRatingPathName } from "@/api/const/rating";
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
  collectionInfoCardProps = {
    class: "collection-info-card"
  },
  collectionCoverProps = {
    key: 0,
    class: "collection-cover"
  },
  srcaltProps = ["src", "alt"],
  collectionDetailsProps = {
    class: "collection-details"
  },
  collectionTitleProps = {
    class: "collection-title"
  },
  collectionDescProps = {
    key: 0,
    class: "collection-desc"
  },
  collectionStatsProps = {
    class: "collection-stats"
  },
  statItemProps = {
    class: "stat-item"
  },
  statItemProps_2 = {
    class: "stat-item"
  },
  itemsSectionProps = {
    class: "items-section"
  },
  loadingInlineProps = {
    key: 0,
    class: "loading-inline"
  },
  emptyContainerProps = {
    key: 1,
    class: "empty-container"
  },
  itemsListProps = {
    key: 2,
    class: "items-list"
  },
  itemCoverProps = {
    class: "item-cover"
  },
  srcaltProps_2 = ["src", "alt"],
  coverPlaceholderProps = {
    key: 1,
    class: "cover-placeholder"
  },
  itemInfoProps = {
    class: "item-info"
  },
  itemNameProps = {
    class: "item-name"
  },
  itemBreadcrumbProps = {
    class: "item-breadcrumb"
  },
  itemMetaProps = {
    class: "item-meta"
  },
  metaItemProps = {
    class: "meta-item score"
  },
  metaItemProps_2 = {
    class: "meta-item"
  },
  metaItemProps_3 = {
    class: "meta-item"
  },
  itemActionsProps = {
    class: "item-actions"
  },
  as = ["onClick"],
  clickProps = ["onClick"],
  searchBoxProps = {
    class: "search-box"
  },
  searchLoadingProps = {
    key: 0,
    class: "search-loading"
  },
  searchResultsProps = {
    class: "search-results"
  },
  emptySearchProps = {
    key: 0,
    class: "empty-search"
  },
  emptySearchProps_2 = {
    key: 1,
    class: "empty-search"
  },
  clickProps_2 = ["onClick"],
  searchItemCoverProps = {
    class: "search-item-cover"
  },
  srcaltProps_3 = ["src", "alt"],
  coverPlaceholderSmProps = {
    key: 1,
    class: "cover-placeholder-sm"
  },
  searchItemInfoProps = {
    class: "search-item-info"
  },
  searchItemNameProps = {
    class: "search-item-name"
  },
  searchItemPathProps = {
    class: "search-item-path"
  },
  checkIconProps = {
    key: 0,
    class: "check-icon"
  },
  modalActionsProps = {
    class: "modal-actions"
  },
  disabledProps = ["disabled"],
  disabledProps_2 = ["disabled"],
  modalDescProps = {
    class: "modal-desc"
  },
  formGroupProps = {
    class: "form-group"
  },
  modalActionsProps_2 = {
    class: "modal-actions"
  },
  disabledProps_3 = ["disabled"],
  disabledProps_4 = ["disabled"],
  modalDescProps_2 = {
    class: "modal-desc"
  },
  modalActionsProps_3 = {
    class: "modal-actions"
  },
  disabledProps_5 = ["disabled"],
  disabledProps_6 = ["disabled"],
  As = defineComponent({
    __name: "RatingCollectionDetailPage",
    setup(item_3) {
      const useRouter1 = useRouter(),
        route = useRoute(),
        useUserStore1 = useUserStore(),
        useToast1 = useToast(),
        computedState = computed(() => Number(route.params.collectionId)),
        isNumValue = ref(!0),
        isNumValue_2 = ref(!0),
        entry = ref(null),
        items_2 = ref([]),
        total_2 = ref(0),
        page_2 = ref(1),
        pageSize = ref(50),
        isNumValue_3 = ref(!1),
        keyword_2 = ref(""),
        filteredItems = ref([]),
        isNumValue_4 = ref(!1),
        id_2 = ref(null),
        disabledFilter = ref(!1),
        isNumValue_6 = ref(!1),
        ratingItemId_2 = ref(null),
        sortOrder_2 = ref(0),
        disabledFilter_2 = ref(!1),
        isNumValue_8 = ref(!1),
        ratingItemId_3 = ref(null),
        disabledFilter_3 = ref(!1);
      async function loadData() {
        try {
          const collectionsById2Response = await getCollectionsById2(computedState.value);
          collectionsById2Response.data.code === 200 ? entry.value = collectionsById2Response.data.data : (useToast1.error("获取合集信息失败"), useRouter1.push("/admin/rating/collections"));
        } catch {
          useToast1.error("获取合集信息失败"), useRouter1.push("/admin/rating/collections");
        }
      }
      async function loadData_2() {
        isNumValue_2.value = !0;
        try {
          const collectionsItemsByIdResponse = await getCollectionsItemsById(computedState.value, {
            page: page_2.value,
            size: pageSize.value
          });
          collectionsItemsByIdResponse.data.code === 200 ? (items_2.value = collectionsItemsByIdResponse.data.data.items, total_2.value = collectionsItemsByIdResponse.data.data.total) : useToast1.error(collectionsItemsByIdResponse.data.message || "获取项目列表失败");
        } catch {
          useToast1.error("获取项目列表失败");
        } finally {
          isNumValue_2.value = !1;
        }
      }
      async function helperFn2() {
        isNumValue.value = !0;
        try {
          await loadData(), await loadData_2();
        } finally {
          isNumValue.value = !1;
        }
      }
      async function onInput_2() {
        if (!keyword_2.value.trim()) {
          filteredItems.value = [];
          return;
        }
        isNumValue_4.value = !0;
        try {
          const ratingItemsByIdResponse = await getRatingItemsById({
            keyword: keyword_2.value,
            size: 20,
            status: 1
          });
          if (ratingItemsByIdResponse.data.code === 200) {
            const set = new Set(items_2.value.map(item => item.ratingItemId));
            filteredItems.value = ratingItemsByIdResponse.data.data.items.filter(item_2 => !set.has(item_2.id));
          }
        } catch {
          useToast1.error("搜索失败");
        } finally {
          isNumValue_4.value = !1;
        }
      }
      function onClick_2() {
        isNumValue_3.value = !0, keyword_2.value = "", filteredItems.value = [], id_2.value = null;
      }
      function onClick_3() {
        isNumValue_3.value = !1, keyword_2.value = "", filteredItems.value = [], id_2.value = null;
      }
      function helperFn6(item_4) {
        id_2.value = item_4.id;
      }
      async function onClick_4() {
        if (!id_2.value) {
          useToast1.error("请选择要添加的项目");
          return;
        }
        disabledFilter.value = !0;
        try {
          const collectionsItemsResponse = await createCollectionsItems(computedState.value, {
            ratingItemId: id_2.value,
            sortOrder: 0
          });
          collectionsItemsResponse.data.code === 200 ? (useToast1.success("添加成功"), onClick_3(), await loadData_2(), await loadData()) : useToast1.error(collectionsItemsResponse.data.message || "添加失败");
        } catch {
          useToast1.error("添加失败");
        } finally {
          disabledFilter.value = !1;
        }
      }
      function helperFn8(sortOrder_3) {
        ratingItemId_2.value = sortOrder_3, sortOrder_2.value = sortOrder_3.sortOrder, isNumValue_6.value = !0;
      }
      function onClick_5() {
        isNumValue_6.value = !1, ratingItemId_2.value = null, sortOrder_2.value = 0;
      }
      async function onClick_6() {
        if (ratingItemId_2.value) {
          disabledFilter_2.value = !0;
          try {
            const sortCollectionsItemsResult = await sortCollectionsItems(computedState.value, ratingItemId_2.value.ratingItemId, {
              sortOrder: sortOrder_2.value
            });
            sortCollectionsItemsResult.data.code === 200 ? (useToast1.success("排序已更新"), onClick_5(), await loadData_2()) : useToast1.error(sortCollectionsItemsResult.data.message || "更新失败");
          } catch {
            useToast1.error("更新失败");
          } finally {
            disabledFilter_2.value = !1;
          }
        }
      }
      function helperFn11(input_4) {
        ratingItemId_3.value = input_4, isNumValue_8.value = !0;
      }
      async function onClick_7() {
        if (ratingItemId_3.value) {
          disabledFilter_3.value = !0;
          try {
            const collectionsItemsResponse_2 = await deleteCollectionsItems(computedState.value, ratingItemId_3.value.ratingItemId);
            collectionsItemsResponse_2.data.code === 200 ? (useToast1.success("已移除"), isNumValue_8.value = !1, ratingItemId_3.value = null, await loadData_2(), await loadData()) : useToast1.error(collectionsItemsResponse_2.data.message || "移除失败");
          } catch {
            useToast1.error("移除失败");
          } finally {
            disabledFilter_3.value = !1;
          }
        }
      }
      function onClick_8() {
        isNumValue_8.value = !1, ratingItemId_3.value = null;
      }
      function onClick_9() {
        useRouter1.push("/admin/rating/collections");
      }
      function formatValue(input_5) {
        return input_5.toFixed(1);
      }
      return onMounted(() => {
        if (!useUserStore1.isLoggedIn || !useUserStore1.canManageRating) {
          useToast1.error("无权访问此页面"), useRouter1.push("/");
          return;
        }
        helperFn2();
      }), /* 渲染函数：构建组件模板 DOM 结构 */(item_5, renderCache) => (openBlock(), createElementBlock("div", pageContainerProps, [createVNode(PageHeader, {
        "back-to": "/admin/rating/collections"
      }), createElementVNode("main", pageContentProps, [createElementVNode("div", contentContainerProps, [createElementVNode("div", breadcrumbWrapperProps, [createVNode(PageBreadcrumb)]), isNumValue.value ? (openBlock(), createElementBlock("div", loadingContainerProps, [...(renderCache[5] || (renderCache[5] = [createElementVNode("div", {
        class: "loading-spinner"
      }, null, -1), createElementVNode("p", null, "加载中...", -1)]))])) : entry.value ? (openBlock(), createElementBlock(Fragment, {
        key: 1
      }, [createElementVNode("div", collectionInfoCardProps, [entry.value.coverUrl ? (openBlock(), createElementBlock("div", collectionCoverProps, [createElementVNode("img", {
        src: entry.value.coverUrl,
        alt: entry.value.name
      }, null, 8, srcaltProps)])) : createCommentVNode("", !0), createElementVNode("div", collectionDetailsProps, [createElementVNode("h1", collectionTitleProps, toDisplayString(entry.value.name), 1), entry.value.description ? (openBlock(), createElementBlock("p", collectionDescProps, toDisplayString(entry.value.description), 1)) : createCommentVNode("", !0), createElementVNode("div", collectionStatsProps, [createElementVNode("span", statItemProps, toDisplayString(entry.value.itemCount) + " 个项目", 1), renderCache[6] || (renderCache[6] = createElementVNode("span", {
        class: "stat-divider"
      }, "·", -1)), createElementVNode("span", statItemProps_2, "排序权重: " + toDisplayString(entry.value.sortOrder), 1)])]), createElementVNode("div", {
        class: "collection-actions"
      }, [createElementVNode("button", {
        class: "action-button secondary",
        onClick: onClick_9
      }, [...(renderCache[7] || (renderCache[7] = [createElementVNode("svg", {
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        "stroke-width": "2"
      }, [createElementVNode("polyline", {
        points: "15 18 9 12 15 6"
      })], -1), createTextVNode(" 返回 ", -1)]))]), createElementVNode("button", {
        class: "action-button primary",
        onClick: onClick_2
      }, [...(renderCache[8] || (renderCache[8] = [createElementVNode("svg", {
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
      })], -1), createTextVNode(" 添加项目 ", -1)]))])])]), createElementVNode("div", itemsSectionProps, [renderCache[16] || (renderCache[16] = createElementVNode("h2", {
        class: "section-title"
      }, "合集项目", -1)), isNumValue_2.value ? (openBlock(), createElementBlock("div", loadingInlineProps, [...(renderCache[9] || (renderCache[9] = [createElementVNode("div", {
        class: "loading-spinner small"
      }, null, -1), createTextVNode(" 加载中... ", -1)]))])) : items_2.value.length === 0 ? (openBlock(), createElementBlock("div", emptyContainerProps, [...(renderCache[10] || (renderCache[10] = [createElementVNode("div", {
        class: "empty-icon"
      }, [createElementVNode("svg", {
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        "stroke-width": "1.5"
      }, [createElementVNode("polygon", {
        points: "12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"
      })])], -1), createElementVNode("h3", null, "暂无项目", -1), createElementVNode("p", null, '点击上方"添加项目"按钮添加评分项目', -1)]))])) : (openBlock(), createElementBlock("div", itemsListProps, [(openBlock(!0), createElementBlock(Fragment, null, renderList(items_2.value, ratingItemImageUrl_2 => (openBlock(), createElementBlock("div", {
        key: ratingItemImageUrl_2.id,
        class: "item-card"
      }, [createElementVNode("div", itemCoverProps, [ratingItemImageUrl_2.ratingItemImageUrl ? (openBlock(), createElementBlock("img", {
        key: 0,
        src: ratingItemImageUrl_2.ratingItemImageUrl,
        alt: ratingItemImageUrl_2.ratingItemName,
        class: "cover-image"
      }, null, 8, srcaltProps_2)) : (openBlock(), createElementBlock("div", coverPlaceholderProps, [...(renderCache[11] || (renderCache[11] = [createElementVNode("svg", {
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        "stroke-width": "1.5"
      }, [createElementVNode("polygon", {
        points: "12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"
      })], -1)]))]))]), createElementVNode("div", itemInfoProps, [createElementVNode("h3", itemNameProps, toDisplayString(ratingItemImageUrl_2.ratingItemName), 1), createElementVNode("div", itemBreadcrumbProps, [createElementVNode("span", null, toDisplayString(unref(statusLabel_zb49)(ratingItemImageUrl_2.breadcrumb).school), 1), (openBlock(!0), createElementBlock(Fragment, null, renderList(unref(statusLabel_zb49)(ratingItemImageUrl_2.breadcrumb).parts, (listItem, renderCache_2) => (openBlock(), createElementBlock(Fragment, {
        key: renderCache_2
      }, [renderCache[12] || (renderCache[12] = createElementVNode("span", {
        class: "sep"
      }, "/", -1)), createElementVNode("span", null, toDisplayString(listItem), 1)], 64))), 128))]), createElementVNode("div", itemMetaProps, [createElementVNode("span", metaItemProps, [renderCache[13] || (renderCache[13] = createElementVNode("svg", {
        viewBox: "0 0 24 24",
        fill: "currentColor",
        width: "12",
        height: "12"
      }, [createElementVNode("polygon", {
        points: "12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"
      })], -1)), createTextVNode(" " + toDisplayString(formatValue(ratingItemImageUrl_2.averageScore)), 1)]), renderCache[14] || (renderCache[14] = createElementVNode("span", {
        class: "meta-divider"
      }, "·", -1)), createElementVNode("span", metaItemProps_2, toDisplayString(ratingItemImageUrl_2.ratingCount) + " 评分", 1), renderCache[15] || (renderCache[15] = createElementVNode("span", {
        class: "meta-divider"
      }, "·", -1)), createElementVNode("span", metaItemProps_3, "排序: " + toDisplayString(ratingItemImageUrl_2.sortOrder), 1)])]), createElementVNode("div", itemActionsProps, [createElementVNode("button", {
        class: "action-btn sort",
        onClick: input_6 => helperFn8(ratingItemImageUrl_2)
      }, " 排序 ", 8, as), createElementVNode("button", {
        class: "action-btn remove",
        onClick: input_7 => helperFn11(ratingItemImageUrl_2)
      }, " 移除 ", 8, clickProps)])]))), 128))]))])], 64)) : createCommentVNode("", !0)])]), createVNode(PageFooter), createVNode(Transition, {
        name: "modal-fade"
      }, {
        default: withCtx(() => [isNumValue_3.value ? (openBlock(), createElementBlock("div", {
          key: 0,
          class: "modal-overlay",
          onClick: withModifiers(onClick_3, ["self"])
        }, [createVNode(Transition, {
          name: "modal-scale",
          appear: ""
        }, {
          default: withCtx(() => [isNumValue_3.value ? (openBlock(), createElementBlock("div", {
            key: 0,
            class: "modal-content modal-large",
            onClick: renderCache[1] || (renderCache[1] = withModifiers(() => {}, ["stop"]))
          }, [renderCache[20] || (renderCache[20] = createElementVNode("h3", {
            class: "modal-title"
          }, "添加评分项目", -1)), createElementVNode("div", searchBoxProps, [withDirectives(createElementVNode("input", {
            "onUpdate:modelValue": renderCache[0] || (renderCache[0] = input_8 => keyword_2.value = input_8),
            type: "text",
            class: "search-input",
            placeholder: "搜索评分项目名称...",
            onInput: onInput_2
          }, null, 544), [[vModelText, keyword_2.value]]), isNumValue_4.value ? (openBlock(), createElementBlock("div", searchLoadingProps, [...(renderCache[17] || (renderCache[17] = [createElementVNode("div", {
            class: "loading-spinner small"
          }, null, -1)]))])) : createCommentVNode("", !0)]), createElementVNode("div", searchResultsProps, [filteredItems.value.length === 0 && keyword_2.value ? (openBlock(), createElementBlock("div", emptySearchProps, toDisplayString(isNumValue_4.value ? "搜索中..." : "没有找到匹配的项目"), 1)) : filteredItems.value.length === 0 ? (openBlock(), createElementBlock("div", emptySearchProps_2, " 输入关键词搜索评分项目 ")) : createCommentVNode("", !0), (openBlock(!0), createElementBlock(Fragment, null, renderList(filteredItems.value, imageUrl_2 => (openBlock(), createElementBlock("div", {
            key: imageUrl_2.id,
            class: normalizeClass(["search-item", {
              selected: id_2.value === imageUrl_2.id
            }]),
            onClick: input_9 => helperFn6(imageUrl_2)
          }, [createElementVNode("div", searchItemCoverProps, [imageUrl_2.imageUrl ? (openBlock(), createElementBlock("img", {
            key: 0,
            src: imageUrl_2.imageUrl,
            alt: imageUrl_2.name
          }, null, 8, srcaltProps_3)) : (openBlock(), createElementBlock("div", coverPlaceholderSmProps, [...(renderCache[18] || (renderCache[18] = [createElementVNode("svg", {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            "stroke-width": "1.5"
          }, [createElementVNode("polygon", {
            points: "12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"
          })], -1)]))]))]), createElementVNode("div", searchItemInfoProps, [createElementVNode("div", searchItemNameProps, toDisplayString(imageUrl_2.name), 1), createElementVNode("div", searchItemPathProps, toDisplayString(unref(getRatingPathName)(imageUrl_2.breadcrumb)), 1)]), id_2.value === imageUrl_2.id ? (openBlock(), createElementBlock("div", checkIconProps, [...(renderCache[19] || (renderCache[19] = [createElementVNode("svg", {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            "stroke-width": "2"
          }, [createElementVNode("polyline", {
            points: "20 6 9 17 4 12"
          })], -1)]))])) : createCommentVNode("", !0)], 10, clickProps_2))), 128))]), createElementVNode("div", modalActionsProps, [createElementVNode("button", {
            class: "modal-btn cancel",
            onClick: onClick_3,
            disabled: disabledFilter.value
          }, " 取消 ", 8, disabledProps), createElementVNode("button", {
            class: "modal-btn confirm primary",
            onClick: onClick_4,
            disabled: disabledFilter.value || !id_2.value
          }, toDisplayString(disabledFilter.value ? "添加中..." : "确认添加"), 9, disabledProps_2)])])) : createCommentVNode("", !0)]),
          _: 1
        })])) : createCommentVNode("", !0)]),
        _: 1
      }), createVNode(Transition, {
        name: "modal-fade"
      }, {
        default: withCtx(() => [isNumValue_6.value ? (openBlock(), createElementBlock("div", {
          key: 0,
          class: "modal-overlay",
          onClick: withModifiers(onClick_5, ["self"])
        }, [createVNode(Transition, {
          name: "modal-scale",
          appear: ""
        }, {
          default: withCtx(() => [isNumValue_6.value ? (openBlock(), createElementBlock("div", {
            key: 0,
            class: "modal-content",
            onClick: renderCache[3] || (renderCache[3] = withModifiers(() => {}, ["stop"]))
          }, [renderCache[23] || (renderCache[23] = createElementVNode("h3", {
            class: "modal-title"
          }, "编辑排序", -1)), createElementVNode("p", modalDescProps, "项目: " + toDisplayString(ratingItemId_2.value?.ratingItemName), 1), createElementVNode("div", formGroupProps, [renderCache[21] || (renderCache[21] = createElementVNode("label", {
            class: "form-label"
          }, "排序权重", -1)), withDirectives(createElementVNode("input", {
            "onUpdate:modelValue": renderCache[2] || (renderCache[2] = input_10 => sortOrder_2.value = input_10),
            type: "number",
            class: "form-input",
            placeholder: "数字越小排序越靠前",
            min: "0"
          }, null, 512), [[vModelText, sortOrder_2.value, void 0, {
            number: !0
          }]]), renderCache[22] || (renderCache[22] = createElementVNode("p", {
            class: "form-hint"
          }, "数字越小排序越靠前", -1))]), createElementVNode("div", modalActionsProps_2, [createElementVNode("button", {
            class: "modal-btn cancel",
            onClick: onClick_5,
            disabled: disabledFilter_2.value
          }, " 取消 ", 8, disabledProps_3), createElementVNode("button", {
            class: "modal-btn confirm primary",
            onClick: onClick_6,
            disabled: disabledFilter_2.value
          }, toDisplayString(disabledFilter_2.value ? "保存中..." : "保存"), 9, disabledProps_4)])])) : createCommentVNode("", !0)]),
          _: 1
        })])) : createCommentVNode("", !0)]),
        _: 1
      }), createVNode(Transition, {
        name: "modal-fade"
      }, {
        default: withCtx(() => [isNumValue_8.value ? (openBlock(), createElementBlock("div", {
          key: 0,
          class: "modal-overlay",
          onClick: withModifiers(onClick_8, ["self"])
        }, [createVNode(Transition, {
          name: "modal-scale",
          appear: ""
        }, {
          default: withCtx(() => [isNumValue_8.value ? (openBlock(), createElementBlock("div", {
            key: 0,
            class: "modal-content",
            onClick: renderCache[4] || (renderCache[4] = withModifiers(() => {}, ["stop"]))
          }, [renderCache[24] || (renderCache[24] = createElementVNode("h3", {
            class: "modal-title"
          }, "确认移除", -1)), createElementVNode("p", modalDescProps_2, ' 确定要从合集中移除"' + toDisplayString(ratingItemId_3.value?.ratingItemName) + '"吗？ ', 1), renderCache[25] || (renderCache[25] = createElementVNode("p", {
            class: "modal-warning"
          }, "注意：这不会删除评分项目本身。", -1)), createElementVNode("div", modalActionsProps_3, [createElementVNode("button", {
            class: "modal-btn cancel",
            onClick: onClick_8,
            disabled: disabledFilter_3.value
          }, " 取消 ", 8, disabledProps_5), createElementVNode("button", {
            class: "modal-btn confirm danger",
            onClick: onClick_7,
            disabled: disabledFilter_3.value
          }, toDisplayString(disabledFilter_3.value ? "移除中..." : "确认移除"), 9, disabledProps_6)])])) : createCommentVNode("", !0)]),
          _: 1
        })])) : createCommentVNode("", !0)]),
        _: 1
      })]));
    }
  }),
  zs = applyScopeId(As, [["__scopeId", "data-v-eeecda30"]]);

export { zs }
export default zs
</script>
