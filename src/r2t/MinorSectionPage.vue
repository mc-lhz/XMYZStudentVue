import { appProvider, directiveUm, inject, nextTick, onMounted, ref, useRouter, useToast, useUserStore } from "@/shared/runtime";
<script setup>
import { PageFooter } from "@/components/PageFooter.vue";
import { PageHeader } from "@/components/PageHeader.vue";


import { getRatingCommunityMajorSectionsMinorSectionsById } from "@/api/rating";




import { scopedStyle_zb0 } from "@/components/FeedbackDrawer.vue";



const useRouter1 = useRouter();
const val2 = inject();
const useToast1 = useToast();
const useUserStore1 = useUserStore();
const { shouldStartTour, getCurrentStep, TourStep, saveStep, highlightElement, destroyDriver } = appProvider();
const val9 = Number(val2.params.majorId);
const refVal = ref(true);
const refVal2 = ref([]);
const refVal3 = ref(false);
function onClick() {
    if (!useUserStore1.isLoggedIn) {
        useUserStore1.openLoginModal();
        return;
    }
    refVal3.value = true;
}
function onClose() {
    refVal3.value = false;
}
function onSuccess() {}
async function zz3() {
    refVal.value = true;
    try {
        const val1 = await getRatingCommunityMajorSectionsMinorSectionsById(val9);
        if (val1.data.code === 200) {
            refVal2.value = val1.data.data;
        } else {
            useToast1.error(val1.data.message || "获取分区列表失败");
        }
    } catch  {
        useToast1.error("获取分区列表失败");
    } finally{
        refVal.value = false;
    }
}
function zz4(val1) {
    useRouter1.push(`/community/minor/${val1.id}`);
}
const list = [
    "linear-gradient(135deg, #667eea, #764ba2)",
    "linear-gradient(135deg, #f093fb, #f5576c)",
    "linear-gradient(135deg, #4facfe, #00f2fe)",
    "linear-gradient(135deg, #43e97b, #38f9d7)",
    "linear-gradient(135deg, #fa709a, #fee140)",
    "linear-gradient(135deg, #a8edea, #fed6e3)"
];
function zz5(val1) {
    return list[val1 % list.length] || "linear-gradient(135deg, #667eea, #764ba2)";
}
directiveUm(()=>{
    destroyDriver();
});
function zz10() {
    highlightElement("#tour-first-minor-section", "查看评分项目", "点击选择小分区查看评分项目列表。", {
        side: "bottom",
        nextBtnText: "查看项目",
        onNextClick: ()=>{
            saveStep(TourStep.RATING_LIST_INTRO);
            destroyDriver();
            if (refVal2.value.length > 0) {
                zz4(refVal2.value[0]);
            }
        }
    });
}
function zz9() {
    highlightElement("#tour-minor-feedback", "新建分区", "如果没找到想要的分区，可以点击这里发起添加请求。", {
        side: "top",
        nextBtnText: "我知道了",
        onNextClick: ()=>{
            saveStep(TourStep.MINOR_SECTION_CLICK);
            destroyDriver();
            nextTick(()=>zz10());
        }
    });
}
function zz8() {
    highlightElement("#tour-minor-section-grid", "选择小分区", "这里将显示该分类下的所有小分区，点击可以查看该分区内的评分项目。", {
        side: "bottom",
        nextBtnText: "我知道了",
        onNextClick: ()=>{
            saveStep(TourStep.MINOR_SECTION_FEEDBACK);
            destroyDriver();
            nextTick(()=>zz9());
        }
    });
}
function zz7(val1) {
    switch(val1){
        case TourStep.MINOR_SECTION_INTRO:
            zz8();
            break;
        case TourStep.MINOR_SECTION_FEEDBACK:
            zz9();
            break;
        case TourStep.MINOR_SECTION_CLICK:
            zz10();
            break;
    }
}
function zz6(val1) {
    const interval = setInterval(()=>{
        if (!refVal.value && refVal2.value.length > 0) {
            clearInterval(interval);
            setTimeout(()=>{
                zz7(val1);
            }, 300);
        }
    }, 100);
    setTimeout(()=>clearInterval(interval), 5000);
}
onMounted(()=>{
    zz3();
    if (shouldStartTour()) {
        const val1 = getCurrentStep();
        if (val1 >= TourStep.MINOR_SECTION_INTRO && val1 <= TourStep.MINOR_SECTION_CLICK) {
            zz6(val1);
        }
    }
});
</script>

<template>
  <div class="page-container">
    {{ PageHeader }}
    <main class="page-content">
      <div class="content-container">
        <h1 class="page-title desktop-only">选择小分区</h1>
        <div v-if="refVal" class="loading-container">
          <div class="loading-spinner" />
          <p>加载中...</p>
        </div>
        <div v-else-if="refVal2.length === 0" class="empty-container"><div class="empty-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><line x1="3" y1="9" x2="21" y2="9"></line><line x1="9" y1="21" x2="9" y2="9"></line></svg></div><h2>暂无区域</h2><p>该分区暂无可用区域</p></div>
        <div v-else id="tour-minor-section-grid" class="section-grid">
          <div v-for="(item, index) in refVal2" :key="item.id" :id='index === 0 ? "tour-first-minor-section" : undefined' class="section-card" @click="zz4(item)">
            <div class="section-cover">
              <img v-if="item.url" :src="item.url" :alt="item.name" loading="lazy" />
              <div v-else class="section-placeholder" :style="{ background: zz5(index) }">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                  <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
                  <line x1="3" y1="9" x2="21" y2="9" />
                  <line x1="9" y1="21" x2="9" y2="9" />
                </svg>
              </div>
            </div>
            <div class="section-info">
              <h3 class="section-name">{{ item.name }}</h3>
              <p v-if="item.description" class="section-desc">{{ item.description }}</p>
            </div>
          </div>
        </div>
        <div v-if="!refVal" class="feedback-prompt">
          <button id="tour-minor-feedback" class="feedback-link" @click="onClick">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <circle cx="12" cy="12" r="10" />
              <line x1="12" y1="8" x2="12" y2="16" />
              <line x1="8" y1="12" x2="16" y2="12" />
            </svg>
             没找到想要的分区？点我发起新建请求 
          </button>
        </div>
      </div>
    </main>
    {{ PageFooter }}{{ scopedStyle_zb0 }}
  </div>
</template>

<style scoped>
/*!
 * Smart-restored (UTF-8 decoded) CSS — annotated
 * Source : assets/MinorSectionPage-CZqyNlh9.css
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
}
.content-container {
  max-width: 1200px;
  margin: 0 auto;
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
  animation: spin-8d437b3e .8s linear infinite;
  margin-bottom: var(--spacing-md);
}
/* ── 动画关键帧 @keyframes ── */
@keyframes spin-8d437b3e {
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
  .desktop-only {
    display: block;
  }
  .page-content {
    padding: var(--spacing-xl);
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
  .feedback-prompt {
    margin-top: var(--spacing-xl);
  }
}
</style>
