/* 由 bundle 还原：campaign-BV1jJ5bx.js
   导出名来自原产物语义化别名；函数体保留原始逻辑，仅变量按作用域语义化。 */
/*!
 * 模块：campaign（campaign-BV1jJ5bx.js）
 * 角色：站点内的功能模块，参与前端业务组装。
 * 来源：assets/campaign-BV1jJ5bx.js    站点：https://xmyzstudent.com/    日期：2026-07-21
 */
/* 导入：应用入口模块 —— Vue 运行时渲染辅助 / 全局状态(useUserStore) / 路由(useRouter) / Toast(useToast) 等 */
import { http } from "@/utils/http"
function getCampaigns_2() {
  return http.get("/campaigns");
}
function getCampaigns_3(targetId) {
  return http.get(`/campaigns/${targetId}`);
}
function createCampaigns(payload) {
  return http.post("/admin/campaigns", payload);
}
function updateCampaigns(targetId_2, extra) {
  return http.put(`/admin/campaigns/${targetId_2}`, extra);
}
function createCampaignsActivate(targetId_3) {
  return http.post(`/admin/campaigns/${targetId_3}/activate`);
}
function createCampaignsClose(targetId_4) {
  return http.post(`/admin/campaigns/${targetId_4}/close`);
}
function createCampaignsStageOperation(targetId_5, extra_2) {
  return http.post(`/admin/campaigns/${targetId_5}/stage-operation`, extra_2);
}
function getCampaignsSubmissions(targetId_6) {
  return http.get(`/admin/review/campaigns/${targetId_6}/submissions`);
}
function deleteReviewSubmissions(data_3) {
  return http.delete("/admin/review/submissions", {
    data: data_3
  });
}
function getCampaignsResults(targetId_7) {
  return http.get(`/admin/voting/campaigns/${targetId_7}/results`);
}
function getMusicSearch(keyword_2, extra_3 = 1, param2 = 20) {
  return http.get("/music/search", {
    params: {
      keyword: keyword_2,
      page: extra_3,
      pageSize: param2
    }
  });
}
function getMusicDetail_2(musicId_2) {
  return http.get("/music/detail", {
    params: {
      musicId: musicId_2
    }
  });
}
function getMusicUrl_2(musicId_3, extra_4 = 8) {
  return http.get("/music/url", {
    params: {
      musicId: musicId_3,
      quality: extra_4
    }
  });
}
function getSubmissionsCampaigns(targetId_8) {
  return http.get(`/submissions/campaigns/${targetId_8}`);
}
function createSubmissions(payload_2) {
  return http.post("/submissions", payload_2);
}
function getCampaignsConfig(targetId_9) {
  return http.get(`/voting/campaigns/${targetId_9}/config`);
}
function getCampaignsOptions(targetId_10, extra_5) {
  return http.get(`/voting/campaigns/${targetId_10}/options`, {
    params: extra_5 ? {
      buildingCode: extra_5
    } : void 0
  });
}
function createVotingVote(payload_3) {
  return http.post("/voting/vote", payload_3);
}
function getCampaignsMyVotes(targetId_11) {
  return http.get(`/voting/campaigns/${targetId_11}/my-votes`);
}
/* index 运行时导出（已语义化） */
export { getCampaigns_3 as getCampaignsById, getSubmissionsCampaigns as getSubmissionsCampaignsById, getMusicDetail_2 as getMusicDetail, createSubmissions as createResourceSubmissions, createVotingVote as voteVoting, getCampaignsConfig as getVotingCampaignsConfig, getCampaigns_2 as getCampaigns, getCampaignsMyVotes as getVotingCampaignsMyVotes, getCampaignsOptions as getVotingCampaignsOptions, getMusicUrl_2 as getMusicUrl, createCampaigns as createAdminCampaigns, createCampaignsActivate as activateAdminCampaigns, createCampaignsClose as closeAdminCampaigns, createCampaignsStageOperation as stageOperationAdminCampaigns, getCampaignsSubmissions as getAdminReviewCampaignsSubmissions, deleteReviewSubmissions as deleteAdminReviewSubmissions, getCampaignsResults as getAdminVotingCampaignsResults, getMusicSearch as searchMusic, updateCampaigns as updateAdminCampaigns };
