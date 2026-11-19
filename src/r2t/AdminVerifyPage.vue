import { nextTick, onMounted, ref, useRouter, useToast, useUserStore } from "@/shared/runtime";
<script setup>
import { ref } from "vue";
import { PageBreadcrumb } from "@/components/PageBreadcrumb.vue";
import { PageFooter } from "@/components/PageFooter.vue";
import { PageHeader } from "@/components/PageHeader.vue";



import { useAdminTicketVerify } from "@/api/ticket";



import { verifyAdminTicket } from "@/api/ticket";

const inputRef = ref(null);

const useRouter1 = useRouter();
const useUserStore1 = useUserStore();
const useToast1 = useToast();
const refVal = ref("");
const refVal2 = ref(false);
const refVal3 = ref(false);
const refVal4 = ref(null);
const refVal5 = ref("");
const refVal6 = ref(false);
const refVal7 = ref(false);
const refVal8 = ref("");
const refVal9 = ref({});
const refVal10 = ref(null);
async function zz0() {
    const val1 = refVal.value.trim().toUpperCase();
    if (!val1) {
        useToast1.error("请输入票码");
        return;
    }
    if (val1.length !== 5) {
        useToast1.error("票码应为5位");
        return;
    }
    refVal2.value = true;
    refVal5.value = "";
    refVal4.value = null;
    try {
        const val2 = await verifyAdminTicket(val1);
        if (val2.data.code === 200) {
            refVal4.value = val2.data.data;
        } else {
            refVal5.value = val2.data.message || "未找到票据";
        }
    } catch  {
        refVal5.value = "查询失败，请重试";
    } finally{
        refVal2.value = false;
    }
}
async function zz1() {
    if (refVal4.value) {
        refVal3.value = true;
        try {
            const ticket = await useAdminTicketVerify(refVal4.value.ticketCode);
            if (ticket.data.code === 200) {
                const val2 = ticket.data.data;
                if (val2.success) {
                    refVal7.value = true;
                    refVal8.value = val2.message || "核销成功";
                    refVal9.value = {
                        userName: val2.userName,
                        activityName: val2.activityName,
                        sessionName: val2.sessionName,
                        usedAt: val2.usedAt
                    };
                } else {
                    refVal7.value = false;
                    refVal8.value = val2.message || "核销失败";
                }
                refVal6.value = true;
            } else {
                useToast1.error(ticket.data.message || "核销失败");
            }
        } catch  {
            useToast1.error("核销失败，请重试");
        } finally{
            refVal3.value = false;
        }
    }
}
function zz2() {
    refVal.value = "";
    refVal4.value = null;
    refVal5.value = "";
    refVal6.value = false;
    refVal7.value = false;
    refVal8.value = "";
    refVal9.value = {};
    nextTick(()=>{
        refVal10.value?.focus();
    });
}
function zz3() {
    refVal6.value = false;
    refVal.value = "";
    refVal4.value = null;
    nextTick(()=>{
        refVal10.value?.focus();
    });
}
function zz4(label) {
    return ({
        pending: {
            label: "待审核",
            class: "status-pending",
            canUse: false
        },
        confirmed: {
            label: "已确认",
            class: "status-confirmed",
            canUse: true
        },
        used: {
            label: "已使用",
            class: "status-used",
            canUse: false
        },
        cancelled: {
            label: "已取消",
            class: "status-cancelled",
            canUse: false
        }
    })[label] || {
        label,
        class: "",
        canUse: false
    };
}
function zz5(val1) {
    return new Date(val1).toLocaleString("zh-CN", {
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
        hour: "2-digit",
        minute: "2-digit"
    });
}
function onKeydown(val1) {
    if (val1.key === "Enter") {
        zz0();
    }
}
onMounted(()=>{
    if (!useUserStore1.isLoggedIn || !useUserStore1.canManageTickets) {
        useToast1.error("无权访问此页面");
        useRouter1.push("/");
        return;
    }
    refVal10.value?.focus();
});
</script>

<template>
  <div class="page-container">
    <PageHeader back-to="/admin/tickets" />
    <main class="page-content">
      <div class="content-container">
        <div class="breadcrumb-wrapper">
          <PageBreadcrumb />
        </div>
        <div class="page-header-section">
          <h1 class="page-title">验票核销</h1>
          <p class="page-subtitle">输入票码查询并核销票据</p>
        </div>
        <div v-if="refVal6" class="result-section">
          <div class="result-card" :class="{ success: refVal7, error: !refVal7 }">
            <div class="result-icon">
              <svg v-if="refVal7" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                <polyline points="22 4 12 14.01 9 11.01" />
              </svg>
              <svg v-else viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <circle cx="12" cy="12" r="10" />
                <line x1="15" y1="9" x2="9" y2="15" />
                <line x1="9" y1="9" x2="15" y2="15" />
              </svg>
            </div>
            <h2 class="result-title">{{ refVal8 }}</h2>
            <div v-if="refVal7 &amp;&amp; refVal9.userName" class="result-details">
              <p>
                <strong>用户：</strong>
                {{ refVal9.userName }}
              </p>
              <p>
                <strong>活动：</strong>
                {{ refVal9.activityName }}
              </p>
              <p>
                <strong>档期：</strong>
                {{ refVal9.sessionName }}
              </p>
              <p v-if="refVal9.usedAt">
                <strong>核销时间：</strong>
                {{ zz5(refVal9.usedAt) }}
              </p>
            </div>
            <button class="continue-btn" @click="zz3"> 继续验票 </button>
          </div>
        </div>
        <template v-else>
          <div class="search-section">
            <div class="search-box">
              <input ref="inputRef" type="text" class="search-input" placeholder="请输入5位票码" maxlength="5" @keydown="onKeydown" v-model="refVal" />
              <button class="search-btn" @click="zz0" :disabled="refVal2">{{ refVal2 ? "查询中..." : "查询" }}</button>
            </div>
            <p class="search-hint">输入票码后按回车或点击查询按钮</p>
          </div>
          <div v-if="refVal5" class="error-section">
            <div class="error-card">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <circle cx="12" cy="12" r="10" />
                <line x1="12" y1="8" x2="12" y2="12" />
                <line x1="12" y1="16" x2="12.01" y2="16" />
              </svg>
              <p>{{ refVal5 }}</p>
              <button class="retry-btn" @click="zz2">重新输入</button>
            </div>
          </div>
          <div v-if="refVal4" class="ticket-section">
            <div class="ticket-card">
              <div class="ticket-header">
                <div class="ticket-code">{{ refVal4.ticketCode }}</div>
                <span class="status-badge" :class="zz4(refVal4.status).class">{{ zz4(refVal4.status).label }}</span>
              </div>
              <div class="ticket-info">
                <div class="info-row">
                  <span class="info-label">用户</span>
                  <span class="info-value">{{ refVal4.nickname || refVal4.username }}</span>
                </div>
                <div class="info-row">
                  <span class="info-label">活动</span>
                  <span class="info-value">{{ refVal4.activityName }}</span>
                </div>
                <div class="info-row">
                  <span class="info-label">档期</span>
                  <span class="info-value">{{ refVal4.sessionName }}</span>
                </div>
                <div class="info-row">
                  <span class="info-label">抢票时间</span>
                  <span class="info-value">{{ zz5(refVal4.createdAt) }}</span>
                </div>
                <div v-if="refVal4.confirmedAt" class="info-row">
                  <span class="info-label">确认时间</span>
                  <span class="info-value">{{ zz5(refVal4.confirmedAt) }}</span>
                </div>
                <div v-if="refVal4.usedAt" class="info-row">
                  <span class="info-label">使用时间</span>
                  <span class="info-value">{{ zz5(refVal4.usedAt) }}</span>
                </div>
              </div>
              <div v-if="refVal4.userInfo &amp;&amp; Object.keys(refVal4.userInfo).length > 0" class="extra-info">
                <h3 class="extra-title">用户填写信息</h3>
                <div class="extra-content">
                  <div v-for="(item, index) in refVal4.userInfo" :key="index" class="extra-row">
                    <span class="extra-label">{{ index }}</span>
                    <span class="extra-value">{{ item }}</span>
                  </div>
                </div>
              </div>
              <div class="ticket-actions">
                <button class="reset-btn" @click="zz2"> 重新查询 </button>
                <button v-if="zz4(refVal4.status).canUse" class="use-btn" @click="zz1" :disabled="refVal3">{{ refVal3 ? "核销中..." : "确认核销" }}</button>
                <div v-else class="status-hint">
                  <template v-if="refVal4.status === 'pending'">
                     该票据尚未审核通过，无法核销 
                  </template>
                  <template v-else-if="refVal4.status === 'used'">
                     该票据已于 
                    {{ zz5(refVal4.usedAt) }}
                     使用 
                  </template>
                  <template v-else-if="refVal4.status === 'cancelled'">
                     该票据已被取消 
                  </template>
                </div>
              </div>
            </div>
          </div>
        </template>
      </div>
    </main>
    <PageFooter />
  </div>
</template>

<style scoped>
/*!
 * Smart-restored (UTF-8 decoded) CSS — annotated
 * Source : assets/AdminVerifyPage-BvkRy7fi.css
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
  max-width: 500px;
  margin: 0 auto;
}
.breadcrumb-wrapper {
  display: none;
  margin-bottom: var(--spacing-lg);
}
.page-header-section {
  display: none;
  text-align: center;
  margin-bottom: var(--spacing-xl);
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
.search-section {
  margin-bottom: var(--spacing-lg);
}
.search-box {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-sm);
}
.search-input {
  flex: 1;
  padding: var(--spacing-md);
  font-size: var(--text-lg);
  font-family: monospace;
  text-align: center;
  text-transform: uppercase;
  letter-spacing: .3em;
  color: var(--color-text);
  background: var(--color-card);
  border: 2px solid var(--color-border);
  border-radius: var(--radius-lg);
  transition: all var(--transition-fast);
}
.search-input:focus {
  outline: none;
  border-color: var(--color-primary);
}
.search-input::placeholder {
  letter-spacing: normal;
  text-transform: none;
}
.search-btn {
  padding: var(--spacing-md) var(--spacing-lg);
  font-size: var(--text-base);
  font-weight: var(--font-medium);
  color: #fff;
  background: var(--color-primary);
  border: none;
  border-radius: var(--radius-lg);
  cursor: pointer;
  transition: all var(--transition-fast);
  white-space: nowrap;
  width: 100%;
}
.search-btn:disabled {
  opacity: .6;
  cursor: not-allowed;
}
.search-btn:hover:not(:disabled) {
  background: var(--color-primary-dark);
}
.search-hint {
  text-align: center;
  font-size: var(--text-xs);
  color: var(--color-text-placeholder);
  margin-top: var(--spacing-sm);
}
.error-section {
  margin-bottom: var(--spacing-lg);
}
.error-card {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: var(--spacing-xl);
  background: var(--color-error-bg);
  border: 1px solid var(--color-error);
  border-radius: var(--radius-lg);
  text-align: center;
}
.error-card svg {
  width: 48px;
  height: 48px;
  color: var(--color-error);
  margin-bottom: var(--spacing-md);
}
.error-card p {
  font-size: var(--text-base);
  color: var(--color-error);
  margin-bottom: var(--spacing-md);
}
.retry-btn {
  padding: var(--spacing-sm) var(--spacing-lg);
  font-size: var(--text-sm);
  font-weight: var(--font-medium);
  color: var(--color-error);
  background: #fff;
  border: 1px solid var(--color-error);
  border-radius: var(--radius-md);
  cursor: pointer;
}
.ticket-section {
  margin-bottom: var(--spacing-lg);
}
.ticket-card {
  background: var(--color-card);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  overflow: hidden;
}
.ticket-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: var(--spacing-lg);
  background: var(--color-primary-bg);
  border-bottom: 1px solid var(--color-border);
}
.ticket-code {
  font-family: monospace;
  font-size: var(--text-2xl);
  font-weight: var(--font-bold);
  color: var(--color-primary);
  letter-spacing: .2em;
}
.ticket-info {
  padding: var(--spacing-md);
}
.info-row {
  display: flex;
  justify-content: space-between;
  padding: var(--spacing-sm) 0;
  border-bottom: 1px solid var(--color-border);
}
.info-row:last-child {
  border-bottom: none;
}
.info-label {
  font-size: var(--text-sm);
  color: var(--color-text-secondary);
}
.info-value {
  font-size: var(--text-sm);
  font-weight: var(--font-medium);
}
.extra-info {
  padding: var(--spacing-md);
  border-top: 1px solid var(--color-border);
  background: var(--color-bg);
}
.extra-title {
  font-size: var(--text-sm);
  font-weight: var(--font-semibold);
  color: var(--color-text-secondary);
  margin-bottom: var(--spacing-sm);
}
.extra-content {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-xs);
}
.extra-row {
  display: flex;
  justify-content: space-between;
  font-size: var(--text-sm);
}
.extra-label {
  color: var(--color-text-secondary);
}
.ticket-actions {
  display: flex;
  gap: var(--spacing-sm);
  padding: var(--spacing-md);
  border-top: 1px solid var(--color-border);
}
.reset-btn {
  flex: 1;
  padding: var(--spacing-md);
  font-size: var(--text-sm);
  font-weight: var(--font-medium);
  color: var(--color-text);
  background: var(--color-border);
  border: none;
  border-radius: var(--radius-md);
  cursor: pointer;
}
.use-btn {
  flex: 2;
  padding: var(--spacing-md);
  font-size: var(--text-base);
  font-weight: var(--font-semibold);
  color: #fff;
  background: var(--color-success);
  border: none;
  border-radius: var(--radius-md);
  cursor: pointer;
  transition: all var(--transition-fast);
}
.use-btn:disabled {
  opacity: .6;
  cursor: not-allowed;
}
.use-btn:hover:not(:disabled) {
  opacity: .9;
}
.status-hint {
  flex: 2;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: var(--spacing-md);
  font-size: var(--text-sm);
  color: var(--color-text-secondary);
  background: var(--color-bg);
  border-radius: var(--radius-md);
  text-align: center;
}
.status-badge {
  font-size: var(--text-sm);
  font-weight: var(--font-semibold);
  padding: 4px 12px;
  border-radius: var(--radius-md);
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
.result-section {
  display: flex;
  justify-content: center;
  padding: var(--spacing-xl) 0;
}
.result-card {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: var(--spacing-2xl);
  border-radius: var(--radius-xl);
  text-align: center;
  width: 100%;
}
.result-card.success {
  background: var(--color-success-bg);
  border: 2px solid var(--color-success);
}
.result-card.error {
  background: var(--color-error-bg);
  border: 2px solid var(--color-error);
}
.result-icon {
  width: 80px;
  height: 80px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  margin-bottom: var(--spacing-lg);
}
.result-card.success .result-icon {
  background: var(--color-success);
  color: #fff;
}
.result-card.error .result-icon {
  background: var(--color-error);
  color: #fff;
}
.result-icon svg {
  width: 48px;
  height: 48px;
}
.result-title {
  font-size: var(--text-xl);
  font-weight: var(--font-bold);
  margin-bottom: var(--spacing-md);
}
.result-card.success .result-title {
  color: var(--color-success);
}
.result-card.error .result-title {
  color: var(--color-error);
}
.result-details {
  margin-bottom: var(--spacing-lg);
}
.result-details p {
  font-size: var(--text-sm);
  margin-bottom: var(--spacing-xs);
}
.continue-btn {
  padding: var(--spacing-md) var(--spacing-xl);
  font-size: var(--text-base);
  font-weight: var(--font-medium);
  color: #fff;
  background: var(--color-primary);
  border: none;
  border-radius: var(--radius-md);
  cursor: pointer;
  transition: all var(--transition-fast);
}
.continue-btn:hover {
  background: var(--color-primary-dark);
}
/* ── 媒体查询 @media ── */
@media (min-width: 1024px) {
  .breadcrumb-wrapper,
  .page-header-section {
    display: block;
  }
  .page-content {
    padding: var(--spacing-xl);
  }
  .page-title {
    font-size: var(--text-2xl);
  }
  .search-box {
    flex-direction: row;
  }
  .search-btn {
    width: auto;
  }
}
</style>
