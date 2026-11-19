import { appProvider, withDirectives, directiveUm, inject, nextTick, onMounted, ref, useRouter, useToast, useUserStore } from "@/shared/runtime";
<script setup>
import { PageFooter } from "@/components/PageFooter.vue";
import { PageHeader } from "@/components/PageHeader.vue";


import { createRatingCommunityRatings } from "@/api/rating";

import { getRatingCommunityMinorSectionsRatingItemsById } from "@/api/rating";




import { scopedStyle_zb0 } from "@/components/FeedbackDrawer.vue";



const val2 = inject();
const useRouter1 = useRouter();
const useToast1 = useToast();
const useUserStore1 = useUserStore();
const { shouldStartTour, getCurrentStep, TourStep, saveStep, highlightElement, destroyDriver, isInStarRatingTour } = appProvider();
const val10 = Number(val2.params.minorId);
const refVal = ref(true);
const refVal2 = ref([]);
const refVal3 = ref("hot");
const refVal4 = ref(false);
function onClick() {
    if (!useUserStore1.isLoggedIn) {
        useUserStore1.openLoginModal();
        return;
    }
    refVal4.value = true;
}
function onClose() {
    refVal4.value = false;
}
function onSuccess() {}
const refVal5 = ref({});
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
async function zz3() {
    refVal.value = true;
    try {
        const val1 = await getRatingCommunityMinorSectionsRatingItemsById(val10);
        if (val1.data.code === 200) {
            refVal2.value = val1.data.data;
        } else {
            useToast1.error(val1.data.message || "获取评分列表失败");
        }
    } catch  {
        useToast1.error("获取评分列表失败");
    } finally{
        refVal.value = false;
    }
}
const val11 = applyDirectives(()=>{
    const list1 = [
        ...refVal2.value
    ];
    switch(refVal3.value){
        case "hot":
            return list1.sort((val1, val12)=>val12.ratingCount - val1.ratingCount);
        case "high":
            return list1.sort((val1, val12)=>val12.averageScore - val1.averageScore);
        case "low":
            return list1.sort((val1, val12)=>val1.averageScore - val12.averageScore);
        default:
            return list1;
    }
});
function zz4(val1) {
    refVal3.value = val1;
}
function zz5(val1) {
    useRouter1.push(`/community/item/${val1}`);
}
function zz6(val1, val12) {
    refVal5.value[val1] = val12;
}
function zz7(val1) {
    refVal5.value[val1] = 0;
}
function zz8(val1) {
    if (refVal5.value[val1.id]) {
        return refVal5.value[val1.id] ?? 0;
    }
    return val1.myStars || 0;
}
async function zz9(val1, stars, val13) {
    val13.stopPropagation();
    if (isInStarRatingTour()) {
        val1.myStars = stars;
        val1.myScore = stars * 2;
        return;
    }
    if (!useUserStore1.isLoggedIn) {
        useUserStore1.openLoginModal();
        return;
    }
    const { myStars, myScore } = val1;
    val1.myStars = stars;
    val1.myScore = stars * 2;
    try {
        const val16 = await createRatingCommunityRatings({
            ratingItemId: val1.id,
            stars
        });
        if (val16.data.code === 200) {
            useToast1.success("评分成功");
        } else {
            val1.myStars = myStars;
            val1.myScore = myScore;
            useToast1.error(val16.data.message || "评分失败");
        }
    } catch  {
        val1.myStars = myStars;
        val1.myScore = myScore;
        useToast1.error("评分失败");
    }
}
directiveUm(()=>{
    destroyDriver();
});
function zz15() {
    const val1 = useUserStore1.isLoggedIn ? "点击星星可以直接对该项目进行评分。现在试试给它打个分吧！" : "点击星星可以直接对该项目进行评分。现在试试点击星星体验一下吧！（登录后即可真正评分）";
    highlightElement("#tour-star-rating", "快速评分", val1, {
        side: "left",
        nextBtnText: "进入详情",
        allowInteraction: true,
        onNextClick: ()=>{
            saveStep(TourStep.RATING_DETAIL_FEEDBACK);
            destroyDriver();
            if (val11.value.length > 0) {
                zz5(val11.value[0].id);
            }
        }
    });
}
function zz14() {
    highlightElement("#tour-first-rating-item", "评分项目", "这是一个单独的评分项目，你可以直接在这里查看总分、热门评论以及对它进行评分。", {
        side: "bottom",
        nextBtnText: "我知道了",
        onNextClick: ()=>{
            saveStep(TourStep.RATING_ITEM_STARS);
            destroyDriver();
            nextTick(()=>zz15());
        }
    });
}
function zz13() {
    highlightElement("#tour-rating-feedback", "新建评分项目", "如果没找到想要的评分项目，可以点击这里发起添加请求。", {
        side: "top",
        nextBtnText: "我知道了",
        onNextClick: ()=>{
            saveStep(TourStep.RATING_ITEM_CARD);
            destroyDriver();
            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });
            setTimeout(()=>zz14(), 500);
        }
    });
}
function zz12() {
    highlightElement("#tour-rating-list", "评分项目列表", "这里将显示该分区内的所有评分项目，你可以查看评分、热门评论，并对它们进行评分。", {
        side: "top",
        nextBtnText: "我知道了",
        onNextClick: ()=>{
            saveStep(TourStep.RATING_LIST_FEEDBACK);
            destroyDriver();
            window.scrollTo({
                top: document.body.scrollHeight,
                behavior: "smooth"
            });
            setTimeout(()=>zz13(), 500);
        }
    });
}
function zz11(val1) {
    switch(val1){
        case TourStep.RATING_LIST_INTRO:
            zz12();
            break;
        case TourStep.RATING_LIST_FEEDBACK:
            zz13();
            break;
        case TourStep.RATING_ITEM_CARD:
            zz14();
            break;
        case TourStep.RATING_ITEM_STARS:
            zz15();
            break;
    }
}
function zz10(val1) {
    const interval = setInterval(()=>{
        if (!refVal.value && refVal2.value.length > 0) {
            clearInterval(interval);
            setTimeout(()=>{
                zz11(val1);
            }, 300);
        }
    }, 100);
    setTimeout(()=>clearInterval(interval), 5000);
}
onMounted(()=>{
    zz3();
    if (shouldStartTour()) {
        const val1 = getCurrentStep();
        if (val1 >= TourStep.RATING_LIST_INTRO && val1 <= TourStep.RATING_ITEM_STARS) {
            zz10(val1);
        }
    }
});
</script>

<template>
  <div class="page-container">
    {{ PageHeader }}
    <main class="page-content">
      <template v-if="refVal">
        <div class="skeleton-filter">
          <div class="skeleton-total" />
          <div class="skeleton-buttons" />
        </div>
        <div class="skeleton-list">
          <div v-for="item in 4" :key="item" class="skeleton-item"><div class="skeleton-image"></div><div class="skeleton-content"><div class="skeleton-title"></div><div class="skeleton-rating"></div><div class="skeleton-comment"></div></div></div>
        </div>
      </template>
      <div v-else-if="refVal2.length === 0" class="empty-container">
        <div class="empty-icon">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
            <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
          </svg>
        </div>
        <h2>暂无评分项目</h2>
        <p>该区域暂无可评分的项目</p>
      </div>
      <template v-else>
        <div class="filter-section">
          <span class="total-count">全部评分 / {{ refVal2.length }}</span>
          <div class="filter-buttons">
            <button v-for="item in list" :key="item.value" class="filter-btn" :class="{ active: refVal3 === item.value }" @click="zz4(item.value)">{{ item.label }}</button>
          </div>
        </div>
        <div id="tour-rating-list" class="rating-list">
          <div v-for="(item_1, index) in val11" :key="item_1.id" :id='index === 0 ? "tour-first-rating-item" : undefined' class="rating-item" @click="zz5(item_1.id)">
            <div class="item-image-wrapper">
              <img v-if="item_1.url" :src="item_1.url" :alt="item_1.name" class="item-image" loading="lazy" />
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
                <h3 class="item-name">{{ item_1.name }}</h3>
                <div class="item-rating">
                  <span class="item-score">{{ item_1.averageScore.toFixed(1) }}分</span>
                  <div :id='index === 0 ? "tour-star-rating" : undefined' class="star-rating" @mouseleave="zz7(item_1.id)">
                    <button v-for="item_1 in 5" :key="item_1" class="star-btn" :class="{ filled: item_1 &lt;= zz8(item_1) }" @click="zz9(item_1, item_1, $event)" @mouseenter="zz6(item_1.id, item_1)">
                      <svg viewBox="0 0 24 24" stroke-width="1.5">
                        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
              <div class="item-meta">
                <span class="rating-count">{{ item_1.ratingCount }} 人评分</span>
              </div>
              <div v-if="item_1.topComment" class="hot-comment">
                <span class="comment-text">"{{ item_1.topComment.commentText }}"</span>
                <span class="comment-author">—— {{ item_1.topComment.nickname }}</span>
              </div>
              <div v-else class="hot-comment empty">
                <span class="comment-text">"TA还在等着你评论呢！"</span>
              </div>
            </div>
          </div>
        </div>
        <div class="feedback-prompt">
          <button id="tour-rating-feedback" class="feedback-link" @click="onClick">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <circle cx="12" cy="12" r="10" />
              <line x1="12" y1="8" x2="12" y2="16" />
              <line x1="8" y1="12" x2="16" y2="12" />
            </svg>
             没找到想要的评分项目？点我发起新建请求 
          </button>
        </div>
      </template>
    </main>
    {{ PageFooter }}{{ scopedStyle_zb0 }}
  </div>
</template>

<style scoped>
/*!
 * Smart-restored (UTF-8 decoded) CSS — annotated
 * Source : assets/RatingItemsPage-DK7Ro9I2.css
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
  animation: skeleton-pulse-a97d258e 1.5s ease-in-out infinite;
}
.skeleton-buttons {
  width: 150px;
  height: 28px;
  background: var(--color-border);
  border-radius: var(--radius-full);
  animation: skeleton-pulse-a97d258e 1.5s ease-in-out infinite;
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
  animation: skeleton-pulse-a97d258e 1.5s ease-in-out infinite;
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
  animation: skeleton-pulse-a97d258e 1.5s ease-in-out infinite;
}
.skeleton-rating {
  width: 80px;
  height: 16px;
  background: var(--color-border);
  border-radius: var(--radius-sm);
  animation: skeleton-pulse-a97d258e 1.5s ease-in-out infinite;
}
.skeleton-comment {
  width: 90%;
  height: 14px;
  background: var(--color-border);
  border-radius: var(--radius-sm);
  animation: skeleton-pulse-a97d258e 1.5s ease-in-out infinite;
}
/* ── 动画关键帧 @keyframes ── */
@keyframes skeleton-pulse-a97d258e {
  0%, to {
    opacity: 1;
  }
  50% {
    opacity: .5;
  }
}
.feedback-prompt {
  margin-top: var(--spacing-lg);
  text-align: center;
}
.feedback-link {
  display: inline-flex;
  align-items: center;
  gap: var(--spacing-xs);
  padding: var(--spacing-sm) var(--spacing-md);
  font-size: var(--text-sm);
  color: var(--color-primary);
  background: transparent;
  border: none;
  cursor: pointer;
  transition: opacity var(--transition-fast);
}
.feedback-link:hover {
  opacity: .8;
}
.feedback-link svg {
  width: 16px;
  height: 16px;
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
  .comment-text {
    font-size: var(--text-sm);
  }
  .comment-author {
    font-size: var(--text-xs);
  }
}
</style>
