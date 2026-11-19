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

<style scoped>
/*!
 * Smart-restored (UTF-8 decoded) CSS — annotated
 * Source : assets/NotFoundPage-Dd7lPujL.css
 * Origin : https://xmyzstudent.com/
 * Date   : 2026-07-21
 * Note   : Beautified by esbuild; \uXXXX decoded to UTF-8; section comments added.
 */
.not-found {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--color-bg);
}
.content {
  text-align: center;
}
.code {
  font-size: 120px;
  font-weight: var(--font-bold);
  color: var(--color-primary);
  line-height: 1;
  margin-bottom: var(--spacing-sm);
}
.message {
  font-size: var(--text-xl);
  color: var(--color-text-secondary);
  margin-bottom: var(--spacing-xl);
}
.btn {
  padding: var(--spacing-sm) var(--spacing-xl);
  background: var(--color-primary);
  color: #fff;
  border: none;
  border-radius: var(--radius-md);
  font-size: var(--text-base);
  cursor: pointer;
  transition: background var(--transition-fast);
}
.btn:hover {
  background: var(--color-primary-dark);
}
</style>
