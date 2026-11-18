import { useRouter } from "@/shared/runtime";
<script setup>

const props = defineProps({
    to: {},
    home: {
        type: Boolean
    }
});
const { home, to } = props;

const useRouter1 = useRouter();
function onClick() {
    if (to) {
        useRouter1.push(to);
    } else {
        useRouter1.back();
    }
}
</script>

<template>
  <button class="vx-back-circle" type="button" :aria-label='home ? "回到主页" : "返回"' @click="onClick">
    <svg v-if="home" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M4 11 L12 4 L20 11" />
      <path d="M6 10 V19 a1 1 0 0 0 1 1 h10 a1 1 0 0 0 1-1 V10" />
      <path d="M10 20 v-6 h4 v6" />
    </svg>
    <svg v-else width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M15 5 L8 12 L15 19" />
    </svg>
  </button>
</template>
