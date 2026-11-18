<script>
/**
 * RatingCollectionsPage —— 逆向还原组件
 * 来源 chunk: RatingCollectionsPage-DyQup4BG.js
 * 路由: /admin/rating/collections   name=admin-rating-collections   层级=3   需登录=是
 * 职责: 合集管理
 * 说明: 保留原编译后的 render 函数（真实 Vue3 运行时 API 调用）。
 *       转写为 template 风险极高且无法保证与原始 DOM/动画 100% 一致，
 *       故按还原规范保留 render 并标注；setup 业务逻辑为原产物逐句还原。
 */
/*!
 * 页面模块：合集管理（RatingCollectionsPage）
 * 路由：/admin/rating/collections   name=admin-rating-collections   层级=3   需登录=是
 * 功能：登录后的「合集管理」页面，承载该业务模块的视图与交互逻辑。
 * 来源：assets/RatingCollectionsPage-DyQup4BG.js    站点：https://xmyzstudent.com/    日期：2026-07-21
 */
/* 导入：应用入口模块 —— Vue 运行时渲染辅助 / 全局状态(useUserStore) / 路由(useRouter) / Toast(useToast) 等 */
import { defineComponent, useUserStore, ref, watch, onMounted, useToast, useRouter, createElementBlock, createVNode, createElementVNode, createTextVNode, Fragment, normalizeClass, createStaticVNode, createCommentVNode, toDisplayString, renderList, withCtx, Transition, unref, withModifiers, withDirectives, vModelText, openBlock, nextTick, applyScopeId } from "@/shared/runtime";
/* 导入：通用组件 —— 评分控件组件（星级/评分） */
import { getCollectionsById as getCollectionsById, createCollections as createCollections, createCollectionsImage as createCollectionsImage, updateCollections as updateCollections, deleteCollectionsImage as deleteCollectionsImage, updateCollectionsStatus as updateCollectionsStatus, deleteCollections as deleteCollections } from "@/api/rating";
/* 导入：通用组件 —— 评分控件组件（星级/评分） */
import { statusLabel_zb47 } from "@/api/const/rating";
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
  itemActionsProps = {
    class: "item-actions"
  },
  clickProps_2 = ["onClick"],
  clickProps_3 = ["onClick"],
  clickProps_4 = ["onClick"],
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
  disabledProps = ["disabled"],
  disabledProps_2 = ["disabled"],
  modalDescProps = {
    class: "modal-desc"
  },
  modalActionsProps_2 = {
    class: "modal-actions"
  },
  disabledProps_3 = ["disabled"],
  disabledProps_4 = ["disabled"],
  vt = defineComponent({
    __name: "RatingCollectionsPage",
    setup(event) {
      const useRouter1 = useRouter(),
        useUserStore1 = useUserStore(),
        useToast1 = useToast(),
        isNumValue = ref(!0),
        items_2 = ref([]),
        total_2 = ref(0),
        page_2 = ref(1),
        pageSize = ref(20),
        refVal6 = ref("all"),
        list = ["all", 1, 0],
        refVal7 = ref(""),
        isNumValue_2 = ref(!1);
      watch(refVal6, (watchSource, extra) => {
        if (extra === void 0) return;
        const matchedIndex = list.indexOf(extra),
          matchedIndex_2 = list.indexOf(watchSource);
        refVal7.value = matchedIndex_2 > matchedIndex ? "left" : "right", isNumValue_2.value = !0, loadData(), nextTick(() => {
          setTimeout(() => {
            isNumValue_2.value = !1, refVal7.value = "";
          }, 300);
        });
      });
      const isNumValue_3 = ref(!1),
        refVal10 = ref("create"),
        entry = ref(null),
        descriptionOptions = ref({
          name: "",
          description: "",
          sortOrder: 0
        }),
        disabledFilter = ref(!1),
        refVal14 = ref(null),
        coverUrl_2 = ref(null),
        isNumValue_5 = ref(!1),
        refVal17 = ref(null),
        disabledFilter_2 = ref(!1);
      async function loadData() {
        try {
          const obj = {
            page: page_2.value,
            size: pageSize.value
          };
          refVal6.value !== "all" && (obj.status = refVal6.value);
          const collectionsByIdResponse = await getCollectionsById(obj);
          collectionsByIdResponse.data.code === 200 ? (items_2.value = collectionsByIdResponse.data.data.items, total_2.value = collectionsByIdResponse.data.data.total) : useToast1.error(collectionsByIdResponse.data.message || "获取合集列表失败");
        } catch {
          useToast1.error("获取合集列表失败");
        }
      }
      async function helperFn1() {
        isNumValue.value = !0;
        try {
          await loadData();
        } finally {
          isNumValue.value = !1;
        }
      }
      function onClick_2() {
        refVal10.value = "create", entry.value = null, descriptionOptions.value = {
          name: "",
          description: "",
          sortOrder: 0
        }, refVal14.value = null, coverUrl_2.value = null, isNumValue_3.value = !0;
      }
      function helperFn3(entry_2, extra_2) {
        extra_2.stopPropagation(), refVal10.value = "edit", entry.value = entry_2, descriptionOptions.value = {
          name: entry_2.name,
          description: entry_2.description || "",
          sortOrder: entry_2.sortOrder
        }, refVal14.value = null, coverUrl_2.value = entry_2.coverUrl, isNumValue_3.value = !0;
      }
      function onClick_3() {
        isNumValue_3.value = !1, entry.value = null, descriptionOptions.value = {
          name: "",
          description: "",
          sortOrder: 0
        }, refVal14.value = null, coverUrl_2.value = null;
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
          refVal14.value = filesEntry;
          const filereader = new FileReader();
          filereader.onload = target_3 => {
            coverUrl_2.value = target_3.target?.result;
          }, filereader.readAsDataURL(filesEntry);
        }
      }
      function onClick_4() {
        refVal14.value = null, coverUrl_2.value = null;
      }
      async function onClick_5() {
        if (!descriptionOptions.value.name.trim()) {
          useToast1.error("请填写名称");
          return;
        }
        disabledFilter.value = !0;
        try {
          if (refVal10.value === "create") {
            const collectionsResponse = await createCollections(descriptionOptions.value);
            collectionsResponse.data.code === 200 ? (refVal14.value && (await createCollectionsImage(collectionsResponse.data.data.id, refVal14.value)), useToast1.success("创建成功"), onClick_3(), await loadData()) : useToast1.error(collectionsResponse.data.message || "创建失败");
          } else if (entry.value) {
            const obj = {
                name: descriptionOptions.value.name,
                description: descriptionOptions.value.description,
                sortOrder: descriptionOptions.value.sortOrder
              },
              collectionsResponse_2 = await updateCollections(entry.value.id, obj);
            collectionsResponse_2.data.code === 200 ? (refVal14.value ? await createCollectionsImage(entry.value.id, refVal14.value) : !coverUrl_2.value && entry.value.coverUrl && (await deleteCollectionsImage(entry.value.id)), useToast1.success("更新成功"), onClick_3(), await loadData()) : useToast1.error(collectionsResponse_2.data.message || "更新失败");
          }
        } catch {
          useToast1.error(refVal10.value === "create" ? "创建失败" : "更新失败");
        } finally {
          disabledFilter.value = !1;
        }
      }
      async function loadData_2(status_2, extra_3) {
        extra_3.stopPropagation();
        const numValue = status_2.status === 1 ? 0 : 1;
        try {
          const collectionsStatusResponse = await updateCollectionsStatus(status_2.id, {
            status: numValue
          });
          collectionsStatusResponse.data.code === 200 ? (useToast1.success(numValue === 1 ? "已启用" : "已禁用"), await loadData()) : useToast1.error(collectionsStatusResponse.data.message || "操作失败");
        } catch {
          useToast1.error("操作失败");
        }
      }
      function helperFn9(event_2, extra_4) {
        extra_4.stopPropagation(), refVal17.value = event_2, isNumValue_5.value = !0;
      }
      async function onClick_6() {
        if (refVal17.value) {
          disabledFilter_2.value = !0;
          try {
            const collectionsResponse_3 = await deleteCollections(refVal17.value.id);
            collectionsResponse_3.data.code === 200 ? (useToast1.success("已删除"), isNumValue_5.value = !1, refVal17.value = null, await loadData()) : useToast1.error(collectionsResponse_3.data.message || "删除失败");
          } catch {
            useToast1.error("删除失败");
          } finally {
            disabledFilter_2.value = !1;
          }
        }
      }
      function onClick_7() {
        isNumValue_5.value = !1, refVal17.value = null;
      }
      function navigateTo(item) {
        useRouter1.push(`/admin/rating/collections/${item.id}`);
      }
      function onClick_8() {
        useRouter1.push("/admin/rating");
      }
      function helperFn14(input_9) {
        return new Date(input_9).toLocaleDateString("zh-CN", {
          year: "numeric",
          month: "2-digit",
          day: "2-digit"
        });
      }
      return onMounted(() => {
        if (!useUserStore1.isLoggedIn || !useUserStore1.canManageRating) {
          useToast1.error("无权访问此页面"), useRouter1.push("/");
          return;
        }
        helperFn1();
      }), /* 渲染函数：构建组件模板 DOM 结构 */(item_2, renderCache) => (openBlock(), createElementBlock("div", pageContainerProps, [createVNode(PageHeader, {
        "back-to": "/admin/rating"
      }), createElementVNode("main", pageContentProps, [createElementVNode("div", contentContainerProps, [createElementVNode("div", breadcrumbWrapperProps, [createVNode(PageBreadcrumb)]), createElementVNode("div", {
        class: "page-header-section"
      }, [createElementVNode("div", {
        class: "header-main"
      }, [renderCache[10] || (renderCache[10] = createElementVNode("div", {
        class: "header-text"
      }, [createElementVNode("h1", {
        class: "page-title"
      }, "合集管理"), createElementVNode("p", {
        class: "page-subtitle"
      }, "管理评分项目合集")], -1)), createElementVNode("div", {
        class: "header-actions"
      }, [createElementVNode("button", {
        class: "action-button secondary",
        onClick: onClick_8
      }, [...(renderCache[8] || (renderCache[8] = [createElementVNode("svg", {
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        "stroke-width": "2"
      }, [createElementVNode("polyline", {
        points: "15 18 9 12 15 6"
      })], -1), createTextVNode(" 返回 ", -1)]))]), createElementVNode("button", {
        class: "action-button primary",
        onClick: onClick_2
      }, [...(renderCache[9] || (renderCache[9] = [createElementVNode("svg", {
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
      })], -1), createTextVNode(" 添加合集 ", -1)]))])])])]), isNumValue.value ? (openBlock(), createElementBlock("div", loadingContainerProps, [...(renderCache[11] || (renderCache[11] = [createElementVNode("div", {
        class: "loading-spinner"
      }, null, -1), createElementVNode("p", null, "加载中...", -1)]))])) : (openBlock(), createElementBlock(Fragment, {
        key: 1
      }, [createElementVNode("div", statusTabsProps, [createElementVNode("button", {
        class: normalizeClass(["status-tab", {
          active: refVal6.value === "all"
        }]),
        onClick: renderCache[0] || (renderCache[0] = input_10 => refVal6.value = "all")
      }, " 全部 ", 2), createElementVNode("button", {
        class: normalizeClass(["status-tab", {
          active: refVal6.value === 1
        }]),
        onClick: renderCache[1] || (renderCache[1] = input_11 => refVal6.value = 1)
      }, " 启用 ", 2), createElementVNode("button", {
        class: normalizeClass(["status-tab", {
          active: refVal6.value === 0
        }]),
        onClick: renderCache[2] || (renderCache[2] = input_12 => refVal6.value = 0)
      }, " 禁用 ", 2)]), createElementVNode("div", {
        class: normalizeClass(["content-slide-wrapper", {
          "slide-left": isNumValue_2.value && refVal7.value === "left",
          "slide-right": isNumValue_2.value && refVal7.value === "right"
        }])
      }, [items_2.value.length === 0 ? (openBlock(), createElementBlock("div", emptyContainerProps, [renderCache[12] || (renderCache[12] = createStaticVNode('<div class="empty-icon" data-v-1f648761><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" data-v-1f648761><rect x="3" y="3" width="7" height="7" data-v-1f648761></rect><rect x="14" y="3" width="7" height="7" data-v-1f648761></rect><rect x="3" y="14" width="7" height="7" data-v-1f648761></rect><rect x="14" y="14" width="7" height="7" data-v-1f648761></rect></svg></div>', 1)), createElementVNode("h2", null, toDisplayString(refVal6.value === "all" ? "暂无合集" : "暂无相关合集"), 1), createElementVNode("p", null, toDisplayString(refVal6.value === "all" ? "还没有添加任何合集" : "没有找到该状态的合集"), 1), refVal6.value === "all" ? (openBlock(), createElementBlock("button", {
        key: 0,
        class: "empty-action-btn",
        onClick: onClick_2
      }, " 添加第一个合集 ")) : createCommentVNode("", !0)])) : (openBlock(), createElementBlock("div", itemsListProps, [(openBlock(!0), createElementBlock(Fragment, null, renderList(items_2.value, entry_3 => (openBlock(), createElementBlock("div", {
        key: entry_3.id,
        class: "item-card",
        onClick: input_13 => navigateTo(entry_3)
      }, [createElementVNode("div", itemCoverProps, [entry_3.coverUrl ? (openBlock(), createElementBlock("img", {
        key: 0,
        src: entry_3.coverUrl,
        alt: entry_3.name,
        class: "cover-image"
      }, null, 8, srcaltProps)) : (openBlock(), createElementBlock("div", coverPlaceholderProps, [...(renderCache[13] || (renderCache[13] = [createElementVNode("svg", {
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
      })], -1)]))]))]), createElementVNode("div", itemInfoProps, [createElementVNode("div", itemHeaderProps, [createElementVNode("h3", itemNameProps, toDisplayString(entry_3.name), 1), createElementVNode("span", {
        class: normalizeClass(["status-badge", unref(statusLabel_zb47)(entry_3.status).class])
      }, toDisplayString(unref(statusLabel_zb47)(entry_3.status).label), 3)]), entry_3.description ? (openBlock(), createElementBlock("p", itemDescProps, toDisplayString(entry_3.description), 1)) : createCommentVNode("", !0), createElementVNode("div", itemMetaProps, [createElementVNode("span", metaItemProps, toDisplayString(entry_3.itemCount) + " 个项目", 1), renderCache[14] || (renderCache[14] = createElementVNode("span", {
        class: "meta-divider"
      }, "·", -1)), createElementVNode("span", metaItemProps_2, "排序: " + toDisplayString(entry_3.sortOrder), 1), renderCache[15] || (renderCache[15] = createElementVNode("span", {
        class: "meta-divider"
      }, "·", -1)), createElementVNode("span", metaItemProps_3, toDisplayString(helperFn14(entry_3.createdAt)), 1)])]), createElementVNode("div", itemActionsProps, [createElementVNode("button", {
        class: normalizeClass(["action-btn toggle", {
          "is-enabled": entry_3.status === 1
        }]),
        onClick: input_14 => loadData_2(entry_3, input_14)
      }, toDisplayString(entry_3.status === 1 ? "禁用" : "启用"), 11, clickProps_2), createElementVNode("button", {
        class: "action-btn edit",
        onClick: input_15 => helperFn3(entry_3, input_15)
      }, " 编辑 ", 8, clickProps_3), createElementVNode("button", {
        class: "action-btn delete",
        onClick: input_16 => helperFn9(entry_3, input_16)
      }, " 删除 ", 8, clickProps_4), renderCache[16] || (renderCache[16] = createElementVNode("div", {
        class: "arrow-icon"
      }, [createElementVNode("svg", {
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        "stroke-width": "2"
      }, [createElementVNode("polyline", {
        points: "9 18 15 12 9 6"
      })])], -1))])], 8, clickProps))), 128))]))], 2)], 64))])]), createVNode(PageFooter), createVNode(Transition, {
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
            onClick: renderCache[6] || (renderCache[6] = withModifiers(() => {}, ["stop"]))
          }, [createElementVNode("h3", modalTitleProps, toDisplayString(refVal10.value === "create" ? "添加合集" : "编辑合集"), 1), createElementVNode("div", formGroupProps, [renderCache[17] || (renderCache[17] = createElementVNode("label", {
            class: "form-label"
          }, "名称 *", -1)), withDirectives(createElementVNode("input", {
            "onUpdate:modelValue": renderCache[3] || (renderCache[3] = input_17 => descriptionOptions.value.name = input_17),
            type: "text",
            class: "form-input",
            placeholder: "例如：新年晚会合集",
            maxlength: "50"
          }, null, 512), [[vModelText, descriptionOptions.value.name]])]), createElementVNode("div", formGroupProps_2, [renderCache[18] || (renderCache[18] = createElementVNode("label", {
            class: "form-label"
          }, "描述", -1)), withDirectives(createElementVNode("textarea", {
            "onUpdate:modelValue": renderCache[4] || (renderCache[4] = input_18 => descriptionOptions.value.description = input_18),
            class: "form-textarea",
            placeholder: "简单描述一下这个合集...",
            rows: "3",
            maxlength: "200"
          }, null, 512), [[vModelText, descriptionOptions.value.description]])]), createElementVNode("div", formGroupProps_3, [renderCache[19] || (renderCache[19] = createElementVNode("label", {
            class: "form-label"
          }, "排序权重", -1)), withDirectives(createElementVNode("input", {
            "onUpdate:modelValue": renderCache[5] || (renderCache[5] = input_19 => descriptionOptions.value.sortOrder = input_19),
            type: "number",
            class: "form-input",
            placeholder: "数字越小排序越靠前",
            min: "0"
          }, null, 512), [[vModelText, descriptionOptions.value.sortOrder, void 0, {
            number: !0
          }]]), renderCache[20] || (renderCache[20] = createElementVNode("p", {
            class: "form-hint"
          }, "数字越小排序越靠前，默认为0", -1))]), createElementVNode("div", formGroupProps_4, [renderCache[25] || (renderCache[25] = createElementVNode("label", {
            class: "form-label"
          }, "封面图片", -1)), createElementVNode("div", imageUploadAreaProps, [coverUrl_2.value ? (openBlock(), createElementBlock("div", imagePreviewProps, [createElementVNode("img", {
            src: coverUrl_2.value,
            alt: "预览"
          }, null, 8, srcProps), createElementVNode("button", {
            class: "remove-image-btn",
            onClick: onClick_4,
            type: "button"
          }, [...(renderCache[21] || (renderCache[21] = [createElementVNode("svg", {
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
          }, null, 32), renderCache[22] || (renderCache[22] = createElementVNode("svg", {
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
          })], -1)), renderCache[23] || (renderCache[23] = createElementVNode("span", null, "点击上传图片", -1)), renderCache[24] || (renderCache[24] = createElementVNode("span", {
            class: "upload-hint"
          }, "支持 JPEG/PNG/GIF/WebP/BMP，最大 10MB", -1))]))])]), createElementVNode("div", modalActionsProps, [createElementVNode("button", {
            class: "modal-btn cancel",
            onClick: onClick_3,
            disabled: disabledFilter.value
          }, " 取消 ", 8, disabledProps), createElementVNode("button", {
            class: "modal-btn confirm primary",
            onClick: onClick_5,
            disabled: disabledFilter.value
          }, toDisplayString(disabledFilter.value ? "保存中..." : "保存"), 9, disabledProps_2)])])) : createCommentVNode("", !0)]),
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
            onClick: renderCache[7] || (renderCache[7] = withModifiers(() => {}, ["stop"]))
          }, [renderCache[26] || (renderCache[26] = createElementVNode("h3", {
            class: "modal-title"
          }, "确认删除", -1)), createElementVNode("p", modalDescProps, ' 确定要删除合集"' + toDisplayString(refVal17.value?.name) + '"吗？此操作不可撤销。 ', 1), renderCache[27] || (renderCache[27] = createElementVNode("p", {
            class: "modal-warning"
          }, "注意：删除合集不会删除其中的评分项目。", -1)), createElementVNode("div", modalActionsProps_2, [createElementVNode("button", {
            class: "modal-btn cancel",
            onClick: onClick_7,
            disabled: disabledFilter_2.value
          }, " 取消 ", 8, disabledProps_3), createElementVNode("button", {
            class: "modal-btn confirm danger",
            onClick: onClick_6,
            disabled: disabledFilter_2.value
          }, toDisplayString(disabledFilter_2.value ? "删除中..." : "确认删除"), 9, disabledProps_4)])])) : createCommentVNode("", !0)]),
          _: 1
        })])) : createCommentVNode("", !0)]),
        _: 1
      })]));
    }
  }),
  wt = applyScopeId(vt, [["__scopeId", "data-v-1f648761"]]);

export { wt }
export default wt
</script>
