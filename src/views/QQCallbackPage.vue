<script>
/**
 * QQCallbackPage —— 逆向还原组件
 * 来源 chunk: QQCallbackPage-DWqt-H_w.js
 * 路由: /auth/qq/callback   name=qq-callback   层级=2   需登录=否
 * 职责: QQ 登录
 * 说明: 保留原编译后的 render 函数（真实 Vue3 运行时 API 调用）。
 *       转写为 template 风险极高且无法保证与原始 DOM/动画 100% 一致，
 *       故按还原规范保留 render 并标注；setup 业务逻辑为原产物逐句还原。
 */
/*!
 * 页面模块：QQ 登录（QQCallbackPage-DWqt-H_w）
 * 路由：/auth/qq/callback   name=qq-callback   层级=2   需登录=否
 * 功能：公开的「QQ 登录」页面，承载该业务模块的视图与交互逻辑。
 * 来源：assets/QQCallbackPage-DWqt-H_w.js    站点：https://xmyzstudent.com/    日期：2026-07-21
 */
/* 导入：应用入口模块 —— Vue 运行时渲染辅助 / 全局状态(useUserStore) / 路由(useRouter) / Toast(useToast) 等 */
import { defineComponent, useUserStore, onMounted, useRouter, useToast, createElementBlock, createElementVNode, openBlock, applyScopeId } from "@/shared/runtime";
/* 模板属性配置：qq-callback */
const local_zb98 = {
    class: "qq-callback"
  },
  local_zb99 = defineComponent({
    __name: "QQCallbackPage",
    setup(input) {
      const useRouter1 = useRouter(),
        useUserStore1 = useUserStore(),
        useToast1 = useToast();
      return onMounted(async () => {
        const urlsearchparams = new URLSearchParams(window.location.search),
          localValue = urlsearchparams.get("code"),
          localValue_2 = urlsearchparams.get("state"),
          localValue_3 = urlsearchparams.get("error");
        if (localValue_3) {
          alert("QQ授权失败: " + decodeURIComponent(localValue_3)), useRouter1.push("/");
          return;
        }
        if (!localValue || !localValue_2) {
          alert("授权参数缺失"), useRouter1.push("/");
          return;
        }
        try {
          const localValue_4 = await useUserStore1.qqLogin(localValue, localValue_2);
          if (localValue_4.code === 200) {
            "isNewUser" in localValue_4.data && localValue_4.data.isNewUser ? useToast1.success("欢迎！建议您前往设置页修改用户名") : useToast1.success("登录成功");
            const localValue_5 = useUserStore1.consumeRedirectRoute();
            useRouter1.push(localValue_5 || "/");
          } else if (localValue_4.code === 40007 && "needBinding" in localValue_4.data) {
            const data = localValue_4.data;
            useRouter1.push({
              path: "/auth/qq/bindOrRegister",
              query: {
                openid: data.openid,
                unionid: data.unionid || "",
                nickname: data.nickname || "",
                avatar: data.avatar || ""
              }
            });
          } else alert(localValue_4.message || "登录失败"), useRouter1.push("/");
        } catch (value) {
          console.error("QQ登录失败", value), alert("网络错误"), useRouter1.push("/");
        }
      }), /* 渲染函数：构建组件模板 DOM 结构 */(renderContext, renderCache) => (openBlock(), createElementBlock("div", local_zb98, [...(renderCache[0] || (renderCache[0] = [createElementVNode("div", {
        class: "loading-spinner"
      }, null, -1), createElementVNode("p", null, "正在处理 QQ 登录...", -1)]))]));
    }
  }),
  QQCallbackPageConst0 = applyScopeId(local_zb99, [["__scopeId", "data-v-389457af"]]);

export { QQCallbackPageConst0 }
export default QQCallbackPageConst0
</script>
