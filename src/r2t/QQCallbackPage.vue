import { onMounted, useRouter, useToast, useUserStore } from "@/shared/runtime";
<script setup>




const useRouter1 = useRouter();
const useUserStore1 = useUserStore();
const useToast1 = useToast();
onMounted(async ()=>{
    const urlsearchparams = new URLSearchParams(window.location.search);
    const val1 = urlsearchparams.get("code");
    const val2 = urlsearchparams.get("state");
    const val3 = urlsearchparams.get("error");
    if (val3) {
        alert(`QQ授权失败: ${decodeURIComponent(val3)}`);
        useRouter1.push("/");
        return;
    }
    if (!val1 || !val2) {
        alert("授权参数缺失");
        useRouter1.push("/");
        return;
    }
    try {
        const val4 = await useUserStore1.qqLogin(val1, val2);
        if (val4.code === 200) {
            if ("isNewUser" in val4.data && val4.data.isNewUser) {
                useToast1.success("欢迎！建议您前往设置页修改用户名");
            } else {
                useToast1.success("登录成功");
            }
            const val5 = useUserStore1.consumeRedirectRoute();
            useRouter1.push(val5 || "/");
        } else if (val4.code === 40007 && "needBinding" in val4.data) {
            const val5 = val4.data;
            useRouter1.push({
                path: "/auth/qq/bindOrRegister",
                query: {
                    openid: val5.openid,
                    unionid: val5.unionid || "",
                    nickname: val5.nickname || "",
                    avatar: val5.avatar || ""
                }
            });
        } else {
            alert(val4.message || "登录失败");
            useRouter1.push("/");
        }
    } catch (error) {
        console.error("QQ登录失败", error);
        alert("网络错误");
        useRouter1.push("/");
    }
});
</script>

<template>
  <div class="qq-callback">
    <div class="loading-spinner" />
    <p>正在处理 QQ 登录...</p>
  </div>
</template>

<style scoped>
/*!
 * Smart-restored (UTF-8 decoded) CSS — annotated
 * Source : assets/QQCallbackPage-D-G5_JfK.css
 * Origin : https://xmyzstudent.com/
 * Date   : 2026-07-21
 * Note   : Beautified by esbuild; \uXXXX decoded to UTF-8; section comments added.
 */
.qq-callback {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: var(--spacing-md);
  background: var(--color-bg);
  color: var(--color-text);
}
.loading-spinner {
  width: 40px;
  height: 40px;
  border: 3px solid var(--color-border);
  border-top-color: var(--color-primary);
  border-radius: 50%;
  animation: spin-389457af .8s linear infinite;
}
/* ── 动画关键帧 @keyframes ── */
@keyframes spin-389457af {
  to {
    transform: rotate(360deg);
  }
}
</style>
