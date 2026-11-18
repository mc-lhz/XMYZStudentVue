<script>
/**
 * MuseumEventEditPage —— 逆向还原组件
 * 来源 chunk: MuseumEventEditPage-CFVVmsbA.js
 * 路由: /admin/museum/events/create   name=admin-museum-event-create   层级=4   需登录=是
 * 职责: 创建活动
 * 说明: 保留原编译后的 render 函数（真实 Vue3 运行时 API 调用）。
 *       转写为 template 风险极高且无法保证与原始 DOM/动画 100% 一致，
 *       故按还原规范保留 render 并标注；setup 业务逻辑为原产物逐句还原。
 */
/*!
 * 页面模块：创建活动（MuseumEventEditPage）
 * 路由：/admin/museum/events/create   name=admin-museum-event-create   层级=4   需登录=是
 * 功能：登录后的「创建活动」页面，承载该业务模块的视图与交互逻辑。
 * 来源：assets/MuseumEventEditPage-CFVVmsbA.js    站点：https://xmyzstudent.com/    日期：2026-07-21
 */
/* 导入：应用入口模块 —— Vue 运行时渲染辅助 / 全局状态(useUserStore) / 路由(useRouter) / Toast(useToast) 等 */
import { defineComponent, useUserStore, computed, useRoute, ref, onMounted, useToast, useRouter, createElementBlock, createVNode, createElementVNode, toDisplayString, withDirectives, createTextVNode, vModelText, normalizeClass, Fragment, createStaticVNode, renderList, resolveComponentLoose, openBlock, applyScopeId } from "@/shared/runtime";
/* 导入：本地模块 museum-BDeGDA-n（站点内功能模块） */
import { getAdminMuseumTags, getAdminMuseumEventsById, updateAdminMuseumEvents, createAdminMuseumEvents } from "@/api/museum";
/* 导入：本地模块 file（站点内功能模块） */
import { uploadFiles } from "@/api/file";
/* 导入：通用组件 —— 页面公共头部组件 */
import { PageHeader } from "@/components/PageHeader.vue";
/* 导入：通用组件 —— 页面公共底部组件 */
import { PageFooter } from "@/components/PageFooter.vue";
/* 导入：通用组件 —— 面包屑导航组件 */
import { PageBreadcrumb } from "@/components/PageBreadcrumb.vue";
/* 模板属性配置：page-container */
const MuseumEventEditPageConfig = {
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
  pageTitleProps = {
    class: "page-title"
  },
  pageSubtitleProps = {
    class: "page-subtitle"
  },
  loadingContainerProps = {
    key: 0,
    class: "loading-container"
  },
  formSectionProps = {
    key: 1,
    class: "form-section"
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
  formGroupProps_5 = {
    class: "form-group"
  },
  formGroupProps_6 = {
    class: "form-group"
  },
  formGroupProps_7 = {
    class: "form-group"
  },
  formGroupProps_8 = {
    class: "form-group"
  },
  tagsSelectProps = {
    class: "tags-select"
  },
  clickProps = ["onClick"],
  formActionsProps = {
    class: "form-actions"
  },
  disabledProps_3 = ["disabled"],
  Ve = defineComponent({
    __name: "MuseumEventEditPage",
    setup(event) {
      const useRouter1 = useRouter(),
        route = useRoute(),
        useUserStore1 = useUserStore(),
        useToast1 = useToast(),
        computedState = computed(() => route.params.id && route.params.id !== "create"),
        computedState_2 = computed(() => computedState.value ? Number(route.params.id) : null),
        isNumValue = ref(!0),
        disabledFilter = ref(!1),
        adminMuseumTagsResponse = ref([]),
        entryOptions = ref({
          title: "",
          subtitle: "",
          description: "",
          coverUrl: "",
          startDate: "",
          endDate: "",
          location: "",
          tagIds: []
        }),
        refVal5 = ref(null),
        disabledFilter_2 = ref(!1);
      async function helperFn0() {
        try {
          adminMuseumTagsResponse.value = await getAdminMuseumTags({
            status: 1
          });
        } catch (value) {
          console.error("Failed to load tags:", value);
        }
      }
      async function buildList() {
        if (!computedState_2.value) {
          isNumValue.value = !1;
          return;
        }
        try {
          const adminMuseumEventsByIdResponse = await getAdminMuseumEventsById(computedState_2.value);
          entryOptions.value = {
            title: adminMuseumEventsByIdResponse.title,
            subtitle: adminMuseumEventsByIdResponse.subtitle || "",
            description: adminMuseumEventsByIdResponse.description || "",
            coverUrl: adminMuseumEventsByIdResponse.coverUrl || "",
            startDate: adminMuseumEventsByIdResponse.startDate,
            endDate: adminMuseumEventsByIdResponse.endDate || "",
            location: adminMuseumEventsByIdResponse.location || "",
            tagIds: adminMuseumEventsByIdResponse.tags?.map(item => item.id) || []
          };
        } catch {
          useToast1.error("获取活动详情失败"), useRouter1.push("/admin/museum/events");
        } finally {
          isNumValue.value = !1;
        }
      }
      function onClick_2() {
        refVal5.value?.click();
      }
      async function onChange_2(target_2) {
        const target = target_2.target,
          localValue_4 = target.files?.[0];
        if (localValue_4) {
          if (!localValue_4.type.startsWith("image/")) {
            useToast1.error("请选择图片文件");
            return;
          }
          if (localValue_4.size > 20 * 1024 * 1024) {
            useToast1.error("图片大小不能超过 20MB");
            return;
          }
          disabledFilter_2.value = !0;
          try {
            const filesResponse = await uploadFiles(localValue_4, "museum");
            entryOptions.value.coverUrl = filesResponse.data.data.fileUrl, useToast1.success("图片上传成功");
          } catch {
            useToast1.error("图片上传失败");
          } finally {
            disabledFilter_2.value = !1, target.value = "";
          }
        }
      }
      function onClick_3() {
        entryOptions.value.coverUrl = "";
      }
      function buildList_2(input_4) {
        (entryOptions.value.tagIds?.indexOf(input_4) ?? -1) === -1 ? entryOptions.value.tagIds = [...(entryOptions.value.tagIds || []), input_4] : entryOptions.value.tagIds = entryOptions.value.tagIds?.filter(input_5 => input_5 !== input_4) || [];
      }
      async function onClick_4() {
        if (!entryOptions.value.title.trim()) {
          useToast1.error("请输入活动标题");
          return;
        }
        if (!entryOptions.value.startDate) {
          useToast1.error("请选择活动开始日期");
          return;
        }
        disabledFilter.value = !0;
        try {
          if (computedState.value && computedState_2.value) await updateAdminMuseumEvents(computedState_2.value, entryOptions.value), useToast1.success("更新成功"), useRouter1.push("/admin/museum/events");else {
            const adminMuseumEventsResponse = await createAdminMuseumEvents(entryOptions.value);
            useToast1.success("创建成功"), useRouter1.replace(`/admin/museum/events/${adminMuseumEventsResponse.id}/content`);
          }
        } catch {
          useToast1.error(computedState.value ? "更新失败" : "创建失败");
        } finally {
          disabledFilter.value = !1;
        }
      }
      return onMounted(() => {
        if (!useUserStore1.isLoggedIn || !useUserStore1.canManageMuseum) {
          useToast1.error("无权访问此页面"), useRouter1.push("/");
          return;
        }
        helperFn0(), buildList();
      }), /* 渲染函数：构建组件模板 DOM 结构 */(renderContext, renderCache) => (openBlock(), createElementBlock("div", MuseumEventEditPageConfig, [createVNode(PageHeader, {
        "back-to": (computedState.value, "/admin/museum/events")
      }, null, 8, ["back-to"]), createElementVNode("main", pageContentProps, [createElementVNode("div", contentContainerProps, [createElementVNode("div", breadcrumbWrapperProps, [createVNode(PageBreadcrumb)]), createElementVNode("div", pageHeaderSectionProps, [createElementVNode("div", headerMainProps, [createElementVNode("div", headerTextProps, [createElementVNode("h1", pageTitleProps, toDisplayString(computedState.value ? "编辑活动" : "创建活动"), 1), createElementVNode("p", pageSubtitleProps, toDisplayString(computedState.value ? "修改活动基本信息" : "填写活动基本信息"), 1)])])]), isNumValue.value ? (openBlock(), createElementBlock("div", loadingContainerProps, [...(renderCache[6] || (renderCache[6] = [createElementVNode("div", {
        class: "loading-spinner"
      }, null, -1), createElementVNode("p", null, "加载中...", -1)]))])) : (openBlock(), createElementBlock("div", formSectionProps, [renderCache[17] || (renderCache[17] = createElementVNode("h2", {
        class: "section-title"
      }, "基本信息", -1)), createElementVNode("div", formGroupProps, [renderCache[7] || (renderCache[7] = createElementVNode("label", {
        class: "form-label"
      }, [createTextVNode(" 活动标题 "), createElementVNode("span", {
        class: "required"
      }, "*")], -1)), withDirectives(createElementVNode("input", {
        "onUpdate:modelValue": renderCache[0] || (renderCache[0] = input_6 => entryOptions.value.title = input_6),
        type: "text",
        class: "form-input",
        placeholder: "请输入活动标题",
        maxlength: "100"
      }, null, 512), [[vModelText, entryOptions.value.title]])]), createElementVNode("div", formGroupProps_2, [renderCache[8] || (renderCache[8] = createElementVNode("label", {
        class: "form-label"
      }, "副标题", -1)), withDirectives(createElementVNode("input", {
        "onUpdate:modelValue": renderCache[1] || (renderCache[1] = input_7 => entryOptions.value.subtitle = input_7),
        type: "text",
        class: "form-input",
        placeholder: "请输入副标题（可选）",
        maxlength: "200"
      }, null, 512), [[vModelText, entryOptions.value.subtitle]])]), createElementVNode("div", formGroupProps_3, [renderCache[9] || (renderCache[9] = createElementVNode("label", {
        class: "form-label"
      }, "活动描述", -1)), withDirectives(createElementVNode("textarea", {
        "onUpdate:modelValue": renderCache[2] || (renderCache[2] = input_8 => entryOptions.value.description = input_8),
        class: "form-textarea",
        placeholder: "请输入活动描述（可选）",
        rows: "3"
      }, null, 512), [[vModelText, entryOptions.value.description]])]), createElementVNode("div", formGroupProps_4, [renderCache[12] || (renderCache[12] = createElementVNode("label", {
        class: "form-label"
      }, "封面图片", -1)), createElementVNode("input", {
        ref_key: "fileInputRef",
        ref: refVal5,
        type: "file",
        accept: "image/*",
        class: "file-input-hidden",
        onChange: onChange_2
      }, null, 544), entryOptions.value.coverUrl ? (openBlock(), createElementBlock("div", uploadedImageWrapperProps, [createElementVNode("img", {
        src: entryOptions.value.coverUrl,
        alt: "封面预览",
        class: "uploaded-image"
      }, null, 8, srcProps), createElementVNode("div", imageActionsProps, [createElementVNode("button", {
        type: "button",
        class: "image-action-btn replace",
        onClick: onClick_2,
        disabled: disabledFilter_2.value
      }, " 更换 ", 8, disabledProps), createElementVNode("button", {
        type: "button",
        class: "image-action-btn remove",
        onClick: onClick_3,
        disabled: disabledFilter_2.value
      }, " 移除 ", 8, disabledProps_2)])])) : (openBlock(), createElementBlock("div", {
        key: 1,
        class: normalizeClass(["upload-area", {
          uploading: disabledFilter_2.value
        }]),
        onClick: onClick_2
      }, [disabledFilter_2.value ? (openBlock(), createElementBlock("div", uploadLoadingProps, [...(renderCache[10] || (renderCache[10] = [createElementVNode("div", {
        class: "upload-spinner"
      }, null, -1), createElementVNode("span", null, "上传中...", -1)]))])) : (openBlock(), createElementBlock(Fragment, {
        key: 1
      }, [renderCache[11] || (renderCache[11] = createStaticVNode('<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" data-v-07650535><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" data-v-07650535></path><polyline points="17 8 12 3 7 8" data-v-07650535></polyline><line x1="12" y1="3" x2="12" y2="15" data-v-07650535></line></svg><span class="upload-text" data-v-07650535>点击上传封面图片</span><span class="upload-hint" data-v-07650535>建议尺寸 16:9，不超过 20MB</span>', 3))], 64))], 2))]), createElementVNode("div", formRowProps, [createElementVNode("div", formGroupProps_5, [renderCache[13] || (renderCache[13] = createElementVNode("label", {
        class: "form-label"
      }, [createTextVNode(" 开始日期 "), createElementVNode("span", {
        class: "required"
      }, "*")], -1)), withDirectives(createElementVNode("input", {
        "onUpdate:modelValue": renderCache[3] || (renderCache[3] = input_9 => entryOptions.value.startDate = input_9),
        type: "date",
        class: "form-input"
      }, null, 512), [[vModelText, entryOptions.value.startDate]])]), createElementVNode("div", formGroupProps_6, [renderCache[14] || (renderCache[14] = createElementVNode("label", {
        class: "form-label"
      }, "结束日期", -1)), withDirectives(createElementVNode("input", {
        "onUpdate:modelValue": renderCache[4] || (renderCache[4] = input_10 => entryOptions.value.endDate = input_10),
        type: "date",
        class: "form-input"
      }, null, 512), [[vModelText, entryOptions.value.endDate]])])]), createElementVNode("div", formGroupProps_7, [renderCache[15] || (renderCache[15] = createElementVNode("label", {
        class: "form-label"
      }, "活动地点", -1)), withDirectives(createElementVNode("input", {
        "onUpdate:modelValue": renderCache[5] || (renderCache[5] = input_11 => entryOptions.value.location = input_11),
        type: "text",
        class: "form-input",
        placeholder: "请输入活动地点（可选）"
      }, null, 512), [[vModelText, entryOptions.value.location]])]), createElementVNode("div", formGroupProps_8, [renderCache[16] || (renderCache[16] = createElementVNode("label", {
        class: "form-label"
      }, "标签", -1)), createElementVNode("div", tagsSelectProps, [(openBlock(!0), createElementBlock(Fragment, null, renderList(adminMuseumTagsResponse.value, color_2 => (openBlock(), createElementBlock("button", {
        key: color_2.id,
        class: normalizeClass(["tag-option", {
          active: entryOptions.value.tagIds?.includes(color_2.id)
        }]),
        style: resolveComponentLoose({
          "--tag-color": color_2.color,
          backgroundColor: entryOptions.value.tagIds?.includes(color_2.id) ? color_2.color + "20" : void 0,
          borderColor: entryOptions.value.tagIds?.includes(color_2.id) ? color_2.color : void 0,
          color: entryOptions.value.tagIds?.includes(color_2.id) ? color_2.color : void 0
        }),
        onClick: item_2 => buildList_2(color_2.id)
      }, toDisplayString(color_2.name), 15, clickProps))), 128))])]), createElementVNode("div", formActionsProps, [createElementVNode("button", {
        class: "save-btn",
        onClick: onClick_4,
        disabled: disabledFilter.value
      }, toDisplayString(disabledFilter.value ? "保存中..." : computedState.value ? "保存修改" : "创建活动"), 9, disabledProps_3)])]))])]), createVNode(PageFooter)]));
    }
  }),
  ze = applyScopeId(Ve, [["__scopeId", "data-v-07650535"]]);

export { ze }
export default ze
</script>
