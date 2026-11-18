import { withDirectives, onMounted, ref, useRouter, useToast, useUserStore } from "@/shared/runtime";
<script setup>
import { PageBreadcrumb } from "@/components/PageBreadcrumb.vue";
import { PageFooter } from "@/components/PageFooter.vue";
import { PageHeader } from "@/components/PageHeader.vue";

import { getTicketsMy } from "@/api/ticket";





const useRouter1 = useRouter();
const useUserStore1 = useUserStore();
const useToast1 = useToast();
const refVal = ref(true);
const refVal2 = ref([]);
const refVal3 = ref("all");
const val2 = applyDirectives(()=>[
        "all",
        "pending",
        "confirmed",
        "used"
    ].indexOf(refVal3.value));
const val3 = applyDirectives(()=>{
    if (refVal3.value === "all") {
        return refVal2.value;
    }
    return refVal2.value.filter((val1)=>val1.status === refVal3.value);
});
async function zz0() {
    try {
        const myTickets = await getTicketsMy();
        if (myTickets.data.code === 200) {
            refVal2.value = myTickets.data.data.tickets;
        } else {
            useToast1.error(myTickets.data.message || "获取票据列表失败");
        }
    } catch  {
        useToast1.error("获取票据列表失败");
    } finally{
        refVal.value = false;
    }
}
function zz1(label) {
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
function zz2(activityId) {
    useRouter1.push(`/ticket/${activityId}`);
}
async function zz3(ticketCode, val4) {
    val4.stopPropagation();
    try {
        await navigator.clipboard.writeText(ticketCode);
        useToast1.success("票据码已复制");
    } catch  {
        useToast1.error("复制失败，请手动复制");
    }
}
onMounted(()=>{
    if (!useUserStore1.isLoggedIn) {
        useUserStore1.openLoginModal("请先登录以查看票据");
        useRouter1.push("/ticket");
        return;
    }
    zz0();
});
</script>

<template>
  <div class="page-container">
    <PageHeader back-to="/ticket" />
    <main class="page-content">
      <div class="content-container">
        <div class="breadcrumb-wrapper">
          <PageBreadcrumb />
        </div>
        <h1 class="page-title desktop-only">我的票据</h1>
        <div v-if="refVal" class="loading-container">
          <div class="loading-spinner" />
          <p>加载中...</p>
        </div>
        <template v-else>
          <div class="status-tabs">
            <div class="tab-slider" :style="{ transform: `translateX(${val2 * 100}%)` }" />
            <button class="status-tab" :class='{ active: refVal3 === "all" }' @click='refVal3 = "all"'> 全部 </button>
            <button class="status-tab" :class='{ active: refVal3 === "pending" }' @click='refVal3 = "pending"'> 待审核 </button>
            <button class="status-tab" :class='{ active: refVal3 === "confirmed" }' @click='refVal3 = "confirmed"'> 已确认 </button>
            <button class="status-tab" :class='{ active: refVal3 === "used" }' @click='refVal3 = "used"'> 已使用 </button>
          </div>
          <div v-if="val3.length === 0" class="empty-container">
            <div class="empty-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                <path d="M15 5v2m0 4v2m0 4v2M5 5a2 2 0 00-2 2v3a2 2 0 110 4v3a2 2 0 002 2h14a2 2 0 002-2v-3a2 2 0 110-4V7a2 2 0 00-2-2H5z" />
              </svg>
            </div>
            <h2>{{ refVal3 === "all" ? "暂无票据" : "暂无相关票据" }}</h2>
            <p>{{ refVal3 === "all" ? "去参加活动抢票吧" : "没有找到该状态的票据" }}</p>
            <button v-if="refVal3 === 'all'" class="browse-btn" @click='useRouter1.push("/ticket")'> 浏览活动 </button>
          </div>
          <div v-else class="tickets-list">
            <div v-for="item in val3" :key="item.id" class="ticket-card" :class="zz1(item.status).class" @click="zz2(item.activityId)">
              <div class="ticket-punch left" />
              <div class="ticket-left">
                <div class="ticket-status-badge" :class="zz1(item.status).class">{{ zz1(item.status).label }}</div>
                <div class="ticket-title">{{ item.activityName }}</div>
                <div class="ticket-subtitle">{{ item.sessionName }}</div>
              </div>
              <div class="ticket-divider">
                <div class="divider-line" />
              </div>
              <div class="ticket-right" @click="zz3(item.ticketCode, $event)">
                <div class="ticket-code-label">票码</div>
                <div class="ticket-code">{{ item.ticketCode }}</div>
                <div class="ticket-copy-hint">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
                    <path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1" />
                  </svg>
                   点击复制 
                </div>
              </div>
              <div class="ticket-punch right" />
            </div>
          </div>
        </template>
      </div>
    </main>
    <PageFooter />
  </div>
</template>

<style scoped src="@/styles/pages/MyTicketsPage.css"></style>
