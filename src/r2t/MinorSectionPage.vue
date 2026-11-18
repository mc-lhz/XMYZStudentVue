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
        <div v-else-if="refVal2.length === 0" class="empty-container"><div class="empty-icon" data-v-8d437b3e><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" data-v-8d437b3e><rect x="3" y="3" width="18" height="18" rx="2" ry="2" data-v-8d437b3e></rect><line x1="3" y1="9" x2="21" y2="9" data-v-8d437b3e></line><line x1="9" y1="21" x2="9" y2="9" data-v-8d437b3e></line></svg></div><h2 data-v-8d437b3e>暂无区域</h2><p data-v-8d437b3e>该分区暂无可用区域</p></div>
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

<style scoped src="@/styles/pages/MinorSectionPage.css"></style>
