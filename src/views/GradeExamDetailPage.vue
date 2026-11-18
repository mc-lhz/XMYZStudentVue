<script>
/**
 * GradeExamDetailPage —— 逆向还原组件
 * 来源 chunk: GradeExamDetailPage-DHgL2_mY.js
 * 路由: /grade/:examId   name=grade-exam-detail   层级=2   需登录=是
 * 职责: 考试详情
 * 说明: 保留原编译后的 render 函数（真实 Vue3 运行时 API 调用）。
 *       转写为 template 风险极高且无法保证与原始 DOM/动画 100% 一致，
 *       故按还原规范保留 render 并标注；setup 业务逻辑为原产物逐句还原。
 */
/*!
 * 页面模块：考试详情（GradeExamDetailPage）
 * 路由：/grade/:examId   name=grade-exam-detail   层级=2   需登录=是
 * 功能：登录后的「考试详情」页面，承载该业务模块的视图与交互逻辑。
 * 来源：assets/GradeExamDetailPage-DHgL2_mY.js    站点：https://xmyzstudent.com/    日期：2026-07-21
 */
/* 导入：应用入口模块 —— Vue 运行时渲染辅助 / 全局状态(useUserStore) / 路由(useRouter) / Toast(useToast) 等 */
import { defineComponent, useUserStore, computed, useRoute, ref, watch, onMounted, useRouter, createElementBlock, createVNode, createElementVNode, createCommentVNode, Fragment, toDisplayString, unref, resolveComponentLoose, createTextVNode, renderList, useToast, openBlock, applyScopeId } from "@/shared/runtime";
/* 导入：本地模块 grade（站点内功能模块） */
import { getGradeTypeName, getGradeExamsById } from "@/api/grade";
/* 导入：通用组件 —— 页面公共头部组件 */
import { PageHeader } from "@/components/PageHeader.vue";
/* 导入：通用组件 —— 页面公共底部组件 */
import { PageFooter } from "@/components/PageFooter.vue";
/* 导入：通用组件 —— 面包屑导航组件 */
import { PageBreadcrumb } from "@/components/PageBreadcrumb.vue";
/* 模板属性配置：page-content */
/* 模板属性配置：content-container */
/* 模板属性配置：loading-container */
/* 模板属性配置：exam-header-section */
/* 模板属性配置：exam-header-card */
/* 模板属性配置：exam-title-row */
/* 模板属性配置：exam-title */
/* 模板属性配置：exam-type */
/* 模板属性配置：exam-time */
/* 模板属性配置：total-score */
/* 模板属性配置：score-main */
const GradeExamDetailPageConfig = {
    class: "page-container"
  },
  GradeExamDetailPageConfig_2 = {
    class: "page-content"
  },
  GradeExamDetailPageConfig_3 = {
    class: "content-container"
  },
  GradeExamDetailPageConfig_4 = {
    class: "breadcrumb-wrapper"
  },
  GradeExamDetailPageConfig_5 = {
    key: 0,
    class: "loading-container"
  },
  GradeExamDetailPageConfig_6 = {
    class: "exam-header-section"
  },
  GradeExamDetailPageConfig_7 = {
    class: "exam-header-card"
  },
  GradeExamDetailPageConfig_8 = {
    class: "exam-title-row"
  },
  GradeExamDetailPageConfig_9 = {
    class: "exam-title"
  },
  GradeExamDetailPageConfig_10 = {
    class: "exam-type"
  },
  GradeExamDetailPageConfig_11 = {
    class: "exam-time"
  },
  GradeExamDetailPageConfig_12 = {
    class: "total-score"
  },
  GradeExamDetailPageConfig_13 = {
    class: "score-main"
  },
  GradeExamDetailPageConfig_14 = {
    class: "score-value"
  },
  scoreFullProps = {
    class: "score-full"
  },
  as = {
    class: "score-progress"
  },
  rankSectionProps = {
    class: "rank-section"
  },
  rankCardsProps = {
    class: "rank-cards"
  },
  rankCardProps = {
    class: "rank-card"
  },
  rankHeaderProps = {
    class: "rank-header"
  },
  rankTotalProps = {
    class: "rank-total"
  },
  rankValueProps = {
    class: "rank-value"
  },
  rankDefeatProps = {
    class: "rank-defeat"
  },
  defeatValueProps = {
    class: "defeat-value"
  },
  rankCardProps_2 = {
    class: "rank-card"
  },
  rankHeaderProps_2 = {
    class: "rank-header"
  },
  rankTotalProps_2 = {
    class: "rank-total"
  },
  rankValueProps_2 = {
    class: "rank-value"
  },
  rankDefeatProps_2 = {
    class: "rank-defeat"
  },
  defeatValueProps_2 = {
    class: "defeat-value"
  },
  compareSectionProps = {
    key: 0,
    class: "compare-section"
  },
  compareCardProps = {
    class: "compare-card"
  },
  compareRowProps = {
    class: "compare-row"
  },
  compareValueProps = {
    class: "compare-value"
  },
  compareRowProps_2 = {
    class: "compare-row"
  },
  compareValueProps_2 = {
    class: "compare-value"
  },
  compareRowProps_3 = {
    class: "compare-row"
  },
  compareValueProps_3 = {
    class: "compare-value"
  },
  compareRowProps_4 = {
    class: "compare-row"
  },
  compareValueProps_4 = {
    class: "compare-value"
  },
  subjectsSectionProps = {
    class: "subjects-section"
  },
  subjectsListProps = {
    class: "subjects-list"
  },
  subjectInfoProps = {
    class: "subject-info"
  },
  subjectNameProps = {
    class: "subject-name"
  },
  subjectScoreProps = {
    class: "subject-score"
  },
  subjectScoreValueProps = {
    class: "subject-score-value"
  },
  subjectScoreFullProps = {
    class: "subject-score-full"
  },
  subjectProgressProps = {
    class: "subject-progress"
  },
  Ts = defineComponent({
    __name: "GradeExamDetailPage",
    setup(input) {
      const route = useRoute(),
        useRouter1 = useRouter(),
        useUserStore1 = useUserStore(),
        useToast1 = useToast(),
        computedState = computed(() => Number(route.params.examId)),
        isNumValue = ref(!0),
        time_2 = ref(null);
      async function loadData() {
        try {
          const gradeExamsByIdResponse = await getGradeExamsById(computedState.value);
          gradeExamsByIdResponse.data.code === 200 ? time_2.value = gradeExamsByIdResponse.data.data : (useToast1.error(gradeExamsByIdResponse.data.message || "获取考试详情失败"), useRouter1.push("/grade"));
        } catch {
          useToast1.error("网络错误，请稍后重试"), useRouter1.push("/grade");
        } finally {
          isNumValue.value = !1;
        }
      }
      function helperFn1(input_2) {
        return new Date(input_2).toLocaleDateString("zh-CN", {
          year: "numeric",
          month: "long",
          day: "numeric"
        });
      }
      function calcValue(input_3, extra) {
        return Math.round(input_3 / extra * 100);
      }
      function checkCondition(input_4) {
        return input_4 >= 85 ? "var(--color-success)" : input_4 >= 70 ? "var(--color-primary)" : input_4 >= 60 ? "var(--color-warning)" : "var(--color-error)";
      }
      return watch(() => useUserStore1.isLoggedIn, watchSource => {
        watchSource && loadData();
      }), onMounted(() => {
        if (!useUserStore1.isLoggedIn) {
          useUserStore1.openLoginModal("请先登录以查看成绩"), useRouter1.push("/");
          return;
        }
        loadData();
      }), /* 渲染函数：构建组件模板 DOM 结构 */(renderContext, renderCache) => (openBlock(), createElementBlock("div", GradeExamDetailPageConfig, [createVNode(PageHeader, {
        "back-to": "/grade"
      }), createElementVNode("main", GradeExamDetailPageConfig_2, [createElementVNode("div", GradeExamDetailPageConfig_3, [createElementVNode("div", GradeExamDetailPageConfig_4, [createVNode(PageBreadcrumb)]), isNumValue.value ? (openBlock(), createElementBlock("div", GradeExamDetailPageConfig_5, [...(renderCache[0] || (renderCache[0] = [createElementVNode("div", {
        class: "loading-spinner"
      }, null, -1), createElementVNode("p", null, "加载中...", -1)]))])) : time_2.value ? (openBlock(), createElementBlock(Fragment, {
        key: 1
      }, [createElementVNode("section", GradeExamDetailPageConfig_6, [createElementVNode("div", GradeExamDetailPageConfig_7, [createElementVNode("div", GradeExamDetailPageConfig_8, [createElementVNode("h1", GradeExamDetailPageConfig_9, toDisplayString(time_2.value.name), 1), createElementVNode("span", GradeExamDetailPageConfig_10, toDisplayString(unref(getGradeTypeName)(time_2.value.type)), 1)]), createElementVNode("p", GradeExamDetailPageConfig_11, toDisplayString(helperFn1(time_2.value.time)), 1), createElementVNode("div", GradeExamDetailPageConfig_12, [createElementVNode("div", GradeExamDetailPageConfig_13, [createElementVNode("span", GradeExamDetailPageConfig_14, toDisplayString(time_2.value.score), 1), renderCache[1] || (renderCache[1] = createElementVNode("span", {
        class: "score-divider"
      }, "/", -1)), createElementVNode("span", scoreFullProps, toDisplayString(time_2.value.manfen), 1)]), createElementVNode("div", {
        class: "score-rate",
        style: resolveComponentLoose({
          color: checkCondition(calcValue(time_2.value.score, time_2.value.manfen))
        })
      }, toDisplayString(calcValue(time_2.value.score, time_2.value.manfen)) + "% ", 5)]), createElementVNode("div", as, [createElementVNode("div", {
        class: "progress-bar",
        style: resolveComponentLoose({
          width: calcValue(time_2.value.score, time_2.value.manfen) + "%",
          background: checkCondition(calcValue(time_2.value.score, time_2.value.manfen))
        })
      }, null, 4)])])]), createElementVNode("section", rankSectionProps, [renderCache[8] || (renderCache[8] = createElementVNode("h2", {
        class: "section-title"
      }, "排名信息", -1)), createElementVNode("div", rankCardsProps, [createElementVNode("div", rankCardProps, [createElementVNode("div", rankHeaderProps, [renderCache[2] || (renderCache[2] = createElementVNode("span", {
        class: "rank-label"
      }, "班级排名", -1)), createElementVNode("span", rankTotalProps, "共 " + toDisplayString(time_2.value.rankInfo.classStuNum) + " 人", 1)]), createElementVNode("div", rankValueProps, toDisplayString(time_2.value.rankInfo.classRank), 1), createElementVNode("div", rankDefeatProps, [renderCache[3] || (renderCache[3] = createTextVNode(" 超越 ", -1)), createElementVNode("span", defeatValueProps, toDisplayString(time_2.value.rankInfo.classDefeatRatio) + "%", 1), renderCache[4] || (renderCache[4] = createTextVNode(" 同学 ", -1))])]), createElementVNode("div", rankCardProps_2, [createElementVNode("div", rankHeaderProps_2, [renderCache[5] || (renderCache[5] = createElementVNode("span", {
        class: "rank-label"
      }, "年级排名", -1)), createElementVNode("span", rankTotalProps_2, "共 " + toDisplayString(time_2.value.rankInfo.gradeStuNum) + " 人", 1)]), createElementVNode("div", rankValueProps_2, toDisplayString(time_2.value.rankInfo.gradeRank), 1), createElementVNode("div", rankDefeatProps_2, [renderCache[6] || (renderCache[6] = createTextVNode(" 超越 ", -1)), createElementVNode("span", defeatValueProps_2, toDisplayString(time_2.value.rankInfo.gradeDefeatRatio) + "%", 1), renderCache[7] || (renderCache[7] = createTextVNode(" 同学 ", -1))])])])]), time_2.value.compareInfo ? (openBlock(), createElementBlock("section", compareSectionProps, [renderCache[14] || (renderCache[14] = createElementVNode("h2", {
        class: "section-title"
      }, "成绩对比", -1)), createElementVNode("div", compareCardProps, [createElementVNode("div", compareRowProps, [renderCache[9] || (renderCache[9] = createElementVNode("span", {
        class: "compare-label"
      }, "班级最高分", -1)), createElementVNode("span", compareValueProps, toDisplayString(time_2.value.compareInfo.classHighest ?? "-"), 1)]), createElementVNode("div", compareRowProps_2, [renderCache[10] || (renderCache[10] = createElementVNode("span", {
        class: "compare-label"
      }, "班级平均分", -1)), createElementVNode("span", compareValueProps_2, toDisplayString(time_2.value.compareInfo.classAvg ?? "-"), 1)]), renderCache[13] || (renderCache[13] = createElementVNode("div", {
        class: "compare-divider"
      }, null, -1)), createElementVNode("div", compareRowProps_3, [renderCache[11] || (renderCache[11] = createElementVNode("span", {
        class: "compare-label"
      }, "年级最高分", -1)), createElementVNode("span", compareValueProps_3, toDisplayString(time_2.value.compareInfo.gradeHighest ?? "-"), 1)]), createElementVNode("div", compareRowProps_4, [renderCache[12] || (renderCache[12] = createElementVNode("span", {
        class: "compare-label"
      }, "年级平均分", -1)), createElementVNode("span", compareValueProps_4, toDisplayString(time_2.value.compareInfo.gradeAvg ?? "-"), 1)])])])) : createCommentVNode("", !0), createElementVNode("section", subjectsSectionProps, [renderCache[15] || (renderCache[15] = createElementVNode("h2", {
        class: "section-title"
      }, "科目成绩", -1)), createElementVNode("div", subjectsListProps, [(openBlock(!0), createElementBlock(Fragment, null, renderList(time_2.value.subjects, paperId_2 => (openBlock(), createElementBlock("div", {
        key: paperId_2.paperId,
        class: "subject-card"
      }, [createElementVNode("div", subjectInfoProps, [createElementVNode("span", subjectNameProps, toDisplayString(paperId_2.subject), 1), createElementVNode("span", subjectScoreProps, [createElementVNode("span", subjectScoreValueProps, toDisplayString(paperId_2.score), 1), createElementVNode("span", subjectScoreFullProps, "/ " + toDisplayString(paperId_2.manfen), 1)])]), createElementVNode("div", subjectProgressProps, [createElementVNode("div", {
        class: "progress-bar",
        style: resolveComponentLoose({
          width: calcValue(paperId_2.score, paperId_2.manfen) + "%",
          background: checkCondition(calcValue(paperId_2.score, paperId_2.manfen))
        })
      }, null, 4)]), createElementVNode("div", {
        class: "subject-rate",
        style: resolveComponentLoose({
          color: checkCondition(calcValue(paperId_2.score, paperId_2.manfen))
        })
      }, toDisplayString(calcValue(paperId_2.score, paperId_2.manfen)) + "% ", 5)]))), 128))])])], 64)) : createCommentVNode("", !0)])]), createVNode(PageFooter)]));
    }
  }),
  As = applyScopeId(Ts, [["__scopeId", "data-v-f1259e7e"]]);

export { As }
export default As
</script>
