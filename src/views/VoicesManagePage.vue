<script>
/**
 * VoicesManagePage —— 逆向还原组件
 * 来源 chunk: VoicesManagePage-BtE1k-VN.js
 * 路由: /admin/voices   name=admin-voices   层级=2   需登录=是
 * 职责: 跨代留声管理
 * 说明: 保留原编译后的 render 函数（真实 Vue3 运行时 API 调用）。
 *       转写为 template 风险极高且无法保证与原始 DOM/动画 100% 一致，
 *       故按还原规范保留 render 并标注；setup 业务逻辑为原产物逐句还原。
 */
/*!
 * 页面模块：跨代留声管理（VoicesManagePage-BtE1k-VN）
 * 路由：/admin/voices   name=admin-voices   层级=2   需登录=是
 * 功能：登录后的「跨代留声管理」页面，承载该业务模块的视图与交互逻辑。
 * 来源：assets/VoicesManagePage-BtE1k-VN.js    站点：https://xmyzstudent.com/    日期：2026-07-21
 */
/* 导入：应用入口模块 —— Vue 运行时渲染辅助 / 全局状态(useUserStore) / 路由(useRouter) / Toast(useToast) 等 */
import { defineComponent, ref, onMounted, createElementBlock, createVNode, createElementVNode, createCommentVNode, withCtx, resolveComponent, Fragment, renderList, toDisplayString, normalizeClass, withDirectives, deepDirectiveOptions, vModelText, withKeys, useToast, createTextVNode, unref, createBlock, openBlock, applyScopeId } from "@/shared/runtime";
/* 导入：通用组件 —— 页面公共头部组件 */
import { PageHeader } from "@/components/PageHeader.vue";
/* 导入：通用组件 —— 页面公共底部组件 */
import { PageFooter } from "@/components/PageFooter.vue";
/* 导入：本地模块 voices（站点内功能模块） */
import { getAdminVoicesStats as getAdminVoicesStats, getAdminVoicesQuestions as getAdminVoicesQuestions, getAdminVoicesAnswers as getAdminVoicesAnswers, getAdminVoicesReports as getAdminVoicesReports, helper_zb59, takedownAdminVoicesQuestions, restoreAdminVoicesQuestions as restoreAdminVoicesQuestions, takedownAdminVoicesAnswers, restoreAdminVoicesAnswers as restoreAdminVoicesAnswers, handleAdminVoicesReports } from "@/api/voices";
const pageContainerProps = {
    class: "page-container"
  },
  pageContentProps = {
    class: "page-content"
  },
  contentContainerProps = {
    class: "content-container"
  },
  pageTitleRowProps = {
    class: "page-title-row"
  },
  tabsProps = {
    class: "tabs"
  },
  clickProps = ["onClick"],
  staticProps0 = {
    key: 0
  },
  statsGridProps = {
    key: 0,
    class: "stats-grid"
  },
  statCardProps = {
    class: "stat-card"
  },
  statNumProps = {
    class: "stat-num"
  },
  statCardProps_2 = {
    class: "stat-card"
  },
  statNumProps_2 = {
    class: "stat-num"
  },
  statCardProps_3 = {
    class: "stat-card"
  },
  statNumProps_3 = {
    class: "stat-num"
  },
  statCardProps_4 = {
    class: "stat-card"
  },
  statNumProps_4 = {
    class: "stat-num"
  },
  statCardProps_5 = {
    class: "stat-card"
  },
  identityStatsProps = {
    key: 1,
    class: "identity-stats"
  },
  staticProps1 = {
    key: 1
  },
  filterRowProps = {
    class: "filter-row"
  },
  totalHintProps = {
    class: "total-hint"
  },
  tableWrapProps = {
    class: "table-wrap"
  },
  dataTableProps = {
    class: "data-table"
  },
  colContentProps = {
    class: "col-content"
  },
  colTimeProps = {
    class: "col-time"
  },
  clickProps_2 = ["onClick"],
  staticProps0_2 = {
    key: 0
  },
  pagerProps = {
    class: "pager"
  },
  disabledProps = ["disabled"],
  disabledProps_2 = ["disabled"],
  staticProps2 = {
    key: 2
  },
  filterRowProps_2 = {
    class: "filter-row"
  },
  totalHintProps_2 = {
    class: "total-hint"
  },
  tableWrapProps_2 = {
    class: "table-wrap"
  },
  dataTableProps_2 = {
    class: "data-table"
  },
  colContentProps_2 = {
    class: "col-content"
  },
  colContentProps_3 = {
    class: "col-content"
  },
  colTimeProps_2 = {
    class: "col-time"
  },
  clickProps_3 = ["onClick"],
  staticProps0_3 = {
    key: 0
  },
  pagerProps_2 = {
    class: "pager"
  },
  disabledProps_3 = ["disabled"],
  disabledProps_4 = ["disabled"],
  staticProps3 = {
    key: 3
  },
  filterRowProps_3 = {
    class: "filter-row"
  },
  totalHintProps_3 = {
    class: "total-hint"
  },
  tableWrapProps_3 = {
    class: "table-wrap"
  },
  dataTableProps_3 = {
    class: "data-table"
  },
  colContentProps_4 = {
    class: "col-content"
  },
  colContentProps_5 = {
    class: "col-content"
  },
  colTimeProps_3 = {
    class: "col-time"
  },
  clickProps_4 = ["onClick"],
  clickProps_5 = ["onClick"],
  statusOkProps = {
    key: 1,
    class: "status-ok"
  },
  staticProps0_4 = {
    key: 0
  },
  pagerProps_3 = {
    class: "pager"
  },
  disabledProps_5 = ["disabled"],
  disabledProps_6 = ["disabled"],
  VoicesManagePageConst0 = 20,
  he = defineComponent({
    __name: "VoicesManagePage",
    setup(item_2) {
      const useToast1 = useToast(),
        refVal = ref("stats"),
        questionCount_2 = ref(null);
      async function loadData() {
        try {
          const adminVoicesStatsResponse = await getAdminVoicesStats();
          adminVoicesStatsResponse.data.code === 200 ? questionCount_2.value = adminVoicesStatsResponse.data.data : useToast1.error(adminVoicesStatsResponse.data.message || "统计加载失败");
        } catch {
          useToast1.error("统计加载失败（可能没有 voices.manage 权限）");
        }
      }
      const records_2 = ref([]),
        refVal4 = ref(""),
        refVal5 = ref(""),
        page_2 = ref(1),
        total_2 = ref(0),
        isNumValue = ref(!1);
      async function loadData_2(input_2 = !1) {
        input_2 && (page_2.value = 1), isNumValue.value = !0;
        try {
          const adminVoicesQuestionsResponse = await getAdminVoicesQuestions({
            status: refVal4.value === "" ? void 0 : refVal4.value,
            keyword: refVal5.value || void 0,
            page: page_2.value,
            size: VoicesManagePageConst0
          });
          adminVoicesQuestionsResponse.data.code === 200 ? (records_2.value = adminVoicesQuestionsResponse.data.data.records, total_2.value = adminVoicesQuestionsResponse.data.data.total) : useToast1.error(adminVoicesQuestionsResponse.data.message || "加载失败");
        } catch {
          useToast1.error("加载失败");
        } finally {
          isNumValue.value = !1;
        }
      }
      async function loadData_3(status_2) {
        const flag = status_2.status === 0;
        if (!(flag && !confirm(`确认下架该问题？
「${status_2.content}」
下架后墙上不可见，其回答也一并隐藏。`))) try {
          const adminVoicesQuestionsResponse_2 = flag ? await takedownAdminVoicesQuestions(status_2.id) : await restoreAdminVoicesQuestions(status_2.id);
          adminVoicesQuestionsResponse_2.data.code === 200 ? (useToast1.success(flag ? "已下架" : "已恢复"), await loadData_2()) : useToast1.error(adminVoicesQuestionsResponse_2.data.message || "操作失败");
        } catch {
          useToast1.error("操作失败");
        }
      }
      const records_3 = ref([]),
        refVal10 = ref(""),
        refVal11 = ref(""),
        refVal12 = ref(""),
        page_3 = ref(1),
        total_3 = ref(0),
        isNumValue_2 = ref(!1);
      async function loadData_4(input_4 = !1) {
        input_4 && (page_3.value = 1), isNumValue_2.value = !0;
        try {
          const adminVoicesAnswersResponse = await getAdminVoicesAnswers({
            status: refVal10.value === "" ? void 0 : refVal10.value,
            keyword: refVal11.value || void 0,
            questionId: refVal12.value ? Number(refVal12.value) : void 0,
            page: page_3.value,
            size: VoicesManagePageConst0
          });
          adminVoicesAnswersResponse.data.code === 200 ? (records_3.value = adminVoicesAnswersResponse.data.data.records, total_3.value = adminVoicesAnswersResponse.data.data.total) : useToast1.error(adminVoicesAnswersResponse.data.message || "加载失败");
        } catch {
          useToast1.error("加载失败");
        } finally {
          isNumValue_2.value = !1;
        }
      }
      async function loadData_5(status_3) {
        const flag_2 = status_3.status === 0;
        if (!(flag_2 && !confirm(`确认下架该回答？
「${status_3.content}」`))) try {
          const adminVoicesAnswersResponse_2 = flag_2 ? await takedownAdminVoicesAnswers(status_3.id) : await restoreAdminVoicesAnswers(status_3.id);
          adminVoicesAnswersResponse_2.data.code === 200 ? (useToast1.success(flag_2 ? "已下架" : "已恢复"), await loadData_4()) : useToast1.error(adminVoicesAnswersResponse_2.data.message || "操作失败");
        } catch {
          useToast1.error("操作失败");
        }
      }
      const records_4 = ref([]),
        refVal17 = ref(0),
        page_4 = ref(1),
        total_4 = ref(0),
        isNumValue_3 = ref(!1);
      async function loadData_6(input_6 = !1) {
        input_6 && (page_4.value = 1), isNumValue_3.value = !0;
        try {
          const adminVoicesReportsResponse = await getAdminVoicesReports({
            status: refVal17.value === "" ? void 0 : refVal17.value,
            page: page_4.value,
            size: VoicesManagePageConst0
          });
          adminVoicesReportsResponse.data.code === 200 ? (records_4.value = adminVoicesReportsResponse.data.data.records, total_4.value = adminVoicesReportsResponse.data.data.total) : useToast1.error(adminVoicesReportsResponse.data.message || "加载失败");
        } catch {
          useToast1.error("加载失败");
        } finally {
          isNumValue_3.value = !1;
        }
      }
      async function loadData_7(item_3) {
        try {
          const handleAdminVoicesReportsResult = await handleAdminVoicesReports(item_3.id);
          handleAdminVoicesReportsResult.data.code === 200 ? (useToast1.success("已标记处理"), await loadData_6()) : useToast1.error(handleAdminVoicesReportsResult.data.message || "操作失败");
        } catch {
          useToast1.error("操作失败");
        }
      }
      async function loadData_8(targetType_2) {
        if (confirm(`确认下架该${targetType_2.targetType === 1 ? "问题" : "回答"}并标记举报已处理？
「${targetType_2.targetContent}」`)) try {
          const adminVoicesQuestionsResponse_3 = targetType_2.targetType === 1 ? await takedownAdminVoicesQuestions(targetType_2.targetId) : await takedownAdminVoicesAnswers(targetType_2.targetId);
          if (adminVoicesQuestionsResponse_3.data.code !== 200) {
            useToast1.error(adminVoicesQuestionsResponse_3.data.message || "下架失败");
            return;
          }
          await handleAdminVoicesReports(targetType_2.id), useToast1.success("已下架并处理"), await loadData_6();
        } catch {
          useToast1.error("操作失败");
        }
      }
      function helperFn11(input_9) {
        refVal.value = input_9, input_9 === "stats" && loadData(), input_9 === "questions" && records_2.value.length === 0 && loadData_2(!0), input_9 === "answers" && records_3.value.length === 0 && loadData_4(!0), input_9 === "reports" && loadData_6(!0);
      }
      function formatValue(input_10) {
        return new Date(input_10).toLocaleString("zh-CN");
      }
      return onMounted(loadData), /* 渲染函数：构建组件模板 DOM 结构 */(event, renderCache) => {
        const routerLinkComponent = resolveComponent("router-link");
        return openBlock(), createElementBlock("div", pageContainerProps, [createVNode(PageHeader, {
          "back-to": "/"
        }), createElementVNode("main", pageContentProps, [createElementVNode("div", contentContainerProps, [createElementVNode("div", pageTitleRowProps, [renderCache[21] || (renderCache[21] = createElementVNode("h1", {
          class: "page-title"
        }, "跨代留声管理", -1)), createVNode(routerLinkComponent, {
          class: "preview-link",
          to: "/voices",
          target: "_blank"
        }, {
          default: withCtx(() => [...(renderCache[20] || (renderCache[20] = [createTextVNode("查看活动页 →", -1)]))]),
          _: 1
        })]), createElementVNode("div", tabsProps, [(openBlock(), createElementBlock(Fragment, null, renderList([{
          key: "stats",
          label: "统计"
        }, {
          key: "questions",
          label: "问题管理"
        }, {
          key: "answers",
          label: "回答管理"
        }, {
          key: "reports",
          label: "举报处理"
        }], listItem => createElementVNode("button", {
          key: listItem.key,
          class: normalizeClass(["tab", {
            "tab--active": refVal.value === listItem.key
          }]),
          type: "button",
          onClick: event_2 => helperFn11(listItem.key)
        }, toDisplayString(listItem.label), 11, clickProps)), 64))]), refVal.value === "stats" ? (openBlock(), createElementBlock("section", staticProps0, [questionCount_2.value ? (openBlock(), createElementBlock("div", statsGridProps, [createElementVNode("div", statCardProps, [createElementVNode("div", statNumProps, toDisplayString(questionCount_2.value.questionCount), 1), renderCache[22] || (renderCache[22] = createElementVNode("div", {
          class: "stat-label"
        }, "在线问题", -1))]), createElementVNode("div", statCardProps_2, [createElementVNode("div", statNumProps_2, toDisplayString(questionCount_2.value.answerCount), 1), renderCache[23] || (renderCache[23] = createElementVNode("div", {
          class: "stat-label"
        }, "在线回答", -1))]), createElementVNode("div", statCardProps_3, [createElementVNode("div", statNumProps_3, toDisplayString(questionCount_2.value.bindCount), 1), renderCache[24] || (renderCache[24] = createElementVNode("div", {
          class: "stat-label"
        }, "身份登记人数", -1))]), createElementVNode("div", statCardProps_4, [createElementVNode("div", statNumProps_4, toDisplayString(questionCount_2.value.takedownQuestionCount) + " / " + toDisplayString(questionCount_2.value.takedownAnswerCount), 1), renderCache[25] || (renderCache[25] = createElementVNode("div", {
          class: "stat-label"
        }, "已下架 问题/回答", -1))]), createElementVNode("div", statCardProps_5, [createElementVNode("div", {
          class: normalizeClass(["stat-num", {
            "stat-num--warn": questionCount_2.value.pendingReportCount > 0
          }])
        }, toDisplayString(questionCount_2.value.pendingReportCount), 3), renderCache[26] || (renderCache[26] = createElementVNode("div", {
          class: "stat-label"
        }, "待处理举报", -1))])])) : createCommentVNode("", !0), questionCount_2.value ? (openBlock(), createElementBlock("div", identityStatsProps, [(openBlock(), createElementBlock(Fragment, null, renderList([1, 2, 3, 4], listItem_2 => createElementVNode("div", {
          key: listItem_2,
          class: "identity-stat"
        }, [createTextVNode(toDisplayString(unref(helper_zb59)(listItem_2)) + "：", 1), createElementVNode("b", null, toDisplayString(questionCount_2.value.bindCountByIdentity?.[listItem_2] ?? 0), 1), renderCache[27] || (renderCache[27] = createTextVNode(" 人 ", -1))])), 64))])) : createCommentVNode("", !0)])) : createCommentVNode("", !0), refVal.value === "questions" ? (openBlock(), createElementBlock("section", staticProps1, [createElementVNode("div", filterRowProps, [withDirectives(createElementVNode("select", {
          "onUpdate:modelValue": renderCache[0] || (renderCache[0] = input_12 => refVal4.value = input_12),
          class: "filter-select",
          onChange: renderCache[1] || (renderCache[1] = input_13 => loadData_2(!0))
        }, [...(renderCache[28] || (renderCache[28] = [createElementVNode("option", {
          value: ""
        }, "全部状态", -1), createElementVNode("option", {
          value: 0
        }, "正常", -1), createElementVNode("option", {
          value: 1
        }, "已下架", -1)]))], 544), [[deepDirectiveOptions, refVal4.value]]), withDirectives(createElementVNode("input", {
          "onUpdate:modelValue": renderCache[2] || (renderCache[2] = input_14 => refVal5.value = input_14),
          class: "filter-input",
          placeholder: "搜索问题内容",
          onKeydown: renderCache[3] || (renderCache[3] = withKeys(input_15 => loadData_2(!0), ["enter"]))
        }, null, 544), [[vModelText, refVal5.value]]), createElementVNode("button", {
          class: "btn",
          type: "button",
          onClick: renderCache[4] || (renderCache[4] = input_16 => loadData_2(!0))
        }, "搜索"), createElementVNode("span", totalHintProps, "共 " + toDisplayString(total_2.value) + " 条", 1)]), createElementVNode("div", tableWrapProps, [createElementVNode("table", dataTableProps, [renderCache[30] || (renderCache[30] = createElementVNode("thead", null, [createElementVNode("tr", null, [createElementVNode("th", null, "ID"), createElementVNode("th", {
          class: "col-content"
        }, "内容"), createElementVNode("th", null, "提问人"), createElementVNode("th", null, "投放给"), createElementVNode("th", null, "回答数"), createElementVNode("th", null, "状态"), createElementVNode("th", null, "时间"), createElementVNode("th", null, "操作")])], -1)), createElementVNode("tbody", null, [(openBlock(!0), createElementBlock(Fragment, null, renderList(records_2.value, status_4 => (openBlock(), createElementBlock("tr", {
          key: status_4.id,
          class: normalizeClass({
            "row-takedown": status_4.status !== 0
          })
        }, [createElementVNode("td", null, toDisplayString(status_4.id), 1), createElementVNode("td", colContentProps, [createVNode(routerLinkComponent, {
          to: `/voices/question/${status_4.id}`,
          target: "_blank"
        }, {
          default: withCtx(() => [createTextVNode(toDisplayString(status_4.content), 1)]),
          _: 2
        }, 1032, ["to"])]), createElementVNode("td", null, toDisplayString(status_4.askerIdentityLabel) + "（uid:" + toDisplayString(status_4.askerUserId) + "）", 1), createElementVNode("td", null, toDisplayString(status_4.targetIdentities.map(item => unref(helper_zb59)(item)).join("、")), 1), createElementVNode("td", null, toDisplayString(status_4.answerCount), 1), createElementVNode("td", null, [createElementVNode("span", {
          class: normalizeClass(status_4.status === 0 ? "status-ok" : "status-down")
        }, toDisplayString(status_4.status === 0 ? "正常" : "已下架"), 3)]), createElementVNode("td", colTimeProps, toDisplayString(formatValue(status_4.createdAt)), 1), createElementVNode("td", null, [createElementVNode("button", {
          class: normalizeClass(["btn btn--sm", {
            "btn--danger": status_4.status === 0
          }]),
          type: "button",
          onClick: input_17 => loadData_3(status_4)
        }, toDisplayString(status_4.status === 0 ? "下架" : "恢复"), 11, clickProps_2)])], 2))), 128)), !isNumValue.value && records_2.value.length === 0 ? (openBlock(), createElementBlock("tr", staticProps0_2, [...(renderCache[29] || (renderCache[29] = [createElementVNode("td", {
          colspan: "8",
          class: "empty-cell"
        }, "暂无数据", -1)]))])) : createCommentVNode("", !0)])])]), createElementVNode("div", pagerProps, [createElementVNode("button", {
          class: "btn btn--sm",
          type: "button",
          disabled: page_2.value <= 1,
          onClick: renderCache[5] || (renderCache[5] = input_18 => {
            page_2.value--, loadData_2();
          })
        }, "上一页", 8, disabledProps), createElementVNode("span", null, "第 " + toDisplayString(page_2.value) + " 页", 1), createElementVNode("button", {
          class: "btn btn--sm",
          type: "button",
          disabled: page_2.value * VoicesManagePageConst0 >= total_2.value,
          onClick: renderCache[6] || (renderCache[6] = input_19 => {
            page_2.value++, loadData_2();
          })
        }, "下一页", 8, disabledProps_2)])])) : createCommentVNode("", !0), refVal.value === "answers" ? (openBlock(), createElementBlock("section", staticProps2, [createElementVNode("div", filterRowProps_2, [withDirectives(createElementVNode("select", {
          "onUpdate:modelValue": renderCache[7] || (renderCache[7] = input_20 => refVal10.value = input_20),
          class: "filter-select",
          onChange: renderCache[8] || (renderCache[8] = input_21 => loadData_4(!0))
        }, [...(renderCache[31] || (renderCache[31] = [createElementVNode("option", {
          value: ""
        }, "全部状态", -1), createElementVNode("option", {
          value: 0
        }, "正常", -1), createElementVNode("option", {
          value: 1
        }, "已下架", -1)]))], 544), [[deepDirectiveOptions, refVal10.value]]), withDirectives(createElementVNode("input", {
          "onUpdate:modelValue": renderCache[9] || (renderCache[9] = input_22 => refVal12.value = input_22),
          class: "filter-input filter-input--narrow",
          placeholder: "问题ID",
          onKeydown: renderCache[10] || (renderCache[10] = withKeys(input_23 => loadData_4(!0), ["enter"]))
        }, null, 544), [[vModelText, refVal12.value]]), withDirectives(createElementVNode("input", {
          "onUpdate:modelValue": renderCache[11] || (renderCache[11] = input_24 => refVal11.value = input_24),
          class: "filter-input",
          placeholder: "搜索回答内容",
          onKeydown: renderCache[12] || (renderCache[12] = withKeys(input_25 => loadData_4(!0), ["enter"]))
        }, null, 544), [[vModelText, refVal11.value]]), createElementVNode("button", {
          class: "btn",
          type: "button",
          onClick: renderCache[13] || (renderCache[13] = input_26 => loadData_4(!0))
        }, "搜索"), createElementVNode("span", totalHintProps_2, "共 " + toDisplayString(total_3.value) + " 条", 1)]), createElementVNode("div", tableWrapProps_2, [createElementVNode("table", dataTableProps_2, [renderCache[33] || (renderCache[33] = createElementVNode("thead", null, [createElementVNode("tr", null, [createElementVNode("th", null, "ID"), createElementVNode("th", {
          class: "col-content"
        }, "回答内容"), createElementVNode("th", {
          class: "col-content"
        }, "所属问题"), createElementVNode("th", null, "回答人"), createElementVNode("th", null, "状态"), createElementVNode("th", null, "时间"), createElementVNode("th", null, "操作")])], -1)), createElementVNode("tbody", null, [(openBlock(!0), createElementBlock(Fragment, null, renderList(records_3.value, status_5 => (openBlock(), createElementBlock("tr", {
          key: status_5.id,
          class: normalizeClass({
            "row-takedown": status_5.status !== 0
          })
        }, [createElementVNode("td", null, toDisplayString(status_5.id), 1), createElementVNode("td", colContentProps_2, toDisplayString(status_5.content), 1), createElementVNode("td", colContentProps_3, [createVNode(routerLinkComponent, {
          to: `/voices/question/${status_5.questionId}`,
          target: "_blank"
        }, {
          default: withCtx(() => [createTextVNode(toDisplayString(status_5.questionContent), 1)]),
          _: 2
        }, 1032, ["to"])]), createElementVNode("td", null, toDisplayString(status_5.answererIdentityLabel) + "（uid:" + toDisplayString(status_5.answererUserId) + "）", 1), createElementVNode("td", null, [createElementVNode("span", {
          class: normalizeClass(status_5.status === 0 ? "status-ok" : "status-down")
        }, toDisplayString(status_5.status === 0 ? "正常" : "已下架"), 3)]), createElementVNode("td", colTimeProps_2, toDisplayString(formatValue(status_5.createdAt)), 1), createElementVNode("td", null, [createElementVNode("button", {
          class: normalizeClass(["btn btn--sm", {
            "btn--danger": status_5.status === 0
          }]),
          type: "button",
          onClick: input_27 => loadData_5(status_5)
        }, toDisplayString(status_5.status === 0 ? "下架" : "恢复"), 11, clickProps_3)])], 2))), 128)), !isNumValue_2.value && records_3.value.length === 0 ? (openBlock(), createElementBlock("tr", staticProps0_3, [...(renderCache[32] || (renderCache[32] = [createElementVNode("td", {
          colspan: "7",
          class: "empty-cell"
        }, "暂无数据", -1)]))])) : createCommentVNode("", !0)])])]), createElementVNode("div", pagerProps_2, [createElementVNode("button", {
          class: "btn btn--sm",
          type: "button",
          disabled: page_3.value <= 1,
          onClick: renderCache[14] || (renderCache[14] = input_28 => {
            page_3.value--, loadData_4();
          })
        }, "上一页", 8, disabledProps_3), createElementVNode("span", null, "第 " + toDisplayString(page_3.value) + " 页", 1), createElementVNode("button", {
          class: "btn btn--sm",
          type: "button",
          disabled: page_3.value * VoicesManagePageConst0 >= total_3.value,
          onClick: renderCache[15] || (renderCache[15] = input_29 => {
            page_3.value++, loadData_4();
          })
        }, "下一页", 8, disabledProps_4)])])) : createCommentVNode("", !0), refVal.value === "reports" ? (openBlock(), createElementBlock("section", staticProps3, [createElementVNode("div", filterRowProps_3, [withDirectives(createElementVNode("select", {
          "onUpdate:modelValue": renderCache[16] || (renderCache[16] = input_30 => refVal17.value = input_30),
          class: "filter-select",
          onChange: renderCache[17] || (renderCache[17] = input_31 => loadData_6(!0))
        }, [...(renderCache[34] || (renderCache[34] = [createElementVNode("option", {
          value: 0
        }, "待处理", -1), createElementVNode("option", {
          value: 1
        }, "已处理", -1), createElementVNode("option", {
          value: ""
        }, "全部", -1)]))], 544), [[deepDirectiveOptions, refVal17.value]]), createElementVNode("span", totalHintProps_3, "共 " + toDisplayString(total_4.value) + " 条", 1)]), createElementVNode("div", tableWrapProps_3, [createElementVNode("table", dataTableProps_3, [renderCache[36] || (renderCache[36] = createElementVNode("thead", null, [createElementVNode("tr", null, [createElementVNode("th", null, "ID"), createElementVNode("th", null, "类型"), createElementVNode("th", {
          class: "col-content"
        }, "被举报内容"), createElementVNode("th", {
          class: "col-content"
        }, "举报理由"), createElementVNode("th", null, "对象状态"), createElementVNode("th", null, "举报人"), createElementVNode("th", null, "时间"), createElementVNode("th", null, "操作")])], -1)), createElementVNode("tbody", null, [(openBlock(!0), createElementBlock(Fragment, null, renderList(records_4.value, status_6 => (openBlock(), createElementBlock("tr", {
          key: status_6.id,
          class: normalizeClass({
            "row-takedown": status_6.status === 1
          })
        }, [createElementVNode("td", null, toDisplayString(status_6.id), 1), createElementVNode("td", null, toDisplayString(status_6.targetType === 1 ? "问题" : "回答"), 1), createElementVNode("td", colContentProps_4, [status_6.questionId ? (openBlock(), createBlock(routerLinkComponent, {
          key: 0,
          to: `/voices/question/${status_6.questionId}`,
          target: "_blank"
        }, {
          default: withCtx(() => [createTextVNode(toDisplayString(status_6.targetContent), 1)]),
          _: 2
        }, 1032, ["to"])) : (openBlock(), createElementBlock(Fragment, {
          key: 1
        }, [createTextVNode(toDisplayString(status_6.targetContent), 1)], 64))]), createElementVNode("td", colContentProps_5, toDisplayString(status_6.reason || "—"), 1), createElementVNode("td", null, [createElementVNode("span", {
          class: normalizeClass(status_6.targetStatus === 0 ? "status-ok" : "status-down")
        }, toDisplayString(status_6.targetStatus === 0 ? "正常" : status_6.targetStatus === 1 ? "已下架" : "已删除"), 3)]), createElementVNode("td", null, "uid:" + toDisplayString(status_6.reporterUserId), 1), createElementVNode("td", colTimeProps_3, toDisplayString(formatValue(status_6.createdAt)), 1), createElementVNode("td", null, [status_6.status === 0 ? (openBlock(), createElementBlock(Fragment, {
          key: 0
        }, [status_6.targetStatus === 0 ? (openBlock(), createElementBlock("button", {
          key: 0,
          class: "btn btn--sm btn--danger",
          type: "button",
          onClick: input_32 => loadData_8(status_6)
        }, " 下架并处理 ", 8, clickProps_4)) : createCommentVNode("", !0), createElementVNode("button", {
          class: "btn btn--sm",
          type: "button",
          onClick: input_33 => loadData_7(status_6)
        }, toDisplayString(status_6.targetStatus === 0 ? "忽略" : "标记已处理"), 9, clickProps_5)], 64)) : (openBlock(), createElementBlock("span", statusOkProps, "已处理"))])], 2))), 128)), !isNumValue_3.value && records_4.value.length === 0 ? (openBlock(), createElementBlock("tr", staticProps0_4, [...(renderCache[35] || (renderCache[35] = [createElementVNode("td", {
          colspan: "8",
          class: "empty-cell"
        }, "暂无举报", -1)]))])) : createCommentVNode("", !0)])])]), createElementVNode("div", pagerProps_3, [createElementVNode("button", {
          class: "btn btn--sm",
          type: "button",
          disabled: page_4.value <= 1,
          onClick: renderCache[18] || (renderCache[18] = input_34 => {
            page_4.value--, loadData_6();
          })
        }, "上一页", 8, disabledProps_5), createElementVNode("span", null, "第 " + toDisplayString(page_4.value) + " 页", 1), createElementVNode("button", {
          class: "btn btn--sm",
          type: "button",
          disabled: page_4.value * VoicesManagePageConst0 >= total_4.value,
          onClick: renderCache[19] || (renderCache[19] = input_35 => {
            page_4.value++, loadData_6();
          })
        }, "下一页", 8, disabledProps_6)])])) : createCommentVNode("", !0)])]), createVNode(PageFooter)]);
      };
    }
  }),
  Te = applyScopeId(he, [["__scopeId", "data-v-2aec8add"]]);

export { Te }
export default Te
</script>
