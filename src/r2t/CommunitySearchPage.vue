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
        <div v-for="item in 4" :key="item" class="skeleton-item"><div class="skeleton-image" data-v-0deb6a1a></div><div class="skeleton-content" data-v-0deb6a1a><div class="skeleton-title" data-v-0deb6a1a></div><div class="skeleton-rating" data-v-0deb6a1a></div><div class="skeleton-comment" data-v-0deb6a1a></div></div></div>
      </div>
      <div v-else-if="refVal5 &amp;&amp; refVal2.length === 0" class="empty-container"><div class="empty-icon warning" data-v-0deb6a1a><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" data-v-0deb6a1a><circle cx="12" cy="12" r="10" data-v-0deb6a1a></circle><line x1="12" y1="8" x2="12" y2="12" data-v-0deb6a1a></line><line x1="12" y1="16" x2="12.01" y2="16" data-v-0deb6a1a></line></svg></div><h2 data-v-0deb6a1a>未找到相关结果</h2><p data-v-0deb6a1a>换个关键词试试吧</p></div>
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

<style scoped src="@/styles/pages/CommunitySearchPage.css"></style>
