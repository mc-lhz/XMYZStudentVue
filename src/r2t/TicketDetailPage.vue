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

<style scoped src="@/styles/pages/TicketDetailPage.css"></style>
