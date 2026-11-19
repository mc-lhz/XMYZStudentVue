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

<style scoped>
/*!
 * Smart-restored (UTF-8 decoded) CSS — annotated
 * Source : assets/PageBreadcrumb-BZ4ELK69.css
 * Origin : https://xmyzstudent.com/
 * Date   : 2026-07-21
 * Note   : Beautified by esbuild; \uXXXX decoded to UTF-8; section comments added.
 */
.breadcrumb {
  display: flex;
  align-items: center;
  gap: var(--spacing-sm);
  font-size: var(--text-sm);
  flex-wrap: wrap;
}
.breadcrumb-link {
  color: var(--color-text-secondary);
  text-decoration: none;
  transition: color var(--transition-fast);
}
.breadcrumb-link:hover {
  color: var(--color-primary);
}
.breadcrumb-sep {
  color: var(--color-text-placeholder);
  -webkit-user-select: none;
  user-select: none;
}
.breadcrumb-current {
  color: var(--color-text);
  font-weight: var(--font-medium);
}
</style>
