/* 由 bundle 还原：voices-DF_9WYD3.js
   导出名来自原产物语义化别名；函数体保留原始逻辑，仅变量按作用域语义化。 */
/*!
 * 模块：voices（voices-DF_9WYD3.js）
 * 角色：站点内的功能模块，参与前端业务组装。
 * 来源：assets/voices-DF_9WYD3.js    站点：https://xmyzstudent.com/    日期：2026-07-21
 */
/* 导入：应用入口模块 —— Vue 运行时渲染辅助 / 全局状态(useUserStore) / 路由(useRouter) / Toast(useToast) 等 */
import { http } from "@/utils/http"
function getVoicesStatus_2() {
  return http.get("/voices/status");
}
function createVoicesIdentity_2(identity_2) {
  return http.post("/voices/identity", {
    identity: identity_2
  });
}
function createVoicesQuestions_2(content_2, extra) {
  return http.post("/voices/questions", {
    content: content_2,
    targetIdentities: extra
  });
}
function getVoicesQuestions_2(scope_2) {
  return http.get("/voices/questions", {
    params: {
      scope: scope_2.scope || "mine",
      sort: scope_2.sort || "latest",
      targets: scope_2.targets?.length ? scope_2.targets.join(",") : void 0,
      page: scope_2.page || 1,
      size: scope_2.size || 12
    }
  });
}
function getVoicesQuestions_3(targetId_2) {
  return http.get(`/voices/questions/${targetId_2}`);
}
function createQuestionsAnswers(targetId_3, extra_2) {
  return http.post(`/voices/questions/${targetId_3}/answers`, {
    content: extra_2
  });
}
function createAnswersLike(targetId_4) {
  return http.post(`/voices/answers/${targetId_4}/like`);
}
function checkCondition_2(targetType_2, extra_3, param2) {
  return http.post("/voices/report", {
    targetType: targetType_2,
    targetId: extra_3,
    reason: param2 || void 0
  });
}
function createQuestionsFavorite(targetId_5) {
  return http.post(`/voices/questions/${targetId_5}/favorite`);
}
function getMineFavorites(page_2 = 1, extra_4 = 10) {
  return http.get("/voices/mine/favorites", {
    params: {
      page: page_2,
      size: extra_4
    }
  });
}
function getMineQuestions(page_3 = 1, extra_5 = 10) {
  return http.get("/voices/mine/questions", {
    params: {
      page: page_3,
      size: extra_5
    }
  });
}
function getMineAnswers(page_4 = 1, extra_6 = 10) {
  return http.get("/voices/mine/answers", {
    params: {
      page: page_4,
      size: extra_6
    }
  });
}
function getVoicesQuestions_4(params_2) {
  return http.get("/admin/voices/questions", {
    params: params_2
  });
}
function getVoicesAnswers(params_3) {
  return http.get("/admin/voices/answers", {
    params: params_3
  });
}
function updateQuestionsTakedown(targetId_6) {
  return http.put(`/admin/voices/questions/${targetId_6}/takedown`);
}
function updateQuestionsRestore(targetId_7) {
  return http.put(`/admin/voices/questions/${targetId_7}/restore`);
}
function updateAnswersTakedown(targetId_8) {
  return http.put(`/admin/voices/answers/${targetId_8}/takedown`);
}
function updateAnswersRestore(targetId_9) {
  return http.put(`/admin/voices/answers/${targetId_9}/restore`);
}
function getVoicesStats() {
  return http.get("/admin/voices/stats");
}
function getVoicesReports(params_4) {
  return http.get("/admin/voices/reports", {
    params: params_4
  });
}
function updateReportsHandle(targetId_10) {
  return http.put(`/admin/voices/reports/${targetId_10}/handle`);
}
const helper_zb50 = [1, 2, 3, 4],
  voiceIdentityTypeLabels = {
    1: "初中生",
    2: "高中生",
    3: "大学生",
    4: "社会人"
  },
  voicesLabels = {
    1: "大",
    2: "中",
    3: "小",
    4: "老"
  };
function helperFn27(input_20) {
  return input_20 ? voiceIdentityTypeLabels[input_20] ?? "未知" : "未知";
}
function helperFn28(input_21) {
  const localValue = input_21;
  return `${voiceIdentityTypeLabels[localValue] ?? "匿名"}的${voicesLabels[localValue] ?? ""}问题`;
}
/* index 运行时导出（已语义化） */
export { voiceIdentityTypeLabels, helper_zb50, getVoicesQuestions_2 as getVoicesQuestions, createVoicesIdentity_2 as createVoicesIdentity, createVoicesQuestions_2 as createVoicesQuestions, getMineQuestions as getVoicesMineQuestions, helperFn28 as helper_zb55, getMineAnswers as getVoicesMineAnswers, getVoicesStatus_2 as getVoicesStatus, getMineFavorites as getVoicesMineFavorites, helperFn27 as helper_zb59, getVoicesQuestions_3 as getVoicesQuestions2, createQuestionsAnswers as createVoicesQuestionsAnswers, createAnswersLike as likeVoicesAnswers, getVoicesStats as getAdminVoicesStats, getVoicesQuestions_4 as getAdminVoicesQuestions, getVoicesAnswers as getAdminVoicesAnswers, getVoicesReports as getAdminVoicesReports, updateQuestionsTakedown as takedownAdminVoicesQuestions, checkCondition_2 as reportVoices, updateQuestionsRestore as restoreAdminVoicesQuestions, createQuestionsFavorite as favoriteVoicesQuestions, updateAnswersTakedown as takedownAdminVoicesAnswers, updateAnswersRestore as restoreAdminVoicesAnswers, updateReportsHandle as handleAdminVoicesReports };
