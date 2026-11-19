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

<style scoped>
/*!
 * Smart-restored (UTF-8 decoded) CSS — annotated
 * Source : assets/RatingDetailPage-OhPaus25.css
 * Origin : https://xmyzstudent.com/
 * Date   : 2026-07-21
 * Note   : Beautified by esbuild; \uXXXX decoded to UTF-8; section comments added.
 */
.user-popover {
  position: fixed;
  width: 280px;
  background: var(--color-card);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-xl);
  z-index: 2000;
  overflow: visible;
}
.popover-arrow {
  position: absolute;
  top: -6px;
  width: 12px;
  height: 12px;
  background: var(--color-card);
  border: 1px solid var(--color-border);
  border-right: none;
  border-bottom: none;
  transform: translate(-50%) rotate(45deg);
  z-index: 1;
}
.user-popover.is-above .popover-arrow {
  top: auto;
  bottom: -6px;
  border: 1px solid var(--color-border);
  border-left: none;
  border-top: none;
}
.popover-loading {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: var(--spacing-xl);
  gap: var(--spacing-sm);
  color: var(--color-text-secondary);
  font-size: var(--text-sm);
}
.loading-spinner {
  width: 24px;
  height: 24px;
  border: 2px solid var(--color-border);
  border-top-color: var(--color-primary);
  border-radius: 50%;
  animation: spin-964eeeaa .8s linear infinite;
}
/* ── 动画关键帧 @keyframes ── */
@keyframes spin-964eeeaa {
  to {
    transform: rotate(360deg);
  }
}
.popover-error {
  padding: var(--spacing-lg);
  text-align: center;
  color: var(--color-text-secondary);
  font-size: var(--text-sm);
}
.popover-header {
  display: flex;
  align-items: center;
  gap: var(--spacing-md);
  padding: var(--spacing-md);
  background:
    linear-gradient(
      135deg,
      var(--color-primary) 0%,
      var(--color-primary-dark) 100%);
  color: #fff;
  border-radius: var(--radius-lg) var(--radius-lg) 0 0;
}
.popover-avatar {
  width: 48px;
  height: 48px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #fff3;
  font-size: var(--text-lg);
  font-weight: var(--font-bold);
  flex-shrink: 0;
  border: 2px solid rgba(255, 255, 255, .3);
}
.popover-avatar.has-avatar {
  background: transparent;
  overflow: hidden;
  border: none;
}
.popover-avatar img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.popover-user-info {
  flex: 1;
  min-width: 0;
}
.popover-nickname {
  font-size: var(--text-base);
  font-weight: var(--font-bold);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.popover-meta {
  display: flex;
  align-items: center;
  gap: var(--spacing-sm);
  font-size: var(--text-xs);
  opacity: .85;
  margin-top: 2px;
}
.popover-gender:after {
  content: "\b7";
  margin-left: var(--spacing-sm);
}
.popover-signature {
  padding: var(--spacing-sm) var(--spacing-md);
  font-size: var(--text-xs);
  color: var(--color-text-secondary);
  font-style: italic;
  background: var(--color-bg);
  border-bottom: 1px solid var(--color-border);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.popover-section {
  display: flex;
  align-items: center;
  gap: var(--spacing-sm);
  padding: var(--spacing-sm) var(--spacing-md);
  border-bottom: 1px solid var(--color-border);
}
.popover-section-icon {
  width: 28px;
  height: 28px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: var(--radius-md);
  flex-shrink: 0;
}
.popover-section-icon.campus {
  background: #06b6d41a;
  color: var(--color-secondary);
}
.popover-section-icon svg {
  width: 14px;
  height: 14px;
}
.popover-section-content {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 1px;
}
.popover-section-label {
  font-size: var(--text-sm);
  font-weight: var(--font-medium);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.popover-section-value {
  font-size: var(--text-xs);
  color: var(--color-text-secondary);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.popover-stats {
  display: flex;
  padding: var(--spacing-sm) var(--spacing-md);
  border-bottom: 1px solid var(--color-border);
}
.stat-item {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2px;
}
.stat-value {
  font-size: var(--text-base);
  font-weight: var(--font-bold);
  color: var(--color-text);
}
.stat-label {
  font-size: var(--text-xs);
  color: var(--color-text-secondary);
}
.popover-contribution {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: var(--spacing-xs);
  padding: var(--spacing-sm) var(--spacing-md);
  font-size: var(--text-xs);
  color: var(--color-text-secondary);
}
.popover-contribution svg {
  width: 14px;
  height: 14px;
  color: var(--color-warning);
}
.popover-enter-active,
.popover-leave-active {
  transition: all var(--transition-fast);
}
.popover-enter-from,
.popover-leave-to {
  opacity: 0;
  transform: scale(.95);
}
/* ── 媒体查询 @media ── */
@media (max-width: 767px) {
  .user-popover {
    width: 240px;
  }
  .popover-loading,
  .popover-error {
    padding: var(--spacing-md);
  }
  .popover-header {
    gap: var(--spacing-sm);
    padding: var(--spacing-sm);
  }
  .popover-avatar {
    width: 36px;
    height: 36px;
    font-size: var(--text-sm);
  }
  .popover-nickname {
    font-size: var(--text-sm);
  }
  .popover-meta {
    font-size: 10px;
  }
  .popover-signature {
    padding: var(--spacing-xs) var(--spacing-sm);
    font-size: 10px;
  }
  .popover-section {
    padding: var(--spacing-xs) var(--spacing-sm);
  }
  .popover-section-icon {
    width: 24px;
    height: 24px;
  }
  .popover-section-icon svg {
    width: 12px;
    height: 12px;
  }
  .popover-section-label {
    font-size: var(--text-xs);
  }
  .popover-section-value {
    font-size: 10px;
  }
  .popover-stats {
    padding: var(--spacing-xs) var(--spacing-sm);
  }
  .stat-value {
    font-size: var(--text-sm);
  }
  .stat-label {
    font-size: 10px;
  }
  .popover-contribution {
    padding: var(--spacing-xs) var(--spacing-sm);
    font-size: 10px;
  }
  .popover-contribution svg {
    width: 12px;
    height: 12px;
  }
}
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
  padding-bottom: 70px;
  max-width: 800px;
  margin: 0 auto;
  width: 100%;
}
.item-header-card {
  padding: var(--spacing-md);
  background: var(--color-card);
  border-radius: var(--radius-lg);
  margin-bottom: var(--spacing-sm);
  box-shadow: 0 2px 8px #0000000a;
}
.item-header {
  display: flex;
  gap: var(--spacing-md);
}
.item-image-wrapper {
  width: 56px;
  height: 56px;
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
  background:
    linear-gradient(
      135deg,
      #667eea,
      #764ba2);
  color: #fff;
}
.item-image-placeholder svg {
  width: 24px;
  height: 24px;
  opacity: .8;
}
.item-info {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 2px;
}
.item-name {
  font-size: var(--text-base);
  font-weight: var(--font-medium);
  line-height: 1.3;
}
.item-breadcrumb {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: var(--spacing-xs);
  font-size: 11px;
}
.item-breadcrumb .breadcrumb-sep {
  color: var(--color-text-placeholder);
}
.item-breadcrumb .breadcrumb-link {
  color: var(--color-primary);
  text-decoration: none;
  transition: color var(--transition-fast);
}
.item-breadcrumb .breadcrumb-link:hover {
  text-decoration: underline;
}
.item-desc {
  font-size: var(--text-sm);
  color: var(--color-text-secondary);
  line-height: 1.5;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
.feedback-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: var(--spacing-xs);
  width: 100%;
  margin-top: var(--spacing-sm);
  padding: var(--spacing-xs) var(--spacing-md);
  font-size: var(--text-xs);
  color: var(--color-text-secondary);
  background: var(--color-bg);
  border: 1px dashed var(--color-border);
  border-radius: var(--radius-md);
  cursor: pointer;
  transition: all var(--transition-fast);
}
.feedback-btn:hover {
  color: var(--color-primary);
  border-color: var(--color-primary);
  background: var(--color-primary-bg);
}
.feedback-btn svg {
  width: 14px;
  height: 14px;
}
.item-actions {
  display: flex;
  gap: var(--spacing-xs);
  margin-top: var(--spacing-sm);
}
.item-actions .feedback-btn {
  flex: 1;
  margin-top: 0;
}
.history-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: var(--spacing-xs);
  padding: var(--spacing-xs) var(--spacing-sm);
  font-size: var(--text-xs);
  color: var(--color-text-secondary);
  background: var(--color-bg);
  border: 1px dashed var(--color-border);
  border-radius: var(--radius-md);
  cursor: pointer;
  transition: all var(--transition-fast);
  white-space: nowrap;
}
.history-btn:hover {
  color: var(--color-primary);
  border-color: var(--color-primary);
  background: var(--color-primary-bg);
}
.history-btn svg {
  width: 14px;
  height: 14px;
}
.score-card {
  padding: var(--spacing-md);
  background: var(--color-card);
  border-radius: var(--radius-lg);
  margin-bottom: var(--spacing-sm);
  box-shadow: 0 2px 8px #0000000a;
}
.score-content {
  display: flex;
  gap: var(--spacing-md);
  align-items: stretch;
}
.score-main {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-width: 70px;
  padding: var(--spacing-xs) var(--spacing-sm);
}
.score-value {
  font-size: 28px;
  font-weight: var(--font-bold);
  color: #ffc94d;
  line-height: 1;
}
.rating-count {
  font-size: 11px;
  color: var(--color-text-secondary);
  margin-top: 6px;
  white-space: nowrap;
}
.score-divider-vertical {
  width: 1px;
  background: #0000000f;
  align-self: stretch;
}
.score-distribution {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 6px;
  justify-content: center;
  padding-left: var(--spacing-sm);
}
.dist-row {
  display: flex;
  align-items: center;
  gap: 8px;
}
.dist-stars {
  display: flex;
  gap: 0;
  flex-shrink: 0;
}
.dist-star-icon {
  width: 10px;
  height: 10px;
  color: #ffc94d;
}
.dist-star-icon.inactive {
  opacity: .2;
}
.dist-bar-wrapper {
  flex: 1;
  height: 6px;
  background: #0000000a;
  border-radius: var(--radius-full);
  overflow: hidden;
}
.dist-bar {
  height: 100%;
  background: #3b9dff;
  border-radius: var(--radius-full);
  transition: width .3s ease;
}
.score-divider {
  height: 1px;
  background: #0000000f;
  margin: var(--spacing-sm) 0;
}
.user-rating-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.user-rating-label {
  font-size: var(--text-xs);
  color: var(--color-text-secondary);
}
.user-rating-stars {
  display: flex;
  align-items: center;
  gap: 4px;
}
.section-title {
  font-size: var(--text-base);
  font-weight: var(--font-semibold);
  margin-bottom: var(--spacing-md);
}
.star-btn {
  width: 16px;
  height: 16px;
  padding: 0;
  background: transparent;
  border: none;
  color: #00000026;
  cursor: pointer;
  transition: all var(--transition-fast);
}
.star-btn:hover,
.star-btn.active {
  color: #ffc94d;
  transform: scale(1.1);
}
.star-btn.submitting {
  pointer-events: none;
  opacity: .6;
}
.star-btn svg {
  width: 100%;
  height: 100%;
}
.submit-btn {
  padding: var(--spacing-sm) var(--spacing-lg);
  font-size: var(--text-sm);
  font-weight: var(--font-medium);
  color: #fff;
  background: var(--color-primary);
  border: none;
  border-radius: var(--radius-md);
  cursor: pointer;
  transition: all var(--transition-fast);
  align-self: flex-end;
}
.submit-btn:hover:not(:disabled) {
  background: var(--color-primary-dark);
}
.submit-btn:disabled {
  opacity: .5;
  cursor: not-allowed;
}
.submit-btn.small {
  padding: var(--spacing-xs) var(--spacing-md);
}
.comments-section {
  padding: var(--spacing-md);
  background: var(--color-card);
  border-radius: var(--radius-lg);
  box-shadow: 0 2px 8px #0000000a;
}
.comments-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: var(--spacing-md);
}
.comments-count {
  font-size: var(--text-xs);
  color: var(--color-text-secondary);
}
.sort-tabs {
  display: flex;
  gap: var(--spacing-xs);
}
.sort-tab {
  padding: 4px 8px;
  font-size: 11px;
  color: var(--color-text-secondary);
  background: transparent;
  border: none;
  cursor: pointer;
  border-radius: var(--radius-sm);
  transition: all var(--transition-fast);
}
.sort-tab:hover {
  color: var(--color-text);
}
.sort-tab.active {
  color: var(--color-primary);
  font-weight: var(--font-medium);
}
.empty-comments {
  text-align: center;
  padding: var(--spacing-xl);
  color: var(--color-text-secondary);
}
.comment-list {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-sm);
}
.comment-card {
  padding: var(--spacing-md);
  background: var(--color-bg);
  border-radius: var(--radius-md);
}
.comment-main {
  display: flex;
  gap: var(--spacing-sm);
}
.comment-avatar {
  width: 32px;
  height: 32px;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  background:
    linear-gradient(
      135deg,
      #667eea,
      #764ba2);
  color: #fff;
  font-size: var(--text-xs);
  font-weight: var(--font-bold);
  border-radius: var(--radius-full);
}
.comment-avatar.small {
  width: 24px;
  height: 24px;
  font-size: 10px;
}
.comment-avatar.has-avatar {
  background: transparent;
  overflow: hidden;
}
.comment-avatar .avatar-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.comment-avatar.clickable {
  cursor: pointer;
  transition: transform var(--transition-fast), box-shadow var(--transition-fast);
}
.comment-avatar.clickable:hover {
  transform: scale(1.1);
  box-shadow: 0 2px 8px #00000026;
}
.comment-avatar.clickable:active {
  transform: scale(1.05);
}
.comment-body {
  flex: 1;
  min-width: 0;
}
.comment-header {
  display: flex;
  align-items: center;
  gap: var(--spacing-xs);
  margin-bottom: 4px;
}
.comment-nickname {
  font-size: var(--text-sm);
  font-weight: var(--font-medium);
  color: var(--color-text);
}
.commenter-stars {
  display: inline-flex;
  align-items: center;
  gap: 1px;
  margin-left: auto;
}
.commenter-stars .star-icon {
  width: 12px;
  height: 12px;
  fill: var(--color-border);
  stroke: none;
}
.commenter-stars .star-icon.filled {
  fill: var(--color-warning);
}
.comment-time {
  font-size: 11px;
  color: var(--color-text-placeholder);
}
.comment-text {
  font-size: var(--text-sm);
  line-height: 1.6;
  color: var(--color-text);
  word-break: break-word;
}
.reply-to {
  color: var(--color-primary);
  font-weight: 500;
}
.comment-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: var(--spacing-xs);
}
.comment-actions {
  display: flex;
  gap: var(--spacing-md);
}
.action-btn {
  display: flex;
  align-items: center;
  gap: 4px;
  padding: 0;
  font-size: var(--text-xs);
  color: var(--color-text-secondary);
  background: transparent;
  border: none;
  cursor: pointer;
  transition: color var(--transition-fast);
}
.action-btn:hover {
  color: var(--color-text);
}
.action-btn.liked {
  color: var(--color-primary);
}
.action-btn.delete:hover {
  color: var(--color-error);
}
.action-btn svg {
  width: 14px;
  height: 14px;
}
.replies-preview {
  margin-top: var(--spacing-sm);
  margin-left: 40px;
  padding: var(--spacing-sm);
  background: #00000005;
  border-radius: var(--radius-md);
}
.reply-preview-item {
  font-size: var(--text-xs);
  line-height: 1.5;
  margin-bottom: 6px;
  display: -webkit-box;
  -webkit-line-clamp: 1;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
.reply-preview-item:last-of-type {
  margin-bottom: 0;
}
.reply-author {
  color: var(--color-primary);
  font-weight: var(--font-medium);
  margin-right: 6px;
}
.reply-text {
  color: var(--color-text-secondary);
}
.view-replies-btn {
  display: flex;
  align-items: center;
  gap: 2px;
  margin-top: var(--spacing-xs);
  padding: 0;
  font-size: var(--text-xs);
  color: var(--color-primary);
  background: transparent;
  border: none;
  cursor: pointer;
  transition: opacity var(--transition-fast);
}
.view-replies-btn:hover {
  opacity: .8;
}
.view-replies-btn svg {
  width: 14px;
  height: 14px;
}
.reply-input-wrapper {
  margin-left: 40px;
  margin-top: var(--spacing-sm);
}
.reply-input {
  width: 100%;
  padding: var(--spacing-xs) var(--spacing-sm);
  font-size: var(--text-sm);
  color: var(--color-text);
  background: var(--color-card);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  resize: none;
}
.reply-input:focus {
  outline: none;
  border-color: var(--color-primary);
}
.reply-actions {
  display: flex;
  justify-content: flex-end;
  gap: var(--spacing-xs);
  margin-top: var(--spacing-xs);
}
.cancel-btn {
  padding: var(--spacing-xs) var(--spacing-md);
  font-size: var(--text-xs);
  color: var(--color-text-secondary);
  background: transparent;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  cursor: pointer;
}
.cancel-btn:hover {
  border-color: var(--color-text-secondary);
}
.drawer-overlay {
  position: fixed;
  inset: 0;
  background: #00000080;
  z-index: 1000;
  display: flex;
  align-items: flex-end;
}
.drawer-container {
  width: 100%;
  min-height: 80vh;
  max-height: 90vh;
  background: var(--color-card);
  border-radius: var(--radius-xl) var(--radius-xl) 0 0;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}
.drawer-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: var(--spacing-md);
  border-bottom: 1px solid var(--color-border);
  flex-shrink: 0;
}
.drawer-header h3 {
  font-size: var(--text-base);
  font-weight: var(--font-semibold);
  margin: 0;
}
.drawer-close {
  width: 32px;
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0;
  background: transparent;
  border: none;
  color: var(--color-text-secondary);
  cursor: pointer;
  border-radius: var(--radius-full);
  transition: background var(--transition-fast);
}
.drawer-close:hover {
  background: var(--color-bg);
}
.drawer-close svg {
  width: 20px;
  height: 20px;
}
.drawer-content {
  flex: 1;
  overflow-y: auto;
  padding: var(--spacing-md);
}
.drawer-original-comment {
  display: flex;
  gap: var(--spacing-sm);
  padding-bottom: var(--spacing-md);
  margin-bottom: var(--spacing-sm);
  border-bottom: 1px solid var(--color-border);
}
.drawer-replies-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: var(--spacing-md);
}
.drawer-replies-count {
  font-size: var(--text-xs);
  color: var(--color-text-secondary);
}
.drawer-replies {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-md);
}
.drawer-reply-item {
  display: flex;
  gap: var(--spacing-sm);
}
.drawer-enter-active,
.drawer-leave-active {
  transition: opacity .3s ease;
}
.drawer-enter-active .drawer-container,
.drawer-leave-active .drawer-container {
  transition: transform .3s ease;
}
.drawer-enter-from,
.drawer-leave-to {
  opacity: 0;
}
.drawer-enter-from .drawer-container,
.drawer-leave-to .drawer-container {
  transform: translateY(100%);
}
.cancel-reply-btn {
  padding: var(--spacing-sm) var(--spacing-md);
  font-size: var(--text-sm);
  color: var(--color-text-secondary);
  background: transparent;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-full);
  cursor: pointer;
  white-space: nowrap;
}
.cancel-reply-btn:hover {
  border-color: var(--color-text-secondary);
}
.drawer-input-bar {
  display: flex;
  align-items: center;
  gap: var(--spacing-sm);
  padding: var(--spacing-sm) var(--spacing-md);
  border-top: 1px solid var(--color-border);
  flex-shrink: 0;
}
.error-container {
  text-align: center;
  padding: var(--spacing-2xl);
}
.error-container h2 {
  font-size: var(--text-lg);
  font-weight: var(--font-bold);
  margin-bottom: var(--spacing-sm);
}
.error-container p {
  font-size: var(--text-sm);
  color: var(--color-text-secondary);
  margin-bottom: var(--spacing-md);
}
.retry-btn {
  padding: var(--spacing-sm) var(--spacing-lg);
  font-size: var(--text-sm);
  color: var(--color-primary);
  background: transparent;
  border: 1px solid var(--color-primary);
  border-radius: var(--radius-md);
  cursor: pointer;
}
.retry-btn:hover {
  background: var(--color-primary);
  color: #fff;
}
.skeleton-header {
  display: flex;
  gap: var(--spacing-sm);
  margin-bottom: var(--spacing-sm);
  padding: var(--spacing-md);
  background: var(--color-card);
  border-radius: var(--radius-lg);
}
.skeleton-image {
  width: 56px;
  height: 56px;
  background: var(--color-border);
  border-radius: var(--radius-md);
  animation: skeleton-pulse-c2808096 1.5s ease-in-out infinite;
}
.skeleton-info {
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 6px;
}
.skeleton-title {
  width: 60%;
  height: 18px;
  background: var(--color-border);
  border-radius: var(--radius-sm);
  animation: skeleton-pulse-c2808096 1.5s ease-in-out infinite;
}
.skeleton-breadcrumb {
  width: 80%;
  height: 14px;
  background: var(--color-border);
  border-radius: var(--radius-sm);
  animation: skeleton-pulse-c2808096 1.5s ease-in-out infinite;
}
.skeleton-score-card {
  height: 120px;
  background: var(--color-card);
  border-radius: var(--radius-lg);
  margin-bottom: var(--spacing-sm);
  animation: skeleton-pulse-c2808096 1.5s ease-in-out infinite;
}
.skeleton-comments {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-md);
}
.skeleton-comment {
  height: 80px;
  background: var(--color-card);
  border-radius: var(--radius-lg);
  animation: skeleton-pulse-c2808096 1.5s ease-in-out infinite;
}
/* ── 动画关键帧 @keyframes ── */
@keyframes skeleton-pulse-c2808096 {
  0%, to {
    opacity: 1;
  }
  50% {
    opacity: .5;
  }
}
/* ── 媒体查询 @media ── */
@media (min-width: 1024px) {
  .page-content {
    padding: var(--spacing-xl);
    max-width: 900px;
  }
  .item-header-card {
    padding: var(--spacing-lg);
  }
  .item-header {
    gap: var(--spacing-lg);
  }
  .item-image-wrapper {
    width: 80px;
    height: 80px;
  }
  .item-name {
    font-size: var(--text-lg);
    font-weight: var(--font-semibold);
  }
  .item-breadcrumb,
  .item-desc {
    font-size: var(--text-sm);
  }
  .score-card {
    padding: var(--spacing-lg);
  }
  .score-content {
    gap: var(--spacing-lg);
  }
  .score-main {
    min-width: 90px;
  }
  .score-value {
    font-size: 36px;
  }
  .rating-count {
    font-size: var(--text-xs);
  }
  .score-distribution {
    gap: 6px;
  }
  .dist-star-icon {
    width: 12px;
    height: 12px;
  }
  .dist-bar-wrapper {
    height: 8px;
  }
  .user-rating-label {
    font-size: var(--text-sm);
  }
  .star-btn {
    width: 20px;
    height: 20px;
  }
  .comment-avatar {
    width: 36px;
    height: 36px;
    font-size: var(--text-sm);
  }
  .comment-avatar.small {
    width: 28px;
    height: 28px;
    font-size: var(--text-xs);
  }
  .replies-preview,
  .reply-input-wrapper {
    margin-left: 44px;
  }
  .bottom-input-bar {
    max-width: 900px;
    left: 50%;
    transform: translate(-50%);
    border-radius: var(--radius-lg) var(--radius-lg) 0 0;
  }
  .drawer-container {
    max-width: 600px;
    margin: 0 auto;
    min-height: 70vh;
    max-height: 85vh;
  }
}
.modal-overlay {
  position: fixed;
  inset: 0;
  background: #00000080;
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 2000;
  padding: var(--spacing-md);
}
.modal-content {
  background: var(--color-card);
  border-radius: var(--radius-lg);
  padding: var(--spacing-lg);
  max-width: 320px;
  width: 100%;
}
.modal-title {
  font-size: var(--text-lg);
  font-weight: var(--font-semibold);
  margin-bottom: var(--spacing-sm);
}
.modal-desc {
  font-size: var(--text-sm);
  color: var(--color-text-secondary);
  margin-bottom: var(--spacing-lg);
  line-height: 1.5;
}
.modal-actions {
  display: flex;
  gap: var(--spacing-sm);
  justify-content: flex-end;
}
.modal-btn {
  padding: var(--spacing-sm) var(--spacing-lg);
  font-size: var(--text-sm);
  font-weight: var(--font-medium);
  border: none;
  border-radius: var(--radius-md);
  cursor: pointer;
  transition: all var(--transition-fast);
}
.modal-btn:disabled {
  opacity: .6;
  cursor: not-allowed;
}
.modal-btn.cancel {
  background: var(--color-border);
  color: var(--color-text);
}
.modal-btn.cancel:hover:not(:disabled) {
  background: var(--color-text-placeholder);
}
.modal-btn.confirm {
  background: var(--color-error);
  color: #fff;
}
.modal-btn.confirm:hover:not(:disabled) {
  opacity: .9;
}
.modal-enter-active,
.modal-leave-active {
  transition: opacity .2s ease;
}
.modal-enter-active .modal-content,
.modal-leave-active .modal-content {
  transition: transform .2s ease;
}
.modal-enter-from,
.modal-leave-to {
  opacity: 0;
}
.modal-enter-from .modal-content,
.modal-leave-to .modal-content {
  transform: scale(.95);
}
.history-modal {
  background: var(--color-card);
  border-radius: var(--radius-lg);
  max-width: 500px;
  width: 100%;
  max-height: 80vh;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}
.history-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: var(--spacing-md);
  border-bottom: 1px solid var(--color-border);
  flex-shrink: 0;
}
.history-header h3 {
  font-size: var(--text-base);
  font-weight: var(--font-semibold);
  margin: 0;
}
.history-close {
  width: 28px;
  height: 28px;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0;
  background: transparent;
  border: none;
  color: var(--color-text-secondary);
  cursor: pointer;
  border-radius: var(--radius-full);
  transition: background var(--transition-fast);
}
.history-close:hover {
  background: var(--color-bg);
}
.history-close svg {
  width: 18px;
  height: 18px;
}
.history-content {
  flex: 1;
  overflow-y: auto;
  padding: var(--spacing-md);
}
.history-loading {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: var(--spacing-xl);
  gap: var(--spacing-sm);
  color: var(--color-text-secondary);
  font-size: var(--text-sm);
}
.loading-spinner {
  width: 24px;
  height: 24px;
  border: 2px solid var(--color-border);
  border-top-color: var(--color-primary);
  border-radius: 50%;
  animation: spin-c2808096 .8s linear infinite;
}
.history-empty {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: var(--spacing-xl);
  color: var(--color-text-secondary);
}
.history-empty svg {
  width: 48px;
  height: 48px;
  opacity: .4;
  margin-bottom: var(--spacing-sm);
}
.history-empty p {
  font-size: var(--text-sm);
  margin: 0;
}
.history-list {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-md);
}
.history-item {
  padding: var(--spacing-sm);
  background: var(--color-bg);
  border-radius: var(--radius-md);
}
.history-item-header {
  display: flex;
  align-items: center;
  gap: var(--spacing-xs);
  margin-bottom: var(--spacing-xs);
  flex-wrap: wrap;
}
.history-type {
  padding: 2px 6px;
  font-size: 10px;
  font-weight: var(--font-medium);
  border-radius: var(--radius-sm);
}
.history-type.modify {
  color: var(--color-primary);
  background: var(--color-primary-bg);
}
.history-type.create {
  color: #10b981;
  background: #10b9811a;
}
.history-user {
  font-size: var(--text-xs);
  color: var(--color-text);
  font-weight: var(--font-medium);
}
.history-time {
  font-size: 10px;
  color: var(--color-text-placeholder);
  margin-left: auto;
}
.history-details {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-xs);
}
.history-detail {
  display: flex;
  align-items: flex-start;
  gap: var(--spacing-xs);
  font-size: var(--text-xs);
}
.detail-field {
  color: var(--color-text-secondary);
  flex-shrink: 0;
  min-width: 32px;
}
.detail-field:after {
  content: "：";
}
.detail-text {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 4px;
  flex: 1;
  min-width: 0;
}
.detail-text .old-text {
  color: var(--color-text-secondary);
  text-decoration: line-through;
  word-break: break-word;
}
.detail-text .new-text {
  color: var(--color-text);
  word-break: break-word;
}
.detail-text .arrow,
.detail-images .arrow {
  color: var(--color-text-placeholder);
  flex-shrink: 0;
}
.detail-images {
  display: flex;
  align-items: center;
  gap: var(--spacing-xs);
  flex-wrap: wrap;
}
.detail-thumb {
  width: 40px;
  height: 40px;
  object-fit: cover;
  border-radius: var(--radius-sm);
  border: 1px solid var(--color-border);
}
.no-image {
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--color-bg-hover);
  border: 1px dashed var(--color-border);
  border-radius: var(--radius-sm);
  font-size: 10px;
  color: var(--color-text-placeholder);
}
.modal-enter-active .history-modal,
.modal-leave-active .history-modal {
  transition: transform .2s ease;
}
.modal-enter-from .history-modal,
.modal-leave-to .history-modal {
  transform: scale(.95);
}
.comment-images {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 6px;
  margin-top: var(--spacing-sm);
  max-width: 300px;
}
.comment-image-item {
  aspect-ratio: 1;
  border-radius: var(--radius-md);
  overflow: hidden;
  cursor: pointer;
  background: var(--color-bg);
  transition: transform var(--transition-fast);
}
.comment-image-item:hover {
  transform: scale(1.02);
}
.comment-image-item.single {
  grid-column: span 2;
  max-width: 200px;
  aspect-ratio: auto;
}
.comment-image-item.single .comment-image-thumb {
  max-height: 200px;
  width: auto;
  object-fit: contain;
}
.comment-image-item.double {
  grid-column: span 1;
}
.comment-image-thumb {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.bottom-input-bar {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  background: var(--color-card);
  border-top: 1px solid var(--color-border);
  padding: var(--spacing-xs) var(--spacing-sm);
  padding-bottom: calc(var(--spacing-xs) + env(safe-area-inset-bottom, 0px));
  z-index: 100;
}
.pending-images-bar {
  display: flex;
  gap: 8px;
  padding: var(--spacing-xs) 0;
  margin-bottom: var(--spacing-xs);
  overflow-x: auto;
  -webkit-overflow-scrolling: touch;
  scrollbar-width: none;
}
.pending-images-bar::-webkit-scrollbar {
  display: none;
}
.pending-image-item {
  position: relative;
  width: 56px;
  height: 56px;
  flex-shrink: 0;
  border-radius: var(--radius-sm);
  overflow: hidden;
  background: var(--color-bg);
}
.pending-image-thumb {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.pending-image-overlay {
  position: absolute;
  inset: 0;
  background: #00000080;
  display: flex;
  align-items: center;
  justify-content: center;
}
.pending-image-overlay.error {
  background: #e74c3cb3;
  cursor: pointer;
}
.pending-image-overlay svg {
  width: 18px;
  height: 18px;
  color: #fff;
}
.upload-spinner {
  width: 18px;
  height: 18px;
  border: 2px solid rgba(255, 255, 255, .3);
  border-top-color: #fff;
  border-radius: 50%;
  animation: spin-c2808096 .8s linear infinite;
}
/* ── 动画关键帧 @keyframes ── */
@keyframes spin-c2808096 {
  to {
    transform: rotate(360deg);
  }
}
.pending-image-remove {
  position: absolute;
  top: 2px;
  right: 2px;
  width: 16px;
  height: 16px;
  padding: 0;
  background: #0009;
  border: none;
  border-radius: 50%;
  color: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: background var(--transition-fast);
}
.pending-image-remove:hover {
  background: #000c;
}
.pending-image-remove svg {
  width: 10px;
  height: 10px;
}
.add-more-image-btn {
  width: 56px;
  height: 56px;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--color-bg);
  border: 1px dashed var(--color-border);
  border-radius: var(--radius-sm);
  color: var(--color-text-secondary);
  cursor: pointer;
  transition: all var(--transition-fast);
}
.add-more-image-btn:hover {
  border-color: var(--color-primary);
  color: var(--color-primary);
}
.add-more-image-btn svg {
  width: 20px;
  height: 20px;
}
.images-slide-enter-active,
.images-slide-leave-active {
  transition: all .2s ease;
}
.images-slide-enter-from,
.images-slide-leave-to {
  opacity: 0;
  max-height: 0;
  margin-bottom: 0;
  padding: 0;
}
.images-slide-enter-to,
.images-slide-leave-from {
  max-height: 80px;
}
.bottom-input-row {
  display: flex;
  align-items: center;
  gap: var(--spacing-xs);
}
.hidden-file-input {
  display: none;
}
.input-wrapper {
  flex: 1;
  display: flex;
  align-items: center;
  height: 32px;
  background: var(--color-bg);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-full);
  overflow: hidden;
  transition: border-color var(--transition-fast);
}
.input-wrapper:focus-within {
  border-color: var(--color-primary);
}
.image-select-btn {
  width: 32px;
  height: 32px;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  background: transparent;
  border: none;
  color: var(--color-text-secondary);
  cursor: pointer;
  transition: color var(--transition-fast);
}
.image-select-btn:hover:not(:disabled) {
  color: var(--color-primary);
}
.image-select-btn:disabled {
  opacity: .4;
  cursor: not-allowed;
}
.image-select-btn.has-images {
  color: var(--color-primary);
}
.image-select-btn svg {
  width: 18px;
  height: 18px;
}
.bottom-input {
  flex: 1;
  height: 100%;
  padding: 0 var(--spacing-sm) 0 0;
  font-size: var(--text-xs);
  color: var(--color-text);
  background: transparent;
  border: none;
  outline: none;
}
.bottom-input::placeholder {
  color: var(--color-text-placeholder);
  font-size: var(--text-xs);
}
.bottom-send-btn {
  height: 32px;
  padding: 0 var(--spacing-md);
  font-size: var(--text-sm);
  font-weight: var(--font-medium);
  color: #fff;
  background: var(--color-primary);
  border: none;
  border-radius: var(--radius-full);
  cursor: pointer;
  white-space: nowrap;
  flex-shrink: 0;
  transition: all var(--transition-fast);
}
.bottom-send-btn:hover:not(:disabled) {
  background: var(--color-primary-dark);
}
.bottom-send-btn:disabled {
  opacity: .5;
  cursor: not-allowed;
}
.image-preview-overlay {
  position: fixed;
  inset: 0;
  background: #000000e6;
  z-index: 2000;
  display: flex;
  align-items: center;
  justify-content: center;
}
.image-preview-container {
  position: relative;
  max-width: 90vw;
  max-height: 90vh;
  display: flex;
  align-items: center;
  justify-content: center;
}
.image-preview-img {
  max-width: 100%;
  max-height: 90vh;
  object-fit: contain;
  border-radius: var(--radius-md);
}
.image-preview-close {
  position: fixed;
  top: var(--spacing-md);
  right: var(--spacing-md);
  width: 40px;
  height: 40px;
  padding: 0;
  background: #ffffff1a;
  border: none;
  border-radius: 50%;
  color: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: background var(--transition-fast);
  z-index: 1;
}
.image-preview-close:hover {
  background: #fff3;
}
.image-preview-close svg {
  width: 24px;
  height: 24px;
}
.image-preview-nav {
  position: fixed;
  top: 50%;
  transform: translateY(-50%);
  width: 44px;
  height: 44px;
  padding: 0;
  background: #ffffff1a;
  border: none;
  border-radius: 50%;
  color: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: background var(--transition-fast);
}
.image-preview-nav:hover {
  background: #fff3;
}
.image-preview-nav.prev {
  left: var(--spacing-md);
}
.image-preview-nav.next {
  right: var(--spacing-md);
}
.image-preview-nav svg {
  width: 24px;
  height: 24px;
}
.image-preview-counter {
  position: fixed;
  bottom: var(--spacing-lg);
  left: 50%;
  transform: translate(-50%);
  padding: var(--spacing-xs) var(--spacing-md);
  font-size: var(--text-sm);
  color: #fff;
  background: #00000080;
  border-radius: var(--radius-full);
}
.image-preview-enter-active,
.image-preview-leave-active {
  transition: opacity .2s ease;
}
.image-preview-enter-from,
.image-preview-leave-to {
  opacity: 0;
}
.image-preview-enter-active .image-preview-img,
.image-preview-leave-active .image-preview-img {
  transition: transform .2s ease;
}
.image-preview-enter-from .image-preview-img,
.image-preview-leave-to .image-preview-img {
  transform: scale(.9);
}
/* ── 媒体查询 @media ── */
@media screen and (max-width: 768px) {
  .comment-images {
    max-width: 100%;
  }
  .image-preview-nav {
    width: 36px;
    height: 36px;
  }
  .image-preview-nav svg {
    width: 20px;
    height: 20px;
  }
}
</style>
