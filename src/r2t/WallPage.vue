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

<style scoped src="@/styles/pages/WallPage.css"></style>
