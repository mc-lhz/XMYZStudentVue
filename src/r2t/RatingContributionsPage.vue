import { withDirectives, nextTick, onMounted, ref, useRouter, useToast, useUserStore, watch } from "@/shared/runtime";
<script setup>
import { PageBreadcrumb } from "@/components/PageBreadcrumb.vue";
import { PageFooter } from "@/components/PageFooter.vue";
import { PageHeader } from "@/components/PageHeader.vue";

import { getContributionsById } from "@/api/rating";
import { getContributionsPendingCount } from "@/api/rating";


import { ratingStatusLabel } from "@/api/ratingConst";
import { ratingTargetLabel } from "@/api/ratingConst";
import { ratingTypeLabel } from "@/api/ratingConst";

import { reviewContributions } from "@/api/rating";





const useRouter1 = useRouter();
const useUserStore1 = useUserStore();
const useToast1 = useToast();
const refVal = ref(true);
const refVal2 = ref([]);
const refVal3 = ref(0);
const refVal4 = ref(1);
const refVal5 = ref(20);
const refVal6 = ref(0);
const refVal7 = ref("all");
const refVal8 = ref("all");
const refVal9 = ref("all");
const list = [
    "all",
    0,
    1,
    2
];
const refVal10 = ref("");
const refVal11 = ref(false);
const refVal12 = ref(false);
const refVal13 = ref(null);
const refVal14 = ref("approve");
const refVal15 = ref("");
const refVal16 = ref(false);
const refVal17 = ref(new Set());
const val2 = applyDirectives(()=>refVal2.value.length < refVal3.value);
async function zz0(zz1 = false) {
    if (zz1) {
        refVal4.value = 1;
        refVal2.value = [];
    }
    refVal.value = true;
    try {
        const obj = {
            page: refVal4.value,
            size: refVal5.value
        };
        if (refVal7.value !== "all") {
            obj.status = refVal7.value;
        }
        if (refVal8.value !== "all") {
            obj.contributionType = refVal8.value;
        }
        if (refVal9.value !== "all") {
            obj.targetType = refVal9.value;
        }
        const val3 = await getContributionsById(obj);
        if (val3.data.code === 200) {
            if (zz1) {
                refVal2.value = val3.data.data.items;
            } else {
                refVal2.value = [
                    ...refVal2.value,
                    ...val3.data.data.items
                ];
            }
            refVal3.value = val3.data.data.total;
        } else {
            useToast1.error(val3.data.message || "获取贡献列表失败");
        }
    } catch  {
        useToast1.error("获取贡献列表失败");
    } finally{
        refVal.value = false;
    }
}
async function zz2() {
    try {
        const val1 = await getContributionsPendingCount();
        if (val1.data.code === 200) {
            refVal6.value = val1.data.data;
        }
    } catch  {}
}
function zz3() {
    if (!(!val2.value || refVal.value)) {
        refVal4.value++;
        zz0();
    }
}
function zz4(val1) {
    if (refVal17.value.has(val1)) {
        refVal17.value.delete(val1);
    } else {
        refVal17.value.add(val1);
    }
}
function zz5(val1) {
    return refVal17.value.has(val1);
}
function zz6(val1, val3) {
    refVal13.value = val1;
    refVal14.value = val3;
    refVal15.value = "";
    refVal12.value = true;
}
function zz7() {
    refVal12.value = false;
    refVal13.value = null;
    refVal15.value = "";
}
async function zz8() {
    if (refVal13.value) {
        if (refVal14.value === "reject" && !refVal15.value.trim()) {
            useToast1.error("请填写拒绝原因");
            return;
        }
        refVal16.value = true;
        try {
            const obj = {
                status: refVal14.value === "approve" ? 1 : 2,
                rejectReason: refVal14.value === "reject" ? refVal15.value.trim() : undefined
            };
            const val1 = await reviewContributions(refVal13.value.id, obj);
            if (val1.data.code === 200) {
                useToast1.success(refVal14.value === "approve" ? "已通过审核" : "已拒绝");
                zz7();
                await Promise.all([
                    zz0(true),
                    zz2()
                ]);
            } else {
                useToast1.error(val1.data.message || "审核失败");
            }
        } catch  {
            useToast1.error("审核失败");
        } finally{
            refVal16.value = false;
        }
    }
}
function zz9(val1) {
    const date = new Date(val1);
    const val3 = new Date().getTime() - date.getTime();
    const val4 = Math.floor(val3 / (1000 * 60 * 60 * 24));
    if (val4 === 0) {
        const val5 = Math.floor(val3 / 3600000);
        if (val5 === 0) {
            const val6 = Math.floor(val3 / 60000);
            if (val6 <= 0) {
                return "刚刚";
            }
            return `${val6}分钟前`;
        }
        return `${val5}小时前`;
    } else {
        if (val4 === 1) {
            return "昨天";
        }
        if (val4 < 7) {
            return `${val4}天前`;
        }
        return `${date.getMonth() + 1}月${date.getDate()}日`;
    }
}
function zz10(fieldName) {
    switch(fieldName){
        case "name":
            return "名称";
        case "description":
            return "描述";
        case "image":
            return "图片";
        default:
            return fieldName;
    }
}
onMounted(()=>{
    if (!useUserStore1.isLoggedIn || !useUserStore1.canManageRating) {
        useToast1.error("无权访问此页面");
        useRouter1.push("/");
        return;
    }
    zz0(true);
    zz2();
});
watch(refVal7, (val1, val3)=>{
    if (val3 === undefined) {
        return;
    }
    const val4 = list.indexOf(val3);
    const val5 = list.indexOf(val1);
    refVal10.value = val5 > val4 ? "left" : "right";
    refVal11.value = true;
    zz0(true);
    nextTick(()=>{
        setTimeout(()=>{
            refVal11.value = false;
            refVal10.value = "";
        }, 300);
    });
});
watch([
    refVal8,
    refVal9
], ()=>{
    zz0(true);
});
</script>

<template>
  <div class="page-container">
    <PageHeader back-to="/admin/rating" />
    <main class="page-content">
      <div class="content-container">
        <div class="breadcrumb-wrapper">
          <PageBreadcrumb />
        </div>
        <div class="page-header-section">
          <div class="header-main">
            <div class="header-text">
              <h1 class="page-title">审核反馈</h1>
              <p class="page-subtitle">
                 审核用户提交的内容修改和新增请求 
                <span v-if="refVal6 > 0" class="pending-badge">{{ refVal6 }} 条待审核</span>
              </p>
            </div>
          </div>
        </div>
        <div class="status-tabs">
          <button class="status-tab" :class='{ active: refVal7 === "all" }' @click='refVal7 = "all"'> 全部 </button>
          <button class="status-tab" :class="{ active: refVal7 === 0 }" @click="refVal7 = 0">
             待审核 
            <span v-if="refVal6 > 0 &amp;&amp; refVal7 !== 0" class="tab-count">{{ refVal6 }}</span>
          </button>
          <button class="status-tab" :class="{ active: refVal7 === 1 }" @click="refVal7 = 1"> 已通过 </button>
          <button class="status-tab" :class="{ active: refVal7 === 2 }" @click="refVal7 = 2"> 已拒绝 </button>
        </div>
        <div class="filter-row">
          <div class="filter-group">
            <label class="filter-label">贡献类型</label>
            <select class="filter-select" v-model="refVal8">
              <option value="all">全部类型</option>
              <option :value="1">修改现有</option>
              <option :value="2">新增内容</option>
            </select>
          </div>
          <div class="filter-group">
            <label class="filter-label">目标类型</label>
            <select class="filter-select" v-model="refVal9">
              <option value="all">全部目标</option>
              <option :value="1">分类</option>
              <option :value="2">评分项目</option>
              <option :value="3">合集</option>
            </select>
          </div>
        </div>
        <div v-if="refVal &amp;&amp; refVal2.length === 0" class="loading-container">
          <div class="loading-spinner" />
          <p>加载中...</p>
        </div>
        <div v-else class="content-slide-wrapper" :class='{ "slide-left": refVal11 &amp;&amp; refVal10 === "left", "slide-right": refVal11 &amp;&amp; refVal10 === "right" }'>
          <div v-if="refVal2.length === 0" class="empty-container">
            <div class="empty-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2"></path><rect x="9" y="3" width="6" height="4" rx="1"></rect><path d="M9 12h6M9 16h6"></path></svg></div><h2>暂无反馈</h2>
            <p>{{ refVal7 === "all" ? "还没有用户提交任何反馈" : "没有找到符合条件的反馈" }}</p>
          </div>
          <div v-else class="contributions-list">
            <div v-for="item in refVal2" :key="item.id" class="contribution-card" :class="{ expanded: zz5(item.id) }">
              <div class="card-header" @click="zz4(item.id)">
                <div class="card-badges">
                  <span class="type-badge" :class="ratingTypeLabel(item.contributionType).class">
                    <svg v-if="item.contributionType === 1" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
                      <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
                    </svg>
                    <svg v-else viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <circle cx="12" cy="12" r="10" />
                      <line x1="12" y1="8" x2="12" y2="16" />
                      <line x1="8" y1="12" x2="16" y2="12" />
                    </svg>
                    {{ item.contributionTypeDisplay }}
                  </span>
                  <span class="target-badge" :class="ratingTargetLabel(item.targetType).class">{{ item.targetTypeDisplay }}</span>
                  <span class="status-badge" :class="ratingStatusLabel(item.status).class">{{ item.statusDisplay }}</span>
                </div>
                <div class="card-meta">
                  <span class="card-user">{{ item.nickname || item.username }}</span>
                  <span class="card-time">{{ zz9(item.createdAt) }}</span>
                  <div class="expand-icon" :class="{ expanded: zz5(item.id) }">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <polyline points="6 9 12 15 18 9" />
                    </svg>
                  </div>
                </div>
              </div>
              <div class="card-summary">
                <h3 class="card-title">
                  <template v-if="item.contributionType === 1">
                     修改「
                    {{ item.targetName || "未知目标" }}
                    」 
                  </template>
                  <template v-else>
                     新建
                    {{ item.targetTypeDisplay }}
                    <template v-if="item.parentName">
                       （位于「
                      {{ item.parentName }}
                      」下） 
                    </template>
                  </template>
                </h3>
                <p class="card-reason">{{ item.reason }}</p>
              </div>
              <Transition name="expand">
                <template v-slot:default>
                  <div v-if="zz5(item.id)" class="card-details">
                    <div v-for="(item_1, index) in item.details" :key="index" class="detail-item">
                      <span class="detail-label">{{ item_1.fieldNameDisplay || zz10(item_1.fieldName) }}</span>
                      <div v-if="item_1.fieldName === 'image'" class="detail-images">
                        <div v-if="item.contributionType === 1" class="image-compare">
                          <div class="image-box">
                            <span class="image-label">修改前</span>
                            <img v-if="item_1.oldImageUrl" :src="item_1.oldImageUrl" alt="修改前图片" class="detail-image" />
                            <div v-else class="image-placeholder">无图片</div>
                          </div>
                          <svg class="arrow-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <path d="M5 12h14M12 5l7 7-7 7" />
                          </svg>
                          <div class="image-box">
                            <span class="image-label">修改后</span>
                            <img v-if="item_1.newImageUrl" :src="item_1.newImageUrl" alt="修改后图片" class="detail-image" />
                            <div v-else class="image-placeholder">无图片</div>
                          </div>
                        </div>
                        <template v-else>
                          <img v-if="item_1.newImageUrl" :src="item_1.newImageUrl" alt="新建图片" class="detail-image single" />
                          <div v-else class="image-placeholder">未上传图片</div>
                        </template>
                      </div>
                      <div v-else class="detail-content">
                        <div v-if="item.contributionType === 1 &amp;&amp; item_1.oldValue !== undefined" class="text-compare">
                          <span class="old-value">{{ item_1.oldValue || "（空）" }}</span>
                          <svg class="arrow-icon small" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <path d="M5 12h14M12 5l7 7-7 7" />
                          </svg>
                          <span class="new-value">{{ item_1.newValue }}</span>
                        </div>
                        <span v-else class="new-value">{{ item_1.newValue }}</span>
                      </div>
                    </div>
                    <div v-if="item.status === 2 &amp;&amp; item.rejectReason" class="reject-reason">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <circle cx="12" cy="12" r="10" />
                        <line x1="12" y1="8" x2="12" y2="12" />
                        <line x1="12" y1="16" x2="12.01" y2="16" />
                      </svg>
                      <span>拒绝原因：{{ item.rejectReason }}</span>
                    </div>
                    <div v-if="item.reviewedAt" class="review-info">
                      <span>审核人：{{ item.reviewerUsername || "未知" }}</span>
                      <span>审核于 {{ zz9(item.reviewedAt) }}</span>
                    </div>
                    <div v-if="item.status === 0" class="review-actions">
                      <button class="review-btn approve" @click.stop='zz6(item, "approve")'>
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                          <polyline points="20 6 9 17 4 12" />
                        </svg>
                         通过 
                      </button>
                      <button class="review-btn reject" @click.stop='zz6(item, "reject")'>
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                          <line x1="18" y1="6" x2="6" y2="18" />
                          <line x1="6" y1="6" x2="18" y2="18" />
                        </svg>
                         拒绝 
                      </button>
                    </div>
                  </div>
                </template>
              </Transition>
            </div>
            <div v-if="val2" class="load-more">
              <button class="load-more-btn" :disabled="refVal" @click="zz3">{{ refVal ? "加载中..." : "加载更多" }}</button>
            </div>
            <div v-else-if="refVal2.length > 0" class="no-more"> 已加载全部 </div>
          </div>
        </div>
      </div>
    </main>
    <PageFooter />
    <Transition name="modal-fade">
      <template v-slot:default>
        <div v-if="refVal12" class="modal-overlay" @click.self="zz7">
          <Transition name="modal-scale" appear>
            <template v-slot:default>
              <div v-if="refVal12" class="modal-content" @click.stop>
                <h3 class="modal-title">{{ refVal14 === "approve" ? "确认通过" : "确认拒绝" }}</h3>
                <p class="modal-desc">{{ refVal14 === "approve" ? "确定要通过这条反馈吗？审核通过后内容将被更新。" : "请填写拒绝原因，以便用户了解情况。" }}</p>
                <div v-if="refVal14 === 'reject'" class="form-group">
                  <label class="form-label">
                    拒绝原因 
                    <span class="required">*</span>
                  </label>
                  <textarea class="form-textarea" placeholder="请说明拒绝的原因，帮助用户改进..." rows="3" maxlength="200" v-model="refVal15" />
                  <div class="char-count">{{ refVal15.length }}/200</div>
                </div>
                <div class="modal-actions">
                  <button class="modal-btn cancel" @click="zz7" :disabled="refVal16"> 取消 </button>
                  <button class="modal-btn confirm" :class='refVal14 === "approve" ? "primary" : "danger"' @click="zz8" :disabled="refVal16">{{ refVal16 ? "处理中..." : refVal14 === "approve" ? "确认通过" : "确认拒绝" }}</button>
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
 * Source : assets/RatingContributionsPage-C7FzXHHx.css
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
  display: flex;
  align-items: center;
  gap: var(--spacing-sm);
  flex-wrap: wrap;
}
.pending-badge {
  display: inline-flex;
  align-items: center;
  padding: 2px 8px;
  font-size: var(--text-xs);
  font-weight: var(--font-semibold);
  color: #f59e0b;
  background: #f59e0b1a;
  border-radius: var(--radius-full);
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
  transition: color .2s ease, background-color .3s ease;
  text-align: center;
  white-space: nowrap;
}
.status-tab:hover {
  color: var(--color-text);
}
.status-tab.active {
  color: var(--color-primary);
  background: var(--color-primary-bg);
}
.tab-count {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 18px;
  height: 18px;
  padding: 0 4px;
  font-size: 10px;
  font-weight: var(--font-bold);
  color: #fff;
  background: #f59e0b;
  border-radius: var(--radius-full);
}
.filter-row {
  display: flex;
  gap: var(--spacing-sm);
  margin-bottom: var(--spacing-md);
  padding: var(--spacing-sm) var(--spacing-md);
  background: var(--color-card);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  flex-wrap: wrap;
  overflow: hidden;
}
.filter-group {
  display: flex;
  align-items: center;
  gap: var(--spacing-xs);
  flex: 1;
  min-width: 0;
}
.filter-label {
  font-size: var(--text-xs);
  font-weight: var(--font-medium);
  color: var(--color-text-secondary);
  white-space: nowrap;
  flex-shrink: 0;
}
.filter-select {
  flex: 1;
  min-width: 0;
  max-width: 100%;
  padding: var(--spacing-xs) var(--spacing-sm);
  padding-right: calc(var(--spacing-sm) + 18px);
  font-size: var(--text-xs);
  font-weight: var(--font-medium);
  color: var(--color-text);
  background-color: var(--color-bg);
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='14' height='14' viewBox='0 0 24 24' fill='none' stroke='%23666' stroke-width='2'%3E%3Cpolyline points='6 9 12 15 18 9'%3E%3C/polyline%3E%3C/svg%3E");
  background-repeat: no-repeat;
  background-position: right 6px center;
  background-size: 14px;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  cursor: pointer;
  transition: all var(--transition-fast);
  appearance: none;
  -webkit-appearance: none;
  -moz-appearance: none;
  box-sizing: border-box;
}
.filter-select:hover {
  border-color: var(--color-primary);
}
.filter-select:focus {
  outline: none;
  border-color: var(--color-primary);
  box-shadow: 0 0 0 3px var(--color-primary-bg);
}
.filter-select option {
  padding: var(--spacing-sm);
  background: var(--color-card);
  color: var(--color-text);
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
  animation: spin-a540bc2e .8s linear infinite;
  margin-bottom: var(--spacing-md);
}
/* ── 动画关键帧 @keyframes ── */
@keyframes spin-a540bc2e {
  to {
    transform: rotate(360deg);
  }
}
.content-slide-wrapper {
  animation-fill-mode: both;
}
.content-slide-wrapper.slide-left {
  animation: slideInFromRight-a540bc2e .3s ease;
}
.content-slide-wrapper.slide-right {
  animation: slideInFromLeft-a540bc2e .3s ease;
}
/* ── 动画关键帧 @keyframes ── */
@keyframes slideInFromRight-a540bc2e {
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
@keyframes slideInFromLeft-a540bc2e {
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
}
.contributions-list {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-md);
}
.contribution-card {
  background: var(--color-card);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  overflow: hidden;
  transition: all var(--transition-fast);
}
.contribution-card:hover,
.contribution-card.expanded {
  border-color: var(--color-primary);
}
.card-header {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-xs);
  padding: var(--spacing-md);
  cursor: pointer;
}
.card-badges {
  display: flex;
  flex-wrap: wrap;
  gap: var(--spacing-xs);
}
.type-badge {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 2px 8px;
  font-size: var(--text-xs);
  font-weight: var(--font-medium);
  background: var(--color-bg);
  border-radius: var(--radius-sm);
  color: var(--color-text-secondary);
}
.type-badge svg {
  width: 12px;
  height: 12px;
}
.type-badge.type-modify {
  color: var(--color-primary);
  background: var(--color-primary-bg);
}
.type-badge.type-create {
  color: #10b981;
  background: #10b9811a;
}
.target-badge {
  padding: 2px 8px;
  font-size: var(--text-xs);
  background: var(--color-bg);
  border-radius: var(--radius-sm);
  color: var(--color-text-secondary);
}
.status-badge {
  padding: 2px 8px;
  font-size: var(--text-xs);
  font-weight: var(--font-medium);
  border-radius: var(--radius-sm);
}
.status-badge.status-pending {
  color: #f59e0b;
  background: #f59e0b1a;
}
.status-badge.status-approved {
  color: #10b981;
  background: #10b9811a;
}
.status-badge.status-rejected {
  color: #ef4444;
  background: #ef44441a;
}
.card-meta {
  display: flex;
  align-items: center;
  gap: var(--spacing-sm);
  font-size: var(--text-xs);
  color: var(--color-text-placeholder);
}
.card-user {
  color: var(--color-text-secondary);
  font-weight: var(--font-medium);
}
.expand-icon {
  margin-left: auto;
  width: 20px;
  height: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: transform .2s ease;
}
.expand-icon svg {
  width: 14px;
  height: 14px;
}
.expand-icon.expanded {
  transform: rotate(180deg);
}
.card-summary {
  padding: 0 var(--spacing-md) var(--spacing-md);
}
.card-title {
  font-size: var(--text-sm);
  font-weight: var(--font-semibold);
  margin-bottom: 4px;
  line-height: 1.4;
}
.card-reason {
  font-size: var(--text-xs);
  color: var(--color-text-secondary);
  line-height: 1.5;
}
.card-details {
  padding: var(--spacing-md);
  background: var(--color-bg);
  border-top: 1px solid var(--color-border);
}
.detail-item {
  display: flex;
  flex-direction: column;
  gap: 4px;
  margin-bottom: var(--spacing-sm);
}
.detail-item:last-child {
  margin-bottom: 0;
}
.detail-label {
  font-size: var(--text-xs);
  font-weight: var(--font-medium);
  color: var(--color-text-secondary);
}
.detail-content {
  font-size: var(--text-sm);
  line-height: 1.5;
}
.text-compare {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--spacing-xs);
}
.old-value {
  color: var(--color-text-secondary);
  text-decoration: line-through;
  background: #ef44441a;
  padding: 2px 6px;
  border-radius: var(--radius-sm);
  word-break: break-word;
}
.new-value {
  color: var(--color-text);
  background: #10b9811a;
  padding: 2px 6px;
  border-radius: var(--radius-sm);
  word-break: break-word;
}
.arrow-icon {
  width: 16px;
  height: 16px;
  color: var(--color-text-placeholder);
  flex-shrink: 0;
}
.arrow-icon.small {
  width: 14px;
  height: 14px;
}
.detail-images {
  margin-top: 4px;
}
.image-compare {
  display: flex;
  align-items: center;
  gap: var(--spacing-sm);
  flex-wrap: wrap;
}
.image-box {
  display: flex;
  flex-direction: column;
  gap: 4px;
  flex: 1;
  min-width: 100px;
  max-width: 200px;
}
.image-label {
  font-size: var(--text-xs);
  color: var(--color-text-placeholder);
}
.detail-image {
  width: 100%;
  max-height: 120px;
  object-fit: cover;
  border-radius: var(--radius-md);
  border: 1px solid var(--color-border);
}
.detail-image.single {
  max-width: 200px;
}
.image-placeholder {
  width: 100%;
  height: 80px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--color-bg-hover);
  border: 1px dashed var(--color-border);
  border-radius: var(--radius-md);
  font-size: var(--text-xs);
  color: var(--color-text-placeholder);
}
.reject-reason {
  display: flex;
  align-items: flex-start;
  gap: var(--spacing-xs);
  padding: var(--spacing-sm);
  margin-top: var(--spacing-sm);
  background: #ef44440d;
  border-radius: var(--radius-md);
  font-size: var(--text-xs);
  color: #ef4444;
}
.reject-reason svg {
  width: 14px;
  height: 14px;
  flex-shrink: 0;
  margin-top: 1px;
}
.review-info {
  display: flex;
  flex-wrap: wrap;
  gap: var(--spacing-sm);
  margin-top: var(--spacing-sm);
  padding-top: var(--spacing-sm);
  border-top: 1px dashed var(--color-border);
  font-size: var(--text-xs);
  color: var(--color-text-placeholder);
}
.review-actions {
  display: flex;
  gap: var(--spacing-sm);
  margin-top: var(--spacing-md);
  padding-top: var(--spacing-md);
  border-top: 1px solid var(--color-border);
}
.review-btn {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: var(--spacing-xs);
  padding: var(--spacing-sm) var(--spacing-md);
  font-size: var(--text-sm);
  font-weight: var(--font-medium);
  border: none;
  border-radius: var(--radius-md);
  cursor: pointer;
  transition: all var(--transition-fast);
}
.review-btn svg {
  width: 16px;
  height: 16px;
}
.review-btn.approve {
  background: #10b9811a;
  color: #10b981;
}
.review-btn.approve:hover {
  background: #10b981;
  color: #fff;
}
.review-btn.reject {
  background: #ef44441a;
  color: #ef4444;
}
.review-btn.reject:hover {
  background: #ef4444;
  color: #fff;
}
.load-more {
  text-align: center;
  padding: var(--spacing-md);
}
.load-more-btn {
  padding: var(--spacing-sm) var(--spacing-lg);
  font-size: var(--text-sm);
  color: var(--color-primary);
  background: transparent;
  border: 1px solid var(--color-primary);
  border-radius: var(--radius-full);
  cursor: pointer;
  transition: all var(--transition-fast);
}
.load-more-btn:hover:not(:disabled) {
  background: var(--color-primary-bg);
}
.load-more-btn:disabled {
  opacity: .5;
  cursor: not-allowed;
}
.no-more {
  text-align: center;
  padding: var(--spacing-md);
  font-size: var(--text-xs);
  color: var(--color-text-placeholder);
}
.expand-enter-active,
.expand-leave-active {
  transition: all .2s ease;
  overflow: hidden;
}
.expand-enter-from,
.expand-leave-to {
  opacity: 0;
  max-height: 0;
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
  margin-bottom: var(--spacing-md);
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
.form-label .required {
  color: #ef4444;
}
.form-textarea {
  width: 100%;
  padding: var(--spacing-sm) var(--spacing-md);
  font-size: var(--text-sm);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  background: var(--color-bg);
  color: var(--color-text);
  resize: vertical;
  font-family: inherit;
  transition: border-color var(--transition-fast);
}
.form-textarea:focus {
  outline: none;
  border-color: var(--color-primary);
}
.form-textarea::placeholder {
  color: var(--color-text-placeholder);
}
.char-count {
  text-align: right;
  font-size: var(--text-xs);
  color: var(--color-text-placeholder);
  margin-top: 4px;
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
  background: #10b981;
  color: #fff;
}
.modal-btn.confirm.primary:hover:not(:disabled) {
  background: #059669;
}
.modal-btn.confirm.danger {
  background: #ef4444;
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
  .card-header {
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
  }
  .filter-row {
    gap: var(--spacing-md);
  }
  .filter-group {
    flex: none;
    gap: var(--spacing-sm);
  }
  .filter-label {
    font-size: var(--text-sm);
  }
  .filter-select {
    padding: var(--spacing-sm) var(--spacing-md);
    padding-right: calc(var(--spacing-md) + 20px);
    font-size: var(--text-sm);
    background-position: right var(--spacing-sm) center;
    background-size: 16px;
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
  .card-title {
    font-size: var(--text-base);
  }
  .card-reason {
    font-size: var(--text-sm);
  }
}
</style>
