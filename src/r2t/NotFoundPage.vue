import { useRouter } from "@/shared/runtime";
<script setup>

const useRouter1 = useRouter();
function onClick() {
    useRouter1.push("/");
}
</script>

<template>
  <div class="not-found">
    <div class="content">
      <h1 class="code">404</h1>
      <p class="message">页面不存在</p>
      <button class="btn" @click="onClick">返回首页</button>
    </div>
  </div>
</template>

<style scoped src="@/styles/pages/NotFoundPage.css"></style>
