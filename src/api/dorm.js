/* 由 bundle 还原：dorm-BlpLVPfV.js
   导出名来自原产物语义化别名；函数体保留原始逻辑，仅变量按作用域语义化。 */
/*!
 * 模块：dorm（dorm-BlpLVPfV.js）
 * 角色：站点内的功能模块，参与前端业务组装。
 * 来源：assets/dorm-BlpLVPfV.js    站点：https://xmyzstudent.com/    日期：2026-07-21
 */
/* 导入：应用入口模块 —— Vue 运行时渲染辅助 / 全局状态(useUserStore) / 路由(useRouter) / Toast(useToast) 等 */
import { http } from "@/utils/http"
function getCampuses_2() {
  return http.get("/campuses");
}
function getCampusesBuildings(targetId) {
  return http.get(`/campuses/${targetId}/buildings`);
}
function getBuildings_2(input_2) {
  return http.get("/buildings", {
    params: void 0
  });
}
function getBuildingsTimePeriods_2(targetId_2) {
  return http.get(`/buildings/${targetId_2}/time-periods`);
}
function getTimePeriods() {
  return http.get("/time-periods");
}
function createCampuses(payload) {
  return http.post("/admin/campuses", payload);
}
function updateCampuses(targetId_3, extra) {
  return http.put(`/admin/campuses/${targetId_3}`, extra);
}
function deleteCampuses(targetId_4) {
  return http.delete(`/admin/campuses/${targetId_4}`);
}
function createBuildings(payload_2) {
  return http.post("/admin/buildings", payload_2);
}
function updateBuildings(targetId_5, extra_2) {
  return http.put(`/admin/buildings/${targetId_5}`, extra_2);
}
function deleteBuildings(targetId_6) {
  return http.delete(`/admin/buildings/${targetId_6}`);
}
function createBuildingsTimePeriods(payload_3) {
  return http.post("/admin/buildings/time-periods", payload_3);
}
function deleteBuildingsTimePeriods(data_3) {
  return http.delete("/admin/buildings/time-periods", {
    data: data_3
  });
}
function createTimePeriods(payload_4) {
  return http.post("/admin/time-periods", payload_4);
}
function updateTimePeriods(targetId_7, extra_3) {
  return http.put(`/admin/time-periods/${targetId_7}`, extra_3);
}
function deleteTimePeriods(targetId_8) {
  return http.delete(`/admin/time-periods/${targetId_8}`);
}
/* index 运行时导出（已语义化） */
export { getBuildings_2 as getBuildings, getTimePeriods as getResourceTimePeriods, createCampuses as createAdminCampuses, deleteCampuses as deleteAdminCampuses, createBuildings as createAdminBuildings, updateBuildings as updateAdminBuildings, getCampuses_2 as getCampuses, deleteBuildings as deleteAdminBuildings, getBuildingsTimePeriods_2 as getBuildingsTimePeriods, createBuildingsTimePeriods as createAdminBuildingsTimePeriods, createTimePeriods as createAdminResourceTimePeriods, updateTimePeriods as updateAdminResourceTimePeriods, deleteTimePeriods as deleteAdminResourceTimePeriods, getCampusesBuildings as getCampusesBuildingsById, deleteBuildingsTimePeriods as deleteAdminBuildingsTimePeriods, updateCampuses as updateAdminCampuses };
