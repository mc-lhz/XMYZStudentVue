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
        <div v-else-if="useUserStore1.isLoggedIn &amp;&amp; val2.length === 0" class="empty-container"><div class="empty-icon" data-v-a2630cc1><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" data-v-a2630cc1><path d="M9 18V5l12-2v13" data-v-a2630cc1></path><circle cx="6" cy="18" r="3" data-v-a2630cc1></circle><circle cx="18" cy="16" r="3" data-v-a2630cc1></circle></svg></div><h2 data-v-a2630cc1>暂无活动</h2><p data-v-a2630cc1>目前没有进行中的铃声征集活动</p></div>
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
          <div class="prompt-icon" data-v-a2630cc1><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" data-v-a2630cc1><path d="M9 18V5l12-2v13" data-v-a2630cc1></path><circle cx="6" cy="18" r="3" data-v-a2630cc1></circle><circle cx="18" cy="16" r="3" data-v-a2630cc1></circle></svg></div><h2 data-v-a2630cc1>登录后查看活动</h2><p data-v-a2630cc1>登录账号即可参与铃声征集活动</p>
          <button class="login-btn" @click='useUserStore1.openLoginModal("请先登录以查看活动")'> 立即登录 </button>
        </div>
      </div>
    </main>
    <PageFooter />
  </div>
</template>

<style scoped src="@/styles/pages/RingtonePage.css"></style>
