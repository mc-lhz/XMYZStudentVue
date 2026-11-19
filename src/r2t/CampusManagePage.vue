import { withDirectives, http, nextTick, onMounted, ref, useRouter, useToast, useUserStore } from "@/shared/runtime";
<script setup>
import { PageBreadcrumb } from "@/components/PageBreadcrumb.vue";
import { PageFooter } from "@/components/PageFooter.vue";
import { PageHeader } from "@/components/PageHeader.vue";









function zz0(val) {
    return http.get("/admin/users/search/by-campus-name", {
        params: {
            name: val
        }
    });
}
function zz1(val) {
    return http.get("/admin/users/search/by-campus-account", {
        params: {
            campusAccount: val
        }
    });
}
function zz2(val) {
    return http.get("/admin/users/search/by-user", {
        params: val
    });
}
const useRouter1 = useRouter();
const useUserStore1 = useUserStore();
const useToast1 = useToast();
const refVal = ref("campus-name");
const refVal2 = ref("");
const refVal3 = ref("");
const refVal4 = ref("");
const refVal5 = ref("");
const refVal6 = ref("right");
const refVal7 = ref(false);
const refVal8 = ref([]);
const refVal9 = ref(false);
const refVal10 = ref(false);
const refVal11 = ref(false);
const refVal12 = ref(null);
const list = [
    {
        value: "campus-name",
        label: "校园网姓名",
        placeholder: "输入校园网真实姓名..."
    },
    {
        value: "campus-account",
        label: "校园网账号",
        placeholder: "输入校园网账号..."
    },
    {
        value: "user-info",
        label: "用户信息",
        placeholder: ""
    }
];
const val2 = applyDirectives(()=>list.findIndex((val1)=>val1.value === refVal.value));
function zz3() {
    return list.find((val1)=>val1.value === refVal.value)?.placeholder || "";
}
function zz4(val1) {
    const val3 = list.findIndex((val5)=>val5.value === val1);
    const val2_value = val2.value;
    refVal6.value = val3 > val2_value ? "right" : "left";
    refVal7.value = true;
    refVal.value = val1;
    refVal2.value = "";
    refVal3.value = "";
    refVal4.value = "";
    refVal5.value = "";
    refVal8.value = [];
    refVal10.value = false;
    nextTick(()=>{
        setTimeout(()=>{
            refVal7.value = false;
        }, 250);
    });
}
async function onClick_1() {
    if (refVal.value === "campus-name" || refVal.value === "campus-account") {
        if (!refVal2.value.trim()) {
            useToast1.warning("请输入搜索关键词");
            return;
        }
    } else if (refVal.value === "user-info" && !refVal3.value.trim() && !refVal4.value.trim() && !refVal5.value.trim()) {
        useToast1.warning("请至少输入一个搜索条件");
        return;
    }
    refVal9.value = true;
    refVal10.value = true;
    try {
        let val1;
        if (refVal.value === "campus-name") {
            val1 = await zz0(refVal2.value.trim());
        } else if (refVal.value === "campus-account") {
            val1 = await zz1(refVal2.value.trim());
        } else {
            const obj = {};
            if (refVal3.value.trim()) {
                const int = parseInt(refVal3.value.trim());
                if (!isNaN(int)) {
                    obj.userId = int;
                }
            }
            if (refVal4.value.trim()) {
                obj.username = refVal4.value.trim();
            }
            if (refVal5.value.trim()) {
                obj.nickname = refVal5.value.trim();
            }
            val1 = await zz2(obj);
        }
        if (val1.data.code === 200) {
            refVal8.value = val1.data.data;
            if (refVal8.value.length === 0) {
                useToast1.info("未找到匹配的用户");
            }
        } else {
            useToast1.error(val1.data.message || "搜索失败");
            refVal8.value = [];
        }
    } catch  {
        useToast1.error("搜索失败");
        refVal8.value = [];
    } finally{
        refVal9.value = false;
    }
}
function zz6(val1) {
    refVal12.value = val1;
    refVal11.value = true;
}
function onClick() {
    refVal11.value = false;
    refVal12.value = null;
}
function zz8(val1) {
    if (val1) {
        return new Date(val1).toLocaleString("zh-CN");
    }
    return "-";
}
function zz9(gender) {
    switch(gender){
        case 1:
            return "男";
        case 2:
            return "女";
        default:
            return "未设置";
    }
}
function zz10(status) {
    if (status === 1) {
        return "正常";
    }
    return "禁用";
}
onMounted(()=>{
    if (!useUserStore1.isLoggedIn || !useUserStore1.canManageUsers) {
        useToast1.error("无权访问此页面");
        useRouter1.push("/");
        return;
    }
});
</script>

<template>
  <div class="campus-manage-page">
    <PageHeader back-to="/" />
    <main class="page-content">
      <div class="content-container">
        <div class="breadcrumb-wrapper">
          <PageBreadcrumb />
        </div>
        <div class="search-section">
          <div class="search-card">
            <div class="search-type-tabs">
              <div class="tabs-indicator" :style="{ transform: `translateX(${val2 * 100}%)` }" />
              <button v-for="item in list" :key="item.value" class="search-type-tab" :class="{ active: refVal === item.value }" @click="zz4(item.value)">{{ item.label }}</button>
            </div>
            <div class="search-inputs-wrapper">
              <Transition :name='refVal6 === "right" ? "slide-right" : "slide-left"' mode="out-in">
                <template v-slot:default>
                  <div class="search-inputs" :key="refVal">
                    <div v-if='refVal === "campus-name" || refVal === "campus-account"' class="search-input-row">
                      <input type="text" class="search-input" :placeholder="zz3()" @keyup.enter="onClick_1" v-model="refVal2" />
                      <button class="search-btn" :disabled="refVal9" @click="onClick_1">
                        <span v-if="refVal9" class="btn-spinner" />
                        <svg v-else viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                          <circle cx="11" cy="11" r="8" />
                          <line x1="21" y1="21" x2="16.65" y2="16.65" />
                        </svg>
                      </button>
                    </div>
                    <template v-else>
                      <div class="search-fields">
                        <div class="search-field">
                          <label class="field-label">用户ID</label>
                          <input type="text" class="field-input" placeholder="精确匹配" @keyup.enter="onClick_1" v-model="refVal3" />
                        </div>
                        <div class="search-field">
                          <label class="field-label">用户名</label>
                          <input type="text" class="field-input" placeholder="模糊搜索" @keyup.enter="onClick_1" v-model="refVal4" />
                        </div>
                        <div class="search-field">
                          <label class="field-label">昵称</label>
                          <input type="text" class="field-input" placeholder="模糊搜索" @keyup.enter="onClick_1" v-model="refVal5" />
                        </div>
                      </div>
                      <button class="search-btn-full" :disabled="refVal9" @click="onClick_1">{{ refVal9 ? "搜索中..." : "搜索" }}</button>
                    </template>
                  </div>
                </template>
              </Transition>
            </div>
          </div>
        </div>
        <div class="results-section">
          <div v-if="refVal9" class="loading-container">
            <div class="loading-spinner" />
            <p>搜索中...</p>
          </div>
          <div v-else-if="refVal10 &amp;&amp; refVal8.length === 0" class="empty-container">
            <svg class="empty-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
            <p>未找到匹配的用户</p>
          </div>
          <div v-else-if="refVal10" class="results-list">
            <div class="results-header">
              <span class="results-count">找到 {{ refVal8.length }} 个用户</span>
            </div>
            <div v-for="item in refVal8" :key="item.userId" class="user-card" @click="zz6(item)">
              <div class="user-avatar">{{ item.hasCampusBinding ? item.name?.charAt(0) : item.nickname?.charAt(0) || item.username?.charAt(0) || "?" }}</div>
              <div class="user-content">
                <template v-if="item.hasCampusBinding">
                  <div class="user-primary">
                    <span class="campus-name">{{ item.name }}</span>
                    <span class="campus-badge bound">已绑定</span>
                  </div>
                  <div class="campus-class">{{ item.classAlias }}</div>
                  <div class="user-secondary">
                    <span class="user-nickname">{{ item.nickname }}</span>
                    <span class="user-divider">·</span>
                    <span class="user-id">ID: {{ item.userId }}</span>
                  </div>
                </template>
                <template v-else>
                  <div class="user-primary">
                    <span class="user-nickname-main">{{ item.nickname || item.username }}</span>
                    <span class="campus-badge unbound">未绑定</span>
                  </div>
                  <div class="user-secondary">
                    <span class="user-id">ID: {{ item.userId }}</span>
                    <span class="user-divider">·</span>
                    <span class="user-status" :class="{ disabled: item.status !== 1 }">{{ zz10(item.status) }}</span>
                  </div>
                </template>
              </div>
              <svg class="user-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <polyline points="9 18 15 12 9 6" />
              </svg>
            </div>
          </div>
          <div v-else class="empty-container"><svg class="empty-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg><p>输入关键词搜索用户校园网绑定信息</p></div>
        </div>
      </div>
    </main>
    <PageFooter />
    <Transition name="drawer-fade">
      <template v-slot:default>
        <div v-if="refVal11" class="drawer-overlay" @click="onClick">
          <Transition name="drawer-slide">
            <template v-slot:default>
              <div v-if="refVal11 &amp;&amp; refVal12" class="drawer-content" @click.stop>
                <div class="drawer-header">
                  <h3 class="drawer-title">用户详情</h3>
                  <button class="drawer-close" @click="onClick">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <line x1="18" y1="6" x2="6" y2="18" />
                      <line x1="6" y1="6" x2="18" y2="18" />
                    </svg>
                  </button>
                </div>
                <div class="detail-section">
                  <h4 class="section-title">账号信息</h4>
                  <div class="detail-grid">
                    <div class="detail-item">
                      <span class="detail-label">用户ID</span>
                      <span class="detail-value">{{ refVal12.userId }}</span>
                    </div>
                    <div class="detail-item">
                      <span class="detail-label">用户名</span>
                      <span class="detail-value">{{ refVal12.username }}</span>
                    </div>
                    <div class="detail-item">
                      <span class="detail-label">昵称</span>
                      <span class="detail-value">{{ refVal12.nickname }}</span>
                    </div>
                    <div class="detail-item">
                      <span class="detail-label">性别</span>
                      <span class="detail-value">{{ zz9(refVal12.gender) }}</span>
                    </div>
                    <div class="detail-item">
                      <span class="detail-label">状态</span>
                      <span class="detail-value" :class='{ "status-disabled": refVal12.status !== 1 }'>{{ zz10(refVal12.status) }}</span>
                    </div>
                    <div class="detail-item">
                      <span class="detail-label">注册时间</span>
                      <span class="detail-value">{{ zz8(refVal12.userCreatedAt) }}</span>
                    </div>
                    <div v-if="refVal12.signature" class="detail-item full">
                      <span class="detail-label">个性签名</span>
                      <span class="detail-value">{{ refVal12.signature }}</span>
                    </div>
                  </div>
                </div>
                <div class="detail-section">
                  <h4 class="section-title">
                     校园网绑定 
                    <span class="binding-status" :class="{ bound: refVal12.hasCampusBinding }">{{ refVal12.hasCampusBinding ? "已绑定" : "未绑定" }}</span>
                  </h4>
                  <div v-if="refVal12.hasCampusBinding" class="detail-grid">
                    <div class="detail-item">
                      <span class="detail-label">绑定ID</span>
                      <span class="detail-value">{{ refVal12.campusBindingId }}</span>
                    </div>
                    <div class="detail-item">
                      <span class="detail-label">校园网账号</span>
                      <span class="detail-value">{{ refVal12.campusAccount }}</span>
                    </div>
                    <div class="detail-item">
                      <span class="detail-label">真实姓名</span>
                      <span class="detail-value highlight">{{ refVal12.name }}</span>
                    </div>
                    <div class="detail-item">
                      <span class="detail-label">学号</span>
                      <span class="detail-value">{{ refVal12.studentId || "-" }}</span>
                    </div>
                    <div class="detail-item full">
                      <span class="detail-label">班级</span>
                      <span class="detail-value">{{ refVal12.classAlias || "-" }}</span>
                    </div>
                    <div class="detail-item">
                      <span class="detail-label">手机号</span>
                      <span class="detail-value">{{ refVal12.mobilePhone || "-" }}</span>
                    </div>
                    <div class="detail-item">
                      <span class="detail-label">校区</span>
                      <span class="detail-value">{{ refVal12.address || "-" }}</span>
                    </div>
                    <div class="detail-item">
                      <span class="detail-label">绑定时间</span>
                      <span class="detail-value">{{ zz8(refVal12.campusBindingCreatedAt) }}</span>
                    </div>
                    <div class="detail-item">
                      <span class="detail-label">更新时间</span>
                      <span class="detail-value">{{ zz8(refVal12.campusBindingUpdatedAt) }}</span>
                    </div>
                  </div>
                  <div v-else class="unbound-notice">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <circle cx="12" cy="12" r="10" />
                      <line x1="12" y1="8" x2="12" y2="12" />
                      <line x1="12" y1="16" x2="12.01" y2="16" />
                    </svg>
                    <span>该用户尚未绑定校园网账号</span>
                  </div>
                </div>
              </div>
            </template>
          </Transition>
        </div>
      </template>
    </Transition>
  </div>
</template>

<style scoped>
/*!
 * Smart-restored (UTF-8 decoded) CSS — annotated
 * Source : assets/CampusManagePage-BLlG6pte.css
 * Origin : https://xmyzstudent.com/
 * Date   : 2026-07-21
 * Note   : Beautified by esbuild; \uXXXX decoded to UTF-8; section comments added.
 */
.campus-manage-page {
  min-height: 100vh;
  min-height: 100dvh;
  background: var(--color-bg);
  color: var(--color-text);
  display: flex;
  flex-direction: column;
}
.page-content {
  flex: 1;
  padding: var(--spacing-sm);
}
.content-container {
  max-width: 800px;
  margin: 0 auto;
}
.breadcrumb-wrapper {
  display: none;
  margin-bottom: var(--spacing-lg);
}
.search-section {
  margin-bottom: var(--spacing-md);
}
.search-card {
  background: var(--color-card);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  overflow: hidden;
}
.search-type-tabs {
  display: flex;
  position: relative;
  border-bottom: 1px solid var(--color-border);
}
.tabs-indicator {
  position: absolute;
  bottom: 0;
  left: 0;
  width: calc(100% / 3);
  height: 2px;
  background: var(--color-primary);
  transition: transform var(--transition-normal);
}
.search-type-tab {
  flex: 1;
  padding: var(--spacing-sm);
  font-size: var(--text-xs);
  font-weight: var(--font-medium);
  color: var(--color-text-secondary);
  background: transparent;
  border: none;
  cursor: pointer;
  transition: color var(--transition-fast);
  position: relative;
  z-index: 1;
}
.search-type-tab:hover {
  color: var(--color-text);
}
.search-type-tab.active {
  color: var(--color-primary);
}
.search-inputs-wrapper {
  overflow: hidden;
}
.search-inputs {
  padding: var(--spacing-md);
}
.slide-right-enter-active,
.slide-right-leave-active,
.slide-left-enter-active,
.slide-left-leave-active {
  transition: all .25s ease;
}
.slide-right-enter-from {
  opacity: 0;
  transform: translate(20px);
}
.slide-right-leave-to,
.slide-left-enter-from {
  opacity: 0;
  transform: translate(-20px);
}
.slide-left-leave-to {
  opacity: 0;
  transform: translate(20px);
}
.search-input-row {
  display: flex;
  gap: var(--spacing-sm);
}
.search-input {
  flex: 1;
  padding: var(--spacing-sm) var(--spacing-md);
  font-size: var(--text-sm);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  background: var(--color-bg);
  color: var(--color-text);
  transition: border-color var(--transition-fast);
}
.search-input:focus {
  outline: none;
  border-color: var(--color-primary);
}
.search-btn {
  width: 44px;
  height: 44px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--color-primary);
  border: none;
  border-radius: var(--radius-md);
  color: #fff;
  cursor: pointer;
  transition: all var(--transition-fast);
  flex-shrink: 0;
}
.search-btn:hover:not(:disabled) {
  background: var(--color-primary-dark);
}
.search-btn:disabled {
  opacity: .6;
  cursor: not-allowed;
}
.search-btn svg {
  width: 20px;
  height: 20px;
}
.btn-spinner {
  width: 18px;
  height: 18px;
  border: 2px solid rgba(255, 255, 255, .3);
  border-top-color: #fff;
  border-radius: 50%;
  animation: spin-65760fb5 .8s linear infinite;
}
.search-fields {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-sm);
  margin-bottom: var(--spacing-md);
}
.search-field {
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: var(--spacing-sm);
}
.field-label {
  font-size: var(--text-xs);
  font-weight: var(--font-medium);
  color: var(--color-text-secondary);
  min-width: 48px;
  flex-shrink: 0;
}
.field-input {
  flex: 1;
  padding: var(--spacing-sm);
  font-size: var(--text-sm);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  background: var(--color-bg);
  color: var(--color-text);
  transition: border-color var(--transition-fast);
  min-width: 0;
}
.field-input:focus {
  outline: none;
  border-color: var(--color-primary);
}
.search-btn-full {
  width: 100%;
  padding: var(--spacing-sm) var(--spacing-md);
  font-size: var(--text-sm);
  font-weight: var(--font-medium);
  background: var(--color-primary);
  border: none;
  border-radius: var(--radius-md);
  color: #fff;
  cursor: pointer;
  transition: all var(--transition-fast);
}
.search-btn-full:hover:not(:disabled) {
  background: var(--color-primary-dark);
}
.search-btn-full:disabled {
  opacity: .6;
  cursor: not-allowed;
}
.results-section {
  min-height: 200px;
}
.loading-container,
.empty-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: var(--spacing-2xl);
  color: var(--color-text-secondary);
}
.loading-spinner {
  width: 32px;
  height: 32px;
  border: 3px solid var(--color-border);
  border-top-color: var(--color-primary);
  border-radius: 50%;
  animation: spin-65760fb5 .8s linear infinite;
  margin-bottom: var(--spacing-md);
}
/* ── 动画关键帧 @keyframes ── */
@keyframes spin-65760fb5 {
  to {
    transform: rotate(360deg);
  }
}
.empty-icon {
  width: 48px;
  height: 48px;
  color: var(--color-text-placeholder);
  margin-bottom: var(--spacing-md);
}
.results-list {
  background: var(--color-card);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  overflow: hidden;
}
.results-header {
  padding: var(--spacing-sm) var(--spacing-md);
  border-bottom: 1px solid var(--color-border);
  background: var(--color-bg);
}
.results-count {
  font-size: var(--text-xs);
  font-weight: var(--font-medium);
  color: var(--color-text-secondary);
}
.user-card {
  display: flex;
  align-items: center;
  gap: var(--spacing-sm);
  padding: var(--spacing-md);
  border-bottom: 1px solid var(--color-border);
  cursor: pointer;
  transition: background var(--transition-fast);
}
.user-card:last-child {
  border-bottom: none;
}
.user-card:hover {
  background: var(--color-bg);
}
.user-avatar {
  width: 44px;
  height: 44px;
  background:
    linear-gradient(
      135deg,
      var(--color-primary) 0%,
      var(--color-primary-dark) 100%);
  color: #fff;
  border-radius: var(--radius-full);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: var(--text-base);
  font-weight: var(--font-bold);
  flex-shrink: 0;
}
.user-content {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 2px;
}
.user-primary {
  display: flex;
  align-items: center;
  gap: var(--spacing-xs);
}
.campus-name {
  font-size: var(--text-sm);
  font-weight: var(--font-bold);
  color: var(--color-text);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.user-nickname-main {
  font-size: var(--text-sm);
  font-weight: var(--font-semibold);
  color: var(--color-text);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.campus-badge {
  font-size: 10px;
  padding: 2px 6px;
  border-radius: var(--radius-full);
  font-weight: var(--font-medium);
  flex-shrink: 0;
}
.campus-badge.bound {
  background: var(--color-success-bg);
  color: var(--color-success);
}
.campus-badge.unbound {
  background: #6b728026;
  color: var(--color-text-placeholder);
}
.campus-class {
  font-size: var(--text-xs);
  color: var(--color-text-secondary);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.user-secondary {
  display: flex;
  align-items: center;
  gap: var(--spacing-xs);
  font-size: var(--text-xs);
  color: var(--color-text-placeholder);
}
.user-nickname {
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  max-width: 100px;
}
.user-divider,
.user-id {
  flex-shrink: 0;
}
.user-status {
  font-size: 10px;
  padding: 1px 6px;
  border-radius: var(--radius-sm);
  background: var(--color-success-bg);
  color: var(--color-success);
  flex-shrink: 0;
}
.user-status.disabled {
  background: var(--color-error-bg);
  color: var(--color-error);
}
.user-arrow {
  width: 16px;
  height: 16px;
  color: var(--color-text-placeholder);
  flex-shrink: 0;
}
.drawer-overlay {
  position: fixed;
  inset: 0;
  background: #00000080;
  -webkit-backdrop-filter: blur(4px);
  backdrop-filter: blur(4px);
  display: flex;
  align-items: flex-end;
  justify-content: center;
  z-index: 1000;
}
.drawer-content {
  background: var(--color-card);
  border-radius: var(--radius-xl) var(--radius-xl) 0 0;
  padding: var(--spacing-lg);
  padding-bottom: calc(var(--spacing-lg) + env(safe-area-inset-bottom, 0px));
  width: 100%;
  max-width: 500px;
  max-height: 85vh;
  overflow-y: auto;
  box-shadow: var(--shadow-xl);
}
.drawer-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: var(--spacing-lg);
}
.drawer-title {
  font-size: var(--text-lg);
  font-weight: var(--font-bold);
}
.drawer-close {
  width: 32px;
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: transparent;
  border: none;
  color: var(--color-text-secondary);
  cursor: pointer;
  border-radius: var(--radius-md);
  transition: all var(--transition-fast);
}
.drawer-close:hover {
  background: var(--color-bg);
  color: var(--color-text);
}
.drawer-close svg {
  width: 20px;
  height: 20px;
}
.detail-section {
  margin-bottom: var(--spacing-lg);
}
.detail-section:last-child {
  margin-bottom: 0;
}
.section-title {
  display: flex;
  align-items: center;
  gap: var(--spacing-sm);
  font-size: var(--text-sm);
  font-weight: var(--font-semibold);
  color: var(--color-text);
  margin-bottom: var(--spacing-md);
  padding-bottom: var(--spacing-sm);
  border-bottom: 1px solid var(--color-border);
}
.binding-status {
  font-size: var(--text-xs);
  font-weight: var(--font-medium);
  padding: 2px 8px;
  border-radius: var(--radius-full);
  background: var(--color-text-placeholder);
  color: #fff;
}
.binding-status.bound {
  background: var(--color-success);
}
.detail-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: var(--spacing-sm);
}
.detail-item {
  display: flex;
  flex-direction: column;
  gap: 2px;
  padding: var(--spacing-sm);
  background: var(--color-bg);
  border-radius: var(--radius-md);
}
.detail-item.full {
  grid-column: span 2;
}
.detail-label {
  font-size: var(--text-xs);
  color: var(--color-text-secondary);
}
.detail-value {
  font-size: var(--text-sm);
  font-weight: var(--font-medium);
  word-break: break-all;
}
.detail-value.highlight {
  color: var(--color-primary);
}
.detail-value.status-disabled {
  color: var(--color-error);
}
.unbound-notice {
  display: flex;
  align-items: center;
  gap: var(--spacing-sm);
  padding: var(--spacing-md);
  background: var(--color-bg);
  border-radius: var(--radius-md);
  color: var(--color-text-secondary);
  font-size: var(--text-sm);
}
.unbound-notice svg {
  width: 20px;
  height: 20px;
  flex-shrink: 0;
  color: var(--color-warning);
}
.drawer-fade-enter-active,
.drawer-fade-leave-active {
  transition: opacity var(--transition-normal);
}
.drawer-fade-enter-from,
.drawer-fade-leave-to {
  opacity: 0;
}
.drawer-slide-enter-active,
.drawer-slide-leave-active {
  transition: all var(--transition-normal);
}
.drawer-slide-enter-from,
.drawer-slide-leave-to {
  opacity: 0;
  transform: translateY(100%);
}
/* ── 媒体查询 @media ── */
@media (min-width: 640px) {
  .search-type-tab {
    font-size: var(--text-sm);
    padding: var(--spacing-sm) var(--spacing-md);
  }
  .search-fields {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: var(--spacing-sm);
  }
  .search-field {
    flex-direction: column;
    align-items: stretch;
  }
  .field-label {
    min-width: unset;
  }
  .user-nickname {
    max-width: 150px;
  }
}
/* ── 媒体查询 @media ── */
@media (min-width: 1024px) {
  .page-content {
    padding: var(--spacing-xl);
  }
  .breadcrumb-wrapper {
    display: block;
  }
  .drawer-overlay {
    align-items: center;
  }
  .drawer-content {
    border-radius: var(--radius-xl);
  }
}
</style>
