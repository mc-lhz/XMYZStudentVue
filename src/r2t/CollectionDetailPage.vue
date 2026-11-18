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
        <div class="collection-header-skeleton" data-v-547bebe4><div class="skeleton-cover" data-v-547bebe4></div><div class="skeleton-info" data-v-547bebe4><div class="skeleton-title" data-v-547bebe4></div><div class="skeleton-desc" data-v-547bebe4></div></div></div><div class="skeleton-filter" data-v-547bebe4><div class="skeleton-total" data-v-547bebe4></div><div class="skeleton-buttons" data-v-547bebe4></div></div>
        <div class="skeleton-list">
          <div v-for="item in 4" :key="item" class="skeleton-item"><div class="skeleton-image" data-v-547bebe4></div><div class="skeleton-content" data-v-547bebe4><div class="skeleton-title" data-v-547bebe4></div><div class="skeleton-rating" data-v-547bebe4></div><div class="skeleton-comment" data-v-547bebe4></div></div></div>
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

<style scoped src="@/styles/pages/CollectionDetailPage.css"></style>
