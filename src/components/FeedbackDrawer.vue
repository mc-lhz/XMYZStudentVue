<script>
/**
 * FeedbackDrawer —— 逆向还原组件
 * 来源 chunk: FeedbackDrawer-BX330nGh.js
 * 职责: FeedbackDrawer
 * 说明: 保留原编译后的 render 函数（真实 Vue3 运行时 API 调用）。
 *       转写为 template 风险极高且无法保证与原始 DOM/动画 100% 一致，
 *       故按还原规范保留 render 并标注；setup 业务逻辑为原产物逐句还原。
 */
/*!
 * 模块：FeedbackDrawer（FeedbackDrawer-BX330nGh.js）
 * 角色：站点内的功能模块，参与前端业务组装。
 * 来源：assets/FeedbackDrawer-BX330nGh.js    站点：https://xmyzstudent.com/    日期：2026-07-21
 */
/* 导入：应用入口模块 —— Vue 运行时渲染辅助 / 全局状态(useUserStore) / 路由(useRouter) / Toast(useToast) 等 */
import { defineComponent, useUserStore, ref, computed, watch, createBlock, createVNode, Transition, withCtx, Teleport, createElementBlock, createCommentVNode, createElementVNode, toDisplayString, Fragment, createTextVNode, normalizeClass, withModifiers, withDirectives, vModelText, TransitionGroup, renderList, nextTick, useToast, openBlock, applyScopeId } from "@/shared/runtime";
/* 导入：通用组件 —— 评分控件组件（星级/评分） */
import { batchRatingItemsRatingCommunityContributions as batchRatingItemsRatingCommunityContributions, createRatingCommunityContributions as createRatingCommunityContributions_2, createRatingCommunityContributions } from "@/api/rating";
const drawerHeaderProps = {
    class: "drawer-header"
  },
  drawerHeaderContentProps = {
    class: "drawer-header-content"
  },
  drawerIconProps = {
    class: "drawer-icon"
  },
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
  drawerTitleGroupProps = {
    class: "drawer-title-group"
  },
  drawerSubtitleProps = {
    class: "drawer-subtitle"
  },
  drawerContentProps = {
    class: "drawer-content"
  },
  parentPathCardProps = {
    key: 0,
    class: "parent-path-card"
  },
  pathTextProps = {
    class: "path-text"
  },
  pathValueProps = {
    class: "path-value"
  },
  modeSwitchProps = {
    key: 0,
    class: "mode-switch"
  },
  formGroupProps = {
    key: 0,
    class: "form-group"
  },
  inputWrapperProps = {
    class: "input-wrapper"
  },
  placeholderProps = ["placeholder"],
  formCurrentProps = {
    key: 0,
    class: "form-current"
  },
  currentValueProps = {
    class: "current-value"
  },
  formGroupProps_2 = {
    key: 1,
    class: "form-group"
  },
  textareaWrapperProps = {
    class: "textarea-wrapper"
  },
  placeholderProps_2 = ["placeholder"],
  formCurrentProps_2 = {
    key: 0,
    class: "form-current"
  },
  currentValueProps_2 = {
    class: "current-value"
  },
  formGroupProps_3 = {
    key: 2,
    class: "form-group"
  },
  imagePreviewCardProps = {
    key: 0,
    class: "image-preview-card"
  },
  srcProps = ["src"],
  imageUploadAreaProps = {
    key: 1,
    class: "image-upload-area"
  },
  formGroupProps_4 = {
    class: "form-group"
  },
  formLabelRowProps = {
    class: "form-label-row"
  },
  formLabelProps = {
    class: "form-label"
  },
  textareaWrapperProps_2 = {
    class: "textarea-wrapper"
  },
  placeholderProps_3 = ["placeholder"],
  batchFormProps = {
    key: "batch",
    class: "batch-form"
  },
  formGroupProps_5 = {
    class: "form-group"
  },
  formLabelRowProps_2 = {
    class: "form-label-row"
  },
  batchCountProps = {
    class: "batch-count"
  },
  batchItemHeaderProps = {
    class: "batch-item-header"
  },
  batchItemNumberProps = {
    class: "batch-item-number"
  },
  disabledclickProps = ["disabled", "onClick"],
  batchItemContentProps = {
    class: "batch-item-content"
  },
  batchItemFieldsProps = {
    class: "batch-item-fields"
  },
  updatemodelValueProps = ["onUpdate:modelValue"],
  updatemodelValueProps_2 = ["onUpdate:modelValue"],
  batchItemImageProps = {
    class: "batch-item-image"
  },
  batchImagePreviewProps = {
    key: 0,
    class: "batch-image-preview"
  },
  srcProps_2 = ["src"],
  clickProps = ["onClick"],
  batchImageUploadProps = {
    key: 1,
    class: "batch-image-upload"
  },
  changeProps = ["onChange"],
  disabledProps = ["disabled"],
  formGroupProps_6 = {
    class: "form-group"
  },
  textareaWrapperProps_3 = {
    class: "textarea-wrapper"
  },
  drawerFooterProps = {
    class: "drawer-footer"
  },
  disabledProps_2 = ["disabled"],
  staticProps0_2 = {
    key: 0,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    "stroke-width": "2"
  },
  loadingDotsProps = {
    key: 1,
    class: "loading-dots"
  },
  staticProps2_2 = {
    key: 2
  },
  staticProps3 = {
    key: 3
  },
  _t = defineComponent({
    __name: "FeedbackDrawer",
    props: {
      isOpen: {
        type: Boolean
      },
      contributionType: {},
      targetType: {},
      targetId: {
        default: null
      },
      parentId: {
        default: null
      },
      schoolId: {
        default: null
      },
      parentPath: {
        default: ""
      },
      currentName: {
        default: ""
      },
      currentDescription: {
        default: ""
      }
    },
    emits: ["close", "success"],
    setup(isOpen_2, {
      emit: event
    }) {
      const localValue = isOpen_2,
        localValue_2 = event,
        useToast1 = useToast(),
        useUserStore1 = useUserStore(),
        activeFilter = ref(!1),
        computedState = computed(() => localValue.contributionType === 2 && localValue.targetType === 2),
        descriptionOptions = ref({
          name: "",
          description: "",
          reason: ""
        }),
        refVal3 = ref(null),
        srcFilter = ref(null),
        refVal5 = ref(null),
        description_2 = ref([]),
        refVal7 = ref("");
      let num = 0;
      const isNumValue_2 = ref(!1),
        isNumValue_3 = ref(!1),
        obj = {
          1: "分类",
          2: "评分项目",
          3: "合集"
        },
        obj2 = {
          1: "修改",
          2: "新增"
        },
        computedState_2 = computed(() => activeFilter.value ? "批量新增评分项目" : `${obj2[localValue.contributionType]}${obj[localValue.targetType]}`),
        computedState_3 = computed(() => !activeFilter.value),
        computedState_4 = computed(() => !activeFilter.value),
        computedState_5 = computed(() => activeFilter.value ? !1 : localValue.contributionType === 2 ? !0 : localValue.targetType === 2 || localValue.targetType === 3),
        computedState_6 = computed(() => localValue.contributionType === 2),
        computedState_7 = computed(() => computedState_6.value ? "新增说明" : "修改理由");
      function onClick_2() {
        description_2.value.push({
          id: ++num,
          name: "",
          description: "",
          imageFile: null,
          imagePreview: null,
          uploadedImageId: null
        }), nextTick(() => {
          const selectorAll = document.querySelectorAll(".batch-item-input");
          selectorAll[selectorAll.length - 1]?.focus();
        });
      }
      function helperFn2(item_9) {
        const matchedIndex = description_2.value.findIndex(item => item.id === item_9);
        matchedIndex > -1 && description_2.value.splice(matchedIndex, 1);
      }
      function helperFn3() {
        descriptionOptions.value = {
          name: localValue.contributionType === 1 ? localValue.currentName : "",
          description: localValue.contributionType === 1 ? localValue.currentDescription : "",
          reason: ""
        }, refVal3.value = null, srcFilter.value = null, refVal5.value = null, activeFilter.value = !1, description_2.value = [{
          id: ++num,
          name: "",
          description: "",
          imageFile: null,
          imagePreview: null,
          uploadedImageId: null
        }], refVal7.value = "";
      }
      function helperFn4(target_2, extra) {
        const localValue_4 = target_2.target.files?.[0];
        if (!localValue_4) return;
        if (!localValue_4.type.startsWith("image/")) {
          useToast1.error("请选择图片文件");
          return;
        }
        if (localValue_4.size > 20 * 1024 * 1024) {
          useToast1.error("图片大小不能超过 20MB");
          return;
        }
        const matchedItem = description_2.value.find(item_2 => item_2.id === extra);
        if (!matchedItem) return;
        matchedItem.imageFile = localValue_4;
        const filereader = new FileReader();
        filereader.onload = target_3 => {
          matchedItem.imagePreview = target_3.target?.result;
        }, filereader.readAsDataURL(localValue_4);
      }
      function helperFn5(item_10) {
        const matchedItem_2 = description_2.value.find(item_3 => item_3.id === item_10);
        matchedItem_2 && (matchedItem_2.imageFile = null, matchedItem_2.imagePreview = null, matchedItem_2.uploadedImageId = null);
      }
      async function loadData() {
        const filteredItems = description_2.value.filter(item_4 => item_4.imageFile && item_4.name.trim());
        for (const imageFile_2 of filteredItems) if (imageFile_2.imageFile) try {
          const ratingCommunityContributionsResponse = await createRatingCommunityContributions(imageFile_2.imageFile);
          if (ratingCommunityContributionsResponse.data.code === 200) imageFile_2.uploadedImageId = ratingCommunityContributionsResponse.data.data.id;else return useToast1.error(`图片上传失败: ${imageFile_2.name}`), !1;
        } catch {
          return useToast1.error(`图片上传失败: ${imageFile_2.name}`), !1;
        }
        return !0;
      }
      watch(() => localValue.isOpen, watchSource => {
        watchSource ? (helperFn3(), document.body.style.overflow = "hidden") : document.body.style.overflow = "";
      });
      function onClick_3() {
        localValue_2("close");
      }
      function onChange_2(target_4) {
        const localValue_10 = target_4.target.files?.[0];
        if (!localValue_10) return;
        if (!localValue_10.type.startsWith("image/")) {
          useToast1.error("请选择图片文件");
          return;
        }
        if (localValue_10.size > 20 * 1024 * 1024) {
          useToast1.error("图片大小不能超过 20MB");
          return;
        }
        refVal3.value = localValue_10;
        const filereader = new FileReader();
        filereader.onload = target_5 => {
          srcFilter.value = target_5.target?.result;
        }, filereader.readAsDataURL(localValue_10);
      }
      function onClick_4() {
        refVal3.value = null, srcFilter.value = null, refVal5.value = null;
      }
      async function loadData_2() {
        if (!refVal3.value) return null;
        isNumValue_3.value = !0;
        try {
          const ratingCommunityContributionsResponse_2 = await createRatingCommunityContributions(refVal3.value);
          return ratingCommunityContributionsResponse_2.data.code === 200 ? ratingCommunityContributionsResponse_2.data.data.id : (useToast1.error(ratingCommunityContributionsResponse_2.data.message || "图片上传失败"), null);
        } catch {
          return useToast1.error("图片上传失败"), null;
        } finally {
          isNumValue_3.value = !1;
        }
      }
      function helperFn12() {
        return descriptionOptions.value.name.trim() ? descriptionOptions.value.reason.trim() ? !0 : (useToast1.error(computedState_6.value ? "请填写新增说明" : "请填写修改理由"), !1) : (useToast1.error("请输入名称"), !1);
      }
      function buildList() {
        return description_2.value.filter(item_5 => item_5.name.trim()).length === 0 ? (useToast1.error("请至少填写一个评分项目名称"), !1) : !0;
      }
      async function loadData_3() {
        if (helperFn12()) {
          isNumValue_2.value = !0;
          try {
            let loadDataResult = null;
            if (refVal3.value && (loadDataResult = await loadData_2(), refVal3.value && !loadDataResult)) {
              isNumValue_2.value = !1;
              return;
            }
            const list = [];
            descriptionOptions.value.name.trim() && list.push({
              fieldName: "name",
              newValue: descriptionOptions.value.name.trim()
            }), descriptionOptions.value.description.trim() && list.push({
              fieldName: "description",
              newValue: descriptionOptions.value.description.trim()
            }), loadDataResult && list.push({
              fieldName: "image",
              newValue: String(loadDataResult)
            });
            const ratingCommunityContributions2Response = await createRatingCommunityContributions_2({
              contributionType: localValue.contributionType,
              targetType: localValue.targetType,
              targetId: localValue.contributionType === 1 ? localValue.targetId : null,
              parentId: localValue.contributionType === 2 ? localValue.parentId : null,
              schoolId: localValue.contributionType === 2 && localValue.targetType === 1 ? localValue.schoolId : null,
              reason: descriptionOptions.value.reason.trim(),
              details: list
            });
            ratingCommunityContributions2Response.data.code === 200 ? (useToast1.success("提交成功，等待审核"), localValue_2("success"), onClick_3()) : useToast1.error(ratingCommunityContributions2Response.data.message || "提交失败");
          } catch {
            useToast1.error("提交失败");
          } finally {
            isNumValue_2.value = !1;
          }
        }
      }
      async function loadData_4() {
        if (buildList()) {
          isNumValue_2.value = !0, isNumValue_3.value = !0;
          try {
            if (!(await loadData())) {
              isNumValue_2.value = !1, isNumValue_3.value = !1;
              return;
            }
            isNumValue_3.value = !1;
            const trimList = description_2.value.filter(item_6 => item_6.name.trim()).map(item_7 => ({
                name: item_7.name.trim(),
                description: item_7.description.trim() || void 0,
                imageId: item_7.uploadedImageId || void 0
              })),
              batchRatingItemsRatingCommunityContributionsResult = await batchRatingItemsRatingCommunityContributions({
                categoryId: localValue.parentId,
                reason: refVal7.value.trim() || void 0,
                items: trimList
              });
            if (batchRatingItemsRatingCommunityContributionsResult.data.code === 200) {
              const {
                successCount: data,
                totalCount: data_2
              } = batchRatingItemsRatingCommunityContributionsResult.data.data;
              useToast1.success(`成功提交 ${data}/${data_2} 个评分项目，等待审核`), localValue_2("success"), onClick_3();
            } else useToast1.error(batchRatingItemsRatingCommunityContributionsResult.data.message || "提交失败");
          } catch {
            useToast1.error("提交失败");
          } finally {
            isNumValue_2.value = !1, isNumValue_3.value = !1;
          }
        }
      }
      async function onClick_5() {
        if (!useUserStore1.isLoggedIn) {
          useUserStore1.openLoginModal();
          return;
        }
        activeFilter.value ? await loadData_4() : await loadData_3();
      }
      const computedState_8 = computed(() => description_2.value.filter(item_8 => item_8.name.trim()).length);
      return /* 渲染函数：构建组件模板 DOM 结构 */(renderContext, renderCache) => (openBlock(), createBlock(Teleport, {
        to: "body"
      }, [createVNode(Transition, {
        name: "drawer"
      }, {
        default: withCtx(() => [isOpen_2.isOpen ? (openBlock(), createElementBlock("div", {
          key: 0,
          class: "drawer-overlay",
          onClick: onClick_3
        }, [createElementVNode("div", {
          class: "drawer-container",
          onClick: renderCache[6] || (renderCache[6] = withModifiers(() => {}, ["stop"]))
        }, [createElementVNode("div", drawerHeaderProps, [createElementVNode("div", drawerHeaderContentProps, [createElementVNode("div", drawerIconProps, [activeFilter.value ? (openBlock(), createElementBlock("svg", staticProps0, [...(renderCache[7] || (renderCache[7] = [createElementVNode("line", {
          x1: "8",
          y1: "6",
          x2: "21",
          y2: "6"
        }, null, -1), createElementVNode("line", {
          x1: "8",
          y1: "12",
          x2: "21",
          y2: "12"
        }, null, -1), createElementVNode("line", {
          x1: "8",
          y1: "18",
          x2: "21",
          y2: "18"
        }, null, -1), createElementVNode("line", {
          x1: "3",
          y1: "6",
          x2: "3.01",
          y2: "6"
        }, null, -1), createElementVNode("line", {
          x1: "3",
          y1: "12",
          x2: "3.01",
          y2: "12"
        }, null, -1), createElementVNode("line", {
          x1: "3",
          y1: "18",
          x2: "3.01",
          y2: "18"
        }, null, -1)]))])) : computedState_6.value ? (openBlock(), createElementBlock("svg", staticProps1, [...(renderCache[8] || (renderCache[8] = [createElementVNode("circle", {
          cx: "12",
          cy: "12",
          r: "10"
        }, null, -1), createElementVNode("line", {
          x1: "12",
          y1: "8",
          x2: "12",
          y2: "16"
        }, null, -1), createElementVNode("line", {
          x1: "8",
          y1: "12",
          x2: "16",
          y2: "12"
        }, null, -1)]))])) : (openBlock(), createElementBlock("svg", staticProps2, [...(renderCache[9] || (renderCache[9] = [createElementVNode("path", {
          d: "M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"
        }, null, -1), createElementVNode("path", {
          d: "M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"
        }, null, -1)]))]))]), createElementVNode("div", drawerTitleGroupProps, [createElementVNode("h3", null, toDisplayString(computedState_2.value), 1), createElementVNode("p", drawerSubtitleProps, [activeFilter.value ? (openBlock(), createElementBlock(Fragment, {
          key: 0
        }, [createTextVNode("一次添加多个评分项目")], 64)) : computedState_6.value ? (openBlock(), createElementBlock(Fragment, {
          key: 1
        }, [createTextVNode("为社区添加新内容")], 64)) : (openBlock(), createElementBlock(Fragment, {
          key: 2
        }, [createTextVNode("帮助完善社区信息")], 64))])])]), createElementVNode("button", {
          class: "drawer-close",
          onClick: onClick_3
        }, [...(renderCache[10] || (renderCache[10] = [createElementVNode("svg", {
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
        })], -1)]))])]), createElementVNode("div", drawerContentProps, [computedState_6.value && isOpen_2.parentPath ? (openBlock(), createElementBlock("div", parentPathCardProps, [renderCache[12] || (renderCache[12] = createElementVNode("div", {
          class: "path-icon"
        }, [createElementVNode("svg", {
          viewBox: "0 0 24 24",
          fill: "none",
          stroke: "currentColor",
          "stroke-width": "2"
        }, [createElementVNode("path", {
          d: "M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"
        })])], -1)), createElementVNode("div", pathTextProps, [renderCache[11] || (renderCache[11] = createElementVNode("span", {
          class: "path-label"
        }, "添加位置", -1)), createElementVNode("span", pathValueProps, toDisplayString(isOpen_2.parentPath), 1)])])) : createCommentVNode("", !0), createVNode(Transition, {
          name: "fade-slide"
        }, {
          default: withCtx(() => [computedState.value ? (openBlock(), createElementBlock("div", modeSwitchProps, [createElementVNode("button", {
            type: "button",
            class: normalizeClass(["mode-btn", {
              active: !activeFilter.value
            }]),
            onClick: renderCache[0] || (renderCache[0] = input_10 => activeFilter.value = !1)
          }, [...(renderCache[13] || (renderCache[13] = [createElementVNode("svg", {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            "stroke-width": "2"
          }, [createElementVNode("circle", {
            cx: "12",
            cy: "12",
            r: "10"
          }), createElementVNode("line", {
            x1: "12",
            y1: "8",
            x2: "12",
            y2: "16"
          }), createElementVNode("line", {
            x1: "8",
            y1: "12",
            x2: "16",
            y2: "12"
          })], -1), createElementVNode("span", null, "单个新增", -1)]))], 2), createElementVNode("button", {
            type: "button",
            class: normalizeClass(["mode-btn", {
              active: activeFilter.value
            }]),
            onClick: renderCache[1] || (renderCache[1] = input_11 => activeFilter.value = !0)
          }, [...(renderCache[14] || (renderCache[14] = [createElementVNode("svg", {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            "stroke-width": "2"
          }, [createElementVNode("line", {
            x1: "8",
            y1: "6",
            x2: "21",
            y2: "6"
          }), createElementVNode("line", {
            x1: "8",
            y1: "12",
            x2: "21",
            y2: "12"
          }), createElementVNode("line", {
            x1: "8",
            y1: "18",
            x2: "21",
            y2: "18"
          }), createElementVNode("line", {
            x1: "3",
            y1: "6",
            x2: "3.01",
            y2: "6"
          }), createElementVNode("line", {
            x1: "3",
            y1: "12",
            x2: "3.01",
            y2: "12"
          }), createElementVNode("line", {
            x1: "3",
            y1: "18",
            x2: "3.01",
            y2: "18"
          })], -1), createElementVNode("span", null, "批量新增", -1)]))], 2)])) : createCommentVNode("", !0)]),
          _: 1
        }), createVNode(Transition, {
          name: "mode-switch",
          mode: "out-in"
        }, {
          default: withCtx(() => [activeFilter.value ? (openBlock(), createElementBlock("div", batchFormProps, [createElementVNode("div", formGroupProps_5, [createElementVNode("div", formLabelRowProps_2, [renderCache[27] || (renderCache[27] = createElementVNode("label", {
            class: "form-label"
          }, [createElementVNode("svg", {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            "stroke-width": "2"
          }, [createElementVNode("line", {
            x1: "8",
            y1: "6",
            x2: "21",
            y2: "6"
          }), createElementVNode("line", {
            x1: "8",
            y1: "12",
            x2: "21",
            y2: "12"
          }), createElementVNode("line", {
            x1: "8",
            y1: "18",
            x2: "21",
            y2: "18"
          }), createElementVNode("line", {
            x1: "3",
            y1: "6",
            x2: "3.01",
            y2: "6"
          }), createElementVNode("line", {
            x1: "3",
            y1: "12",
            x2: "3.01",
            y2: "12"
          }), createElementVNode("line", {
            x1: "3",
            y1: "18",
            x2: "3.01",
            y2: "18"
          })]), createTextVNode(" 评分项目列表 ")], -1)), createElementVNode("span", batchCountProps, toDisplayString(computedState_8.value) + " 个有效", 1)]), createVNode(TransitionGroup, {
            name: "batch-list",
            tag: "div",
            class: "batch-items"
          }, {
            default: withCtx(() => [(openBlock(!0), createElementBlock(Fragment, null, renderList(description_2.value, (description_3, renderCache_2) => (openBlock(), createElementBlock("div", {
              key: description_3.id,
              class: "batch-item"
            }, [createElementVNode("div", batchItemHeaderProps, [createElementVNode("div", batchItemNumberProps, toDisplayString(renderCache_2 + 1), 1), createElementVNode("button", {
              type: "button",
              class: "batch-item-remove",
              disabled: description_2.value.length <= 1,
              onClick: item_11 => helperFn2(description_3.id)
            }, [...(renderCache[28] || (renderCache[28] = [createElementVNode("svg", {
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
            })], -1)]))], 8, disabledclickProps)]), createElementVNode("div", batchItemContentProps, [createElementVNode("div", batchItemFieldsProps, [withDirectives(createElementVNode("input", {
              "onUpdate:modelValue": input_13 => description_3.name = input_13,
              type: "text",
              class: "batch-item-input",
              placeholder: "名称（必填）",
              maxlength: "100"
            }, null, 8, updatemodelValueProps), [[vModelText, description_3.name]]), withDirectives(createElementVNode("input", {
              "onUpdate:modelValue": input_14 => description_3.description = input_14,
              type: "text",
              class: "batch-item-desc",
              placeholder: "描述（选填）",
              maxlength: "500"
            }, null, 8, updatemodelValueProps_2), [[vModelText, description_3.description]])]), createElementVNode("div", batchItemImageProps, [description_3.imagePreview ? (openBlock(), createElementBlock("div", batchImagePreviewProps, [createElementVNode("img", {
              src: description_3.imagePreview,
              alt: "预览"
            }, null, 8, srcProps_2), createElementVNode("button", {
              type: "button",
              class: "batch-image-remove",
              onClick: item_12 => helperFn5(description_3.id)
            }, [...(renderCache[29] || (renderCache[29] = [createElementVNode("svg", {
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
            })], -1)]))], 8, clickProps)])) : (openBlock(), createElementBlock("label", batchImageUploadProps, [createElementVNode("input", {
              type: "file",
              accept: "image/*",
              class: "hidden-input",
              onChange: item_13 => helperFn4(item_13, description_3.id)
            }, null, 40, changeProps), renderCache[30] || (renderCache[30] = createElementVNode("svg", {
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
            })], -1)), renderCache[31] || (renderCache[31] = createElementVNode("span", null, "添加图片", -1))]))])])]))), 128))]),
            _: 1
          }), createElementVNode("button", {
            type: "button",
            class: "add-batch-item-btn",
            disabled: description_2.value.length >= 50,
            onClick: onClick_2
          }, [...(renderCache[32] || (renderCache[32] = [createElementVNode("svg", {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            "stroke-width": "2"
          }, [createElementVNode("circle", {
            cx: "12",
            cy: "12",
            r: "10"
          }), createElementVNode("line", {
            x1: "12",
            y1: "8",
            x2: "12",
            y2: "16"
          }), createElementVNode("line", {
            x1: "8",
            y1: "12",
            x2: "16",
            y2: "12"
          })], -1), createElementVNode("span", null, "添加更多", -1), createElementVNode("span", {
            class: "add-limit"
          }, "（最多 50 个）", -1)]))], 8, disabledProps)]), createElementVNode("div", formGroupProps_6, [renderCache[33] || (renderCache[33] = createElementVNode("div", {
            class: "form-label-row"
          }, [createElementVNode("label", {
            class: "form-label"
          }, [createElementVNode("svg", {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            "stroke-width": "2"
          }, [createElementVNode("circle", {
            cx: "12",
            cy: "12",
            r: "10"
          }), createElementVNode("path", {
            d: "M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"
          }), createElementVNode("line", {
            x1: "12",
            y1: "17",
            x2: "12.01",
            y2: "17"
          })]), createTextVNode(" 新增说明 ")]), createElementVNode("span", {
            class: "form-optional"
          }, "选填")], -1)), createElementVNode("div", textareaWrapperProps_3, [withDirectives(createElementVNode("textarea", {
            "onUpdate:modelValue": renderCache[5] || (renderCache[5] = input_17 => refVal7.value = input_17),
            class: "form-textarea form-textarea-sm",
            placeholder: "简单说明为什么要批量添加这些内容~",
            rows: "2",
            maxlength: "500"
          }, null, 512), [[vModelText, refVal7.value]])]), renderCache[34] || (renderCache[34] = createElementVNode("div", {
            class: "form-tip"
          }, [createElementVNode("svg", {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            "stroke-width": "2"
          }, [createElementVNode("path", {
            d: "M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z"
          }), createElementVNode("path", {
            d: "M12 16v-4"
          }), createElementVNode("path", {
            d: "M12 8h.01"
          })]), createElementVNode("span", null, "提交后将由管理员审核，通过后即可生效")], -1))])])) : (openBlock(), createElementBlock("form", {
            key: "single",
            class: "feedback-form",
            onSubmit: withModifiers(onClick_5, ["prevent"])
          }, [computedState_3.value ? (openBlock(), createElementBlock("div", formGroupProps, [renderCache[16] || (renderCache[16] = createElementVNode("div", {
            class: "form-label-row"
          }, [createElementVNode("label", {
            class: "form-label"
          }, [createElementVNode("svg", {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            "stroke-width": "2"
          }, [createElementVNode("path", {
            d: "M4 7V4h16v3"
          }), createElementVNode("path", {
            d: "M9 20h6"
          }), createElementVNode("path", {
            d: "M12 4v16"
          })]), createTextVNode(" 名称 ")]), createElementVNode("span", {
            class: "form-required"
          }, "必填")], -1)), createElementVNode("div", inputWrapperProps, [withDirectives(createElementVNode("input", {
            "onUpdate:modelValue": renderCache[2] || (renderCache[2] = input_18 => descriptionOptions.value.name = input_18),
            type: "text",
            class: "form-input",
            placeholder: `给这个${obj[isOpen_2.targetType]}起个名字吧`,
            maxlength: "50"
          }, null, 8, placeholderProps), [[vModelText, descriptionOptions.value.name]])]), isOpen_2.contributionType === 1 && isOpen_2.currentName ? (openBlock(), createElementBlock("div", formCurrentProps, [renderCache[15] || (renderCache[15] = createElementVNode("span", {
            class: "current-label"
          }, "当前名称", -1)), createElementVNode("span", currentValueProps, toDisplayString(isOpen_2.currentName), 1)])) : createCommentVNode("", !0)])) : createCommentVNode("", !0), computedState_4.value ? (openBlock(), createElementBlock("div", formGroupProps_2, [renderCache[18] || (renderCache[18] = createElementVNode("div", {
            class: "form-label-row"
          }, [createElementVNode("label", {
            class: "form-label"
          }, [createElementVNode("svg", {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            "stroke-width": "2"
          }, [createElementVNode("line", {
            x1: "17",
            y1: "10",
            x2: "3",
            y2: "10"
          }), createElementVNode("line", {
            x1: "21",
            y1: "6",
            x2: "3",
            y2: "6"
          }), createElementVNode("line", {
            x1: "21",
            y1: "14",
            x2: "3",
            y2: "14"
          }), createElementVNode("line", {
            x1: "17",
            y1: "18",
            x2: "3",
            y2: "18"
          })]), createTextVNode(" 描述 ")]), createElementVNode("span", {
            class: "form-optional"
          }, "选填")], -1)), createElementVNode("div", textareaWrapperProps, [withDirectives(createElementVNode("textarea", {
            "onUpdate:modelValue": renderCache[3] || (renderCache[3] = input_19 => descriptionOptions.value.description = input_19),
            class: "form-textarea",
            placeholder: `简单介绍一下这个${obj[isOpen_2.targetType]}~`,
            rows: "3",
            maxlength: "500"
          }, null, 8, placeholderProps_2), [[vModelText, descriptionOptions.value.description]])]), isOpen_2.contributionType === 1 && isOpen_2.currentDescription ? (openBlock(), createElementBlock("div", formCurrentProps_2, [renderCache[17] || (renderCache[17] = createElementVNode("span", {
            class: "current-label"
          }, "当前描述", -1)), createElementVNode("span", currentValueProps_2, toDisplayString(isOpen_2.currentDescription), 1)])) : createCommentVNode("", !0)])) : createCommentVNode("", !0), computedState_5.value ? (openBlock(), createElementBlock("div", formGroupProps_3, [renderCache[23] || (renderCache[23] = createElementVNode("div", {
            class: "form-label-row"
          }, [createElementVNode("label", {
            class: "form-label"
          }, [createElementVNode("svg", {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            "stroke-width": "2"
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
          })]), createTextVNode(" 配图 ")]), createElementVNode("span", {
            class: "form-optional"
          }, "选填")], -1)), srcFilter.value ? (openBlock(), createElementBlock("div", imagePreviewCardProps, [createElementVNode("img", {
            src: srcFilter.value,
            alt: "预览",
            class: "image-preview"
          }, null, 8, srcProps), createElementVNode("button", {
            type: "button",
            class: "remove-image-btn",
            onClick: onClick_4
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
          })], -1), createElementVNode("span", null, "移除", -1)]))])])) : (openBlock(), createElementBlock("label", imageUploadAreaProps, [createElementVNode("input", {
            type: "file",
            accept: "image/*",
            class: "hidden-input",
            onChange: onChange_2
          }, null, 32), renderCache[20] || (renderCache[20] = createElementVNode("div", {
            class: "upload-icon"
          }, [createElementVNode("svg", {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            "stroke-width": "1.5"
          }, [createElementVNode("path", {
            d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"
          }), createElementVNode("polyline", {
            points: "17 8 12 3 7 8"
          }), createElementVNode("line", {
            x1: "12",
            y1: "3",
            x2: "12",
            y2: "15"
          })])], -1)), renderCache[21] || (renderCache[21] = createElementVNode("span", {
            class: "upload-text"
          }, "点击或拖拽上传图片", -1)), renderCache[22] || (renderCache[22] = createElementVNode("span", {
            class: "upload-hint"
          }, "JPG / PNG / GIF / WebP，最大 20MB", -1))]))])) : createCommentVNode("", !0), createElementVNode("div", formGroupProps_4, [createElementVNode("div", formLabelRowProps, [createElementVNode("label", formLabelProps, [renderCache[24] || (renderCache[24] = createElementVNode("svg", {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            "stroke-width": "2"
          }, [createElementVNode("circle", {
            cx: "12",
            cy: "12",
            r: "10"
          }), createElementVNode("path", {
            d: "M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"
          }), createElementVNode("line", {
            x1: "12",
            y1: "17",
            x2: "12.01",
            y2: "17"
          })], -1)), createTextVNode(" " + toDisplayString(computedState_7.value), 1)]), renderCache[25] || (renderCache[25] = createElementVNode("span", {
            class: "form-required"
          }, "必填", -1))]), createElementVNode("div", textareaWrapperProps_2, [withDirectives(createElementVNode("textarea", {
            "onUpdate:modelValue": renderCache[4] || (renderCache[4] = input_20 => descriptionOptions.value.reason = input_20),
            class: "form-textarea",
            placeholder: computedState_6.value ? "告诉我们为什么要添加这个内容~" : "简单说明一下修改的原因~",
            rows: "3",
            maxlength: "500"
          }, null, 8, placeholderProps_3), [[vModelText, descriptionOptions.value.reason]])]), renderCache[26] || (renderCache[26] = createElementVNode("div", {
            class: "form-tip"
          }, [createElementVNode("svg", {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            "stroke-width": "2"
          }, [createElementVNode("path", {
            d: "M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z"
          }), createElementVNode("path", {
            d: "M12 16v-4"
          }), createElementVNode("path", {
            d: "M12 8h.01"
          })]), createElementVNode("span", null, "提交后将由管理员审核，通过后即可生效")], -1))])], 32))]),
          _: 1
        })]), createElementVNode("div", drawerFooterProps, [createElementVNode("button", {
          class: "btn-secondary",
          onClick: onClick_3
        }, [...(renderCache[35] || (renderCache[35] = [createElementVNode("span", null, "下次再说", -1)]))]), createElementVNode("button", {
          class: "btn-primary",
          disabled: isNumValue_2.value || isNumValue_3.value,
          onClick: onClick_5
        }, [!isNumValue_2.value && !isNumValue_3.value ? (openBlock(), createElementBlock("svg", staticProps0_2, [...(renderCache[36] || (renderCache[36] = [createElementVNode("path", {
          d: "M22 2L11 13"
        }, null, -1), createElementVNode("path", {
          d: "M22 2l-7 20-4-9-9-4 20-7z"
        }, null, -1)]))])) : createCommentVNode("", !0), isNumValue_2.value || isNumValue_3.value ? (openBlock(), createElementBlock("span", loadingDotsProps, [...(renderCache[37] || (renderCache[37] = [createElementVNode("span", null, null, -1), createElementVNode("span", null, null, -1), createElementVNode("span", null, null, -1)]))])) : activeFilter.value ? (openBlock(), createElementBlock("span", staticProps2_2, "提交 " + toDisplayString(computedState_8.value) + " 个项目", 1)) : (openBlock(), createElementBlock("span", staticProps3, toDisplayString(computedState_6.value ? "提交申请" : "提交反馈"), 1))], 8, disabledProps_2)])])])) : createCommentVNode("", !0)]),
        _: 1
      })]));
    }
  }),
  scopedStyle_zb0 = applyScopeId(_t, [["__scopeId", "data-v-ebfcd2b4"]]);

export { scopedStyle_zb0 }
export default scopedStyle_zb0
</script>
