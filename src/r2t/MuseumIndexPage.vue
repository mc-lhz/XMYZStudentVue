import { onMounted, useRouter, useToast, useUserStore } from "@/shared/runtime";
<script setup>
import { PageBreadcrumb } from "@/components/PageBreadcrumb.vue";
import { PageFooter } from "@/components/PageFooter.vue";
import { PageHeader } from "@/components/PageHeader.vue";




const useRouter1 = useRouter();
const useUserStore1 = useUserStore();
const useToast1 = useToast();
const list = [
    {
        title: "瞬间管理",
        description: "审核和管理用户投稿的瞬间",
        icon: "moment",
        path: "/admin/museum/moments"
    },
    {
        title: "活动管理",
        description: "创建和管理时间线活动",
        icon: "event",
        path: "/admin/museum/events"
    },
    {
        title: "标签管理",
        description: "管理活动分类标签",
        icon: "tag",
        path: "/admin/museum/tags"
    }
];
function zz0(path) {
    useRouter1.push(path);
}
onMounted(()=>{
    if (!useUserStore1.isLoggedIn || !useUserStore1.canManageMuseum) {
        useToast1.error("无权访问此页面");
        useRouter1.push("/");
        return;
    }
});
</script>

<template>
  <div class="page-container">
    <PageHeader back-to="/" />
    <main class="page-content">
      <div class="content-container">
        <div class="breadcrumb-wrapper">
          <PageBreadcrumb />
        </div>
        <div class="page-header-section" data-v-4c79e075><div class="header-main" data-v-4c79e075><div class="header-text" data-v-4c79e075><h1 class="page-title" data-v-4c79e075>时间线管理</h1><p class="page-subtitle" data-v-4c79e075>管理瞬间、活动和标签</p></div></div></div>
        <div class="menu-list">
          <div v-for="item in list" :key="item.path" class="menu-card" @click="zz0(item.path)">
            <div class="menu-icon" :class="item.icon">
              <svg v-if="item.icon === 'moment'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <circle cx="12" cy="12" r="10" />
                <polyline points="12 6 12 12 16 14" />
              </svg>
              <svg v-if="item.icon === 'event'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                <line x1="16" y1="2" x2="16" y2="6" />
                <line x1="8" y1="2" x2="8" y2="6" />
                <line x1="3" y1="10" x2="21" y2="10" />
              </svg>
              <svg v-if="item.icon === 'tag'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z" />
                <line x1="7" y1="7" x2="7.01" y2="7" />
              </svg>
            </div>
            <div class="menu-info">
              <h3 class="menu-title">{{ item.title }}</h3>
              <p class="menu-desc">{{ item.description }}</p>
            </div>
            <div class="menu-arrow">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <polyline points="9 18 15 12 9 6" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </main>
    <PageFooter />
  </div>
</template>

<style scoped src="@/styles/pages/MuseumIndexPage.css"></style>
