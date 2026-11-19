import { nextTick, onMounted, ref, useRouter, useToast, useUserStore } from "@/shared/runtime";
<script setup>
import { ref } from "vue";
import { PageHeader } from "@/components/PageHeader.vue";
import { createRatingCommunityRatings } from "@/api/rating";



import { searchRatingCommunity } from "@/api/rating";



const searchInputRef = ref(null);

const useRouter1 = useRouter();
const useToast1 = useToast();
const useUserStore1 = useUserStore();
const refVal = ref("");
const refVal2 = ref([]);
const refVal3 = ref(0);
const refVal4 = ref(false);
const refVal5 = ref(false);
const refVal6 = ref(null);
const refVal7 = ref({});
function zz0(val) {
    if (!val) {
        return "";
    }
    const list = [];
    if (val.ancestors && Array.isArray(val.ancestors)) {
        val.ancestors.forEach((val1)=>{
            if (val1.name) {
                list.push(val1.name);
            }
        });
    }
    if (val.current && val.current.name) {
        list.push(val.current.name);
    }
    return list.join(" / ");
}
async function onClick() {
    const val = refVal.value.trim();
    if (val) {
        refVal4.value = true;
        refVal5.value = true;
        try {
            const val1 = await searchRatingCommunity(val);
            if (val1.data.code === 200) {
                refVal2.value = val1.data.data.items;
                refVal3.value = val1.data.data.total;
            } else {
                useToast1.error(val1.data.message || "搜索失败");
            }
        } catch  {
            useToast1.error("搜索失败");
        } finally{
            refVal4.value = false;
        }
    }
}
function zz2(val) {
    useRouter1.push(`/community/item/${val}`);
}
function zz3(val, val2) {
    refVal7.value[val] = val2;
}
function zz4(val) {
    refVal7.value[val] = 0;
}
function zz5(val) {
    if (refVal7.value[val.id]) {
        return refVal7.value[val.id] ?? 0;
    }
    return val.myStars || 0;
}
async function zz6(val, stars, val3) {
    val3.stopPropagation();
    if (!useUserStore1.isLoggedIn) {
        useUserStore1.openLoginModal();
        return;
    }
    const { myStars, myScore } = val;
    val.myStars = stars;
    val.myScore = stars * 2;
    try {
        const val1 = await createRatingCommunityRatings({
            ratingItemId: val.id,
            stars
        });
        if (val1.data.code === 200) {
            useToast1.success("评分成功");
        } else {
            val.myStars = myStars;
            val.myScore = myScore;
            useToast1.error(val1.data.message || "评分失败");
        }
    } catch  {
        val.myStars = myStars;
        val.myScore = myScore;
        useToast1.error("评分失败");
    }
}
function onKeydown(val) {
    if (val.key === "Enter") {
        onClick();
    }
}
onMounted(()=>{
    nextTick(()=>{
        refVal6.value?.focus();
    });
});
</script>

<template>
  <div class="page-container">
    <PageHeader back-to="/community" />
    <main class="page-content">
      <div class="search-section">
        <div class="search-box">
          <svg class="search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
            <circle cx="11" cy="11" r="8" />
            <path d="m21 21-4.35-4.35" />
          </svg>
          <input ref="searchInputRef" type="text" enterkeyhint="search" class="search-input" placeholder="搜索食堂、建筑、课程..." @keydown="onKeydown" v-model="refVal" />
          <button class="search-trigger-btn" @click="onClick" :disabled="!refVal.trim()">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </button>
        </div>
      </div>
      <div v-if="refVal4" class="skeleton-list">
        <div v-for="item in 4" :key="item" class="skeleton-item"><div class="skeleton-image"></div><div class="skeleton-content"><div class="skeleton-title"></div><div class="skeleton-rating"></div><div class="skeleton-comment"></div></div></div>
      </div>
      <div v-else-if="refVal5 &amp;&amp; refVal2.length === 0" class="empty-container"><div class="empty-icon warning"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line></svg></div><h2>未找到相关结果</h2><p>换个关键词试试吧</p></div>
      <template v-else-if="refVal5">
        <div class="filter-section">
          <span class="total-count">搜索结果 / {{ refVal3 }}</span>
        </div>
        <div class="rating-list">
          <div v-for="item in refVal2" :key="item.id" class="rating-item" @click="zz2(item.id)">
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
                <span v-if='"breadcrumb" in item &amp;&amp; zz0(item.breadcrumb)' class="item-breadcrumb">{{ zz0(item.breadcrumb) }}</span>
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
      <div v-else class="empty-container">
        <div class="empty-icon">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
            <circle cx="11" cy="11" r="8" />
            <path d="m21 21-4.35-4.35" />
          </svg>
        </div>
        <h2>搜索评分项目</h2>
        <p>输入关键词，点击箭头或按回车搜索</p>
      </div>
    </main>
  </div>
</template>

<style scoped>
/*!
 * Smart-restored (UTF-8 decoded) CSS — annotated
 * Source : assets/CommunitySearchPage-vnY5AXkl.css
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
.search-section {
  margin-bottom: var(--spacing-md);
}
.search-box {
  display: flex;
  align-items: center;
  gap: var(--spacing-xs);
  padding: 6px 6px 6px var(--spacing-sm);
  background: var(--color-card);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-full);
  transition: all var(--transition-fast);
}
.search-box:focus-within {
  border-color: var(--color-primary);
  background: var(--color-primary-bg);
}
.search-icon {
  width: 16px;
  height: 16px;
  color: var(--color-text-secondary);
  flex-shrink: 0;
}
.search-input {
  flex: 1;
  min-width: 0;
  font-size: var(--text-sm);
  color: var(--color-text);
  background: transparent;
  border: none;
  outline: none;
}
.search-input::placeholder {
  color: var(--color-text-placeholder);
}
.search-trigger-btn {
  width: 28px;
  height: 28px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--color-primary);
  border: none;
  border-radius: var(--radius-full);
  color: #fff;
  cursor: pointer;
  flex-shrink: 0;
  transition: all var(--transition-fast);
}
.search-trigger-btn:hover:not(:disabled) {
  opacity: .9;
  transform: scale(1.05);
}
.search-trigger-btn:active:not(:disabled) {
  transform: scale(.95);
}
.search-trigger-btn:disabled {
  background: var(--color-border);
  color: var(--color-text-placeholder);
  cursor: not-allowed;
}
.search-trigger-btn svg {
  width: 14px;
  height: 14px;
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
  flex-wrap: wrap;
}
.rating-count {
  font-size: var(--text-xs);
  color: var(--color-text-secondary);
}
.item-breadcrumb {
  font-size: var(--text-xs);
  color: var(--color-text-placeholder);
  padding-left: var(--spacing-sm);
  border-left: 1px solid var(--color-border);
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
.empty-icon.warning {
  background: #eab3081a;
  color: var(--color-warning);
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
  animation: skeleton-pulse-0deb6a1a 1.5s ease-in-out infinite;
}
.skeleton-content {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: var(--spacing-sm);
}
.skeleton-title {
  width: 60%;
  height: 20px;
  background: var(--color-border);
  border-radius: var(--radius-sm);
  animation: skeleton-pulse-0deb6a1a 1.5s ease-in-out infinite;
}
.skeleton-rating {
  width: 80px;
  height: 16px;
  background: var(--color-border);
  border-radius: var(--radius-sm);
  animation: skeleton-pulse-0deb6a1a 1.5s ease-in-out infinite;
}
.skeleton-comment {
  width: 90%;
  height: 14px;
  background: var(--color-border);
  border-radius: var(--radius-sm);
  animation: skeleton-pulse-0deb6a1a 1.5s ease-in-out infinite;
}
/* ── 动画关键帧 @keyframes ── */
@keyframes skeleton-pulse-0deb6a1a {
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
  .filter-section {
    margin-bottom: var(--spacing-lg);
  }
  .total-count {
    font-size: var(--text-base);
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
  .item-breadcrumb,
  .comment-text {
    font-size: var(--text-sm);
  }
  .comment-author {
    font-size: var(--text-xs);
  }
}
</style>
