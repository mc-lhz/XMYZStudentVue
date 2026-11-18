<script>
/**
 * QQBindCallbackPage —— 逆向还原组件
 * 来源 chunk: QQBindCallbackPage-B5Vqxyxu.js
 * 路由: /user/bindqq/callback   name=user-bindqq-callback   层级=2   需登录=是
 * 职责: QQ 绑定
 * 说明: 保留原编译后的 render 函数（真实 Vue3 运行时 API 调用）。
 *       转写为 template 风险极高且无法保证与原始 DOM/动画 100% 一致，
 *       故按还原规范保留 render 并标注；setup 业务逻辑为原产物逐句还原。
 */
/*!
 * 页面模块：QQ 绑定（QQBindCallbackPage）
 * 路由：/user/bindqq/callback   name=user-bindqq-callback   层级=2   需登录=是
 * 功能：登录后的「QQ 绑定」页面，承载该业务模块的视图与交互逻辑。
 * 来源：assets/QQBindCallbackPage-B5Vqxyxu.js    站点：https://xmyzstudent.com/    日期：2026-07-21
 */
/* 导入：应用入口模块 —— Vue 运行时渲染辅助 / 全局状态(useUserStore) / 路由(useRouter) / Toast(useToast) 等 */
import { defineComponent, useUserStore, onMounted, useToast, useRouter, bindUserQq, createElementBlock, createElementVNode, openBlock, applyScopeId } from "@/shared/runtime";
const QQBindCallbackPageConfig = {
    class: "qq-bind-callback"
  },
  QQBindCallbackPageConst1 = defineComponent({
    __name: "QQBindCallbackPage",
    setup(input) {
      const useRouter1 = useRouter(),
        useUserStore1 = useUserStore(),
        useToast1 = useToast();
      return onMounted(async () => {
        if (!useUserStore1.isLoggedIn) {
          useToast1.error("请先登录"), useRouter1.push("/");
          return;
        }
        const urlsearchparams = new URLSearchParams(window.location.search),
          localValue = urlsearchparams.get("code"),
          localValue_2 = urlsearchparams.get("state"),
          localValue_3 = urlsearchparams.get("error");
        if (localValue_3) {
          useToast1.error("QQ授权失败: " + decodeURIComponent(localValue_3)), useRouter1.push("/profile");
          return;
        }
        if (!localValue || !localValue_2) {
          useToast1.error("授权参数缺失"), useRouter1.push("/profile");
          return;
        }
        try {
          const userQqResponse = await bindUserQq({
            code: localValue,
            state: localValue_2
          });
          userQqResponse.data.code === 200 ? (useToast1.success("QQ 绑定成功"), useRouter1.push("/profile")) : (useToast1.error(userQqResponse.data.message || "绑定失败"), useRouter1.push("/profile"));
        } catch (value) {
          console.error("QQ绑定失败", value), useToast1.error("网络错误，请稍后重试"), useRouter1.push("/profile");
        }
      }), /* 渲染函数：构建组件模板 DOM 结构 */(renderContext, renderCache) => (openBlock(), createElementBlock("div", QQBindCallbackPageConfig, [...(renderCache[0] || (renderCache[0] = [createElementVNode("div", {
        class: "loading-spinner"
      }, null, -1), createElementVNode("p", null, "正在处理 QQ 绑定...", -1)]))]));
    }
  }),
  QQBindCallbackPageConst2 = applyScopeId(QQBindCallbackPageConst1, [["__scopeId", "data-v-52dd340f"]]);

export { QQBindCallbackPageConst2 }
export default QQBindCallbackPageConst2
</script>
