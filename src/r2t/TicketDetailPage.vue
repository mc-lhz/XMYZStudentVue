import { withDirectives, directiveUm, inject, onMounted, ref, useRouter, useToast, useUserStore } from "@/shared/runtime";
<script setup>
import { PageBreadcrumb } from "@/components/PageBreadcrumb.vue";
import { PageFooter } from "@/components/PageFooter.vue";
import { PageHeader } from "@/components/PageHeader.vue";


import { getTicketActivitiesById } from "@/api/ticket";
import { getTicketsMyActivityById } from "@/api/ticket";
import { grabTickets } from "@/api/ticket";







const val2 = inject();
const useRouter1 = useRouter();
const useUserStore1 = useUserStore();
const useToast1 = useToast();
const val3 = applyDirectives(()=>Number(val2.params.id));
const refVal = ref(true);
const refVal2 = ref(null);
const refVal3 = ref([]);
const refVal4 = ref(false);
const refVal5 = ref(null);
const refVal6 = ref(false);
const refVal7 = ref({});
const refVal8 = ref(false);
const refVal9 = ref("");
const refVal10 = ref({});
let val4 = null;
const val5 = applyDirectives(()=>refVal2.value?.config?.require_campus_binding ?? false);
const val6 = applyDirectives(()=>useUserStore1.campusBinding?.isBound ?? false);
const val7 = applyDirectives(()=>useUserStore1.campusBinding?.isClassInfoExpired ?? false);
const val8 = applyDirectives(()=>{
    if (val5.value) {
        return val6.value && !val7.value;
    }
    return true;
});
function zz1() {
    if (refVal2.value?.config?.extra_info_fields) {
        refVal7.value = {};
        refVal2.value.config.extra_info_fields.forEach((val1)=>{
            refVal7.value[val1.name] = "";
        });
    }
}
async function zz3() {
    if (refVal5.value) {
        if (refVal2.value?.config?.require_extra_info && refVal2.value.config.extra_info_fields?.length) {
            for (const zz4 of refVal2.value.config.extra_info_fields){
                if (zz4.required && !refVal7.value[zz4.name]?.trim()) {
                    useToast1.warning(`请填写${zz4.label}`);
                    return;
                }
            }
        }
        refVal4.value = true;
        try {
            const obj = {
                sessionId: refVal5.value.id
            };
            if (refVal2.value?.config?.require_extra_info) {
                obj.userInfo = {
                    ...refVal7.value
                };
            }
            const val1 = await grabTickets(obj);
            if (val1.data.code === 200 && val1.data.data.success) {
                refVal6.value = false;
                refVal9.value = val1.data.data.ticketCode || "";
                refVal8.value = true;
                const myActivityTickets = await getTicketsMyActivityById(val3.value);
                if (myActivityTickets.data.code === 200) {
                    refVal3.value = myActivityTickets.data.data.tickets;
                }
                const ticketActivity = await getTicketActivitiesById(val3.value);
                if (ticketActivity.data.code === 200) {
                    refVal2.value = ticketActivity.data.data;
                }
            } else {
                useToast1.error(val1.data.data?.message || val1.data.message || "抢票失败");
            }
        } catch  {
            useToast1.error("抢票失败，请重试");
        } finally{
            refVal4.value = false;
        }
    }
}
function zz5() {
    refVal6.value = false;
    refVal5.value = null;
    zz1();
}
function zz6() {
    refVal8.value = false;
    refVal9.value = "";
}
function zz7() {
    useRouter1.push("/ticket/my");
}
function zz8() {
    useRouter1.push("/profile");
}
function zz9(label) {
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
function zz10(val1) {
    if (val1.status === "cancelled") {
        return {
            label: "已取消",
            class: "session-cancelled"
        };
    }
    if (val1.status === "ended") {
        return {
            label: "已结束",
            class: "session-ended"
        };
    }
    if (val1.status === "waiting") {
        return {
            label: "未开始",
            class: "session-waiting"
        };
    }
    if (val1.availableTickets <= 0) {
        return {
            label: "已售罄",
            class: "session-soldout"
        };
    }
    return {
        label: "抢票中",
        class: "session-active"
    };
}
function zz11(val1) {
    return new Date(val1).toLocaleString("zh-CN", {
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
        hour: "2-digit",
        minute: "2-digit"
    });
}
function zz12(startTime) {
    const time = new Date().getTime();
    const val10 = new Date(startTime).getTime() - time;
    if (val10 <= 0) {
        return "";
    }
    const val11 = Math.floor(val10 / (1000 * 60 * 60 * 24));
    const val12 = Math.floor(val10 % (1000 * 60 * 60 * 24) / (1000 * 60 * 60));
    const val13 = Math.floor(val10 % (1000 * 60 * 60) / (1000 * 60));
    const val14 = Math.floor(val10 % (1000 * 60) / 1000);
    if (val11 > 0) {
        return `${val11}天${val12}小时后开始`;
    }
    if (val12 > 0) {
        return `${val12}小时${val13}分钟后开始`;
    }
    if (val13 > 0) {
        return `${val13}分${val14}秒后开始`;
    }
    return `${val14}秒后开始`;
}
function zz13() {
    if (!refVal2.value?.sessions) {
        return;
    }
    const obj = {};
    refVal2.value.sessions.forEach((val1)=>{
        if (val1.status === "waiting") {
            obj[val1.id] = zz12(val1.startTime);
        }
    });
    refVal10.value = obj;
}
function zz14(val1) {
    return refVal3.value.some((val9)=>val9.sessionId === val1 && val9.status !== "cancelled");
}
directiveUm(()=>{
    if (val4) {
        clearInterval(val4);
    }
});
async function zz0() {
    try {
        const [val1, val9] = await Promise.all([
            getTicketActivitiesById(val3.value),
            getTicketsMyActivityById(val3.value)
        ]);
        if (val1.data.code === 200) {
            refVal2.value = val1.data.data;
            zz1();
            if (refVal2.value?.config?.require_campus_binding) {
                await useUserStore1.fetchCampusBinding();
            }
        } else {
            useToast1.error(val1.data.message || "获取活动详情失败");
            useRouter1.push("/ticket");
        }
        if (val9.data.code === 200) {
            refVal3.value = val9.data.data.tickets;
        }
    } catch  {
        useToast1.error("获取活动详情失败");
        useRouter1.push("/ticket");
    } finally{
        refVal.value = false;
    }
}
function zz2(val1) {
    if (!val1.canGrab) {
        if (val1.status === "waiting") {
            useToast1.info("该场次尚未开始抢票");
        } else if (val1.status === "ended") {
            useToast1.info("该场次已结束");
        } else if (val1.availableTickets <= 0) {
            useToast1.info("该场次票已售罄");
        }
        return;
    }
    if (refVal3.value.find((val10)=>val10.sessionId === val1.id && val10.status !== "cancelled")) {
        useToast1.warning("您已有该场次的票据");
        return;
    }
    const val9 = refVal2.value?.config?.max_tickets_per_user || 1;
    if (refVal3.value.filter((val10)=>val10.status !== "cancelled").length >= val9) {
        useToast1.warning(`每人最多抢 ${val9} 张票`);
        return;
    }
    if (refVal2.value?.config?.require_campus_binding) {
        if (!useUserStore1.campusBinding?.isBound) {
            useToast1.warning("该活动需要绑定校园网账号");
            return;
        }
        if (useUserStore1.campusBinding?.isClassInfoExpired) {
            useToast1.warning("校园网账号需要更新，请重新绑定");
            return;
        }
    }
    refVal5.value = val1;
    if (refVal2.value?.config?.require_extra_info && refVal2.value.config.extra_info_fields?.length) {
        refVal6.value = true;
    } else {
        zz3();
    }
}
onMounted(()=>{
    zz0();
    val4 = setInterval(zz13, 1000);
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
        <div v-if="refVal" class="loading-container">
          <div class="loading-spinner" />
          <p>加载中...</p>
        </div>
        <template v-else-if="refVal2">
          <div class="activity-header">
            <div v-if="refVal2.imageUrl" class="activity-cover">
              <img :src="refVal2.imageUrl" :alt="refVal2.name" />
            </div>
            <div class="activity-info">
              <div class="activity-title-row">
                <h1 class="activity-title">{{ refVal2.name }}</h1>
                <span class="status-tag" :class="zz9(refVal2.status).class">{{ zz9(refVal2.status).label }}</span>
              </div>
              <p v-if="refVal2.description" class="activity-desc">{{ refVal2.description }}</p>
              <div class="activity-meta">
                <span v-if="refVal2.config.require_campus_binding" class="meta-tag campus">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
                    <path d="M6 12v5c3 3 9 3 12 0v-5" />
                  </svg>
                   需绑定校园网 
                </span>
                <span v-if="refVal2.config.require_approval" class="meta-tag approval">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M9 12l2 2 4-4" />
                    <circle cx="12" cy="12" r="10" />
                  </svg>
                   需审核 
                </span>
                <span class="meta-tag limit">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M15 5v2m0 4v2m0 4v2M5 5a2 2 0 00-2 2v3a2 2 0 110 4v3a2 2 0 002 2h14a2 2 0 002-2v-3a2 2 0 110-4V7a2 2 0 00-2-2H5z" />
                  </svg>
                   每人限 {{ refVal2.config.max_tickets_per_user }} 张 
                </span>
              </div>
            </div>
          </div>
          <div v-if="val5 &amp;&amp; !val6" class="campus-notice">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
              <path d="M6 12v5c3 3 9 3 12 0v-5" />
            </svg>
            <span>该活动需要绑定校园网账号</span>
            <button class="notice-btn" @click="zz8">前往绑定</button>
          </div>
          <div v-else-if="val5 &amp;&amp; val7" class="campus-notice warning">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
              <line x1="12" y1="9" x2="12" y2="13" />
              <line x1="12" y1="17" x2="12.01" y2="17" />
            </svg>
            <span>校园网账号需要更新，请重新绑定以更新高二分班信息</span>
            <button class="notice-btn" @click="zz8">前往更新</button>
          </div>
          <div v-if="refVal3.length > 0" class="my-tickets-notice" @click="zz7">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M15 5v2m0 4v2m0 4v2M5 5a2 2 0 00-2 2v3a2 2 0 110 4v3a2 2 0 002 2h14a2 2 0 002-2v-3a2 2 0 110-4V7a2 2 0 00-2-2H5z" />
            </svg>
            <span>您已有 {{ refVal3.length }} 张票据</span>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </div>
          <section class="sessions-section">
            <h2 class="section-title">场次列表</h2>
            <div v-if="refVal2.sessions.length === 0" class="empty-sessions">
              <p>暂无场次信息</p>
            </div>
            <div v-else class="sessions-list">
              <div v-for="item in refVal2.sessions" :key="item.id" class="session-card" :class='{ "session-disabled": !item.canGrab, "session-has-ticket": zz14(item.id) }'>
                <div class="session-main">
                  <div class="session-info">
                    <h3 class="session-name">{{ item.name }}</h3>
                    <p v-if="item.description" class="session-desc">{{ item.description }}</p>
                    <div class="session-time">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <circle cx="12" cy="12" r="10" />
                        <polyline points="12 6 12 12 16 14" />
                      </svg>
                      {{ zz11(item.startTime) }} - {{ zz11(item.endTime) }}
                    </div>
                  </div>
                  <div class="session-stats">
                    <div class="tickets-count">
                      <span class="available">{{ item.availableTickets }}</span>
                      <span class="divider">/</span>
                      <span class="total">{{ item.totalTickets }}</span>
                    </div>
                    <div class="tickets-label">剩余/总数</div>
                  </div>
                </div>
                <div class="session-footer">
                  <span class="session-status" :class="zz10(item).class">{{ zz10(item).label }}</span>
                  <span v-if='item.status === "waiting" &amp;&amp; refVal10[item.id]' class="countdown">{{ refVal10[item.id] }}</span>
                  <span v-else-if="zz14(item.id)" class="has-ticket-hint"> 已抢到 </span>
                  <button v-if="item.canGrab &amp;&amp; !zz14(item.id)" class="grab-btn" :disabled="refVal4 || !val8" @click="zz2(item)"> 立即抢票 </button>
                </div>
              </div>
            </div>
          </section>
        </template>
      </div>
    </main>
    <PageFooter />
    <Transition name="modal-fade">
      <template v-slot:default>
        <div v-if="refVal6" class="modal-overlay" @click="zz5">
          <Transition name="modal-scale">
            <template v-slot:default>
              <div v-if="refVal6" class="modal-content grab-modal" @click.stop>
                <h3 class="modal-title">填写信息</h3>
                <p class="modal-subtitle">请填写以下信息完成抢票</p>
                <div class="grab-form">
                  <div v-for="item in refVal2?.config?.extra_info_fields" :key="item.name" class="form-group">
                    <label class="form-label">
                      {{ item.label }}
                      <span v-if="item.required" class="required">*</span>
                    </label>
                    <textarea v-if="item.type === 'textarea'" class="form-textarea" :placeholder="`请输入${item.label}`" rows="3" v-model="refVal7[item.name]" />
                    <input v-else :type='item.type === "phone" ? "tel" : item.type' class="form-input" :placeholder="`请输入${item.label}`" v-model="refVal7[item.name]" />
                  </div>
                </div>
                <div class="modal-actions">
                  <button class="modal-btn cancel" @click="zz5" :disabled="refVal4">取消</button>
                  <button class="modal-btn confirm" @click="zz3" :disabled="refVal4">{{ refVal4 ? "抢票中..." : "确认抢票" }}</button>
                </div>
              </div>
            </template>
          </Transition>
        </div>
      </template>
    </Transition>
    <Transition name="modal-fade">
      <template v-slot:default>
        <div v-if="refVal8" class="modal-overlay" @click="zz6">
          <Transition name="modal-scale">
            <template v-slot:default>
              <div v-if="refVal8" class="modal-content success-modal" @click.stop>
                <div class="success-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                    <polyline points="22 4 12 14.01 9 11.01" />
                  </svg>
                </div>
                <h3 class="modal-title">抢票成功</h3>
                <p class="ticket-code-label">您的票据码</p>
                <div class="ticket-code">{{ refVal9 }}</div>
                <p class="ticket-code-hint">{{ refVal2?.config?.require_approval ? "请等待管理员审核后方可使用" : "请妥善保管您的票据码" }}</p>
                <div class="modal-actions">
                  <button class="modal-btn secondary" @click="zz6">继续浏览</button>
                  <button class="modal-btn confirm" @click="zz7">查看票据</button>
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
 * Source : assets/TicketDetailPage-a22fh2xJ.css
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
  padding: var(--spacing-md) 10px;
}
.content-container {
  max-width: 800px;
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
  animation: spin-46c2a0c4 .8s linear infinite;
  margin-bottom: var(--spacing-md);
}
/* ── 动画关键帧 @keyframes ── */
@keyframes spin-46c2a0c4 {
  to {
    transform: rotate(360deg);
  }
}
.activity-header {
  background: var(--color-card);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  overflow: hidden;
  margin-bottom: var(--spacing-md);
}
.activity-cover {
  width: 100%;
  height: 200px;
}
.activity-cover img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.activity-info {
  padding: var(--spacing-md);
}
.activity-title-row {
  display: flex;
  align-items: flex-start;
  gap: var(--spacing-sm);
  margin-bottom: var(--spacing-sm);
}
.activity-title {
  flex: 1;
  font-size: var(--text-xl);
  font-weight: var(--font-bold);
  line-height: var(--leading-tight);
}
.status-tag {
  flex-shrink: 0;
  padding: 4px 8px;
  font-size: var(--text-xs);
  font-weight: var(--font-semibold);
  border-radius: var(--radius-sm);
  color: #fff;
}
.status-tag.status-active {
  background: var(--color-success);
}
.status-tag.status-published {
  background: var(--color-info);
}
.status-tag.status-ended {
  background: var(--color-text-secondary);
}
.status-tag.status-cancelled {
  background: var(--color-error);
}
.activity-desc {
  font-size: var(--text-sm);
  color: var(--color-text-secondary);
  line-height: var(--leading-relaxed);
  margin-bottom: var(--spacing-md);
}
.activity-meta {
  display: flex;
  flex-wrap: wrap;
  gap: var(--spacing-sm);
}
.meta-tag {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 4px 8px;
  font-size: var(--text-xs);
  border-radius: var(--radius-sm);
}
.meta-tag svg {
  width: 12px;
  height: 12px;
}
.meta-tag.campus {
  background: #06b6d41a;
  color: var(--color-secondary);
}
.meta-tag.approval {
  background: var(--color-warning-bg);
  color: var(--color-warning);
}
.meta-tag.limit {
  background: var(--color-primary-bg);
  color: var(--color-primary);
}
.my-tickets-notice {
  display: flex;
  align-items: center;
  gap: var(--spacing-sm);
  padding: var(--spacing-md);
  background: var(--color-success-bg);
  border: 1px solid var(--color-success);
  border-radius: var(--radius-lg);
  margin-bottom: var(--spacing-md);
  color: var(--color-success);
  cursor: pointer;
  transition: all var(--transition-fast);
}
.my-tickets-notice:hover {
  background: var(--color-success);
  color: #fff;
}
.campus-notice {
  display: flex;
  align-items: center;
  gap: var(--spacing-sm);
  padding: var(--spacing-sm) var(--spacing-md);
  background: var(--color-card);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  margin-bottom: var(--spacing-md);
  font-size: var(--text-sm);
  color: var(--color-text-secondary);
}
.campus-notice svg {
  width: 16px;
  height: 16px;
  flex-shrink: 0;
  color: var(--color-secondary);
}
.campus-notice.warning svg {
  color: var(--color-warning);
}
.campus-notice span {
  flex: 1;
}
.campus-notice .notice-btn {
  padding: var(--spacing-xs) var(--spacing-sm);
  font-size: var(--text-xs);
  font-weight: var(--font-medium);
  color: var(--color-primary);
  background: transparent;
  border: 1px solid var(--color-primary);
  border-radius: var(--radius-md);
  cursor: pointer;
  transition: all var(--transition-fast);
  flex-shrink: 0;
  white-space: nowrap;
}
.campus-notice .notice-btn:hover {
  background: var(--color-primary);
  color: #fff;
}
.my-tickets-notice svg {
  width: 20px;
  height: 20px;
  flex-shrink: 0;
}
.my-tickets-notice span {
  flex: 1;
  font-size: var(--text-sm);
  font-weight: var(--font-medium);
}
.sessions-section {
  margin-bottom: var(--spacing-lg);
}
.section-title {
  font-size: var(--text-base);
  font-weight: var(--font-semibold);
  margin-bottom: var(--spacing-md);
  padding: 0 var(--spacing-xs);
}
.empty-sessions {
  padding: var(--spacing-xl);
  text-align: center;
  color: var(--color-text-secondary);
  background: var(--color-card);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
}
.sessions-list {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-md);
}
.session-card {
  background: var(--color-card);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  overflow: hidden;
  transition: all var(--transition-fast);
}
.session-card:not(.session-disabled):hover {
  border-color: var(--color-primary);
  box-shadow: var(--shadow-md);
}
.session-card.session-disabled {
  opacity: .7;
}
.session-card.session-has-ticket {
  border-color: var(--color-success);
  background: var(--color-success-bg);
}
.session-main {
  display: flex;
  padding: var(--spacing-md);
  gap: var(--spacing-md);
}
.session-info {
  flex: 1;
  min-width: 0;
}
.session-name {
  font-size: var(--text-base);
  font-weight: var(--font-semibold);
  margin-bottom: var(--spacing-xs);
}
.session-desc {
  font-size: var(--text-sm);
  color: var(--color-text-secondary);
  margin-bottom: var(--spacing-xs);
}
.session-time {
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: var(--text-xs);
  color: var(--color-text-placeholder);
}
.session-time svg {
  width: 12px;
  height: 12px;
}
.session-stats {
  flex-shrink: 0;
  text-align: center;
}
.tickets-count {
  font-size: var(--text-lg);
  font-weight: var(--font-bold);
}
.tickets-count .available {
  color: var(--color-primary);
}
.tickets-count .divider {
  color: var(--color-text-placeholder);
  margin: 0 2px;
}
.tickets-count .total {
  color: var(--color-text-secondary);
}
.tickets-label {
  font-size: var(--text-xs);
  color: var(--color-text-placeholder);
}
.session-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: var(--spacing-sm) var(--spacing-md);
  background: var(--color-bg);
  border-top: 1px solid var(--color-border);
}
.session-status {
  font-size: var(--text-xs);
  font-weight: var(--font-medium);
  padding: 2px 8px;
  border-radius: var(--radius-sm);
}
.session-status.session-active {
  background: var(--color-success-bg);
  color: var(--color-success);
}
.session-status.session-waiting {
  background: var(--color-info-bg);
  color: var(--color-info);
}
.session-status.session-ended {
  background: var(--color-border);
  color: var(--color-text-secondary);
}
.session-status.session-soldout {
  background: var(--color-error-bg);
  color: var(--color-error);
}
.session-status.session-cancelled {
  background: var(--color-border);
  color: var(--color-text-placeholder);
}
.countdown {
  font-size: var(--text-xs);
  color: var(--color-info);
  font-weight: var(--font-medium);
}
.has-ticket-hint {
  font-size: var(--text-xs);
  color: var(--color-success);
  font-weight: var(--font-medium);
}
.grab-btn {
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
.grab-btn:hover:not(:disabled) {
  background: var(--color-primary-dark);
}
.grab-btn:disabled {
  opacity: .6;
  cursor: not-allowed;
}
.modal-overlay {
  position: fixed;
  inset: 0;
  background: #00000080;
  -webkit-backdrop-filter: blur(4px);
  backdrop-filter: blur(4px);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  padding: var(--spacing-md);
}
.modal-content {
  background: var(--color-card);
  border-radius: var(--radius-xl);
  padding: var(--spacing-xl);
  max-width: 400px;
  width: 100%;
  box-shadow: var(--shadow-xl);
}
.modal-title {
  font-size: var(--text-lg);
  font-weight: var(--font-bold);
  text-align: center;
  margin-bottom: var(--spacing-xs);
}
.modal-subtitle {
  font-size: var(--text-sm);
  color: var(--color-text-secondary);
  text-align: center;
  margin-bottom: var(--spacing-lg);
}
.grab-form {
  margin-bottom: var(--spacing-lg);
}
.form-group {
  margin-bottom: var(--spacing-md);
}
.form-label {
  display: block;
  font-size: var(--text-sm);
  font-weight: var(--font-medium);
  color: var(--color-text-secondary);
  margin-bottom: var(--spacing-xs);
}
.form-label .required {
  color: var(--color-error);
  margin-left: 2px;
}
.form-input,
.form-textarea {
  width: 100%;
  padding: var(--spacing-sm) var(--spacing-md);
  font-size: var(--text-sm);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  background: var(--color-bg);
  color: var(--color-text);
  outline: none;
  transition: all var(--transition-fast);
}
.form-input:focus,
.form-textarea:focus {
  border-color: var(--color-primary);
  box-shadow: 0 0 0 3px var(--color-primary-bg);
}
.form-textarea {
  resize: none;
  line-height: var(--leading-relaxed);
}
.success-modal {
  text-align: center;
}
.success-icon {
  width: 64px;
  height: 64px;
  margin: 0 auto var(--spacing-md);
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--color-success-bg);
  color: var(--color-success);
  border-radius: 50%;
}
.success-icon svg {
  width: 32px;
  height: 32px;
}
.ticket-code-label {
  font-size: var(--text-sm);
  color: var(--color-text-secondary);
  margin-bottom: var(--spacing-xs);
}
.ticket-code {
  font-size: var(--text-3xl);
  font-weight: var(--font-bold);
  font-family: var(--font-family-mono);
  color: var(--color-primary);
  letter-spacing: 4px;
  margin-bottom: var(--spacing-sm);
}
.ticket-code-hint {
  font-size: var(--text-xs);
  color: var(--color-text-placeholder);
  margin-bottom: var(--spacing-lg);
}
.modal-actions {
  display: flex;
  gap: var(--spacing-sm);
}
.modal-btn {
  flex: 1;
  padding: var(--spacing-sm) var(--spacing-md);
  border-radius: var(--radius-md);
  font-size: var(--text-sm);
  font-weight: var(--font-medium);
  cursor: pointer;
  transition: all var(--transition-fast);
}
.modal-btn:disabled {
  opacity: .6;
  cursor: not-allowed;
}
.modal-btn.cancel {
  background: var(--color-border);
  border: none;
  color: var(--color-text);
}
.modal-btn.cancel:hover:not(:disabled) {
  background: var(--color-text-placeholder);
}
.modal-btn.secondary {
  background: var(--color-border);
  border: none;
  color: var(--color-text);
}
.modal-btn.secondary:hover:not(:disabled) {
  background: var(--color-text-placeholder);
}
.modal-btn.confirm {
  background: var(--color-primary);
  border: none;
  color: #fff;
}
.modal-btn.confirm:hover:not(:disabled) {
  background: var(--color-primary-dark);
}
.modal-fade-enter-active,
.modal-fade-leave-active {
  transition: opacity var(--transition-normal);
}
.modal-fade-enter-from,
.modal-fade-leave-to {
  opacity: 0;
}
.modal-scale-enter-active,
.modal-scale-leave-active {
  transition: all var(--transition-normal);
}
.modal-scale-enter-from,
.modal-scale-leave-to {
  opacity: 0;
  transform: scale(.9);
}
/* ── 媒体查询 @media ── */
@media (min-width: 1024px) {
  .breadcrumb-wrapper {
    display: block;
  }
  .page-content {
    padding: var(--spacing-xl);
  }
  .content-container {
    max-width: 900px;
  }
  .activity-cover {
    height: 280px;
  }
  .activity-info {
    padding: var(--spacing-lg);
  }
  .activity-title {
    font-size: var(--text-2xl);
  }
  .session-main {
    padding: var(--spacing-lg);
  }
  .session-footer {
    padding: var(--spacing-md) var(--spacing-lg);
  }
}
</style>
