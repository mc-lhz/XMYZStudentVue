<script>
/**
 * MuseumEventContentPage —— 逆向还原组件
 * 来源 chunk: MuseumEventContentPage-zrdd4BKv.js
 * 路由: /admin/museum/events/:id/content   name=admin-museum-event-content   层级=4   需登录=是
 * 职责: 内容管理
 * 说明: 保留原编译后的 render 函数（真实 Vue3 运行时 API 调用）。
 *       转写为 template 风险极高且无法保证与原始 DOM/动画 100% 一致，
 *       故按还原规范保留 render 并标注；setup 业务逻辑为原产物逐句还原。
 */
/*!
 * 页面模块：内容管理（MuseumEventContentPage）
 * 路由：/admin/museum/events/:id/content   name=admin-museum-event-content   层级=4   需登录=是
 * 功能：登录后的「内容管理」页面，承载该业务模块的视图与交互逻辑。
 * 来源：assets/MuseumEventContentPage-zrdd4BKv.js    站点：https://xmyzstudent.com/    日期：2026-07-21
 */
/* 导入：应用入口模块 —— Vue 运行时渲染辅助 / 全局状态(useUserStore) / 路由(useRouter) / Toast(useToast) 等 */
import { defineComponent, useUserStore, computed, useRoute, ref, onMounted, useToast, useRouter, createElementBlock, createVNode, createElementVNode, createCommentVNode, Fragment, toDisplayString, createStaticVNode, createTextVNode, renderList, withModifiers, unref, withDirectives, vModelText, openBlock, applyScopeId } from "@/shared/runtime";
/* 导入：本地模块 museum-BDeGDA-n（站点内功能模块） */
import { getAdminMuseumEventsById as getAdminMuseumEventsById, getAdminMuseumEventsBlocks as getAdminMuseumEventsBlocks, updateAdminMuseumEventsBlocks as updateAdminMuseumEventsBlocks, createAdminMuseumEventsBlocks as createAdminMuseumEventsBlocks, deleteAdminMuseumEventsBlocks as deleteAdminMuseumEventsBlocks, sortAdminMuseumEventsBlocks as sortAdminMuseumEventsBlocks } from "@/api/museum";
/* 导入：本地模块 file（站点内功能模块） */
import { uploadFiles as uploadFiles } from "@/api/file";
/* 导入：本地模块 museum（站点内功能模块） */
import { museumMediaTypeLabels } from "@/api/const/museum";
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
  eventHeaderCardProps = {
    class: "event-header-card"
  },
  eventCoverProps = {
    key: 0,
    class: "event-cover"
  },
  srcaltProps = ["src", "alt"],
  eventInfoProps = {
    class: "event-info"
  },
  eventTitleProps = {
    class: "event-title"
  },
  eventSubtitleProps = {
    key: 0,
    class: "event-subtitle"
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
  contentEditorProps = {
    class: "content-editor"
  },
  blocksContainerProps = {
    class: "blocks-container"
  },
  clickProps = ["onClick"],
  blockSortControlsProps = {
    class: "block-sort-controls"
  },
  disabledclickProps = ["disabled", "onClick"],
  blockIndexProps = {
    class: "block-index"
  },
  disabledclickProps_2 = ["disabled", "onClick"],
  blockContentProps = {
    class: "block-content"
  },
  blockTypeBadgeProps = {
    class: "block-type-badge"
  },
  blockTitleProps = {
    key: 0,
    class: "block-title"
  },
  blockPreviewProps = {
    class: "block-preview"
  },
  galleryPreviewProps = {
    key: 1,
    class: "gallery-preview"
  },
  srcaltProps_2 = ["src", "alt"],
  galleryMoreProps = {
    key: 0,
    class: "gallery-more"
  },
  timelinePreviewProps = {
    key: 2,
    class: "timeline-preview"
  },
  timelineTimeProps = {
    class: "timeline-time"
  },
  timelineTitleProps = {
    class: "timeline-title"
  },
  linksPreviewProps = {
    key: 3,
    class: "links-preview"
  },
  blockActionsProps = {
    class: "block-actions"
  },
  clickProps_2 = ["onClick"],
  clickProps_3 = ["onClick"],
  emptyBlocksProps = {
    key: 0,
    class: "empty-blocks"
  },
  addBlockSectionProps = {
    class: "add-block-section"
  },
  addBlockButtonsProps = {
    class: "add-block-buttons"
  },
  clickProps_4 = ["onClick"],
  staticProps0 = {
    key: 0,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    "stroke-width": "2"
  },
  staticProps1 = {
    key: 1,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    "stroke-width": "2"
  },
  staticProps2 = {
    key: 2,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    "stroke-width": "2"
  },
  staticProps3 = {
    key: 3,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    "stroke-width": "2"
  },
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
    key: 0,
    class: "form-group"
  },
  formGroupProps_3 = {
    key: 1,
    class: "form-group"
  },
  galleryGridProps = {
    class: "gallery-grid"
  },
  srcaltProps_3 = ["src", "alt"],
  clickProps_5 = ["onClick"],
  updatemodelValueProps = ["onUpdate:modelValue"],
  disabledProps = ["disabled"],
  formGroupProps_4 = {
    key: 2,
    class: "form-group"
  },
  timelineItemsProps = {
    class: "timeline-items"
  },
  timelineItemHeaderProps = {
    class: "timeline-item-header"
  },
  itemNumberProps = {
    class: "item-number"
  },
  clickProps_6 = ["onClick"],
  updatemodelValueProps_2 = ["onUpdate:modelValue"],
  updatemodelValueProps_3 = ["onUpdate:modelValue"],
  updatemodelValueProps_4 = ["onUpdate:modelValue"],
  formGroupProps_5 = {
    key: 3,
    class: "form-group"
  },
  linkItemsProps = {
    class: "link-items"
  },
  linkItemHeaderProps = {
    class: "link-item-header"
  },
  itemNumberProps_2 = {
    class: "item-number"
  },
  clickProps_7 = ["onClick"],
  updatemodelValueProps_5 = ["onUpdate:modelValue"],
  updatemodelValueProps_6 = ["onUpdate:modelValue"],
  updatemodelValueProps_7 = ["onUpdate:modelValue"],
  modalActionsProps = {
    class: "modal-actions"
  },
  disabledProps_2 = ["disabled"],
  disabledProps_3 = ["disabled"],
  modalContentProps_2 = {
    class: "modal-content"
  },
  modalActionsProps_2 = {
    class: "modal-actions"
  },
  disabledProps_4 = ["disabled"],
  disabledProps_5 = ["disabled"],
  Kt = defineComponent({
    __name: "MuseumEventContentPage",
    setup(event) {
      const useRouter1 = useRouter(),
        route = useRoute(),
        useUserStore1 = useUserStore(),
        useToast1 = useToast(),
        computedState = computed(() => Number(route.params.id)),
        isNumValue = ref(!0),
        adminMuseumEventsByIdResponse = ref(null),
        adminMuseumEventsBlocksResponse = ref([]),
        isNumValue_2 = ref(!1),
        isNumValue_3 = ref(!1),
        refVal6 = ref(null),
        entryOptions = ref({
          blockType: "text",
          title: "",
          content: {
            text: ""
          },
          sortOrder: 0
        }),
        disabledFilter = ref(!1),
        refVal9 = ref(null),
        disabledFilter_2 = ref(!1),
        isNumValue_6 = ref(!1),
        refVal12 = ref(null),
        disabledFilter_3 = ref(!1),
        list = [{
          value: "text",
          label: "文字",
          icon: "text"
        }, {
          value: "gallery",
          label: "图片画廊",
          icon: "gallery"
        }, {
          value: "timeline",
          label: "时间线",
          icon: "timeline"
        }, {
          value: "link",
          label: "链接",
          icon: "link"
        }];
      async function navigateTo() {
        try {
          adminMuseumEventsByIdResponse.value = await getAdminMuseumEventsById(computedState.value);
        } catch {
          useToast1.error("获取活动详情失败"), useRouter1.push("/admin/museum/events");
        }
      }
      async function helperFn1() {
        try {
          adminMuseumEventsBlocksResponse.value = await getAdminMuseumEventsBlocks(computedState.value);
        } catch (value) {
          console.error("Failed to load blocks:", value);
        } finally {
          isNumValue.value = !1;
        }
      }
      function helperFn2(blockType_3) {
        isNumValue_3.value = !1, refVal6.value = null, entryOptions.value = {
          blockType: blockType_3,
          title: "",
          content: helperFn3(blockType_3),
          sortOrder: adminMuseumEventsBlocksResponse.value.length
        }, isNumValue_2.value = !0;
      }
      function helperFn3(input_3) {
        switch (input_3) {
          case "text":
            return {
              text: ""
            };
          case "gallery":
            return {
              images: []
            };
          case "video":
            return {
              fileId: 0
            };
          case "file":
            return {
              files: []
            };
          case "timeline":
            return {
              items: []
            };
          case "link":
            return {
              links: []
            };
        }
      }
      function transformData(entry) {
        isNumValue_3.value = !0, refVal6.value = entry, entryOptions.value = {
          blockType: entry.blockType,
          title: entry.title || "",
          content: JSON.parse(JSON.stringify(entry.content)),
          sortOrder: entry.sortOrder
        }, isNumValue_2.value = !0;
      }
      function onClick_2() {
        isNumValue_2.value = !1, refVal6.value = null;
      }
      function onClick_3() {
        const content = entryOptions.value.content;
        content.items || (content.items = []), content.items.push({
          time: "",
          title: "",
          description: ""
        });
      }
      function helperFn7(input_5) {
        entryOptions.value.content.items.splice(input_5, 1);
      }
      function onClick_4() {
        const content_2 = entryOptions.value.content;
        content_2.links || (content_2.links = []), content_2.links.push({
          url: "",
          title: "",
          description: ""
        });
      }
      function helperFn9(input_6) {
        entryOptions.value.content.links.splice(input_6, 1);
      }
      function onClick_5() {
        refVal9.value?.click();
      }
      async function onChange_2(target_2) {
        const target = target_2.target,
          files = target.files;
        if (!files || files.length === 0) return;
        disabledFilter_2.value = !0;
        const content_3 = entryOptions.value.content;
        content_3.images || (content_3.images = []);
        try {
          for (const size_2 of Array.from(files)) {
            if (!size_2.type.startsWith("image/")) {
              useToast1.error(`${size_2.name} 不是图片文件`);
              continue;
            }
            if (size_2.size > 20 * 1024 * 1024) {
              useToast1.error(`${size_2.name} 超过 20MB`);
              continue;
            }
            const filesResponse = await uploadFiles(size_2, "museum");
            content_3.images.push({
              fileId: filesResponse.data.data.id,
              url: filesResponse.data.data.fileUrl,
              caption: ""
            });
          }
          useToast1.success("图片上传成功");
        } catch {
          useToast1.error("图片上传失败");
        } finally {
          disabledFilter_2.value = !1, target.value = "";
        }
      }
      function helperFn13(input_8) {
        entryOptions.value.content.images.splice(input_8, 1);
      }
      async function onClick_6() {
        disabledFilter.value = !0;
        try {
          isNumValue_3.value && refVal6.value ? (await updateAdminMuseumEventsBlocks(computedState.value, refVal6.value.id, entryOptions.value), useToast1.success("更新成功")) : (await createAdminMuseumEventsBlocks(computedState.value, entryOptions.value), useToast1.success("添加成功")), onClick_2(), helperFn1();
        } catch {
          useToast1.error(isNumValue_3.value ? "更新失败" : "添加失败");
        } finally {
          disabledFilter.value = !1;
        }
      }
      function helperFn15(event_2, extra) {
        extra.stopPropagation(), refVal12.value = event_2, isNumValue_6.value = !0;
      }
      async function onClick_7() {
        if (refVal12.value) {
          disabledFilter_3.value = !0;
          try {
            await deleteAdminMuseumEventsBlocks(computedState.value, refVal12.value.id), useToast1.success("删除成功"), isNumValue_6.value = !1, refVal12.value = null, helperFn1();
          } catch {
            useToast1.error("删除失败");
          } finally {
            disabledFilter_3.value = !1;
          }
        }
      }
      function onClick_8() {
        isNumValue_6.value = !1, refVal12.value = null;
      }
      async function buildList(item_2, extra_2) {
        const diffValue = extra_2 === "up" ? item_2 - 1 : item_2 + 1;
        if (diffValue < 0 || diffValue >= adminMuseumEventsBlocksResponse.value.length) return;
        const list1 = [...adminMuseumEventsBlocksResponse.value],
          [localValue_10] = list1.splice(item_2, 1);
        if (!localValue_10) return;
        list1.splice(diffValue, 0, localValue_10);
        const mappedList = list1.map(item => item.id);
        try {
          await sortAdminMuseumEventsBlocks(computedState.value, mappedList), adminMuseumEventsBlocksResponse.value = list1, useToast1.success("排序已更新");
        } catch {
          useToast1.error("排序更新失败"), helperFn1();
        }
      }
      function checkCondition(blockType_2) {
        switch (blockType_2.blockType) {
          case "text":
            {
              const text_2 = blockType_2.content.text || "";
              return text_2.length > 100 ? text_2.substring(0, 100) + "..." : text_2;
            }
          case "gallery":
            return `${blockType_2.content.images?.length || 0} 张图片`;
          case "timeline":
            return `${blockType_2.content.items?.length || 0} 个时间点`;
          case "link":
            return `${blockType_2.content.links?.length || 0} 个链接`;
          default:
            return "";
        }
      }
      function helperFn20(input_12) {
        return new Date(input_12).toLocaleDateString("zh-CN", {
          year: "numeric",
          month: "long",
          day: "numeric"
        });
      }
      function onClick_9() {
        useRouter1.push(`/admin/museum/events/${computedState.value}/edit`);
      }
      return onMounted(() => {
        if (!useUserStore1.isLoggedIn || !useUserStore1.canManageMuseum) {
          useToast1.error("无权访问此页面"), useRouter1.push("/");
          return;
        }
        navigateTo(), helperFn1();
      }), /* 渲染函数：构建组件模板 DOM 结构 */(item_3, renderCache) => (openBlock(), createElementBlock("div", pageContainerProps, [createVNode(PageHeader, {
        "back-to": "/admin/museum/events"
      }), createElementVNode("main", pageContentProps, [createElementVNode("div", contentContainerProps, [createElementVNode("div", breadcrumbWrapperProps, [createVNode(PageBreadcrumb)]), isNumValue.value ? (openBlock(), createElementBlock("div", loadingContainerProps, [...(renderCache[2] || (renderCache[2] = [createElementVNode("div", {
        class: "loading-spinner"
      }, null, -1), createElementVNode("p", null, "加载中...", -1)]))])) : adminMuseumEventsByIdResponse.value ? (openBlock(), createElementBlock(Fragment, {
        key: 1
      }, [createElementVNode("div", eventHeaderCardProps, [adminMuseumEventsByIdResponse.value.coverUrl ? (openBlock(), createElementBlock("div", eventCoverProps, [createElementVNode("img", {
        src: adminMuseumEventsByIdResponse.value.coverUrl,
        alt: adminMuseumEventsByIdResponse.value.title
      }, null, 8, srcaltProps)])) : createCommentVNode("", !0), createElementVNode("div", eventInfoProps, [createElementVNode("h1", eventTitleProps, toDisplayString(adminMuseumEventsByIdResponse.value.title), 1), adminMuseumEventsByIdResponse.value.subtitle ? (openBlock(), createElementBlock("p", eventSubtitleProps, toDisplayString(adminMuseumEventsByIdResponse.value.subtitle), 1)) : createCommentVNode("", !0), createElementVNode("div", eventMetaProps, [createElementVNode("span", metaItemProps, [renderCache[3] || (renderCache[3] = createStaticVNode('<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" data-v-2c0321e2><rect x="3" y="4" width="18" height="18" rx="2" ry="2" data-v-2c0321e2></rect><line x1="16" y1="2" x2="16" y2="6" data-v-2c0321e2></line><line x1="8" y1="2" x2="8" y2="6" data-v-2c0321e2></line><line x1="3" y1="10" x2="21" y2="10" data-v-2c0321e2></line></svg>', 1)), createTextVNode(" " + toDisplayString(helperFn20(adminMuseumEventsByIdResponse.value.startDate)), 1)]), adminMuseumEventsByIdResponse.value.location ? (openBlock(), createElementBlock("span", metaItemProps_2, [renderCache[4] || (renderCache[4] = createElementVNode("svg", {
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
      })], -1)), createTextVNode(" " + toDisplayString(adminMuseumEventsByIdResponse.value.location), 1)])) : createCommentVNode("", !0)]), createElementVNode("button", {
        class: "edit-info-btn",
        onClick: onClick_9
      }, [...(renderCache[5] || (renderCache[5] = [createElementVNode("svg", {
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        "stroke-width": "2"
      }, [createElementVNode("path", {
        d: "M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"
      }), createElementVNode("path", {
        d: "M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"
      })], -1), createTextVNode(" 编辑基本信息 ", -1)]))])])]), createElementVNode("div", contentEditorProps, [renderCache[16] || (renderCache[16] = createElementVNode("div", {
        class: "editor-header"
      }, [createElementVNode("h2", {
        class: "editor-title"
      }, "内容模块"), createElementVNode("p", {
        class: "editor-hint"
      }, "拖拽模块卡片可调整顺序，点击可编辑内容")], -1)), createElementVNode("div", blocksContainerProps, [(openBlock(!0), createElementBlock(Fragment, null, renderList(adminMuseumEventsBlocksResponse.value, (entry_2, renderCache_2) => (openBlock(), createElementBlock("div", {
        key: entry_2.id,
        class: "block-item",
        onClick: input_13 => transformData(entry_2)
      }, [createElementVNode("div", blockSortControlsProps, [createElementVNode("button", {
        class: "sort-btn",
        disabled: renderCache_2 === 0,
        onClick: withModifiers(input_14 => buildList(renderCache_2, "up"), ["stop"])
      }, [...(renderCache[6] || (renderCache[6] = [createElementVNode("svg", {
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        "stroke-width": "2"
      }, [createElementVNode("polyline", {
        points: "18 15 12 9 6 15"
      })], -1)]))], 8, disabledclickProps), createElementVNode("span", blockIndexProps, toDisplayString(renderCache_2 + 1), 1), createElementVNode("button", {
        class: "sort-btn",
        disabled: renderCache_2 === adminMuseumEventsBlocksResponse.value.length - 1,
        onClick: withModifiers(input_15 => buildList(renderCache_2, "down"), ["stop"])
      }, [...(renderCache[7] || (renderCache[7] = [createElementVNode("svg", {
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        "stroke-width": "2"
      }, [createElementVNode("polyline", {
        points: "6 9 12 15 18 9"
      })], -1)]))], 8, disabledclickProps_2)]), createElementVNode("div", blockContentProps, [createElementVNode("div", blockTypeBadgeProps, toDisplayString(unref(museumMediaTypeLabels)(entry_2.blockType)), 1), entry_2.title ? (openBlock(), createElementBlock("h4", blockTitleProps, toDisplayString(entry_2.title), 1)) : createCommentVNode("", !0), createElementVNode("p", blockPreviewProps, toDisplayString(checkCondition(entry_2)), 1), entry_2.blockType === "gallery" && entry_2.content.images?.length ? (openBlock(), createElementBlock("div", galleryPreviewProps, [(openBlock(!0), createElementBlock(Fragment, null, renderList(entry_2.content.images.slice(0, 4), (url_2, renderCache_3) => (openBlock(), createElementBlock("img", {
        key: renderCache_3,
        src: url_2.url,
        alt: url_2.caption || "",
        class: "gallery-thumb"
      }, null, 8, srcaltProps_2))), 128)), entry_2.content.images.length > 4 ? (openBlock(), createElementBlock("span", galleryMoreProps, " +" + toDisplayString(entry_2.content.images.length - 4), 1)) : createCommentVNode("", !0)])) : createCommentVNode("", !0), entry_2.blockType === "timeline" && entry_2.content.items?.length ? (openBlock(), createElementBlock("div", timelinePreviewProps, [(openBlock(!0), createElementBlock(Fragment, null, renderList(entry_2.content.items.slice(0, 3), (entry_3, renderCache_4) => (openBlock(), createElementBlock("div", {
        key: renderCache_4,
        class: "timeline-item-preview"
      }, [createElementVNode("span", timelineTimeProps, toDisplayString(entry_3.time), 1), createElementVNode("span", timelineTitleProps, toDisplayString(entry_3.title), 1)]))), 128))])) : createCommentVNode("", !0), entry_2.blockType === "link" && entry_2.content.links?.length ? (openBlock(), createElementBlock("div", linksPreviewProps, [(openBlock(!0), createElementBlock(Fragment, null, renderList(entry_2.content.links.slice(0, 3), (entry_4, renderCache_5) => (openBlock(), createElementBlock("div", {
        key: renderCache_5,
        class: "link-item-preview"
      }, toDisplayString(entry_4.title || entry_4.url), 1))), 128))])) : createCommentVNode("", !0)]), createElementVNode("div", blockActionsProps, [createElementVNode("button", {
        class: "block-action-btn edit",
        onClick: withModifiers(input_16 => transformData(entry_2), ["stop"])
      }, [...(renderCache[8] || (renderCache[8] = [createElementVNode("svg", {
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        "stroke-width": "2"
      }, [createElementVNode("path", {
        d: "M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"
      }), createElementVNode("path", {
        d: "M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"
      })], -1)]))], 8, clickProps_2), createElementVNode("button", {
        class: "block-action-btn delete",
        onClick: withModifiers(input_17 => helperFn15(entry_2, input_17), ["stop"])
      }, [...(renderCache[9] || (renderCache[9] = [createElementVNode("svg", {
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        "stroke-width": "2"
      }, [createElementVNode("polyline", {
        points: "3 6 5 6 21 6"
      }), createElementVNode("path", {
        d: "M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"
      })], -1)]))], 8, clickProps_3)])], 8, clickProps))), 128)), adminMuseumEventsBlocksResponse.value.length === 0 ? (openBlock(), createElementBlock("div", emptyBlocksProps, [...(renderCache[10] || (renderCache[10] = [createStaticVNode('<div class="empty-icon" data-v-2c0321e2><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" data-v-2c0321e2><rect x="3" y="3" width="18" height="18" rx="2" ry="2" data-v-2c0321e2></rect><line x1="3" y1="9" x2="21" y2="9" data-v-2c0321e2></line><line x1="9" y1="21" x2="9" y2="9" data-v-2c0321e2></line></svg></div><h3 data-v-2c0321e2>暂无内容模块</h3><p data-v-2c0321e2>点击下方按钮添加第一个内容模块</p>', 3)]))])) : createCommentVNode("", !0)]), createElementVNode("div", addBlockSectionProps, [renderCache[15] || (renderCache[15] = createElementVNode("p", {
        class: "add-block-hint"
      }, "添加内容模块", -1)), createElementVNode("div", addBlockButtonsProps, [(openBlock(), createElementBlock(Fragment, null, renderList(list, icon_2 => createElementVNode("button", {
        key: icon_2.value,
        class: "add-block-btn",
        onClick: input_18 => helperFn2(icon_2.value)
      }, [icon_2.icon === "text" ? (openBlock(), createElementBlock("svg", staticProps0, [...(renderCache[11] || (renderCache[11] = [createStaticVNode('<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" data-v-2c0321e2></path><polyline points="14 2 14 8 20 8" data-v-2c0321e2></polyline><line x1="16" y1="13" x2="8" y2="13" data-v-2c0321e2></line><line x1="16" y1="17" x2="8" y2="17" data-v-2c0321e2></line><polyline points="10 9 9 9 8 9" data-v-2c0321e2></polyline>', 5)]))])) : createCommentVNode("", !0), icon_2.icon === "gallery" ? (openBlock(), createElementBlock("svg", staticProps1, [...(renderCache[12] || (renderCache[12] = [createElementVNode("rect", {
        x: "3",
        y: "3",
        width: "18",
        height: "18",
        rx: "2",
        ry: "2"
      }, null, -1), createElementVNode("circle", {
        cx: "8.5",
        cy: "8.5",
        r: "1.5"
      }, null, -1), createElementVNode("polyline", {
        points: "21 15 16 10 5 21"
      }, null, -1)]))])) : createCommentVNode("", !0), icon_2.icon === "timeline" ? (openBlock(), createElementBlock("svg", staticProps2, [...(renderCache[13] || (renderCache[13] = [createElementVNode("circle", {
        cx: "12",
        cy: "12",
        r: "10"
      }, null, -1), createElementVNode("polyline", {
        points: "12 6 12 12 16 14"
      }, null, -1)]))])) : createCommentVNode("", !0), icon_2.icon === "link" ? (openBlock(), createElementBlock("svg", staticProps3, [...(renderCache[14] || (renderCache[14] = [createElementVNode("path", {
        d: "M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"
      }, null, -1), createElementVNode("path", {
        d: "M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"
      }, null, -1)]))])) : createCommentVNode("", !0), createElementVNode("span", null, toDisplayString(icon_2.label), 1)], 8, clickProps_4)), 64))])])])], 64)) : createCommentVNode("", !0)])]), createVNode(PageFooter), isNumValue_2.value ? (openBlock(), createElementBlock("div", {
        key: 0,
        class: "modal-overlay",
        onClick: withModifiers(onClick_2, ["self"])
      }, [createElementVNode("div", modalContentProps, [createElementVNode("h3", modalTitleProps, toDisplayString(isNumValue_3.value ? "编辑" : "添加") + toDisplayString(unref(museumMediaTypeLabels)(entryOptions.value.blockType)) + "模块 ", 1), createElementVNode("div", formGroupProps, [renderCache[17] || (renderCache[17] = createElementVNode("label", {
        class: "form-label"
      }, "模块标题（可选）", -1)), withDirectives(createElementVNode("input", {
        "onUpdate:modelValue": renderCache[0] || (renderCache[0] = input_19 => entryOptions.value.title = input_19),
        type: "text",
        class: "form-input",
        placeholder: "请输入模块标题"
      }, null, 512), [[vModelText, entryOptions.value.title]])]), entryOptions.value.blockType === "text" ? (openBlock(), createElementBlock("div", formGroupProps_2, [renderCache[18] || (renderCache[18] = createElementVNode("label", {
        class: "form-label"
      }, "内容", -1)), withDirectives(createElementVNode("textarea", {
        "onUpdate:modelValue": renderCache[1] || (renderCache[1] = input_20 => entryOptions.value.content.text = input_20),
        class: "form-textarea large",
        placeholder: "请输入文字内容，支持多段落",
        rows: "8"
      }, null, 512), [[vModelText, entryOptions.value.content.text]])])) : createCommentVNode("", !0), entryOptions.value.blockType === "gallery" ? (openBlock(), createElementBlock("div", formGroupProps_3, [renderCache[24] || (renderCache[24] = createElementVNode("label", {
        class: "form-label"
      }, "图片", -1)), createElementVNode("input", {
        ref_key: "galleryFileInputRef",
        ref: refVal9,
        type: "file",
        accept: "image/*",
        multiple: "",
        class: "file-input-hidden",
        onChange: onChange_2
      }, null, 544), createElementVNode("div", galleryGridProps, [(openBlock(!0), createElementBlock(Fragment, null, renderList(entryOptions.value.content.images, (url_3, renderCache_6) => (openBlock(), createElementBlock("div", {
        key: renderCache_6,
        class: "gallery-item"
      }, [createElementVNode("img", {
        src: url_3.url,
        alt: url_3.caption || ""
      }, null, 8, srcaltProps_3), createElementVNode("button", {
        class: "remove-image-btn",
        onClick: input_21 => helperFn13(renderCache_6)
      }, [...(renderCache[19] || (renderCache[19] = [createElementVNode("svg", {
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
      })], -1)]))], 8, clickProps_5), withDirectives(createElementVNode("input", {
        "onUpdate:modelValue": input_22 => url_3.caption = input_22,
        type: "text",
        class: "image-caption-input",
        placeholder: "图片说明"
      }, null, 8, updatemodelValueProps), [[vModelText, url_3.caption]])]))), 128)), createElementVNode("button", {
        class: "add-image-btn",
        onClick: onClick_5,
        disabled: disabledFilter_2.value
      }, [disabledFilter_2.value ? (openBlock(), createElementBlock(Fragment, {
        key: 0
      }, [renderCache[20] || (renderCache[20] = createElementVNode("div", {
        class: "upload-spinner"
      }, null, -1)), renderCache[21] || (renderCache[21] = createElementVNode("span", null, "上传中...", -1))], 64)) : (openBlock(), createElementBlock(Fragment, {
        key: 1
      }, [renderCache[22] || (renderCache[22] = createElementVNode("svg", {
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
      })], -1)), renderCache[23] || (renderCache[23] = createElementVNode("span", null, "添加图片", -1))], 64))], 8, disabledProps)])])) : createCommentVNode("", !0), entryOptions.value.blockType === "timeline" ? (openBlock(), createElementBlock("div", formGroupProps_4, [renderCache[26] || (renderCache[26] = createElementVNode("label", {
        class: "form-label"
      }, "时间线项目", -1)), createElementVNode("div", timelineItemsProps, [(openBlock(!0), createElementBlock(Fragment, null, renderList(entryOptions.value.content.items, (entry_5, renderCache_7) => (openBlock(), createElementBlock("div", {
        key: renderCache_7,
        class: "timeline-item-form"
      }, [createElementVNode("div", timelineItemHeaderProps, [createElementVNode("span", itemNumberProps, toDisplayString(renderCache_7 + 1), 1), createElementVNode("button", {
        class: "remove-item-btn",
        onClick: input_23 => helperFn7(renderCache_7)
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
      })], -1)]))], 8, clickProps_6)]), withDirectives(createElementVNode("input", {
        "onUpdate:modelValue": input_24 => entry_5.time = input_24,
        type: "text",
        class: "form-input",
        placeholder: "时间（如：2024年1月）"
      }, null, 8, updatemodelValueProps_2), [[vModelText, entry_5.time]]), withDirectives(createElementVNode("input", {
        "onUpdate:modelValue": input_25 => entry_5.title = input_25,
        type: "text",
        class: "form-input",
        placeholder: "标题"
      }, null, 8, updatemodelValueProps_3), [[vModelText, entry_5.title]]), withDirectives(createElementVNode("textarea", {
        "onUpdate:modelValue": input_26 => entry_5.description = input_26,
        class: "form-textarea",
        placeholder: "描述（可选）",
        rows: "2"
      }, null, 8, updatemodelValueProps_4), [[vModelText, entry_5.description]])]))), 128))]), createElementVNode("button", {
        class: "add-item-btn",
        onClick: onClick_3
      }, " + 添加时间点 ")])) : createCommentVNode("", !0), entryOptions.value.blockType === "link" ? (openBlock(), createElementBlock("div", formGroupProps_5, [renderCache[28] || (renderCache[28] = createElementVNode("label", {
        class: "form-label"
      }, "链接列表", -1)), createElementVNode("div", linkItemsProps, [(openBlock(!0), createElementBlock(Fragment, null, renderList(entryOptions.value.content.links, (entry_6, renderCache_8) => (openBlock(), createElementBlock("div", {
        key: renderCache_8,
        class: "link-item-form"
      }, [createElementVNode("div", linkItemHeaderProps, [createElementVNode("span", itemNumberProps_2, toDisplayString(renderCache_8 + 1), 1), createElementVNode("button", {
        class: "remove-item-btn",
        onClick: input_27 => helperFn9(renderCache_8)
      }, [...(renderCache[27] || (renderCache[27] = [createElementVNode("svg", {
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
      })], -1)]))], 8, clickProps_7)]), withDirectives(createElementVNode("input", {
        "onUpdate:modelValue": input_28 => entry_6.url = input_28,
        type: "url",
        class: "form-input",
        placeholder: "链接地址（https://...）"
      }, null, 8, updatemodelValueProps_5), [[vModelText, entry_6.url]]), withDirectives(createElementVNode("input", {
        "onUpdate:modelValue": input_29 => entry_6.title = input_29,
        type: "text",
        class: "form-input",
        placeholder: "链接标题"
      }, null, 8, updatemodelValueProps_6), [[vModelText, entry_6.title]]), withDirectives(createElementVNode("input", {
        "onUpdate:modelValue": input_30 => entry_6.description = input_30,
        type: "text",
        class: "form-input",
        placeholder: "描述（可选）"
      }, null, 8, updatemodelValueProps_7), [[vModelText, entry_6.description]])]))), 128))]), createElementVNode("button", {
        class: "add-item-btn",
        onClick: onClick_4
      }, " + 添加链接 ")])) : createCommentVNode("", !0), createElementVNode("div", modalActionsProps, [createElementVNode("button", {
        class: "modal-btn cancel",
        onClick: onClick_2,
        disabled: disabledFilter.value
      }, " 取消 ", 8, disabledProps_2), createElementVNode("button", {
        class: "modal-btn confirm",
        onClick: onClick_6,
        disabled: disabledFilter.value
      }, toDisplayString(disabledFilter.value ? "保存中..." : "保存"), 9, disabledProps_3)])])])) : createCommentVNode("", !0), isNumValue_6.value ? (openBlock(), createElementBlock("div", {
        key: 1,
        class: "modal-overlay",
        onClick: withModifiers(onClick_8, ["self"])
      }, [createElementVNode("div", modalContentProps_2, [renderCache[29] || (renderCache[29] = createElementVNode("h3", {
        class: "modal-title"
      }, "确认删除", -1)), renderCache[30] || (renderCache[30] = createElementVNode("p", {
        class: "modal-desc"
      }, " 确定要删除这个内容模块吗？此操作不可撤销。 ", -1)), createElementVNode("div", modalActionsProps_2, [createElementVNode("button", {
        class: "modal-btn cancel",
        onClick: onClick_8,
        disabled: disabledFilter_3.value
      }, " 取消 ", 8, disabledProps_4), createElementVNode("button", {
        class: "modal-btn confirm danger",
        onClick: onClick_7,
        disabled: disabledFilter_3.value
      }, toDisplayString(disabledFilter_3.value ? "删除中..." : "确认删除"), 9, disabledProps_5)])])])) : createCommentVNode("", !0)]));
    }
  }),
  ol = applyScopeId(Kt, [["__scopeId", "data-v-2c0321e2"]]);

export { ol }
export default ol
</script>
