import { nextTick, onMounted, ref, useRouter, useToast, useUserStore, watch } from "@/shared/runtime";
<script setup>
import { PageBreadcrumb } from "@/components/PageBreadcrumb.vue";
import { PageFooter } from "@/components/PageFooter.vue";
import { PageHeader } from "@/components/PageHeader.vue";
import { createSchools } from "@/api/rating";
import { deleteSchools } from "@/api/rating";
import { getContributionsPendingCount } from "@/api/rating";
import { getSchoolsById2 } from "@/api/rating";
import { getStatisticsOverview } from "@/api/rating";



import { statusLabel_zb47 } from "@/api/ratingConst";
import { updateSchools } from "@/api/rating";
import { updateSchoolsStatus } from "@/api/rating";





const useRouter1 = useRouter();
const useUserStore1 = useUserStore();
const useToast1 = useToast();
const refVal = ref(true);
const refVal2 = ref(null);
const refVal3 = ref(0);
const refVal4 = ref([]);
const refVal5 = ref(0);
const refVal6 = ref(1);
const refVal7 = ref(20);
const refVal8 = ref("all");
const list = [
    "all",
    1,
    0
];
const refVal9 = ref("");
const refVal10 = ref(false);
const refVal11 = ref(false);
const refVal12 = ref("create");
const refVal13 = ref(null);
const refVal14 = ref({
    name: ""
});
const refVal15 = ref(false);
const refVal16 = ref(false);
const refVal17 = ref(null);
const refVal18 = ref(false);
async function zz0() {
    try {
        const val1 = await getStatisticsOverview();
        if (val1.data.code === 200) {
            refVal2.value = val1.data.data;
        }
    } catch (error) {
        console.error("获取统计数据失败", error);
    }
}
async function zz1() {
    try {
        const val1 = await getContributionsPendingCount();
        if (val1.data.code === 200) {
            refVal3.value = val1.data.data;
        }
    } catch (error) {
        console.error("获取待审核数量失败", error);
    }
}
async function zz2() {
    try {
        const obj = {
            page: refVal6.value,
            size: refVal7.value
        };
        if (refVal8.value !== "all") {
            obj.status = refVal8.value;
        }
        const val1 = await getSchoolsById2(obj);
        if (val1.data.code === 200) {
            refVal4.value = val1.data.data.items;
            refVal5.value = val1.data.data.total;
        } else {
            useToast1.error(val1.data.message || "获取学校列表失败");
        }
    } catch  {
        useToast1.error("获取学校列表失败");
    }
}
async function zz3() {
    refVal.value = true;
    try {
        await Promise.all([
            zz0(),
            zz2(),
            zz1()
        ]);
    } finally{
        refVal.value = false;
    }
}
function zz4() {
    refVal12.value = "create";
    refVal13.value = null;
    refVal14.value = {
        name: ""
    };
    refVal11.value = true;
}
function zz5(val1, val2) {
    val2.stopPropagation();
    refVal12.value = "edit";
    refVal13.value = val1;
    refVal14.value = {
        name: val1.name
    };
    refVal11.value = true;
}
function zz6() {
    refVal11.value = false;
    refVal13.value = null;
    refVal14.value = {
        name: ""
    };
}
async function zz7() {
    if (!refVal14.value.name.trim()) {
        useToast1.error("请填写学校名称");
        return;
    }
    refVal15.value = true;
    try {
        if (refVal12.value === "create") {
            const val1 = await createSchools(refVal14.value);
            if (val1.data.code === 200) {
                useToast1.success("学校创建成功");
                zz6();
                await zz3();
            } else {
                useToast1.error(val1.data.message || "创建失败");
            }
        } else if (refVal13.value) {
            const val1 = await updateSchools(refVal13.value.id, refVal14.value);
            if (val1.data.code === 200) {
                useToast1.success("学校更新成功");
                zz6();
                await zz2();
            } else {
                useToast1.error(val1.data.message || "更新失败");
            }
        }
    } catch  {
        useToast1.error(refVal12.value === "create" ? "创建失败" : "更新失败");
    } finally{
        refVal15.value = false;
    }
}
async function zz8(val1, val2) {
    val2.stopPropagation();
    const status = val1.status === 1 ? 0 : 1;
    try {
        const val4 = await updateSchoolsStatus(val1.id, {
            status
        });
        if (val4.data.code === 200) {
            useToast1.success(status === 1 ? "已启用" : "已禁用");
            await zz2();
        } else {
            useToast1.error(val4.data.message || "操作失败");
        }
    } catch  {
        useToast1.error("操作失败");
    }
}
function zz9(val1, val2) {
    val2.stopPropagation();
    refVal17.value = val1;
    refVal16.value = true;
}
async function zz10() {
    if (refVal17.value) {
        refVal18.value = true;
        try {
            const val1 = await deleteSchools(refVal17.value.id);
            if (val1.data.code === 200) {
                useToast1.success("学校已删除");
                refVal16.value = false;
                refVal17.value = null;
                await zz3();
            } else {
                useToast1.error(val1.data.message || "删除失败");
            }
        } catch  {
            useToast1.error("删除失败");
        } finally{
            refVal18.value = false;
        }
    }
}
function zz11() {
    refVal16.value = false;
    refVal17.value = null;
}
function zz12(val1) {
    useRouter1.push(`/admin/rating/categories?schoolId=${val1.id}`);
}
function zz13(createdAt) {
    return new Date(createdAt).toLocaleDateString("zh-CN", {
        year: "numeric",
        month: "2-digit",
        day: "2-digit"
    });
}
onMounted(()=>{
    if (!useUserStore1.isLoggedIn || !useUserStore1.canManageRating) {
        useToast1.error("无权访问此页面");
        useRouter1.push("/");
        return;
    }
    zz3();
});
watch(refVal8, (val1, val2)=>{
    if (val2 === undefined) {
        return;
    }
    const val3 = list.indexOf(val2);
    const val4 = list.indexOf(val1);
    refVal9.value = val4 > val3 ? "left" : "right";
    refVal10.value = true;
    zz2();
    nextTick(()=>{
        setTimeout(()=>{
            refVal10.value = false;
            refVal9.value = "";
        }, 300);
    });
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
              <h1 class="page-title">评分社区管理</h1>
              <p class="page-subtitle">管理学校、分区和评分项目</p>
            </div>
            <div class="header-actions">
              <button class="action-button secondary" @click='useRouter1.push("/admin/rating/statistics")'><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 3v18h18"></path><path d="M18 17V9"></path><path d="M13 17V5"></path><path d="M8 17v-3"></path></svg> 数据统计 </button>
              <button class="action-button secondary" @click='useRouter1.push("/admin/rating/contributions")'>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2" />
                  <rect x="9" y="3" width="6" height="4" rx="1" />
                  <path d="M9 12l2 2 4-4" />
                </svg>
                 审核反馈 
                <span v-if="refVal3 > 0" class="pending-count">{{ refVal3 }}</span>
              </button>
              <button class="action-button secondary" @click='useRouter1.push("/admin/rating/collections")'><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7"></rect><rect x="14" y="3" width="7" height="7"></rect><rect x="3" y="14" width="7" height="7"></rect><rect x="14" y="14" width="7" height="7"></rect></svg> 合集管理 </button>
              <button class="action-button primary" @click="zz4">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <line x1="12" y1="5" x2="12" y2="19" />
                  <line x1="5" y1="12" x2="19" y2="12" />
                </svg>
                 添加学校 
              </button>
            </div>
          </div>
        </div>
        <div v-if="refVal" class="loading-container">
          <div class="loading-spinner" />
          <p>加载中...</p>
        </div>
        <template v-else>
          <div v-if="refVal2" class="statistics-grid">
            <div class="stat-card">
              <div class="stat-value">{{ refVal2.schoolCount }}</div>
              <div class="stat-label">学校总数</div>
              <div class="stat-sub">{{ refVal2.enabledSchoolCount }} 个启用</div>
            </div>
            <div class="stat-card">
              <div class="stat-value">{{ refVal2.majorSectionCount }}</div>
              <div class="stat-label">大分区</div>
            </div>
            <div class="stat-card">
              <div class="stat-value">{{ refVal2.minorSectionCount }}</div>
              <div class="stat-label">小分区</div>
            </div>
            <div class="stat-card">
              <div class="stat-value">{{ refVal2.ratingItemCount }}</div>
              <div class="stat-label">评分项目</div>
              <div class="stat-sub">{{ refVal2.enabledRatingItemCount }} 个启用</div>
            </div>
            <div class="stat-card">
              <div class="stat-value">{{ refVal2.userRatingCount }}</div>
              <div class="stat-label">用户评分</div>
            </div>
            <div class="stat-card">
              <div class="stat-value">{{ refVal2.commentCount }}</div>
              <div class="stat-label">评论数</div>
            </div>
          </div>
          <div class="section-header">
            <h2 class="section-title">学校列表</h2>
          </div>
          <div class="status-tabs">
            <button class="status-tab" :class='{ active: refVal8 === "all" }' @click='refVal8 = "all"'> 全部 </button>
            <button class="status-tab" :class="{ active: refVal8 === 1 }" @click="refVal8 = 1"> 启用 </button>
            <button class="status-tab" :class="{ active: refVal8 === 0 }" @click="refVal8 = 0"> 禁用 </button>
          </div>
          <div class="content-slide-wrapper" :class='{ "slide-left": refVal10 &amp;&amp; refVal9 === "left", "slide-right": refVal10 &amp;&amp; refVal9 === "right" }'>
            <div v-if="refVal4.length === 0" class="empty-container">
              <div class="empty-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                  <path d="M3 21h18M3 10h18M3 7l9-4 9 4M4 10h16v11H4z" />
                </svg>
              </div>
              <h2>{{ refVal8 === "all" ? "暂无学校" : "暂无相关学校" }}</h2>
              <p>{{ refVal8 === "all" ? "还没有添加任何学校" : "没有找到该状态的学校" }}</p>
              <button v-if="refVal8 === 'all'" class="empty-action-btn" @click="zz4"> 添加第一个学校 </button>
            </div>
            <div v-else class="items-list">
              <div v-for="item in refVal4" :key="item.id" class="item-card" @click="zz12(item)">
                <div class="item-info">
                  <div class="item-header">
                    <h3 class="item-name">{{ item.name }}</h3>
                    <span class="status-badge" :class="statusLabel_zb47(item.status).class">{{ statusLabel_zb47(item.status).label }}</span>
                  </div>
                  <div class="item-meta">
                    <span class="meta-item">{{ item.majorSectionCount }} 个大分区</span>
                    <span class="meta-divider">·</span>
                    <span class="meta-item">{{ zz13(item.createdAt) }}</span>
                  </div>
                </div>
                <div class="item-actions">
                  <button class="action-btn toggle" :class='{ "is-enabled": item.status === 1 }' @click="zz8(item, $event)">{{ item.status === 1 ? "禁用" : "启用" }}</button>
                  <button class="action-btn edit" @click="zz5(item, $event)"> 编辑 </button>
                  <button class="action-btn delete" @click="zz9(item, $event)"> 删除 </button>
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
    <Transition name="modal-fade">
      <template v-slot:default>
        <div v-if="refVal11" class="modal-overlay" @click.self="zz6">
          <Transition name="modal-scale" appear>
            <template v-slot:default>
              <div v-if="refVal11" class="modal-content" @click.stop>
                <h3 class="modal-title">{{ refVal12 === "create" ? "添加学校" : "编辑学校" }}</h3>
                <div class="form-group">
                  <label class="form-label">学校名称</label>
                  <input type="text" class="form-input" placeholder="例如：西门一中" maxlength="50" v-model="refVal14.name" />
                </div>
                <div class="modal-actions">
                  <button class="modal-btn cancel" @click="zz6" :disabled="refVal15"> 取消 </button>
                  <button class="modal-btn confirm primary" @click="zz7" :disabled="refVal15">{{ refVal15 ? "保存中..." : "保存" }}</button>
                </div>
              </div>
            </template>
          </Transition>
        </div>
      </template>
    </Transition>
    <Transition name="modal-fade">
      <template v-slot:default>
        <div v-if="refVal16" class="modal-overlay" @click.self="zz11">
          <Transition name="modal-scale" appear>
            <template v-slot:default>
              <div v-if="refVal16" class="modal-content" @click.stop>
                <h3 class="modal-title">确认删除</h3>
                <p class="modal-desc"> 确定要删除学校"{{ refVal17?.name }}"吗？此操作不可撤销。 </p>
                <p class="modal-warning">注意：如果该学校下有大分区，将无法删除。</p>
                <div class="modal-actions">
                  <button class="modal-btn cancel" @click="zz11" :disabled="refVal18"> 取消 </button>
                  <button class="modal-btn confirm danger" @click="zz10" :disabled="refVal18">{{ refVal18 ? "删除中..." : "确认删除" }}</button>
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
 * Source : assets/RatingSchoolsPage-CV3YiKZQ.css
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
  overflow-x: auto;
  -webkit-overflow-scrolling: touch;
  scrollbar-width: none;
  padding-bottom: 2px;
}
.header-actions::-webkit-scrollbar {
  display: none;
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
  white-space: nowrap;
  flex-shrink: 0;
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
.pending-count {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 18px;
  height: 18px;
  padding: 0 5px;
  font-size: 10px;
  font-weight: var(--font-bold);
  color: #fff;
  background: #f59e0b;
  border-radius: var(--radius-full);
  margin-left: 4px;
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
  animation: spin-e49e552a .8s linear infinite;
  margin-bottom: var(--spacing-md);
}
/* ── 动画关键帧 @keyframes ── */
@keyframes spin-e49e552a {
  to {
    transform: rotate(360deg);
  }
}
.statistics-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: var(--spacing-sm);
  margin-bottom: var(--spacing-lg);
}
.stat-card {
  padding: var(--spacing-md);
  background: var(--color-card);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  text-align: center;
}
.stat-value {
  font-size: var(--text-xl);
  font-weight: var(--font-bold);
  color: var(--color-primary);
  margin-bottom: 2px;
}
.stat-label {
  font-size: var(--text-xs);
  color: var(--color-text-secondary);
}
.stat-sub {
  font-size: 10px;
  color: var(--color-text-placeholder);
  margin-top: 2px;
}
.section-header {
  margin-bottom: var(--spacing-sm);
}
.section-title {
  font-size: var(--text-base);
  font-weight: var(--font-semibold);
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
  animation: slideInFromRight-e49e552a .3s ease;
}
.content-slide-wrapper.slide-right {
  animation: slideInFromLeft-e49e552a .3s ease;
}
/* ── 动画关键帧 @keyframes ── */
@keyframes slideInFromRight-e49e552a {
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
@keyframes slideInFromLeft-e49e552a {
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
.items-list {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-md);
}
.item-card {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-sm);
  padding: var(--spacing-md);
  background: var(--color-card);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  cursor: pointer;
  transition: all var(--transition-fast);
}
.item-card:hover {
  border-color: var(--color-primary);
  box-shadow: 0 2px 8px #0000000f;
}
.item-info {
  flex: 1;
  min-width: 0;
}
.item-header {
  display: flex;
  align-items: center;
  gap: var(--spacing-sm);
  margin-bottom: 4px;
  flex-wrap: wrap;
}
.item-name {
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
.status-badge.status-enabled {
  background: var(--color-success-bg);
  color: var(--color-success);
}
.status-badge.status-disabled {
  background: var(--color-border);
  color: var(--color-text-secondary);
}
.status-badge.status-pending {
  background: var(--color-warning-bg);
  color: var(--color-warning);
}
.status-badge.status-rejected {
  background: var(--color-error-bg);
  color: var(--color-error);
}
.item-meta {
  display: flex;
  align-items: center;
  gap: var(--spacing-xs);
  font-size: var(--text-xs);
  color: var(--color-text-placeholder);
}
.meta-divider {
  color: var(--color-border);
}
.item-actions {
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
.action-btn.toggle {
  background: var(--color-info-bg);
  color: var(--color-info);
}
.action-btn.toggle:hover {
  background: var(--color-info);
  color: #fff;
}
.action-btn.toggle.is-enabled {
  background: var(--color-warning-bg);
  color: var(--color-warning);
}
.action-btn.toggle.is-enabled:hover {
  background: var(--color-warning);
  color: #fff;
}
.action-btn.edit {
  background: var(--color-border);
  color: var(--color-text-secondary);
}
.action-btn.edit:hover {
  background: var(--color-text-placeholder);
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
  margin-left: auto;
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
  margin-bottom: var(--spacing-md);
}
.modal-desc {
  font-size: var(--text-sm);
  color: var(--color-text-secondary);
  margin-bottom: var(--spacing-sm);
}
.modal-warning {
  font-size: var(--text-xs);
  color: var(--color-warning);
  margin-bottom: var(--spacing-lg);
}
.form-group {
  margin-bottom: var(--spacing-md);
}
.form-label {
  display: block;
  font-size: var(--text-sm);
  font-weight: var(--font-medium);
  margin-bottom: var(--spacing-xs);
}
.form-input {
  width: 100%;
  padding: var(--spacing-sm) var(--spacing-md);
  font-size: var(--text-sm);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  background: var(--color-bg);
  color: var(--color-text);
  transition: border-color var(--transition-fast);
}
.form-input:focus {
  outline: none;
  border-color: var(--color-primary);
}
.form-input::placeholder {
  color: var(--color-text-placeholder);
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
.modal-btn.confirm.primary {
  background: var(--color-primary);
  color: #fff;
}
.modal-btn.confirm.primary:hover:not(:disabled) {
  background: var(--color-primary-dark);
}
.modal-btn.confirm.danger {
  background: var(--color-error);
  color: #fff;
}
.modal-btn.confirm.danger:hover:not(:disabled) {
  opacity: .9;
}
.modal-fade-enter-active,
.modal-fade-leave-active {
  transition: opacity .2s ease;
}
.modal-fade-enter-from,
.modal-fade-leave-to {
  opacity: 0;
}
.modal-scale-enter-active,
.modal-scale-leave-active {
  transition: all .2s ease;
}
.modal-scale-enter-from,
.modal-scale-leave-to {
  opacity: 0;
  transform: scale(.9);
}
/* ── 媒体查询 @media ── */
@media (min-width: 768px) {
  .item-card {
    flex-direction: row;
    align-items: center;
  }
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
  .statistics-grid {
    grid-template-columns: repeat(6, 1fr);
    gap: var(--spacing-md);
  }
  .stat-value {
    font-size: var(--text-2xl);
  }
  .stat-label {
    font-size: var(--text-sm);
  }
  .section-title {
    font-size: var(--text-lg);
  }
  .status-tab {
    font-size: var(--text-sm);
    padding: var(--spacing-sm) var(--spacing-md);
  }
  .item-name {
    font-size: var(--text-base);
  }
  .item-meta {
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
