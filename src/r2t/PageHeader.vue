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
          <svg v-if="refVal" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line></svg>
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

<style scoped>
/*!
 * Smart-restored (UTF-8 decoded) CSS — annotated
 * Source : assets/PageHeader-B_6p6X3N.css
 * Origin : https://xmyzstudent.com/
 * Date   : 2026-07-21
 * Note   : Beautified by esbuild; \uXXXX decoded to UTF-8; section comments added.
 */
.page-header {
  background: var(--color-card);
  border-bottom: 1px solid var(--color-border);
  position: sticky;
  top: 0;
  z-index: 100;
}
.header-container {
  max-width: 1400px;
  margin: 0 auto;
  padding: var(--spacing-xs) 10px;
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.mobile-header {
  display: flex;
}
.desktop-header {
  display: none;
}
.back-btn {
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: transparent;
  border: none;
  border-radius: var(--radius-md);
  color: var(--color-text);
  cursor: pointer;
  transition: all var(--transition-fast);
}
.back-btn:hover {
  background: var(--color-border);
}
.back-btn svg {
  width: 24px;
  height: 24px;
}
.header-title {
  font-size: var(--text-sm);
  font-weight: var(--font-bold);
  color: var(--color-text);
  white-space: nowrap;
}
.mobile-title {
  position: absolute;
  left: 50%;
  transform: translate(-50%);
}
.header-spacer {
  width: 40px;
  display: flex;
  align-items: center;
  justify-content: flex-end;
}
.header-center {
  display: flex;
  align-items: center;
  gap: var(--spacing-sm);
}
.brand-link {
  text-decoration: none;
}
.nav-links {
  display: none;
  align-items: center;
  gap: var(--spacing-xs);
  flex: 1;
}
.nav-link {
  padding: var(--spacing-xs) var(--spacing-md);
  font-size: var(--text-sm);
  color: var(--color-text-secondary);
  text-decoration: none;
  border-radius: var(--radius-md);
  transition: all var(--transition-fast);
}
.nav-link:hover {
  color: var(--color-text);
  background: var(--color-border);
}
.nav-link.active {
  color: var(--color-primary);
  font-weight: var(--font-medium);
}
.header-right {
  display: flex;
  align-items: center;
  gap: var(--spacing-sm);
}
.theme-toggle-btn {
  display: none;
  width: 36px;
  height: 36px;
  align-items: center;
  justify-content: center;
  background: transparent;
  border: none;
  border-radius: var(--radius-md);
  color: var(--color-text-secondary);
  cursor: pointer;
  transition: all var(--transition-fast);
}
.theme-toggle-btn:hover {
  background: var(--color-border);
  color: var(--color-text);
}
.theme-toggle-btn svg {
  width: 20px;
  height: 20px;
}
.login-btn {
  display: none;
  padding: var(--spacing-xs) var(--spacing-md);
  font-size: var(--text-sm);
  font-weight: var(--font-medium);
  color: #fff;
  background: var(--color-primary);
  border: none;
  border-radius: var(--radius-md);
  cursor: pointer;
  transition: all var(--transition-fast);
}
.login-btn:hover {
  background: var(--color-primary-dark);
}
.user-name-btn {
  display: none;
  padding: var(--spacing-xs) var(--spacing-md);
  font-size: var(--text-sm);
  font-weight: var(--font-medium);
  color: var(--color-text);
  background: transparent;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  cursor: pointer;
  transition: all var(--transition-fast);
}
.user-name-btn:hover {
  border-color: var(--color-primary);
  color: var(--color-primary);
}
/* ── 媒体查询 @media ── */
@media (min-width: 1024px) {
  .mobile-header {
    display: none;
  }
  .desktop-header {
    display: flex;
  }
  .header-container {
    padding: var(--spacing-sm) var(--spacing-xl);
    gap: var(--spacing-lg);
  }
  .nav-links {
    display: flex;
    flex: 1;
  }
  .theme-toggle-btn,
  .login-btn,
  .user-name-btn {
    display: inline-flex;
  }
}
</style>
