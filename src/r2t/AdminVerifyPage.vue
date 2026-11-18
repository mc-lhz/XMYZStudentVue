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

<style scoped src="@/styles/pages/AdminVerifyPage.css"></style>
