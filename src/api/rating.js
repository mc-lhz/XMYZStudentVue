/* 由 bundle 还原：rating-CCUJ0_Xu.js
   导出名来自原产物语义化别名；函数体保留原始逻辑，仅变量按作用域语义化。 */
/*!
 * 通用组件：rating
 * 角色：评分控件组件（星级/评分），被多个页面复用（通过 X as P 导出）。
 * 来源：assets/rating-CCUJ0_Xu.js    站点：https://xmyzstudent.com/    日期：2026-07-21
 */
/* 导入：应用入口模块 —— Vue 运行时渲染辅助 / 全局状态(useUserStore) / 路由(useRouter) / Toast(useToast) 等 */
import { http } from "@/utils/http"
function getMajorSectionsMinorSections(targetId_2) {
  return http.get(`/rating-community/major-sections/${targetId_2}/minor-sections`);
}
function getMinorSectionsRatingItems(targetId_3) {
  return http.get(`/rating-community/minor-sections/${targetId_3}/rating-items`);
}
function getSchoolsCategories(targetId_4) {
  return http.get(`/rating-community/schools/${targetId_4}/categories`);
}
function getRatingCommunityCategories(targetId_5) {
  return http.get(`/rating-community/categories/${targetId_5}`);
}
function getRatingCommunityRatingItems(targetId_6) {
  return http.get(`/rating-community/rating-items/${targetId_6}`);
}
function createRatingCommunityRatings_2(payload) {
  return http.post("/rating-community/ratings", payload);
}
function helperFn6(input_7) {
  const formdata = new FormData();
  return formdata.append("file", input_7), formdata.append("businessType", "comment_image"), http.post("/files/upload", formdata, {
    headers: {
      "Content-Type": "multipart/form-data"
    }
  });
}
function createRatingCommunityComments_2(payload_2) {
  return http.post("/rating-community/comments", payload_2);
}
function deleteRatingCommunityComments_2(targetId_7) {
  return http.delete(`/rating-community/comments/${targetId_7}`);
}
function createRatingCommunityLikes_2(commentId_2) {
  return http.post("/rating-community/likes", {
    commentId: commentId_2
  });
}
function getRatingCommunityRandomItems_2(schoolId_2, extra = 10) {
  return http.get("/rating-community/random-items", {
    params: {
      schoolId: schoolId_2,
      count: extra
    }
  });
}
function getRatingCommunityHotItems_2(count_2 = 10) {
  return http.get("/rating-community/hot-items", {
    params: {
      count: count_2
    }
  });
}
function getRatingCommunitySearch(keyword_2) {
  return http.get("/rating-community/search", {
    params: {
      keyword: keyword_2
    }
  });
}
const ratingConst0 = "/admin/rating-community";
function getStatisticsOverview_2() {
  return http.get(`${ratingConst0}/statistics/overview`);
}
function getStatisticsDailyRatings_2(params_2) {
  return http.get(`${ratingConst0}/statistics/daily-ratings`, {
    params: params_2
  });
}
function getSchools(params_3) {
  return http.get(`${ratingConst0}/schools`, {
    params: params_3
  });
}
function getSchools_2(targetId_8) {
  return http.get(`${ratingConst0}/schools/${targetId_8}`);
}
function createSchools_2(payload_3) {
  return http.post(`${ratingConst0}/schools`, payload_3);
}
function updateSchools_2(targetId_9, extra_2) {
  return http.put(`${ratingConst0}/schools/${targetId_9}`, extra_2);
}
function deleteSchools_2(targetId_10) {
  return http.delete(`${ratingConst0}/schools/${targetId_10}`);
}
function updateSchoolsStatus_2(targetId_11, extra_3) {
  return http.put(`${ratingConst0}/schools/${targetId_11}/status`, extra_3);
}
function getMajorSections(params_4) {
  return http.get(`${ratingConst0}/major-sections`, {
    params: params_4
  });
}
function getMajorSections_2(targetId_12) {
  return http.get(`${ratingConst0}/major-sections/${targetId_12}`);
}
function createMajorSections_2(payload_4) {
  return http.post(`${ratingConst0}/major-sections`, payload_4);
}
function updateMajorSections_2(targetId_13, extra_4) {
  return http.put(`${ratingConst0}/major-sections/${targetId_13}`, extra_4);
}
function deleteMajorSections_2(targetId_14) {
  return http.delete(`${ratingConst0}/major-sections/${targetId_14}`);
}
function updateMajorSectionsStatus_2(targetId_15, extra_5) {
  return http.put(`${ratingConst0}/major-sections/${targetId_15}/status`, extra_5);
}
function helperFn29(targetId_16, extra_6) {
  const formdata = new FormData();
  return formdata.append("file", extra_6), http.post(`${ratingConst0}/major-sections/${targetId_16}/image`, formdata, {
    headers: {
      "Content-Type": "multipart/form-data"
    }
  });
}
function deleteMajorSectionsImage_2(targetId_17) {
  return http.delete(`${ratingConst0}/major-sections/${targetId_17}/image`);
}
function getMinorSections(params_5) {
  return http.get(`${ratingConst0}/minor-sections`, {
    params: params_5
  });
}
function createMinorSections_2(payload_5) {
  return http.post(`${ratingConst0}/minor-sections`, payload_5);
}
function updateMinorSections_2(targetId_18, extra_7) {
  return http.put(`${ratingConst0}/minor-sections/${targetId_18}`, extra_7);
}
function deleteMinorSections_2(targetId_19) {
  return http.delete(`${ratingConst0}/minor-sections/${targetId_19}`);
}
function updateMinorSectionsStatus_2(targetId_20, extra_8) {
  return http.put(`${ratingConst0}/minor-sections/${targetId_20}/status`, extra_8);
}
function helperFn36(targetId_21, extra_9) {
  const formdata = new FormData();
  return formdata.append("file", extra_9), http.post(`${ratingConst0}/minor-sections/${targetId_21}/image`, formdata, {
    headers: {
      "Content-Type": "multipart/form-data"
    }
  });
}
function deleteMinorSectionsImage_2(targetId_22) {
  return http.delete(`${ratingConst0}/minor-sections/${targetId_22}/image`);
}
function getCategories(params_6) {
  return http.get(`${ratingConst0}/categories`, {
    params: params_6
  });
}
function getCategories_2(targetId_23) {
  return http.get(`${ratingConst0}/categories/${targetId_23}`);
}
function createCategories_2(payload_6) {
  return http.post(`${ratingConst0}/categories`, payload_6);
}
function updateCategories_2(targetId_24, extra_10) {
  return http.put(`${ratingConst0}/categories/${targetId_24}`, extra_10);
}
function deleteCategories_2(targetId_25) {
  return http.delete(`${ratingConst0}/categories/${targetId_25}`);
}
function updateCategoriesStatus_2(targetId_26, extra_11) {
  return http.put(`${ratingConst0}/categories/${targetId_26}/status`, extra_11);
}
function helperFn44(targetId_27, extra_12) {
  const formdata = new FormData();
  return formdata.append("file", extra_12), http.post(`${ratingConst0}/categories/${targetId_27}/image`, formdata, {
    headers: {
      "Content-Type": "multipart/form-data"
    }
  });
}
function deleteCategoriesImage_2(targetId_28) {
  return http.delete(`${ratingConst0}/categories/${targetId_28}/image`);
}
function getRatingItems(params_7) {
  return http.get(`${ratingConst0}/rating-items`, {
    params: params_7
  });
}
function getRatingItems_2(targetId_29) {
  return http.get(`${ratingConst0}/rating-items/${targetId_29}`);
}
function createRatingItems_2(payload_7) {
  return http.post(`${ratingConst0}/rating-items`, payload_7);
}
function updateRatingItems_2(targetId_30, extra_13) {
  return http.put(`${ratingConst0}/rating-items/${targetId_30}`, extra_13);
}
function deleteRatingItems_2(targetId_31) {
  return http.delete(`${ratingConst0}/rating-items/${targetId_31}`);
}
function updateRatingItemsStatus_2(targetId_32, extra_14) {
  return http.put(`${ratingConst0}/rating-items/${targetId_32}/status`, extra_14);
}
function helperFn52(targetId_33, extra_15) {
  const formdata = new FormData();
  return formdata.append("file", extra_15), http.post(`${ratingConst0}/rating-items/${targetId_33}/image`, formdata, {
    headers: {
      "Content-Type": "multipart/form-data"
    }
  });
}
function deleteRatingItemsImage_2(targetId_34) {
  return http.delete(`${ratingConst0}/rating-items/${targetId_34}/image`);
}
function getComments(params_8) {
  return http.get(`${ratingConst0}/comments`, {
    params: params_8
  });
}
function deleteComments_2(targetId_35) {
  return http.delete(`${ratingConst0}/comments/${targetId_35}`);
}
function deleteCommentsBatch(data_4) {
  return http.delete(`${ratingConst0}/comments/batch`, {
    data: data_4
  });
}
function getRatings(params_9) {
  return http.get(`${ratingConst0}/ratings`, {
    params: params_9
  });
}
function deleteRatings_2(targetId_36) {
  return http.delete(`${ratingConst0}/ratings/${targetId_36}`);
}
function deleteRatingsBatch(data_5) {
  return http.delete(`${ratingConst0}/ratings/batch`, {
    data: data_5
  });
}
function getRatingCommunityCollections_2() {
  return http.get("/rating-community/collections");
}
function getRatingCommunityCollections_3(targetId_37) {
  return http.get(`/rating-community/collections/${targetId_37}`);
}
function getCollections(params_10) {
  return http.get(`${ratingConst0}/collections`, {
    params: params_10
  });
}
function getCollections_2(targetId_38) {
  return http.get(`${ratingConst0}/collections/${targetId_38}`);
}
function createCollections_2(payload_8) {
  return http.post(`${ratingConst0}/collections`, payload_8);
}
function updateCollections_2(targetId_39, extra_16) {
  return http.put(`${ratingConst0}/collections/${targetId_39}`, extra_16);
}
function deleteCollections_2(targetId_40) {
  return http.delete(`${ratingConst0}/collections/${targetId_40}`);
}
function updateCollectionsStatus_2(targetId_41, extra_17) {
  return http.put(`${ratingConst0}/collections/${targetId_41}/status`, extra_17);
}
function helperFn68(targetId_42, extra_18) {
  const formdata = new FormData();
  return formdata.append("file", extra_18), http.post(`${ratingConst0}/collections/${targetId_42}/image`, formdata, {
    headers: {
      "Content-Type": "multipart/form-data"
    }
  });
}
function deleteCollectionsImage_2(targetId_43) {
  return http.delete(`${ratingConst0}/collections/${targetId_43}/image`);
}
function getCollectionsItems(targetId_44, extra_19) {
  return http.get(`${ratingConst0}/collections/${targetId_44}/items`, {
    params: extra_19
  });
}
function createCollectionsItems_2(targetId_45, extra_20) {
  return http.post(`${ratingConst0}/collections/${targetId_45}/items`, extra_20);
}
function deleteCollectionsItems_2(targetId_46, extra_21) {
  return http.delete(`${ratingConst0}/collections/${targetId_46}/items/${extra_21}`);
}
function updateItemsSort(targetId_47, extra_22, param2) {
  return http.put(`${ratingConst0}/collections/${targetId_47}/items/${extra_22}/sort`, param2);
}
function createRatingCommunityContributions_2(payload_9) {
  return http.post("/rating-community/contributions", payload_9);
}
function createContributionsBatchRatingItems(payload_10) {
  return http.post("/rating-community/contributions/batch-rating-items", payload_10);
}
function helperFn76(input_73) {
  const formdata = new FormData();
  return formdata.append("file", input_73), http.post("/rating-community/contributions/upload-image", formdata, {
    headers: {
      "Content-Type": "multipart/form-data"
    }
  });
}
function getContributionsMy(params_11) {
  return http.get("/rating-community/contributions/my", {
    params: params_11
  });
}
function getContributionsHistory(targetType_2, extra_23) {
  return http.get("/rating-community/contributions/history", {
    params: {
      targetType: targetType_2,
      targetId: extra_23
    }
  });
}
function getContributions(params_12) {
  return http.get(`${ratingConst0}/contributions`, {
    params: params_12
  });
}
function getContributionsPendingCount_2() {
  return http.get(`${ratingConst0}/contributions/pending-count`);
}
function createContributionsReview(targetId_48, extra_24) {
  return http.post(`${ratingConst0}/contributions/${targetId_48}/review`, extra_24);
}
/* index 运行时导出（已语义化） */
export { helperFn44 as createCategoriesImage, deleteSchools_2 as deleteSchools, getSchools_2 as getSchoolsById, getMajorSections as getMajorSectionsById, createMajorSections_2 as createMajorSections, helperFn29 as createMajorSectionsImage, updateMajorSections_2 as updateMajorSections, deleteMajorSectionsImage_2 as deleteMajorSectionsImage, updateMajorSectionsStatus_2 as updateMajorSectionsStatus, deleteMajorSections_2 as deleteMajorSections, getMajorSections_2 as getMajorSectionsById2, getMinorSections as getMinorSectionsById, createMinorSections_2 as createMinorSections, helperFn36 as createMinorSectionsImage, updateMinorSections_2 as updateMinorSections, deleteMinorSectionsImage_2 as deleteMinorSectionsImage, updateMinorSectionsStatus_2 as updateMinorSectionsStatus, deleteMinorSections_2 as deleteMinorSections, getRatingItems as getRatingItemsById, getCategories_2 as getCategoriesById, createRatingItems_2 as createRatingItems, helperFn52 as createRatingItemsImage, updateRatingItems_2 as updateRatingItems, deleteRatingItemsImage_2 as deleteRatingItemsImage, updateRatingItemsStatus_2 as updateRatingItemsStatus, deleteRatingItems_2 as deleteRatingItems, getCategories as getCategoriesById2, createCategories_2 as createCategories, getRatingCommunityHotItems_2 as getRatingCommunityHotItems, updateCategories_2 as updateCategories, deleteCategoriesImage_2 as deleteCategoriesImage, updateCategoriesStatus_2 as updateCategoriesStatus, deleteCategories_2 as deleteCategories, getRatingItems_2 as getRatingItemsById2, getComments as getCommentsById, getRatings as getRatingsById, deleteComments_2 as deleteComments, deleteCommentsBatch as batchComments, deleteRatings_2 as deleteRatings, deleteRatingsBatch as batchRatings, getCollections as getCollectionsById, createCollections_2 as createCollections, helperFn68 as createCollectionsImage, updateCollections_2 as updateCollections, deleteCollectionsImage_2 as deleteCollectionsImage, updateCollectionsStatus_2 as updateCollectionsStatus, deleteCollections_2 as deleteCollections, getCollections_2 as getCollectionsById2, getCollectionsItems as getCollectionsItemsById, createCollectionsItems_2 as createCollectionsItems, updateItemsSort as sortCollectionsItems, deleteCollectionsItems_2 as deleteCollectionsItems, getContributions as getContributionsById, createContributionsReview as reviewContributions, getStatisticsDailyRatings_2 as getStatisticsDailyRatings, getRatingCommunityRandomItems_2 as getRatingCommunityRandomItems, getRatingCommunityCollections_2 as getRatingCommunityCollections, createRatingCommunityRatings_2 as createRatingCommunityRatings, getRatingCommunityCategories as getRatingCommunityCategoriesById, getMajorSectionsMinorSections as getRatingCommunityMajorSectionsMinorSectionsById, getSchoolsCategories as getRatingCommunitySchoolsCategoriesById, getMinorSectionsRatingItems as getRatingCommunityMinorSectionsRatingItemsById, getContributionsHistory as getRatingCommunityContributionsHistory, createRatingCommunityComments_2 as createRatingCommunityComments, getRatingCommunityRatingItems as getRatingCommunityRatingItemsById, deleteRatingCommunityComments_2 as deleteRatingCommunityComments, createContributionsBatchRatingItems as batchRatingItemsRatingCommunityContributions, createRatingCommunityContributions_2 as createRatingCommunityContributions, helperFn76 as uploadImageRatingCommunityContributions, getRatingCommunityCollections_3 as getRatingCommunityCollectionsById, getContributionsMy as getRatingCommunityContributionsMy, getStatisticsOverview_2 as getStatisticsOverview, getRatingCommunitySearch as searchRatingCommunity, createRatingCommunityLikes_2 as createRatingCommunityLikes, helperFn6 as uploadFiles, getContributionsPendingCount_2 as getContributionsPendingCount, getSchools as getSchoolsById2, createSchools_2 as createSchools, updateSchools_2 as updateSchools, updateSchoolsStatus_2 as updateSchoolsStatus };
