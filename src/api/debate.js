/* 由 bundle 还原：debate-B8dkqKam.js
   导出名来自原产物语义化别名；函数体保留原始逻辑，仅变量按作用域语义化。 */
/*!
 * 模块：debate（debate-B8dkqKam.js）
 * 角色：站点内的功能模块，参与前端业务组装。
 * 来源：assets/debate-B8dkqKam.js    站点：https://xmyzstudent.com/    日期：2026-07-21
 */
/* 导入：应用入口模块 —— Vue 运行时渲染辅助 / 全局状态(useUserStore) / 路由(useRouter) / Toast(useToast) 等 */
import { http, axiosLib } from "@/utils/http"
const local_zb19 = "https://api.xmyzstudent.com/api/v2",
  local_zb13 = axiosLib.create({
    baseURL: local_zb19,
    timeout: 15e3,
    withCredentials: !0,
    headers: {
      "Content-Type": "application/json"
    }
  });
function helperFn0() {
  return local_zb13.get("/debate/active");
}
function helperFn1(targetId) {
  return local_zb13.get(`/debate/round/${targetId}`);
}
function helperFn2() {
  return local_zb13.get("/debate/me");
}
function helperFn3(input_2) {
  return local_zb13.post("/debate/vote", input_2);
}
function helperFn4(targetId_2) {
  return local_zb13.get(`/debate/results/${targetId_2}`);
}
function helperFn5(input_4 = "/vote") {
  return `${local_zb19}/debate/wechat/login?return=${encodeURIComponent(input_4)}`;
}
function getDebateRounds() {
  return http.get("/admin/debate/rounds");
}
function createDebateRounds(payload) {
  return http.post("/admin/debate/rounds", payload);
}
function updateDebateRounds(targetId_3, extra) {
  return http.put(`/admin/debate/rounds/${targetId_3}`, extra);
}
function deleteDebateRounds(targetId_4) {
  return http.delete(`/admin/debate/rounds/${targetId_4}`);
}
function updateRoundsActive(targetId_5) {
  return http.put(`/admin/debate/rounds/${targetId_5}/active`);
}
function updateRoundsLock(targetId_6) {
  return http.put(`/admin/debate/rounds/${targetId_6}/lock`);
}
function updateRoundsReset(targetId_7) {
  return http.put(`/admin/debate/rounds/${targetId_7}/reset`);
}
function helperFn14(targetId_8, extra_2) {
  const text = `?extendSeconds=${extra_2}`;
  return http.put(`/admin/debate/rounds/${targetId_8}/unlock${text}`);
}
function updateRoundsRegeneratePassword(targetId_9) {
  return http.put(`/admin/debate/rounds/${targetId_9}/regenerate-password`);
}
const DebateHttpClient = axiosLib.create({
  baseURL: local_zb19,
  timeout: 15e3,
  headers: {
    "Content-Type": "application/json"
  }
});
function helperFn16(roundId_2, extra_3) {
  return DebateHttpClient.post("/debate/operator/verify", {
    roundId: roundId_2,
    password: extra_3
  });
}
function helperFn17(targetId_10, extra_4, param2) {
  return DebateHttpClient.put(`/debate/operator/rounds/${targetId_10}`, param2, {
    headers: {
      "X-Round-Password": extra_4
    }
  });
}
function helperFn18(targetId_11, extra_5) {
  return DebateHttpClient.put(`/debate/operator/rounds/${targetId_11}/reset`, null, {
    headers: {
      "X-Round-Password": extra_5
    }
  });
}
function helperFn19(targetId_12, extra_6) {
  return DebateHttpClient.put(`/debate/operator/rounds/${targetId_12}/lock`, null, {
    headers: {
      "X-Round-Password": extra_6
    }
  });
}
function helperFn20(targetId_13, extra_7) {
  return DebateHttpClient.put(`/debate/operator/rounds/${targetId_13}/active`, null, {
    headers: {
      "X-Round-Password": extra_7
    }
  });
}
function helperFn21(targetId_14) {
  return `wss://api.xmyzstudent.com/ws/debate/round/${targetId_14}`;
}
/* index 运行时导出（已语义化） */
export { helperFn1 as getDebateRound, helperFn5 as getAdminDebateRounds_2, helperFn0 as getDebateActive, helperFn4 as getDebateResults, helperFn18 as putDebateOperatorRoundsReset, helperFn19 as putDebateOperatorRoundsLock, helperFn2 as getDebateMe, helperFn20 as putDebateOperatorRoundsActive, helperFn17 as putDebateOperatorRounds, helperFn21 as debateRoundWsUrl, getDebateRounds as getAdminDebateRounds, updateDebateRounds as updateAdminDebateRounds, createDebateRounds as createAdminDebateRounds, updateRoundsActive as updateAdminDebateRoundsActive, helperFn16 as helper_zb13, updateRoundsLock as lockAdminDebateRounds, updateRoundsRegeneratePassword as regeneratePasswordAdminDebateRounds, updateRoundsReset as resetAdminDebateRounds, helperFn3 as helper_zb17, helperFn14 as unlockAdminDebateRounds, deleteDebateRounds as deleteAdminDebateRounds };
