<script>
/**
 * TallyActivityEditPage —— 逆向还原组件
 * 来源 chunk: TallyActivityEditPage-DFD129SB.js
 * 路由: /admin/tally/activities/:id/edit   name=admin-tally-edit   层级=3   需登录=是
 * 职责: 配置活动
 * 说明: 保留原编译后的 render 函数（真实 Vue3 运行时 API 调用）。
 *       转写为 template 风险极高且无法保证与原始 DOM/动画 100% 一致，
 *       故按还原规范保留 render 并标注；setup 业务逻辑为原产物逐句还原。
 */
/*!
 * 页面模块：配置活动（TallyActivityEditPage）
 * 路由：/admin/tally/activities/:id/edit   name=admin-tally-edit   层级=3   需登录=是
 * 功能：登录后的「配置活动」页面，承载该业务模块的视图与交互逻辑。
 * 来源：assets/TallyActivityEditPage-DFD129SB.js    站点：https://xmyzstudent.com/    日期：2026-07-21
 */
/* 导入：应用入口模块 —— Vue 运行时渲染辅助 / 全局状态(useUserStore) / 路由(useRouter) / Toast(useToast) 等 */
import { defineComponent, computed, useRoute, ref, onMounted, createElementBlock, createVNode, createElementVNode, createCommentVNode, Fragment, toDisplayString, normalizeClass, createTextVNode, renderList, withCtx, resolveComponent, withModifiers, withDirectives, vModelText, withKeys, useToast, useRouter, openBlock, applyScopeId } from "@/shared/runtime";
/* 导入：通用组件 —— 页面公共头部组件 */
import { PageHeader } from "@/components/PageHeader.vue";
/* 导入：通用组件 —— 页面公共底部组件 */
import { PageFooter } from "@/components/PageFooter.vue";
/* 导入：通用组件 —— 面包屑导航组件 */
import { PageBreadcrumb } from "@/components/PageBreadcrumb.vue";
/* 导入：本地模块 tally（站点内功能模块） */
import { getAdminTallyActivitiesById as getAdminTallyActivitiesById, updateAdminTallyActivities, createAdminTallyActivitiesCandidates as createAdminTallyActivitiesCandidates, updateAdminTallyCandidates as updateAdminTallyCandidates, deleteAdminTallyCandidates as deleteAdminTallyCandidates } from "@/api/tally";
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
  pageHeaderSectionProps = {
    class: "page-header-section"
  },
  headerMainProps = {
    class: "header-main"
  },
  headerTextProps = {
    class: "header-text"
  },
  titleRowProps = {
    class: "title-row"
  },
  pageTitleProps = {
    class: "page-title"
  },
  headerActionsProps = {
    class: "header-actions"
  },
  valueProps = ["value"],
  candidatesSectionProps = {
    class: "candidates-section"
  },
  emptyMiniProps = {
    key: 0,
    class: "empty-mini"
  },
  tableWrapperProps = {
    key: 1,
    class: "table-wrapper"
  },
  dataTableProps = {
    class: "data-table"
  },
  cellNumProps = {
    class: "cell-num"
  },
  cellNameProps = {
    class: "cell-name"
  },
  cellVotesProps = {
    class: "cell-votes"
  },
  rowActionsProps = {
    class: "row-actions"
  },
  clickProps = ["onClick"],
  clickProps_2 = ["onClick"],
  backLinkWrapProps = {
    class: "back-link-wrap"
  },
  modalProps = {
    class: "modal"
  },
  modalBodyProps = {
    class: "modal-body"
  },
  formGroupProps = {
    class: "form-group"
  },
  modalFootProps = {
    class: "modal-foot"
  },
  disabledProps = ["disabled"],
  disabledProps_2 = ["disabled"],
  modalProps_2 = {
    class: "modal"
  },
  modalHeadProps = {
    class: "modal-head"
  },
  modalBodyProps_2 = {
    class: "modal-body"
  },
  formRowProps = {
    class: "form-row"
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
  modalFootProps_2 = {
    class: "modal-foot"
  },
  disabledProps_3 = ["disabled"],
  disabledProps_4 = ["disabled"],
  Qe = defineComponent({
    __name: "TallyActivityEditPage",
    setup(event) {
      const route = useRoute(),
        useRouter1 = useRouter(),
        useToast1 = useToast(),
        computedState = computed(() => Number(route.params.id)),
        isNumValue = ref(!0),
        entry = ref(null),
        computedState_2 = computed(() => [...(entry.value?.candidates || [])].sort((a, b) => a.displayOrder - b.displayOrder)),
        isNumValue_2 = ref(!1),
        refVal4 = ref(""),
        disabledFilter = ref(!1),
        isNumValue_4 = ref(!1),
        id_2 = ref(null),
        numberOptions = ref({
          number: "",
          name: "",
          displayOrder: 0
        }),
        disabledFilter_2 = ref(!1);
      function checkCondition(input_2) {
        return input_2 === 0 ? "待开始" : input_2 === 1 ? "进行中" : "已结束";
      }
      function checkCondition_2(input_3) {
        return input_3 === 0 ? "pending" : input_3 === 1 ? "live" : "ended";
      }
      async function loadData() {
        if (!computedState.value || Number.isNaN(computedState.value)) {
          useToast1.error("活动 ID 无效");
          return;
        }
        isNumValue.value = !0;
        try {
          const adminTallyActivitiesByIdResponse = await getAdminTallyActivitiesById(computedState.value);
          adminTallyActivitiesByIdResponse.data.code === 200 ? entry.value = adminTallyActivitiesByIdResponse.data.data : useToast1.error(adminTallyActivitiesByIdResponse.data.message || "加载失败");
        } catch (value) {
          useToast1.error(value?.message || "网络错误");
        } finally {
          isNumValue.value = !1;
        }
      }
      function onClick_2() {
        refVal4.value = entry.value?.title || "", isNumValue_2.value = !0;
      }
      function onClick_3() {
        disabledFilter.value || (isNumValue_2.value = !1);
      }
      async function onClick_4() {
        const trimmedText = refVal4.value.trim();
        if (!trimmedText) {
          useToast1.warning("标题不能为空");
          return;
        }
        disabledFilter.value = !0;
        try {
          const adminTallyActivitiesResponse = await updateAdminTallyActivities(computedState.value, {
            title: trimmedText
          });
          adminTallyActivitiesResponse.data.code === 200 ? (useToast1.success("已更新"), isNumValue_2.value = !1, await loadData()) : useToast1.error(adminTallyActivitiesResponse.data.message || "更新失败");
        } catch (value_2) {
          useToast1.error(value_2?.message || "网络错误");
        } finally {
          disabledFilter.value = !1;
        }
      }
      async function onChange_2(target_2) {
        if (!entry.value) return;
        const target = target_2.target,
          numValue = Number(target.value),
          status = entry.value.status;
        if (numValue !== status) try {
          const adminTallyActivitiesResponse_2 = await updateAdminTallyActivities(computedState.value, {
            status: numValue
          });
          adminTallyActivitiesResponse_2.data.code === 200 ? (useToast1.success("状态已更新"), await loadData()) : (useToast1.error(adminTallyActivitiesResponse_2.data.message || "更新失败"), target.value = String(status));
        } catch (value_3) {
          useToast1.error(value_3?.message || "网络错误"), target.value = String(status);
        }
      }
      function onClick_5() {
        id_2.value = null;
        const reducedTotal = computedState_2.value.reduce((acc, cur) => Math.max(acc, cur.displayOrder), 0);
        numberOptions.value = {
          number: "",
          name: "",
          displayOrder: reducedTotal + 1
        }, isNumValue_4.value = !0;
      }
      function helperFn8(number_2) {
        id_2.value = number_2.id, numberOptions.value = {
          number: number_2.number,
          name: number_2.name,
          displayOrder: number_2.displayOrder
        }, isNumValue_4.value = !0;
      }
      function onClick_6() {
        disabledFilter_2.value || (isNumValue_4.value = !1);
      }
      async function onClick_7() {
        const trimmedText_2 = numberOptions.value.number.trim(),
          trimmedText_3 = numberOptions.value.name.trim(),
          displayOrder_2 = Number(numberOptions.value.displayOrder) || 0;
        if (!trimmedText_2) {
          useToast1.warning("请输入编号");
          return;
        }
        if (!trimmedText_3) {
          useToast1.warning("请输入姓名");
          return;
        }
        disabledFilter_2.value = !0;
        try {
          if (id_2.value === null) {
            const adminTallyActivitiesCandidatesResponse = await createAdminTallyActivitiesCandidates(computedState.value, {
              number: trimmedText_2,
              name: trimmedText_3,
              displayOrder: displayOrder_2
            });
            adminTallyActivitiesCandidatesResponse.data.code === 200 ? (useToast1.success("已添加"), isNumValue_4.value = !1, await loadData()) : useToast1.error(adminTallyActivitiesCandidatesResponse.data.message || "添加失败");
          } else {
            const adminTallyCandidatesResponse = await updateAdminTallyCandidates(id_2.value, {
              number: trimmedText_2,
              name: trimmedText_3,
              displayOrder: displayOrder_2
            });
            adminTallyCandidatesResponse.data.code === 200 ? (useToast1.success("已更新"), isNumValue_4.value = !1, await loadData()) : useToast1.error(adminTallyCandidatesResponse.data.message || "更新失败");
          }
        } catch (value_4) {
          useToast1.error(value_4?.message || "网络错误");
        } finally {
          disabledFilter_2.value = !1;
        }
      }
      async function loadData_2(number_3) {
        if (confirm(`确认删除候选人「${number_3.number} · ${number_3.name}」？
其历史唱票记录将一并删除。`)) try {
          const adminTallyCandidatesResponse_2 = await deleteAdminTallyCandidates(number_3.id);
          adminTallyCandidatesResponse_2.data.code === 200 ? (useToast1.success("已删除"), await loadData()) : useToast1.error(adminTallyCandidatesResponse_2.data.message || "删除失败");
        } catch (value_5) {
          useToast1.error(value_5?.message || "网络错误");
        }
      }
      function onClick_8() {
        useRouter1.push(`/admin/tally/activities/${computedState.value}/control`);
      }
      return onMounted(loadData), /* 渲染函数：构建组件模板 DOM 结构 */(item, renderCache) => {
        const routerLinkComponent = resolveComponent("router-link");
        return openBlock(), createElementBlock("div", pageContainerProps, [createVNode(PageHeader, {
          "back-to": "/admin/tally"
        }), createElementVNode("main", pageContentProps, [createElementVNode("div", contentContainerProps, [createElementVNode("div", breadcrumbWrapperProps, [createVNode(PageBreadcrumb)]), isNumValue.value ? (openBlock(), createElementBlock("div", loadingContainerProps, [...(renderCache[4] || (renderCache[4] = [createElementVNode("div", {
          class: "loading-spinner"
        }, null, -1), createElementVNode("p", null, "加载中...", -1)]))])) : entry.value ? (openBlock(), createElementBlock(Fragment, {
          key: 1
        }, [createElementVNode("div", pageHeaderSectionProps, [createElementVNode("div", headerMainProps, [createElementVNode("div", headerTextProps, [createElementVNode("div", titleRowProps, [createElementVNode("h1", pageTitleProps, toDisplayString(entry.value.title), 1), createElementVNode("span", {
          class: normalizeClass(["badge", checkCondition_2(entry.value.status)])
        }, toDisplayString(checkCondition(entry.value.status)), 3)]), renderCache[5] || (renderCache[5] = createElementVNode("p", {
          class: "page-subtitle"
        }, "配置候选人、调整状态", -1))]), createElementVNode("div", headerActionsProps, [createElementVNode("button", {
          class: "action-button secondary",
          onClick: onClick_2
        }, "改名"), createElementVNode("select", {
          class: "status-select-lg",
          value: entry.value.status,
          onChange: onChange_2
        }, [...(renderCache[6] || (renderCache[6] = [createElementVNode("option", {
          value: 0
        }, "待开始", -1), createElementVNode("option", {
          value: 1
        }, "进行中", -1), createElementVNode("option", {
          value: 2
        }, "已结束", -1)]))], 40, valueProps), createElementVNode("button", {
          class: "action-button primary",
          onClick: onClick_8
        }, "进入唱票控制台")])])]), createElementVNode("section", candidatesSectionProps, [createElementVNode("div", {
          class: "section-head"
        }, [renderCache[8] || (renderCache[8] = createElementVNode("h2", {
          class: "section-title"
        }, "候选人", -1)), createElementVNode("button", {
          class: "action-button primary",
          onClick: onClick_5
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
        })], -1), createTextVNode(" 添加候选人 ", -1)]))])]), computedState_2.value.length === 0 ? (openBlock(), createElementBlock("div", emptyMiniProps, [...(renderCache[9] || (renderCache[9] = [createElementVNode("p", null, "暂无候选人，点击右上「添加候选人」", -1)]))])) : (openBlock(), createElementBlock("div", tableWrapperProps, [createElementVNode("table", dataTableProps, [renderCache[10] || (renderCache[10] = createElementVNode("thead", null, [createElementVNode("tr", null, [createElementVNode("th", {
          class: "col-num"
        }, "编号"), createElementVNode("th", null, "姓名"), createElementVNode("th", {
          class: "col-order"
        }, "显示顺序"), createElementVNode("th", {
          class: "col-votes"
        }, "当前票数"), createElementVNode("th", {
          class: "col-actions"
        }, "操作")])], -1)), createElementVNode("tbody", null, [(openBlock(!0), createElementBlock(Fragment, null, renderList(computedState_2.value, candidate => (openBlock(), createElementBlock("tr", {
          key: candidate.id
        }, [createElementVNode("td", cellNumProps, toDisplayString(candidate.number), 1), createElementVNode("td", cellNameProps, toDisplayString(candidate.name), 1), createElementVNode("td", null, toDisplayString(candidate.displayOrder), 1), createElementVNode("td", cellVotesProps, toDisplayString(candidate.voteCount), 1), createElementVNode("td", null, [createElementVNode("div", rowActionsProps, [createElementVNode("button", {
          class: "act-btn",
          onClick: input_7 => helperFn8(candidate)
        }, "编辑", 8, clickProps), createElementVNode("button", {
          class: "act-btn danger",
          onClick: input_8 => loadData_2(candidate)
        }, "删除", 8, clickProps_2)])])]))), 128))])])]))]), createElementVNode("div", backLinkWrapProps, [createVNode(routerLinkComponent, {
          to: "/admin/tally",
          class: "back-link"
        }, {
          default: withCtx(() => [...(renderCache[11] || (renderCache[11] = [createTextVNode("← 返回活动列表", -1)]))]),
          _: 1
        })])], 64)) : createCommentVNode("", !0)])]), createVNode(PageFooter), isNumValue_2.value ? (openBlock(), createElementBlock("div", {
          key: 0,
          class: "modal-mask",
          onClick: withModifiers(onClick_3, ["self"])
        }, [createElementVNode("div", modalProps, [createElementVNode("header", {
          class: "modal-head"
        }, [renderCache[13] || (renderCache[13] = createElementVNode("h2", null, "修改活动标题", -1)), createElementVNode("button", {
          class: "modal-close",
          onClick: onClick_3
        }, [...(renderCache[12] || (renderCache[12] = [createElementVNode("svg", {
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
        })], -1)]))])]), createElementVNode("div", modalBodyProps, [createElementVNode("div", formGroupProps, [renderCache[14] || (renderCache[14] = createElementVNode("label", {
          class: "form-label"
        }, "标题", -1)), withDirectives(createElementVNode("input", {
          "onUpdate:modelValue": renderCache[0] || (renderCache[0] = input_9 => refVal4.value = input_9),
          type: "text",
          class: "form-input",
          onKeydown: withKeys(onClick_4, ["enter"])
        }, null, 544), [[vModelText, refVal4.value]])])]), createElementVNode("div", modalFootProps, [createElementVNode("button", {
          class: "modal-btn ghost",
          disabled: disabledFilter.value,
          onClick: onClick_3
        }, "取消", 8, disabledProps), createElementVNode("button", {
          class: "modal-btn primary",
          disabled: disabledFilter.value,
          onClick: onClick_4
        }, toDisplayString(disabledFilter.value ? "保存中..." : "保存"), 9, disabledProps_2)])])])) : createCommentVNode("", !0), isNumValue_4.value ? (openBlock(), createElementBlock("div", {
          key: 1,
          class: "modal-mask",
          onClick: withModifiers(onClick_6, ["self"])
        }, [createElementVNode("div", modalProps_2, [createElementVNode("header", modalHeadProps, [createElementVNode("h2", null, toDisplayString(id_2.value === null ? "添加候选人" : "编辑候选人"), 1), createElementVNode("button", {
          class: "modal-close",
          onClick: onClick_6
        }, [...(renderCache[15] || (renderCache[15] = [createElementVNode("svg", {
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
        })], -1)]))])]), createElementVNode("div", modalBodyProps_2, [createElementVNode("div", formRowProps, [createElementVNode("div", formGroupProps_2, [renderCache[16] || (renderCache[16] = createElementVNode("label", {
          class: "form-label"
        }, "编号", -1)), withDirectives(createElementVNode("input", {
          "onUpdate:modelValue": renderCache[1] || (renderCache[1] = input_10 => numberOptions.value.number = input_10),
          type: "text",
          class: "form-input",
          placeholder: "如 01"
        }, null, 512), [[vModelText, numberOptions.value.number]])]), createElementVNode("div", formGroupProps_3, [renderCache[17] || (renderCache[17] = createElementVNode("label", {
          class: "form-label"
        }, "显示顺序", -1)), withDirectives(createElementVNode("input", {
          "onUpdate:modelValue": renderCache[2] || (renderCache[2] = input_11 => numberOptions.value.displayOrder = input_11),
          type: "number",
          class: "form-input"
        }, null, 512), [[vModelText, numberOptions.value.displayOrder, void 0, {
          number: !0
        }]])])]), createElementVNode("div", formGroupProps_4, [renderCache[18] || (renderCache[18] = createElementVNode("label", {
          class: "form-label"
        }, "姓名", -1)), withDirectives(createElementVNode("input", {
          "onUpdate:modelValue": renderCache[3] || (renderCache[3] = input_12 => numberOptions.value.name = input_12),
          type: "text",
          class: "form-input",
          placeholder: "候选人姓名",
          onKeydown: withKeys(onClick_7, ["enter"])
        }, null, 544), [[vModelText, numberOptions.value.name]])])]), createElementVNode("div", modalFootProps_2, [createElementVNode("button", {
          class: "modal-btn ghost",
          disabled: disabledFilter_2.value,
          onClick: onClick_6
        }, "取消", 8, disabledProps_3), createElementVNode("button", {
          class: "modal-btn primary",
          disabled: disabledFilter_2.value,
          onClick: onClick_7
        }, toDisplayString(disabledFilter_2.value ? "保存中..." : "保存"), 9, disabledProps_4)])])])) : createCommentVNode("", !0)]);
      };
    }
  }),
  at = applyScopeId(Qe, [["__scopeId", "data-v-4c5e1dfb"]]);

export { at }
export default at
</script>
