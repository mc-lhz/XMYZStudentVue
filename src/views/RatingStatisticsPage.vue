<script>
/**
 * RatingStatisticsPage —— 逆向还原组件
 * 来源 chunk: RatingStatisticsPage-CwAlkmsJ.js
 * 路由: /admin/rating/statistics   name=admin-rating-statistics   层级=3   需登录=是
 * 职责: 数据统计
 * 说明: 保留原编译后的 render 函数（真实 Vue3 运行时 API 调用）。
 *       转写为 template 风险极高且无法保证与原始 DOM/动画 100% 一致，
 *       故按还原规范保留 render 并标注；setup 业务逻辑为原产物逐句还原。
 */
/*!
 * 页面模块：数据统计（RatingStatisticsPage）
 * 路由：/admin/rating/statistics   name=admin-rating-statistics   层级=3   需登录=是
 * 功能：登录后的「数据统计」页面，承载该业务模块的视图与交互逻辑。
 * 来源：assets/RatingStatisticsPage-CwAlkmsJ.js    站点：https://xmyzstudent.com/    日期：2026-07-21
 */
/* 导入：应用入口模块 —— Vue 运行时渲染辅助 / 全局状态(useUserStore) / 路由(useRouter) / Toast(useToast) 等 */
import { defineComponent, useUserStore, ref, watch, computed, onMounted, useToast, useRouter, createElementBlock, createVNode, createElementVNode, Fragment, createCommentVNode, toDisplayString, normalizeClass, renderList, withDirectives, vModelText, openBlock, applyScopeId } from "@/shared/runtime";
/* 导入：通用组件 —— 评分控件组件（星级/评分） */
import { getStatisticsOverview, getStatisticsDailyRatings as getStatisticsDailyRatings } from "@/api/rating";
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
  overviewSectionProps = {
    key: 0,
    class: "overview-section"
  },
  overviewGridProps = {
    class: "overview-grid"
  },
  overviewCardProps = {
    class: "overview-card"
  },
  overviewValueProps = {
    class: "overview-value"
  },
  overviewCardProps_2 = {
    class: "overview-card"
  },
  overviewValueProps_2 = {
    class: "overview-value"
  },
  overviewCardProps_3 = {
    class: "overview-card"
  },
  overviewValueProps_3 = {
    class: "overview-value"
  },
  overviewCardProps_4 = {
    class: "overview-card"
  },
  overviewValueProps_4 = {
    class: "overview-value"
  },
  chartSectionProps = {
    class: "chart-section"
  },
  rangeSelectorProps = {
    class: "range-selector"
  },
  rangeTabsProps = {
    class: "range-tabs"
  },
  presetOptionsProps = {
    key: 0,
    class: "preset-options"
  },
  clickProps = ["onClick"],
  customRangeProps = {
    key: 1,
    class: "custom-range"
  },
  dateInputsProps = {
    class: "date-inputs"
  },
  chartContainerProps = {
    class: "chart-container"
  },
  chartLoadingProps = {
    key: 0,
    class: "chart-loading"
  },
  chartSummaryProps = {
    class: "chart-summary"
  },
  summaryItemProps = {
    class: "summary-item"
  },
  summaryValueProps = {
    class: "summary-value"
  },
  summaryItemProps_2 = {
    class: "summary-item"
  },
  summaryValueProps_2 = {
    class: "summary-value highlight"
  },
  summaryItemProps_3 = {
    class: "summary-item"
  },
  summaryValueProps_3 = {
    class: "summary-value"
  },
  chartWrapperProps = {
    class: "chart-wrapper"
  },
  lineChartProps = {
    class: "line-chart",
    viewBox: "0 0 100 60",
    preserveAspectRatio: "none"
  },
  dProps = ["d"],
  dProps_2 = ["d"],
  cxcyProps = ["cx", "cy"],
  yAxisProps = {
    class: "y-axis"
  },
  xAxisProps = {
    key: 0,
    class: "x-axis"
  },
  staticProps0 = {
    key: 0
  },
  dataListProps = {
    class: "data-list"
  },
  dataDateProps = {
    class: "data-date"
  },
  dataCountProps = {
    class: "data-count"
  },
  chartEmptyProps = {
    key: 2,
    class: "chart-empty"
  },
  Ht = defineComponent({
    __name: "RatingStatisticsPage",
    setup(input) {
      const useRouter1 = useRouter(),
        useUserStore1 = useUserStore(),
        useToast1 = useToast(),
        loading = ref(!0),
        loadingDaily = ref(!1),
        overview = ref(null),
        dailyData = ref(null),
        rangeMode = ref("preset"),
        presetDays = ref("last7days"),
        startDate = ref(""),
        endDate = ref(""),
        list = [{
          value: "today",
          label: "今日"
        }, {
          value: "yesterday",
          label: "昨日"
        }, {
          value: "last7days",
          label: "近7天"
        }, {
          value: "last30days",
          label: "近30天"
        }];
      async function loadData() {
        try {
          const statisticsOverviewResponse = await getStatisticsOverview();
          statisticsOverviewResponse.data.code === 200 && (overview.value = statisticsOverviewResponse.data.data);
        } catch (value) {
          console.error("获取统计概览失败", value);
        }
      }
      async function loadData_2() {
        loadingDaily.value = !0;
        try {
          const presetOptions = rangeMode.value === "preset" ? {
              preset: presetDays.value
            } : {
              startDate: startDate.value,
              endDate: endDate.value
            },
            statisticsDailyRatingsResponse = await getStatisticsDailyRatings(presetOptions);
          statisticsDailyRatingsResponse.data.code === 200 ? dailyData.value = statisticsDailyRatingsResponse.data.data : useToast1.error(statisticsDailyRatingsResponse.data.message || "获取数据失败");
        } catch {
          useToast1.error("获取数据失败");
        } finally {
          loadingDaily.value = !1;
        }
      }
      watch([presetDays], () => {
        rangeMode.value === "preset" && loadData_2();
      });
      function onClick_2() {
        if (!startDate.value || !endDate.value) {
          useToast1.error("请选择开始和结束日期");
          return;
        }
        if (startDate.value > endDate.value) {
          useToast1.error("开始日期不能晚于结束日期");
          return;
        }
        loadData_2();
      }
      function helperFn3(input_2) {
        rangeMode.value = input_2, input_2 === "preset" && loadData_2();
      }
      const computedState = computed(() => {
          if (!dailyData.value || dailyData.value.dailyStats.length === 0) return null;
          const dailyStats = dailyData.value.dailyStats,
            maxValue = Math.max(...dailyStats.map(item => item.count), 1);
          return {
            stats: dailyStats,
            maxCount: maxValue,
            width: 100,
            height: 60,
            points: dailyStats.map((item_2, itemIndex) => ({
              x: dailyStats.length === 1 ? 50 : itemIndex / (dailyStats.length - 1) * 100,
              y: 60 - item_2.count / maxValue * 55 - 2.5,
              date: item_2.date,
              count: item_2.count
            }))
          };
        }),
        computedState_2 = computed(() => {
          if (!computedState.value || computedState.value.points.length === 0) return "";
          const points = computedState.value.points,
            localValue_7 = points[0];
          return localValue_7 ? points.length === 1 ? `M ${localValue_7.x} ${localValue_7.y}` : points.map((item_3, itemIndex_2) => `${itemIndex_2 === 0 ? "M" : "L"} ${item_3.x} ${item_3.y}`).join(" ") : "";
        }),
        computedState_3 = computed(() => {
          if (!computedState.value || computedState.value.points.length === 0) return "";
          const points_2 = computedState.value.points,
            height = computedState.value.height,
            localValue_10 = points_2[0],
            localValue_11 = points_2[points_2.length - 1];
          if (!localValue_10 || !localValue_11) return "";
          if (points_2.length === 1) return `M ${localValue_10.x} ${height} L ${localValue_10.x} ${localValue_10.y} L ${localValue_10.x} ${height} Z`;
          const text = `M ${localValue_10.x} ${height}`,
            localValue_12 = points_2.map(item_4 => `L ${item_4.x} ${item_4.y}`).join(" "),
            text2 = `L ${localValue_11.x} ${height} Z`;
          return `${text} ${localValue_12} ${text2}`;
        }),
        computedState_4 = computed(() => {
          if (!computedState.value || computedState.value.stats.length === 0) return null;
          const stats = computedState.value.stats,
            localValue_14 = stats[0],
            localValue_15 = stats[stats.length - 1],
            branchValue_3 = stats.length > 2 ? stats[Math.floor(stats.length / 2)] : null;
          return !localValue_14 || !localValue_15 ? null : {
            first: localValue_14,
            mid: branchValue_3,
            last: localValue_15
          };
        });
      function helperFn4(input_3) {
        const date = new Date(input_3);
        return `${date.getMonth() + 1}/${date.getDate()}`;
      }
      function helperFn5(input_4) {
        return new Date(input_4).toLocaleDateString("zh-CN", {
          year: "numeric",
          month: "2-digit",
          day: "2-digit"
        });
      }
      async function helperFn6() {
        loading.value = !0;
        try {
          const date = new Date(),
            date2 = new Date();
          date2.setDate(date.getDate() - 6), endDate.value = date.toISOString().split("T")[0] ?? "", startDate.value = date2.toISOString().split("T")[0] ?? "", await Promise.all([loadData(), loadData_2()]);
        } finally {
          loading.value = !1;
        }
      }
      return onMounted(() => {
        if (!useUserStore1.isLoggedIn || !useUserStore1.canManageRating) {
          useToast1.error("无权访问此页面"), useRouter1.push("/");
          return;
        }
        helperFn6();
      }), /* 渲染函数：构建组件模板 DOM 结构 */(renderContext, renderCache) => (openBlock(), createElementBlock("div", pageContainerProps, [createVNode(PageHeader, {
        "back-to": "/admin/rating"
      }), createElementVNode("main", pageContentProps, [createElementVNode("div", contentContainerProps, [createElementVNode("div", breadcrumbWrapperProps, [createVNode(PageBreadcrumb)]), renderCache[22] || (renderCache[22] = createElementVNode("div", {
        class: "page-header-section"
      }, [createElementVNode("div", {
        class: "header-text"
      }, [createElementVNode("h1", {
        class: "page-title"
      }, "数据统计"), createElementVNode("p", {
        class: "page-subtitle"
      }, "查看评分社区的数据统计")])], -1)), loading.value ? (openBlock(), createElementBlock("div", loadingContainerProps, [...(renderCache[4] || (renderCache[4] = [createElementVNode("div", {
        class: "loading-spinner"
      }, null, -1), createElementVNode("p", null, "加载中...", -1)]))])) : (openBlock(), createElementBlock(Fragment, {
        key: 1
      }, [overview.value ? (openBlock(), createElementBlock("div", overviewSectionProps, [renderCache[9] || (renderCache[9] = createElementVNode("h2", {
        class: "section-title"
      }, "数据概览", -1)), createElementVNode("div", overviewGridProps, [createElementVNode("div", overviewCardProps, [createElementVNode("div", overviewValueProps, toDisplayString(overview.value.userRatingCount), 1), renderCache[5] || (renderCache[5] = createElementVNode("div", {
        class: "overview-label"
      }, "总评分数", -1))]), createElementVNode("div", overviewCardProps_2, [createElementVNode("div", overviewValueProps_2, toDisplayString(overview.value.commentCount), 1), renderCache[6] || (renderCache[6] = createElementVNode("div", {
        class: "overview-label"
      }, "总评论数", -1))]), createElementVNode("div", overviewCardProps_3, [createElementVNode("div", overviewValueProps_3, toDisplayString(overview.value.ratingItemCount), 1), renderCache[7] || (renderCache[7] = createElementVNode("div", {
        class: "overview-label"
      }, "评分项目", -1))]), createElementVNode("div", overviewCardProps_4, [createElementVNode("div", overviewValueProps_4, toDisplayString(overview.value.enabledRatingItemCount), 1), renderCache[8] || (renderCache[8] = createElementVNode("div", {
        class: "overview-label"
      }, "已启用项目", -1))])])])) : createCommentVNode("", !0), createElementVNode("div", chartSectionProps, [renderCache[21] || (renderCache[21] = createElementVNode("h2", {
        class: "section-title"
      }, "评分趋势", -1)), createElementVNode("div", rangeSelectorProps, [createElementVNode("div", rangeTabsProps, [createElementVNode("button", {
        class: normalizeClass(["range-tab", {
          active: rangeMode.value === "preset"
        }]),
        onClick: renderCache[0] || (renderCache[0] = input_5 => helperFn3("preset"))
      }, " 预设 ", 2), createElementVNode("button", {
        class: normalizeClass(["range-tab", {
          active: rangeMode.value === "custom"
        }]),
        onClick: renderCache[1] || (renderCache[1] = input_6 => helperFn3("custom"))
      }, " 自定义 ", 2)]), rangeMode.value === "preset" ? (openBlock(), createElementBlock("div", presetOptionsProps, [(openBlock(), createElementBlock(Fragment, null, renderList(list, listItem => createElementVNode("button", {
        key: listItem.value,
        class: normalizeClass(["preset-btn", {
          active: presetDays.value === listItem.value
        }]),
        onClick: input_7 => presetDays.value = listItem.value
      }, toDisplayString(listItem.label), 11, clickProps)), 64))])) : (openBlock(), createElementBlock("div", customRangeProps, [createElementVNode("div", dateInputsProps, [withDirectives(createElementVNode("input", {
        "onUpdate:modelValue": renderCache[2] || (renderCache[2] = input_8 => startDate.value = input_8),
        type: "date",
        class: "date-input"
      }, null, 512), [[vModelText, startDate.value]]), renderCache[10] || (renderCache[10] = createElementVNode("span", {
        class: "date-separator"
      }, "至", -1)), withDirectives(createElementVNode("input", {
        "onUpdate:modelValue": renderCache[3] || (renderCache[3] = input_9 => endDate.value = input_9),
        type: "date",
        class: "date-input"
      }, null, 512), [[vModelText, endDate.value]])]), createElementVNode("button", {
        class: "apply-btn",
        onClick: onClick_2
      }, " 查询 ")]))]), createElementVNode("div", chartContainerProps, [loadingDaily.value ? (openBlock(), createElementBlock("div", chartLoadingProps, [...(renderCache[11] || (renderCache[11] = [createElementVNode("div", {
        class: "loading-spinner small"
      }, null, -1)]))])) : dailyData.value && computedState.value ? (openBlock(), createElementBlock(Fragment, {
        key: 1
      }, [createElementVNode("div", chartSummaryProps, [createElementVNode("div", summaryItemProps, [renderCache[12] || (renderCache[12] = createElementVNode("span", {
        class: "summary-label"
      }, "时间范围", -1)), createElementVNode("span", summaryValueProps, toDisplayString(helperFn5(dailyData.value.startDate)) + " - " + toDisplayString(helperFn5(dailyData.value.endDate)), 1)]), createElementVNode("div", summaryItemProps_2, [renderCache[13] || (renderCache[13] = createElementVNode("span", {
        class: "summary-label"
      }, "总评分数", -1)), createElementVNode("span", summaryValueProps_2, toDisplayString(dailyData.value.totalRatings), 1)]), createElementVNode("div", summaryItemProps_3, [renderCache[14] || (renderCache[14] = createElementVNode("span", {
        class: "summary-label"
      }, "日均评分", -1)), createElementVNode("span", summaryValueProps_3, toDisplayString(dailyData.value.totalDays > 0 ? (dailyData.value.totalRatings / dailyData.value.totalDays).toFixed(1) : 0), 1)])]), createElementVNode("div", chartWrapperProps, [(openBlock(), createElementBlock("svg", lineChartProps, [renderCache[15] || (renderCache[15] = createElementVNode("line", {
        x1: "0",
        y1: "15",
        x2: "100",
        y2: "15",
        class: "grid-line"
      }, null, -1)), renderCache[16] || (renderCache[16] = createElementVNode("line", {
        x1: "0",
        y1: "30",
        x2: "100",
        y2: "30",
        class: "grid-line"
      }, null, -1)), renderCache[17] || (renderCache[17] = createElementVNode("line", {
        x1: "0",
        y1: "45",
        x2: "100",
        y2: "45",
        class: "grid-line"
      }, null, -1)), createElementVNode("path", {
        d: computedState_3.value,
        class: "chart-area"
      }, null, 8, dProps), createElementVNode("path", {
        d: computedState_2.value,
        class: "chart-line"
      }, null, 8, dProps_2), (openBlock(!0), createElementBlock(Fragment, null, renderList(computedState.value.points, (x_2, renderCache_2) => (openBlock(), createElementBlock("circle", {
        key: renderCache_2,
        cx: x_2.x,
        cy: x_2.y,
        r: "1.5",
        class: "chart-point"
      }, null, 8, cxcyProps))), 128))])), createElementVNode("div", yAxisProps, [createElementVNode("span", null, toDisplayString(computedState.value.maxCount), 1), createElementVNode("span", null, toDisplayString(Math.round(computedState.value.maxCount / 2)), 1), renderCache[18] || (renderCache[18] = createElementVNode("span", null, "0", -1))])]), computedState.value.points.length > 1 && computedState_4.value ? (openBlock(), createElementBlock("div", xAxisProps, [createElementVNode("span", null, toDisplayString(helperFn4(computedState_4.value.first.date)), 1), computedState_4.value.mid ? (openBlock(), createElementBlock("span", staticProps0, toDisplayString(helperFn4(computedState_4.value.mid.date)), 1)) : createCommentVNode("", !0), createElementVNode("span", null, toDisplayString(helperFn4(computedState_4.value.last.date)), 1)])) : createCommentVNode("", !0), createElementVNode("div", dataListProps, [renderCache[19] || (renderCache[19] = createElementVNode("div", {
        class: "data-list-header"
      }, [createElementVNode("span", null, "日期"), createElementVNode("span", null, "评分数")], -1)), (openBlock(!0), createElementBlock(Fragment, null, renderList([...dailyData.value.dailyStats].reverse(), date_2 => (openBlock(), createElementBlock("div", {
        key: date_2.date,
        class: "data-list-item"
      }, [createElementVNode("span", dataDateProps, toDisplayString(helperFn5(date_2.date)), 1), createElementVNode("span", dataCountProps, toDisplayString(date_2.count), 1)]))), 128))])], 64)) : (openBlock(), createElementBlock("div", chartEmptyProps, [...(renderCache[20] || (renderCache[20] = [createElementVNode("p", null, "暂无数据", -1)]))]))])])], 64))])]), createVNode(PageFooter)]));
    }
  }),
  Xt = applyScopeId(Ht, [["__scopeId", "data-v-2f893815"]]);

export { Xt }
export default Xt
</script>
