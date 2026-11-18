/* 由 bundle 还原：ticket-SMxxVFG1.js
   导出名来自原产物语义化别名；函数体保留原始逻辑，仅变量按作用域语义化。 */
/*!
 * 票务后端接口封装模块（ticket-SMxxVFG1.js）
 * 角色：基于 axios 的票务 API 集合——活动查询/抢票/核销/验票/管理审核等 21 个接口
 * 使用：页面组件 import 对应语义函数（如 verifyTicket / useTicket / grabTicket）后调用
 * 来源：assets/ticket-SMxxVFG1.js    站点：https://xmyzstudent.com/    日期：2026-07-21
 */
/* 导入：应用入口模块 —— Vue 运行时渲染辅助 / 全局状态(useUserStore) / 路由(useRouter) / Toast(useToast) 等 */
import { http } from "@/utils/http"
function getTicketActivities_2(page_2 = 1, extra = 10, param2) {
  return http.get("/ticket-activities", {
    params: {
      page: page_2,
      pageSize: extra,
      status: param2
    }
  });
}
function getTicketActivities_3(targetId) {
  return http.get(`/ticket-activities/${targetId}`);
}
function createTicketsGrab(payload) {
  return http.post("/tickets/grab", payload);
}
function getTicketsMy_2() {
  return http.get("/tickets/my");
}
function getMyActivity(targetId_2) {
  return http.get(`/tickets/my/activity/${targetId_2}`);
}
function getTicketActivities_4(page_3 = 1, extra_2 = 10, param2_2) {
  return http.get("/admin/ticket/activities", {
    params: {
      page: page_3,
      pageSize: extra_2,
      status: param2_2
    }
  });
}
function getTicketActivities_5(targetId_3) {
  return http.get(`/admin/ticket/activities/${targetId_3}`);
}
function createTicketActivities(payload_2) {
  return http.post("/admin/ticket/activities", payload_2);
}
/* 格式化函数（日期/时间） */
function updateTicketActivities(targetId_4, extra_3) {
  return http.put(`/admin/ticket/activities/${targetId_4}`, extra_3);
}
function deleteTicketActivities(targetId_5) {
  return http.delete(`/admin/ticket/activities/${targetId_5}`);
}
function createActivitiesStatus(targetId_6, extra_4) {
  return http.post(`/admin/ticket/activities/${targetId_6}/status`, {
    status: extra_4
  });
}
function getActivitiesStats(targetId_7) {
  return http.get(`/admin/ticket/activities/${targetId_7}/stats`);
}
function createActivitiesSessions(targetId_8, extra_5) {
  return http.post(`/admin/ticket/activities/${targetId_8}/sessions`, extra_5);
}
/* 格式化函数（日期/时间） */
function updateTicketSessions(targetId_9, extra_6) {
  return http.put(`/admin/ticket/sessions/${targetId_9}`, extra_6);
}
function deleteTicketSessions(targetId_10) {
  return http.delete(`/admin/ticket/sessions/${targetId_10}`);
}
function getActivitiesReview(targetId_11, extra_7 = 1, param2_3 = 10, param3, param4) {
  return http.get(`/admin/ticket/activities/${targetId_11}/review`, {
    params: {
      page: extra_7,
      pageSize: param2_3,
      status: param3,
      sessionId: param4
    }
  });
}
function createTicketsReview(targetId_12, extra_8) {
  return http.post(`/admin/ticket/tickets/${targetId_12}/review`, extra_8);
}
function createTicketsBatchReview(payload_3) {
  return http.post("/admin/ticket/tickets/batch-review", payload_3);
}
function getTicketVerify(code_2) {
  return http.get("/admin/ticket/verify", {
    params: {
      code: code_2
    }
  });
}
function createVerifyUse(ticketCode_2) {
  return http.post("/admin/ticket/verify/use", {
    ticketCode: ticketCode_2
  });
}
const ticketConst0 = "https://api.xmyzstudent.com/api/v2";
async function setupDom(targetId_13, extra_9, param2_4) {
  try {
    const item = localStorage.getItem("token"),
      obj = {};
    item && (obj.Authorization = `Bearer ${item}`);
    const urlsearchparams = new URLSearchParams();
    extra_9 && extra_9 !== "all" && urlsearchparams.append("status", extra_9), param2_4 && urlsearchparams.append("sessionId", param2_4.toString());
    const localValue = urlsearchparams.toString(),
      text = `${ticketConst0}/admin/ticket/activities/${targetId_13}/export${localValue ? `?${localValue}` : ""}`,
      fetchResponse = await fetch(text, {
        method: "GET",
        headers: obj
      });
    if (!fetchResponse.ok) throw new Error("导出失败");
    const localValue_3 = fetchResponse.headers.get("Content-Disposition");
    let text2 = `tickets-${targetId_13}.xlsx`;
    if (localValue_3) {
      const localValue_5 = localValue_3.match(/filename\*?=['"]?(?:UTF-8'')?([^;\r\n"']*)['"]?/i);
      localValue_5 && localValue_5[1] && (text2 = decodeURIComponent(localValue_5[1]));
    }
    const localValue_4 = await fetchResponse.blob(),
      objectURL = window.URL.createObjectURL(localValue_4),
      element = document.createElement("a");
    return element.href = objectURL, element.download = text2, document.body.appendChild(element), element.click(), document.body.removeChild(element), window.URL.revokeObjectURL(objectURL), {
      success: !0,
      filename: text2
    };
  } catch (value) {
    return {
      success: !1,
      error: value instanceof Error ? value.message : "导出失败"
    };
  }
}
/* index 运行时导出（已语义化） */
export { getTicketsMy_2 as getTicketsMy, getTicketActivities_3 as getTicketActivitiesById, getMyActivity as getTicketsMyActivityById, createTicketsGrab as grabTickets, getTicketActivities_4 as getAdminTicketActivities, deleteTicketActivities as deleteAdminTicketActivities, getTicketActivities_2 as getTicketActivities, getTicketActivities_5 as getAdminTicketActivitiesById, getActivitiesStats as getAdminTicketActivitiesStats, createTicketActivities as createAdminTicketActivities, createActivitiesStatus as createAdminTicketActivitiesStatus, updateTicketSessions as updateAdminTicketSessions, createActivitiesSessions as createAdminTicketActivitiesSessions, deleteTicketSessions as deleteAdminTicketSessions, setupDom as exportAdminTicketActivity, createVerifyUse as useAdminTicketVerify, getActivitiesReview as reviewAdminTicketActivities, createTicketsReview as reviewAdminTicketTickets, createTicketsBatchReview as batchReviewAdminTicketTickets, updateTicketActivities as updateAdminTicketActivities, getTicketVerify as verifyAdminTicket };
