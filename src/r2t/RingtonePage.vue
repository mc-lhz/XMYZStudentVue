import { withDirectives, onMounted, ref, useRouter, useToast, useUserStore, watch } from "@/shared/runtime";
<script setup>
import { PageFooter } from "@/components/PageFooter.vue";
import { PageHeader } from "@/components/PageHeader.vue";

import { getCampaigns } from "@/api/campaign";






const useRouter1 = useRouter();
const useUserStore1 = useUserStore();
const useToast1 = useToast();
const refVal = ref(true);
const refVal2 = ref([]);
const val2 = applyDirectives(()=>refVal2.value.filter((val1)=>val1.status === "active"));
async function zz0() {
    if (!useUserStore1.isLoggedIn) {
        refVal2.value = [];
        refVal.value = false;
        return;
    }
    refVal.value = true;
    try {
        const val1 = await getCampaigns();
        if (val1.data.code === 200) {
            refVal2.value = val1.data.data;
        } else {
            useToast1.error(val1.data.message || "获取活动列表失败");
        }
    } catch  {
        useToast1.error("获取活动列表失败");
    } finally{
        refVal.value = false;
    }
}
function zz1(val1) {
    if (!val1.currentStage) {
        return false;
    }
    const stageType = val1.currentStage.stageType;
    return stageType === "submission" || stageType === "voting";
}
const list = [
    {
        key: "pending",
        label: "未开始"
    },
    {
        key: "submission",
        label: "投稿"
    },
    {
        key: "review",
        label: "审核"
    },
    {
        key: "voting",
        label: "投票"
    },
    {
        key: "ended",
        label: "结束"
    }
];
function zz2(val1) {
    if (!val1.currentStage) {
        return 0;
    }
    switch(val1.currentStage.stageType){
        case "submission":
            return 1;
        case "review":
            return 2;
        case "voting":
            return 3;
        case "result":
            return 4;
        default:
            return 0;
    }
}
function zz3(val1) {
    if (!val1.currentStage) {
        return;
    }
    const stageType = val1.currentStage.stageType;
    if (stageType === "submission") {
        useRouter1.push(`/ringtone/${val1.id}/submit`);
    } else if (stageType === "voting") {
        useRouter1.push(`/ringtone/${val1.id}/vote`);
    }
}
onMounted(()=>{
    zz0();
});
watch(()=>useUserStore1.isLoggedIn, (val1)=>{
    if (val1) {
        zz0();
        return;
    }
    refVal2.value = [];
    refVal.value = false;
});
</script>

<template>
  <div class="page-container">
    <PageHeader back-to="/" />
    <main class="page-content">
      <div class="content-container">
        <h1 class="page-title desktop-only">宿舍铃声</h1>
        <div v-if="useUserStore1.isLoggedIn &amp;&amp; refVal" class="loading-container">
          <div class="loading-spinner" />
          <p>加载中...</p>
        </div>
        <div v-else-if="useUserStore1.isLoggedIn &amp;&amp; val2.length === 0" class="empty-container"><div class="empty-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M9 18V5l12-2v13"></path><circle cx="6" cy="18" r="3"></circle><circle cx="18" cy="16" r="3"></circle></svg></div><h2>暂无活动</h2><p>目前没有进行中的铃声征集活动</p></div>
        <div v-else-if="useUserStore1.isLoggedIn" class="campaigns-section">
          <div class="campaigns-list">
            <div v-for="item in val2" :key="item.id" class="campaign-card" :class="{ clickable: zz1(item) }" @click="zz1(item)">
              <div class="campaign-steps">
                <div class="steps-track">
                  <div v-for="(item_1, index) in list" :key="item_1.key" class="step-item" :class="{ active: index === zz2(item), completed: index &lt; zz2(item) }">
                    <div class="step-dot">
                      <svg v-if="index &lt; zz2(item)" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3">
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                    </div>
                    <span class="step-label">{{ item_1.label }}</span>
                  </div>
                </div>
                <div class="steps-line">
                  <div class="steps-line-fill" :style="{ width: `${zz2(item) / (list.length - 1) * 100}%` }" />
                </div>
              </div>
              <div class="campaign-info">
                <h3 class="campaign-title">{{ item.title }}</h3>
                <p v-if="item.description" class="campaign-desc">{{ item.description }}</p>
                <div class="campaign-meta">
                  <span class="meta-item">{{ item.campus?.name || "未知校区" }}</span>
                </div>
              </div>
              <div class="campaign-arrow">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <polyline points="9 18 15 12 9 6" />
                </svg>
              </div>
            </div>
          </div>
        </div>
        <div v-else class="login-prompt">
          <div class="prompt-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M9 18V5l12-2v13"></path><circle cx="6" cy="18" r="3"></circle><circle cx="18" cy="16" r="3"></circle></svg></div><h2>登录后查看活动</h2><p>登录账号即可参与铃声征集活动</p>
          <button class="login-btn" @click='useUserStore1.openLoginModal("请先登录以查看活动")'> 立即登录 </button>
        </div>
      </div>
    </main>
    <PageFooter />
  </div>
</template>

<style scoped>
/*!
 * Smart-restored (UTF-8 decoded) CSS — annotated
 * Source : assets/RingtonePage-DcvJIKxx.css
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
  max-width: 800px;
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
.login-prompt {
  text-align: center;
  padding: var(--spacing-2xl) var(--spacing-md);
  background: var(--color-card);
  border-radius: var(--radius-xl);
  margin-top: var(--spacing-md);
  box-shadow: 0 4px 12px #0000000f;
}
.prompt-icon {
  width: 88px;
  height: 88px;
  margin: 0 auto var(--spacing-lg);
  display: flex;
  align-items: center;
  justify-content: center;
  background:
    linear-gradient(
      135deg,
      var(--color-primary-bg) 0%,
      var(--color-primary-light, rgba(var(--color-primary-rgb, 99, 102, 241), .15)) 100%);
  color: var(--color-primary);
  border-radius: 50%;
  animation: float-a2630cc1 3s ease-in-out infinite;
}
/* ── 动画关键帧 @keyframes ── */
@keyframes float-a2630cc1 {
  0%, to {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-8px);
  }
}
.prompt-icon svg {
  width: 44px;
  height: 44px;
}
.login-prompt h2 {
  font-size: var(--text-xl);
  font-weight: var(--font-bold);
  margin-bottom: var(--spacing-sm);
  color: var(--color-text);
}
.login-prompt p {
  font-size: var(--text-sm);
  color: var(--color-text-secondary);
  margin-bottom: var(--spacing-xl);
  line-height: 1.6;
}
.login-btn {
  padding: var(--spacing-sm) var(--spacing-2xl);
  font-size: var(--text-sm);
  font-weight: var(--font-semibold);
  color: #fff;
  background:
    linear-gradient(
      135deg,
      var(--color-primary) 0%,
      var(--color-primary-dark, #4f46e5) 100%);
  border: none;
  border-radius: var(--radius-full);
  cursor: pointer;
  transition: all .3s cubic-bezier(.4, 0, .2, 1);
  box-shadow: 0 4px 12px rgba(var(--color-primary-rgb, 99, 102, 241), .3);
}
.login-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(var(--color-primary-rgb, 99, 102, 241), .4);
}
.login-btn:active {
  transform: translateY(0);
}
.loading-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: var(--spacing-2xl);
  color: var(--color-text-secondary);
  background: var(--color-card);
  border-radius: var(--radius-xl);
  margin-top: var(--spacing-md);
  box-shadow: 0 4px 12px #0000000f;
}
.loading-spinner {
  width: 36px;
  height: 36px;
  border: 3px solid var(--color-border);
  border-top-color: var(--color-primary);
  border-radius: 50%;
  animation: spin-a2630cc1 .8s linear infinite;
  margin-bottom: var(--spacing-md);
}
/* ── 动画关键帧 @keyframes ── */
@keyframes spin-a2630cc1 {
  to {
    transform: rotate(360deg);
  }
}
.loading-container p {
  font-size: var(--text-sm);
  color: var(--color-text-secondary);
}
.empty-container {
  text-align: center;
  padding: var(--spacing-2xl) var(--spacing-md);
  background: var(--color-card);
  border-radius: var(--radius-xl);
  margin-top: var(--spacing-md);
  box-shadow: 0 4px 12px #0000000f;
}
.empty-icon {
  width: 88px;
  height: 88px;
  margin: 0 auto var(--spacing-lg);
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--color-bg);
  color: var(--color-text-tertiary);
  border-radius: 50%;
}
.empty-icon svg {
  width: 44px;
  height: 44px;
  opacity: .6;
}
.empty-container h2 {
  font-size: var(--text-xl);
  font-weight: var(--font-bold);
  margin-bottom: var(--spacing-sm);
  color: var(--color-text);
}
.empty-container p {
  font-size: var(--text-sm);
  color: var(--color-text-secondary);
  line-height: 1.6;
}
.campaigns-section {
  padding-bottom: env(safe-area-inset-bottom, 0);
}
.campaigns-list {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-lg);
}
.campaign-card {
  display: flex;
  flex-direction: column;
  background: var(--color-card);
  border-radius: var(--radius-xl);
  overflow: hidden;
  transition: all .3s cubic-bezier(.4, 0, .2, 1);
  box-shadow: 0 4px 12px #0000000f, 0 1px 3px #0000000a;
  border: 1px solid var(--color-border-light, rgba(0, 0, 0, .04));
}
.campaign-card.clickable {
  cursor: pointer;
}
.campaign-card.clickable:hover {
  box-shadow: 0 8px 24px #0000001a, 0 2px 8px #0000000f;
  transform: translateY(-4px);
  border-color: var(--color-primary-light, rgba(var(--color-primary-rgb, 99, 102, 241), .2));
}
.campaign-card.clickable:active {
  transform: translateY(-2px);
  transition: all .1s ease;
}
.campaign-steps {
  position: relative;
  padding: var(--spacing-lg) var(--spacing-md);
  padding-bottom: var(--spacing-sm);
  background:
    linear-gradient(
      135deg,
      var(--color-primary-bg) 0%,
      transparent 60%);
  border-radius: var(--radius-xl) var(--radius-xl) 0 0;
}
.steps-track {
  display: flex;
  justify-content: space-between;
  position: relative;
  z-index: 1;
}
.step-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  flex: 1;
}
.step-dot {
  width: 18px;
  height: 18px;
  border-radius: 50%;
  background: var(--color-card);
  border: 2px solid var(--color-border);
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 4px;
  transition: all .3s cubic-bezier(.4, 0, .2, 1);
  position: relative;
}
.step-dot:before {
  content: "";
  position: absolute;
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--color-border);
  transition: all .3s cubic-bezier(.4, 0, .2, 1);
}
.step-dot svg {
  width: 10px;
  height: 10px;
  color: #fff;
  position: relative;
  z-index: 1;
}
.step-item.active .step-dot {
  background: var(--color-primary);
  border-color: var(--color-primary);
  box-shadow: 0 0 0 4px rgba(var(--color-primary-rgb, 99, 102, 241), .2);
  animation: pulse-ring-a2630cc1 2s ease-out infinite;
}
.step-item.active .step-dot:before {
  display: none;
}
/* ── 动画关键帧 @keyframes ── */
@keyframes pulse-ring-a2630cc1 {
  0% {
    box-shadow: 0 0 rgba(var(--color-primary-rgb, 99, 102, 241), .4);
  }
  70% {
    box-shadow: 0 0 0 8px rgba(var(--color-primary-rgb, 99, 102, 241), 0);
  }
  to {
    box-shadow: 0 0 rgba(var(--color-primary-rgb, 99, 102, 241), 0);
  }
}
.step-item.completed .step-dot {
  background: var(--color-success);
  border-color: var(--color-success);
}
.step-item.completed .step-dot:before {
  display: none;
}
.step-label {
  font-size: 11px;
  color: var(--color-text-placeholder);
  white-space: nowrap;
  transition: all var(--transition-fast);
  font-weight: var(--font-medium);
}
.step-item.active .step-label {
  color: var(--color-primary);
  font-weight: var(--font-semibold);
}
.step-item.completed .step-label {
  color: var(--color-success);
}
.steps-line {
  position: absolute;
  top: calc(var(--spacing-lg) + 8px);
  left: calc(10% + 9px);
  right: calc(10% + 9px);
  height: 2px;
  background: var(--color-border);
  border-radius: 2px;
}
.steps-line-fill {
  height: 100%;
  background:
    linear-gradient(
      90deg,
      var(--color-success),
      var(--color-success-light, #34d399));
  border-radius: 2px;
  transition: width .5s cubic-bezier(.4, 0, .2, 1);
}
.campaign-info {
  flex: 1;
  padding: var(--spacing-md);
  padding-top: var(--spacing-sm);
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: var(--spacing-xs);
}
.campaign-title {
  font-size: var(--text-lg);
  font-weight: var(--font-bold);
  line-height: 1.4;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  color: var(--color-text);
}
.campaign-desc {
  font-size: var(--text-sm);
  color: var(--color-text-secondary);
  line-height: 1.6;
  overflow: hidden;
  text-overflow: ellipsis;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  white-space: normal;
}
.campaign-meta {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: var(--spacing-sm);
  font-size: var(--text-sm);
  margin-top: var(--spacing-sm);
}
.meta-item {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 4px 10px;
  background: var(--color-bg);
  border-radius: var(--radius-full);
  color: var(--color-text-secondary);
  font-weight: var(--font-medium);
}
.campaign-arrow {
  display: none;
}
/* ── 媒体查询 @media ── */
@media (min-width: 1024px) {
  .desktop-only {
    display: block;
  }
  .page-content {
    padding: var(--spacing-xl);
  }
  .content-container {
    max-width: 900px;
  }
  .campaigns-list {
    gap: var(--spacing-xl);
  }
  .campaign-card {
    flex-direction: row;
    align-items: stretch;
  }
  .campaign-steps {
    width: 320px;
    flex-shrink: 0;
    padding: var(--spacing-xl) var(--spacing-lg);
    padding-bottom: var(--spacing-lg);
    border-radius: var(--radius-xl) 0 0 var(--radius-xl);
  }
  .step-dot {
    width: 24px;
    height: 24px;
  }
  .step-dot:before {
    width: 8px;
    height: 8px;
  }
  .step-dot svg {
    width: 12px;
    height: 12px;
  }
  .step-label {
    font-size: var(--text-xs);
  }
  .steps-line {
    top: calc(var(--spacing-xl) + 11px);
    height: 3px;
  }
  .campaign-info {
    padding: var(--spacing-xl);
    justify-content: center;
  }
  .campaign-title {
    font-size: var(--text-xl);
  }
  .campaign-desc {
    font-size: var(--text-base);
    -webkit-line-clamp: 1;
  }
  .campaign-meta {
    font-size: var(--text-sm);
    margin-top: var(--spacing-md);
  }
  .meta-item {
    padding: 6px 14px;
  }
  .campaign-arrow {
    display: flex;
    align-items: center;
    padding: 0 var(--spacing-xl);
    color: var(--color-text-placeholder);
    transition: all var(--transition-fast);
  }
  .campaign-card.clickable:hover .campaign-arrow {
    color: var(--color-primary);
    transform: translate(4px);
  }
  .campaign-arrow svg {
    width: 24px;
    height: 24px;
  }
}
</style>
