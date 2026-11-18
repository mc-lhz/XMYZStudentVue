<script>
/**
 * BannerManagePage —— 逆向还原组件
 * 来源 chunk: BannerManagePage-ClGRy9K2.js
 * 路由: /admin/banners   name=admin-banners   层级=2   需登录=是
 * 职责: 轮播图管理
 * 说明: 保留原编译后的 render 函数（真实 Vue3 运行时 API 调用）。
 *       转写为 template 风险极高且无法保证与原始 DOM/动画 100% 一致，
 *       故按还原规范保留 render 并标注；setup 业务逻辑为原产物逐句还原。
 */
/*!
 * 页面模块：轮播图管理（BannerManagePage）
 * 路由：/admin/banners   name=admin-banners   层级=2   需登录=是
 * 功能：登录后的「轮播图管理」页面，承载该业务模块的视图与交互逻辑。
 * 来源：assets/BannerManagePage-ClGRy9K2.js    站点：https://xmyzstudent.com/    日期：2026-07-21
 */
/* 导入：应用入口模块 —— Vue 运行时渲染辅助 / 全局状态(useUserStore) / 路由(useRouter) / Toast(useToast) 等 */
import { defineComponent, useUserStore, ref, watch, computed, onMounted, useToast, useRouter, createElementBlock, createVNode, createElementVNode, createCommentVNode, createTextVNode, Fragment, normalizeClass, createStaticVNode, toDisplayString, renderList, withModifiers, withDirectives, vModelText, deepDirectiveOptions, getAdminBanners, updateAdminBanner, createAdminBanner, deleteAdminBanner, toggleAdminBannerStatus, openBlock, nextTick, applyScopeId } from "@/shared/runtime";
/* 导入：本地模块 file（站点内功能模块） */
import { uploadFiles as uploadFiles } from "@/api/file";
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
  bannersListProps = {
    key: 1,
    class: "banners-list"
  },
  clickProps = ["onClick"],
  bannerCoverProps = {
    class: "banner-cover"
  },
  srcaltProps = ["src", "alt"],
  coverPlaceholderProps = {
    key: 1,
    class: "cover-placeholder"
  },
  bannerInfoProps = {
    class: "banner-info"
  },
  bannerHeaderProps = {
    class: "banner-header"
  },
  bannerNameProps = {
    class: "banner-name"
  },
  bannerDescProps = {
    key: 0,
    class: "banner-desc"
  },
  bannerMetaProps = {
    class: "banner-meta"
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
  bannerActionsProps = {
    class: "banner-actions"
  },
  clickProps_2 = ["onClick"],
  clickProps_3 = ["onClick"],
  modalContentProps = {
    class: "modal-content modal-lg"
  },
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
  uploadedImageWrapperProps = {
    key: 0,
    class: "uploaded-image-wrapper"
  },
  srcProps = ["src"],
  imageActionsProps = {
    class: "image-actions"
  },
  disabledProps = ["disabled"],
  disabledProps_2 = ["disabled"],
  uploadLoadingProps = {
    key: 0,
    class: "upload-loading"
  },
  formRowProps = {
    class: "form-row"
  },
  formGroupProps_4 = {
    class: "form-group"
  },
  formGroupProps_5 = {
    class: "form-group"
  },
  formGroupProps_6 = {
    key: 0,
    class: "form-group"
  },
  placeholderProps = ["placeholder"],
  formRowProps_2 = {
    class: "form-row"
  },
  formGroupProps_7 = {
    class: "form-group"
  },
  formGroupProps_8 = {
    class: "form-group"
  },
  modalActionsProps = {
    class: "modal-actions"
  },
  disabledProps_3 = ["disabled"],
  disabledProps_4 = ["disabled"],
  modalContentProps_2 = {
    class: "modal-content"
  },
  modalDescProps = {
    class: "modal-desc"
  },
  modalActionsProps_2 = {
    class: "modal-actions"
  },
  disabledProps_5 = ["disabled"],
  disabledProps_6 = ["disabled"],
  gt = defineComponent({
    __name: "BannerManagePage",
    setup(event) {
      const useRouter1 = useRouter(),
        useUserStore1 = useUserStore(),
        useToast1 = useToast(),
        isNumValue = ref(!0),
        refVal2 = ref([]),
        refVal3 = ref("all"),
        list = ["all", "enabled", "disabled"],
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
      const isNumValue_3 = ref(!1),
        refVal7 = ref(null),
        disabledFilter = ref(!1),
        isNumValue_5 = ref(!1),
        isNumValue_6 = ref(!1),
        disabledFilter_2 = ref(!1),
        refVal12 = ref(null),
        refVal13 = ref(null),
        disabledFilter_3 = ref(!1),
        entryOptions = ref({
          title: "",
          description: "",
          imageUrl: "",
          linkUrl: "",
          linkType: "none",
          position: "home",
          sortOrder: 0,
          startTime: null,
          endTime: null
        }),
        computedState = computed(() => {
          if (refVal3.value === "all") return refVal2.value;
          const numValue = refVal3.value === "enabled" ? 1 : 0;
          return refVal2.value.filter(item => item.status === numValue);
        });
      async function helperFn0() {
        try {
          const adminBanners = await getAdminBanners();
          refVal2.value = adminBanners;
        } catch {
          useToast1.error("获取轮播图列表失败");
        } finally {
          isNumValue.value = !1;
        }
      }
      function checkCondition(input_3) {
        return input_3 === 1 ? {
          label: "启用",
          class: "status-enabled"
        } : {
          label: "禁用",
          class: "status-disabled"
        };
      }
      function checkCondition_2(input_4) {
        return {
          internal: "站内",
          external: "站外",
          none: "无"
        }[input_4] || input_4;
      }
      function onClick_2() {
        refVal13.value?.click();
      }
      async function onChange_2(target_2) {
        const target = target_2.target,
          localValue_5 = target.files?.[0];
        if (localValue_5) {
          if (!localValue_5.type.startsWith("image/")) {
            useToast1.error("请选择图片文件");
            return;
          }
          if (localValue_5.size > 20 * 1024 * 1024) {
            useToast1.error("图片大小不能超过 20MB");
            return;
          }
          disabledFilter_3.value = !0;
          try {
            const filesResponse = await uploadFiles(localValue_5, "banner");
            entryOptions.value.imageUrl = filesResponse.data.data.fileUrl, useToast1.success("图片上传成功");
          } catch {
            useToast1.error("图片上传失败");
          } finally {
            disabledFilter_3.value = !1, target.value = "";
          }
        }
      }
      function onClick_3() {
        entryOptions.value.imageUrl = "";
      }
      async function helperFn6(event_2, extra_2) {
        extra_2.stopPropagation();
        try {
          const adminBannerStatus = await toggleAdminBannerStatus(event_2.id),
            matchedIndex_3 = refVal2.value.findIndex(item_2 => item_2.id === event_2.id);
          matchedIndex_3 !== -1 && (refVal2.value[matchedIndex_3] = adminBannerStatus), useToast1.success(adminBannerStatus.status === 1 ? "已启用" : "已禁用");
        } catch {
          useToast1.error("操作失败");
        }
      }
      function onClick_4() {
        isNumValue_6.value = !1, refVal12.value = null, entryOptions.value = {
          title: "",
          description: "",
          imageUrl: "",
          linkUrl: "",
          linkType: "none",
          position: "home",
          sortOrder: 0,
          startTime: null,
          endTime: null
        }, isNumValue_5.value = !0;
      }
      function helperFn8(entry, extra_3) {
        isNumValue_6.value = !0, refVal12.value = entry, entryOptions.value = {
          title: entry.title,
          description: entry.description || "",
          imageUrl: entry.imageUrl,
          linkUrl: entry.linkUrl || "",
          linkType: entry.linkType,
          position: entry.position,
          sortOrder: entry.sortOrder,
          startTime: entry.startTime,
          endTime: entry.endTime
        }, isNumValue_5.value = !0;
      }
      function onClick_5() {
        isNumValue_5.value = !1, refVal12.value = null;
      }
      async function onClick_6() {
        if (!entryOptions.value.title.trim()) {
          useToast1.error("请输入标题");
          return;
        }
        if (!entryOptions.value.imageUrl.trim()) {
          useToast1.error("请上传图片");
          return;
        }
        disabledFilter_2.value = !0;
        try {
          if (isNumValue_6.value && refVal12.value) {
            const obj = {
                title: entryOptions.value.title,
                description: entryOptions.value.description || void 0,
                imageUrl: entryOptions.value.imageUrl,
                linkUrl: entryOptions.value.linkUrl || void 0,
                linkType: entryOptions.value.linkType,
                position: entryOptions.value.position,
                sortOrder: entryOptions.value.sortOrder,
                startTime: entryOptions.value.startTime,
                endTime: entryOptions.value.endTime
              },
              adminBanner = await updateAdminBanner(refVal12.value.id, obj),
              matchedIndex_4 = refVal2.value.findIndex(item_3 => item_3.id === refVal12.value.id);
            matchedIndex_4 !== -1 && (refVal2.value[matchedIndex_4] = adminBanner), useToast1.success("更新成功");
          } else {
            const adminBanner = await createAdminBanner(entryOptions.value);
            refVal2.value.unshift(adminBanner), useToast1.success("创建成功");
          }
          onClick_5();
        } catch {
          useToast1.error(isNumValue_6.value ? "更新失败" : "创建失败");
        } finally {
          disabledFilter_2.value = !1;
        }
      }
      function helperFn11(event_3, extra_4) {
        extra_4.stopPropagation(), refVal7.value = event_3, isNumValue_3.value = !0;
      }
      async function onClick_7() {
        if (refVal7.value) {
          disabledFilter.value = !0;
          try {
            await deleteAdminBanner(refVal7.value.id), refVal2.value = refVal2.value.filter(item_4 => item_4.id !== refVal7.value.id), useToast1.success("删除成功"), isNumValue_3.value = !1, refVal7.value = null;
          } catch {
            useToast1.error("删除失败");
          } finally {
            disabledFilter.value = !1;
          }
        }
      }
      function onClick_8() {
        isNumValue_3.value = !1, refVal7.value = null;
      }
      function helperFn14(input_9) {
        return input_9 ? new Date(input_9).toLocaleDateString("zh-CN", {
          year: "numeric",
          month: "2-digit",
          day: "2-digit"
        }) : "-";
      }
      return onMounted(() => {
        if (!useUserStore1.isLoggedIn || !useUserStore1.canManageBanners) {
          useToast1.error("无权访问此页面"), useRouter1.push("/");
          return;
        }
        helperFn0();
      }), /* 渲染函数：构建组件模板 DOM 结构 */(item_5, renderCache) => (openBlock(), createElementBlock("div", pageContainerProps, [createVNode(PageHeader, {
        "back-to": "/"
      }), createElementVNode("main", pageContentProps, [createElementVNode("div", contentContainerProps, [createElementVNode("div", breadcrumbWrapperProps, [createVNode(PageBreadcrumb)]), createElementVNode("div", {
        class: "page-header-section"
      }, [createElementVNode("div", {
        class: "header-main"
      }, [renderCache[11] || (renderCache[11] = createElementVNode("div", {
        class: "header-text"
      }, [createElementVNode("h1", {
        class: "page-title"
      }, "轮播图管理"), createElementVNode("p", {
        class: "page-subtitle"
      }, "管理首页轮播图展示")], -1)), createElementVNode("div", {
        class: "header-actions"
      }, [createElementVNode("button", {
        class: "action-button primary",
        onClick: onClick_4
      }, [...(renderCache[10] || (renderCache[10] = [createElementVNode("svg", {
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
      })], -1), createTextVNode(" 添加轮播图 ", -1)]))])])])]), isNumValue.value ? (openBlock(), createElementBlock("div", loadingContainerProps, [...(renderCache[12] || (renderCache[12] = [createElementVNode("div", {
        class: "loading-spinner"
      }, null, -1), createElementVNode("p", null, "加载中...", -1)]))])) : (openBlock(), createElementBlock(Fragment, {
        key: 1
      }, [createElementVNode("div", statusTabsProps, [createElementVNode("button", {
        class: normalizeClass(["status-tab", {
          active: refVal3.value === "all"
        }]),
        onClick: renderCache[0] || (renderCache[0] = input_10 => refVal3.value = "all")
      }, " 全部 ", 2), createElementVNode("button", {
        class: normalizeClass(["status-tab", {
          active: refVal3.value === "enabled"
        }]),
        onClick: renderCache[1] || (renderCache[1] = input_11 => refVal3.value = "enabled")
      }, " 已启用 ", 2), createElementVNode("button", {
        class: normalizeClass(["status-tab", {
          active: refVal3.value === "disabled"
        }]),
        onClick: renderCache[2] || (renderCache[2] = input_12 => refVal3.value = "disabled")
      }, " 已禁用 ", 2)]), createElementVNode("div", {
        class: normalizeClass(["content-slide-wrapper", {
          "slide-left": isNumValue_2.value && refVal4.value === "left",
          "slide-right": isNumValue_2.value && refVal4.value === "right"
        }])
      }, [computedState.value.length === 0 ? (openBlock(), createElementBlock("div", emptyContainerProps, [renderCache[13] || (renderCache[13] = createStaticVNode('<div class="empty-icon" data-v-9e679418><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" data-v-9e679418><rect x="2" y="3" width="20" height="14" rx="2" ry="2" data-v-9e679418></rect><line x1="8" y1="21" x2="16" y2="21" data-v-9e679418></line><line x1="12" y1="17" x2="12" y2="21" data-v-9e679418></line></svg></div>', 1)), createElementVNode("h2", null, toDisplayString(refVal3.value === "all" ? "暂无轮播图" : "暂无相关轮播图"), 1), createElementVNode("p", null, toDisplayString(refVal3.value === "all" ? "还没有添加任何轮播图" : "没有找到该状态的轮播图"), 1), refVal3.value === "all" ? (openBlock(), createElementBlock("button", {
        key: 0,
        class: "empty-action-btn",
        onClick: onClick_4
      }, " 添加第一个轮播图 ")) : createCommentVNode("", !0)])) : (openBlock(), createElementBlock("div", bannersListProps, [(openBlock(!0), createElementBlock(Fragment, null, renderList(computedState.value, entry_2 => (openBlock(), createElementBlock("div", {
        key: entry_2.id,
        class: "banner-card",
        onClick: input_13 => helperFn8(entry_2)
      }, [createElementVNode("div", bannerCoverProps, [entry_2.imageUrl ? (openBlock(), createElementBlock("img", {
        key: 0,
        src: entry_2.imageUrl,
        alt: entry_2.title,
        class: "cover-image"
      }, null, 8, srcaltProps)) : (openBlock(), createElementBlock("div", coverPlaceholderProps, [...(renderCache[14] || (renderCache[14] = [createElementVNode("svg", {
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        "stroke-width": "1.5"
      }, [createElementVNode("rect", {
        x: "2",
        y: "3",
        width: "20",
        height: "14",
        rx: "2",
        ry: "2"
      }), createElementVNode("line", {
        x1: "8",
        y1: "21",
        x2: "16",
        y2: "21"
      }), createElementVNode("line", {
        x1: "12",
        y1: "17",
        x2: "12",
        y2: "21"
      })], -1)]))]))]), createElementVNode("div", bannerInfoProps, [createElementVNode("div", bannerHeaderProps, [createElementVNode("h3", bannerNameProps, toDisplayString(entry_2.title), 1), createElementVNode("span", {
        class: normalizeClass(["status-badge", checkCondition(entry_2.status).class])
      }, toDisplayString(checkCondition(entry_2.status).label), 3)]), entry_2.description ? (openBlock(), createElementBlock("p", bannerDescProps, toDisplayString(entry_2.description), 1)) : createCommentVNode("", !0), createElementVNode("div", bannerMetaProps, [createElementVNode("span", metaItemProps, "排序: " + toDisplayString(entry_2.sortOrder), 1), renderCache[15] || (renderCache[15] = createElementVNode("span", {
        class: "meta-divider"
      }, "·", -1)), createElementVNode("span", metaItemProps_2, "链接: " + toDisplayString(checkCondition_2(entry_2.linkType)), 1), renderCache[16] || (renderCache[16] = createElementVNode("span", {
        class: "meta-divider"
      }, "·", -1)), createElementVNode("span", metaItemProps_3, toDisplayString(helperFn14(entry_2.createdAt)), 1)])]), createElementVNode("div", bannerActionsProps, [createElementVNode("button", {
        class: normalizeClass(["action-btn", entry_2.status === 1 ? "disable" : "enable"]),
        onClick: input_14 => helperFn6(entry_2, input_14)
      }, toDisplayString(entry_2.status === 1 ? "禁用" : "启用"), 11, clickProps_2), createElementVNode("button", {
        class: "action-btn delete",
        onClick: input_15 => helperFn11(entry_2, input_15)
      }, " 删除 ", 8, clickProps_3), renderCache[17] || (renderCache[17] = createElementVNode("div", {
        class: "arrow-icon"
      }, [createElementVNode("svg", {
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        "stroke-width": "2"
      }, [createElementVNode("polyline", {
        points: "9 18 15 12 9 6"
      })])], -1))])], 8, clickProps))), 128))]))], 2)], 64))])]), createVNode(PageFooter), isNumValue_5.value ? (openBlock(), createElementBlock("div", {
        key: 0,
        class: "modal-overlay",
        onClick: withModifiers(onClick_5, ["self"])
      }, [createElementVNode("div", modalContentProps, [createElementVNode("h3", modalTitleProps, toDisplayString(isNumValue_6.value ? "编辑轮播图" : "添加轮播图"), 1), createElementVNode("div", formGroupProps, [renderCache[18] || (renderCache[18] = createElementVNode("label", {
        class: "form-label"
      }, [createTextVNode(" 标题 "), createElementVNode("span", {
        class: "required"
      }, "*")], -1)), withDirectives(createElementVNode("input", {
        "onUpdate:modelValue": renderCache[3] || (renderCache[3] = input_16 => entryOptions.value.title = input_16),
        type: "text",
        class: "form-input",
        placeholder: "请输入标题",
        maxlength: "100"
      }, null, 512), [[vModelText, entryOptions.value.title]])]), createElementVNode("div", formGroupProps_2, [renderCache[19] || (renderCache[19] = createElementVNode("label", {
        class: "form-label"
      }, "描述", -1)), withDirectives(createElementVNode("textarea", {
        "onUpdate:modelValue": renderCache[4] || (renderCache[4] = input_17 => entryOptions.value.description = input_17),
        class: "form-textarea",
        placeholder: "请输入描述（可选）",
        maxlength: "500",
        rows: "2"
      }, null, 512), [[vModelText, entryOptions.value.description]])]), createElementVNode("div", formGroupProps_3, [renderCache[24] || (renderCache[24] = createElementVNode("label", {
        class: "form-label"
      }, [createTextVNode(" 轮播图图片 "), createElementVNode("span", {
        class: "required"
      }, "*")], -1)), createElementVNode("input", {
        ref_key: "fileInputRef",
        ref: refVal13,
        type: "file",
        accept: "image/*",
        class: "file-input-hidden",
        onChange: onChange_2
      }, null, 544), entryOptions.value.imageUrl ? (openBlock(), createElementBlock("div", uploadedImageWrapperProps, [createElementVNode("img", {
        src: entryOptions.value.imageUrl,
        alt: "预览",
        class: "uploaded-image"
      }, null, 8, srcProps), createElementVNode("div", imageActionsProps, [createElementVNode("button", {
        type: "button",
        class: "image-action-btn replace",
        onClick: onClick_2,
        disabled: disabledFilter_3.value
      }, [...(renderCache[20] || (renderCache[20] = [createElementVNode("svg", {
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        "stroke-width": "2"
      }, [createElementVNode("path", {
        d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"
      }), createElementVNode("polyline", {
        points: "17 8 12 3 7 8"
      }), createElementVNode("line", {
        x1: "12",
        y1: "3",
        x2: "12",
        y2: "15"
      })], -1), createTextVNode(" 更换 ", -1)]))], 8, disabledProps), createElementVNode("button", {
        type: "button",
        class: "image-action-btn remove",
        onClick: onClick_3,
        disabled: disabledFilter_3.value
      }, [...(renderCache[21] || (renderCache[21] = [createElementVNode("svg", {
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        "stroke-width": "2"
      }, [createElementVNode("polyline", {
        points: "3 6 5 6 21 6"
      }), createElementVNode("path", {
        d: "M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"
      })], -1), createTextVNode(" 移除 ", -1)]))], 8, disabledProps_2)])])) : (openBlock(), createElementBlock("div", {
        key: 1,
        class: normalizeClass(["upload-area", {
          uploading: disabledFilter_3.value
        }]),
        onClick: onClick_2
      }, [disabledFilter_3.value ? (openBlock(), createElementBlock("div", uploadLoadingProps, [...(renderCache[22] || (renderCache[22] = [createElementVNode("div", {
        class: "upload-spinner"
      }, null, -1), createElementVNode("span", null, "上传中...", -1)]))])) : (openBlock(), createElementBlock(Fragment, {
        key: 1
      }, [renderCache[23] || (renderCache[23] = createStaticVNode('<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" data-v-9e679418><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" data-v-9e679418></path><polyline points="17 8 12 3 7 8" data-v-9e679418></polyline><line x1="12" y1="3" x2="12" y2="15" data-v-9e679418></line></svg><span class="upload-text" data-v-9e679418>点击上传图片</span><span class="upload-hint" data-v-9e679418>支持 JPG、PNG、GIF，不超过 20MB</span>', 3))], 64))], 2))]), createElementVNode("div", formRowProps, [createElementVNode("div", formGroupProps_4, [renderCache[26] || (renderCache[26] = createElementVNode("label", {
        class: "form-label"
      }, "链接类型", -1)), withDirectives(createElementVNode("select", {
        "onUpdate:modelValue": renderCache[5] || (renderCache[5] = input_18 => entryOptions.value.linkType = input_18),
        class: "form-select"
      }, [...(renderCache[25] || (renderCache[25] = [createElementVNode("option", {
        value: "none"
      }, "不跳转", -1), createElementVNode("option", {
        value: "internal"
      }, "站内链接", -1), createElementVNode("option", {
        value: "external"
      }, "站外链接", -1)]))], 512), [[deepDirectiveOptions, entryOptions.value.linkType]])]), createElementVNode("div", formGroupProps_5, [renderCache[27] || (renderCache[27] = createElementVNode("label", {
        class: "form-label"
      }, "排序", -1)), withDirectives(createElementVNode("input", {
        "onUpdate:modelValue": renderCache[6] || (renderCache[6] = input_19 => entryOptions.value.sortOrder = input_19),
        type: "number",
        class: "form-input",
        placeholder: "0",
        min: "0"
      }, null, 512), [[vModelText, entryOptions.value.sortOrder, void 0, {
        number: !0
      }]])])]), entryOptions.value.linkType !== "none" ? (openBlock(), createElementBlock("div", formGroupProps_6, [renderCache[28] || (renderCache[28] = createElementVNode("label", {
        class: "form-label"
      }, "跳转链接", -1)), withDirectives(createElementVNode("input", {
        "onUpdate:modelValue": renderCache[7] || (renderCache[7] = input_20 => entryOptions.value.linkUrl = input_20),
        type: "url",
        class: "form-input",
        placeholder: entryOptions.value.linkType === "internal" ? "如: /ticket" : "如: https://example.com"
      }, null, 8, placeholderProps), [[vModelText, entryOptions.value.linkUrl]])])) : createCommentVNode("", !0), createElementVNode("div", formRowProps_2, [createElementVNode("div", formGroupProps_7, [renderCache[29] || (renderCache[29] = createElementVNode("label", {
        class: "form-label"
      }, "生效开始时间", -1)), withDirectives(createElementVNode("input", {
        "onUpdate:modelValue": renderCache[8] || (renderCache[8] = input_21 => entryOptions.value.startTime = input_21),
        type: "datetime-local",
        class: "form-input"
      }, null, 512), [[vModelText, entryOptions.value.startTime]])]), createElementVNode("div", formGroupProps_8, [renderCache[30] || (renderCache[30] = createElementVNode("label", {
        class: "form-label"
      }, "生效结束时间", -1)), withDirectives(createElementVNode("input", {
        "onUpdate:modelValue": renderCache[9] || (renderCache[9] = input_22 => entryOptions.value.endTime = input_22),
        type: "datetime-local",
        class: "form-input"
      }, null, 512), [[vModelText, entryOptions.value.endTime]])])]), createElementVNode("div", modalActionsProps, [createElementVNode("button", {
        class: "modal-btn cancel",
        onClick: onClick_5,
        disabled: disabledFilter_2.value
      }, " 取消 ", 8, disabledProps_3), createElementVNode("button", {
        class: "modal-btn confirm",
        onClick: onClick_6,
        disabled: disabledFilter_2.value
      }, toDisplayString(disabledFilter_2.value ? "保存中..." : "保存"), 9, disabledProps_4)])])])) : createCommentVNode("", !0), isNumValue_3.value ? (openBlock(), createElementBlock("div", {
        key: 1,
        class: "modal-overlay",
        onClick: withModifiers(onClick_8, ["self"])
      }, [createElementVNode("div", modalContentProps_2, [renderCache[31] || (renderCache[31] = createElementVNode("h3", {
        class: "modal-title"
      }, "确认删除", -1)), createElementVNode("p", modalDescProps, ' 确定要删除轮播图"' + toDisplayString(refVal7.value?.title) + '"吗？此操作不可撤销。 ', 1), createElementVNode("div", modalActionsProps_2, [createElementVNode("button", {
        class: "modal-btn cancel",
        onClick: onClick_8,
        disabled: disabledFilter.value
      }, " 取消 ", 8, disabledProps_5), createElementVNode("button", {
        class: "modal-btn confirm danger",
        onClick: onClick_7,
        disabled: disabledFilter.value
      }, toDisplayString(disabledFilter.value ? "删除中..." : "确认删除"), 9, disabledProps_6)])])])) : createCommentVNode("", !0)]));
    }
  }),
  wt = applyScopeId(gt, [["__scopeId", "data-v-9e679418"]]);

export { wt }
export default wt
</script>
