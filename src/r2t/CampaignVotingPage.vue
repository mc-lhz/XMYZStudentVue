import { withDirectives, cloneIfRaw, inject, onMounted, ref, useRouter, useToast, useUserStore, watch } from "@/shared/runtime";
<script setup>
import { PageBreadcrumb } from "@/components/PageBreadcrumb.vue";
import { PageFooter } from "@/components/PageFooter.vue";
import { PageHeader } from "@/components/PageHeader.vue";


import { getCampaignsById } from "@/api/campaign";
import { getVotingCampaignsConfig } from "@/api/campaign";
import { getVotingCampaignsMyVotes } from "@/api/campaign";
import { getVotingCampaignsOptions } from "@/api/campaign";






import { voteVoting } from "@/api/campaign";


const CampaignVotingPageConst0 = 12;
const Zt = 12;
const route = inject();
const useRouter1 = useRouter();
const useUserStore1 = useUserStore();
const useToast1 = useToast();
const campaignId = applyDirectives(()=>Number(route.params.id));
const loading = ref(true);
const campaign = ref(null);
const votingConfig = ref(null);
const timePeriods = ref([]);
const myVotes = ref(null);
const viewState = ref("building");
const selectedItem = ref(null);
const selections = ref(new Map());
const submitting = ref(false);
const expandedState = cloneIfRaw({});
const val5 = cloneIfRaw({});
const periodKeys = cloneIfRaw({});
const userInfoForm = cloneIfRaw({
    dormitory: "",
    bed: "",
    student_id: ""
});
const stageConfig = applyDirectives(()=>{
    if (campaign.value?.currentStage) {
        return campaign.value.currentStage.config;
    }
    return null;
});
const votingMode = applyDirectives(()=>{
    const val1 = stageConfig.value?.voting_mode;
    return val1 || votingConfig.value?.votingMode || "unified";
});
const isByBuilding = applyDirectives(()=>votingMode.value === "per_building" || votingMode.value === "by_building");
const buildings = applyDirectives(()=>votingConfig.value?.buildings || []);
const voteLimit = applyDirectives(()=>{
    const stageConfig_value = stageConfig.value;
    if (stageConfig_value?.rules?.has_limit) {
        return {
            hasLimit: true,
            limitScope: stageConfig_value.rules.limit_scope || "period",
            minCount: stageConfig_value.rules.min_count || 1,
            maxCount: stageConfig_value.rules.max_count || 1
        };
    }
    return {
        hasLimit: false,
        limitScope: "period",
        minCount: 1,
        maxCount: 1
    };
});
const requireUserInfo = applyDirectives(()=>stageConfig.value?.rules?.require_user_info || false);
const userInfoFields = applyDirectives(()=>stageConfig.value?.rules?.user_info_fields || []);
const fieldLabels = {
    dormitory: "宿舍号",
    bed: "床位号",
    student_id: "学号"
};
const userInfoComplete = applyDirectives(()=>{
    if (requireUserInfo.value) {
        return userInfoFields.value.every((val1)=>userInfoForm[val1]?.trim());
    }
    return true;
});
const limitHint = applyDirectives(()=>{
    const { hasLimit, limitScope, minCount, maxCount } = voteLimit.value;
    if (hasLimit) {
        if (limitScope === "period") {
            if (minCount === maxCount) {
                return `每个时段选择 ${maxCount} 首`;
            }
            return `每个时段选择 ${minCount}-${maxCount} 首`;
        }
        if (minCount === maxCount) {
            return `总共选择 ${maxCount} 首`;
        }
        return `总共选择 ${minCount}-${maxCount} 首`;
    }
    return "每个时段选择一首歌曲";
});
function zz0(endTime) {
    if (!endTime) {
        return "";
    }
    const date = new Date(endTime);
    const date2 = new Date();
    const val21 = date.getTime() - date2.getTime();
    if (val21 < 0) {
        return "已结束";
    }
    const val22 = Math.floor(val21 / (1000 * 60 * 60 * 24));
    const val23 = Math.floor(val21 % (1000 * 60 * 60 * 24) / (1000 * 60 * 60));
    if (val22 > 0) {
        return `剩余 ${val22}天${val23}小时`;
    }
    if (val23 > 0) {
        return `剩余 ${val23}小时`;
    }
    return `剩余 ${Math.floor(val21 / 60000)}分钟`;
}
async function zz1() {
    try {
        const val1 = await getCampaignsById(campaignId.value);
        if (val1.data.code === 200) {
            campaign.value = val1.data.data;
            if (campaign.value.currentStage?.stageType !== "voting") {
                useToast1.warning("当前不在投票阶段");
                useRouter1.push("/ringtone");
            }
        } else {
            useToast1.error(val1.data.message || "获取活动详情失败");
            useRouter1.push("/ringtone");
        }
    } catch  {
        useToast1.error("获取活动详情失败");
        useRouter1.push("/ringtone");
    }
}
async function zz2() {
    try {
        const val1 = await getVotingCampaignsConfig(campaignId.value);
        if (val1.data.code === 200) {
            votingConfig.value = val1.data.data;
        } else {
            useToast1.error(val1.data.message || "获取投票配置失败");
        }
    } catch  {
        useToast1.error("获取投票配置失败");
    }
}
async function zz3() {
    try {
        const val1 = await getVotingCampaignsMyVotes(campaignId.value);
        if (val1.data.code === 200) {
            myVotes.value = val1.data.data;
        }
    } catch (error) {
        console.error("获取我的投票失败", error);
    }
}
async function zz4(val1) {
    try {
        const val21 = await getVotingCampaignsOptions(campaignId.value, val1);
        if (val21.data.code === 200) {
            timePeriods.value = val21.data.data;
            timePeriods.value.forEach((val22, val23)=>{
                expandedState[val22.timePeriod.id] = val23 === 0;
                val5[val22.timePeriod.id] = CampaignVotingPageConst0;
            });
        } else {
            useToast1.error(val21.data.message || "获取投票选项失败");
        }
    } catch  {
        useToast1.error("获取投票选项失败");
    }
}
async function zz5() {
    if (!useUserStore1.isLoggedIn) {
        useUserStore1.openLoginModal("请先登录以参与投票");
        useRouter1.push("/ringtone");
        return;
    }
    loading.value = true;
    try {
        await zz1();
        await zz2();
        await zz3();
        if (myVotes.value) {
            viewState.value = "result";
            if (isByBuilding.value && myVotes.value.buildingChoice) {
                await zz4(myVotes.value.buildingChoice);
            } else if (!isByBuilding.value) {
                await zz4();
            }
        } else if (!isByBuilding.value) {
            await zz4();
            viewState.value = "voting";
        }
    } finally{
        loading.value = false;
    }
}
async function zz6(code) {
    selectedItem.value = code;
    loading.value = true;
    try {
        await zz4(code);
        viewState.value = "voting";
    } finally{
        loading.value = false;
    }
}
function zz7() {
    viewState.value = "building";
    selectedItem.value = null;
    selections.value.clear();
    timePeriods.value = [];
}
function zz8(val1) {
    expandedState[val1] = !expandedState[val1];
}
function zz9(val1) {
    val5[val1] = (val5[val1] || CampaignVotingPageConst0) + Zt;
}
function zz10(val1) {
    const val21 = periodKeys[val1.timePeriod.id]?.trim().toLowerCase();
    if (val21) {
        return val1.options.filter((val22)=>{
            const val23 = val22.music.song?.toLowerCase() || "";
            const val24 = val22.music.singer?.toLowerCase() || "";
            const val25 = val22.music.album?.toLowerCase() || "";
            return val23.includes(val21) || val24.includes(val21) || val25.includes(val21);
        });
    }
    return val1.options;
}
function zz11(val1) {
    const val21 = zz10(val1);
    const val22 = val5[val1.timePeriod.id] || CampaignVotingPageConst0;
    return val21.slice(0, val22);
}
function zz12(val1) {
    const val21 = zz10(val1);
    const val22 = val5[val1.timePeriod.id] || CampaignVotingPageConst0;
    return val21.length > val22;
}
function zz13(val1) {
    const val21 = zz10(val1);
    const val22 = val5[val1.timePeriod.id] || CampaignVotingPageConst0;
    return val21.length - val22;
}
function zz14(val1) {
    return zz10(val1).length;
}
function zz15(val1) {
    return selections.value.get(val1)?.size || 0;
}
const val17 = applyDirectives(()=>{
    let num = 0;
    selections.value.forEach((val1)=>{
        num += val1.size;
    });
    return num;
});
function zz16(val1) {
    const { hasLimit, limitScope, maxCount } = voteLimit.value;
    if (hasLimit) {
        if (limitScope === "period") {
            return zz15(val1) < maxCount;
        }
        return val17.value < maxCount;
    }
    return zz15(val1) < 1;
}
function zz17(val1) {
    const { hasLimit, limitScope, minCount } = voteLimit.value;
    if (hasLimit) {
        if (limitScope === "period") {
            return zz15(val1) >= minCount;
        }
        return true;
    }
    return zz15(val1) >= 1;
}
function zz18(val1, val21) {
    let val22 = selections.value.get(val1);
    if (!val22) {
        val22 = new Set();
        selections.value.set(val1, val22);
    }
    if (val22.has(val21)) {
        val22.delete(val21);
        if (val22.size === 0) {
            selections.value.delete(val1);
        }
    } else if (zz16(val1)) {
        val22.add(val21);
    } else if (voteLimit.value.limitScope === "period" && voteLimit.value.maxCount === 1) {
        val22.clear();
        val22.add(val21);
    } else {
        useToast1.warning(voteLimit.value.limitScope === "period" ? `该时段最多选择 ${voteLimit.value.maxCount} 首` : `总共最多选择 ${voteLimit.value.maxCount} 首`);
        return;
    }
    selections.value = new Map(selections.value);
}
function zz19(val1, val21) {
    return selections.value.get(val1)?.has(val21) || false;
}
const val18 = applyDirectives(()=>{
    let num = 0;
    timePeriods.value.forEach((val1)=>{
        if (zz17(val1.timePeriod.id)) {
            num++;
        }
    });
    return num;
});
const val19 = applyDirectives(()=>timePeriods.value.length);
const val20 = applyDirectives(()=>{
    if (!userInfoComplete.value) {
        return false;
    }
    const { limitScope, minCount } = voteLimit.value;
    if (limitScope === "activity") {
        return val17.value >= minCount;
    }
    return val18.value === val19.value;
});
async function zz20() {
    if (!userInfoComplete.value) {
        useToast1.error("请填写完整的用户信息");
        return;
    }
    if (!val20.value) {
        const { limitScope, minCount } = voteLimit.value;
        if (limitScope === "activity") {
            useToast1.error(`请至少选择 ${minCount} 首歌曲`);
        } else {
            useToast1.error("请完成所有时段的投票");
        }
        return;
    }
    submitting.value = true;
    try {
        const list = [];
        selections.value.forEach((val22, timePeriodId)=>{
            val22.forEach((votingOptionId)=>{
                list.push({
                    timePeriodId,
                    votingOptionId
                });
            });
        });
        const userInfo = requireUserInfo.value ? {
            ...userInfoForm
        } : undefined;
        const val21 = await voteVoting({
            campaignId: campaignId.value,
            buildingChoice: isByBuilding.value && selectedItem.value || undefined,
            votes: list,
            userInfo
        });
        if (val21.data.code === 200) {
            useToast1.success("投票成功");
            await zz3();
            viewState.value = "result";
        } else {
            useToast1.error(val21.data.message || "投票失败");
        }
    } catch (error) {
        useToast1.error(error.response?.data?.message || "投票失败");
    } finally{
        submitting.value = false;
    }
}
function zz21(votedAt) {
    return new Date(votedAt).toLocaleDateString("zh-CN", {
        year: "numeric",
        month: "long",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit"
    });
}
function zz22(buildingChoice) {
    return buildings.value.find((val21)=>val21.code === buildingChoice)?.name || buildingChoice;
}
function zz23(val1) {
    if (!myVotes.value) {
        return null;
    }
    const val21 = myVotes.value.votes.find((val23)=>val23.timePeriod.id === val1);
    if (!val21) {
        return null;
    }
    const val22 = timePeriods.value.find((val23)=>val23.timePeriod.id === val1);
    return val22 && val22.options.find((val23)=>val23.music.id === val21.music.id) || null;
}
watch(()=>useUserStore1.isLoggedIn, (val1)=>{
    if (val1) {
        zz5();
    }
});
onMounted(()=>{
    zz5();
});
</script>

<template>
  <div class="page-container">
    <PageHeader back-to="/ringtone" />
    <main class="page-content">
      <div class="content-container">
        <div class="breadcrumb-wrapper">
          <PageBreadcrumb />
        </div>
        <div v-if="loading" class="loading-container">
          <div class="loading-spinner" />
          <p>加载中...</p>
        </div>
        <template v-else-if="campaign">
          <div class="campaign-card">
            <div class="campaign-info">
              <h1 class="campaign-title">{{ campaign.title }}</h1>
              <p v-if="campaign.description" class="campaign-desc">{{ campaign.description }}</p>
              <div class="campaign-meta">
                <span class="meta-item">{{ campaign.campus?.name }}</span>
                <span class="meta-divider">·</span>
                <span class="meta-item">{{ limitHint }}</span>
                <template v-if="campaign.currentStage?.endTime">
                  <span class="meta-divider">·</span>
                  <span class="meta-item countdown">{{ zz0(campaign.currentStage.endTime) }}</span>
                </template>
              </div>
            </div>
          </div>
          <div class="vote-reminder" role="note" aria-label="投票账号绑定提醒">
            <div class="vote-reminder-icon" aria-hidden="true">!</div>
            <div class="vote-reminder-content">
              <p class="vote-reminder-title">投票前请先确认账号绑定状态</p>
              <p class="vote-reminder-text">根据最新规定，为防止刷票，投票账号必须至少绑定校园网或QQ账号其中之一才可进行投票</p>
            </div>
          </div>
          <section v-if='viewState === "building" &amp;&amp; isByBuilding' class="step-section">
            <div class="buildings-grid">
              <button v-for="item in buildings" :key="item.id" class="building-item" @click="zz6(item.code)">
                <div class="building-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                    <path d="M3 21h18M5 21V7l8-4v18M13 21V3l6 3v15M9 9v.01M9 12v.01M9 15v.01M9 18v.01M17 9v.01M17 12v.01M17 15v.01M17 18v.01" />
                  </svg>
                </div>
                <span class="building-name">{{ item.name }}</span>
                <svg class="building-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <polyline points="9 18 15 12 9 6" />
                </svg>
              </button>
            </div>
          </section>
          <section v-if="viewState === 'voting'" class="step-section">
            <button v-if="isByBuilding" class="back-link" @click="zz7">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <polyline points="15 18 9 12 15 6" />
              </svg>
               更换宿舍楼 
            </button>
            <div v-if="requireUserInfo" class="user-info-form">
              <h3 class="form-title">填写信息</h3>
              <div class="form-fields">
                <div v-for="item in userInfoFields" :key="item" class="form-field">
                  <label :for="`user-${item}`" class="field-label">{{ fieldLabels[item] || item }}</label>
                  <input :id="`user-${item}`" type="text" class="field-input" :placeholder="`请输入${fieldLabels[item] || item}`" v-model="userInfoForm[item]" />
                </div>
              </div>
            </div>
            <div class="voting-periods">
              <div v-for="item in timePeriods" :key="item.timePeriod.id" class="period-group" :class="{ collapsed: !expandedState[item.timePeriod.id] }">
                <button class="period-header" @click="zz8(item.timePeriod.id)">
                  <div class="period-left">
                    <span class="period-name">{{ item.timePeriod.name }}</span>
                    <span class="period-count">{{ item.options.length }}首可选</span>
                  </div>
                  <div class="period-right">
                    <span class="period-status" :class="{ completed: zz17(item.timePeriod.id), partial: zz15(item.timePeriod.id) > 0 &amp;&amp; !zz17(item.timePeriod.id) }">{{ zz15(item.timePeriod.id) }}/{{ voteLimit.maxCount }}</span>
                    <svg class="period-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <polyline points="6 9 12 15 18 9" />
                    </svg>
                  </div>
                </button>
                <Transition name="period-slide">
                  <template v-slot:default>
                    <div class="period-content" v-show="expandedState[item.timePeriod.id]">
                      <div class="period-search">
                        <svg class="search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                          <circle cx="11" cy="11" r="8" />
                          <line x1="21" y1="21" x2="16.65" y2="16.65" />
                        </svg>
                        <input type="text" class="search-input" placeholder="搜索歌曲、歌手..." v-model="periodKeys[item.timePeriod.id]" />
                        <button v-if="periodKeys[item.timePeriod.id]" class="search-clear" @click='periodKeys[item.timePeriod.id] = ""'>
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <line x1="18" y1="6" x2="6" y2="18" />
                            <line x1="6" y1="6" x2="18" y2="18" />
                          </svg>
                        </button>
                      </div>
                      <div v-if="zz14(item) === 0" class="period-empty">
                        <span v-if="periodKeys[item.timePeriod.id]">没有找到匹配的歌曲</span>
                        <span v-else>暂无投票选项</span>
                      </div>
                      <div v-else class="options-grid">
                        <div v-for="item_1 in zz11(item)" :key="item_1.id" class="music-card" :class="{ selected: zz19(item.timePeriod.id, item_1.id) }" @click="zz18(item.timePeriod.id, item_1.id)">
                          <div class="card-cover-wrapper">
                            <img :src="item_1.music.cover" :alt="item_1.music.song" class="card-cover" loading="lazy" />
                            <div class="card-check">
                              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3">
                                <polyline points="20 6 9 17 4 12" />
                              </svg>
                            </div>
                            <div v-if="item_1.voteCount" class="card-votes">
                              <svg viewBox="0 0 24 24" fill="currentColor">
                                <path d="M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3zM7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3" />
                              </svg>
                              <span>{{ item_1.voteCount }}</span>
                            </div>
                          </div>
                          <div class="card-info">
                            <h4 class="card-title">{{ item_1.music.song }}</h4>
                            <p class="card-artist">{{ item_1.music.singer }}</p>
                          </div>
                        </div>
                      </div>
                      <button v-if="zz12(item)" class="load-more-btn" @click.stop="zz9(item.timePeriod.id)"> 加载更多 ({{ zz13(item) }}首) </button>
                    </div>
                  </template>
                </Transition>
              </div>
            </div>
            <div class="submit-bar">
              <div class="submit-info">
                <span class="submit-progress">{{ voteLimit.limitScope === "activity" ? `已选 ${val17} 首` : `${val18}/${val19} 时段` }}</span>
              </div>
              <button class="submit-btn" :class="{ ready: val20 }" :disabled="!val20 || submitting" @click="zz20">{{ submitting ? "提交中..." : "确认投票" }}</button>
            </div>
          </section>
          <section v-if="viewState === 'result'" class="step-section">
            <div class="result-header">
              <div class="result-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg></div><h2 class="result-title">投票成功</h2>
              <p v-if="myVotes" class="result-time">投票时间：{{ zz21(myVotes.votedAt) }}</p>
              <p v-if="isByBuilding &amp;&amp; myVotes?.buildingChoice" class="result-building"> 投票宿舍楼：{{ zz22(myVotes.buildingChoice) }}</p>
            </div>
            <div class="result-votes">
              <h3 class="votes-title">您的投票记录</h3>
              <div class="votes-list">
                <div v-for="item in myVotes?.votes" :key="item.timePeriod.id" class="vote-item">
                  <div class="vote-period">{{ item.timePeriod.name }}</div>
                  <div class="vote-music">
                    <img v-if="zz23(item.timePeriod.id)" :src="zz23(item.timePeriod.id)?.music.cover" :alt="item.music.song" class="vote-cover" />
                    <div v-else class="vote-cover-placeholder">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                        <path d="M9 18V5l12-2v13" />
                        <circle cx="6" cy="18" r="3" />
                        <circle cx="18" cy="16" r="3" />
                      </svg>
                    </div>
                    <div class="vote-info">
                      <h4 class="vote-name">{{ item.music.song }}</h4>
                      <p class="vote-artist">{{ item.music.singer }}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </template>
      </div>
    </main>
    <PageFooter />
  </div>
</template>

<style scoped>
/*!
 * Smart-restored (UTF-8 decoded) CSS — annotated
 * Source : assets/CampaignVotingPage-B_UMcmzE.css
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
  padding-bottom: 80px;
}
.content-container {
  max-width: 800px;
  margin: 0 auto;
}
.breadcrumb-wrapper {
  display: none;
  margin-bottom: var(--spacing-lg);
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
  animation: spin-dcca17ea .8s linear infinite;
  margin-bottom: var(--spacing-md);
}
/* ── 动画关键帧 @keyframes ── */
@keyframes spin-dcca17ea {
  to {
    transform: rotate(360deg);
  }
}
.campaign-card {
  background: var(--color-card);
  border-radius: var(--radius-xl);
  padding: var(--spacing-md);
  margin-bottom: var(--spacing-md);
}
.campaign-info {
  flex: 1;
}
.campaign-title {
  font-size: var(--text-lg);
  font-weight: var(--font-bold);
  margin-bottom: var(--spacing-xs);
  line-height: 1.3;
}
.campaign-desc {
  font-size: var(--text-sm);
  color: var(--color-text-secondary);
  line-height: 1.5;
  margin-bottom: var(--spacing-sm);
}
.campaign-meta {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--spacing-xs);
  font-size: var(--text-sm);
  color: var(--color-text-tertiary);
}
.meta-divider {
  color: var(--color-border);
}
.meta-item.countdown {
  color: var(--color-warning);
}
.vote-reminder {
  display: flex;
  align-items: flex-start;
  gap: var(--spacing-sm);
  padding: var(--spacing-sm) var(--spacing-md);
  margin-bottom: var(--spacing-md);
  background:
    linear-gradient(
      135deg,
      #ef444414,
      #f973161f);
  border: 1px solid rgba(239, 68, 68, .24);
  border-radius: var(--radius-lg);
}
.vote-reminder-icon {
  width: 22px;
  height: 22px;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  background: #ef4444;
  color: #fff;
  font-size: 13px;
  font-weight: 700;
  line-height: 1;
  margin-top: 2px;
}
.vote-reminder-content {
  min-width: 0;
}
.vote-reminder-title {
  margin: 0 0 4px;
  font-size: var(--text-sm);
  font-weight: var(--font-semibold);
  color: #b91c1c;
}
.vote-reminder-text {
  margin: 0;
  font-size: var(--text-sm);
  line-height: 1.5;
  color: #7f1d1d;
}
.step-section {
  margin-bottom: var(--spacing-lg);
}
.section-header {
  margin-bottom: var(--spacing-md);
}
.section-title {
  font-size: var(--text-base);
  font-weight: var(--font-semibold);
}
.section-desc {
  font-size: var(--text-sm);
  color: var(--color-text-secondary);
  margin-top: var(--spacing-xs);
}
.back-link {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: var(--spacing-xs) 0;
  font-size: var(--text-sm);
  color: var(--color-text-secondary);
  background: none;
  border: none;
  cursor: pointer;
  margin-bottom: var(--spacing-sm);
  transition: color var(--transition-fast);
}
.back-link:hover {
  color: var(--color-text);
}
.back-link svg {
  width: 16px;
  height: 16px;
}
.buildings-grid {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-sm);
}
.building-item {
  display: flex;
  align-items: center;
  gap: var(--spacing-md);
  padding: var(--spacing-md);
  background: var(--color-card);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  cursor: pointer;
  transition: all var(--transition-fast);
  text-align: left;
}
.building-item:hover {
  border-color: var(--color-primary);
  background: var(--color-primary-bg);
}
.building-item:active {
  transform: scale(.98);
}
.building-icon {
  width: 48px;
  height: 48px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--color-primary-bg);
  color: var(--color-primary);
  border-radius: var(--radius-md);
  flex-shrink: 0;
}
.building-icon svg {
  width: 24px;
  height: 24px;
}
.building-name {
  flex: 1;
  font-size: var(--text-base);
  font-weight: var(--font-medium);
}
.building-arrow {
  width: 20px;
  height: 20px;
  color: var(--color-text-placeholder);
  flex-shrink: 0;
}
.user-info-form {
  background: var(--color-card);
  border-radius: var(--radius-lg);
  padding: var(--spacing-md);
  margin-bottom: var(--spacing-md);
}
.form-title {
  font-size: var(--text-sm);
  font-weight: var(--font-semibold);
  margin-bottom: var(--spacing-sm);
}
.form-fields {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-sm);
}
.form-field {
  display: flex;
  flex-direction: column;
  gap: 4px;
}
.field-label {
  font-size: var(--text-xs);
  color: var(--color-text-secondary);
}
.field-input {
  padding: var(--spacing-sm);
  font-size: var(--text-sm);
  color: var(--color-text);
  background: var(--color-bg);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  outline: none;
  transition: border-color var(--transition-fast);
}
.field-input:focus {
  border-color: var(--color-primary);
}
.field-input::placeholder {
  color: var(--color-text-placeholder);
}
.voting-periods {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-sm);
}
.period-group {
  background: var(--color-card);
  border-radius: var(--radius-lg);
  overflow: hidden;
}
.period-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  padding: var(--spacing-sm) var(--spacing-md);
  background: none;
  border: none;
  cursor: pointer;
  transition: background var(--transition-fast);
}
.period-header:hover {
  background: var(--color-bg);
}
.period-left {
  display: flex;
  align-items: center;
  gap: var(--spacing-sm);
}
.period-name {
  font-size: var(--text-sm);
  font-weight: var(--font-semibold);
  color: var(--color-text);
}
.period-count {
  font-size: var(--text-xs);
  color: var(--color-text-placeholder);
}
.period-right {
  display: flex;
  align-items: center;
  gap: var(--spacing-sm);
}
.period-status {
  font-size: var(--text-xs);
  font-weight: var(--font-medium);
  color: var(--color-text-placeholder);
  padding: 2px 8px;
  background: var(--color-bg);
  border-radius: var(--radius-full);
}
.period-status.partial {
  color: var(--color-warning);
  background: var(--color-warning-bg);
}
.period-status.completed {
  color: var(--color-success);
  background: var(--color-success-bg);
}
.period-arrow {
  width: 18px;
  height: 18px;
  color: var(--color-text-placeholder);
  transition: transform var(--transition-fast);
}
.period-group.collapsed .period-arrow {
  transform: rotate(-90deg);
}
.period-content {
  border-top: 1px solid var(--color-border);
  overflow: hidden;
}
.period-slide-enter-active,
.period-slide-leave-active {
  transition: all .25s ease-out;
  max-height: 2000px;
  opacity: 1;
}
.period-slide-enter-from,
.period-slide-leave-to {
  max-height: 0;
  opacity: 0;
}
.period-search {
  display: flex;
  align-items: center;
  gap: var(--spacing-xs);
  padding: var(--spacing-sm);
  border-bottom: 1px solid var(--color-border);
}
.search-icon {
  width: 18px;
  height: 18px;
  color: var(--color-text-placeholder);
  flex-shrink: 0;
}
.search-input {
  flex: 1;
  padding: var(--spacing-xs) 0;
  font-size: var(--text-sm);
  color: var(--color-text);
  background: transparent;
  border: none;
  outline: none;
}
.search-input::placeholder {
  color: var(--color-text-placeholder);
}
.search-clear {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 24px;
  height: 24px;
  padding: 0;
  background: var(--color-bg);
  border: none;
  border-radius: var(--radius-full);
  cursor: pointer;
  color: var(--color-text-secondary);
  transition: all var(--transition-fast);
}
.search-clear:hover {
  background: var(--color-border);
  color: var(--color-text);
}
.search-clear svg {
  width: 14px;
  height: 14px;
}
.period-empty {
  padding: var(--spacing-md);
  text-align: center;
  font-size: var(--text-sm);
  color: var(--color-text-placeholder);
}
.options-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: var(--spacing-sm);
  padding: var(--spacing-sm);
}
.music-card {
  display: flex;
  flex-direction: column;
  cursor: pointer;
  transition: all var(--transition-fast);
  border-radius: var(--radius-md);
  overflow: hidden;
}
.music-card:active {
  transform: scale(.96);
}
.card-cover-wrapper {
  position: relative;
  width: 100%;
  padding-top: 100%;
  border-radius: var(--radius-md);
  overflow: hidden;
  background: var(--color-border);
}
.card-cover {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: all var(--transition-fast);
}
.music-card:hover .card-cover {
  transform: scale(1.05);
}
.music-card.selected .card-cover-wrapper {
  box-shadow: 0 0 0 3px var(--color-primary);
}
.card-check {
  position: absolute;
  top: var(--spacing-xs);
  right: var(--spacing-xs);
  width: 24px;
  height: 24px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #0006;
  border: 2px solid rgba(255, 255, 255, .6);
  border-radius: var(--radius-full);
  color: transparent;
  transition: all var(--transition-fast);
}
.music-card.selected .card-check {
  background: var(--color-primary);
  border-color: var(--color-primary);
  color: #fff;
}
.card-check svg {
  width: 14px;
  height: 14px;
}
.card-votes {
  position: absolute;
  bottom: var(--spacing-xs);
  left: var(--spacing-xs);
  display: flex;
  align-items: center;
  gap: 2px;
  padding: 2px 6px;
  background: #0009;
  border-radius: var(--radius-sm);
  color: #fff;
  font-size: 10px;
  font-weight: var(--font-medium);
}
.card-votes svg {
  width: 10px;
  height: 10px;
}
.card-info {
  padding: var(--spacing-xs) 2px;
}
.card-title {
  font-size: var(--text-xs);
  font-weight: var(--font-medium);
  line-height: 1.3;
  overflow: hidden;
  text-overflow: ellipsis;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
}
.card-artist {
  font-size: 10px;
  color: var(--color-text-secondary);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  margin-top: 2px;
}
.load-more-btn {
  display: block;
  width: calc(100% - var(--spacing-md) * 2);
  margin: var(--spacing-sm) var(--spacing-md) var(--spacing-md);
  padding: var(--spacing-sm);
  font-size: var(--text-sm);
  color: var(--color-primary);
  background: var(--color-primary-bg);
  border: none;
  border-radius: var(--radius-md);
  cursor: pointer;
  transition: all var(--transition-fast);
}
.load-more-btn:hover {
  background: var(--color-primary);
  color: #fff;
}
.submit-bar {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--spacing-md);
  padding: var(--spacing-sm) var(--spacing-md);
  background: var(--color-card);
  border-top: 1px solid var(--color-border);
  z-index: 100;
}
.submit-info {
  flex: 1;
}
.submit-progress {
  font-size: var(--text-sm);
  color: var(--color-text-secondary);
}
.submit-btn {
  padding: var(--spacing-sm) var(--spacing-lg);
  font-size: var(--text-sm);
  font-weight: var(--font-semibold);
  color: #fff;
  background: var(--color-text-placeholder);
  border: none;
  border-radius: var(--radius-full);
  cursor: pointer;
  transition: all var(--transition-fast);
  flex-shrink: 0;
}
.submit-btn.ready {
  background: var(--color-primary);
}
.submit-btn:hover:not(:disabled) {
  opacity: .9;
}
.submit-btn:disabled {
  cursor: not-allowed;
}
.result-header {
  text-align: center;
  padding: var(--spacing-xl) var(--spacing-md);
  background: var(--color-card);
  border-radius: var(--radius-xl);
  margin-bottom: var(--spacing-md);
}
.result-icon {
  width: 64px;
  height: 64px;
  margin: 0 auto var(--spacing-md);
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--color-success-bg);
  color: var(--color-success);
  border-radius: var(--radius-full);
}
.result-icon svg {
  width: 32px;
  height: 32px;
}
.result-title {
  font-size: var(--text-xl);
  font-weight: var(--font-bold);
  margin-bottom: var(--spacing-sm);
}
.result-time,
.result-building {
  font-size: var(--text-sm);
  color: var(--color-text-secondary);
}
.result-building {
  margin-top: var(--spacing-xs);
}
.result-votes {
  background: var(--color-card);
  border-radius: var(--radius-xl);
  padding: var(--spacing-md);
  margin-bottom: var(--spacing-md);
}
.votes-title {
  font-size: var(--text-base);
  font-weight: var(--font-semibold);
  margin-bottom: var(--spacing-md);
}
.votes-list {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-sm);
}
.vote-item {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-sm);
  padding: var(--spacing-sm);
  background: var(--color-bg);
  border-radius: var(--radius-md);
}
.vote-period {
  font-size: var(--text-xs);
  font-weight: var(--font-medium);
  color: var(--color-primary);
}
.vote-music {
  display: flex;
  align-items: center;
  gap: var(--spacing-sm);
}
.vote-cover {
  width: 44px;
  height: 44px;
  border-radius: var(--radius-md);
  object-fit: cover;
  flex-shrink: 0;
}
.vote-cover-placeholder {
  width: 44px;
  height: 44px;
  border-radius: var(--radius-md);
  background: var(--color-border);
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--color-text-placeholder);
  flex-shrink: 0;
}
.vote-cover-placeholder svg {
  width: 20px;
  height: 20px;
}
.vote-info {
  flex: 1;
  min-width: 0;
}
.vote-name {
  font-size: var(--text-sm);
  font-weight: var(--font-medium);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.vote-artist {
  font-size: var(--text-xs);
  color: var(--color-text-secondary);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.result-actions {
  text-align: center;
}
.back-btn {
  display: inline-flex;
  align-items: center;
  gap: var(--spacing-xs);
  padding: var(--spacing-sm) var(--spacing-lg);
  font-size: var(--text-sm);
  font-weight: var(--font-medium);
  color: #fff;
  background: var(--color-primary);
  border: none;
  border-radius: var(--radius-full);
  cursor: pointer;
  transition: all var(--transition-fast);
}
.back-btn:hover {
  opacity: .9;
  transform: translateY(-1px);
}
/* ── 媒体查询 @media ── */
@media (min-width: 768px) {
  .buildings-grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
  }
  .options-grid {
    grid-template-columns: repeat(4, 1fr);
  }
  .submit-bar {
    left: 50%;
    transform: translate(-50%);
    max-width: 800px;
    border-radius: var(--radius-xl) var(--radius-xl) 0 0;
    border-left: 1px solid var(--color-border);
    border-right: 1px solid var(--color-border);
  }
}
/* ── 媒体查询 @media ── */
@media (min-width: 1024px) {
  .breadcrumb-wrapper {
    display: block;
  }
  .page-content {
    padding: var(--spacing-xl);
    padding-bottom: 100px;
  }
  .content-container {
    max-width: 900px;
  }
  .campaign-card {
    padding: var(--spacing-lg);
  }
  .campaign-title {
    font-size: var(--text-xl);
  }
  .campaign-desc {
    font-size: var(--text-base);
    margin-bottom: var(--spacing-xs);
  }
  .buildings-grid {
    grid-template-columns: repeat(3, 1fr);
  }
  .options-grid {
    grid-template-columns: repeat(5, 1fr);
  }
  .submit-bar {
    max-width: 900px;
    padding: var(--spacing-md) var(--spacing-lg);
  }
}
</style>
