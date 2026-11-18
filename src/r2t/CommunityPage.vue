import { appProvider, directiveUm, nextTick, onMounted, ref, useRouter, useToast, useUserStore } from "@/shared/runtime";
<script setup>
import { PageFooter } from "@/components/PageFooter.vue";
import { PageHeader } from "@/components/PageHeader.vue";


import { getRatingCommunityCollections } from "@/api/rating";
import { getRatingCommunityHotItems } from "@/api/rating";
import { getRatingCommunityRandomItems } from "@/api/rating";
import { getRatingCommunitySchoolsCategoriesById } from "@/api/rating";
import { getRatingSectionName } from "@/api/ratingConst";






const local_zb63 = 1;
const useRouter1 = useRouter();
const useToast1 = useToast();
const useUserStore1 = useUserStore();
const { shouldStartTour, getCurrentStep, TourStep, saveStep, highlightElement, showCenteredPopover, destroyDriver, completeTour, forceStartTour } = appProvider();
function zz0() {
    if (!useUserStore1.isLoggedIn) {
        useUserStore1.openLoginModal();
        return;
    }
    useRouter1.push("/community/contributions");
}
const refVal = ref(true);
const refVal2 = ref([]);
const refVal3 = ref([]);
const refVal4 = ref([]);
const refVal5 = ref([]);
const refVal6 = ref(true);
const refVal7 = ref(false);
const refVal8 = ref(true);
async function zz2() {
    refVal.value = true;
    try {
        const val1 = await getRatingCommunitySchoolsCategoriesById(local_zb63);
        if (val1.data.code === 200) {
            refVal2.value = val1.data.data;
        } else {
            useToast1.error(val1.data.message || "获取分类列表失败");
        }
    } catch  {
        useToast1.error("获取分类列表失败");
    } finally{
        refVal.value = false;
    }
}
async function zz3() {
    refVal6.value = true;
    try {
        const val1 = await getRatingCommunityHotItems(8);
        if (val1.data.code === 200) {
            refVal3.value = val1.data.data;
        }
    } catch  {} finally{
        refVal6.value = false;
    }
}
async function zz4() {
    refVal7.value = true;
    try {
        const val1 = await getRatingCommunityRandomItems(local_zb63, 8);
        if (val1.data.code === 200) {
            refVal4.value = val1.data.data.sort((val11, val12)=>{
                if (val11.url && !val12.url) {
                    return -1;
                }
                if (!val11.url && val12.url) {
                    return 1;
                }
                return 0;
            });
        }
    } catch  {} finally{
        refVal7.value = false;
    }
}
async function zz5() {
    refVal8.value = true;
    try {
        const val1 = await getRatingCommunityCollections();
        if (val1.data.code === 200) {
            refVal5.value = val1.data.data;
        }
    } catch  {} finally{
        refVal8.value = false;
    }
}
async function zz6() {
    await zz4();
}
function zz7(val1) {
    useRouter1.push(`/community/item/${val1.id}`);
}
function zz8(val1) {
    useRouter1.push(`/community/collection/${val1.id}`);
}
function zz9(averageScore) {
    return averageScore.toFixed(1);
}
function zz10(val1) {
    useRouter1.push(`/community/category/${val1.id}`);
}
function zz11(name) {
    if (name.includes("食堂") || name.includes("档口") || name.includes("餐")) {
        return "utensils";
    }
    if (name.includes("建筑") || name.includes("楼") || name.includes("馆")) {
        return "building";
    }
    if (name.includes("考试") || name.includes("测验") || name.includes("课程")) {
        return "clipboard";
    }
    if (name.includes("活动") || name.includes("社团")) {
        return "users";
    }
    return "star";
}
directiveUm(()=>{
    destroyDriver();
});
function zz14() {
    highlightElement("#tour-explore-section", "探索分区", "你可以在这里根据分类入口找到所有评分项目。", {
        side: "bottom",
        nextBtnText: "选择分区",
        onNextClick: ()=>{
            saveStep(TourStep.MINOR_SECTION_INTRO);
            destroyDriver();
            if (refVal2.value.length > 0) {
                zz10(refVal2.value[0]);
            }
        }
    });
}
function zz20() {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
    setTimeout(()=>{
        showCenteredPopover("欢迎来到评分社区", `<p style="margin-bottom: 12px;">我们希望你能够尽可能真实客观地进行评分，共同维护评分社区的良好氛围！</p><p style="font-family: 'Georgia', serif; font-style: italic; color: var(--color-text-secondary); font-size: 0.9em;">—— 2023届玄学狗狗倾情设计</p>`, {
            doneBtnText: "开始探索",
            onNextClick: ()=>{
                completeTour();
                destroyDriver();
            }
        });
    }, 500);
}
function zz12() {
    const interval = setInterval(()=>{
        if (!refVal.value && refVal2.value.length > 0) {
            clearInterval(interval);
            setTimeout(()=>{
                zz14();
            }, 300);
        }
    }, 100);
    setTimeout(()=>clearInterval(interval), 5000);
}
function zz19() {
    if (refVal5.value.length === 0) {
        saveStep(TourStep.COMMUNITY_FINAL);
        zz20();
        return;
    }
    highlightElement("#tour-collection-section", "精选合集", "这里有部分热门项目的合集，从这里进入能更快找到你想要的内容。", {
        side: "top",
        onNextClick: ()=>{
            saveStep(TourStep.COMMUNITY_FINAL);
            destroyDriver();
            nextTick(()=>zz20());
        }
    });
}
function zz1() {
    forceStartTour(TourStep.COMMUNITY_EXPLORE);
    zz12();
}
function zz18() {
    highlightElement("#tour-refresh-btn", "换一批", "你也可以点击它来刷新随机推荐的内容。", {
        side: "left",
        onNextClick: ()=>{
            saveStep(TourStep.COMMUNITY_COLLECTION);
            destroyDriver();
            nextTick(()=>zz19());
        }
    });
}
function zz17() {
    highlightElement("#tour-random-section", "随机发现", "这里会随机刷新一些评分项目，帮助你发现更多有趣的内容。", {
        side: "top",
        onNextClick: ()=>{
            saveStep(TourStep.COMMUNITY_REFRESH);
            destroyDriver();
            nextTick(()=>zz18());
        }
    });
}
function zz16() {
    window.scrollTo({
        top: document.body.scrollHeight,
        behavior: "smooth"
    });
    setTimeout(()=>{
        highlightElement("#tour-hot-section", "热门评分", "这里可以看到评分人数最多的评分项目。", {
            side: "top",
            onNextClick: ()=>{
                saveStep(TourStep.COMMUNITY_RANDOM);
                destroyDriver();
                nextTick(()=>zz17());
            }
        });
    }, 500);
}
function zz15(val1) {
    switch(val1){
        case TourStep.COMMUNITY_HOT:
            zz16();
            break;
        case TourStep.COMMUNITY_RANDOM:
            zz17();
            break;
        case TourStep.COMMUNITY_REFRESH:
            zz18();
            break;
        case TourStep.COMMUNITY_COLLECTION:
            zz19();
            break;
        case TourStep.COMMUNITY_FINAL:
            zz20();
            break;
    }
}
function zz13(val1) {
    const interval = setInterval(()=>{
        if (!refVal.value && !refVal6.value && !refVal7.value) {
            clearInterval(interval);
            setTimeout(()=>{
                zz15(val1);
            }, 300);
        }
    }, 100);
    setTimeout(()=>clearInterval(interval), 5000);
}
onMounted(()=>{
    zz2();
    zz3();
    zz4();
    zz5();
    if (shouldStartTour()) {
        const val1 = getCurrentStep();
        if (val1 === TourStep.COMMUNITY_EXPLORE) {
            zz12();
        } else if (val1 >= TourStep.COMMUNITY_HOT && val1 <= TourStep.COMMUNITY_FINAL) {
            zz13(val1);
        }
    }
});
</script>

<template>
  <div class="page-container">
    <PageHeader back-to="/" />
    <main class="page-content">
      <div class="top-section">
        <div class="search-box" @click='$router.push("/community/search")'>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
            <circle cx="11" cy="11" r="8" />
            <path d="m21 21-4.35-4.35" />
          </svg>
          <span>搜索食堂、建筑、课程...</span>
        </div>
        <div class="quick-actions">
          <button class="quick-action-btn" @click="zz0">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
              <path d="M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2" />
              <rect x="9" y="3" width="6" height="4" rx="1" />
            </svg>
          </button>
          <button class="quick-action-btn guide-btn" @click="zz1">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <circle cx="12" cy="12" r="10" />
              <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
              <circle cx="12" cy="17" r="0.5" fill="currentColor" />
            </svg>
            <span>引导</span>
          </button>
        </div>
      </div>
      <div id="tour-explore-section" class="category-pills-wrapper">
        <div class="category-pills" :class='{ "first-load": !refVal }'>
          <div v-if="refVal" v-for="item in 4" :key="item" class="category-pill-skeleton" />
          <button v-else v-for="(item, index) in refVal2" :key="item.id" :id='index === 0 ? "tour-first-category" : undefined' class="category-pill" :class="`category-pill-${index % 4 + 1}`" @click="zz10(item)">
            <svg v-if="zz11(item.name) === 'utensils'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
              <path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2" />
              <path d="M7 2v20" />
              <path d="M21 15V2v0a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3zm0 0v7" />
            </svg>
            <svg v-else-if="zz11(item.name) === 'building'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
              <rect x="4" y="2" width="16" height="20" rx="2" ry="2" />
              <path d="M9 22v-4h6v4" />
              <path d="M8 6h.01M16 6h.01M12 6h.01M8 10h.01M16 10h.01M12 10h.01M8 14h.01M16 14h.01M12 14h.01" />
            </svg>
            <svg v-else-if="zz11(item.name) === 'clipboard'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
              <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" />
              <rect x="8" y="2" width="8" height="4" rx="1" ry="1" />
              <path d="M9 12h6M9 16h6" />
            </svg>
            <svg v-else-if="zz11(item.name) === 'users'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
              <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
              <circle cx="9" cy="7" r="4" />
              <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
              <path d="M16 3.13a4 4 0 0 1 0 7.75" />
            </svg>
            <svg v-else viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
              <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
            </svg>
            <span>{{ item.name }}</span>
            <svg class="pill-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </button>
        </div>
        <div class="category-pills-fade" />
      </div>
      <div id="tour-hot-section" class="content-card hot-section">
        <div class="card-header">
          <h2 class="card-header-title">
            <svg class="title-icon hot" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 23c-4.97 0-9-3.58-9-8 0-1.95.7-3.76 1.86-5.14A7.5 7.5 0 0 1 9 5c0 .91.2 1.76.56 2.53.49 1.03 1.24 1.91 2.19 2.55A6.18 6.18 0 0 0 12 5.5a5.87 5.87 0 0 1 5.14 3A9.03 9.03 0 0 1 21 15c0 4.42-4.03 8-9 8z" />
            </svg>
             热门评分 
          </h2>
          <span v-if="refVal3.length > 0" class="header-stat">{{ refVal3.reduce((acc, item)=>acc + item.ratingCount, 0) }}+ 评价</span>
        </div>
        <div v-if="refVal6" class="hot-top-skeleton">
          <div v-for="item in 3" :key="item" class="hot-card-skeleton"><div class="skeleton-cover-sm" data-v-10d81e5d></div><div class="skeleton-content" data-v-10d81e5d><div class="skeleton-line w60" data-v-10d81e5d></div><div class="skeleton-line w40" data-v-10d81e5d></div><div class="skeleton-line w80" data-v-10d81e5d></div></div></div>
        </div>
        <template v-else-if="refVal3.length > 0">
          <div class="hot-top-list">
            <div v-for="(item, index) in refVal3.slice(0, 3)" :key="item.id" class="hot-card" @click="zz7(item)">
              <div class="hot-card-rank" :class="`rank-${index + 1}`">{{ index + 1 }}</div>
              <span class="hot-card-count">{{ item.ratingCount }}人评分</span>
              <div class="hot-card-cover">
                <img v-if="item.url" :src="item.url" :alt="item.name" loading="lazy" />
                <div v-else class="cover-placeholder-mini">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                  </svg>
                </div>
              </div>
              <div class="hot-card-info">
                <h3 class="hot-card-name">{{ item.name }}</h3>
                <div class="hot-card-rating">
                  <div class="stars-display">
                    <svg v-for="item_1 in 5" :key="item_1" viewBox="0 0 24 24" :class="{ filled: item_1 &lt;= Math.round(item.averageScore / 2) }">
                      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                    </svg>
                  </div>
                  <span class="score-text">{{ zz9(item.averageScore) }}</span>
                </div>
                <div v-if="item.topComment" class="hot-card-comment">
                  <span class="comment-text">"{{ item.topComment.commentText }}" —— {{ item.topComment.nickname }}</span>
                </div>
                <div v-else class="hot-card-comment empty">
                  <span class="comment-text">"快来抢沙发吧！"</span>
                </div>
              </div>
            </div>
          </div>
          <div v-if="refVal3.length > 3" class="hot-more">
            <div class="hot-more-header">
              <span class="hot-more-label">更多热门</span>
            </div>
            <div class="hot-scroll">
              <div v-for="item in refVal3.slice(3)" :key="item.id" class="hot-scroll-card" @click="zz7(item)">
                <div class="hot-scroll-cover">
                  <img v-if="item.url" :src="item.url" :alt="item.name" loading="lazy" />
                  <div v-else class="cover-placeholder-mini">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                    </svg>
                  </div>
                  <div class="scroll-score-badge">{{ zz9(item.averageScore) }}</div>
                </div>
                <div class="hot-scroll-info">
                  <h4 class="hot-scroll-name">{{ item.name }}</h4>
                  <span class="hot-scroll-count">{{ item.ratingCount }}人评分</span>
                </div>
              </div>
            </div>
          </div>
        </template>
        <div v-else class="empty-state small">
          <p>暂无热门评分</p>
        </div>
      </div>
      <div id="tour-random-section" class="content-card">
        <div class="card-header">
          <h2 class="card-header-title" data-v-10d81e5d><svg class="title-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" data-v-10d81e5d><rect x="3" y="3" width="18" height="18" rx="2" ry="2" data-v-10d81e5d></rect><circle cx="8.5" cy="8.5" r="1.5" data-v-10d81e5d></circle><circle cx="15.5" cy="8.5" r="1.5" data-v-10d81e5d></circle><circle cx="15.5" cy="15.5" r="1.5" data-v-10d81e5d></circle><circle cx="8.5" cy="15.5" r="1.5" data-v-10d81e5d></circle></svg> 随机发现 </h2>
          <button id="tour-refresh-btn" class="refresh-btn" :disabled="refVal7" @click="zz6">
            <svg :class="{ spinning: refVal7 }" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <polyline points="23 4 23 10 17 10" />
              <path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10" />
            </svg>
            <span>换一批</span>
          </button>
        </div>
        <div v-if="refVal7 &amp;&amp; refVal4.length === 0" class="item-scroll">
          <div v-for="item in 4" :key="item" class="item-skeleton">
            <div class="skeleton-cover" />
            <div class="skeleton-info">
              <div class="skeleton-title" />
              <div class="skeleton-meta" />
            </div>
          </div>
        </div>
        <div v-else-if="refVal4.length > 0" class="item-scroll">
          <div v-for="item in refVal4" :key="item.id" class="item-card" @click="zz7(item)">
            <div class="item-cover">
              <img v-if="item.url" :src="item.url" :alt="item.name" loading="lazy" />
              <div v-else class="cover-placeholder">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                  <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                </svg>
              </div>
              <div class="score-badge">
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                </svg>
                <span>{{ zz9(item.averageScore) }}</span>
              </div>
            </div>
            <div class="item-info">
              <h3 class="item-name">{{ item.name }}</h3>
              <p class="item-breadcrumb">{{ getRatingSectionName(item.breadcrumb) }}</p>
              <div class="item-stats">
                <span class="stat-item">{{ item.ratingCount }} 人评分</span>
              </div>
            </div>
          </div>
        </div>
        <div v-else class="empty-state small">
          <p>暂无推荐</p>
        </div>
      </div>
      <div v-if="refVal8 || refVal5.length > 0" id="tour-collection-section" class="content-card">
        <div class="card-header">
          <h2 class="card-header-title">
            <svg class="title-icon collection" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />
            </svg>
             精选合集 
          </h2>
        </div>
        <div v-if="refVal8" class="item-scroll">
          <div v-for="item in 4" :key="item" class="collection-skeleton">
            <div class="skeleton-cover" />
            <div class="skeleton-info">
              <div class="skeleton-title" />
              <div class="skeleton-meta" />
            </div>
          </div>
        </div>
        <div v-else-if="refVal5.length > 0" class="item-scroll">
          <div v-for="item in refVal5" :key="item.id" class="collection-card" @click="zz8(item)">
            <div class="collection-cover">
              <img v-if="item.coverUrl" :src="item.coverUrl" :alt="item.name" loading="lazy" />
              <div v-else class="cover-placeholder collection-placeholder">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                  <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />
                </svg>
              </div>
              <div class="count-badge">
                <span>{{ item.itemCount }} 项</span>
              </div>
            </div>
            <div class="item-info">
              <h3 class="item-name">{{ item.name }}</h3>
              <p v-if="item.description" class="item-breadcrumb">{{ item.description }}</p>
            </div>
          </div>
        </div>
      </div>
    </main>
    <PageFooter />
  </div>
</template>

<style scoped src="@/styles/pages/CommunityPage.css"></style>
