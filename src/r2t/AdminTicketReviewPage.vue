import { withDirectives, inject, onMounted, ref, useRouter, useToast, useUserStore, watch } from "@/shared/runtime";
<script setup>
import { PageBreadcrumb } from "@/components/PageBreadcrumb.vue";
import { PageFooter } from "@/components/PageFooter.vue";
import { PageHeader } from "@/components/PageHeader.vue";

import { batchReviewAdminTicketTickets } from "@/api/ticket";
import { exportAdminTicketActivity } from "@/api/ticket";
import { getAdminTicketActivitiesById } from "@/api/ticket";



import { reviewAdminTicketActivities } from "@/api/ticket";
import { reviewAdminTicketTickets } from "@/api/ticket";





const useRouter1 = useRouter();
const val = inject();
const useUserStore1 = useUserStore();
const useToast1 = useToast();
const val2 = applyDirectives(()=>Number(val.params.id));
const refVal = ref(true);
const refVal2 = ref(false);
const refVal3 = ref(null);
const refVal4 = ref([]);
const refVal5 = ref(0);
const refVal6 = ref(1);
const refVal7 = ref(20);
const refVal8 = ref("pending");
const refVal9 = ref("all");
const refVal10 = ref(false);
const refVal11 = ref([]);
const val3 = applyDirectives(()=>{
    if (refVal4.value.length === 0) {
        return false;
    }
    return refVal4.value.every((val1)=>refVal11.value.includes(val1.id));
});
const refVal12 = ref(false);
const refVal13 = ref("approve");
const refVal14 = ref("");
const refVal15 = ref([]);
async function zz0() {
    try {
        const adminTicketActivity = await getAdminTicketActivitiesById(val2.value);
        if (adminTicketActivity.data.code === 200) {
            refVal3.value = adminTicketActivity.data.data;
        } else {
            useToast1.error(adminTicketActivity.data.message || "获取活动信息失败");
            useRouter1.push("/admin/tickets");
        }
    } catch  {
        useToast1.error("获取活动信息失败");
        useRouter1.push("/admin/tickets");
    }
}
async function zz1() {
    try {
        const val1 = refVal8.value === "all" ? undefined : refVal8.value;
        const val4 = refVal9.value === "all" ? undefined : refVal9.value;
        const adminTicketActivityReviews = await reviewAdminTicketActivities(val2.value, refVal6.value, refVal7.value, val1, val4);
        if (adminTicketActivityReviews.data.code === 200) {
            refVal4.value = adminTicketActivityReviews.data.data.tickets;
            refVal5.value = adminTicketActivityReviews.data.data.total;
        } else {
            useToast1.error(adminTicketActivityReviews.data.message || "获取票据列表失败");
        }
    } catch  {
        useToast1.error("获取票据列表失败");
    } finally{
        refVal.value = false;
    }
}
async function zz2() {
    refVal.value = true;
    await zz0();
    await zz1();
}
function onChange() {
    if (val3.value) {
        refVal11.value = [];
    } else {
        refVal11.value = refVal4.value.map((val1)=>val1.id);
    }
}
function zz4(val1) {
    const val4 = refVal11.value.indexOf(val1);
    if (val4 > -1) {
        refVal11.value.splice(val4, 1);
    } else {
        refVal11.value.push(val1);
    }
}
function zz5(val1, val4) {
    refVal15.value = [
        val1.id
    ];
    refVal13.value = val4;
    refVal14.value = "";
    refVal12.value = true;
}
function zz6(val1) {
    if (refVal11.value.length === 0) {
        useToast1.error("请先选择票据");
        return;
    }
    refVal15.value = [
        ...refVal11.value
    ];
    refVal13.value = val1;
    refVal14.value = "";
    refVal12.value = true;
}
async function zz7() {
    if (refVal15.value.length !== 0) {
        refVal2.value = true;
        try {
            if (refVal15.value.length === 1) {
                const val1 = refVal15.value[0];
                if (val1 === undefined) {
                    return;
                }
                const val4 = await reviewAdminTicketTickets(val1, {
                    action: refVal13.value,
                    adminNote: refVal14.value || undefined
                });
                if (val4.data.code === 200) {
                    useToast1.success("审核成功");
                    refVal12.value = false;
                    refVal11.value = [];
                    zz1();
                } else {
                    useToast1.error(val4.data.message || "审核失败");
                }
            } else {
                const val1 = await batchReviewAdminTicketTickets({
                    ticketIds: refVal15.value,
                    action: refVal13.value,
                    adminNote: refVal14.value || undefined
                });
                if (val1.data.code === 200) {
                    useToast1.success(`审核完成：成功 ${val1.data.data.success_count} 张，失败 ${val1.data.data.failed_count} 张`);
                    refVal12.value = false;
                    refVal11.value = [];
                    zz1();
                } else {
                    useToast1.error(val1.data.message || "审核失败");
                }
            }
        } catch  {
            useToast1.error("审核失败");
        } finally{
            refVal2.value = false;
        }
    }
}
function zz8(label) {
    return ({
        pending: {
            label: "待审核",
            class: "status-pending"
        },
        confirmed: {
            label: "已确认",
            class: "status-confirmed"
        },
        used: {
            label: "已使用",
            class: "status-used"
        },
        cancelled: {
            label: "已取消",
            class: "status-cancelled"
        }
    })[label] || {
        label,
        class: ""
    };
}
function zz9(createdAt) {
    return new Date(createdAt).toLocaleString("zh-CN", {
        month: "2-digit",
        day: "2-digit",
        hour: "2-digit",
        minute: "2-digit"
    });
}
function zz10(ticketCode) {
    navigator.clipboard.writeText(ticketCode).then(()=>{
        useToast1.success("已复制票码");
    });
}
async function zz11() {
    if (!refVal10.value) {
        refVal10.value = true;
        try {
            const val1 = refVal8.value === "all" ? undefined : refVal8.value;
            const val4 = refVal9.value === "all" ? undefined : refVal9.value;
            const val5 = await exportAdminTicketActivity(val2.value, val1, val4);
            if (val5.success) {
                useToast1.success("导出成功");
            } else {
                useToast1.error(val5.error || "导出失败，请稍后重试");
            }
        } catch  {
            useToast1.error("导出失败，请稍后重试");
        } finally{
            refVal10.value = false;
        }
    }
}
watch(refVal8, ()=>{
    refVal6.value = 1;
    refVal11.value = [];
    zz1();
});
watch(refVal9, ()=>{
    refVal6.value = 1;
    refVal11.value = [];
    zz1();
});
onMounted(()=>{
    if (!useUserStore1.isLoggedIn || !useUserStore1.canManageTickets) {
        useToast1.error("无权访问此页面");
        useRouter1.push("/");
        return;
    }
    zz2();
});
</script>

<template>
  <div class="page-container">
    <PageHeader :back-to="`/admin/tickets/${val2}`" />
    <main class="page-content">
      <div class="content-container">
        <div class="breadcrumb-wrapper">
          <PageBreadcrumb />
        </div>
        <div v-if="refVal" class="loading-container">
          <div class="loading-spinner" />
          <p>加载中...</p>
        </div>
        <template v-else>
          <div class="page-header-section">
            <h1 class="page-title">审票管理</h1>
            <p class="page-subtitle">{{ refVal3?.name }}</p>
          </div>
          <div class="filter-section">
            <div class="filter-row">
              <div class="status-tabs">
                <button class="status-tab" :class='{ active: refVal8 === "pending" }' @click='refVal8 = "pending"'> 待审核 </button>
                <button class="status-tab" :class='{ active: refVal8 === "confirmed" }' @click='refVal8 = "confirmed"'> 已确认 </button>
                <button class="status-tab" :class='{ active: refVal8 === "used" }' @click='refVal8 = "used"'> 已使用 </button>
                <button class="status-tab" :class='{ active: refVal8 === "all" }' @click='refVal8 = "all"'> 全部 </button>
              </div>
              <button class="export-btn" @click="zz11" :disabled="refVal10">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                  <polyline points="7 10 12 15 17 10" />
                  <line x1="12" y1="15" x2="12" y2="3" />
                </svg>
                {{ refVal10 ? "导出中..." : "导出" }}
              </button>
            </div>
            <div v-if="refVal3 &amp;&amp; refVal3.sessions.length > 1" class="session-filter">
              <label class="filter-label">档期：</label>
              <select class="filter-select" v-model="refVal9">
                <option value="all">全部档期</option>
                <option v-for="item in refVal3.sessions" :key="item.id" :value="item.id">{{ item.name }}</option>
              </select>
            </div>
          </div>
          <div v-if='refVal4.length > 0 &amp;&amp; refVal8 === "pending"' class="batch-actions">
            <label class="select-all">
              <input type="checkbox" :checked="val3" @change="onChange" />
              <span>全选</span>
            </label>
            <div class="batch-buttons">
              <button class="batch-btn approve" :disabled="refVal11.length === 0" @click='zz6("approve")'> 批量通过 ({{ refVal11.length }}) </button>
              <button class="batch-btn reject" :disabled="refVal11.length === 0" @click='zz6("reject")'> 批量驳回 ({{ refVal11.length }}) </button>
            </div>
          </div>
          <div v-if="refVal4.length === 0" class="empty-container">
            <div class="empty-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                <path d="M9 12l2 2 4-4" />
                <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
              </svg>
            </div>
            <h2>暂无票据</h2>
            <p>没有{{ refVal8 === "all" ? "" : "该状态的" }}票据</p>
          </div>
          <div v-else class="tickets-list">
            <div v-for="item in refVal4" :key="item.id" class="ticket-card" :class="{ selected: refVal11.includes(item.id) }">
              <div v-if="refVal8 === 'pending'" class="ticket-checkbox">
                <input type="checkbox" :checked="refVal11.includes(item.id)" @change="zz4(item.id)" />
              </div>
              <div class="ticket-info">
                <div class="ticket-header">
                  <span class="ticket-code" @click="zz10(item.ticketCode)">{{ item.ticketCode }}</span>
                  <span class="status-badge" :class="zz8(item.status).class">{{ zz8(item.status).label }}</span>
                </div>
                <div class="ticket-user">
                  <span class="user-name">{{ item.nickname || item.username }}</span>
                  <span class="user-id">@{{ item.username }}</span>
                </div>
                <div class="ticket-meta">
                  <span>{{ item.sessionName }}</span>
                  <span class="meta-divider">·</span>
                  <span>{{ zz9(item.createdAt) }}</span>
                </div>
                <div v-if="item.userInfo &amp;&amp; Object.keys(item.userInfo).length > 0" class="ticket-extra">
                  <span v-for="(item_1, index) in item.userInfo" :key="index" class="extra-item">{{ index }}: {{ item_1 }}</span>
                </div>
              </div>
              <div v-if="item.status === 'pending'" class="ticket-actions">
                <button class="action-btn approve" @click='zz5(item, "approve")'> 通过 </button>
                <button class="action-btn reject" @click='zz5(item, "reject")'> 驳回 </button>
              </div>
            </div>
          </div>
          <div v-if="refVal5 > refVal7" class="pagination">
            <button class="page-btn" :disabled="refVal6 === 1" @click="refVal6--; zz1()"> 上一页 </button>
            <span class="page-info">{{ refVal6 }} / {{ Math.ceil(refVal5 / refVal7) }}</span>
            <button class="page-btn" :disabled="refVal6 >= Math.ceil(refVal5 / refVal7)" @click="refVal6++; zz1()"> 下一页 </button>
          </div>
        </template>
      </div>
    </main>
    <PageFooter />
    <div v-if="refVal12" class="modal-overlay" @click.self="refVal12 = false">
      <div class="modal-content">
        <h3 class="modal-title">{{ refVal13 === "approve" ? "确认通过" : "确认驳回" }}</h3>
        <p class="modal-desc">{{ refVal15.length === 1 ? "即将审核 1 张票据" : `即将批量审核 ${refVal15.length} 张票据` }}</p>
        <div class="form-group">
          <label class="form-label">备注（可选）</label>
          <textarea class="form-textarea" placeholder="添加审核备注..." rows="2" v-model="refVal14" />
        </div>
        <div class="modal-actions">
          <button class="modal-btn cancel" @click="refVal12 = false" :disabled="refVal2"> 取消 </button>
          <button class="modal-btn confirm" :class='{ danger: refVal13 === "reject" }' @click="zz7" :disabled="refVal2">{{ refVal2 ? "处理中..." : refVal13 === "approve" ? "确认通过" : "确认驳回" }}</button>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
/*!
 * Smart-restored (UTF-8 decoded) CSS — annotated
 * Source : assets/AdminTicketReviewPage-B0MKeJFz.css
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
  max-width: 700px;
  margin: 0 auto;
}
.breadcrumb-wrapper {
  display: none;
  margin-bottom: var(--spacing-lg);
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
  animation: spin-866c3ef1 .8s linear infinite;
  margin-bottom: var(--spacing-md);
}
/* ── 动画关键帧 @keyframes ── */
@keyframes spin-866c3ef1 {
  to {
    transform: rotate(360deg);
  }
}
.page-header-section {
  margin-bottom: var(--spacing-lg);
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
.filter-section {
  margin-bottom: var(--spacing-md);
}
.filter-row {
  display: flex;
  align-items: center;
  gap: var(--spacing-sm);
}
.status-tabs {
  display: flex;
  gap: 2px;
  padding: 3px;
  background: var(--color-card);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  overflow-x: auto;
  flex: 1;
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
  transition: all var(--transition-fast);
  text-align: center;
  white-space: nowrap;
}
.status-tab:hover {
  color: var(--color-text);
}
.status-tab.active {
  color: var(--color-primary);
  background: var(--color-primary-bg);
}
.export-btn {
  display: flex;
  align-items: center;
  gap: var(--spacing-xs);
  padding: var(--spacing-xs) var(--spacing-sm);
  font-size: var(--text-xs);
  font-weight: var(--font-medium);
  color: var(--color-primary);
  background: var(--color-primary-bg);
  border: none;
  border-radius: var(--radius-md);
  cursor: pointer;
  transition: all var(--transition-fast);
  white-space: nowrap;
}
.export-btn svg {
  width: 14px;
  height: 14px;
}
.export-btn:hover:not(:disabled) {
  background: var(--color-primary);
  color: #fff;
}
.export-btn:disabled {
  opacity: .6;
  cursor: not-allowed;
}
.session-filter {
  display: flex;
  align-items: center;
  gap: var(--spacing-sm);
  margin-top: var(--spacing-sm);
  padding: var(--spacing-sm) var(--spacing-md);
  background: var(--color-card);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
}
.filter-label {
  font-size: var(--text-sm);
  font-weight: var(--font-medium);
  color: var(--color-text-secondary);
  white-space: nowrap;
}
.filter-select {
  flex: 1;
  padding: var(--spacing-sm) var(--spacing-md);
  padding-right: calc(var(--spacing-md) + 20px);
  font-size: var(--text-sm);
  font-weight: var(--font-medium);
  color: var(--color-text);
  background-color: var(--color-bg);
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%23666' stroke-width='2'%3E%3Cpolyline points='6 9 12 15 18 9'%3E%3C/polyline%3E%3C/svg%3E");
  background-repeat: no-repeat;
  background-position: right var(--spacing-sm) center;
  background-size: 16px;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  cursor: pointer;
  transition: all var(--transition-fast);
  appearance: none;
  -webkit-appearance: none;
  -moz-appearance: none;
}
.filter-select:hover {
  border-color: var(--color-primary);
}
.filter-select:focus {
  outline: none;
  border-color: var(--color-primary);
  box-shadow: 0 0 0 3px var(--color-primary-bg);
}
.filter-select option {
  padding: var(--spacing-sm);
  background: var(--color-card);
  color: var(--color-text);
}
.batch-actions {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: var(--spacing-sm) var(--spacing-md);
  background: var(--color-card);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  margin-bottom: var(--spacing-md);
}
.select-all {
  display: flex;
  align-items: center;
  gap: var(--spacing-xs);
  font-size: var(--text-sm);
  cursor: pointer;
}
.batch-buttons {
  display: flex;
  gap: var(--spacing-xs);
}
.batch-btn {
  padding: var(--spacing-xs) var(--spacing-sm);
  font-size: var(--text-xs);
  font-weight: var(--font-medium);
  border: none;
  border-radius: var(--radius-md);
  cursor: pointer;
  transition: all var(--transition-fast);
}
.batch-btn:disabled {
  opacity: .5;
  cursor: not-allowed;
}
.batch-btn.approve {
  background: var(--color-success-bg);
  color: var(--color-success);
}
.batch-btn.approve:hover:not(:disabled) {
  background: var(--color-success);
  color: #fff;
}
.batch-btn.reject {
  background: var(--color-error-bg);
  color: var(--color-error);
}
.batch-btn.reject:hover:not(:disabled) {
  background: var(--color-error);
  color: #fff;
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
}
.tickets-list {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-sm);
}
.ticket-card {
  display: flex;
  align-items: flex-start;
  gap: var(--spacing-md);
  padding: var(--spacing-md);
  background: var(--color-card);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  transition: all var(--transition-fast);
}
.ticket-card.selected {
  border-color: var(--color-primary);
  background: var(--color-primary-bg);
}
.ticket-checkbox {
  display: flex;
  align-items: center;
  padding-top: 2px;
}
.ticket-checkbox input {
  width: 18px;
  height: 18px;
}
.ticket-info {
  flex: 1;
  min-width: 0;
}
.ticket-header {
  display: flex;
  align-items: center;
  gap: var(--spacing-sm);
  margin-bottom: 4px;
}
.ticket-code {
  font-family: monospace;
  font-size: var(--text-base);
  font-weight: var(--font-bold);
  color: var(--color-primary);
  cursor: pointer;
}
.ticket-code:hover {
  text-decoration: underline;
}
.ticket-user {
  display: flex;
  align-items: center;
  gap: var(--spacing-xs);
  margin-bottom: 4px;
}
.user-name {
  font-size: var(--text-sm);
  font-weight: var(--font-medium);
}
.user-id {
  font-size: var(--text-xs);
  color: var(--color-text-secondary);
}
.ticket-meta {
  display: flex;
  align-items: center;
  gap: var(--spacing-xs);
  font-size: var(--text-xs);
  color: var(--color-text-placeholder);
}
.meta-divider {
  color: var(--color-border);
}
.ticket-extra {
  display: flex;
  flex-wrap: wrap;
  gap: var(--spacing-xs);
  margin-top: var(--spacing-xs);
}
.extra-item {
  font-size: var(--text-xs);
  padding: 2px 6px;
  background: var(--color-border);
  border-radius: var(--radius-sm);
}
.ticket-actions {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-xs);
}
.action-btn {
  padding: 6px 12px;
  font-size: var(--text-xs);
  font-weight: var(--font-medium);
  border: none;
  border-radius: var(--radius-md);
  cursor: pointer;
  transition: all var(--transition-fast);
}
.action-btn.approve {
  background: var(--color-success-bg);
  color: var(--color-success);
}
.action-btn.approve:hover {
  background: var(--color-success);
  color: #fff;
}
.action-btn.reject {
  background: var(--color-error-bg);
  color: var(--color-error);
}
.action-btn.reject:hover {
  background: var(--color-error);
  color: #fff;
}
.status-badge {
  font-size: 10px;
  font-weight: var(--font-semibold);
  padding: 2px 6px;
  border-radius: var(--radius-sm);
}
.status-badge.status-pending {
  background: var(--color-warning-bg);
  color: var(--color-warning);
}
.status-badge.status-confirmed {
  background: var(--color-success-bg);
  color: var(--color-success);
}
.status-badge.status-used {
  background: var(--color-info-bg);
  color: var(--color-info);
}
.status-badge.status-cancelled {
  background: var(--color-error-bg);
  color: var(--color-error);
}
.pagination {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: var(--spacing-md);
  margin-top: var(--spacing-lg);
}
.page-btn {
  padding: var(--spacing-xs) var(--spacing-md);
  font-size: var(--text-sm);
  color: var(--color-text);
  background: var(--color-card);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  cursor: pointer;
}
.page-btn:disabled {
  opacity: .5;
  cursor: not-allowed;
}
.page-info {
  font-size: var(--text-sm);
  color: var(--color-text-secondary);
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
}
.modal-title {
  font-size: var(--text-lg);
  font-weight: var(--font-semibold);
  margin-bottom: var(--spacing-sm);
}
.modal-desc {
  font-size: var(--text-sm);
  color: var(--color-text-secondary);
  margin-bottom: var(--spacing-md);
}
.form-group {
  margin-bottom: var(--spacing-md);
}
.form-label {
  display: block;
  font-size: var(--text-sm);
  font-weight: var(--font-medium);
  margin-bottom: var(--spacing-xs);
}
.form-textarea {
  width: 100%;
  padding: var(--spacing-sm);
  font-size: var(--text-sm);
  color: var(--color-text);
  background: var(--color-bg);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  resize: vertical;
}
.modal-actions {
  display: flex;
  gap: var(--spacing-sm);
  justify-content: flex-end;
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
.modal-btn.confirm {
  background: var(--color-success);
  color: #fff;
}
.modal-btn.confirm.danger {
  background: var(--color-error);
}
/* ── 媒体查询 @media ── */
@media (min-width: 1024px) {
  .breadcrumb-wrapper {
    display: block;
  }
  .page-content {
    padding: var(--spacing-xl);
  }
  .page-title {
    font-size: var(--text-2xl);
  }
  .ticket-actions {
    flex-direction: row;
  }
}
</style>
