import { withDirectives, onMounted, ref, useToast, useUserStore } from "@/shared/runtime";
<script setup>
import { PageFooter } from "@/components/PageFooter.vue";
import { PageHeader } from "@/components/PageHeader.vue";

import { getRatingCommunityContributionsMy } from "@/api/rating";




const useToast1 = useToast();
const useUserStore1 = useUserStore();
const refVal = ref(true);
const refVal2 = ref([]);
const refVal3 = ref(0);
const refVal4 = ref(1);
const refVal5 = ref(20);
const refVal6 = ref(null);
const list = [
    {
        label: "全部",
        value: null
    },
    {
        label: "待审核",
        value: 0
    },
    {
        label: "已通过",
        value: 1
    },
    {
        label: "已拒绝",
        value: 2
    }
];
const val2 = applyDirectives(()=>refVal2.value.length < refVal3.value);
async function zz0(zz1 = false) {
    if (!useUserStore1.isLoggedIn) {
        useUserStore1.openLoginModal();
        return;
    }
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
        if (refVal6.value !== null) {
            obj.status = refVal6.value;
        }
        const val3 = await getRatingCommunityContributionsMy(obj);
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
            useToast1.error(val3.data.message || "获取反馈列表失败");
        }
    } catch  {
        useToast1.error("获取反馈列表失败");
    } finally{
        refVal.value = false;
    }
}
function zz2(val1) {
    refVal6.value = val1;
    zz0(true);
}
function onClick() {
    if (!(!val2.value || refVal.value)) {
        refVal4.value++;
        zz0();
    }
}
function zz4(status) {
    switch(status){
        case 0:
            return "status-pending";
        case 1:
            return "status-approved";
        case 2:
            return "status-rejected";
        default:
            return "";
    }
}
function zz5(contributionType) {
    if (contributionType === 1) {
        return "edit";
    }
    return "plus";
}
function zz6(val1) {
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
function zz7(fieldName) {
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
    zz0(true);
});
</script>

<template>
  <div class="page-container">
    <PageHeader back-to="/community" />
    <main class="page-content">
      <div class="filter-tabs">
        <button v-for="item in list" :key='item.value ?? "all"' class="filter-tab" :class="{ active: refVal6 === item.value }" @click="zz2(item.value)">{{ item.label }}</button>
      </div>
      <div v-if="refVal &amp;&amp; refVal2.length === 0" class="loading-container">
        <div v-for="item in 3" :key="item" class="skeleton-card"><div class="skeleton-header"><div class="skeleton-badge"></div><div class="skeleton-time"></div></div><div class="skeleton-title"></div><div class="skeleton-desc"></div></div>
      </div>
      <div v-else-if="!refVal &amp;&amp; refVal2.length === 0" class="empty-container">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
          <path d="M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2" />
          <rect x="9" y="3" width="6" height="4" rx="1" />
          <path d="M9 12h6M9 16h6" />
        </svg>
        <h3>暂无反馈记录</h3>
        <p>在评分社区中发现问题或想贡献内容时，可以提交反馈</p>
      </div>
      <div v-else class="contributions-list">
        <div v-for="item in refVal2" :key="item.id" class="contribution-card">
          <div class="card-header">
            <div class="card-badges">
              <span class="type-badge" :class="zz5(item.contributionType)">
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
              <span class="target-badge">{{ item.targetTypeDisplay }}</span>
              <span class="status-badge" :class="zz4(item.status)">{{ item.statusDisplay }}</span>
            </div>
            <span class="card-time">{{ zz6(item.createdAt) }}</span>
          </div>
          <div class="card-body">
            <h3 class="card-title">
              <template v-if="item.contributionType === 1">
                 修改「
                {{ item.targetName || "未知目标" }}
                」 
              </template>
              <template v-else>
                 新建
                {{ item.targetTypeDisplay }}
              </template>
            </h3>
            <p class="card-reason">提交原因：{{ item.reason }}</p>
            <div class="card-details">
              <div v-for="(item_1, index) in item.details" :key="index" class="detail-item">
                <span class="detail-label">{{ item_1.fieldNameDisplay || zz7(item_1.fieldName) }}</span>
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
          <div v-if="item.reviewedAt" class="review-time"> 审核于 {{ zz6(item.reviewedAt) }}</div>
        </div>
        <div v-if="val2" class="load-more">
          <button class="load-more-btn" :disabled="refVal" @click="onClick">{{ refVal ? "加载中..." : "加载更多" }}</button>
        </div>
        <div v-else-if="refVal2.length > 0" class="no-more"> 已加载全部 </div>
      </div>
    </main>
    <PageFooter />
  </div>
</template>

<style scoped>
/*!
 * Smart-restored (UTF-8 decoded) CSS — annotated
 * Source : assets/MyContributionsPage-NKDEUDP1.css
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
  padding: var(--spacing-md);
  max-width: 600px;
  margin: 0 auto;
  width: 100%;
}
.filter-tabs {
  display: flex;
  gap: var(--spacing-xs);
  margin-bottom: var(--spacing-md);
  overflow-x: auto;
  -webkit-overflow-scrolling: touch;
}
.filter-tabs::-webkit-scrollbar {
  display: none;
}
.filter-tab {
  flex-shrink: 0;
  padding: var(--spacing-xs) var(--spacing-md);
  font-size: var(--text-sm);
  color: var(--color-text-secondary);
  background: var(--color-card);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-full);
  cursor: pointer;
  transition: all var(--transition-fast);
}
.filter-tab:hover {
  background: var(--color-bg-hover);
}
.filter-tab.active {
  color: var(--color-primary);
  background: var(--color-primary-bg);
  border-color: var(--color-primary);
}
.loading-container {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-md);
}
.skeleton-card {
  background: var(--color-card);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  padding: var(--spacing-md);
}
.skeleton-header {
  display: flex;
  justify-content: space-between;
  margin-bottom: var(--spacing-sm);
}
.skeleton-badge {
  width: 80px;
  height: 20px;
  background: var(--color-border);
  border-radius: var(--radius-sm);
  animation: pulse-82f219f7 1.5s ease-in-out infinite;
}
.skeleton-time {
  width: 60px;
  height: 16px;
  background: var(--color-border);
  border-radius: var(--radius-sm);
  animation: pulse-82f219f7 1.5s ease-in-out infinite;
}
.skeleton-title {
  width: 70%;
  height: 18px;
  background: var(--color-border);
  border-radius: var(--radius-sm);
  margin-bottom: var(--spacing-xs);
  animation: pulse-82f219f7 1.5s ease-in-out infinite;
}
.skeleton-desc {
  width: 90%;
  height: 14px;
  background: var(--color-border);
  border-radius: var(--radius-sm);
  animation: pulse-82f219f7 1.5s ease-in-out infinite;
}
/* ── 动画关键帧 @keyframes ── */
@keyframes pulse-82f219f7 {
  0%, to {
    opacity: 1;
  }
  50% {
    opacity: .5;
  }
}
.empty-container {
  text-align: center;
  padding: var(--spacing-2xl);
  color: var(--color-text-secondary);
}
.empty-container svg {
  width: 64px;
  height: 64px;
  margin-bottom: var(--spacing-md);
  opacity: .4;
}
.empty-container h3 {
  font-size: var(--text-base);
  font-weight: var(--font-semibold);
  margin-bottom: var(--spacing-xs);
  color: var(--color-text);
}
.empty-container p {
  font-size: var(--text-sm);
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
  padding: var(--spacing-md);
}
.card-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: var(--spacing-sm);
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
.type-badge.edit {
  color: var(--color-primary);
  background: var(--color-primary-bg);
}
.type-badge.plus {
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
.card-time {
  font-size: var(--text-xs);
  color: var(--color-text-placeholder);
  flex-shrink: 0;
}
.card-body {
  margin-bottom: var(--spacing-xs);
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
  margin-bottom: var(--spacing-sm);
}
.card-details {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-sm);
  padding: var(--spacing-sm);
  background: var(--color-bg);
  border-radius: var(--radius-md);
}
.detail-item {
  display: flex;
  flex-direction: column;
  gap: 4px;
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
.review-time {
  margin-top: var(--spacing-sm);
  font-size: var(--text-xs);
  color: var(--color-text-placeholder);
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
/* ── 媒体查询 @media ── */
@media (min-width: 640px) {
  .page-content,
  .contribution-card {
    padding: var(--spacing-lg);
  }
  .card-title {
    font-size: var(--text-base);
  }
  .card-reason {
    font-size: var(--text-sm);
  }
}
</style>
