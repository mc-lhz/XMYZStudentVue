<script setup>
const props = defineProps({
    text: {
        default: "加载中…"
    }
});
const { text } = props;
</script>

<template>
  <div class="vx-loading">
    <div class="vx-loading-stage" data-v-7d721bc1><svg class="vx-loading-pen" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" data-v-7d721bc1><path d="M4 20 l1.2 -4.2 L16.6 4.4 a2 2 0 0 1 2.8 0 l0.2 0.2 a2 2 0 0 1 0 2.8 L8.2 18.8 Z" data-v-7d721bc1></path><path d="M14.5 6.5 l3 3" data-v-7d721bc1></path></svg><span class="vx-loading-line" data-v-7d721bc1></span></div>
    <span class="vx-loading-text vx-kaiti">{{ text }}</span>
  </div>
</template>

<style scoped src="@/styles/pages/VxLoading.css"></style>
