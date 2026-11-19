import { withDirectives, nextTick, onMounted, ref, useRouter, useToast, useUserStore, watch } from "@/shared/runtime";
<script setup>
import { PageBreadcrumb } from "@/components/PageBreadcrumb.vue";
import { PageFooter } from "@/components/PageFooter.vue";
import { PageHeader } from "@/components/PageHeader.vue";

import { createAdminMuseumTags } from "@/api/museum";
import { deleteAdminMuseumTags } from "@/api/museum";
import { getAdminMuseumTags } from "@/api/museum";



import { toggleStatusAdminMuseumTags } from "@/api/museum";
import { updateAdminMuseumTags } from "@/api/museum";




const useRouter1 = useRouter();
const useUserStore1 = useUserStore();
const useToast1 = useToast();
const refVal = ref(true);
const refVal2 = ref([]);
const refVal3 = ref("all");
const list = [
    "all",
    "enabled",
    "disabled"
];
const refVal4 = ref("");
const refVal5 = ref(false);
watch(refVal3, (val1, val3)=>{
    if (!val3) {
        return;
    }
    const val4 = list.indexOf(val3);
    const val5 = list.indexOf(val1);
    refVal4.value = val5 > val4 ? "left" : "right";
    refVal5.value = true;
    nextTick(()=>{
        setTimeout(()=>{
            refVal5.value = false;
            refVal4.value = "";
        }, 300);
    });
});
const refVal6 = ref(false);
const refVal7 = ref(null);
const refVal8 = ref(false);
const refVal9 = ref(false);
const refVal10 = ref(false);
const refVal11 = ref(false);
const refVal12 = ref(null);
const refVal13 = ref({
    name: "",
    color: "#6366f1",
    icon: "",
    sortOrder: 0
});
const list2 = [
    "#ef4444",
    "#f97316",
    "#f59e0b",
    "#eab308",
    "#84cc16",
    "#22c55e",
    "#10b981",
    "#14b8a6",
    "#06b6d4",
    "#0ea5e9",
    "#3b82f6",
    "#6366f1",
    "#8b5cf6",
    "#a855f7",
    "#d946ef",
    "#ec4899"
];
const val2 = applyDirectives(()=>{
    if (refVal3.value === "all") {
        return refVal2.value;
    }
    const val1 = refVal3.value === "enabled" ? 1 : 0;
    return refVal2.value.filter((val3)=>val3.status === val1);
});
async function zz0() {
    try {
        const val1 = await getAdminMuseumTags();
        refVal2.value = val1;
    } catch  {
        useToast1.error("获取标签列表失败");
    } finally{
        refVal.value = false;
    }
}
function zz1(status) {
    if (status === 1) {
        return {
            label: "启用",
            class: "status-enabled"
        };
    }
    return {
        label: "禁用",
        class: "status-disabled"
    };
}
async function zz2(val1, val3) {
    val3.stopPropagation();
    try {
        const val4 = await toggleStatusAdminMuseumTags(val1.id);
        const val5 = refVal2.value.findIndex((val6)=>val6.id === val1.id);
        if (val5 !== -1) {
            refVal2.value[val5] = val4;
        }
        useToast1.success(val4.status === 1 ? "已启用" : "已禁用");
    } catch  {
        useToast1.error("操作失败");
    }
}
function zz3() {
    refVal10.value = false;
    refVal12.value = null;
    refVal13.value = {
        name: "",
        color: "#6366f1",
        icon: "",
        sortOrder: refVal2.value.length
    };
    refVal9.value = true;
}
function zz4(val1, val3) {
    refVal10.value = true;
    refVal12.value = val1;
    refVal13.value = {
        name: val1.name,
        color: val1.color,
        icon: val1.icon || "",
        sortOrder: val1.sortOrder
    };
    refVal9.value = true;
}
function zz5() {
    refVal9.value = false;
    refVal12.value = null;
}
async function zz6() {
    if (!refVal13.value.name.trim()) {
        useToast1.error("请输入标签名称");
        return;
    }
    refVal11.value = true;
    try {
        if (refVal10.value && refVal12.value) {
            const val1 = await updateAdminMuseumTags(refVal12.value.id, refVal13.value);
            const val3 = refVal2.value.findIndex((val4)=>val4.id === refVal12.value.id);
            if (val3 !== -1) {
                refVal2.value[val3] = val1;
            }
            useToast1.success("更新成功");
        } else {
            const val1 = await createAdminMuseumTags(refVal13.value);
            refVal2.value.push(val1);
            useToast1.success("创建成功");
        }
        zz5();
    } catch  {
        useToast1.error(refVal10.value ? "更新失败" : "创建失败");
    } finally{
        refVal11.value = false;
    }
}
function zz7(val1, val3) {
    val3.stopPropagation();
    refVal7.value = val1;
    refVal6.value = true;
}
async function zz8() {
    if (refVal7.value) {
        refVal8.value = true;
        try {
            await deleteAdminMuseumTags(refVal7.value.id);
            refVal2.value = refVal2.value.filter((val1)=>val1.id !== refVal7.value.id);
            useToast1.success("删除成功");
            refVal6.value = false;
            refVal7.value = null;
        } catch  {
            useToast1.error("删除失败");
        } finally{
            refVal8.value = false;
        }
    }
}
function zz9() {
    refVal6.value = false;
    refVal7.value = null;
}
onMounted(()=>{
    if (!useUserStore1.isLoggedIn || !useUserStore1.canManageMuseum) {
        useToast1.error("无权访问此页面");
        useRouter1.push("/");
        return;
    }
    zz0();
});
</script>

<template>
  <div class="page-container">
    <PageHeader back-to="/admin/museum" />
    <main class="page-content">
      <div class="content-container">
        <div class="breadcrumb-wrapper">
          <PageBreadcrumb />
        </div>
        <div class="page-header-section">
          <div class="header-main">
            <div class="header-text">
              <h1 class="page-title">标签管理</h1>
              <p class="page-subtitle">管理活动分类标签</p>
            </div>
            <div class="header-actions">
              <button class="action-button primary" @click="zz3">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <line x1="12" y1="5" x2="12" y2="19" />
                  <line x1="5" y1="12" x2="19" y2="12" />
                </svg>
                 添加标签 
              </button>
            </div>
          </div>
        </div>
        <div v-if="refVal" class="loading-container">
          <div class="loading-spinner" />
          <p>加载中...</p>
        </div>
        <template v-else>
          <div class="status-tabs">
            <button class="status-tab" :class='{ active: refVal3 === "all" }' @click='refVal3 = "all"'> 全部 </button>
            <button class="status-tab" :class='{ active: refVal3 === "enabled" }' @click='refVal3 = "enabled"'> 已启用 </button>
            <button class="status-tab" :class='{ active: refVal3 === "disabled" }' @click='refVal3 = "disabled"'> 已禁用 </button>
          </div>
          <div class="content-slide-wrapper" :class='{ "slide-left": refVal5 &amp;&amp; refVal4 === "left", "slide-right": refVal5 &amp;&amp; refVal4 === "right" }'>
            <div v-if="val2.length === 0" class="empty-container">
              <div class="empty-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                  <path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z" />
                  <line x1="7" y1="7" x2="7.01" y2="7" />
                </svg>
              </div>
              <h2>{{ refVal3 === "all" ? "暂无标签" : "暂无相关标签" }}</h2>
              <p>{{ refVal3 === "all" ? "还没有添加任何标签" : "没有找到该状态的标签" }}</p>
              <button v-if="refVal3 === 'all'" class="empty-action-btn" @click="zz3"> 添加第一个标签 </button>
            </div>
            <div v-else class="tags-list">
              <div v-for="item in val2" :key="item.id" class="tag-card" @click="zz4(item)">
                <div class="tag-color" :style="{ backgroundColor: item.color }" />
                <div class="tag-info">
                  <div class="tag-header">
                    <h3 class="tag-name">{{ item.name }}</h3>
                    <span class="status-badge" :class="zz1(item.status).class">{{ zz1(item.status).label }}</span>
                  </div>
                  <div class="tag-meta">
                    <span v-if="item.icon" class="meta-item">图标: {{ item.icon }}</span>
                    <span class="meta-item">排序: {{ item.sortOrder }}</span>
                    <span class="meta-item">活动数: {{ item.eventCount }}</span>
                  </div>
                </div>
                <div class="tag-actions">
                  <button class="action-btn" :class='item.status === 1 ? "disable" : "enable"' @click="zz2(item, $event)">{{ item.status === 1 ? "禁用" : "启用" }}</button>
                  <button class="action-btn delete" @click="zz7(item, $event)"> 删除 </button>
                  <div class="arrow-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <polyline points="9 18 15 12 9 6" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </template>
      </div>
    </main>
    <PageFooter />
    <div v-if="refVal9" class="modal-overlay" @click.self="zz5">
      <div class="modal-content">
        <h3 class="modal-title">{{ refVal10 ? "编辑标签" : "添加标签" }}</h3>
        <div class="form-group">
          <label class="form-label">
             标签名称 
            <span class="required">*</span>
          </label>
          <input type="text" class="form-input" placeholder="请输入标签名称" maxlength="20" v-model="refVal13.name" />
        </div>
        <div class="form-group">
          <label class="form-label">标签颜色</label>
          <div class="color-picker">
            <div class="color-preview" :style="{ backgroundColor: refVal13.color }" />
            <input type="text" class="form-input color-input" placeholder="#6366f1" v-model="refVal13.color" />
          </div>
          <div class="preset-colors">
            <button v-for="item in list2" :key="item" class="preset-color" :class="{ active: refVal13.color === item }" :style="{ backgroundColor: item }" @click="refVal13.color = item" />
          </div>
        </div>
        <div class="form-group">
          <label class="form-label">图标名称</label>
          <input type="text" class="form-input" placeholder="如: music, trophy, star" v-model="refVal13.icon" />
        </div>
        <div class="form-group">
          <label class="form-label">排序</label>
          <input type="number" class="form-input" placeholder="0" min="0" v-model.number="refVal13.sortOrder" />
        </div>
        <div class="modal-actions">
          <button class="modal-btn cancel" @click="zz5" :disabled="refVal11"> 取消 </button>
          <button class="modal-btn confirm" @click="zz6" :disabled="refVal11">{{ refVal11 ? "保存中..." : "保存" }}</button>
        </div>
      </div>
    </div>
    <div v-if="refVal6" class="modal-overlay" @click.self="zz9">
      <div class="modal-content">
        <h3 class="modal-title">确认删除</h3>
        <p class="modal-desc"> 确定要删除标签"{{ refVal7?.name }}"吗？此操作不可撤销。 </p>
        <div class="modal-actions">
          <button class="modal-btn cancel" @click="zz9" :disabled="refVal8"> 取消 </button>
          <button class="modal-btn confirm danger" @click="zz8" :disabled="refVal8">{{ refVal8 ? "删除中..." : "确认删除" }}</button>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
/*!
 * Smart-restored (UTF-8 decoded) CSS — annotated
 * Source : assets/MuseumTagsPage-CYAL8YVz.css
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
  padding: var(--spacing-sm);
}
.content-container {
  max-width: 900px;
  margin: 0 auto;
}
.breadcrumb-wrapper {
  display: none;
  margin-bottom: var(--spacing-lg);
}
.page-header-section {
  margin-bottom: var(--spacing-md);
}
.header-main {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-md);
}
.header-text {
  display: none;
}
.page-title {
  font-size: var(--text-xl);
  font-weight: var(--font-bold);
  margin-bottom: var(--spacing-xs);
}
.page-subtitle {
  font-size: var(--text-sm);
  color: var(--color-text-secondary);
}
.header-actions {
  display: flex;
  gap: var(--spacing-sm);
}
.action-button {
  display: flex;
  align-items: center;
  gap: var(--spacing-xs);
  padding: var(--spacing-sm) var(--spacing-md);
  font-size: var(--text-sm);
  font-weight: var(--font-medium);
  border: none;
  border-radius: var(--radius-md);
  cursor: pointer;
  transition: all var(--transition-fast);
}
.action-button svg {
  width: 16px;
  height: 16px;
}
.action-button.primary {
  background: var(--color-primary);
  color: #fff;
}
.action-button.primary:hover {
  background: var(--color-primary-dark);
}
.loading-container {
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
  animation: spin-b5f9ccb3 .8s linear infinite;
  margin-bottom: var(--spacing-md);
}
/* ── 动画关键帧 @keyframes ── */
@keyframes spin-b5f9ccb3 {
  to {
    transform: rotate(360deg);
  }
}
.status-tabs {
  position: relative;
  display: flex;
  gap: 2px;
  margin-bottom: var(--spacing-md);
  padding: 3px;
  background: var(--color-card);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  overflow-x: auto;
  -webkit-overflow-scrolling: touch;
  scrollbar-width: none;
}
.status-tabs::-webkit-scrollbar {
  display: none;
}
.status-tab {
  flex: 1;
  min-width: 60px;
  padding: var(--spacing-xs) var(--spacing-sm);
  font-size: var(--text-xs);
  font-weight: var(--font-medium);
  color: var(--color-text-secondary);
  background: transparent;
  border: none;
  border-radius: var(--radius-md);
  cursor: pointer;
  transition:
    color .2s ease,
    background-color .3s ease,
    transform .2s ease;
  text-align: center;
  white-space: nowrap;
}
.status-tab:hover {
  color: var(--color-text);
}
.status-tab:active {
  transform: scale(.95);
}
.status-tab.active {
  color: var(--color-primary);
  background: var(--color-primary-bg);
}
.content-slide-wrapper {
  animation-fill-mode: both;
}
.content-slide-wrapper.slide-left {
  animation: slideInFromRight-b5f9ccb3 .3s ease;
}
.content-slide-wrapper.slide-right {
  animation: slideInFromLeft-b5f9ccb3 .3s ease;
}
/* ── 动画关键帧 @keyframes ── */
@keyframes slideInFromRight-b5f9ccb3 {
  0% {
    opacity: 0;
    transform: translate(30px);
  }
  to {
    opacity: 1;
    transform: translate(0);
  }
}
/* ── 动画关键帧 @keyframes ── */
@keyframes slideInFromLeft-b5f9ccb3 {
  0% {
    opacity: 0;
    transform: translate(-30px);
  }
  to {
    opacity: 1;
    transform: translate(0);
  }
}
.empty-container {
  text-align: center;
  padding: var(--spacing-2xl) var(--spacing-md);
}
.empty-icon {
  width: 64px;
  height: 64px;
  margin: 0 auto var(--spacing-md);
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--color-border);
  color: var(--color-text-secondary);
  border-radius: var(--radius-lg);
}
.empty-icon svg {
  width: 32px;
  height: 32px;
}
.empty-container h2 {
  font-size: var(--text-base);
  font-weight: var(--font-semibold);
  margin-bottom: var(--spacing-xs);
}
.empty-container p {
  font-size: var(--text-sm);
  color: var(--color-text-secondary);
  margin-bottom: var(--spacing-md);
}
.empty-action-btn {
  padding: var(--spacing-sm) var(--spacing-lg);
  font-size: var(--text-sm);
  font-weight: var(--font-medium);
  color: #fff;
  background: var(--color-primary);
  border: none;
  border-radius: var(--radius-md);
  cursor: pointer;
  transition: all var(--transition-fast);
}
.empty-action-btn:hover {
  background: var(--color-primary-dark);
}
.tags-list {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-md);
}
.tag-card {
  display: flex;
  align-items: center;
  gap: var(--spacing-md);
  padding: var(--spacing-md);
  background: var(--color-card);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  cursor: pointer;
  transition: all var(--transition-fast);
}
.tag-card:hover {
  border-color: var(--color-primary);
  box-shadow: 0 2px 8px #0000000f;
}
.tag-color {
  width: 40px;
  height: 40px;
  border-radius: var(--radius-md);
  flex-shrink: 0;
}
.tag-info {
  flex: 1;
  min-width: 0;
}
.tag-header {
  display: flex;
  align-items: center;
  gap: var(--spacing-sm);
  margin-bottom: 4px;
  flex-wrap: wrap;
}
.tag-name {
  font-size: var(--text-sm);
  font-weight: var(--font-semibold);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.status-badge {
  font-size: 10px;
  font-weight: var(--font-semibold);
  padding: 2px 6px;
  border-radius: var(--radius-sm);
  flex-shrink: 0;
}
.status-badge.status-enabled {
  background: var(--color-success-bg);
  color: var(--color-success);
}
.status-badge.status-disabled {
  background: var(--color-border);
  color: var(--color-text-secondary);
}
.tag-meta {
  display: flex;
  align-items: center;
  gap: var(--spacing-sm);
  font-size: var(--text-xs);
  color: var(--color-text-placeholder);
}
.tag-actions {
  display: flex;
  align-items: center;
  gap: var(--spacing-sm);
  flex-shrink: 0;
}
.action-btn {
  padding: 4px 12px;
  font-size: var(--text-xs);
  font-weight: var(--font-medium);
  border: none;
  border-radius: var(--radius-md);
  cursor: pointer;
  transition: all var(--transition-fast);
}
.action-btn.enable {
  background: var(--color-success-bg);
  color: var(--color-success);
}
.action-btn.enable:hover {
  background: var(--color-success);
  color: #fff;
}
.action-btn.disable {
  background: var(--color-warning-bg);
  color: var(--color-warning);
}
.action-btn.disable:hover {
  background: var(--color-warning);
  color: #fff;
}
.action-btn.delete {
  background: var(--color-error-bg);
  color: var(--color-error);
}
.action-btn.delete:hover {
  background: var(--color-error);
  color: #fff;
}
.arrow-icon {
  color: var(--color-text-placeholder);
}
.arrow-icon svg {
  width: 16px;
  height: 16px;
}
.modal-overlay {
  position: fixed;
  inset: 0;
  background: #00000080;
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  padding: var(--spacing-md);
}
.modal-content {
  background: var(--color-card);
  border-radius: var(--radius-lg);
  padding: var(--spacing-lg);
  max-width: 400px;
  width: 100%;
  max-height: 85vh;
  overflow-y: auto;
}
.modal-title {
  font-size: var(--text-lg);
  font-weight: var(--font-semibold);
  margin-bottom: var(--spacing-md);
}
.modal-desc {
  font-size: var(--text-sm);
  color: var(--color-text-secondary);
  margin-bottom: var(--spacing-lg);
}
.form-group {
  margin-bottom: var(--spacing-md);
}
.form-label {
  display: block;
  font-size: var(--text-sm);
  font-weight: var(--font-medium);
  color: var(--color-text);
  margin-bottom: var(--spacing-xs);
}
.form-label .required {
  color: var(--color-error);
}
.form-input {
  width: 100%;
  padding: var(--spacing-sm);
  font-size: var(--text-sm);
  color: var(--color-text);
  background: var(--color-bg);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  transition: all var(--transition-fast);
}
.form-input:focus {
  outline: none;
  border-color: var(--color-primary);
  box-shadow: 0 0 0 2px var(--color-primary-bg);
}
.color-picker {
  display: flex;
  gap: var(--spacing-sm);
  margin-bottom: var(--spacing-sm);
}
.color-preview {
  width: 40px;
  height: 40px;
  border-radius: var(--radius-md);
  border: 1px solid var(--color-border);
  flex-shrink: 0;
}
.color-input {
  flex: 1;
}
.preset-colors {
  display: flex;
  flex-wrap: wrap;
  gap: var(--spacing-xs);
}
.preset-color {
  width: 24px;
  height: 24px;
  border-radius: var(--radius-sm);
  border: 2px solid transparent;
  cursor: pointer;
  transition: all var(--transition-fast);
}
.preset-color:hover {
  transform: scale(1.1);
}
.preset-color.active {
  border-color: var(--color-text);
}
.modal-actions {
  display: flex;
  gap: var(--spacing-sm);
  justify-content: flex-end;
  margin-top: var(--spacing-lg);
}
.modal-btn {
  padding: var(--spacing-sm) var(--spacing-lg);
  font-size: var(--text-sm);
  font-weight: var(--font-medium);
  border: none;
  border-radius: var(--radius-md);
  cursor: pointer;
  transition: all var(--transition-fast);
}
.modal-btn:disabled {
  opacity: .6;
  cursor: not-allowed;
}
.modal-btn.cancel {
  background: var(--color-border);
  color: var(--color-text);
}
.modal-btn.cancel:hover:not(:disabled) {
  background: var(--color-text-placeholder);
}
.modal-btn.confirm {
  background: var(--color-primary);
  color: #fff;
}
.modal-btn.confirm:hover:not(:disabled) {
  background: var(--color-primary-dark);
}
.modal-btn.confirm.danger {
  background: var(--color-error);
}
.modal-btn.confirm.danger:hover:not(:disabled) {
  opacity: .9;
}
/* ── 媒体查询 @media ── */
@media (min-width: 1024px) {
  .breadcrumb-wrapper {
    display: block;
  }
  .page-content {
    padding: var(--spacing-xl);
  }
  .page-header-section {
    margin-bottom: var(--spacing-lg);
  }
  .header-main {
    flex-direction: row;
    justify-content: space-between;
    align-items: flex-start;
  }
  .header-text {
    display: block;
  }
  .page-title {
    font-size: var(--text-2xl);
  }
  .page-subtitle {
    font-size: var(--text-base);
  }
  .status-tab {
    font-size: var(--text-sm);
    padding: var(--spacing-sm) var(--spacing-md);
  }
  .tag-name {
    font-size: var(--text-base);
  }
  .tag-meta {
    font-size: var(--text-sm);
  }
  .status-badge {
    font-size: var(--text-xs);
    padding: 3px 8px;
  }
  .action-btn {
    padding: 6px 16px;
    font-size: var(--text-sm);
  }
}
</style>
