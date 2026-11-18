<script>
/**
 * MuseumTagsPage —— 逆向还原组件
 * 来源 chunk: MuseumTagsPage-aLAnppzC.js
 * 路由: /admin/museum/tags   name=admin-museum-tags   层级=3   需登录=是
 * 职责: 标签管理
 * 说明: 保留原编译后的 render 函数（真实 Vue3 运行时 API 调用）。
 *       转写为 template 风险极高且无法保证与原始 DOM/动画 100% 一致，
 *       故按还原规范保留 render 并标注；setup 业务逻辑为原产物逐句还原。
 */
/*!
 * 页面模块：标签管理（MuseumTagsPage）
 * 路由：/admin/museum/tags   name=admin-museum-tags   层级=3   需登录=是
 * 功能：登录后的「标签管理」页面，承载该业务模块的视图与交互逻辑。
 * 来源：assets/MuseumTagsPage-aLAnppzC.js    站点：https://xmyzstudent.com/    日期：2026-07-21
 */
/* 导入：应用入口模块 —— Vue 运行时渲染辅助 / 全局状态(useUserStore) / 路由(useRouter) / Toast(useToast) 等 */
import { defineComponent, useUserStore, ref, watch, computed, onMounted, useToast, useRouter, createElementBlock, createVNode, createElementVNode, createCommentVNode, createTextVNode, Fragment, normalizeClass, toDisplayString, renderList, withModifiers, withDirectives, vModelText, resolveComponentLoose, openBlock, nextTick, applyScopeId } from "@/shared/runtime";
/* 导入：本地模块 museum-BDeGDA-n（站点内功能模块） */
import { getAdminMuseumTags as getAdminMuseumTags, updateAdminMuseumTags as updateAdminMuseumTags, createAdminMuseumTags as createAdminMuseumTags, deleteAdminMuseumTags as deleteAdminMuseumTags, toggleStatusAdminMuseumTags as toggleStatusAdminMuseumTags } from "@/api/museum";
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
  tagsListProps = {
    key: 1,
    class: "tags-list"
  },
  clickProps = ["onClick"],
  tagInfoProps = {
    class: "tag-info"
  },
  tagHeaderProps = {
    class: "tag-header"
  },
  tagNameProps = {
    class: "tag-name"
  },
  tagMetaProps = {
    class: "tag-meta"
  },
  metaItemProps = {
    key: 0,
    class: "meta-item"
  },
  metaItemProps_2 = {
    class: "meta-item"
  },
  metaItemProps_3 = {
    class: "meta-item"
  },
  tagActionsProps = {
    class: "tag-actions"
  },
  clickProps_2 = ["onClick"],
  clickProps_3 = ["onClick"],
  modalContentProps = {
    class: "modal-content"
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
  colorPickerProps = {
    class: "color-picker"
  },
  presetColorsProps = {
    class: "preset-colors"
  },
  clickProps_4 = ["onClick"],
  formGroupProps_3 = {
    class: "form-group"
  },
  formGroupProps_4 = {
    class: "form-group"
  },
  modalActionsProps = {
    class: "modal-actions"
  },
  disabledProps = ["disabled"],
  disabledProps_2 = ["disabled"],
  modalContentProps_2 = {
    class: "modal-content"
  },
  modalDescProps = {
    class: "modal-desc"
  },
  modalActionsProps_2 = {
    class: "modal-actions"
  },
  disabledProps_3 = ["disabled"],
  disabledProps_4 = ["disabled"],
  Ke = defineComponent({
    __name: "MuseumTagsPage",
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
        colorOptions = ref({
          name: "",
          color: "#6366f1",
          icon: "",
          sortOrder: 0
        }),
        list2 = ["#ef4444", "#f97316", "#f59e0b", "#eab308", "#84cc16", "#22c55e", "#10b981", "#14b8a6", "#06b6d4", "#0ea5e9", "#3b82f6", "#6366f1", "#8b5cf6", "#a855f7", "#d946ef", "#ec4899"],
        computedState = computed(() => {
          if (refVal3.value === "all") return refVal2.value;
          const numValue = refVal3.value === "enabled" ? 1 : 0;
          return refVal2.value.filter(item => item.status === numValue);
        });
      async function helperFn0() {
        try {
          const adminMuseumTagsResponse = await getAdminMuseumTags();
          refVal2.value = adminMuseumTagsResponse;
        } catch {
          useToast1.error("获取标签列表失败");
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
      async function helperFn2(event_2, extra_2) {
        extra_2.stopPropagation();
        try {
          const statusAdminMuseumTagsResponse = await toggleStatusAdminMuseumTags(event_2.id),
            matchedIndex_3 = refVal2.value.findIndex(item_2 => item_2.id === event_2.id);
          matchedIndex_3 !== -1 && (refVal2.value[matchedIndex_3] = statusAdminMuseumTagsResponse), useToast1.success(statusAdminMuseumTagsResponse.status === 1 ? "已启用" : "已禁用");
        } catch {
          useToast1.error("操作失败");
        }
      }
      function onClick_2() {
        isNumValue_6.value = !1, refVal12.value = null, colorOptions.value = {
          name: "",
          color: "#6366f1",
          icon: "",
          sortOrder: refVal2.value.length
        }, isNumValue_5.value = !0;
      }
      function helperFn4(color_2, extra_3) {
        isNumValue_6.value = !0, refVal12.value = color_2, colorOptions.value = {
          name: color_2.name,
          color: color_2.color,
          icon: color_2.icon || "",
          sortOrder: color_2.sortOrder
        }, isNumValue_5.value = !0;
      }
      function onClick_3() {
        isNumValue_5.value = !1, refVal12.value = null;
      }
      async function onClick_4() {
        if (!colorOptions.value.name.trim()) {
          useToast1.error("请输入标签名称");
          return;
        }
        disabledFilter_2.value = !0;
        try {
          if (isNumValue_6.value && refVal12.value) {
            const adminMuseumTagsResponse_2 = await updateAdminMuseumTags(refVal12.value.id, colorOptions.value),
              matchedIndex_4 = refVal2.value.findIndex(item_3 => item_3.id === refVal12.value.id);
            matchedIndex_4 !== -1 && (refVal2.value[matchedIndex_4] = adminMuseumTagsResponse_2), useToast1.success("更新成功");
          } else {
            const adminMuseumTagsResponse_3 = await createAdminMuseumTags(colorOptions.value);
            refVal2.value.push(adminMuseumTagsResponse_3), useToast1.success("创建成功");
          }
          onClick_3();
        } catch {
          useToast1.error(isNumValue_6.value ? "更新失败" : "创建失败");
        } finally {
          disabledFilter_2.value = !1;
        }
      }
      function helperFn7(event_3, extra_4) {
        extra_4.stopPropagation(), refVal7.value = event_3, isNumValue_3.value = !0;
      }
      async function onClick_5() {
        if (refVal7.value) {
          disabledFilter.value = !0;
          try {
            await deleteAdminMuseumTags(refVal7.value.id), refVal2.value = refVal2.value.filter(item_4 => item_4.id !== refVal7.value.id), useToast1.success("删除成功"), isNumValue_3.value = !1, refVal7.value = null;
          } catch {
            useToast1.error("删除失败");
          } finally {
            disabledFilter.value = !1;
          }
        }
      }
      function onClick_6() {
        isNumValue_3.value = !1, refVal7.value = null;
      }
      return onMounted(() => {
        if (!useUserStore1.isLoggedIn || !useUserStore1.canManageMuseum) {
          useToast1.error("无权访问此页面"), useRouter1.push("/");
          return;
        }
        helperFn0();
      }), /* 渲染函数：构建组件模板 DOM 结构 */(item_5, renderCache) => (openBlock(), createElementBlock("div", pageContainerProps, [createVNode(PageHeader, {
        "back-to": "/admin/museum"
      }), createElementVNode("main", pageContentProps, [createElementVNode("div", contentContainerProps, [createElementVNode("div", breadcrumbWrapperProps, [createVNode(PageBreadcrumb)]), createElementVNode("div", {
        class: "page-header-section"
      }, [createElementVNode("div", {
        class: "header-main"
      }, [renderCache[8] || (renderCache[8] = createElementVNode("div", {
        class: "header-text"
      }, [createElementVNode("h1", {
        class: "page-title"
      }, "标签管理"), createElementVNode("p", {
        class: "page-subtitle"
      }, "管理活动分类标签")], -1)), createElementVNode("div", {
        class: "header-actions"
      }, [createElementVNode("button", {
        class: "action-button primary",
        onClick: onClick_2
      }, [...(renderCache[7] || (renderCache[7] = [createElementVNode("svg", {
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
      })], -1), createTextVNode(" 添加标签 ", -1)]))])])])]), isNumValue.value ? (openBlock(), createElementBlock("div", loadingContainerProps, [...(renderCache[9] || (renderCache[9] = [createElementVNode("div", {
        class: "loading-spinner"
      }, null, -1), createElementVNode("p", null, "加载中...", -1)]))])) : (openBlock(), createElementBlock(Fragment, {
        key: 1
      }, [createElementVNode("div", statusTabsProps, [createElementVNode("button", {
        class: normalizeClass(["status-tab", {
          active: refVal3.value === "all"
        }]),
        onClick: renderCache[0] || (renderCache[0] = input_7 => refVal3.value = "all")
      }, " 全部 ", 2), createElementVNode("button", {
        class: normalizeClass(["status-tab", {
          active: refVal3.value === "enabled"
        }]),
        onClick: renderCache[1] || (renderCache[1] = input_8 => refVal3.value = "enabled")
      }, " 已启用 ", 2), createElementVNode("button", {
        class: normalizeClass(["status-tab", {
          active: refVal3.value === "disabled"
        }]),
        onClick: renderCache[2] || (renderCache[2] = input_9 => refVal3.value = "disabled")
      }, " 已禁用 ", 2)]), createElementVNode("div", {
        class: normalizeClass(["content-slide-wrapper", {
          "slide-left": isNumValue_2.value && refVal4.value === "left",
          "slide-right": isNumValue_2.value && refVal4.value === "right"
        }])
      }, [computedState.value.length === 0 ? (openBlock(), createElementBlock("div", emptyContainerProps, [renderCache[10] || (renderCache[10] = createElementVNode("div", {
        class: "empty-icon"
      }, [createElementVNode("svg", {
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        "stroke-width": "1.5"
      }, [createElementVNode("path", {
        d: "M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"
      }), createElementVNode("line", {
        x1: "7",
        y1: "7",
        x2: "7.01",
        y2: "7"
      })])], -1)), createElementVNode("h2", null, toDisplayString(refVal3.value === "all" ? "暂无标签" : "暂无相关标签"), 1), createElementVNode("p", null, toDisplayString(refVal3.value === "all" ? "还没有添加任何标签" : "没有找到该状态的标签"), 1), refVal3.value === "all" ? (openBlock(), createElementBlock("button", {
        key: 0,
        class: "empty-action-btn",
        onClick: onClick_2
      }, " 添加第一个标签 ")) : createCommentVNode("", !0)])) : (openBlock(), createElementBlock("div", tagsListProps, [(openBlock(!0), createElementBlock(Fragment, null, renderList(computedState.value, color_3 => (openBlock(), createElementBlock("div", {
        key: color_3.id,
        class: "tag-card",
        onClick: input_10 => helperFn4(color_3)
      }, [createElementVNode("div", {
        class: "tag-color",
        style: resolveComponentLoose({
          backgroundColor: color_3.color
        })
      }, null, 4), createElementVNode("div", tagInfoProps, [createElementVNode("div", tagHeaderProps, [createElementVNode("h3", tagNameProps, toDisplayString(color_3.name), 1), createElementVNode("span", {
        class: normalizeClass(["status-badge", checkCondition(color_3.status).class])
      }, toDisplayString(checkCondition(color_3.status).label), 3)]), createElementVNode("div", tagMetaProps, [color_3.icon ? (openBlock(), createElementBlock("span", metaItemProps, "图标: " + toDisplayString(color_3.icon), 1)) : createCommentVNode("", !0), createElementVNode("span", metaItemProps_2, "排序: " + toDisplayString(color_3.sortOrder), 1), createElementVNode("span", metaItemProps_3, "活动数: " + toDisplayString(color_3.eventCount), 1)])]), createElementVNode("div", tagActionsProps, [createElementVNode("button", {
        class: normalizeClass(["action-btn", color_3.status === 1 ? "disable" : "enable"]),
        onClick: input_11 => helperFn2(color_3, input_11)
      }, toDisplayString(color_3.status === 1 ? "禁用" : "启用"), 11, clickProps_2), createElementVNode("button", {
        class: "action-btn delete",
        onClick: input_12 => helperFn7(color_3, input_12)
      }, " 删除 ", 8, clickProps_3), renderCache[11] || (renderCache[11] = createElementVNode("div", {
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
        onClick: withModifiers(onClick_3, ["self"])
      }, [createElementVNode("div", modalContentProps, [createElementVNode("h3", modalTitleProps, toDisplayString(isNumValue_6.value ? "编辑标签" : "添加标签"), 1), createElementVNode("div", formGroupProps, [renderCache[12] || (renderCache[12] = createElementVNode("label", {
        class: "form-label"
      }, [createTextVNode(" 标签名称 "), createElementVNode("span", {
        class: "required"
      }, "*")], -1)), withDirectives(createElementVNode("input", {
        "onUpdate:modelValue": renderCache[3] || (renderCache[3] = input_13 => colorOptions.value.name = input_13),
        type: "text",
        class: "form-input",
        placeholder: "请输入标签名称",
        maxlength: "20"
      }, null, 512), [[vModelText, colorOptions.value.name]])]), createElementVNode("div", formGroupProps_2, [renderCache[13] || (renderCache[13] = createElementVNode("label", {
        class: "form-label"
      }, "标签颜色", -1)), createElementVNode("div", colorPickerProps, [createElementVNode("div", {
        class: "color-preview",
        style: resolveComponentLoose({
          backgroundColor: colorOptions.value.color
        })
      }, null, 4), withDirectives(createElementVNode("input", {
        "onUpdate:modelValue": renderCache[4] || (renderCache[4] = input_14 => colorOptions.value.color = input_14),
        type: "text",
        class: "form-input color-input",
        placeholder: "#6366f1"
      }, null, 512), [[vModelText, colorOptions.value.color]])]), createElementVNode("div", presetColorsProps, [(openBlock(), createElementBlock(Fragment, null, renderList(list2, listItem => createElementVNode("button", {
        key: listItem,
        class: normalizeClass(["preset-color", {
          active: colorOptions.value.color === listItem
        }]),
        style: resolveComponentLoose({
          backgroundColor: listItem
        }),
        onClick: input_15 => colorOptions.value.color = listItem
      }, null, 14, clickProps_4)), 64))])]), createElementVNode("div", formGroupProps_3, [renderCache[14] || (renderCache[14] = createElementVNode("label", {
        class: "form-label"
      }, "图标名称", -1)), withDirectives(createElementVNode("input", {
        "onUpdate:modelValue": renderCache[5] || (renderCache[5] = input_16 => colorOptions.value.icon = input_16),
        type: "text",
        class: "form-input",
        placeholder: "如: music, trophy, star"
      }, null, 512), [[vModelText, colorOptions.value.icon]])]), createElementVNode("div", formGroupProps_4, [renderCache[15] || (renderCache[15] = createElementVNode("label", {
        class: "form-label"
      }, "排序", -1)), withDirectives(createElementVNode("input", {
        "onUpdate:modelValue": renderCache[6] || (renderCache[6] = input_17 => colorOptions.value.sortOrder = input_17),
        type: "number",
        class: "form-input",
        placeholder: "0",
        min: "0"
      }, null, 512), [[vModelText, colorOptions.value.sortOrder, void 0, {
        number: !0
      }]])]), createElementVNode("div", modalActionsProps, [createElementVNode("button", {
        class: "modal-btn cancel",
        onClick: onClick_3,
        disabled: disabledFilter_2.value
      }, " 取消 ", 8, disabledProps), createElementVNode("button", {
        class: "modal-btn confirm",
        onClick: onClick_4,
        disabled: disabledFilter_2.value
      }, toDisplayString(disabledFilter_2.value ? "保存中..." : "保存"), 9, disabledProps_2)])])])) : createCommentVNode("", !0), isNumValue_3.value ? (openBlock(), createElementBlock("div", {
        key: 1,
        class: "modal-overlay",
        onClick: withModifiers(onClick_6, ["self"])
      }, [createElementVNode("div", modalContentProps_2, [renderCache[16] || (renderCache[16] = createElementVNode("h3", {
        class: "modal-title"
      }, "确认删除", -1)), createElementVNode("p", modalDescProps, ' 确定要删除标签"' + toDisplayString(refVal7.value?.name) + '"吗？此操作不可撤销。 ', 1), createElementVNode("div", modalActionsProps_2, [createElementVNode("button", {
        class: "modal-btn cancel",
        onClick: onClick_6,
        disabled: disabledFilter.value
      }, " 取消 ", 8, disabledProps_3), createElementVNode("button", {
        class: "modal-btn confirm danger",
        onClick: onClick_5,
        disabled: disabledFilter.value
      }, toDisplayString(disabledFilter.value ? "删除中..." : "确认删除"), 9, disabledProps_4)])])])) : createCommentVNode("", !0)]));
    }
  }),
  ss = applyScopeId(Ke, [["__scopeId", "data-v-b5f9ccb3"]]);

export { ss }
export default ss
</script>
