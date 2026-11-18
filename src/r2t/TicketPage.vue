import { onMounted, ref, useRouter, useToast, useUserStore, watch } from "@/shared/runtime";
<script setup>
import { PageFooter } from "@/components/PageFooter.vue";
import { PageHeader } from "@/components/PageHeader.vue";
import { getTicketActivities } from "@/api/ticket";






const useRouter1 = useRouter();
const useUserStore1 = useUserStore();
const useToast1 = useToast();
const refVal = ref(true);
const refVal2 = ref([]);
const refVal3 = ref(0);
const refVal4 = ref(1);
const refVal5 = ref(10);
const refVal6 = ref(false);
const refVal7 = ref(undefined);
const refVal8 = ref(false);
const list = [
    {
        value: undefined,
        label: "进行中"
    },
    {
        value: "all",
        label: "全部"
    },
    {
        value: "ended",
        label: "已结束"
    }
];
async function zz0(zz1 = false) {
    if (!useUserStore1.isLoggedIn) {
        refVal2.value = [];
        refVal3.value = 0;
        refVal.value = false;
        refVal6.value = false;
        return;
    }
    if (zz1) {
        refVal6.value = true;
    } else {
        refVal.value = true;
    }
    try {
        const ticketActivities = await getTicketActivities(refVal4.value, refVal5.value, refVal7.value);
        if (ticketActivities.data.code === 200) {
            if (zz1) {
                refVal2.value.push(...ticketActivities.data.data.activities);
            } else {
                refVal2.value = ticketActivities.data.data.activities;
            }
            refVal3.value = ticketActivities.data.data.total;
        } else {
            useToast1.error(ticketActivities.data.message || "获取活动列表失败");
        }
    } catch  {
        useToast1.error("获取活动列表失败");
    } finally{
        refVal.value = false;
        refVal6.value = false;
    }
}
function zz2() {
    if (refVal2.value.length < refVal3.value && !refVal6.value) {
        refVal4.value++;
        zz0(true);
    }
}
async function zz3(val1) {
    if (!(refVal7.value === val1 || refVal8.value)) {
        refVal7.value = val1;
        refVal4.value = 1;
        refVal8.value = true;
        try {
            const ticketActivities = await getTicketActivities(1, refVal5.value, val1);
            if (ticketActivities.data.code === 200) {
                refVal2.value = ticketActivities.data.data.activities;
                refVal3.value = ticketActivities.data.data.total;
            }
        } catch  {} finally{
            refVal8.value = false;
        }
    }
}
const fn = ()=>refVal2.value.length < refVal3.value;
function zz4(val1) {
    useRouter1.push(`/ticket/${val1}`);
}
function zz5() {
    useRouter1.push("/ticket/my");
}
function zz6(label) {
    return ({
        active: {
            label: "进行中",
            class: "status-active"
        },
        published: {
            label: "即将开始",
            class: "status-published"
        },
        ended: {
            label: "已结束",
            class: "status-ended"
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
function zz7(createdAt) {
    return new Date(createdAt).toLocaleDateString("zh-CN", {
        month: "long",
        day: "numeric"
    });
}
onMounted(()=>{
    zz0();
});
watch(()=>useUserStore1.isLoggedIn, (val1)=>{
    if (val1) {
        refVal4.value = 1;
        zz0();
        return;
    }
    refVal2.value = [];
    refVal3.value = 0;
    refVal4.value = 1;
    refVal.value = false;
    refVal6.value = false;
    refVal8.value = false;
});
</script>

<template>
  <div class="page-container">
    <PageHeader back-to="/" />
    <main class="page-content">
      <div class="content-container">
        <h1 class="page-title desktop-only">活动抢票</h1>
        <div v-if="useUserStore1.isLoggedIn &amp;&amp; refVal" class="loading-container">
          <div class="loading-spinner" />
          <p>加载中...</p>
        </div>
        <div v-else-if="useUserStore1.isLoggedIn" class="activities-section">
          <div class="section-header">
            <div class="filter-tabs">
              <button v-for="item in list" :key='item.value ?? "default"' class="filter-tab" :class="{ active: refVal7 === item.value }" @click="zz3(item.value)">{{ item.label }}</button>
            </div>
            <button class="my-tickets-btn" @click="zz5">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M15 5v2m0 4v2m0 4v2M5 5a2 2 0 00-2 2v3a2 2 0 110 4v3a2 2 0 002 2h14a2 2 0 002-2v-3a2 2 0 110-4V7a2 2 0 00-2-2H5z" />
              </svg>
               我的票据 
            </button>
          </div>
          <div v-if="refVal2.length === 0" class="empty-container"><div class="empty-icon" data-v-20f626b3><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" data-v-20f626b3><rect x="3" y="4" width="18" height="18" rx="2" ry="2" data-v-20f626b3></rect><line x1="16" y1="2" x2="16" y2="6" data-v-20f626b3></line><line x1="8" y1="2" x2="8" y2="6" data-v-20f626b3></line><line x1="3" y1="10" x2="21" y2="10" data-v-20f626b3></line></svg></div><h2 data-v-20f626b3>暂无活动</h2><p data-v-20f626b3>当前筛选条件下没有活动</p></div>
          <template v-else>
            <div class="activities-list" :class='{ "is-loading": refVal8 }'>
              <div v-for="item in refVal2" :key="item.id" class="activity-card" @click="zz4(item.id)">
                <div class="activity-cover">
                  <img v-if="item.imageUrl" :src="item.imageUrl" :alt="item.name" class="cover-image" />
                  <div v-else class="cover-placeholder"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" data-v-20f626b3><rect x="3" y="4" width="18" height="18" rx="2" ry="2" data-v-20f626b3></rect><line x1="16" y1="2" x2="16" y2="6" data-v-20f626b3></line><line x1="8" y1="2" x2="8" y2="6" data-v-20f626b3></line><line x1="3" y1="10" x2="21" y2="10" data-v-20f626b3></line></svg></div>
                  <span class="status-badge" :class="zz6(item.status).class">{{ zz6(item.status).label }}</span>
                </div>
                <div class="activity-info">
                  <h3 class="activity-name">{{ item.name }}</h3>
                  <p v-if="item.description" class="activity-desc">{{ item.description }}</p>
                  <div class="activity-meta">
                    <span class="meta-item">{{ item.sessionCount }} 场次</span>
                    <span class="meta-divider">·</span>
                    <span class="meta-item">{{ zz7(item.createdAt) }}</span>
                  </div>
                </div>
                <div class="activity-arrow">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <polyline points="9 18 15 12 9 6" />
                  </svg>
                </div>
              </div>
            </div>
            <div v-if="fn()" class="load-more">
              <button class="load-more-btn" :disabled="refVal6" @click="zz2">{{ refVal6 ? "加载中..." : "加载更多" }}</button>
            </div>
            <div v-else class="no-more"> 已经到底啦 </div>
          </template>
        </div>
        <div v-else class="login-prompt">
          <div class="prompt-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
              <path d="M15 5v2m0 4v2m0 4v2M5 5a2 2 0 00-2 2v3a2 2 0 110 4v3a2 2 0 002 2h14a2 2 0 002-2v-3a2 2 0 110-4V7a2 2 0 00-2-2H5z" />
            </svg>
          </div>
          <h2>登录后查看活动</h2>
          <p>登录账号即可浏览和参与校园活动抢票</p>
          <button class="login-btn" @click='useUserStore1.openLoginModal("请先登录以查看活动")'> 立即登录 </button>
        </div>
      </div>
    </main>
    <PageFooter />
  </div>
</template>

<style scoped src="@/styles/pages/TicketPage.css"></style>
