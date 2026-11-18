/* 由 bundle 还原：tally-DC36h0vE.js
   导出名来自原产物语义化别名；函数体保留原始逻辑，仅变量按作用域语义化。 */
/*!
 * 模块：tally（tally-DC36h0vE.js）
 * 角色：站点内的功能模块，参与前端业务组装。
 * 来源：assets/tally-DC36h0vE.js    站点：https://xmyzstudent.com/    日期：2026-07-21
 */
/* 导入：应用入口模块 —— Vue 运行时渲染辅助 / 全局状态(useUserStore) / 路由(useRouter) / Toast(useToast) 等 */
import { http } from "@/utils/http"
function getTallyActivities() {
  return http.get("/admin/tally/activities");
}
function getTallyActivities_2(targetId) {
  return http.get(`/admin/tally/activities/${targetId}`);
}
function createTallyActivities(title_2) {
  return http.post("/admin/tally/activities", {
    title: title_2
  });
}
function updateTallyActivities(targetId_2, extra) {
  return http.put(`/admin/tally/activities/${targetId_2}`, extra);
}
function deleteTallyActivities(targetId_3) {
  return http.delete(`/admin/tally/activities/${targetId_3}`);
}
function createActivitiesCandidates(targetId_4, extra_2) {
  return http.post(`/admin/tally/activities/${targetId_4}/candidates`, extra_2);
}
function updateTallyCandidates(targetId_5, extra_3) {
  return http.put(`/admin/tally/candidates/${targetId_5}`, extra_3);
}
function deleteTallyCandidates(targetId_6) {
  return http.delete(`/admin/tally/candidates/${targetId_6}`);
}
function createCandidatesVote(targetId_7, extra_4) {
  return http.post(`/admin/tally/candidates/${targetId_7}/vote`, {
    delta: extra_4
  });
}
function createActivitiesUndo(targetId_8) {
  return http.post(`/admin/tally/activities/${targetId_8}/undo`);
}
function getActivitiesRecords(targetId_9) {
  return http.get(`/admin/tally/activities/${targetId_9}/records`);
}
function helperFn11(targetId_10) {
  return `wss://api.xmyzstudent.com/ws/tally/activity/${targetId_10}`;
}
/* index 运行时导出（已语义化） */
export { getTallyActivities as getAdminTallyActivities, helperFn11 as tallyActivityWsUrl, createTallyActivities as createAdminTallyActivities, updateTallyActivities as updateAdminTallyActivities, deleteTallyActivities as deleteAdminTallyActivities, getTallyActivities_2 as getAdminTallyActivitiesById, createActivitiesCandidates as createAdminTallyActivitiesCandidates, updateTallyCandidates as updateAdminTallyCandidates, deleteTallyCandidates as deleteAdminTallyCandidates, getActivitiesRecords as getAdminTallyActivitiesRecords, createActivitiesUndo as undoAdminTallyActivities, createCandidatesVote as voteAdminTallyCandidates };
