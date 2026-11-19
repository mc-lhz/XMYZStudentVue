import { withDirectives, nextTick, onMounted, ref, useRouter, useToast, useUserStore, watch } from "@/shared/runtime";
<script setup>
import { PageBreadcrumb } from "@/components/PageBreadcrumb.vue";
import { PageFooter } from "@/components/PageFooter.vue";
import { PageHeader } from "@/components/PageHeader.vue";

import { deleteAdminTicketActivities } from "@/api/ticket";
import { getAdminTicketActivities } from "@/api/ticket";



import { updateAdminTicketActivities } from "@/api/ticket";




const useRouter1 = useRouter();
const useUserStore1 = useUserStore();
const useToast1 = useToast();
const refVal = ref(true);
const refVal2 = ref([]);
const refVal3 = ref(0);
const refVal4 = ref(1);
const refVal5 = ref(20);
const refVal6 = ref("all");
const list = [
    "all",
    "draft",
    "published",
    "active",
    "ended"
];
const refVal7 = ref("");
const refVal8 = ref(false);
watch(refVal6, (val1, val3)=>{
    if (!val3) {
        return;
    }
    const val4 = list.indexOf(val3);
    const val5 = list.indexOf(val1);
    refVal7.value = val5 > val4 ? "left" : "right";
    refVal8.value = true;
    nextTick(()=>{
        setTimeout(()=>{
            refVal8.value = false;
            refVal7.value = "";
        }, 300);
    });
});
const refVal9 = ref(false);
const refVal10 = ref(null);
const refVal11 = ref(false);
const val2 = applyDirectives(()=>{
    if (refVal6.value === "all") {
        return refVal2.value;
    }
    return refVal2.value.filter((val1)=>val1.status === refVal6.value);
});
async function zz0() {
    try {
        const adminTicketActivities = await getAdminTicketActivities(refVal4.value, refVal5.value);
        if (adminTicketActivities.data.code === 200) {
            refVal2.value = adminTicketActivities.data.data.activities;
            refVal3.value = adminTicketActivities.data.data.total;
        } else {
            useToast1.error(adminTicketActivities.data.message || "获取活动列表失败");
        }
    } catch  {
        useToast1.error("获取活动列表失败");
    } finally{
        refVal.value = false;
    }
}
function zz1(label) {
    return ({
        draft: {
            label: "草稿",
            class: "status-draft"
        },
        published: {
            label: "已发布",
            class: "status-published"
        },
        active: {
            label: "进行中",
            class: "status-active"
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
async function zz2(val1, val3) {
    val3.stopPropagation();
    try {
        const adminTicketActivity = await updateAdminTicketActivities(val1, {
            status: "published"
        });
        if (adminTicketActivity.data.code === 200) {
            useToast1.success("活动已发布");
            zz0();
        } else {
            useToast1.error(adminTicketActivity.data.message || "发布失败");
        }
    } catch  {
        useToast1.error("发布失败");
    }
}
async function zz3(val1, val3) {
    val3.stopPropagation();
    try {
        const adminTicketActivity = await updateAdminTicketActivities(val1, {
            status: "active"
        });
        if (adminTicketActivity.data.code === 200) {
            useToast1.success("活动已激活");
            zz0();
        } else {
            useToast1.error(adminTicketActivity.data.message || "激活失败");
        }
    } catch  {
        useToast1.error("激活失败");
    }
}
function zz4(val1, val3) {
    val3.stopPropagation();
    refVal10.value = val1;
    refVal9.value = true;
}
async function zz5() {
    if (refVal10.value) {
        refVal11.value = true;
        try {
            const adminTicketActivity = await deleteAdminTicketActivities(refVal10.value.id);
            if (adminTicketActivity.data.code === 200) {
                useToast1.success("活动已删除");
                refVal9.value = false;
                refVal10.value = null;
                zz0();
            } else {
                useToast1.error(adminTicketActivity.data.message || "删除失败");
            }
        } catch  {
            useToast1.error("删除失败");
        } finally{
            refVal11.value = false;
        }
    }
}
function zz6() {
    refVal9.value = false;
    refVal10.value = null;
}
function zz7(val1) {
    useRouter1.push(`/admin/tickets/${val1}`);
}
function zz8() {
    useRouter1.push("/admin/tickets/new");
}
function zz9() {
    useRouter1.push("/admin/tickets/verify");
}
function zz10(createdAt) {
    return new Date(createdAt).toLocaleDateString("zh-CN", {
        year: "numeric",
        month: "2-digit",
        day: "2-digit"
    });
}
onMounted(()=>{
    if (!useUserStore1.isLoggedIn || !useUserStore1.canManageTickets) {
        useToast1.error("无权访问此页面");
        useRouter1.push("/");
        return;
    }
    zz0();
});
</script>

<template>
  <div class="page-container">
    <PageHeader back-to="/" />
    <main class="page-content">
      <div class="content-container">
        <div class="breadcrumb-wrapper">
          <PageBreadcrumb />
        </div>
        <div class="page-header-section">
          <div class="header-main">
            <div class="header-text">
              <h1 class="page-title">票务管理</h1>
              <p class="page-subtitle">管理活动、档期和票据</p>
            </div>
            <div class="header-actions">
              <button class="action-button secondary" @click="zz9">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M9 12l2 2 4-4" />
                  <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                </svg>
                 验票 
              </button>
              <button class="action-button primary" @click="zz8">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <line x1="12" y1="5" x2="12" y2="19" />
                  <line x1="5" y1="12" x2="19" y2="12" />
                </svg>
                 创建活动 
              </button>
            </div>
          </div>
        </div>
        <div v-if="refVal" class="loading-container">
          <div class="loading-spinner" />
          <p>加载中...</p>
        </div>
        <template v-else>
          <div class="status-tabs">
            <button class="status-tab" :class='{ active: refVal6 === "all" }' @click='refVal6 = "all"'> 全部 </button>
            <button class="status-tab" :class='{ active: refVal6 === "draft" }' @click='refVal6 = "draft"'> 草稿 </button>
            <button class="status-tab" :class='{ active: refVal6 === "published" }' @click='refVal6 = "published"'> 已发布 </button>
            <button class="status-tab" :class='{ active: refVal6 === "active" }' @click='refVal6 = "active"'> 进行中 </button>
            <button class="status-tab" :class='{ active: refVal6 === "ended" }' @click='refVal6 = "ended"'> 已结束 </button>
          </div>
          <div class="content-slide-wrapper" :class='{ "slide-left": refVal8 &amp;&amp; refVal7 === "left", "slide-right": refVal8 &amp;&amp; refVal7 === "right" }'>
            <div v-if="val2.length === 0" class="empty-container">
              <div class="empty-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg></div>
              <h2>{{ refVal6 === "all" ? "暂无活动" : "暂无相关活动" }}</h2>
              <p>{{ refVal6 === "all" ? "还没有创建任何活动" : "没有找到该状态的活动" }}</p>
              <button v-if="refVal6 === 'all'" class="empty-action-btn" @click="zz8"> 创建第一个活动 </button>
            </div>
            <div v-else class="activities-list">
              <div v-for="item in val2" :key="item.id" class="activity-card" @click="zz7(item.id)">
                <div class="activity-cover">
                  <img v-if="item.imageUrl" :src="item.imageUrl" :alt="item.name" class="cover-image" />
                  <div v-else class="cover-placeholder"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg></div>
                </div>
                <div class="activity-info">
                  <div class="activity-header">
                    <h3 class="activity-name">{{ item.name }}</h3>
                    <span class="status-badge" :class="zz1(item.status).class">{{ zz1(item.status).label }}</span>
                  </div>
                  <p v-if="item.description" class="activity-desc">{{ item.description }}</p>
                  <div class="activity-meta">
                    <span class="meta-item">{{ item.sessionCount }} 场次</span>
                    <span class="meta-divider">·</span>
                    <span class="meta-item">{{ item.soldTickets }}/{{ item.totalTickets }} 票</span>
                    <span class="meta-divider">·</span>
                    <span class="meta-item">{{ zz10(item.createdAt) }}</span>
                  </div>
                </div>
                <div class="activity-actions">
                  <button v-if="item.status === 'draft'" class="action-btn publish" @click="zz2(item.id, $event)"> 发布 </button>
                  <button v-if="item.status === 'published'" class="action-btn activate" @click="zz3(item.id, $event)"> 激活 </button>
                  <button v-if='item.status === "draft" || item.status === "ended"' class="action-btn delete" @click="zz4(item, $event)"> 删除 </button>
                  <div class="arrow-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <polyline points="9 18 15 12 9 6" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </template>
      </div>
    </main>
    <PageFooter />
    <div v-if="refVal9" class="modal-overlay" @click.self="zz6">
      <div class="modal-content">
        <h3 class="modal-title">确认删除</h3>
        <p class="modal-desc"> 确定要删除活动"{{ refVal10?.name }}"吗？此操作不可撤销。 </p>
        <div class="modal-actions">
          <button class="modal-btn cancel" @click="zz6" :disabled="refVal11"> 取消 </button>
          <button class="modal-btn confirm" @click="zz5" :disabled="refVal11">{{ refVal11 ? "删除中..." : "确认删除" }}</button>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
/*!
 * Smart-restored (UTF-8 decoded) CSS — annotated
 * Source : assets/TicketManagePage-B0SQLIQ5.css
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
  max-width: 900px;
  margin: 0 auto;
}
.breadcrumb-wrapper {
  display: none;
  margin-bottom: var(--spacing-lg);
}
.page-header-section {
  margin-bottom: var(--spacing-md);
}
.header-main {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-md);
}
.header-text {
  display: none;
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
.header-actions {
  display: flex;
  gap: var(--spacing-sm);
}
.action-button {
  display: flex;
  align-items: center;
  gap: var(--spacing-xs);
  padding: var(--spacing-sm) var(--spacing-md);
  font-size: var(--text-sm);
  font-weight: var(--font-medium);
  border: none;
  border-radius: var(--radius-md);
  cursor: pointer;
  transition: all var(--transition-fast);
}
.action-button svg {
  width: 16px;
  height: 16px;
}
.action-button.primary {
  background: var(--color-primary);
  color: #fff;
}
.action-button.primary:hover {
  background: var(--color-primary-dark);
}
.action-button.secondary {
  background: var(--color-card);
  color: var(--color-text);
  border: 1px solid var(--color-border);
}
.action-button.secondary:hover {
  background: var(--color-border);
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
  animation: spin-68e0706d .8s linear infinite;
  margin-bottom: var(--spacing-md);
}
/* ── 动画关键帧 @keyframes ── */
@keyframes spin-68e0706d {
  to {
    transform: rotate(360deg);
  }
}
.status-tabs {
  position: relative;
  display: flex;
  gap: 2px;
  margin-bottom: var(--spacing-md);
  padding: 3px;
  background: var(--color-card);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  overflow-x: auto;
  -webkit-overflow-scrolling: touch;
  scrollbar-width: none;
}
.status-tabs::-webkit-scrollbar {
  display: none;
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
  transition:
    color .2s ease,
    background-color .3s ease,
    transform .2s ease;
  text-align: center;
  white-space: nowrap;
}
.status-tab:hover {
  color: var(--color-text);
}
.status-tab:active {
  transform: scale(.95);
}
.status-tab.active {
  color: var(--color-primary);
  background: var(--color-primary-bg);
}
.content-slide-wrapper {
  animation-fill-mode: both;
}
.content-slide-wrapper.slide-left {
  animation: slideInFromRight-68e0706d .3s ease;
}
.content-slide-wrapper.slide-right {
  animation: slideInFromLeft-68e0706d .3s ease;
}
/* ── 动画关键帧 @keyframes ── */
@keyframes slideInFromRight-68e0706d {
  0% {
    opacity: 0;
    transform: translate(30px);
  }
  to {
    opacity: 1;
    transform: translate(0);
  }
}
/* ── 动画关键帧 @keyframes ── */
@keyframes slideInFromLeft-68e0706d {
  0% {
    opacity: 0;
    transform: translate(-30px);
  }
  to {
    opacity: 1;
    transform: translate(0);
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
  margin-bottom: var(--spacing-md);
}
.empty-action-btn {
  padding: var(--spacing-sm) var(--spacing-lg);
  font-size: var(--text-sm);
  font-weight: var(--font-medium);
  color: #fff;
  background: var(--color-primary);
  border: none;
  border-radius: var(--radius-md);
  cursor: pointer;
  transition: all var(--transition-fast);
}
.empty-action-btn:hover {
  background: var(--color-primary-dark);
}
.activities-list {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-md);
}
.activity-card {
  display: flex;
  align-items: center;
  gap: var(--spacing-md);
  padding: var(--spacing-md);
  background: var(--color-card);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  cursor: pointer;
  transition: all var(--transition-fast);
}
.activity-card:hover {
  border-color: var(--color-primary);
  box-shadow: 0 2px 8px #0000000f;
}
.activity-cover {
  width: 60px;
  height: 60px;
  flex-shrink: 0;
  border-radius: var(--radius-md);
  overflow: hidden;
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
  background: var(--color-border);
  color: var(--color-text-placeholder);
}
.cover-placeholder svg {
  width: 24px;
  height: 24px;
}
.activity-info {
  flex: 1;
  min-width: 0;
}
.activity-header {
  display: flex;
  align-items: center;
  gap: var(--spacing-sm);
  margin-bottom: 4px;
  flex-wrap: wrap;
}
.activity-name {
  font-size: var(--text-sm);
  font-weight: var(--font-semibold);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.status-badge {
  font-size: 10px;
  font-weight: var(--font-semibold);
  padding: 2px 6px;
  border-radius: var(--radius-sm);
  flex-shrink: 0;
}
.status-badge.status-draft {
  background: var(--color-border);
  color: var(--color-text-secondary);
}
.status-badge.status-published {
  background: var(--color-info-bg);
  color: var(--color-info);
}
.status-badge.status-active {
  background: var(--color-success-bg);
  color: var(--color-success);
}
.status-badge.status-ended {
  background: var(--color-border);
  color: var(--color-text-tertiary);
}
.status-badge.status-cancelled {
  background: var(--color-error-bg);
  color: var(--color-error);
}
.activity-desc {
  font-size: var(--text-xs);
  color: var(--color-text-secondary);
  margin-bottom: 4px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.activity-meta {
  display: flex;
  align-items: center;
  gap: var(--spacing-xs);
  font-size: var(--text-xs);
  color: var(--color-text-placeholder);
}
.meta-divider {
  color: var(--color-border);
}
.activity-actions {
  display: flex;
  align-items: center;
  gap: var(--spacing-sm);
  flex-shrink: 0;
}
.action-btn {
  padding: 4px 12px;
  font-size: var(--text-xs);
  font-weight: var(--font-medium);
  border: none;
  border-radius: var(--radius-md);
  cursor: pointer;
  transition: all var(--transition-fast);
}
.action-btn.publish {
  background: var(--color-info-bg);
  color: var(--color-info);
}
.action-btn.publish:hover {
  background: var(--color-info);
  color: #fff;
}
.action-btn.activate {
  background: var(--color-success-bg);
  color: var(--color-success);
}
.action-btn.activate:hover {
  background: var(--color-success);
  color: #fff;
}
.action-btn.delete {
  background: var(--color-error-bg);
  color: var(--color-error);
}
.action-btn.delete:hover {
  background: var(--color-error);
  color: #fff;
}
.arrow-icon {
  color: var(--color-text-placeholder);
}
.arrow-icon svg {
  width: 16px;
  height: 16px;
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
  margin-bottom: var(--spacing-lg);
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
.modal-btn.cancel:hover:not(:disabled) {
  background: var(--color-text-placeholder);
}
.modal-btn.confirm {
  background: var(--color-error);
  color: #fff;
}
.modal-btn.confirm:hover:not(:disabled) {
  opacity: .9;
}
/* ── 媒体查询 @media ── */
@media (min-width: 1024px) {
  .breadcrumb-wrapper {
    display: block;
  }
  .page-content {
    padding: var(--spacing-xl);
  }
  .page-header-section {
    margin-bottom: var(--spacing-lg);
  }
  .header-main {
    flex-direction: row;
    justify-content: space-between;
    align-items: flex-start;
  }
  .header-text {
    display: block;
  }
  .page-title {
    font-size: var(--text-2xl);
  }
  .page-subtitle {
    font-size: var(--text-base);
  }
  .status-tab {
    font-size: var(--text-sm);
    padding: var(--spacing-sm) var(--spacing-md);
  }
  .activity-cover {
    width: 80px;
    height: 80px;
  }
  .activity-name {
    font-size: var(--text-base);
  }
  .activity-desc,
  .activity-meta {
    font-size: var(--text-sm);
  }
  .status-badge {
    font-size: var(--text-xs);
    padding: 3px 8px;
  }
  .action-btn {
    padding: 6px 16px;
    font-size: var(--text-sm);
  }
}
</style>
