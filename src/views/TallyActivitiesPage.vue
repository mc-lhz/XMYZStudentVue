<script>
/**
 * TallyActivitiesPage —— 逆向还原组件
 * 来源 chunk: TallyActivitiesPage-Ck1JhJya.js
 * 路由: /admin/tally   name=admin-tally   层级=2   需登录=是
 * 职责: 实时唱票管理
 * 说明: 保留原编译后的 render 函数（真实 Vue3 运行时 API 调用）。
 *       转写为 template 风险极高且无法保证与原始 DOM/动画 100% 一致，
 *       故按还原规范保留 render 并标注；setup 业务逻辑为原产物逐句还原。
 */
/*!
 * 页面模块：实时唱票管理（TallyActivitiesPage）
 * 路由：/admin/tally   name=admin-tally   层级=2   需登录=是
 * 功能：登录后的「实时唱票管理」页面，承载该业务模块的视图与交互逻辑。
 * 来源：assets/TallyActivitiesPage-Ck1JhJya.js    站点：https://xmyzstudent.com/    日期：2026-07-21
 */
/* 导入：应用入口模块 —— Vue 运行时渲染辅助 / 全局状态(useUserStore) / 路由(useRouter) / Toast(useToast) 等 */
import { defineComponent, ref, onMounted, createElementBlock, createVNode, createElementVNode, createCommentVNode, createTextVNode, Fragment, renderList, withModifiers, withDirectives, vModelText, withKeys, toDisplayString, useToast, normalizeClass, useRouter, openBlock, applyScopeId } from "@/shared/runtime";
/* 导入：通用组件 —— 页面公共头部组件 */
import { PageHeader } from "@/components/PageHeader.vue";
/* 导入：通用组件 —— 页面公共底部组件 */
import { PageFooter } from "@/components/PageFooter.vue";
/* 导入：通用组件 —— 面包屑导航组件 */
import { PageBreadcrumb } from "@/components/PageBreadcrumb.vue";
/* 导入：本地模块 tally（站点内功能模块） */
import { getAdminTallyActivities, createAdminTallyActivities, updateAdminTallyActivities, deleteAdminTallyActivities } from "@/api/tally";
/* 模板属性配置：page-container */
const local_zba2 = {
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
  emptyContainerProps = {
    key: 0,
    class: "empty-container"
  },
  tableWrapperProps = {
    key: 1,
    class: "table-wrapper"
  },
  dataTableProps = {
    class: "data-table"
  },
  cellTitleProps = {
    class: "cell-title"
  },
  cellTimeProps = {
    class: "cell-time"
  },
  rowActionsProps = {
    class: "row-actions"
  },
  clickProps = ["onClick"],
  clickProps_2 = ["onClick"],
  clickProps_3 = ["onClick"],
  clickProps_4 = ["onClick"],
  valuechangeProps = ["value", "onChange"],
  clickProps_5 = ["onClick"],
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
  Ct = defineComponent({
    __name: "TallyActivitiesPage",
    setup(event) {
      const useRouter1 = useRouter(),
        useToast1 = useToast(),
        isNumValue = ref(!0),
        refVal2 = ref([]),
        isNumValue_2 = ref(!1),
        refVal4 = ref(""),
        disabledFilter = ref(!1);
      function checkCondition(input_2) {
        return input_2 === 0 ? "待开始" : input_2 === 1 ? "进行中" : "已结束";
      }
      function checkCondition_2(input_3) {
        return input_3 === 0 ? "pending" : input_3 === 1 ? "live" : "ended";
      }
      function formatValue(input_4) {
        return input_4 ? new Date(input_4).toLocaleString("zh-CN") : "—";
      }
      async function loadData() {
        isNumValue.value = !0;
        try {
          const adminTallyActivitiesResponse = await getAdminTallyActivities();
          adminTallyActivitiesResponse.data.code === 200 ? refVal2.value = adminTallyActivitiesResponse.data.data || [] : useToast1.error(adminTallyActivitiesResponse.data.message || "加载失败");
        } catch (value) {
          useToast1.error(value?.message || "网络错误");
        } finally {
          isNumValue.value = !1;
        }
      }
      function onClick_2() {
        refVal4.value = "", isNumValue_2.value = !0;
      }
      function onClick_3() {
        disabledFilter.value || (isNumValue_2.value = !1);
      }
      async function onClick_4() {
        const trimmedText = refVal4.value.trim();
        if (!trimmedText) {
          useToast1.warning("请输入活动标题");
          return;
        }
        disabledFilter.value = !0;
        try {
          const adminTallyActivitiesResponse_2 = await createAdminTallyActivities(trimmedText);
          adminTallyActivitiesResponse_2.data.code === 200 ? (useToast1.success("已创建"), isNumValue_2.value = !1, await loadData()) : useToast1.error(adminTallyActivitiesResponse_2.data.message || "创建失败");
        } catch (value_2) {
          useToast1.error(value_2?.message || "网络错误");
        } finally {
          disabledFilter.value = !1;
        }
      }
      async function loadData_2(status_2, extra) {
        const target = extra.target,
          numValue = Number(target.value);
        if (numValue !== status_2.status) try {
          const adminTallyActivitiesResponse_3 = await updateAdminTallyActivities(status_2.id, {
            status: numValue
          });
          adminTallyActivitiesResponse_3.data.code === 200 ? (useToast1.success("状态已更新"), await loadData()) : (useToast1.error(adminTallyActivitiesResponse_3.data.message || "更新失败"), target.value = String(status_2.status));
        } catch (value_3) {
          useToast1.error(value_3?.message || "网络错误"), target.value = String(status_2.status);
        }
      }
      async function loadData_3(entry) {
        if (confirm(`确认删除活动「${entry.title}」？
候选人与唱票记录将一并删除，不可恢复。`)) try {
          const adminTallyActivitiesResponse_4 = await deleteAdminTallyActivities(entry.id);
          adminTallyActivitiesResponse_4.data.code === 200 ? (useToast1.success("已删除"), await loadData()) : useToast1.error(adminTallyActivitiesResponse_4.data.message || "删除失败");
        } catch (value_4) {
          useToast1.error(value_4?.message || "网络错误");
        }
      }
      function navigateTo(targetId) {
        useRouter1.push(`/admin/tally/activities/${targetId}/edit`);
      }
      function navigateTo_2(targetId_2) {
        useRouter1.push(`/admin/tally/activities/${targetId_2}/control`);
      }
      function helperFn11(targetId_3) {
        return `${window.location.origin}/tally/screen/${targetId_3}`;
      }
      function helperFn12(input_10) {
        const localValue_8 = helperFn11(input_10);
        navigator.clipboard.writeText(localValue_8).then(() => useToast1.success(`已复制大屏链接：${localValue_8}`), () => useToast1.error(`复制失败：${localValue_8}`));
      }
      function helperFn13(input_11) {
        window.open(helperFn11(input_11), "_blank", "noopener,noreferrer");
      }
      return onMounted(loadData), /* 渲染函数：构建组件模板 DOM 结构 */(item, renderCache) => (openBlock(), createElementBlock("div", local_zba2, [createVNode(PageHeader, {
        "back-to": "/"
      }), createElementVNode("main", pageContentProps, [createElementVNode("div", contentContainerProps, [createElementVNode("div", breadcrumbWrapperProps, [createVNode(PageBreadcrumb)]), createElementVNode("div", {
        class: "page-header-section"
      }, [createElementVNode("div", {
        class: "header-main"
      }, [renderCache[2] || (renderCache[2] = createElementVNode("div", {
        class: "header-text"
      }, [createElementVNode("h1", {
        class: "page-title"
      }, "实时唱票管理"), createElementVNode("p", {
        class: "page-subtitle"
      }, "管理活动、候选人、唱票控制台")], -1)), createElementVNode("div", {
        class: "header-actions"
      }, [createElementVNode("button", {
        class: "action-button primary",
        onClick: onClick_2
      }, [...(renderCache[1] || (renderCache[1] = [createElementVNode("svg", {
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
      })], -1), createTextVNode(" 新建活动 ", -1)]))])])])]), isNumValue.value ? (openBlock(), createElementBlock("div", loadingContainerProps, [...(renderCache[3] || (renderCache[3] = [createElementVNode("div", {
        class: "loading-spinner"
      }, null, -1), createElementVNode("p", null, "加载中...", -1)]))])) : (openBlock(), createElementBlock(Fragment, {
        key: 1
      }, [refVal2.value.length === 0 ? (openBlock(), createElementBlock("div", emptyContainerProps, [renderCache[4] || (renderCache[4] = createElementVNode("div", {
        class: "empty-icon"
      }, [createElementVNode("svg", {
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        "stroke-width": "1.5"
      }, [createElementVNode("path", {
        d: "M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"
      })])], -1)), renderCache[5] || (renderCache[5] = createElementVNode("h2", null, "暂无唱票活动", -1)), renderCache[6] || (renderCache[6] = createElementVNode("p", null, "点击右上角「新建活动」开始", -1)), createElementVNode("button", {
        class: "empty-action-btn",
        onClick: onClick_2
      }, "新建第一个活动")])) : (openBlock(), createElementBlock("div", tableWrapperProps, [createElementVNode("table", dataTableProps, [renderCache[8] || (renderCache[8] = createElementVNode("thead", null, [createElementVNode("tr", null, [createElementVNode("th", null, "标题"), createElementVNode("th", {
        class: "col-status"
      }, "状态"), createElementVNode("th", {
        class: "col-time"
      }, "创建时间"), createElementVNode("th", {
        class: "col-actions"
      }, "操作")])], -1)), createElementVNode("tbody", null, [(openBlock(!0), createElementBlock(Fragment, null, renderList(refVal2.value, entry_2 => (openBlock(), createElementBlock("tr", {
        key: entry_2.id
      }, [createElementVNode("td", cellTitleProps, toDisplayString(entry_2.title), 1), createElementVNode("td", null, [createElementVNode("span", {
        class: normalizeClass(["badge", checkCondition_2(entry_2.status)])
      }, toDisplayString(checkCondition(entry_2.status)), 3)]), createElementVNode("td", cellTimeProps, toDisplayString(formatValue(entry_2.createdAt)), 1), createElementVNode("td", null, [createElementVNode("div", rowActionsProps, [createElementVNode("button", {
        class: "act-btn",
        onClick: item_2 => navigateTo(entry_2.id)
      }, "配置候选人", 8, clickProps), createElementVNode("button", {
        class: "act-btn primary",
        onClick: item_3 => navigateTo_2(entry_2.id)
      }, "唱票控制台", 8, clickProps_2), createElementVNode("button", {
        class: "act-btn",
        onClick: item_4 => helperFn13(entry_2.id)
      }, "打开大屏", 8, clickProps_3), createElementVNode("button", {
        class: "act-btn",
        onClick: item_5 => helperFn12(entry_2.id)
      }, "复制大屏链接", 8, clickProps_4), createElementVNode("select", {
        class: "status-select",
        value: entry_2.status,
        onChange: input_16 => loadData_2(entry_2, input_16)
      }, [...(renderCache[7] || (renderCache[7] = [createElementVNode("option", {
        value: 0
      }, "待开始", -1), createElementVNode("option", {
        value: 1
      }, "进行中", -1), createElementVNode("option", {
        value: 2
      }, "已结束", -1)]))], 40, valuechangeProps), createElementVNode("button", {
        class: "act-btn danger",
        onClick: input_17 => loadData_3(entry_2)
      }, "删除", 8, clickProps_5)])])]))), 128))])])]))], 64))])]), createVNode(PageFooter), isNumValue_2.value ? (openBlock(), createElementBlock("div", {
        key: 0,
        class: "modal-mask",
        onClick: withModifiers(onClick_3, ["self"])
      }, [createElementVNode("div", modalProps, [createElementVNode("header", {
        class: "modal-head"
      }, [renderCache[10] || (renderCache[10] = createElementVNode("h2", null, "新建活动", -1)), createElementVNode("button", {
        class: "modal-close",
        onClick: onClick_3
      }, [...(renderCache[9] || (renderCache[9] = [createElementVNode("svg", {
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
      })], -1)]))])]), createElementVNode("div", modalBodyProps, [createElementVNode("div", formGroupProps, [renderCache[11] || (renderCache[11] = createElementVNode("label", {
        class: "form-label"
      }, "活动标题", -1)), withDirectives(createElementVNode("input", {
        "onUpdate:modelValue": renderCache[0] || (renderCache[0] = input_18 => refVal4.value = input_18),
        type: "text",
        class: "form-input",
        placeholder: "例：2026 年校园歌手大赛决赛",
        onKeydown: withKeys(onClick_4, ["enter"])
      }, null, 544), [[vModelText, refVal4.value]])])]), createElementVNode("div", modalFootProps, [createElementVNode("button", {
        class: "modal-btn ghost",
        disabled: disabledFilter.value,
        onClick: onClick_3
      }, "取消", 8, disabledProps), createElementVNode("button", {
        class: "modal-btn primary",
        disabled: disabledFilter.value,
        onClick: onClick_4
      }, toDisplayString(disabledFilter.value ? "创建中..." : "确认创建"), 9, disabledProps_2)])])])) : createCommentVNode("", !0)]));
    }
  }),
  Bt = applyScopeId(Ct, [["__scopeId", "data-v-3fe3aa58"]]);

export { Bt }
export default Bt
</script>
