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
          <div v-for="item in 4" :key="item" class="skeleton-item"><div class="skeleton-image" data-v-a97d258e></div><div class="skeleton-content" data-v-a97d258e><div class="skeleton-title" data-v-a97d258e></div><div class="skeleton-rating" data-v-a97d258e></div><div class="skeleton-comment" data-v-a97d258e></div></div></div>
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

<style scoped src="@/styles/pages/RatingItemsPage.css"></style>
