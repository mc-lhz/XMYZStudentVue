import { bindUserQq, onMounted, useRouter, useToast, useUserStore } from "@/shared/runtime";
<script setup>





const useRouter1 = useRouter();
const useUserStore1 = useUserStore();
const useToast1 = useToast();
onMounted(async ()=>{
    if (!useUserStore1.isLoggedIn) {
        useToast1.error("请先登录");
        useRouter1.push("/");
        return;
    }
    const urlsearchparams = new URLSearchParams(window.location.search);
    const code = urlsearchparams.get("code");
    const state = urlsearchparams.get("state");
    const val3 = urlsearchparams.get("error");
    if (val3) {
        useToast1.error(`QQ授权失败: ${decodeURIComponent(val3)}`);
        useRouter1.push("/profile");
        return;
    }
    if (!code || !state) {
        useToast1.error("授权参数缺失");
        useRouter1.push("/profile");
        return;
    }
    try {
        const val4 = await bindUserQq({
            code,
            state
        });
        if (val4.data.code === 200) {
            useToast1.success("QQ 绑定成功");
            useRouter1.push("/profile");
        } else {
            useToast1.error(val4.data.message || "绑定失败");
            useRouter1.push("/profile");
        }
    } catch (error) {
        console.error("QQ绑定失败", error);
        useToast1.error("网络错误，请稍后重试");
        useRouter1.push("/profile");
    }
});
</script>

<template>
  <div class="qq-bind-callback">
    <div class="loading-spinner" />
    <p>正在处理 QQ 绑定...</p>
  </div>
</template>

<style scoped>
/*!
 * Smart-restored (UTF-8 decoded) CSS — annotated
 * Source : assets/QQBindCallbackPage-CcC4gSOV.css
 * Origin : https://xmyzstudent.com/
 * Date   : 2026-07-21
 * Note   : Beautified by esbuild; \uXXXX decoded to UTF-8; section comments added.
 */
.qq-bind-callback {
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
  animation: spin-52dd340f .8s linear infinite;
}
/* ── 动画关键帧 @keyframes ── */
@keyframes spin-52dd340f {
  to {
    transform: rotate(360deg);
  }
}
</style>
