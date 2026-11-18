<script>
/**
 * RatingItemsListPage —— 逆向还原组件
 * 来源 chunk: RatingItemsListPage-C7Nh9hRX.js
 * 路由: /admin/rating/minor-sections/:minorSectionId   name=admin-rating-items-legacy   层级=5   需登录=是
 * 职责: 评分项目管理
 * 说明: 保留原编译后的 render 函数（真实 Vue3 运行时 API 调用）。
 *       转写为 template 风险极高且无法保证与原始 DOM/动画 100% 一致，
 *       故按还原规范保留 render 并标注；setup 业务逻辑为原产物逐句还原。
 */
/*!
 * 页面模块：评分项目管理（RatingItemsListPage）
 * 路由：/admin/rating/minor-sections/:minorSectionId   name=admin-rating-items-legacy   层级=5   需登录=是
 * 功能：登录后的「评分项目管理」页面，承载该业务模块的视图与交互逻辑。
 * 来源：assets/RatingItemsListPage-C7Nh9hRX.js    站点：https://xmyzstudent.com/    日期：2026-07-21
 */
/* 导入：应用入口模块 —— Vue 运行时渲染辅助 / 全局状态(useUserStore) / 路由(useRouter) / Toast(useToast) 等 */
import { defineComponent, useUserStore, computed, useRoute, ref, watch, onMounted, useToast, useRouter, createElementBlock, createVNode, createElementVNode, createCommentVNode, toDisplayString, Fragment, renderList, createTextVNode, withDirectives, vModelText, withKeys, normalizeClass, withCtx, Transition, unref, withModifiers, openBlock, nextTick, applyScopeId } from "@/shared/runtime";
/* 导入：通用组件 —— 评分控件组件（星级/评分） */
import { getRatingItemsById as getRatingItemsById_2, getCategoriesById as getCategoriesById, createRatingItems as createRatingItems, getRatingItemsById, updateRatingItems as updateRatingItems, deleteRatingItemsImage as deleteRatingItemsImage, updateRatingItemsStatus as updateRatingItemsStatus, deleteRatingItems as deleteRatingItems } from "@/api/rating";
/* 导入：通用组件 —— 评分控件组件（星级/评分） */
import { statusLabel_zb47 as statusLabel_zb47 } from "@/api/const/rating";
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
  pageHeaderSectionProps = {
    class: "page-header-section"
  },
  headerMainProps = {
    class: "header-main"
  },
  headerTextProps = {
    class: "header-text"
  },
  headerBreadcrumbProps = {
    key: 0,
    class: "header-breadcrumb"
  },
  breadcrumbItemProps = {
    class: "breadcrumb-item"
  },
  pageTitleProps = {
    class: "page-title"
  },
  loadingContainerProps = {
    key: 0,
    class: "loading-container"
  },
  searchBarProps = {
    class: "search-bar"
  },
  statusTabsProps = {
    class: "status-tabs"
  },
  emptyContainerProps = {
    key: 0,
    class: "empty-container"
  },
  itemsListProps = {
    key: 1,
    class: "items-list"
  },
  clickProps = ["onClick"],
  itemCoverProps = {
    class: "item-cover"
  },
  srcaltProps = ["src", "alt"],
  coverPlaceholderProps = {
    key: 1,
    class: "cover-placeholder"
  },
  itemInfoProps = {
    class: "item-info"
  },
  itemHeaderProps = {
    class: "item-header"
  },
  itemNameProps = {
    class: "item-name"
  },
  itemDescProps = {
    key: 0,
    class: "item-desc"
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
  metaItemProps_4 = {
    class: "meta-item"
  },
  itemActionsProps = {
    class: "item-actions"
  },
  clickProps_2 = ["onClick"],
  clickProps_3 = ["onClick"],
  clickProps_4 = ["onClick"],
  paginationProps = {
    key: 2,
    class: "pagination"
  },
  disabledProps = ["disabled"],
  pageInfoProps = {
    class: "page-info"
  },
  disabledProps_2 = ["disabled"],
  modalTitleProps = {
    class: "modal-title"
  },
  formGroupProps = {
    class: "form-group"
  },
  formGroupProps_2 = {
    class: "form-group"
  },
  formGroupProps_3 = {
    class: "form-group"
  },
  imageUploadAreaProps = {
    class: "image-upload-area"
  },
  imagePreviewProps = {
    key: 0,
    class: "image-preview"
  },
  srcProps = ["src"],
  uploadPlaceholderProps = {
    key: 1,
    class: "upload-placeholder"
  },
  modalActionsProps = {
    class: "modal-actions"
  },
  disabledProps_3 = ["disabled"],
  disabledProps_4 = ["disabled"],
  modalDescProps = {
    class: "modal-desc"
  },
  modalActionsProps_2 = {
    class: "modal-actions"
  },
  disabledProps_5 = ["disabled"],
  disabledProps_6 = ["disabled"],
  Na = defineComponent({
    __name: "RatingItemsListPage",
    setup(event) {
      const useRouter1 = useRouter(),
        route = useRoute(),
        useUserStore1 = useUserStore(),
        useToast1 = useToast(),
        computedState = computed(() => route.params.categoryId ? Number(route.params.categoryId) : route.params.minorSectionId ? Number(route.params.minorSectionId) : 0),
        isNumValue = ref(!0),
        parentId_2 = ref(null),
        items_2 = ref([]),
        total_2 = ref(0),
        page_2 = ref(1),
        pageSize = ref(20),
        refVal7 = ref("all"),
        refVal8 = ref(""),
        list = ["all", 1, 0],
        refVal9 = ref(""),
        isNumValue_2 = ref(!1);
      watch(refVal7, (watchSource, extra) => {
        if (extra === void 0) return;
        const matchedIndex = list.indexOf(extra),
          matchedIndex_2 = list.indexOf(watchSource);
        refVal9.value = matchedIndex_2 > matchedIndex ? "left" : "right", isNumValue_2.value = !0, loadData_2(), nextTick(() => {
          setTimeout(() => {
            isNumValue_2.value = !1, refVal9.value = "";
          }, 300);
        });
      });
      const isNumValue_3 = ref(!1),
        refVal12 = ref("create"),
        imageUrl_2 = ref(null),
        categoryIdOptions = ref({
          categoryId: 0,
          name: "",
          description: ""
        }),
        disabledFilter = ref(!1),
        refVal16 = ref(null),
        imageUrl_3 = ref(null),
        isNumValue_5 = ref(!1),
        refVal19 = ref(null),
        disabledFilter_2 = ref(!1);
      async function loadData() {
        try {
          const categoriesByIdResponse = await getCategoriesById(computedState.value);
          categoriesByIdResponse.data.code === 200 ? parentId_2.value = categoriesByIdResponse.data.data : (useToast1.error("获取分类信息失败"), useRouter1.push("/admin/rating"));
        } catch {
          useToast1.error("获取分类信息失败"), useRouter1.push("/admin/rating");
        }
      }
      async function loadData_2() {
        try {
          const obj = {
            page: page_2.value,
            size: pageSize.value,
            categoryId: computedState.value
          };
          refVal7.value !== "all" && (obj.status = refVal7.value), refVal8.value.trim() && (obj.keyword = refVal8.value.trim());
          const ratingItemsById2Response = await getRatingItemsById_2(obj);
          ratingItemsById2Response.data.code === 200 ? (items_2.value = ratingItemsById2Response.data.data.items, total_2.value = ratingItemsById2Response.data.data.total) : useToast1.error(ratingItemsById2Response.data.message || "获取评分项目列表失败");
        } catch {
          useToast1.error("获取评分项目列表失败");
        }
      }
      function onClick_2() {
        page_2.value = 1, loadData_2();
      }
      async function helperFn3() {
        isNumValue.value = !0;
        try {
          await Promise.all([loadData(), loadData_2()]);
        } finally {
          isNumValue.value = !1;
        }
      }
      function onClick_3() {
        refVal12.value = "create", imageUrl_2.value = null, categoryIdOptions.value = {
          categoryId: computedState.value,
          name: "",
          description: ""
        }, refVal16.value = null, imageUrl_3.value = null, isNumValue_3.value = !0;
      }
      function helperFn5(categoryId_2, extra_2) {
        extra_2.stopPropagation(), refVal12.value = "edit", imageUrl_2.value = categoryId_2, categoryIdOptions.value = {
          categoryId: categoryId_2.categoryId,
          name: categoryId_2.name,
          description: categoryId_2.description || ""
        }, refVal16.value = null, imageUrl_3.value = categoryId_2.imageUrl, isNumValue_3.value = !0;
      }
      function onClick_4() {
        isNumValue_3.value = !1, imageUrl_2.value = null, categoryIdOptions.value = {
          categoryId: computedState.value,
          name: "",
          description: ""
        }, refVal16.value = null, imageUrl_3.value = null;
      }
      function onChange_2(target_2) {
        const target = target_2.target;
        if (target.files && target.files[0]) {
          const filesEntry = target.files[0];
          if (!["image/jpeg", "image/png", "image/gif", "image/webp", "image/bmp"].includes(filesEntry.type)) {
            useToast1.error("只支持 JPEG/PNG/GIF/WebP/BMP 格式");
            return;
          }
          if (filesEntry.size > 10 * 1024 * 1024) {
            useToast1.error("图片大小不能超过 10MB");
            return;
          }
          refVal16.value = filesEntry;
          const filereader = new FileReader();
          filereader.onload = target_3 => {
            imageUrl_3.value = target_3.target?.result;
          }, filereader.readAsDataURL(filesEntry);
        }
      }
      function onClick_5() {
        refVal16.value = null, imageUrl_3.value = null;
      }
      async function onClick_6() {
        if (!categoryIdOptions.value.name.trim()) {
          useToast1.error("请填写名称");
          return;
        }
        disabledFilter.value = !0;
        try {
          if (refVal12.value === "create") {
            const ratingItemsResponse = await createRatingItems(categoryIdOptions.value);
            ratingItemsResponse.data.code === 200 ? (refVal16.value && (await getRatingItemsById(ratingItemsResponse.data.data.id, refVal16.value)), useToast1.success("创建成功"), onClick_4(), await loadData_2()) : useToast1.error(ratingItemsResponse.data.message || "创建失败");
          } else if (imageUrl_2.value) {
            const obj = {
                name: categoryIdOptions.value.name,
                description: categoryIdOptions.value.description
              },
              ratingItemsResponse_2 = await updateRatingItems(imageUrl_2.value.id, obj);
            ratingItemsResponse_2.data.code === 200 ? (refVal16.value ? await getRatingItemsById(imageUrl_2.value.id, refVal16.value) : !imageUrl_3.value && imageUrl_2.value.imageUrl && (await deleteRatingItemsImage(imageUrl_2.value.id)), useToast1.success("更新成功"), onClick_4(), await loadData_2()) : useToast1.error(ratingItemsResponse_2.data.message || "更新失败");
          }
        } catch {
          useToast1.error(refVal12.value === "create" ? "创建失败" : "更新失败");
        } finally {
          disabledFilter.value = !1;
        }
      }
      async function loadData_3(status_2, extra_3) {
        extra_3.stopPropagation();
        const numValue = status_2.status === 1 ? 0 : 1;
        try {
          const ratingItemsStatusResponse = await updateRatingItemsStatus(status_2.id, {
            status: numValue
          });
          ratingItemsStatusResponse.data.code === 200 ? (useToast1.success(numValue === 1 ? "已启用" : "已禁用"), await loadData_2()) : useToast1.error(ratingItemsStatusResponse.data.message || "操作失败");
        } catch {
          useToast1.error("操作失败");
        }
      }
      function helperFn11(event_2, extra_4) {
        extra_4.stopPropagation(), refVal19.value = event_2, isNumValue_5.value = !0;
      }
      async function onClick_7() {
        if (refVal19.value) {
          disabledFilter_2.value = !0;
          try {
            const ratingItemsResponse_3 = await deleteRatingItems(refVal19.value.id);
            ratingItemsResponse_3.data.code === 200 ? (useToast1.success("已删除"), isNumValue_5.value = !1, refVal19.value = null, await loadData_2()) : useToast1.error(ratingItemsResponse_3.data.message || "删除失败");
          } catch {
            useToast1.error("删除失败");
          } finally {
            disabledFilter_2.value = !1;
          }
        }
      }
      function onClick_8() {
        isNumValue_5.value = !1, refVal19.value = null;
      }
      function navigateTo(item) {
        useRouter1.push(`/admin/rating/items/${item.id}`);
      }
      function onClick_9() {
        parentId_2.value && parentId_2.value.parentId ? useRouter1.push(`/admin/rating/categories/${parentId_2.value.parentId}`) : useRouter1.push("/admin/rating");
      }
      function helperFn16(input_9) {
        return new Date(input_9).toLocaleDateString("zh-CN", {
          year: "numeric",
          month: "2-digit",
          day: "2-digit"
        });
      }
      function formatValue(input_10) {
        return input_10.toFixed(1);
      }
      return onMounted(() => {
        if (!useUserStore1.isLoggedIn || !useUserStore1.canManageRating) {
          useToast1.error("无权访问此页面"), useRouter1.push("/");
          return;
        }
        helperFn3();
      }), /* 渲染函数：构建组件模板 DOM 结构 */(item_2, renderCache) => (openBlock(), createElementBlock("div", pageContainerProps, [createVNode(PageHeader, {
        "back-to": parentId_2.value && parentId_2.value.parentId ? `/admin/rating/categories/${parentId_2.value.parentId}` : "/admin/rating"
      }, null, 8, ["back-to"]), createElementVNode("main", pageContentProps, [createElementVNode("div", contentContainerProps, [createElementVNode("div", breadcrumbWrapperProps, [createVNode(PageBreadcrumb)]), createElementVNode("div", pageHeaderSectionProps, [createElementVNode("div", headerMainProps, [createElementVNode("div", headerTextProps, [parentId_2.value ? (openBlock(), createElementBlock("div", headerBreadcrumbProps, [createElementVNode("span", breadcrumbItemProps, toDisplayString(parentId_2.value.schoolName), 1), (openBlock(!0), createElementBlock(Fragment, null, renderList(parentId_2.value.breadcrumb, (listItem, renderCache_2) => (openBlock(), createElementBlock(Fragment, {
        key: renderCache_2
      }, [renderCache[10] || (renderCache[10] = createElementVNode("span", {
        class: "breadcrumb-sep"
      }, "/", -1)), createElementVNode("span", {
        class: normalizeClass(renderCache_2 === parentId_2.value.breadcrumb.length - 1 ? "breadcrumb-current" : "breadcrumb-item")
      }, toDisplayString(listItem.name), 3)], 64))), 128))])) : createCommentVNode("", !0), createElementVNode("h1", pageTitleProps, toDisplayString(parentId_2.value?.name || "加载中..."), 1), renderCache[11] || (renderCache[11] = createElementVNode("p", {
        class: "page-subtitle"
      }, "管理评分项目", -1))]), createElementVNode("div", {
        class: "header-actions"
      }, [createElementVNode("button", {
        class: "action-button secondary",
        onClick: onClick_9
      }, [...(renderCache[12] || (renderCache[12] = [createElementVNode("svg", {
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        "stroke-width": "2"
      }, [createElementVNode("polyline", {
        points: "15 18 9 12 15 6"
      })], -1), createTextVNode(" 返回 ", -1)]))]), createElementVNode("button", {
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
      })], -1), createTextVNode(" 添加评分项目 ", -1)]))])])])]), isNumValue.value ? (openBlock(), createElementBlock("div", loadingContainerProps, [...(renderCache[14] || (renderCache[14] = [createElementVNode("div", {
        class: "loading-spinner"
      }, null, -1), createElementVNode("p", null, "加载中...", -1)]))])) : (openBlock(), createElementBlock(Fragment, {
        key: 1
      }, [createElementVNode("div", searchBarProps, [withDirectives(createElementVNode("input", {
        "onUpdate:modelValue": renderCache[0] || (renderCache[0] = input_11 => refVal8.value = input_11),
        type: "text",
        class: "search-input",
        placeholder: "搜索评分项目...",
        onKeyup: withKeys(onClick_2, ["enter"])
      }, null, 544), [[vModelText, refVal8.value]]), createElementVNode("button", {
        class: "search-btn",
        onClick: onClick_2
      }, [...(renderCache[15] || (renderCache[15] = [createElementVNode("svg", {
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        "stroke-width": "2"
      }, [createElementVNode("circle", {
        cx: "11",
        cy: "11",
        r: "8"
      }), createElementVNode("line", {
        x1: "21",
        y1: "21",
        x2: "16.65",
        y2: "16.65"
      })], -1)]))])]), createElementVNode("div", statusTabsProps, [createElementVNode("button", {
        class: normalizeClass(["status-tab", {
          active: refVal7.value === "all"
        }]),
        onClick: renderCache[1] || (renderCache[1] = input_12 => refVal7.value = "all")
      }, " 全部 ", 2), createElementVNode("button", {
        class: normalizeClass(["status-tab", {
          active: refVal7.value === 1
        }]),
        onClick: renderCache[2] || (renderCache[2] = input_13 => refVal7.value = 1)
      }, " 启用 ", 2), createElementVNode("button", {
        class: normalizeClass(["status-tab", {
          active: refVal7.value === 0
        }]),
        onClick: renderCache[3] || (renderCache[3] = input_14 => refVal7.value = 0)
      }, " 禁用 ", 2)]), createElementVNode("div", {
        class: normalizeClass(["content-slide-wrapper", {
          "slide-left": isNumValue_2.value && refVal9.value === "left",
          "slide-right": isNumValue_2.value && refVal9.value === "right"
        }])
      }, [items_2.value.length === 0 ? (openBlock(), createElementBlock("div", emptyContainerProps, [renderCache[16] || (renderCache[16] = createElementVNode("div", {
        class: "empty-icon"
      }, [createElementVNode("svg", {
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        "stroke-width": "1.5"
      }, [createElementVNode("polygon", {
        points: "12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"
      })])], -1)), createElementVNode("h2", null, toDisplayString(refVal7.value === "all" ? "暂无评分项目" : "暂无相关评分项目"), 1), createElementVNode("p", null, toDisplayString(refVal7.value === "all" ? "还没有添加任何评分项目" : "没有找到该状态的评分项目"), 1), refVal7.value === "all" ? (openBlock(), createElementBlock("button", {
        key: 0,
        class: "empty-action-btn",
        onClick: onClick_3
      }, " 添加第一个评分项目 ")) : createCommentVNode("", !0)])) : (openBlock(), createElementBlock("div", itemsListProps, [(openBlock(!0), createElementBlock(Fragment, null, renderList(items_2.value, imageUrl_4 => (openBlock(), createElementBlock("div", {
        key: imageUrl_4.id,
        class: "item-card",
        onClick: input_15 => navigateTo(imageUrl_4)
      }, [createElementVNode("div", itemCoverProps, [imageUrl_4.imageUrl ? (openBlock(), createElementBlock("img", {
        key: 0,
        src: imageUrl_4.imageUrl,
        alt: imageUrl_4.name,
        class: "cover-image"
      }, null, 8, srcaltProps)) : (openBlock(), createElementBlock("div", coverPlaceholderProps, [...(renderCache[17] || (renderCache[17] = [createElementVNode("svg", {
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        "stroke-width": "1.5"
      }, [createElementVNode("polygon", {
        points: "12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"
      })], -1)]))]))]), createElementVNode("div", itemInfoProps, [createElementVNode("div", itemHeaderProps, [createElementVNode("h3", itemNameProps, toDisplayString(imageUrl_4.name), 1), createElementVNode("span", {
        class: normalizeClass(["status-badge", unref(statusLabel_zb47)(imageUrl_4.status).class])
      }, toDisplayString(unref(statusLabel_zb47)(imageUrl_4.status).label), 3)]), imageUrl_4.description ? (openBlock(), createElementBlock("p", itemDescProps, toDisplayString(imageUrl_4.description), 1)) : createCommentVNode("", !0), createElementVNode("div", itemMetaProps, [createElementVNode("span", metaItemProps, [renderCache[18] || (renderCache[18] = createElementVNode("svg", {
        viewBox: "0 0 24 24",
        fill: "currentColor",
        width: "12",
        height: "12"
      }, [createElementVNode("polygon", {
        points: "12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"
      })], -1)), createTextVNode(" " + toDisplayString(formatValue(imageUrl_4.averageScore)), 1)]), renderCache[19] || (renderCache[19] = createElementVNode("span", {
        class: "meta-divider"
      }, "·", -1)), createElementVNode("span", metaItemProps_2, toDisplayString(imageUrl_4.ratingCount) + " 评分", 1), renderCache[20] || (renderCache[20] = createElementVNode("span", {
        class: "meta-divider"
      }, "·", -1)), createElementVNode("span", metaItemProps_3, toDisplayString(imageUrl_4.commentCount) + " 评论", 1), renderCache[21] || (renderCache[21] = createElementVNode("span", {
        class: "meta-divider"
      }, "·", -1)), createElementVNode("span", metaItemProps_4, toDisplayString(helperFn16(imageUrl_4.createdAt)), 1)])]), createElementVNode("div", itemActionsProps, [createElementVNode("button", {
        class: normalizeClass(["action-btn toggle", {
          "is-enabled": imageUrl_4.status === 1
        }]),
        onClick: input_16 => loadData_3(imageUrl_4, input_16)
      }, toDisplayString(imageUrl_4.status === 1 ? "禁用" : "启用"), 11, clickProps_2), createElementVNode("button", {
        class: "action-btn edit",
        onClick: input_17 => helperFn5(imageUrl_4, input_17)
      }, " 编辑 ", 8, clickProps_3), createElementVNode("button", {
        class: "action-btn delete",
        onClick: input_18 => helperFn11(imageUrl_4, input_18)
      }, " 删除 ", 8, clickProps_4), renderCache[22] || (renderCache[22] = createElementVNode("div", {
        class: "arrow-icon"
      }, [createElementVNode("svg", {
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        "stroke-width": "2"
      }, [createElementVNode("polyline", {
        points: "9 18 15 12 9 6"
      })])], -1))])], 8, clickProps))), 128))])), total_2.value > pageSize.value ? (openBlock(), createElementBlock("div", paginationProps, [createElementVNode("button", {
        class: "page-btn",
        disabled: page_2.value === 1,
        onClick: renderCache[4] || (renderCache[4] = input_19 => {
          page_2.value--, loadData_2();
        })
      }, " 上一页 ", 8, disabledProps), createElementVNode("span", pageInfoProps, toDisplayString(page_2.value) + " / " + toDisplayString(Math.ceil(total_2.value / pageSize.value)), 1), createElementVNode("button", {
        class: "page-btn",
        disabled: page_2.value >= Math.ceil(total_2.value / pageSize.value),
        onClick: renderCache[5] || (renderCache[5] = input_20 => {
          page_2.value++, loadData_2();
        })
      }, " 下一页 ", 8, disabledProps_2)])) : createCommentVNode("", !0)], 2)], 64))])]), createVNode(PageFooter), createVNode(Transition, {
        name: "modal-fade"
      }, {
        default: withCtx(() => [isNumValue_3.value ? (openBlock(), createElementBlock("div", {
          key: 0,
          class: "modal-overlay",
          onClick: withModifiers(onClick_4, ["self"])
        }, [createVNode(Transition, {
          name: "modal-scale",
          appear: ""
        }, {
          default: withCtx(() => [isNumValue_3.value ? (openBlock(), createElementBlock("div", {
            key: 0,
            class: "modal-content modal-large",
            onClick: renderCache[8] || (renderCache[8] = withModifiers(() => {}, ["stop"]))
          }, [createElementVNode("h3", modalTitleProps, toDisplayString(refVal12.value === "create" ? "添加评分项目" : "编辑评分项目"), 1), createElementVNode("div", formGroupProps, [renderCache[23] || (renderCache[23] = createElementVNode("label", {
            class: "form-label"
          }, "名称 *", -1)), withDirectives(createElementVNode("input", {
            "onUpdate:modelValue": renderCache[6] || (renderCache[6] = input_21 => categoryIdOptions.value.name = input_21),
            type: "text",
            class: "form-input",
            placeholder: "例如：黄焖鸡米饭",
            maxlength: "50"
          }, null, 512), [[vModelText, categoryIdOptions.value.name]])]), createElementVNode("div", formGroupProps_2, [renderCache[24] || (renderCache[24] = createElementVNode("label", {
            class: "form-label"
          }, "描述", -1)), withDirectives(createElementVNode("textarea", {
            "onUpdate:modelValue": renderCache[7] || (renderCache[7] = input_22 => categoryIdOptions.value.description = input_22),
            class: "form-textarea",
            placeholder: "简单描述一下...",
            rows: "3",
            maxlength: "500"
          }, null, 512), [[vModelText, categoryIdOptions.value.description]])]), createElementVNode("div", formGroupProps_3, [renderCache[29] || (renderCache[29] = createElementVNode("label", {
            class: "form-label"
          }, "封面图片", -1)), createElementVNode("div", imageUploadAreaProps, [imageUrl_3.value ? (openBlock(), createElementBlock("div", imagePreviewProps, [createElementVNode("img", {
            src: imageUrl_3.value,
            alt: "预览"
          }, null, 8, srcProps), createElementVNode("button", {
            class: "remove-image-btn",
            onClick: onClick_5,
            type: "button"
          }, [...(renderCache[25] || (renderCache[25] = [createElementVNode("svg", {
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
          })], -1)]))])])) : (openBlock(), createElementBlock("label", uploadPlaceholderProps, [createElementVNode("input", {
            type: "file",
            accept: "image/jpeg,image/png,image/gif,image/webp,image/bmp",
            onChange: onChange_2,
            class: "hidden-input"
          }, null, 32), renderCache[26] || (renderCache[26] = createElementVNode("svg", {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            "stroke-width": "1.5"
          }, [createElementVNode("rect", {
            x: "3",
            y: "3",
            width: "18",
            height: "18",
            rx: "2",
            ry: "2"
          }), createElementVNode("circle", {
            cx: "8.5",
            cy: "8.5",
            r: "1.5"
          }), createElementVNode("polyline", {
            points: "21 15 16 10 5 21"
          })], -1)), renderCache[27] || (renderCache[27] = createElementVNode("span", null, "点击上传图片", -1)), renderCache[28] || (renderCache[28] = createElementVNode("span", {
            class: "upload-hint"
          }, "支持 JPEG/PNG/GIF/WebP/BMP，最大 10MB", -1))]))])]), createElementVNode("div", modalActionsProps, [createElementVNode("button", {
            class: "modal-btn cancel",
            onClick: onClick_4,
            disabled: disabledFilter.value
          }, " 取消 ", 8, disabledProps_3), createElementVNode("button", {
            class: "modal-btn confirm primary",
            onClick: onClick_6,
            disabled: disabledFilter.value
          }, toDisplayString(disabledFilter.value ? "保存中..." : "保存"), 9, disabledProps_4)])])) : createCommentVNode("", !0)]),
          _: 1
        })])) : createCommentVNode("", !0)]),
        _: 1
      }), createVNode(Transition, {
        name: "modal-fade"
      }, {
        default: withCtx(() => [isNumValue_5.value ? (openBlock(), createElementBlock("div", {
          key: 0,
          class: "modal-overlay",
          onClick: withModifiers(onClick_8, ["self"])
        }, [createVNode(Transition, {
          name: "modal-scale",
          appear: ""
        }, {
          default: withCtx(() => [isNumValue_5.value ? (openBlock(), createElementBlock("div", {
            key: 0,
            class: "modal-content",
            onClick: renderCache[9] || (renderCache[9] = withModifiers(() => {}, ["stop"]))
          }, [renderCache[30] || (renderCache[30] = createElementVNode("h3", {
            class: "modal-title"
          }, "确认删除", -1)), createElementVNode("p", modalDescProps, ' 确定要删除评分项目"' + toDisplayString(refVal19.value?.name) + '"吗？此操作不可撤销。 ', 1), renderCache[31] || (renderCache[31] = createElementVNode("p", {
            class: "modal-warning"
          }, "注意：删除后会同时删除关联的所有评分和评论。", -1)), createElementVNode("div", modalActionsProps_2, [createElementVNode("button", {
            class: "modal-btn cancel",
            onClick: onClick_8,
            disabled: disabledFilter_2.value
          }, " 取消 ", 8, disabledProps_5), createElementVNode("button", {
            class: "modal-btn confirm danger",
            onClick: onClick_7,
            disabled: disabledFilter_2.value
          }, toDisplayString(disabledFilter_2.value ? "删除中..." : "确认删除"), 9, disabledProps_6)])])) : createCommentVNode("", !0)]),
          _: 1
        })])) : createCommentVNode("", !0)]),
        _: 1
      })]));
    }
  }),
  Aa = applyScopeId(Na, [["__scopeId", "data-v-849c66d3"]]);

export { Aa }
export default Aa
</script>
