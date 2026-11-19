import { withDirectives, inject, onMounted, ref, useRouter, useToast, useUserStore } from "@/shared/runtime";
<script setup>
import { PageFooter } from "@/components/PageFooter.vue";
import { PageHeader } from "@/components/PageHeader.vue";

import { createRatingCommunityRatings } from "@/api/rating";
import { getRatingCommunityCollectionsById } from "@/api/rating";
import { getRatingSectionName } from "@/api/ratingConst";






const val2 = inject();
const useRouter1 = useRouter();
const useToast1 = useToast();
const useUserStore1 = useUserStore();
const val3 = Number(val2.params.collectionId);
const refVal = ref(true);
const refVal2 = ref(null);
const refVal3 = ref("hot");
const refVal4 = ref({});
const list = [
    {
        label: "热门",
        value: "hot"
    },
    {
        label: "高分",
        value: "high"
    },
    {
        label: "低分",
        value: "low"
    }
];
async function zz0() {
    refVal.value = true;
    try {
        const val1 = await getRatingCommunityCollectionsById(val3);
        if (val1.data.code === 200) {
            refVal2.value = val1.data.data;
        } else {
            useToast1.error(val1.data.message || "获取合集详情失败");
        }
    } catch  {
        useToast1.error("获取合集详情失败");
    } finally{
        refVal.value = false;
    }
}
const val4 = applyDirectives(()=>{
    if (!refVal2.value?.items) {
        return [];
    }
    const list1 = [
        ...refVal2.value.items
    ];
    switch(refVal3.value){
        case "hot":
            return list1.sort((val1, val5)=>val5.ratingCount - val1.ratingCount);
        case "high":
            return list1.sort((val1, val5)=>val5.averageScore - val1.averageScore);
        case "low":
            return list1.sort((val1, val5)=>val1.averageScore - val5.averageScore);
        default:
            return list1;
    }
});
function zz1(val1) {
    refVal3.value = val1;
}
function zz2(val1) {
    useRouter1.push(`/community/item/${val1}`);
}
function zz3(val1, val5) {
    refVal4.value[val1] = val5;
}
function zz4(val1) {
    refVal4.value[val1] = 0;
}
function zz5(val1) {
    if (refVal4.value[val1.id]) {
        return refVal4.value[val1.id] ?? 0;
    }
    return val1.myStars || 0;
}
async function zz6(val1, stars, val6) {
    val6.stopPropagation();
    if (!useUserStore1.isLoggedIn) {
        useUserStore1.openLoginModal();
        return;
    }
    const { myStars, myScore } = val1;
    val1.myStars = stars;
    val1.myScore = stars * 2;
    try {
        const val9 = await createRatingCommunityRatings({
            ratingItemId: val1.id,
            stars
        });
        if (val9.data.code === 200) {
            useToast1.success("评分成功");
        } else {
            val1.myStars = myStars;
            val1.myScore = myScore;
            useToast1.error(val9.data.message || "评分失败");
        }
    } catch  {
        val1.myStars = myStars;
        val1.myScore = myScore;
        useToast1.error("评分失败");
    }
}
onMounted(()=>{
    zz0();
});
</script>

<template>
  <div class="page-container">
    {{ PageHeader }}
    <main class="page-content">
      <template v-if="refVal">
        <div class="collection-header-skeleton"><div class="skeleton-cover"></div><div class="skeleton-info"><div class="skeleton-title"></div><div class="skeleton-desc"></div></div></div><div class="skeleton-filter"><div class="skeleton-total"></div><div class="skeleton-buttons"></div></div>
        <div class="skeleton-list">
          <div v-for="item in 4" :key="item" class="skeleton-item"><div class="skeleton-image"></div><div class="skeleton-content"><div class="skeleton-title"></div><div class="skeleton-rating"></div><div class="skeleton-comment"></div></div></div>
        </div>
      </template>
      <template v-else-if="refVal2">
        <div class="collection-header">
          <div class="collection-cover-wrapper">
            <img v-if="refVal2.coverUrl" :src="refVal2.coverUrl" :alt="refVal2.name" class="collection-cover" />
            <div v-else class="collection-cover-placeholder">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />
              </svg>
            </div>
          </div>
          <div class="collection-info">
            <h1 class="collection-title">{{ refVal2.name }}</h1>
            <p v-if="refVal2.description" class="collection-desc">{{ refVal2.description }}</p>
            <span class="collection-count">{{ refVal2.itemCount }} 个评分项目</span>
          </div>
        </div>
        <div v-if="refVal2.items.length === 0" class="empty-container">
          <div class="empty-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
              <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
            </svg>
          </div>
          <h2>暂无评分项目</h2>
          <p>该合集暂无可评分的项目</p>
        </div>
        <template v-else>
          <div class="filter-section">
            <span class="total-count">全部评分 / {{ refVal2.items.length }}</span>
            <div class="filter-buttons">
              <button v-for="item in list" :key="item.value" class="filter-btn" :class="{ active: refVal3 === item.value }" @click="zz1(item.value)">{{ item.label }}</button>
            </div>
          </div>
          <div class="rating-list">
            <div v-for="item in val4" :key="item.id" class="rating-item" @click="zz2(item.id)">
              <div class="item-image-wrapper">
                <img v-if="item.url" :src="item.url" :alt="item.name" class="item-image" loading="lazy" />
                <div v-else class="item-image-placeholder">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                    <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
                    <circle cx="8.5" cy="8.5" r="1.5" />
                    <polyline points="21 15 16 10 5 21" />
                  </svg>
                </div>
              </div>
              <div class="item-details">
                <div class="item-header">
                  <h3 class="item-name">{{ item.name }}</h3>
                  <div class="item-rating">
                    <span class="item-score">{{ item.averageScore.toFixed(1) }}分</span>
                    <div class="star-rating" @mouseleave="zz4(item.id)">
                      <button v-for="item_1 in 5" :key="item_1" class="star-btn" :class="{ filled: item_1 &lt;= zz5(item) }" @click="zz6(item, item_1, $event)" @mouseenter="zz3(item.id, item_1)">
                        <svg viewBox="0 0 24 24" stroke-width="1.5">
                          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                        </svg>
                      </button>
                    </div>
                  </div>
                </div>
                <div class="item-meta">
                  <span class="rating-count">{{ item.ratingCount }} 人评分</span>
                  <span class="item-breadcrumb-text">{{ getRatingSectionName(item.breadcrumb) }}</span>
                </div>
                <div v-if="item.topComment" class="hot-comment">
                  <span class="comment-text">"{{ item.topComment.commentText }}"</span>
                  <span class="comment-author">—— {{ item.topComment.nickname }}</span>
                </div>
                <div v-else class="hot-comment empty">
                  <span class="comment-text">"TA还在等着你评论呢！"</span>
                </div>
              </div>
            </div>
          </div>
        </template>
      </template>
      <div v-else class="empty-container">
        <div class="empty-icon">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
            <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />
          </svg>
        </div>
        <h2>合集不存在</h2>
        <p>该合集可能已被删除或不可用</p>
      </div>
    </main>
    {{ PageFooter }}
  </div>
</template>

<style scoped>
/*!
 * Smart-restored (UTF-8 decoded) CSS — annotated
 * Source : assets/CollectionDetailPage-CtTF9W1F.css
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
  max-width: 800px;
  margin: 0 auto;
  width: 100%;
}
.collection-header {
  display: flex;
  gap: var(--spacing-md);
  padding: var(--spacing-md);
  background: var(--color-card);
  border-radius: var(--radius-lg);
  margin-bottom: var(--spacing-md);
}
.collection-cover-wrapper {
  width: 100px;
  height: 100px;
  flex-shrink: 0;
  border-radius: var(--radius-md);
  overflow: hidden;
}
.collection-cover {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.collection-cover-placeholder {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  background:
    linear-gradient(
      135deg,
      #e0e7ff,
      #c7d2fe);
  color: #6366f1;
}
:root.dark .collection-cover-placeholder {
  background:
    linear-gradient(
      135deg,
      #312e81,
      #3730a3);
}
.collection-cover-placeholder svg {
  width: 40px;
  height: 40px;
}
.collection-info {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: var(--spacing-xs);
}
.collection-title {
  font-size: var(--text-lg);
  font-weight: var(--font-bold);
  line-height: 1.3;
}
.collection-desc {
  font-size: var(--text-sm);
  color: var(--color-text-secondary);
  line-height: 1.4;
  overflow: hidden;
  text-overflow: ellipsis;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
}
.collection-count {
  font-size: var(--text-xs);
  color: var(--color-primary);
  font-weight: var(--font-medium);
}
.filter-section {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: var(--spacing-md);
  padding: var(--spacing-xs) 0;
}
.total-count {
  font-size: var(--text-sm);
  color: var(--color-text-secondary);
}
.filter-buttons {
  display: flex;
  gap: var(--spacing-xs);
}
.filter-btn {
  padding: var(--spacing-xs) var(--spacing-md);
  font-size: var(--text-xs);
  font-weight: var(--font-medium);
  color: var(--color-text-secondary);
  background: var(--color-card);
  border: none;
  border-radius: var(--radius-full);
  cursor: pointer;
  transition: all var(--transition-fast);
}
.filter-btn:hover {
  background: var(--color-border);
}
.filter-btn.active {
  color: #fff;
  background: var(--color-primary);
}
.rating-list {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-sm);
}
.rating-item {
  display: flex;
  align-items: flex-start;
  gap: var(--spacing-md);
  padding: var(--spacing-md);
  background: var(--color-card);
  border-radius: var(--radius-lg);
  cursor: pointer;
  transition: all var(--transition-fast);
  box-shadow: 0 2px 8px #0000000a;
}
.rating-item:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 16px #00000014;
}
.rating-item:active {
  transform: translateY(0);
}
.item-image-wrapper {
  width: 72px;
  height: 72px;
  flex-shrink: 0;
  border-radius: var(--radius-md);
  overflow: hidden;
}
.item-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.item-image-placeholder {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--color-border);
  color: var(--color-text-placeholder);
}
.item-image-placeholder svg {
  width: 28px;
  height: 28px;
}
.item-details {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: var(--spacing-xs);
}
.item-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: var(--spacing-sm);
}
.item-name {
  font-size: var(--text-base);
  font-weight: var(--font-semibold);
  line-height: 1.3;
  flex: 1;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.item-rating {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 4px;
  flex-shrink: 0;
}
.item-score {
  font-size: var(--text-lg);
  font-weight: var(--font-bold);
  color: var(--color-accent);
}
.star-rating {
  display: flex;
  gap: 2px;
}
.star-btn {
  padding: 0;
  width: 18px;
  height: 18px;
  background: transparent;
  border: none;
  cursor: pointer;
  transition: all var(--transition-fast);
}
.star-btn svg {
  width: 100%;
  height: 100%;
  fill: var(--color-border);
  stroke: var(--color-border);
}
.star-btn:hover svg {
  transform: scale(1.1);
}
.star-btn.filled svg {
  fill: var(--color-warning);
  stroke: var(--color-warning);
}
.item-meta {
  display: flex;
  align-items: center;
  gap: var(--spacing-sm);
}
.rating-count {
  font-size: var(--text-xs);
  color: var(--color-text-secondary);
}
.item-breadcrumb-text {
  font-size: var(--text-xs);
  color: var(--color-text-placeholder);
}
.item-breadcrumb-text:before {
  content: "\b7";
  margin-right: var(--spacing-xs);
}
.hot-comment {
  display: flex;
  flex-direction: column;
  gap: 2px;
  padding-top: var(--spacing-xs);
  border-top: 1px solid var(--color-border);
  margin-top: var(--spacing-xs);
}
.hot-comment.empty .comment-text {
  color: var(--color-text-placeholder);
}
.comment-text {
  font-size: var(--text-xs);
  color: var(--color-text-secondary);
  font-style: italic;
  line-height: 1.4;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.comment-author {
  font-size: 10px;
  color: var(--color-text-placeholder);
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
.collection-header-skeleton {
  display: flex;
  gap: var(--spacing-md);
  padding: var(--spacing-md);
  background: var(--color-card);
  border-radius: var(--radius-lg);
  margin-bottom: var(--spacing-md);
}
.collection-header-skeleton .skeleton-cover {
  width: 100px;
  height: 100px;
  background: var(--color-border);
  border-radius: var(--radius-md);
  flex-shrink: 0;
  animation: skeleton-pulse-547bebe4 1.5s ease-in-out infinite;
}
.collection-header-skeleton .skeleton-info {
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: var(--spacing-sm);
}
.collection-header-skeleton .skeleton-title {
  width: 60%;
  height: 24px;
  background: var(--color-border);
  border-radius: var(--radius-sm);
  animation: skeleton-pulse-547bebe4 1.5s ease-in-out infinite;
}
.collection-header-skeleton .skeleton-desc {
  width: 80%;
  height: 16px;
  background: var(--color-border);
  border-radius: var(--radius-sm);
  animation: skeleton-pulse-547bebe4 1.5s ease-in-out infinite;
}
.skeleton-filter {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: var(--spacing-md);
  padding: var(--spacing-xs) 0;
}
.skeleton-total {
  width: 100px;
  height: 20px;
  background: var(--color-border);
  border-radius: var(--radius-sm);
  animation: skeleton-pulse-547bebe4 1.5s ease-in-out infinite;
}
.skeleton-buttons {
  width: 150px;
  height: 28px;
  background: var(--color-border);
  border-radius: var(--radius-full);
  animation: skeleton-pulse-547bebe4 1.5s ease-in-out infinite;
}
.skeleton-list {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-sm);
}
.skeleton-item {
  display: flex;
  gap: var(--spacing-md);
  padding: var(--spacing-md);
  background: var(--color-card);
  border-radius: var(--radius-lg);
}
.skeleton-image {
  width: 72px;
  height: 72px;
  background: var(--color-border);
  border-radius: var(--radius-md);
  flex-shrink: 0;
  animation: skeleton-pulse-547bebe4 1.5s ease-in-out infinite;
}
.skeleton-content {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: var(--spacing-sm);
}
.skeleton-content .skeleton-title {
  width: 60%;
  height: 20px;
  background: var(--color-border);
  border-radius: var(--radius-sm);
  animation: skeleton-pulse-547bebe4 1.5s ease-in-out infinite;
}
.skeleton-rating {
  width: 80px;
  height: 16px;
  background: var(--color-border);
  border-radius: var(--radius-sm);
  animation: skeleton-pulse-547bebe4 1.5s ease-in-out infinite;
}
.skeleton-comment {
  width: 90%;
  height: 14px;
  background: var(--color-border);
  border-radius: var(--radius-sm);
  animation: skeleton-pulse-547bebe4 1.5s ease-in-out infinite;
}
/* ── 动画关键帧 @keyframes ── */
@keyframes skeleton-pulse-547bebe4 {
  0%, to {
    opacity: 1;
  }
  50% {
    opacity: .5;
  }
}
/* ── 媒体查询 @media ── */
@media (min-width: 1024px) {
  .page-content {
    padding: var(--spacing-xl);
    max-width: 900px;
  }
  .collection-header {
    padding: var(--spacing-lg);
    gap: var(--spacing-lg);
  }
  .collection-cover-wrapper {
    width: 120px;
    height: 120px;
  }
  .collection-title {
    font-size: var(--text-xl);
  }
  .collection-desc {
    font-size: var(--text-base);
  }
  .filter-section {
    margin-bottom: var(--spacing-lg);
  }
  .total-count {
    font-size: var(--text-base);
  }
  .filter-btn {
    padding: var(--spacing-sm) var(--spacing-lg);
    font-size: var(--text-sm);
  }
  .rating-list {
    gap: var(--spacing-md);
  }
  .rating-item {
    padding: var(--spacing-lg);
  }
  .item-image-wrapper {
    width: 88px;
    height: 88px;
  }
  .item-name {
    font-size: var(--text-lg);
  }
  .item-score {
    font-size: var(--text-xl);
  }
  .star-btn {
    width: 20px;
    height: 20px;
  }
  .rating-count,
  .item-breadcrumb-text,
  .comment-text {
    font-size: var(--text-sm);
  }
  .comment-author {
    font-size: var(--text-xs);
  }
}
</style>
