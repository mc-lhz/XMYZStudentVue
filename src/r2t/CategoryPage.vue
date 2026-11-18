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
          <div class="empty-hero" data-v-dffedfa0><div class="empty-icon-large" data-v-dffedfa0><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" data-v-dffedfa0><rect x="3" y="3" width="18" height="18" rx="2" ry="2" data-v-dffedfa0></rect><line x1="3" y1="9" x2="21" y2="9" data-v-dffedfa0></line><line x1="9" y1="21" x2="9" y2="9" data-v-dffedfa0></line></svg></div><h2 data-v-dffedfa0>这里还是一片空白</h2><p data-v-dffedfa0>成为第一个贡献者，帮助完善这个分类</p></div>
          <div class="action-cards">
            <button class="action-card" @click="zz0(1)"><div class="action-card-icon category" data-v-dffedfa0><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" data-v-dffedfa0><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z" data-v-dffedfa0></path><line x1="12" y1="11" x2="12" y2="17" data-v-dffedfa0></line><line x1="9" y1="14" x2="15" y2="14" data-v-dffedfa0></line></svg></div><div class="action-card-content" data-v-dffedfa0><span class="action-card-title" data-v-dffedfa0>新建子分类</span><span class="action-card-desc" data-v-dffedfa0>添加一个新的分类层级</span></div></button>
            <button class="action-card" @click="zz0(2)"><div class="action-card-icon item" data-v-dffedfa0><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" data-v-dffedfa0><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" data-v-dffedfa0></polygon></svg></div><div class="action-card-content" data-v-dffedfa0><span class="action-card-title" data-v-dffedfa0>新建评分项目</span><span class="action-card-desc" data-v-dffedfa0>直接创建可评分的内容</span></div></button>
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
            <button class="view-btn" :class='{ active: refVal7 === "list" }' @click='refVal7 = "list"' title="列表视图"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" data-v-dffedfa0><line x1="8" y1="6" x2="21" y2="6" data-v-dffedfa0></line><line x1="8" y1="12" x2="21" y2="12" data-v-dffedfa0></line><line x1="8" y1="18" x2="21" y2="18" data-v-dffedfa0></line><line x1="3" y1="6" x2="3.01" y2="6" data-v-dffedfa0></line><line x1="3" y1="12" x2="3.01" y2="12" data-v-dffedfa0></line><line x1="3" y1="18" x2="3.01" y2="18" data-v-dffedfa0></line></svg></button>
            <button class="view-btn" :class='{ active: refVal7 === "grid" }' @click='refVal7 = "grid"' title="网格视图"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" data-v-dffedfa0><rect x="3" y="3" width="7" height="7" data-v-dffedfa0></rect><rect x="14" y="3" width="7" height="7" data-v-dffedfa0></rect><rect x="14" y="14" width="7" height="7" data-v-dffedfa0></rect><rect x="3" y="14" width="7" height="7" data-v-dffedfa0></rect></svg></button>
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
            <button class="action-card" @click="zz0(1)"><div class="action-card-icon category" data-v-dffedfa0><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" data-v-dffedfa0><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z" data-v-dffedfa0></path><line x1="12" y1="11" x2="12" y2="17" data-v-dffedfa0></line><line x1="9" y1="14" x2="15" y2="14" data-v-dffedfa0></line></svg></div><div class="action-card-content" data-v-dffedfa0><span class="action-card-title" data-v-dffedfa0>新建子分类</span><span class="action-card-desc" data-v-dffedfa0>添加一个新的分类层级</span></div></button>
            <button class="action-card" @click="zz0(2)"><div class="action-card-icon item" data-v-dffedfa0><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" data-v-dffedfa0><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" data-v-dffedfa0></polygon></svg></div><div class="action-card-content" data-v-dffedfa0><span class="action-card-title" data-v-dffedfa0>新建评分项目</span><span class="action-card-desc" data-v-dffedfa0>直接创建可评分的内容</span></div></button>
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

<style scoped src="@/styles/pages/CategoryPage.css"></style>
