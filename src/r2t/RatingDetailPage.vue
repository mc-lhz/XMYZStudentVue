import { Teleport, directiveUm, getUserProfile, nextTick, onMounted, ref, watch } from "@/shared/runtime";
<script setup>
import { ref } from "vue";








const props = defineProps({
    userId: {},
    triggerElement: {}
});
const { triggerElement, userId } = props;

const val4 = defineEmits([
    "close"
]);

const popoverRef = ref(null);

const is = {
    class: "stat-value"
};
const loading = ref(true);
const userProfile = ref(null);
const loadError = ref(false);
const popoverEl = ref(null);
const placementTop = ref(false);
const arrowOffset = ref(0);
const popoverStyle = ref({
    top: "0px",
    left: "0px",
    transformOrigin: "top left"
});
function zz1(gender) {
    switch(gender){
        case 1:
            return "男";
        case 2:
            return "女";
        default:
            return "保密";
    }
}
async function zz2() {
    loading.value = true;
    loadError.value = false;
    try {
        const zz3 = await getUserProfile(userId);
        if (zz3.data.code === 200) {
            zz3.value = zz3.data.data;
        } else {
            loadError.value = true;
        }
    } catch  {
        loadError.value = true;
    } finally{
        loading.value = false;
    }
}
function zz4() {
    if (!triggerElement || !popoverEl.value) {
        return;
    }
    const refVal4Value = popoverEl.value;
    const boundingClientRect = triggerElement.getBoundingClientRect();
    const { innerWidth: windowInnerWidth, innerHeight: windowInnerHeight } = window;
    const popoverWidth = windowInnerWidth < 768 ? 240 : 280;
    const popoverHeight = refVal4Value.offsetHeight || 300;
    const num = 12;
    let popoverTop = boundingClientRect.bottom + num;
    let popoverLeft = boundingClientRect.left + boundingClientRect.width / 2 - popoverWidth / 2;
    let text = "top center";
    placementTop.value = false;
    if (popoverLeft + popoverWidth > windowInnerWidth - 16) {
        popoverLeft = windowInnerWidth - popoverWidth - 16;
        text = "top right";
    }
    if (popoverLeft < 16) {
        popoverLeft = 16;
        text = "top left";
    }
    if (popoverTop + popoverHeight > windowInnerHeight - 16) {
        popoverTop = boundingClientRect.top - popoverHeight - num;
        text = text.replace("top", "bottom");
        placementTop.value = true;
    }
    const anchorCenterX = boundingClientRect.left + boundingClientRect.width / 2;
    arrowOffset.value = Math.max(16, Math.min(anchorCenterX - popoverLeft, popoverWidth - 16));
    popoverStyle.value = {
        top: `${popoverTop}px`,
        left: `${popoverLeft}px`,
        transformOrigin: text
    };
}
function zz5(val1) {
    if (popoverEl.value && !popoverEl.value.contains(val1.target)) {
        val4("close");
    }
}
watch(()=>userId, ()=>{
    zz2();
}, {
    immediate: true
});
watch(()=>triggerElement, ()=>{
    nextTick(zz4);
}, {
    immediate: true
});
onMounted(()=>{
    document.addEventListener("click", zz5, true);
    window.addEventListener("resize", zz4);
    window.addEventListener("scroll", zz4, true);
});
directiveUm(()=>{
    document.removeEventListener("click", zz5, true);
    window.removeEventListener("resize", zz4);
    window.removeEventListener("scroll", zz4, true);
});
</script>

<template>
  <Teleport to="body">
    <Transition name="popover">
      <template v-slot:default>
        <div ref="popoverRef" class="user-popover" :class='{ "is-above": placementTop }' :style="popoverStyle" @click.stop>
          <div class="popover-arrow" :style="{ left: `${arrowOffset}px` }" />
          <div v-if="loading" class="popover-loading">
            <div class="loading-spinner" />
            <span>加载中...</span>
          </div>
          <div v-else-if="loadError" class="popover-error">
            <span>加载失败</span>
          </div>
          <template v-else-if="userProfile">
            <div class="popover-header">
              <div class="popover-avatar" :class='{ "has-avatar": userProfile.hasAvatar }'>
                <img v-if="userProfile.hasAvatar &amp;&amp; userProfile.avatarUrl" :src="userProfile.avatarUrl" alt />
                <template v-else>
                  {{ userProfile.nickname.charAt(0) }}
                </template>
              </div>
              <div class="popover-user-info">
                <div class="popover-nickname">{{ userProfile.nickname }}</div>
                <div class="popover-meta">
                  <span class="popover-gender">{{ zz1(userProfile.gender) }}</span>
                  <span class="popover-join">{{ userProfile.joinDate }} 加入</span>
                </div>
              </div>
            </div>
            <div v-if="userProfile.signature" class="popover-signature">{{ userProfile.signature }}</div>
            <div v-if="userProfile.showCampusBinding &amp;&amp; userProfile.hasCampusBinding" class="popover-section">
              <div class="popover-section-icon campus">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
                  <path d="M6 12v5c3 3 9 3 12 0v-5" />
                </svg>
              </div>
              <div class="popover-section-content">
                <span class="popover-section-label">{{ userProfile.campusName }}</span>
                <span class="popover-section-value">{{ userProfile.classAlias }}</span>
              </div>
            </div>
            <div v-if="userProfile.showStatistics" class="popover-stats">
              <div class="stat-item">
                <span class="stat-value">{{ userProfile.ratingCount ?? 0 }}</span>
                <span class="stat-label">评分</span>
              </div>
              <div class="stat-item">
                <span class="stat-value">{{ userProfile.commentCount ?? 0 }}</span>
                <span class="stat-label">评论</span>
              </div>
              <div class="stat-item">
                <span class="stat-value">{{ userProfile.likeCount ?? 0 }}</span>
                <span class="stat-label">获赞</span>
              </div>
            </div>
            <div v-if="userProfile.showContributions" class="popover-contribution">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
              </svg>
              <span>贡献 {{ userProfile.contributionCount ?? 0 }} 条内容</span>
            </div>
          </template>
        </div>
      </template>
    </Transition>
  </Teleport>
</template>

<style scoped src="@/styles/pages/RatingDetailPage.css"></style>
