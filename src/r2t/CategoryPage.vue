import { appProvider, withDirectives, directiveUm, inject, nextTick, onMounted, ref, useRouter, useToast, useUserStore, watch, withSlots } from "@/shared/runtime";
<script setup>
import { PageFooter } from "@/components/PageFooter.vue";
import { PageHeader } from "@/components/PageHeader.vue";


import { createRatingCommunityRatings } from "@/api/rating";

import { getRatingCommunityCategoriesById } from "@/api/rating";




import { scopedStyle_zb0 } from "@/components/FeedbackDrawer.vue";





const useRouter1 = useRouter();
const val2 = inject();
const useToast1 = useToast();
const useUserStore1 = useUserStore();
const { shouldStartTour, getCurrentStep, TourStep, saveStep, highlightElement, destroyDriver, isInStarRatingTour } = appProvider();
const val10 = applyDirectives(()=>Number(val2.params.categoryId));
const refVal = ref(true);
const refVal2 = ref(null);
const refVal3 = ref(false);
const refVal4 = ref(1);
const refVal5 = ref(false);
const refVal6 = ref("hot");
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
const refVal7 = ref("list");
const refVal8 = ref({});
const val11 = applyDirectives(()=>refVal2.value?.hasChildren ?? false);
const val12 = applyDirectives(()=>refVal2.value?.children ?? []);
const val13 = applyDirectives(()=>{
    const list1 = [
        ...refVal2.value?.ratingItems ?? []
    ];
    switch(refVal6.value){
        case "hot":
            return list1.sort((val1, val17)=>val17.ratingCount - val1.ratingCount);
        case "high":
            return list1.sort((val1, val17)=>val17.averageScore - val1.averageScore);
        case "low":
            return list1.sort((val1, val17)=>val1.averageScore - val17.averageScore);
        default:
            return list1;
    }
});
const val14 = applyDirectives(()=>{
    if (!refVal2.value?.breadcrumb) {
        return [];
    }
    const breadcrumb = refVal2.value.breadcrumb;
    return [
        {
            id: 0,
            name: breadcrumb.school.name,
            path: "/community"
        },
        ...breadcrumb.ancestors.map((val17)=>({
                id: val17.id,
                name: val17.name,
                path: `/community/category/${val17.id}`
            })),
        {
            id: breadcrumb.current.id,
            name: breadcrumb.current.name,
            path: ""
        }
    ];
});
const val15 = applyDirectives(()=>refVal2.value?.breadcrumb?.school?.id ?? null);
const val16 = applyDirectives(()=>{
    if (!refVal2.value?.breadcrumb) {
        return "";
    }
    const breadcrumb = refVal2.value.breadcrumb;
    return [
        breadcrumb.school.name,
        ...breadcrumb.ancestors.map((val17)=>val17.name),
        breadcrumb.current.name
    ].join(" > ");
});
function zz0(val1) {
    if (!useUserStore1.isLoggedIn) {
        useUserStore1.openLoginModal();
        return;
    }
    refVal4.value = val1;
    refVal5.value = false;
    refVal3.value = true;
}
function onClose() {
    refVal3.value = false;
}
function zz2() {
    refVal5.value = !refVal5.value;
}
function zz3() {
    refVal5.value = false;
}
function onSuccess() {}
async function zz5() {
    refVal.value = true;
    try {
        const val1 = await getRatingCommunityCategoriesById(val10.value);
        if (val1.data.code === 200) {
            refVal2.value = val1.data.data;
        } else {
            useToast1.error(val1.data.message || "获取分类详情失败");
        }
    } catch  {
        useToast1.error("获取分类详情失败");
    } finally{
        refVal.value = false;
    }
}
function zz6(val1) {
    useRouter1.push(`/community/category/${val1.id}`);
}
function zz7(val1) {
    useRouter1.push(`/community/item/${val1}`);
}
function zz8(val1) {
    refVal6.value = val1;
}
function zz9(val1, val17) {
    refVal8.value[val1] = val17;
}
function zz10(val1) {
    refVal8.value[val1] = 0;
}
function zz11(val1) {
    if (refVal8.value[val1.id]) {
        return refVal8.value[val1.id] ?? 0;
    }
    return val1.myStars || 0;
}
async function zz12(val1, stars, val18) {
    val18.stopPropagation();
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
        const val21 = await createRatingCommunityRatings({
            ratingItemId: val1.id,
            stars
        });
        if (val21.data.code === 200) {
            useToast1.success("评分成功");
        } else {
            val1.myStars = myStars;
            val1.myScore = myScore;
            useToast1.error(val21.data.message || "评分失败");
        }
    } catch  {
        val1.myStars = myStars;
        val1.myScore = myScore;
        useToast1.error("评分失败");
    }
}
const list2 = [
    "linear-gradient(135deg, #667eea, #764ba2)",
    "linear-gradient(135deg, #f093fb, #f5576c)",
    "linear-gradient(135deg, #4facfe, #00f2fe)",
    "linear-gradient(135deg, #43e97b, #38f9d7)",
    "linear-gradient(135deg, #fa709a, #fee140)",
    "linear-gradient(135deg, #a8edea, #fed6e3)"
];
function zz13(val1) {
    return list2[val1 % list2.length] || "linear-gradient(135deg, #667eea, #764ba2)";
}
watch(()=>val2.params.categoryId, (val1)=>{
    if (val1) {
        zz5();
    }
});
directiveUm(()=>{
    destroyDriver();
});
function zz19() {
    highlightElement("#tour-first-category", "查看评分项目", "点击选择子分类查看评分项目列表。", {
        side: "bottom",
        nextBtnText: "查看项目",
        onNextClick: ()=>{
            saveStep(TourStep.RATING_LIST_INTRO);
            destroyDriver();
            if (val12.value.length > 0) {
                zz6(val12.value[0]);
            }
        }
    });
}
function zz24() {
    const val1 = useUserStore1.isLoggedIn ? "点击星星可以直接对该项目进行评分。现在试试给它打个分吧！" : "点击星星可以直接对该项目进行评分。现在试试点击星星体验一下吧！（登录后即可真正评分）";
    highlightElement("#tour-star-rating", "快速评分", val1, {
        side: "left",
        nextBtnText: "进入详情",
        allowInteraction: true,
        onNextClick: ()=>{
            saveStep(TourStep.RATING_DETAIL_FEEDBACK);
            destroyDriver();
            if (val13.value.length > 0) {
                zz7(val13.value[0].id);
            }
        }
    });
}
function zz18() {
    highlightElement("#tour-category-feedback", "添加内容", "点击这个按钮可以创建新的分类或评分项目。", {
        side: "left",
        nextBtnText: "我知道了",
        onNextClick: ()=>{
            saveStep(TourStep.MINOR_SECTION_CLICK);
            destroyDriver();
            nextTick(()=>zz19());
        }
    });
}
function zz23() {
    highlightElement("#tour-first-rating-item", "评分项目", "这是一个单独的评分项目，你可以直接在这里查看总分、热门评论以及对它进行评分。", {
        side: "bottom",
        nextBtnText: "我知道了",
        onNextClick: ()=>{
            saveStep(TourStep.RATING_ITEM_STARS);
            destroyDriver();
            nextTick(()=>zz24());
        }
    });
}
function zz17() {
    highlightElement("#tour-category-grid", "选择子分类", "这里将显示该分类下的所有子分类，点击可以查看该分类内的评分项目。", {
        side: "bottom",
        nextBtnText: "我知道了",
        onNextClick: ()=>{
            saveStep(TourStep.MINOR_SECTION_FEEDBACK);
            destroyDriver();
            nextTick(()=>zz18());
        }
    });
}
function zz22() {
    highlightElement("#tour-rating-feedback", "添加内容", "点击这个按钮可以创建新的分类或评分项目。", {
        side: "left",
        nextBtnText: "我知道了",
        onNextClick: ()=>{
            saveStep(TourStep.RATING_ITEM_CARD);
            destroyDriver();
            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });
            setTimeout(()=>zz23(), 500);
        }
    });
}
function zz16(val1) {
    switch(val1){
        case TourStep.MINOR_SECTION_INTRO:
            zz17();
            break;
        case TourStep.MINOR_SECTION_FEEDBACK:
            zz18();
            break;
        case TourStep.MINOR_SECTION_CLICK:
            zz19();
            break;
    }
}
function zz21() {
    highlightElement("#tour-rating-list", "评分项目列表", "这里将显示该分类内的所有评分项目，你可以查看评分、热门评论，并对它们进行评分。", {
        side: "top",
        nextBtnText: "我知道了",
        onNextClick: ()=>{
            saveStep(TourStep.RATING_LIST_FEEDBACK);
            destroyDriver();
            window.scrollTo({
                top: document.body.scrollHeight,
                behavior: "smooth"
            });
            setTimeout(()=>zz22(), 500);
        }
    });
}
function zz14(val1) {
    const interval = setInterval(()=>{
        if (!refVal.value && refVal2.value && val11.value && val12.value.length > 0) {
            clearInterval(interval);
            setTimeout(()=>{
                zz16(val1);
            }, 300);
        }
    }, 100);
    setTimeout(()=>clearInterval(interval), 5000);
}
function zz20(val1) {
    switch(val1){
        case TourStep.RATING_LIST_INTRO:
            zz21();
            break;
        case TourStep.RATING_LIST_FEEDBACK:
            zz22();
            break;
        case TourStep.RATING_ITEM_CARD:
            zz23();
            break;
        case TourStep.RATING_ITEM_STARS:
            zz24();
            break;
    }
}
function zz15(val1) {
    const interval = setInterval(()=>{
        if (!refVal.value && refVal2.value && !val11.value && val13.value.length > 0) {
            clearInterval(interval);
            setTimeout(()=>{
                zz20(val1);
            }, 300);
        }
    }, 100);
    setTimeout(()=>clearInterval(interval), 5000);
}
onMounted(()=>{
    zz5();
    if (shouldStartTour()) {
        const val1 = getCurrentStep();
        if (val1 >= TourStep.MINOR_SECTION_INTRO && val1 <= TourStep.MINOR_SECTION_CLICK) {
            zz14(val1);
        } else if (val1 >= TourStep.RATING_LIST_INTRO && val1 <= TourStep.RATING_ITEM_STARS) {
            zz15(val1);
        }
    }
});
</script>

<template>
  <div class="page-container">
    {{ PageHeader }}
    <main class="page-content">
      <nav v-if="!refVal &amp;&amp; refVal2" class="breadcrumb-nav">
        <template v-for="(item, index) in val14">
          <router-link v-if="item.path" :to="item.path" class="breadcrumb-item">
            <template v-slot:default>
              <svg v-if="index === 0" class="breadcrumb-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                <polyline points="9 22 9 12 15 12 15 22" />
              </svg>
              {{ item.name }}
            </template>
          </router-link>
          <span v-else class="breadcrumb-item current">{{ item.name }}</span>
          <svg v-if="index &lt; val14.length - 1" class="breadcrumb-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <polyline points="9 18 15 12 9 6" />
          </svg>
        </template>
      </nav>
      <div v-if="refVal" class="loading-container">
        <div class="loading-spinner" />
        <p>加载中...</p>
      </div>
      <div v-else-if="refVal2 &amp;&amp; val11" class="content-container">
        <h1 class="page-title desktop-only">{{ refVal2.name }}</h1>
        <div v-if="val12.length === 0" class="empty-state-enhanced">
          <div class="empty-hero"><div class="empty-icon-large"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><line x1="3" y1="9" x2="21" y2="9"></line><line x1="9" y1="21" x2="9" y2="9"></line></svg></div><h2>这里还是一片空白</h2><p>成为第一个贡献者，帮助完善这个分类</p></div>
          <div class="action-cards">
            <button class="action-card" @click="zz0(1)"><div class="action-card-icon category"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"></path><line x1="12" y1="11" x2="12" y2="17"></line><line x1="9" y1="14" x2="15" y2="14"></line></svg></div><div class="action-card-content"><span class="action-card-title">新建子分类</span><span class="action-card-desc">添加一个新的分类层级</span></div></button>
            <button class="action-card" @click="zz0(2)"><div class="action-card-icon item"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg></div><div class="action-card-content"><span class="action-card-title">新建评分项目</span><span class="action-card-desc">直接创建可评分的内容</span></div></button>
          </div>
        </div>
        <div v-else id="tour-category-grid" class="section-grid">
          <div v-for="(item, index) in val12" :key="item.id" :id='index === 0 ? "tour-first-category" : undefined' class="section-card" @click="zz6(item)">
            <div class="section-cover">
              <img v-if="item.imageUrl" :src="item.imageUrl" :alt="item.name" loading="lazy" />
              <div v-else class="section-placeholder" :style="{ background: zz13(index) }">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                  <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
                  <line x1="3" y1="9" x2="21" y2="9" />
                  <line x1="9" y1="21" x2="9" y2="9" />
                </svg>
              </div>
              <div v-if="item.hasChildren" class="count-badge">{{ item.childrenCount }} 个子分类 </div>
              <div v-else-if="item.itemCount > 0" class="count-badge">{{ item.itemCount }} 个项目 </div>
            </div>
            <div class="section-info">
              <h3 class="section-name">{{ item.name }}</h3>
              <p v-if="item.description" class="section-desc">{{ item.description }}</p>
            </div>
          </div>
        </div>
      </div>
      <template v-else-if="refVal2">
        <div v-if="val13.length > 0" class="filter-bar">
          <nav class="filter-nav">
            <span class="filter-count">{{ refVal2?.ratingItems?.length ?? 0 }} 个评分</span>
            <span class="filter-separator" />
            <div class="filter-buttons">
              <button v-for="item in list" :key="item.value" class="filter-btn" :class="{ active: refVal6 === item.value }" @click="zz8(item.value)">{{ item.label }}</button>
            </div>
          </nav>
          <div class="view-toggle">
            <button class="view-btn" :class='{ active: refVal7 === "list" }' @click='refVal7 = "list"' title="列表视图"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="8" y1="6" x2="21" y2="6"></line><line x1="8" y1="12" x2="21" y2="12"></line><line x1="8" y1="18" x2="21" y2="18"></line><line x1="3" y1="6" x2="3.01" y2="6"></line><line x1="3" y1="12" x2="3.01" y2="12"></line><line x1="3" y1="18" x2="3.01" y2="18"></line></svg></button>
            <button class="view-btn" :class='{ active: refVal7 === "grid" }' @click='refVal7 = "grid"' title="网格视图"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7"></rect><rect x="14" y="3" width="7" height="7"></rect><rect x="14" y="14" width="7" height="7"></rect><rect x="3" y="14" width="7" height="7"></rect></svg></button>
          </div>
        </div>
        <div v-if="val13.length === 0" class="empty-state-enhanced">
          <div class="empty-hero">
            <div class="empty-icon-large">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
              </svg>
            </div>
            <h2>这里还是一片空白</h2>
            <p>成为第一个贡献者，帮助完善这个分类</p>
          </div>
          <div class="action-cards">
            <button class="action-card" @click="zz0(1)"><div class="action-card-icon category"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"></path><line x1="12" y1="11" x2="12" y2="17"></line><line x1="9" y1="14" x2="15" y2="14"></line></svg></div><div class="action-card-content"><span class="action-card-title">新建子分类</span><span class="action-card-desc">添加一个新的分类层级</span></div></button>
            <button class="action-card" @click="zz0(2)"><div class="action-card-icon item"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg></div><div class="action-card-content"><span class="action-card-title">新建评分项目</span><span class="action-card-desc">直接创建可评分的内容</span></div></button>
          </div>
        </div>
        {{ withSlots }}
      </template>
      <div v-else class="empty-container">
        <div class="empty-icon">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
            <circle cx="12" cy="12" r="10" />
            <path d="M8 15h8M9 9h.01M15 9h.01" />
          </svg>
        </div>
        <h2>分类不存在</h2>
        <p>该分类可能已被删除或不存在</p>
      </div>
    </main>
    {{ PageFooter }}
    <div v-if="refVal2 &amp;&amp; !refVal" id="tour-rating-feedback" class="fab-container">
      {{ withSlots }}{{ withSlots }}
      <button id="tour-category-feedback" class="fab-button" :class="{ expanded: refVal5 }" @click="zz2">
        <svg class="fab-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
          <line x1="12" y1="5" x2="12" y2="19" />
          <line x1="5" y1="12" x2="19" y2="12" />
        </svg>
      </button>
    </div>
    {{ scopedStyle_zb0 }}
  </div>
</template>

<style scoped>
/*!
 * Smart-restored (UTF-8 decoded) CSS — annotated
 * Source : assets/CategoryPage-CLZB6sST.css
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
.content-container {
  max-width: 1200px;
  margin: 0 auto;
}
.breadcrumb-nav {
  display: inline-flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 6px;
  padding: 8px 12px;
  margin-bottom: var(--spacing-md);
  font-size: var(--text-xs);
  background: var(--color-card);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
}
.breadcrumb-icon {
  width: 14px;
  height: 14px;
  flex-shrink: 0;
}
.breadcrumb-chevron {
  width: 14px;
  height: 14px;
  color: var(--color-text-placeholder);
  flex-shrink: 0;
}
.breadcrumb-item {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  color: var(--color-text-secondary);
  text-decoration: none;
  padding: 4px 8px;
  border-radius: var(--radius-md);
  transition: all var(--transition-fast);
}
.breadcrumb-item:hover:not(.current) {
  color: var(--color-primary);
  background: var(--color-primary-bg);
}
.breadcrumb-item.current {
  color: var(--color-text);
  font-weight: var(--font-medium);
  background: var(--color-primary-bg);
}
.page-title {
  font-size: var(--text-2xl);
  font-weight: var(--font-bold);
  margin-bottom: var(--spacing-lg);
}
.desktop-only {
  display: none;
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
  animation: spin-dffedfa0 .8s linear infinite;
  margin-bottom: var(--spacing-md);
}
/* ── 动画关键帧 @keyframes ── */
@keyframes spin-dffedfa0 {
  to {
    transform: rotate(360deg);
  }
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
.section-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: var(--spacing-sm);
}
.section-card {
  display: flex;
  flex-direction: column;
  background: var(--color-card);
  border-radius: var(--radius-lg);
  overflow: hidden;
  cursor: pointer;
  transition: all var(--transition-fast);
  box-shadow: 0 2px 8px #0000000a;
}
.section-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 16px #00000014;
}
.section-card:active {
  transform: translateY(0);
}
.section-cover {
  position: relative;
  aspect-ratio: 16 / 10;
  overflow: hidden;
}
.section-cover img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.section-placeholder {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
}
.section-placeholder svg {
  width: 36px;
  height: 36px;
  color: #fff;
  opacity: .8;
}
.count-badge {
  position: absolute;
  bottom: var(--spacing-xs);
  right: var(--spacing-xs);
  padding: 2px 8px;
  background: #0009;
  -webkit-backdrop-filter: blur(8px);
  backdrop-filter: blur(8px);
  border-radius: var(--radius-sm);
  font-size: 10px;
  font-weight: var(--font-medium);
  color: #fff;
}
.section-info {
  flex: 1;
  padding: var(--spacing-sm);
  display: flex;
  flex-direction: column;
  gap: 2px;
}
.section-name {
  font-size: var(--text-sm);
  font-weight: var(--font-semibold);
  line-height: 1.3;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.section-desc {
  font-size: var(--text-xs);
  color: var(--color-text-secondary);
  line-height: 1.4;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.filter-bar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: var(--spacing-sm);
  margin-bottom: var(--spacing-md);
}
.filter-nav {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 6px 10px;
  font-size: var(--text-xs);
  background: var(--color-card);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
}
.filter-count {
  color: var(--color-text-secondary);
  font-weight: var(--font-medium);
  padding: 2px 6px;
}
.filter-separator {
  width: 1px;
  height: 14px;
  background: var(--color-border);
}
.filter-buttons {
  display: flex;
  gap: 2px;
}
.filter-btn {
  padding: 4px 10px;
  font-size: var(--text-xs);
  font-weight: var(--font-medium);
  color: var(--color-text-secondary);
  background: transparent;
  border: none;
  border-radius: var(--radius-md);
  cursor: pointer;
  transition: all .15s ease;
}
.filter-btn:hover:not(.active) {
  color: var(--color-text);
  background: var(--color-primary-bg);
}
.filter-btn.active {
  color: var(--color-primary);
  background: var(--color-primary-bg);
}
.view-toggle {
  display: flex;
  gap: 2px;
  padding: 4px;
  background: var(--color-card);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
}
.view-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  background: transparent;
  border: none;
  border-radius: var(--radius-md);
  color: var(--color-text-placeholder);
  cursor: pointer;
  transition: all .15s ease;
}
.view-btn svg {
  width: 16px;
  height: 16px;
}
.view-btn:hover:not(.active) {
  color: var(--color-text-secondary);
  background: var(--color-border);
}
.view-btn.active {
  color: var(--color-primary);
  background: var(--color-primary-bg);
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
.rating-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: var(--spacing-sm);
}
.grid-item {
  display: flex;
  flex-direction: column;
  background: var(--color-card);
  border-radius: var(--radius-lg);
  overflow: hidden;
  cursor: pointer;
  transition: all .2s ease;
}
.grid-item:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px #00000014;
}
.grid-item:active {
  transform: translateY(0);
}
.grid-item-cover {
  position: relative;
  aspect-ratio: 1;
  overflow: hidden;
}
.grid-item-cover img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.grid-item-placeholder {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
}
.grid-item-placeholder svg {
  width: 28px;
  height: 28px;
  color: #fff;
  opacity: .8;
}
.grid-item-score {
  position: absolute;
  top: var(--spacing-xs);
  right: var(--spacing-xs);
  padding: 2px 6px;
  background: #0009;
  -webkit-backdrop-filter: blur(4px);
  backdrop-filter: blur(4px);
  border-radius: var(--radius-sm);
  font-size: 11px;
  font-weight: var(--font-bold);
  color: var(--color-warning);
}
.grid-item-info {
  padding: var(--spacing-xs);
  display: flex;
  flex-direction: column;
  gap: 2px;
}
.grid-item-name {
  font-size: var(--text-xs);
  font-weight: var(--font-medium);
  line-height: 1.3;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.grid-item-count {
  font-size: 10px;
  color: var(--color-text-placeholder);
}
.empty-state-enhanced {
  text-align: center;
  padding: var(--spacing-2xl) var(--spacing-md);
  max-width: 420px;
  margin: 0 auto;
}
.empty-hero {
  margin-bottom: var(--spacing-xl);
}
.empty-icon-large {
  width: 80px;
  height: 80px;
  margin: 0 auto var(--spacing-md);
  display: flex;
  align-items: center;
  justify-content: center;
  background: transparent;
  color: var(--color-text-placeholder);
  opacity: .6;
}
.empty-icon-large svg {
  width: 64px;
  height: 64px;
  stroke-width: 1;
}
.empty-hero h2 {
  font-size: var(--text-lg);
  font-weight: var(--font-semibold);
  margin-bottom: var(--spacing-xs);
  color: var(--color-text);
}
.empty-hero p {
  font-size: var(--text-sm);
  color: var(--color-text-secondary);
  line-height: 1.5;
}
.action-cards {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-sm);
}
.action-card {
  display: flex;
  align-items: center;
  gap: var(--spacing-md);
  padding: var(--spacing-md) var(--spacing-lg);
  background: var(--color-card);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-xl);
  cursor: pointer;
  transition: all .2s ease;
  text-align: left;
}
.action-card:hover {
  border-color: transparent;
  background: var(--color-card);
  box-shadow: 0 2px 12px #0000000f, 0 0 0 1px var(--color-primary-light, rgba(99, 102, 241, .2));
}
.action-card:active {
  transform: scale(.98);
}
.action-card-icon {
  width: 40px;
  height: 40px;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: var(--radius-lg);
  transition: transform .2s ease;
}
.action-card:hover .action-card-icon {
  transform: scale(1.05);
}
.action-card-icon.category {
  background: #6366f11a;
  color: var(--color-primary);
}
.action-card-icon.item {
  background: #fb923c1a;
  color: var(--color-warning);
}
.action-card-icon svg {
  width: 20px;
  height: 20px;
}
.action-card-content {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 2px;
}
.action-card-title {
  font-size: var(--text-sm);
  font-weight: var(--font-medium);
  color: var(--color-text);
}
.action-card-desc {
  font-size: var(--text-xs);
  color: var(--color-text-placeholder);
}
.action-card:after {
  content: "";
  width: 16px;
  height: 16px;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='%239ca3af' stroke-width='2'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' d='M9 5l7 7-7 7'/%3E%3C/svg%3E");
  background-size: contain;
  opacity: .4;
  transition: all .2s ease;
}
.action-card:hover:after {
  opacity: .8;
  transform: translate(2px);
}
.fab-container {
  position: fixed;
  right: var(--spacing-md);
  bottom: calc(var(--spacing-md) + env(safe-area-inset-bottom, 0px));
  z-index: 100;
}
.fab-overlay {
  position: fixed;
  inset: 0;
  background: #00000026;
  -webkit-backdrop-filter: blur(4px);
  backdrop-filter: blur(4px);
  z-index: -1;
}
.fab-menu {
  position: absolute;
  right: 0;
  bottom: 52px;
  display: flex;
  flex-direction: column;
  gap: 2px;
  padding: var(--spacing-xs);
  background: #ffffffd9;
  -webkit-backdrop-filter: blur(16px);
  backdrop-filter: blur(16px);
  border: 1px solid rgba(0, 0, 0, .06);
  border-radius: var(--radius-lg);
  box-shadow: 0 4px 20px #00000014;
  min-width: 140px;
}
:root.dark .fab-menu {
  background: #282828d9;
  border-color: #ffffff14;
}
.fab-menu-item {
  display: flex;
  align-items: center;
  gap: var(--spacing-sm);
  padding: var(--spacing-xs) var(--spacing-sm);
  font-size: var(--text-xs);
  font-weight: var(--font-normal);
  color: var(--color-text-secondary);
  background: transparent;
  border: none;
  border-radius: var(--radius-md);
  cursor: pointer;
  transition: all var(--transition-fast);
  white-space: nowrap;
}
.fab-menu-item:hover {
  background: var(--color-primary-bg);
  color: var(--color-primary);
}
.fab-menu-item svg {
  width: 15px;
  height: 15px;
  flex-shrink: 0;
  opacity: .6;
}
.fab-menu-item:hover svg {
  opacity: 1;
}
.fab-button {
  width: 42px;
  height: 42px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #fffffff2;
  -webkit-backdrop-filter: blur(16px);
  backdrop-filter: blur(16px);
  color: var(--color-primary);
  border: 1px solid rgba(0, 0, 0, .08);
  border-radius: var(--radius-lg);
  cursor: pointer;
  box-shadow: 0 2px 12px #0000001a, 0 0 0 1px #0000000a;
  transition: all var(--transition-fast);
}
:root.dark .fab-button {
  background: #323232f2;
  border-color: #ffffff1f;
  box-shadow: 0 2px 12px #0000004d, 0 0 0 1px #ffffff0d;
}
.fab-button:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 16px #0000001f, 0 0 0 1px #0000000a;
}
:root.dark .fab-button:hover {
  box-shadow: 0 4px 16px #0006, 0 0 0 1px #ffffff14;
}
.fab-button:active {
  transform: scale(.95);
}
.fab-button.expanded {
  background: var(--color-primary);
  color: #fff;
  border-color: transparent;
  transform: rotate(45deg);
}
.fab-button.expanded:hover {
  transform: rotate(45deg) translateY(-2px);
}
.fab-icon {
  width: 20px;
  height: 20px;
  stroke-width: 1.5;
  transition: transform var(--transition-fast);
}
.fade-enter-active,
.fade-leave-active {
  transition: opacity var(--transition-fast);
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
.fab-menu-enter-active,
.fab-menu-leave-active {
  transition: all var(--transition-fast);
  transform-origin: bottom right;
}
.fab-menu-enter-from,
.fab-menu-leave-to {
  opacity: 0;
  transform: scale(.9) translateY(8px);
}
.view-container {
  width: 100%;
}
.list-move,
.grid-move {
  transition: transform .4s cubic-bezier(.25, .8, .25, 1);
}
.list-leave-active,
.grid-leave-active {
  position: absolute;
  opacity: 0;
}
.list-enter-active,
.grid-enter-active {
  transition: all .3s ease;
}
.list-enter-from,
.grid-enter-from {
  opacity: 0;
  transform: translateY(20px);
}
.view-switch-enter-active,
.view-switch-leave-active {
  transition: all .25s cubic-bezier(.4, 0, .2, 1);
}
.view-switch-enter-from {
  opacity: 0;
  transform: scale(.96);
}
.view-switch-leave-to {
  opacity: 0;
  transform: scale(1.02);
}
/* ── 媒体查询 @media ── */
@media (min-width: 640px) {
  .breadcrumb-nav {
    font-size: var(--text-sm);
  }
}
/* ── 媒体查询 @media ── */
@media (min-width: 1024px) {
  .desktop-only {
    display: block;
  }
  .page-content {
    padding: var(--spacing-xl);
    max-width: 900px;
  }
  .section-grid {
    grid-template-columns: repeat(4, 1fr);
    gap: var(--spacing-md);
  }
  .section-placeholder svg {
    width: 48px;
    height: 48px;
  }
  .section-info {
    padding: var(--spacing-md);
  }
  .section-name {
    font-size: var(--text-base);
  }
  .section-desc {
    font-size: var(--text-sm);
  }
  .filter-bar {
    margin-bottom: var(--spacing-lg);
  }
  .filter-nav {
    font-size: var(--text-sm);
    padding: 8px 12px;
  }
  .filter-btn {
    padding: 6px 14px;
    font-size: var(--text-sm);
  }
  .view-btn {
    width: 32px;
    height: 32px;
  }
  .view-btn svg {
    width: 18px;
    height: 18px;
  }
  .rating-list {
    gap: var(--spacing-md);
  }
  .rating-grid {
    grid-template-columns: repeat(4, 1fr);
    gap: var(--spacing-md);
  }
  .grid-item-info {
    padding: var(--spacing-sm);
  }
  .grid-item-name {
    font-size: var(--text-sm);
  }
  .grid-item-count {
    font-size: var(--text-xs);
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
  .fab-container {
    right: var(--spacing-lg);
    bottom: calc(var(--spacing-lg) + env(safe-area-inset-bottom, 0px));
  }
  .action-cards {
    max-width: 480px;
  }
  .action-card {
    padding: var(--spacing-md) var(--spacing-xl);
  }
}
</style>
