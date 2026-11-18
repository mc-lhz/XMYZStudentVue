/* 由 bundle 还原：museum-BDeGDA-n.js
   导出名来自原产物语义化别名；函数体保留原始逻辑，仅变量按作用域语义化。 */
/*!
 * 模块：museum-BDeGDA-n（museum-BDeGDA-n.js）
 * 角色：站点内的功能模块，参与前端业务组装。
 * 来源：assets/museum-BDeGDA-n.js    站点：https://xmyzstudent.com/    日期：2026-07-21
 */
/* 导入：应用入口模块 —— Vue 运行时渲染辅助 / 全局状态(useUserStore) / 路由(useRouter) / Toast(useToast) 等 */
import { http } from "@/utils/http"
async function loadData(params_2) {
  return (await http.get("/admin/museum/tags", {
    params: params_2
  })).data.data;
}
async function loadData_2(payload) {
  return (await http.post("/admin/museum/tags", payload)).data.data;
}
async function loadData_3(targetId, extra) {
  return (await http.put(`/admin/museum/tags/${targetId}`, extra)).data.data;
}
async function helperFn3(targetId_2) {
  await http.delete(`/admin/museum/tags/${targetId_2}`);
}
async function loadData_4(targetId_3) {
  return (await http.post(`/admin/museum/tags/${targetId_3}/toggle-status`)).data.data;
}
async function loadData_5(params_3) {
  return (await http.get("/admin/museum/events", {
    params: params_3
  })).data.data;
}
async function loadData_6(targetId_4) {
  return (await http.get(`/admin/museum/events/${targetId_4}`)).data.data;
}
async function loadData_7(payload_2) {
  return (await http.post("/admin/museum/events", payload_2)).data.data;
}
async function loadData_8(targetId_5, extra_2) {
  return (await http.put(`/admin/museum/events/${targetId_5}`, extra_2)).data.data;
}
async function helperFn9(targetId_6) {
  await http.delete(`/admin/museum/events/${targetId_6}`);
}
async function helperFn10(targetId_7) {
  await http.post(`/admin/museum/events/${targetId_7}/publish`);
}
async function helperFn11(targetId_8) {
  await http.post(`/admin/museum/events/${targetId_8}/unpublish`);
}
async function helperFn12(targetId_9) {
  await http.post(`/admin/museum/events/${targetId_9}/feature`);
}
async function helperFn13(targetId_10) {
  await http.post(`/admin/museum/events/${targetId_10}/unfeature`);
}
async function helperFn14(payload_3) {
  await http.post("/admin/museum/events/batch", payload_3);
}
async function loadData_9(targetId_11) {
  return (await http.get(`/admin/museum/events/${targetId_11}/blocks`)).data.data;
}
async function loadData_10(targetId_12, extra_3) {
  return (await http.post(`/admin/museum/events/${targetId_12}/blocks`, extra_3)).data.data;
}
async function loadData_11(targetId_13, extra_4, param2) {
  return (await http.put(`/admin/museum/events/${targetId_13}/blocks/${extra_4}`, param2)).data.data;
}
async function helperFn18(targetId_14, extra_5) {
  await http.delete(`/admin/museum/events/${targetId_14}/blocks/${extra_5}`);
}
async function helperFn19(targetId_15, extra_6) {
  await http.post(`/admin/museum/events/${targetId_15}/blocks/sort`, {
    ids: extra_6
  });
}
async function loadData_12(params_4) {
  return (await http.get("/admin/museum/moments", {
    params: params_4
  })).data.data;
}
async function helperFn21(targetId_16) {
  await http.post(`/admin/museum/moments/${targetId_16}/approve`);
}
async function helperFn22(targetId_17, extra_7) {
  await http.post(`/admin/museum/moments/${targetId_17}/reject`, extra_7);
}
async function helperFn23(targetId_18, extra_8) {
  await http.post(`/admin/museum/moments/${targetId_18}/takedown`, extra_8);
}
async function helperFn24(targetId_19) {
  await http.delete(`/admin/museum/moments/${targetId_19}`);
}
async function helperFn25(payload_4) {
  await http.post("/admin/museum/moments/batch", payload_4);
}
/* index 运行时导出（已语义化） */
export { loadData_12 as getAdminMuseumMoments, helperFn21 as approveAdminMuseumMoments, helperFn22 as rejectAdminMuseumMoments, helperFn23 as takedownAdminMuseumMoments, helperFn24 as deleteAdminMuseumMoments, helperFn25 as batchAdminMuseumMoments, loadData as getAdminMuseumTags, loadData_3 as updateAdminMuseumTags, loadData_2 as createAdminMuseumTags, helperFn3 as deleteAdminMuseumTags, loadData_4 as toggleStatusAdminMuseumTags, loadData_5 as getAdminMuseumEvents, helperFn9 as deleteAdminMuseumEvents, helperFn14 as batchAdminMuseumEvents, helperFn10 as publishAdminMuseumEvents, helperFn11 as unpublishAdminMuseumEvents, helperFn13 as unfeatureAdminMuseumEvents, helperFn12 as featureAdminMuseumEvents, loadData_6 as getAdminMuseumEventsById, loadData_8 as updateAdminMuseumEvents, loadData_7 as createAdminMuseumEvents, loadData_9 as getAdminMuseumEventsBlocks, loadData_11 as updateAdminMuseumEventsBlocks, loadData_10 as createAdminMuseumEventsBlocks, helperFn18 as deleteAdminMuseumEventsBlocks, helperFn19 as sortAdminMuseumEventsBlocks };
