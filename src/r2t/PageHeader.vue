import { withDirectives, inject, ref, useRouter, useUserStore } from "@/shared/runtime";
<script setup>





const props = defineProps({
    title: {},
    showBack: {
        type: Boolean,
        default: true
    },
    backTo: {}
});
const { backTo, showBack, title } = props;

const val3 = inject();
const useRouter1 = useRouter();
const useUserStore1 = useUserStore();
const refVal = ref(document.documentElement.classList.contains("dark"));
const val4 = applyDirectives(()=>title || val3.meta?.title || "");
const list = [
    {
        path: "/",
        name: "home",
        label: "首页"
    },
    {
        path: "/ticket",
        name: "ticket",
        label: "活动抢票"
    },
    {
        path: "/ringtone",
        name: "ringtone",
        label: "宿舍铃声"
    },
    {
        path: "/community",
        name: "community",
        label: "评分社区"
    }
];
function zz0(name) {
    return val3.name === name;
}
function zz1() {
    if (backTo) {
        useRouter1.push(backTo);
    } else {
        useRouter1.back();
    }
}
function zz2() {
    refVal.value = !refVal.value;
    document.documentElement.classList.toggle("dark", refVal.value);
}
function zz3() {
    useUserStore1.openLoginModal();
}
function zz4() {
    useRouter1.push("/profile");
}
</script>

<template>
  <header class="page-header">
    <div class="header-container mobile-header">
      <button v-if="showBack" class="back-btn" @click="zz1">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <polyline points="15 18 9 12 15 6" />
        </svg>
      </button>
      <div v-else class="header-spacer" />
      <h1 class="header-title mobile-title">{{ val4 }}</h1>
      <div class="header-spacer">
        <slot name="mobile-right" />
      </div>
    </div>
    <div class="header-container desktop-header">
      <div class="header-center">
        <router-link to="/" class="brand-link">
          <template v-slot:default>
            <h1 class="header-title">厦门一中学生社区</h1>
          </template>
        </router-link>
      </div>
      <nav class="nav-links">
        <router-link v-for="item in list" :key="item.name" :to="item.path" class="nav-link" :class="{ active: zz0(item.name) }">
          <template v-slot:default>{{ item.label }}</template>
        </router-link>
      </nav>
      <div class="header-right">
        <button class="theme-toggle-btn" @click="zz2" title="切换主题">
          <svg v-if="refVal" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="5" data-v-8ea97a97></circle><line x1="12" y1="1" x2="12" y2="3" data-v-8ea97a97></line><line x1="12" y1="21" x2="12" y2="23" data-v-8ea97a97></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64" data-v-8ea97a97></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78" data-v-8ea97a97></line><line x1="1" y1="12" x2="3" y2="12" data-v-8ea97a97></line><line x1="21" y1="12" x2="23" y2="12" data-v-8ea97a97></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36" data-v-8ea97a97></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22" data-v-8ea97a97></line></svg>
          <svg v-else viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
          </svg>
        </button>
        <button v-if="useUserStore1.isLoggedIn" class="user-name-btn" @click="zz4">{{ useUserStore1.user?.nickname || useUserStore1.user?.username }}</button>
        <button v-else class="login-btn" @click="zz3"> 登录 </button>
        <slot name="desktop-right" />
      </div>
    </div>
  </header>
</template>

<style scoped src="@/styles/pages/PageHeader.css"></style>
