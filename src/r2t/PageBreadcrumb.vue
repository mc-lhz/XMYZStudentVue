import { withDirectives, inject, resolveList } from "@/shared/runtime";
<script setup>



const props = defineProps({
    items: {}
});
const { items } = props;

const val3 = inject();
const val4 = applyDirectives(()=>{
    if (items && items.length > 0) {
        return items;
    }
    return resolveList(val3.name);
});
</script>

<template>
  <nav class="breadcrumb" aria-label="面包屑导航">
    <template v-for="(item, index) in val4">
      <span v-if="index > 0" class="breadcrumb-sep">/</span>
      <router-link v-if="index &lt; val4.length - 1" :to="item.path" class="breadcrumb-link">
        <template v-slot:default>{{ item.title }}</template>
      </router-link>
      <span v-else class="breadcrumb-current">{{ item.title }}</span>
    </template>
  </nav>
</template>

<style scoped src="@/styles/pages/PageBreadcrumb.css"></style>
