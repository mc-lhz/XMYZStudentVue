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

<style scoped src="@/styles/pages/AdminTicketReviewPage.css"></style>
