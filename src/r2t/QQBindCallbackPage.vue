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

<style scoped src="@/styles/pages/QQBindCallbackPage.css"></style>
