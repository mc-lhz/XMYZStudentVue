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
          <div v-if="refVal2.length === 0" class="empty-container"><div class="empty-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg></div><h2>暂无活动</h2><p>当前筛选条件下没有活动</p></div>
          <template v-else>
            <div class="activities-list" :class='{ "is-loading": refVal8 }'>
              <div v-for="item in refVal2" :key="item.id" class="activity-card" @click="zz4(item.id)">
                <div class="activity-cover">
                  <img v-if="item.imageUrl" :src="item.imageUrl" :alt="item.name" class="cover-image" />
                  <div v-else class="cover-placeholder"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg></div>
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

<style scoped>
/*!
 * Smart-restored (UTF-8 decoded) CSS — annotated
 * Source : assets/TicketPage-B1h3C9yL.css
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
  padding: var(--spacing-sm) var(--spacing-sm);
}
.content-container {
  max-width: 800px;
  margin: 0 auto;
}
.page-title {
  font-size: var(--text-2xl);
  font-weight: var(--font-bold);
  margin-bottom: var(--spacing-lg);
}
.desktop-only {
  display: none;
}
.section-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: var(--spacing-sm);
}
.filter-tabs {
  display: flex;
  gap: var(--spacing-xs);
}
.filter-tab {
  padding: 6px 12px;
  font-size: var(--text-xs);
  font-weight: var(--font-medium);
  color: var(--color-text-secondary);
  background: transparent;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-full);
  cursor: pointer;
  transition: all var(--transition-fast);
}
.filter-tab:hover {
  border-color: var(--color-primary);
  color: var(--color-primary);
}
.filter-tab.active {
  background: var(--color-primary);
  border-color: var(--color-primary);
  color: #fff;
}
.my-tickets-btn {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 6px 12px;
  font-size: var(--text-xs);
  font-weight: var(--font-medium);
  color: var(--color-primary);
  background: var(--color-primary-bg);
  border: none;
  border-radius: var(--radius-full);
  cursor: pointer;
  transition: all var(--transition-fast);
}
.my-tickets-btn:hover {
  background: var(--color-primary);
  color: #fff;
}
.my-tickets-btn:active {
  transform: scale(.96);
}
.my-tickets-btn svg {
  width: 14px;
  height: 14px;
}
.login-prompt {
  text-align: center;
  padding: var(--spacing-2xl) var(--spacing-md);
}
.prompt-icon {
  width: 80px;
  height: 80px;
  margin: 0 auto var(--spacing-lg);
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--color-primary-bg);
  color: var(--color-primary);
  border-radius: var(--radius-xl);
}
.prompt-icon svg {
  width: 40px;
  height: 40px;
}
.login-prompt h2 {
  font-size: var(--text-lg);
  font-weight: var(--font-bold);
  margin-bottom: var(--spacing-sm);
}
.login-prompt p {
  font-size: var(--text-sm);
  color: var(--color-text-secondary);
  margin-bottom: var(--spacing-lg);
}
.login-btn {
  padding: var(--spacing-sm) var(--spacing-xl);
  font-size: var(--text-sm);
  font-weight: var(--font-medium);
  color: #fff;
  background: var(--color-primary);
  border: none;
  border-radius: var(--radius-full);
  cursor: pointer;
  transition: all var(--transition-fast);
}
.login-btn:hover {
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
  animation: spin-20f626b3 .8s linear infinite;
  margin-bottom: var(--spacing-md);
}
/* ── 动画关键帧 @keyframes ── */
@keyframes spin-20f626b3 {
  to {
    transform: rotate(360deg);
  }
}
.empty-container {
  text-align: center;
  padding: var(--spacing-2xl) var(--spacing-md);
}
.empty-icon {
  width: 80px;
  height: 80px;
  margin: 0 auto var(--spacing-lg);
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--color-border);
  color: var(--color-text-secondary);
  border-radius: var(--radius-xl);
}
.empty-icon svg {
  width: 40px;
  height: 40px;
}
.empty-container h2 {
  font-size: var(--text-lg);
  font-weight: var(--font-bold);
  margin-bottom: var(--spacing-sm);
}
.empty-container p {
  font-size: var(--text-sm);
  color: var(--color-text-secondary);
}
.activities-list {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-md);
  transition: opacity var(--transition-fast);
}
.activities-list.is-loading {
  opacity: .5;
  pointer-events: none;
}
.activity-card {
  display: flex;
  flex-direction: column;
  background: var(--color-card);
  border-radius: var(--radius-xl);
  overflow: hidden;
  cursor: pointer;
  transition: all var(--transition-fast);
  box-shadow: 0 2px 8px #0000000a;
}
.activity-card:hover {
  box-shadow: 0 4px 16px #00000014;
  transform: translateY(-2px);
}
.activity-card:active {
  transform: translateY(0);
}
.activity-cover {
  position: relative;
  width: 100%;
  height: 140px;
  flex-shrink: 0;
}
.cover-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.cover-placeholder {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  background:
    linear-gradient(
      135deg,
      var(--color-border) 0%,
      var(--color-bg) 100%);
  color: var(--color-text-placeholder);
}
.cover-placeholder svg {
  width: 40px;
  height: 40px;
}
.status-badge {
  position: absolute;
  top: var(--spacing-sm);
  left: var(--spacing-sm);
  padding: 4px 10px;
  font-size: var(--text-xs);
  font-weight: var(--font-semibold);
  border-radius: var(--radius-full);
  color: #fff;
  -webkit-backdrop-filter: blur(4px);
  backdrop-filter: blur(4px);
}
.status-badge.status-active {
  background: #22c55ee6;
}
.status-badge.status-published {
  background: #3b82f6e6;
}
.status-badge.status-ended {
  background: #6b7280e6;
}
.status-badge.status-cancelled {
  background: #ef4444e6;
}
.activity-info {
  flex: 1;
  padding: var(--spacing-md);
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: var(--spacing-xs);
}
.activity-name {
  font-size: var(--text-base);
  font-weight: var(--font-semibold);
  line-height: 1.4;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.activity-desc {
  font-size: var(--text-sm);
  color: var(--color-text-secondary);
  line-height: 1.5;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.activity-meta {
  display: flex;
  align-items: center;
  gap: var(--spacing-xs);
  font-size: var(--text-sm);
  color: var(--color-text-tertiary);
  margin-top: var(--spacing-xs);
}
.meta-divider {
  color: var(--color-border);
}
.activity-arrow {
  display: none;
}
.load-more {
  display: flex;
  justify-content: center;
  padding: var(--spacing-md) 0;
}
.load-more-btn {
  padding: var(--spacing-sm) var(--spacing-xl);
  font-size: var(--text-sm);
  font-weight: var(--font-medium);
  color: var(--color-primary);
  background: var(--color-primary-bg);
  border: none;
  border-radius: var(--radius-full);
  cursor: pointer;
  transition: all var(--transition-fast);
}
.load-more-btn:hover:not(:disabled) {
  background: var(--color-primary);
  color: #fff;
}
.load-more-btn:disabled {
  opacity: .6;
  cursor: not-allowed;
}
.no-more {
  text-align: center;
  padding: var(--spacing-md);
  font-size: var(--text-sm);
  color: var(--color-text-placeholder);
}
/* ── 媒体查询 @media ── */
@media (min-width: 1024px) {
  .desktop-only {
    display: block;
  }
  .page-content {
    padding: var(--spacing-xl);
  }
  .content-container {
    max-width: 900px;
  }
  .section-header {
    margin-bottom: var(--spacing-md);
  }
  .filter-tab,
  .my-tickets-btn {
    padding: 8px 16px;
    font-size: var(--text-sm);
  }
  .my-tickets-btn svg {
    width: 16px;
    height: 16px;
  }
  .activities-list {
    gap: var(--spacing-lg);
  }
  .activity-card {
    flex-direction: row;
  }
  .activity-cover {
    width: 180px;
    height: 120px;
  }
  .activity-info {
    padding: var(--spacing-lg);
    justify-content: center;
  }
  .activity-name {
    font-size: var(--text-lg);
  }
  .activity-desc {
    font-size: var(--text-base);
  }
  .activity-meta {
    font-size: var(--text-sm);
  }
  .activity-arrow {
    display: flex;
    align-items: center;
    padding: 0 var(--spacing-lg);
    color: var(--color-text-placeholder);
  }
  .activity-arrow svg {
    width: 20px;
    height: 20px;
  }
}
</style>
