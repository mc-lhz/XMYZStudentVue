<script setup>
import { PageFooter } from "@/components/PageFooter.vue";
import { PageHeader } from "@/components/PageHeader.vue";

const WallPageConst0 = "/XMYZStudent/assets/wall-DFhZ-_8T.jpg";
</script>

<template>
  <div class="page-container">
    <PageHeader back-to="/" />
    <main class="page-content">
      <div class="content-container">
        <div class="wall-image-container">
          <img :src="WallPageConst0" alt="厦一万能墙" class="wall-image" />
        </div>
      </div>
    </main>
    <PageFooter />
  </div>
</template>

<style scoped>
/*!
 * Smart-restored (UTF-8 decoded) CSS — annotated
 * Source : assets/WallPage-KKFbOtFU.css
 * Origin : https://xmyzstudent.com/
 * Date   : 2026-07-21
 * Note   : Beautified by esbuild; \uXXXX decoded to UTF-8; section comments added.
 */
.page-container {
  min-height: 100vh;
  min-height: 100dvh;
  background: var(--color-bg);
  color: var(--color-text);
  display: flex;
  flex-direction: column;
}
.page-content {
  flex: 1;
  padding: var(--spacing-md);
}
.content-container {
  max-width: 900px;
  margin: 0 auto;
}
.wall-image-container {
  background: var(--color-card);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  overflow: hidden;
}
.wall-image {
  width: 100%;
  height: auto;
  display: block;
}
/* ── 媒体查询 @media ── */
@media (min-width: 1024px) {
  .page-content {
    padding: var(--spacing-xl);
  }
}
</style>
