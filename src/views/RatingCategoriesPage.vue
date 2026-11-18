<script>
/**
 * RatingCategoriesPage —— 逆向还原组件
 * 来源 chunk: RatingCategoriesPage-DiurIUh_.js
 * 路由: /admin/rating/categories   name=admin-rating-categories   层级=3   需登录=是
 * 职责: 分类管理
 * 说明: 保留原编译后的 render 函数（真实 Vue3 运行时 API 调用）。
 *       转写为 template 风险极高且无法保证与原始 DOM/动画 100% 一致，
 *       故按还原规范保留 render 并标注；setup 业务逻辑为原产物逐句还原。
 */
/*!
 * 页面模块：分类管理（RatingCategoriesPage）
 * 路由：/admin/rating/categories   name=admin-rating-categories   层级=3   需登录=是
 * 功能：登录后的「分类管理」页面，承载该业务模块的视图与交互逻辑。
 * 来源：assets/RatingCategoriesPage-DiurIUh_.js    站点：https://xmyzstudent.com/    日期：2026-07-21
 */
/* 导入：应用入口模块 —— Vue 运行时渲染辅助 / 全局状态(useUserStore) / 路由(useRouter) / Toast(useToast) 等 */
import { defineComponent, useUserStore, computed, useRoute, ref, watch, onMounted, useToast, useRouter, createElementBlock, createVNode, createElementVNode, createCommentVNode, withCtx, resolveComponent, Fragment, renderList, toDisplayString, createTextVNode, normalizeClass, Transition, createBlock, unref, withModifiers, withDirectives, vModelText, openBlock, nextTick, applyScopeId } from "@/shared/runtime";
/* 导入：通用组件 —— 评分控件组件（星级/评分） */
import { getCategoriesById2 as getCategoriesById2, getCategoriesById as getCategoriesById, createCategories as createCategories, createCategoriesImage as createCategoriesImage, updateCategories as updateCategories, deleteCategoriesImage as deleteCategoriesImage, updateCategoriesStatus as updateCategoriesStatus, deleteCategories as deleteCategories } from "@/api/rating";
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
  breadcrumbCurrentProps = {
    key: 1,
    class: "breadcrumb-current"
  },
  pageTitleProps = {
    class: "page-title"
  },
  pageSubtitleProps = {
    class: "page-subtitle"
  },
  headerActionsProps = {
    class: "header-actions"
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
    class: "meta-item"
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
  formGroupProps_4 = {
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
  Fa = defineComponent({
    __name: "RatingCategoriesPage",
    setup(event) {
      const useRouter1 = useRouter(),
        route = useRoute(),
        useUserStore1 = useUserStore(),
        useToast1 = useToast(),
        computedState = computed(() => {
          const categoryId = route.params.categoryId;
          return categoryId ? Number(categoryId) : null;
        }),
        computedState_2 = computed(() => {
          const schoolId = route.query.schoolId;
          return schoolId ? Number(schoolId) : null;
        }),
        isNumValue = ref(!0),
        parentId_2 = ref(null),
        items_2 = ref([]),
        total_2 = ref(0),
        page_2 = ref(1),
        pageSize = ref(20),
        refVal7 = ref("all"),
        list = ["all", 1, 0],
        refVal8 = ref(""),
        isNumValue_2 = ref(!1);
      watch(refVal7, (watchSource, extra) => {
        if (extra === void 0) return;
        const matchedIndex = list.indexOf(extra),
          matchedIndex_2 = list.indexOf(watchSource);
        refVal8.value = matchedIndex_2 > matchedIndex ? "left" : "right", isNumValue_2.value = !0, loadData_2(), nextTick(() => {
          setTimeout(() => {
            isNumValue_2.value = !1, refVal8.value = "";
          }, 300);
        });
      });
      const isNumValue_3 = ref(!1),
        refVal11 = ref("create"),
        imageUrl_2 = ref(null),
        parentIdOptions = ref({
          parentId: null,
          schoolId: void 0,
          name: "",
          description: "",
          sortOrder: 0
        }),
        disabledFilter = ref(!1),
        refVal15 = ref(null),
        imageUrl_3 = ref(null),
        isNumValue_5 = ref(!1),
        refVal18 = ref(null),
        disabledFilter_2 = ref(!1);
      async function loadData() {
        if (!computedState.value) {
          parentId_2.value = null;
          return;
        }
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
            size: pageSize.value
          };
          computedState.value ? obj.parentId = computedState.value : (obj.parentId = 0, computedState_2.value && (obj.schoolId = computedState_2.value)), refVal7.value !== "all" && (obj.status = refVal7.value);
          const categoriesById2Response = await getCategoriesById2(obj);
          categoriesById2Response.data.code === 200 ? (items_2.value = categoriesById2Response.data.data.items, total_2.value = categoriesById2Response.data.data.total) : useToast1.error(categoriesById2Response.data.message || "获取分类列表失败");
        } catch {
          useToast1.error("获取分类列表失败");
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
      function onClick_2() {
        refVal11.value = "create", imageUrl_2.value = null, parentIdOptions.value = {
          parentId: computedState.value,
          schoolId: parentId_2.value?.schoolId ?? computedState_2.value ?? void 0,
          name: "",
          description: "",
          sortOrder: 0
        }, refVal15.value = null, imageUrl_3.value = null, isNumValue_3.value = !0;
      }
      function helperFn4(parentId_3, extra_2) {
        extra_2.stopPropagation(), refVal11.value = "edit", imageUrl_2.value = parentId_3, parentIdOptions.value = {
          parentId: parentId_3.parentId,
          schoolId: parentId_3.schoolId,
          name: parentId_3.name,
          description: parentId_3.description || "",
          sortOrder: parentId_3.sortOrder
        }, refVal15.value = null, imageUrl_3.value = parentId_3.imageUrl, isNumValue_3.value = !0;
      }
      function onClick_3() {
        isNumValue_3.value = !1, imageUrl_2.value = null, parentIdOptions.value = {
          parentId: computedState.value,
          schoolId: parentId_2.value?.schoolId ?? computedState_2.value ?? void 0,
          name: "",
          description: "",
          sortOrder: 0
        }, refVal15.value = null, imageUrl_3.value = null;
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
          refVal15.value = filesEntry;
          const filereader = new FileReader();
          filereader.onload = target_3 => {
            imageUrl_3.value = target_3.target?.result;
          }, filereader.readAsDataURL(filesEntry);
        }
      }
      function onClick_4() {
        refVal15.value = null, imageUrl_3.value = null;
      }
      async function onClick_5() {
        if (!parentIdOptions.value.name.trim()) {
          useToast1.error("请填写名称");
          return;
        }
        disabledFilter.value = !0;
        try {
          if (refVal11.value === "create") {
            const categoriesResponse = await createCategories(parentIdOptions.value);
            categoriesResponse.data.code === 200 ? (refVal15.value && (await createCategoriesImage(categoriesResponse.data.data.id, refVal15.value)), useToast1.success("创建成功"), onClick_3(), await loadData_2()) : useToast1.error(categoriesResponse.data.message || "创建失败");
          } else if (imageUrl_2.value) {
            const obj = {
                name: parentIdOptions.value.name,
                description: parentIdOptions.value.description,
                sortOrder: parentIdOptions.value.sortOrder
              },
              categoriesResponse_2 = await updateCategories(imageUrl_2.value.id, obj);
            categoriesResponse_2.data.code === 200 ? (refVal15.value ? await createCategoriesImage(imageUrl_2.value.id, refVal15.value) : !imageUrl_3.value && imageUrl_2.value.imageUrl && (await deleteCategoriesImage(imageUrl_2.value.id)), useToast1.success("更新成功"), onClick_3(), await loadData_2()) : useToast1.error(categoriesResponse_2.data.message || "更新失败");
          }
        } catch {
          useToast1.error(refVal11.value === "create" ? "创建失败" : "更新失败");
        } finally {
          disabledFilter.value = !1;
        }
      }
      async function loadData_3(status_2, extra_3) {
        extra_3.stopPropagation();
        const numValue = status_2.status === 1 ? 0 : 1;
        try {
          const categoriesStatusResponse = await updateCategoriesStatus(status_2.id, {
            status: numValue
          });
          categoriesStatusResponse.data.code === 200 ? (useToast1.success(numValue === 1 ? "已启用" : "已禁用"), await loadData_2()) : useToast1.error(categoriesStatusResponse.data.message || "操作失败");
        } catch {
          useToast1.error("操作失败");
        }
      }
      function helperFn10(event_2, extra_4) {
        extra_4.stopPropagation(), refVal18.value = event_2, isNumValue_5.value = !0;
      }
      async function onClick_6() {
        if (refVal18.value) {
          disabledFilter_2.value = !0;
          try {
            const categoriesResponse_3 = await deleteCategories(refVal18.value.id);
            categoriesResponse_3.data.code === 200 ? (useToast1.success("已删除"), isNumValue_5.value = !1, refVal18.value = null, await loadData_2()) : useToast1.error(categoriesResponse_3.data.message || "删除失败");
          } catch {
            useToast1.error("删除失败");
          } finally {
            disabledFilter_2.value = !1;
          }
        }
      }
      function onClick_7() {
        isNumValue_5.value = !1, refVal18.value = null;
      }
      function navigateTo(item) {
        useRouter1.push(`/admin/rating/categories/${item.id}`);
      }
      function onClick_8() {
        computedState.value && useRouter1.push(`/admin/rating/categories/${computedState.value}/items`);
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
      const computedState_3 = computed(() => parentId_2.value ? parentId_2.value.name : "分类管理"),
        computedState_4 = computed(() => parentId_2.value ? `管理子分类 · 层级 ${parentId_2.value.depth + 1}` : "管理顶级分类");
      return watch([computedState, computedState_2], () => {
        helperFn2();
      }), onMounted(() => {
        if (!useUserStore1.isLoggedIn || !useUserStore1.canManageRating) {
          useToast1.error("无权访问此页面"), useRouter1.push("/");
          return;
        }
        helperFn2();
      }), /* 渲染函数：构建组件模板 DOM 结构 */(item_2, renderCache) => {
        const routerLinkComponent = resolveComponent("router-link");
        return openBlock(), createElementBlock("div", pageContainerProps, [createVNode(PageHeader, {
          "back-to": parentId_2.value && parentId_2.value.parentId ? `/admin/rating/categories/${parentId_2.value.parentId}` : "/admin/rating"
        }, null, 8, ["back-to"]), createElementVNode("main", pageContentProps, [createElementVNode("div", contentContainerProps, [createElementVNode("div", breadcrumbWrapperProps, [createVNode(PageBreadcrumb)]), createElementVNode("div", pageHeaderSectionProps, [createElementVNode("div", headerMainProps, [createElementVNode("div", headerTextProps, [parentId_2.value ? (openBlock(), createElementBlock("nav", headerBreadcrumbProps, [createVNode(routerLinkComponent, {
          to: `/admin/rating/categories?schoolId=${parentId_2.value.schoolId}`,
          class: "breadcrumb-item"
        }, {
          default: withCtx(() => [renderCache[10] || (renderCache[10] = createElementVNode("svg", {
            class: "breadcrumb-icon",
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            "stroke-width": "2"
          }, [createElementVNode("path", {
            d: "M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"
          }), createElementVNode("polyline", {
            points: "9 22 9 12 15 12 15 22"
          })], -1)), createTextVNode(" " + toDisplayString(parentId_2.value.schoolName), 1)]),
          _: 1
        }, 8, ["to"]), (openBlock(!0), createElementBlock(Fragment, null, renderList(parentId_2.value.breadcrumb, (listItem, renderCache_2) => (openBlock(), createElementBlock(Fragment, {
          key: renderCache_2
        }, [renderCache[11] || (renderCache[11] = createElementVNode("svg", {
          class: "breadcrumb-chevron",
          viewBox: "0 0 24 24",
          fill: "none",
          stroke: "currentColor",
          "stroke-width": "2"
        }, [createElementVNode("polyline", {
          points: "9 18 15 12 9 6"
        })], -1)), renderCache_2 < parentId_2.value.breadcrumb.length - 1 ? (openBlock(), createBlock(routerLinkComponent, {
          key: 0,
          to: `/admin/rating/categories/${listItem.id}`,
          class: "breadcrumb-item"
        }, {
          default: withCtx(() => [createTextVNode(toDisplayString(listItem.name), 1)]),
          _: 2
        }, 1032, ["to"])) : (openBlock(), createElementBlock("span", breadcrumbCurrentProps, toDisplayString(listItem.name), 1))], 64))), 128))])) : createCommentVNode("", !0), createElementVNode("h1", pageTitleProps, toDisplayString(computedState_3.value), 1), createElementVNode("p", pageSubtitleProps, toDisplayString(computedState_4.value), 1)]), createElementVNode("div", headerActionsProps, [createElementVNode("button", {
          class: "action-button secondary",
          onClick: onClick_9
        }, [...(renderCache[12] || (renderCache[12] = [createElementVNode("svg", {
          viewBox: "0 0 24 24",
          fill: "none",
          stroke: "currentColor",
          "stroke-width": "2"
        }, [createElementVNode("polyline", {
          points: "15 18 9 12 15 6"
        })], -1), createTextVNode(" 返回 ", -1)]))]), computedState.value ? (openBlock(), createElementBlock("button", {
          key: 0,
          class: "action-button secondary",
          onClick: onClick_8
        }, [...(renderCache[13] || (renderCache[13] = [createElementVNode("svg", {
          viewBox: "0 0 24 24",
          fill: "none",
          stroke: "currentColor",
          "stroke-width": "2"
        }, [createElementVNode("polygon", {
          points: "12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"
        })], -1), createTextVNode(" 管理评分项目 ", -1)]))])) : createCommentVNode("", !0), createElementVNode("button", {
          class: "action-button primary",
          onClick: onClick_2
        }, [...(renderCache[14] || (renderCache[14] = [createElementVNode("svg", {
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
        })], -1), createTextVNode(" 添加分类 ", -1)]))])])])]), isNumValue.value ? (openBlock(), createElementBlock("div", loadingContainerProps, [...(renderCache[15] || (renderCache[15] = [createElementVNode("div", {
          class: "loading-spinner"
        }, null, -1), createElementVNode("p", null, "加载中...", -1)]))])) : (openBlock(), createElementBlock(Fragment, {
          key: 1
        }, [createElementVNode("div", statusTabsProps, [createElementVNode("button", {
          class: normalizeClass(["status-tab", {
            active: refVal7.value === "all"
          }]),
          onClick: renderCache[0] || (renderCache[0] = input_10 => refVal7.value = "all")
        }, " 全部 ", 2), createElementVNode("button", {
          class: normalizeClass(["status-tab", {
            active: refVal7.value === 1
          }]),
          onClick: renderCache[1] || (renderCache[1] = input_11 => refVal7.value = 1)
        }, " 启用 ", 2), createElementVNode("button", {
          class: normalizeClass(["status-tab", {
            active: refVal7.value === 0
          }]),
          onClick: renderCache[2] || (renderCache[2] = input_12 => refVal7.value = 0)
        }, " 禁用 ", 2)]), createElementVNode("div", {
          class: normalizeClass(["content-slide-wrapper", {
            "slide-left": isNumValue_2.value && refVal8.value === "left",
            "slide-right": isNumValue_2.value && refVal8.value === "right"
          }])
        }, [items_2.value.length === 0 ? (openBlock(), createElementBlock("div", emptyContainerProps, [renderCache[16] || (renderCache[16] = createElementVNode("div", {
          class: "empty-icon"
        }, [createElementVNode("svg", {
          viewBox: "0 0 24 24",
          fill: "none",
          stroke: "currentColor",
          "stroke-width": "1.5"
        }, [createElementVNode("path", {
          d: "M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"
        })])], -1)), createElementVNode("h2", null, toDisplayString(refVal7.value === "all" ? "暂无分类" : "暂无相关分类"), 1), createElementVNode("p", null, toDisplayString(refVal7.value === "all" ? "还没有添加任何分类" : "没有找到该状态的分类"), 1), refVal7.value === "all" ? (openBlock(), createElementBlock("button", {
          key: 0,
          class: "empty-action-btn",
          onClick: onClick_2
        }, " 添加第一个分类 ")) : createCommentVNode("", !0)])) : (openBlock(), createElementBlock("div", itemsListProps, [(openBlock(!0), createElementBlock(Fragment, null, renderList(items_2.value, imageUrl_4 => (openBlock(), createElementBlock("div", {
          key: imageUrl_4.id,
          class: "item-card",
          onClick: input_13 => navigateTo(imageUrl_4)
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
        }, [createElementVNode("path", {
          d: "M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"
        })], -1)]))]))]), createElementVNode("div", itemInfoProps, [createElementVNode("div", itemHeaderProps, [createElementVNode("h3", itemNameProps, toDisplayString(imageUrl_4.name), 1), createElementVNode("span", {
          class: normalizeClass(["status-badge", unref(statusLabel_zb47)(imageUrl_4.status).class])
        }, toDisplayString(unref(statusLabel_zb47)(imageUrl_4.status).label), 3)]), imageUrl_4.description ? (openBlock(), createElementBlock("p", itemDescProps, toDisplayString(imageUrl_4.description), 1)) : createCommentVNode("", !0), createElementVNode("div", itemMetaProps, [createElementVNode("span", metaItemProps, toDisplayString(imageUrl_4.childrenCount) + " 个子分类", 1), renderCache[18] || (renderCache[18] = createElementVNode("span", {
          class: "meta-divider"
        }, "·", -1)), createElementVNode("span", metaItemProps_2, toDisplayString(imageUrl_4.itemCount) + " 个评分项目", 1), renderCache[19] || (renderCache[19] = createElementVNode("span", {
          class: "meta-divider"
        }, "·", -1)), createElementVNode("span", metaItemProps_3, "层级 " + toDisplayString(imageUrl_4.depth), 1), renderCache[20] || (renderCache[20] = createElementVNode("span", {
          class: "meta-divider"
        }, "·", -1)), createElementVNode("span", metaItemProps_4, toDisplayString(helperFn16(imageUrl_4.createdAt)), 1)])]), createElementVNode("div", itemActionsProps, [createElementVNode("button", {
          class: normalizeClass(["action-btn toggle", {
            "is-enabled": imageUrl_4.status === 1
          }]),
          onClick: input_14 => loadData_3(imageUrl_4, input_14)
        }, toDisplayString(imageUrl_4.status === 1 ? "禁用" : "启用"), 11, clickProps_2), createElementVNode("button", {
          class: "action-btn edit",
          onClick: input_15 => helperFn4(imageUrl_4, input_15)
        }, " 编辑 ", 8, clickProps_3), createElementVNode("button", {
          class: "action-btn delete",
          onClick: input_16 => helperFn10(imageUrl_4, input_16)
        }, " 删除 ", 8, clickProps_4), renderCache[21] || (renderCache[21] = createElementVNode("div", {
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
          onClick: renderCache[3] || (renderCache[3] = input_17 => {
            page_2.value--, loadData_2();
          })
        }, " 上一页 ", 8, disabledProps), createElementVNode("span", pageInfoProps, toDisplayString(page_2.value) + " / " + toDisplayString(Math.ceil(total_2.value / pageSize.value)), 1), createElementVNode("button", {
          class: "page-btn",
          disabled: page_2.value >= Math.ceil(total_2.value / pageSize.value),
          onClick: renderCache[4] || (renderCache[4] = input_18 => {
            page_2.value++, loadData_2();
          })
        }, " 下一页 ", 8, disabledProps_2)])) : createCommentVNode("", !0)], 2)], 64))])]), createVNode(PageFooter), createVNode(Transition, {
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
              onClick: renderCache[8] || (renderCache[8] = withModifiers(() => {}, ["stop"]))
            }, [createElementVNode("h3", modalTitleProps, toDisplayString(refVal11.value === "create" ? "添加分类" : "编辑分类"), 1), createElementVNode("div", formGroupProps, [renderCache[22] || (renderCache[22] = createElementVNode("label", {
              class: "form-label"
            }, "名称 *", -1)), withDirectives(createElementVNode("input", {
              "onUpdate:modelValue": renderCache[5] || (renderCache[5] = input_19 => parentIdOptions.value.name = input_19),
              type: "text",
              class: "form-input",
              placeholder: "例如：一食堂",
              maxlength: "50"
            }, null, 512), [[vModelText, parentIdOptions.value.name]])]), createElementVNode("div", formGroupProps_2, [renderCache[23] || (renderCache[23] = createElementVNode("label", {
              class: "form-label"
            }, "描述", -1)), withDirectives(createElementVNode("textarea", {
              "onUpdate:modelValue": renderCache[6] || (renderCache[6] = input_20 => parentIdOptions.value.description = input_20),
              class: "form-textarea",
              placeholder: "简单描述一下这个分类...",
              rows: "3",
              maxlength: "200"
            }, null, 512), [[vModelText, parentIdOptions.value.description]])]), createElementVNode("div", formGroupProps_3, [renderCache[24] || (renderCache[24] = createElementVNode("label", {
              class: "form-label"
            }, "排序权重", -1)), withDirectives(createElementVNode("input", {
              "onUpdate:modelValue": renderCache[7] || (renderCache[7] = input_21 => parentIdOptions.value.sortOrder = input_21),
              type: "number",
              class: "form-input",
              placeholder: "数字越小排序越靠前",
              min: "0"
            }, null, 512), [[vModelText, parentIdOptions.value.sortOrder, void 0, {
              number: !0
            }]]), renderCache[25] || (renderCache[25] = createElementVNode("p", {
              class: "form-hint"
            }, "数字越小排序越靠前，默认为 0", -1))]), createElementVNode("div", formGroupProps_4, [renderCache[30] || (renderCache[30] = createElementVNode("label", {
              class: "form-label"
            }, "封面图片", -1)), createElementVNode("div", imageUploadAreaProps, [imageUrl_3.value ? (openBlock(), createElementBlock("div", imagePreviewProps, [createElementVNode("img", {
              src: imageUrl_3.value,
              alt: "预览"
            }, null, 8, srcProps), createElementVNode("button", {
              class: "remove-image-btn",
              onClick: onClick_4,
              type: "button"
            }, [...(renderCache[26] || (renderCache[26] = [createElementVNode("svg", {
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
            }, null, 32), renderCache[27] || (renderCache[27] = createElementVNode("svg", {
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
            })], -1)), renderCache[28] || (renderCache[28] = createElementVNode("span", null, "点击上传图片", -1)), renderCache[29] || (renderCache[29] = createElementVNode("span", {
              class: "upload-hint"
            }, "支持 JPEG/PNG/GIF/WebP/BMP，最大 10MB", -1))]))])]), createElementVNode("div", modalActionsProps, [createElementVNode("button", {
              class: "modal-btn cancel",
              onClick: onClick_3,
              disabled: disabledFilter.value
            }, " 取消 ", 8, disabledProps_3), createElementVNode("button", {
              class: "modal-btn confirm primary",
              onClick: onClick_5,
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
            onClick: withModifiers(onClick_7, ["self"])
          }, [createVNode(Transition, {
            name: "modal-scale",
            appear: ""
          }, {
            default: withCtx(() => [isNumValue_5.value ? (openBlock(), createElementBlock("div", {
              key: 0,
              class: "modal-content",
              onClick: renderCache[9] || (renderCache[9] = withModifiers(() => {}, ["stop"]))
            }, [renderCache[31] || (renderCache[31] = createElementVNode("h3", {
              class: "modal-title"
            }, "确认删除", -1)), createElementVNode("p", modalDescProps, ' 确定要删除分类"' + toDisplayString(refVal18.value?.name) + '"吗？此操作不可撤销。 ', 1), renderCache[32] || (renderCache[32] = createElementVNode("p", {
              class: "modal-warning"
            }, "注意：如果该分类下有子分类或评分项目，将无法删除。", -1)), createElementVNode("div", modalActionsProps_2, [createElementVNode("button", {
              class: "modal-btn cancel",
              onClick: onClick_7,
              disabled: disabledFilter_2.value
            }, " 取消 ", 8, disabledProps_5), createElementVNode("button", {
              class: "modal-btn confirm danger",
              onClick: onClick_6,
              disabled: disabledFilter_2.value
            }, toDisplayString(disabledFilter_2.value ? "删除中..." : "确认删除"), 9, disabledProps_6)])])) : createCommentVNode("", !0)]),
            _: 1
          })])) : createCommentVNode("", !0)]),
          _: 1
        })]);
      };
    }
  }),
  ja = applyScopeId(Fa, [["__scopeId", "data-v-7972b1b1"]]);

export { ja }
export default ja
</script>
