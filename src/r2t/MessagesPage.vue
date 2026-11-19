import { TransitionGroup, withDirectives, directiveUm, http, onMounted, ref, useRouter, useToast, useUserStore, watch } from "@/shared/runtime";
<script setup>
import { PageBreadcrumb } from "@/components/PageBreadcrumb.vue";
import { PageFooter } from "@/components/PageFooter.vue";
import { PageHeader } from "@/components/PageHeader.vue";











function zz0(zz1 = {}) {
    return http.get("/messages", {
        params: {
            type: zz1.type,
            isRead: zz1.isRead,
            page: zz1.page || 1,
            size: zz1.size || 20
        }
    });
}
function zz2() {
    return http.get("/messages/unread-count");
}
function zz3(val) {
    return http.put(`/messages/${val}/read`);
}
function zz4(val) {
    return http.put("/messages/read-all", null, {
        params: val ? {
            type: val
        } : undefined
    });
}
function zz5(val) {
    return http.delete(`/messages/${val}`);
}
const MessagesPageConst0 = 80;
const useRouter1 = useRouter();
const useUserStore1 = useUserStore();
const useToast1 = useToast();
const refVal = ref(true);
const refVal2 = ref(false);
const refVal3 = ref(false);
const refVal4 = ref([]);
const refVal5 = ref({
    total: 0,
    ticket: 0,
    rating: 0,
    contribution: 0,
    system: 0
});
const refVal6 = ref(1);
const refVal7 = ref(20);
const refVal8 = ref(0);
const val2 = applyDirectives(()=>refVal4.value.length < refVal8.value);
const refVal9 = ref("all");
const refVal10 = ref(false);
const refVal11 = ref(null);
const refVal12 = ref(false);
const refVal13 = ref(null);
const refVal14 = ref(null);
const refVal15 = ref(0);
const refVal16 = ref(0);
const refVal17 = ref(0);
const refVal18 = ref(false);
const list = [
    {
        value: "all",
        label: "全部"
    },
    {
        value: "ticket",
        label: "抢票"
    },
    {
        value: "rating",
        label: "社区"
    },
    {
        value: "contribution",
        label: "反馈"
    },
    {
        value: "system",
        label: "系统"
    }
];
function zz6(val1) {
    if (val1 === "all") {
        return refVal5.value.total;
    }
    return refVal5.value[val1] || 0;
}
async function zz7(zz8 = false) {
    if (zz8) {
        refVal6.value = 1;
        refVal3.value = true;
    }
    try {
        const val3 = await zz0({
            type: refVal9.value === "all" ? undefined : refVal9.value,
            page: refVal6.value,
            size: refVal7.value
        });
        if (val3.data.code === 200) {
            if (zz8 || refVal6.value === 1) {
                refVal4.value = val3.data.data.records;
            } else {
                refVal4.value.push(...val3.data.data.records);
            }
            refVal8.value = val3.data.data.total;
        } else {
            useToast1.error(val3.data.message || "获取消息失败");
        }
    } catch  {
        useToast1.error("获取消息失败");
    } finally{
        refVal.value = false;
        refVal3.value = false;
        refVal2.value = false;
    }
}
async function zz9() {
    try {
        const val1 = await zz2();
        if (val1.data.code === 200) {
            refVal5.value = val1.data.data;
        }
    } catch  {}
}
async function zz10() {
    if (!(refVal2.value || !val2.value)) {
        refVal2.value = true;
        refVal6.value++;
        await zz7();
    }
}
async function zz11(val1) {
    refVal13.value = val1;
    refVal12.value = true;
    if (!val1.isRead) {
        try {
            await zz3(val1.id);
            val1.isRead = true;
            zz9();
        } catch  {}
    }
}
function zz12() {
    refVal12.value = false;
    refVal13.value = null;
}
async function zz13() {
    if (!refVal10.value) {
        refVal10.value = true;
        try {
            const val1 = refVal9.value === "all" ? undefined : refVal9.value;
            const val3 = await zz4(val1);
            if (val3.data.code === 200) {
                useToast1.success("已全部标记为已读");
                refVal4.value.forEach((val4)=>{
                    if (refVal9.value === "all" || val4.type === refVal9.value) {
                        val4.isRead = true;
                    }
                });
                zz9();
            } else {
                useToast1.error(val3.data.message || "操作失败");
            }
        } catch  {
            useToast1.error("操作失败");
        } finally{
            refVal10.value = false;
        }
    }
}
async function zz14(val1, val3) {
    if (refVal11.value !== val1.id) {
        refVal11.value = val1.id;
        try {
            const val4 = await zz5(val1.id);
            if (val4.data.code === 200) {
                useToast1.success("删除成功");
                refVal4.value = refVal4.value.filter((val5)=>val5.id !== val1.id);
                refVal8.value--;
                if (!val1.isRead) {
                    zz9();
                }
                if (refVal13.value?.id === val1.id) {
                    zz12();
                }
            } else {
                useToast1.error(val4.data.message || "删除失败");
            }
        } catch  {
            useToast1.error("删除失败");
        } finally{
            refVal11.value = null;
        }
    }
}
function zz15(val1) {
    zz12();
    if (val1.ratingItemId) {
        useRouter1.push(`/community/item/${val1.ratingItemId}`);
        return;
    }
    if (!(!val1.targetType || !val1.targetId)) {
        switch(val1.targetType){
            case "ticket":
                useRouter1.push("/ticket/my");
                break;
            case "activity":
                useRouter1.push(`/ticket/${val1.targetId}`);
                break;
            case "comment":
                useRouter1.push("/community");
                break;
            case "contribution":
                useRouter1.push("/community/contributions");
                break;
        }
    }
}
function zz16(type) {
    switch(type){
        case "ticket":
            return "ticket";
        case "rating":
            return "star";
        case "contribution":
            return "edit";
        case "system":
            return "bell";
        default:
            return "bell";
    }
}
function zz17(type) {
    return `type-${type}`;
}
function zz19(val1, val3) {
    if (refVal14.value !== val3) {
        return;
    }
    const val4 = val1.touches[0];
    if (!val4) {
        return;
    }
    const val5 = refVal16.value - val4.clientX;
    if (!(Math.abs(val4.clientY - refVal17.value) > Math.abs(val5) && !refVal18.value)) {
        refVal18.value = true;
        if (val5 > 0) {
            refVal15.value = Math.min(val5, MessagesPageConst0 + 20);
            val1.preventDefault();
        } else {
            refVal15.value = Math.max(val5 * 0.3, -20);
        }
    }
}
function zz21() {
    refVal15.value = 0;
    refVal14.value = null;
    refVal18.value = false;
}
function zz22(val1) {
    zz21();
    zz14(val1);
}
function zz23(val1) {
    if (refVal14.value === val1.id && refVal15.value > 10) {
        zz21();
        return;
    }
    zz11(val1);
}
function zz24(val1) {
    if (refVal14.value && refVal15.value > 0) {
        if (!val1.target.closest(".message-item")) {
            zz21();
        }
    }
}
function zz25(createdAt) {
    const date = new Date(createdAt);
    const val3 = new Date().getTime() - date.getTime();
    const val4 = Math.floor(val3 / 60000);
    const val5 = Math.floor(val3 / 3600000);
    const val6 = Math.floor(val3 / 86400000);
    if (val4 < 1) {
        return "刚刚";
    }
    if (val4 < 60) {
        return `${val4}分钟前`;
    }
    if (val5 < 24) {
        return `${val5}小时前`;
    }
    if (val6 < 7) {
        return `${val6}天前`;
    }
    return date.toLocaleDateString("zh-CN", {
        month: "2-digit",
        day: "2-digit"
    });
}
watch(refVal9, ()=>{
    refVal4.value = [];
    refVal.value = true;
    zz7(true);
});
onMounted(async ()=>{
    document.addEventListener("click", zz24);
    if (!useUserStore1.isLoggedIn) {
        useToast1.error("请先登录");
        useRouter1.push("/");
        return;
    }
    await Promise.all([
        zz7(),
        zz9()
    ]);
});
directiveUm(()=>{
    document.removeEventListener("click", zz24);
});
function zz18(val1, val3) {
    if (refVal14.value && refVal14.value !== val3) {
        zz21();
    }
    const val4 = val1.touches[0];
    if (val4) {
        refVal16.value = val4.clientX;
        refVal17.value = val4.clientY;
        refVal14.value = val3;
        refVal18.value = false;
    }
}
function zz20(val1) {
    if (refVal14.value === val1) {
        if (refVal15.value >= MessagesPageConst0) {
            refVal15.value = MessagesPageConst0;
        } else {
            zz21();
        }
    }
}
</script>

<template>
  <div class="messages-page">
    <PageHeader back-to="/profile" />
    <main class="page-content">
      <div class="content-container">
        <div class="breadcrumb-wrapper">
          <PageBreadcrumb />
        </div>
        <div class="tabs-section">
          <div class="tabs-scroll">
            <button v-for="item in list" :key="item.value" class="tab-btn" :class="{ active: refVal9 === item.value }" @click="refVal9 = item.value">
              {{ item.label }}
              <span v-if="zz6(item.value) > 0" class="tab-badge">{{ zz6(item.value) > 99 ? "99+" : zz6(item.value) }}</span>
            </button>
          </div>
        </div>
        <Transition name="fade">
          <template v-slot:default>
            <div v-if="refVal5.total > 0" class="unread-bar">
              <span class="unread-text">{{ refVal5.total }} 条未读消息 </span>
              <button class="mark-all-btn" :disabled="refVal10" @click="zz13">{{ refVal10 ? "处理中..." : "全部已读" }}</button>
            </div>
          </template>
        </Transition>
        <div v-if="refVal" class="loading-container">
          <div class="loading-spinner" />
          <p>加载中...</p>
        </div>
        <div v-else-if="refVal4.length === 0" class="empty-container">
          <div class="empty-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
              <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
              <path d="M13.73 21a2 2 0 0 1-3.46 0" />
            </svg>
          </div>
          <h2>暂无消息</h2>
          <p>{{ refVal9 === "all" ? "您还没有收到任何消息" : "该类型暂无消息" }}</p>
        </div>
        <div v-else class="messages-list">
          <TransitionGroup name="message-list">
            <template v-slot:default>
              <div v-for="item in refVal4" :key="item.id" class="message-item" :class="{ deleting: refVal11 === item.id }">
                <div class="swipe-action" :style="{ opacity: refVal14 === item.id ? Math.min(refVal15 / MessagesPageConst0, 1) : 0 }" @click="zz22(item)">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <polyline points="3 6 5 6 21 6" />
                    <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                  </svg>
                  <span>删除</span>
                </div>
                <div class="message-card" :class="{ unread: !item.isRead }" :style='{ transform: refVal14 === item.id ? `translateX(-${refVal15}px)` : "translateX(0)" }' @click="zz23(item)" @touchstart="zz18($event, item.id)" @touchmove="zz19($event, item.id)" @touchend="zz20(item.id)">
                  <div v-if="!item.isRead" class="unread-indicator" />
                  <div class="message-icon" :class="zz17(item.type)">
                    <svg v-if="zz16(item.type) === 'ticket'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <path d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z" />
                      <path d="M13 5v2" />
                      <path d="M13 17v2" />
                      <path d="M13 11v2" />
                    </svg>
                    <svg v-else-if="zz16(item.type) === 'star'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                    </svg>
                    <svg v-else-if="zz16(item.type) === 'edit'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
                      <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
                    </svg>
                    <svg v-else viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
                      <path d="M13.73 21a2 2 0 0 1-3.46 0" />
                    </svg>
                  </div>
                  <div class="message-content">
                    <div class="message-header">
                      <h3 class="message-title">{{ item.title }}</h3>
                      <span class="message-time">{{ zz25(item.createdAt) }}</span>
                    </div>
                    <p class="message-text">{{ item.content }}</p>
                    <div v-if="item.originalComment" class="message-quote">
                      <span class="quote-icon">"</span>
                      <span class="quote-text">{{ item.originalComment }}</span>
                    </div>
                  </div>
                  <div class="message-arrow">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <polyline points="9 18 15 12 9 6" />
                    </svg>
                  </div>
                </div>
              </div>
            </template>
          </TransitionGroup>
          <div v-if="val2" class="load-more">
            <button class="load-more-btn" :disabled="refVal2" @click="zz10">{{ refVal2 ? "加载中..." : "加载更多" }}</button>
          </div>
          <div v-else-if="refVal4.length > 0" class="no-more"> 没有更多消息了 </div>
        </div>
      </div>
    </main>
    <PageFooter />
    <Transition name="drawer-fade">
      <template v-slot:default>
        <div v-if="refVal12" class="drawer-overlay" @click="zz12">
          <Transition name="drawer-slide">
            <template v-slot:default>
              <div v-if="refVal12 &amp;&amp; refVal13" class="drawer-content" @click.stop>
                <div class="drawer-header">
                  <div class="drawer-type" :class="zz17(refVal13.type)">{{ list.find((val4)=>val4.value === refVal13.type)?.label || "消息" }}</div>
                  <button class="drawer-close" @click="zz12">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <line x1="18" y1="6" x2="6" y2="18" />
                      <line x1="6" y1="6" x2="18" y2="18" />
                    </svg>
                  </button>
                </div>
                <h3 class="drawer-title">{{ refVal13.title }}</h3>
                <div class="drawer-time">{{ new Date(refVal13.createdAt).toLocaleString("zh-CN") }}</div>
                <div class="drawer-body">{{ refVal13.content }}</div>
                <div v-if="refVal13.originalComment" class="drawer-quote">
                  <div class="drawer-quote-label">原评论</div>
                  <div class="drawer-quote-text">"{{ refVal13.originalComment }}"</div>
                </div>
                <div class="drawer-actions">
                  <button v-if="refVal13.ratingItemId || refVal13.targetType &amp;&amp; refVal13.targetId" class="drawer-btn primary" @click="zz15(refVal13)"> 查看详情 </button>
                  <button class="drawer-btn danger" :disabled="refVal11 === refVal13.id" @click="zz14(refVal13)">{{ refVal11 === refVal13.id ? "删除中..." : "删除消息" }}</button>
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
 * Source : assets/MessagesPage-PgauVC4K.css
 * Origin : https://xmyzstudent.com/
 * Date   : 2026-07-21
 * Note   : Beautified by esbuild; \uXXXX decoded to UTF-8; section comments added.
 */
.messages-page {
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
.tabs-section {
  margin-bottom: var(--spacing-sm);
}
.tabs-scroll {
  display: flex;
  gap: 2px;
  padding: 3px;
  background: var(--color-card);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  overflow-x: auto;
  -webkit-overflow-scrolling: touch;
  scrollbar-width: none;
}
.tabs-scroll::-webkit-scrollbar {
  display: none;
}
.tab-btn {
  flex: 1;
  min-width: 56px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 4px;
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
    background-color .2s ease,
    transform .15s ease;
  white-space: nowrap;
  text-align: center;
}
.tab-btn:hover {
  color: var(--color-text);
}
.tab-btn:active {
  transform: scale(.96);
}
.tab-btn.active {
  color: var(--color-primary);
  background: var(--color-primary-bg);
}
.tab-badge {
  font-size: 10px;
  font-weight: var(--font-bold);
  min-width: 16px;
  height: 16px;
  padding: 0 4px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background: var(--color-error);
  color: #fff;
  border-radius: 8px;
  line-height: 1;
}
.tab-btn.active .tab-badge {
  background: var(--color-primary);
}
.unread-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 10px 14px;
  margin-bottom: var(--spacing-sm);
  background: var(--color-primary-bg);
  border-radius: 12px;
}
.unread-text {
  font-size: 13px;
  color: var(--color-primary);
  font-weight: 500;
}
.mark-all-btn {
  padding: 6px 14px;
  font-size: 12px;
  font-weight: 500;
  color: var(--color-primary);
  background: #fff;
  border: none;
  border-radius: 16px;
  cursor: pointer;
  transition: all .2s ease;
  box-shadow: 0 1px 3px #0000001a;
}
.mark-all-btn:hover:not(:disabled) {
  background: var(--color-primary);
  color: #fff;
}
.mark-all-btn:disabled {
  opacity: .6;
  cursor: not-allowed;
}
.fade-enter-active,
.fade-leave-active {
  transition: opacity .2s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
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
  width: 28px;
  height: 28px;
  border: 2px solid var(--color-border);
  border-top-color: var(--color-primary);
  border-radius: 50%;
  animation: spin-b730bb07 .8s linear infinite;
  margin-bottom: var(--spacing-md);
}
/* ── 动画关键帧 @keyframes ── */
@keyframes spin-b730bb07 {
  to {
    transform: rotate(360deg);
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
  border-radius: 16px;
}
.empty-icon svg {
  width: 32px;
  height: 32px;
  color: var(--color-text-placeholder);
}
.empty-container h2 {
  font-size: 16px;
  font-weight: 600;
  margin-bottom: 4px;
}
.empty-container p {
  font-size: 14px;
  color: var(--color-text-secondary);
}
.messages-list {
  display: flex;
  flex-direction: column;
  gap: 2px;
}
.message-item {
  position: relative;
  overflow: hidden;
  border-radius: 12px;
}
.message-item.deleting {
  opacity: .5;
  pointer-events: none;
}
.swipe-action {
  position: absolute;
  right: 0;
  top: 0;
  bottom: 0;
  width: 80px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 4px;
  background: var(--color-error);
  color: #fff;
  cursor: pointer;
  transition: opacity .1s ease;
}
.swipe-action svg {
  width: 20px;
  height: 20px;
}
.swipe-action span {
  font-size: 11px;
  font-weight: 500;
}
.message-card {
  position: relative;
  display: flex;
  align-items: flex-start;
  gap: 12px;
  padding: 14px 12px;
  background: var(--color-card);
  cursor: pointer;
  transition: transform .15s ease, background .15s ease;
  touch-action: pan-y;
  -webkit-user-select: none;
  user-select: none;
}
.message-card:active {
  background: var(--color-border);
}
.unread-indicator {
  position: absolute;
  left: 0;
  top: 8px;
  bottom: 8px;
  width: 3px;
  background: var(--color-primary);
  border-radius: 0 2px 2px 0;
}
.message-icon {
  width: 36px;
  height: 36px;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 10px;
}
.message-icon svg {
  width: 18px;
  height: 18px;
}
.message-icon.type-ticket {
  background: #8b5cf61a;
  color: #8b5cf6;
}
.message-icon.type-rating {
  background: #f59e0b1a;
  color: #f59e0b;
}
.message-icon.type-contribution {
  background: #06b6d41a;
  color: #06b6d4;
}
.message-icon.type-system {
  background: #6b72801a;
  color: #6b7280;
}
.message-content {
  flex: 1;
  min-width: 0;
}
.message-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
  margin-bottom: 2px;
}
.message-title {
  font-size: 14px;
  font-weight: 600;
  line-height: 1.3;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.message-card.unread .message-title {
  color: var(--color-text);
}
.message-time {
  font-size: 12px;
  color: var(--color-text-placeholder);
  white-space: nowrap;
  flex-shrink: 0;
}
.message-text {
  font-size: 13px;
  color: var(--color-text-secondary);
  line-height: 1.4;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.message-quote {
  display: flex;
  align-items: flex-start;
  gap: 4px;
  margin-top: 6px;
  padding: 5px 8px;
  background: var(--color-bg);
  border-radius: 6px;
  border-left: 2px solid var(--color-primary);
}
.quote-icon {
  font-size: 12px;
  font-weight: 700;
  color: var(--color-primary);
  line-height: 1.3;
  opacity: .5;
  flex-shrink: 0;
}
.quote-text {
  font-size: 11px;
  color: var(--color-text-secondary);
  line-height: 1.3;
  overflow: hidden;
  text-overflow: ellipsis;
  display: -webkit-box;
  -webkit-line-clamp: 1;
  -webkit-box-orient: vertical;
}
.message-arrow {
  flex-shrink: 0;
  color: var(--color-text-placeholder);
  opacity: .5;
  margin-top: 10px;
}
.message-arrow svg {
  width: 16px;
  height: 16px;
}
.load-more {
  padding: var(--spacing-lg) var(--spacing-md);
  text-align: center;
}
.load-more-btn {
  padding: 10px 24px;
  font-size: 13px;
  font-weight: 500;
  color: var(--color-text-secondary);
  background: transparent;
  border: 1px solid var(--color-border);
  border-radius: 20px;
  cursor: pointer;
  transition: all .2s ease;
}
.load-more-btn:hover:not(:disabled) {
  color: var(--color-primary);
  border-color: var(--color-primary);
}
.load-more-btn:disabled {
  opacity: .6;
  cursor: not-allowed;
}
.no-more {
  padding: var(--spacing-lg);
  text-align: center;
  font-size: 13px;
  color: var(--color-text-placeholder);
}
.message-list-enter-active,
.message-list-leave-active {
  transition: all .25s ease;
}
.message-list-enter-from {
  opacity: 0;
  transform: translateY(-8px);
}
.message-list-leave-to {
  opacity: 0;
  transform: translate(100%);
}
.message-list-move {
  transition: transform .25s ease;
}
.drawer-overlay {
  position: fixed;
  inset: 0;
  background: #00000080;
  -webkit-backdrop-filter: blur(4px);
  backdrop-filter: blur(4px);
  display: flex;
  align-items: flex-end;
  justify-content: center;
  z-index: 1000;
}
.drawer-content {
  background: var(--color-card);
  border-radius: var(--radius-xl) var(--radius-xl) 0 0;
  padding: var(--spacing-lg);
  padding-bottom: calc(var(--spacing-lg) + env(safe-area-inset-bottom, 0px));
  width: 100%;
  max-width: 500px;
  max-height: 80vh;
  overflow-y: auto;
  box-shadow: var(--shadow-xl);
}
.drawer-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: var(--spacing-md);
}
.drawer-type {
  font-size: var(--text-xs);
  font-weight: var(--font-semibold);
  padding: 4px 10px;
  border-radius: var(--radius-md);
}
.drawer-type.type-ticket {
  background: #8b5cf61a;
  color: #8b5cf6;
}
.drawer-type.type-rating {
  background: #f59e0b1a;
  color: #f59e0b;
}
.drawer-type.type-contribution {
  background: #06b6d41a;
  color: #06b6d4;
}
.drawer-type.type-system {
  background: #6b72801a;
  color: #6b7280;
}
.drawer-close {
  width: 32px;
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: transparent;
  border: none;
  color: var(--color-text-secondary);
  cursor: pointer;
  border-radius: var(--radius-md);
  transition: all var(--transition-fast);
}
.drawer-close:hover {
  background: var(--color-bg);
  color: var(--color-text);
}
.drawer-close svg {
  width: 20px;
  height: 20px;
}
.drawer-title {
  font-size: var(--text-lg);
  font-weight: var(--font-bold);
  margin-bottom: var(--spacing-xs);
  line-height: 1.4;
}
.drawer-time {
  font-size: var(--text-xs);
  color: var(--color-text-placeholder);
  margin-bottom: var(--spacing-lg);
}
.drawer-body {
  font-size: var(--text-sm);
  color: var(--color-text-secondary);
  line-height: 1.7;
  white-space: pre-wrap;
  margin-bottom: var(--spacing-md);
}
.drawer-quote {
  padding: var(--spacing-sm) var(--spacing-md);
  margin-bottom: var(--spacing-lg);
  background: var(--color-bg);
  border-radius: var(--radius-md);
  border-left: 3px solid var(--color-primary);
}
.drawer-quote-label {
  font-size: var(--text-xs);
  color: var(--color-text-placeholder);
  margin-bottom: 4px;
}
.drawer-quote-text {
  font-size: var(--text-sm);
  color: var(--color-text-secondary);
  font-style: italic;
  line-height: 1.5;
}
.drawer-actions {
  display: flex;
  gap: var(--spacing-sm);
}
.drawer-btn {
  flex: 1;
  padding: var(--spacing-sm) var(--spacing-md);
  font-size: var(--text-sm);
  font-weight: var(--font-medium);
  border: none;
  border-radius: var(--radius-md);
  cursor: pointer;
  transition: all var(--transition-fast);
}
.drawer-btn:disabled {
  opacity: .6;
  cursor: not-allowed;
}
.drawer-btn.primary {
  background: var(--color-primary);
  color: #fff;
}
.drawer-btn.primary:hover:not(:disabled) {
  background: var(--color-primary-dark);
}
.drawer-btn.danger {
  background: var(--color-error-bg);
  color: var(--color-error);
}
.drawer-btn.danger:hover:not(:disabled) {
  background: var(--color-error);
  color: #fff;
}
.drawer-fade-enter-active,
.drawer-fade-leave-active {
  transition: opacity var(--transition-normal);
}
.drawer-fade-enter-from,
.drawer-fade-leave-to {
  opacity: 0;
}
.drawer-slide-enter-active,
.drawer-slide-leave-active {
  transition: all var(--transition-normal);
}
.drawer-slide-enter-from,
.drawer-slide-leave-to {
  opacity: 0;
  transform: translateY(100%);
}
/* ── 媒体查询 @media ── */
@media (min-width: 1024px) {
  .breadcrumb-wrapper {
    display: block;
  }
  .page-content {
    padding: var(--spacing-xl);
  }
  .tabs-section {
    margin-bottom: var(--spacing-md);
  }
  .tab-btn {
    padding: var(--spacing-sm) var(--spacing-md);
    font-size: var(--text-sm);
  }
  .unread-bar {
    margin-bottom: var(--spacing-md);
  }
  .messages-list {
    gap: 4px;
  }
  .message-item {
    border-radius: 14px;
  }
  .message-card {
    padding: 16px;
    border-radius: 14px;
    border: 1px solid var(--color-border);
  }
  .message-card:hover {
    background: var(--color-card);
    border-color: var(--color-primary);
    box-shadow: 0 2px 8px #0000000f;
  }
  .message-icon {
    width: 40px;
    height: 40px;
  }
  .message-icon svg {
    width: 20px;
    height: 20px;
  }
  .message-title {
    font-size: 15px;
  }
  .message-text {
    font-size: 14px;
  }
  .swipe-action {
    display: none;
  }
  .drawer-overlay {
    align-items: center;
  }
  .drawer-content {
    border-radius: var(--radius-xl);
  }
}
</style>
