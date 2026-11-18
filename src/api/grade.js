/* 由 bundle 还原：grade-BOUREyqU.js
   导出名来自原产物语义化别名；函数体保留原始逻辑，仅变量按作用域语义化。 */
/*!
 * 模块：grade（grade-BOUREyqU.js）
 * 角色：站点内的功能模块，参与前端业务组装。
 * 来源：assets/grade-BOUREyqU.js    站点：https://xmyzstudent.com/    日期：2026-07-21
 */
/* 导入：应用入口模块 —— Vue 运行时渲染辅助 / 全局状态(useUserStore) / 路由(useRouter) / Toast(useToast) 等 */
import { http } from "@/utils/http"
function getGradeStatus_2() {
  return http.get("/grade/status");
}
function createGradeBind(payload) {
  return http.post("/grade/bind", payload);
}
function deleteGradeUnbind() {
  return http.delete("/grade/unbind");
}
function getGradeExams_2(page_2 = 1, extra = 10) {
  return http.get("/grade/exams", {
    params: {
      page: page_2,
      pageSize: extra
    }
  });
}
function getGradeExams_3(targetId) {
  return http.get(`/grade/exams/${targetId}`);
}
const gradeLabels = {
  3: "月考",
  5: "会考"
};
function checkCondition(input_4) {
  return gradeLabels[input_4] || "其他";
}
/* index 运行时导出（已语义化） */
export { getGradeExams_2 as getGradeExams, checkCondition as getGradeTypeName, createGradeBind as bindGrade, getGradeExams_3 as getGradeExamsById, getGradeStatus_2 as getGradeStatus, deleteGradeUnbind as unbindGrade };
