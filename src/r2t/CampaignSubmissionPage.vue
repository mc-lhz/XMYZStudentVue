import { withDirectives, inject, onMounted, ref, useRouter, useToast, useUserStore, watch } from "@/shared/runtime";
<script setup>
import { PageBreadcrumb } from "@/components/PageBreadcrumb.vue";
import { PageFooter } from "@/components/PageFooter.vue";
import { PageHeader } from "@/components/PageHeader.vue";

import { createResourceSubmissions } from "@/api/campaign";
import { getCampaignsById } from "@/api/campaign";
import { getMusicDetail } from "@/api/campaign";
import { getSubmissionsCampaignsById } from "@/api/campaign";

import { mathHelper_zb1 as MusicPlayer } from "@/components/MusicPlayer.vue";


import { searchMusic } from "@/api/campaign";





const at = {
    class: "modal-actions"
};
const val2 = inject();
const useRouter1 = useRouter();
const useUserStore1 = useUserStore();
const useToast1 = useToast();
const val3 = applyDirectives(()=>Number(val2.params.id));
const refVal = ref(true);
const refVal2 = ref(null);
const refVal3 = ref([]);
const refVal4 = ref(null);
const refVal5 = ref("qq_music");
const refVal6 = ref(false);
const refVal7 = ref("");
const refVal8 = ref(false);
const refVal9 = ref(false);
const refVal10 = ref([]);
const refVal11 = ref(null);
const refVal12 = ref({
    song: "",
    singer: "",
    album: "",
    interval: "",
    cover: "",
    sourceUrl: ""
});
const refVal13 = ref(null);
const refVal14 = ref(null);
const refVal15 = ref(false);
const refVal16 = ref([]);
const refVal17 = ref(new Set());
function zz0(val1) {
    if (refVal17.value.has(val1)) {
        refVal17.value.delete(val1);
    } else {
        refVal17.value.add(val1);
    }
    refVal17.value = new Set(refVal17.value);
}
function zz1(val1) {
    return refVal17.value.has(val1);
}
const refVal18 = ref({
    dormitory: "",
    bed: "",
    student_id: "",
    phone: ""
});
const refVal19 = ref(false);
const refVal20 = ref(null);
const val4 = applyDirectives(()=>{
    if (refVal2.value?.currentStage) {
        return refVal2.value.currentStage.config;
    }
    return null;
});
const val5 = applyDirectives(()=>val4.value?.require_user_info === true);
const val6 = applyDirectives(()=>val4.value?.user_info_fields || []);
function zz2(val1) {
    return ({
        dormitory: "宿舍号",
        bed: "床位号",
        student_id: "学号",
        phone: "手机号"
    })[val1] || val1;
}
function zz3(val1) {
    return ({
        dormitory: "例如：101",
        bed: "例如：1",
        student_id: "请输入学号",
        phone: "请输入手机号"
    })[val1] || `请输入${zz2(val1)}`;
}
function zz4() {
    if (!val5.value) {
        return true;
    }
    for (const zz5 of val6.value){
        const val1 = refVal18.value[zz5];
        if (!val1 || !val1.trim()) {
            useToast1.error(`请填写${zz2(zz5)}`);
            return false;
        }
    }
    return true;
}
function zz6() {
    if (refVal12.value.song?.trim()) {
        if (refVal12.value.singer?.trim()) {
            return true;
        }
        return useToast1.error("请填写歌手"), false;
    }
    return useToast1.error("请填写歌曲名"), false;
}
const val7 = applyDirectives(()=>refVal5.value === "custom");
const val8 = applyDirectives(()=>{
    const val4_value = val4.value;
    if (!val4_value?.rules?.has_limit) {
        return "不限投稿数量";
    }
    const { limit_scope, max_count } = val4_value.rules;
    if (limit_scope === "period") {
        return `每个时段最多投稿 ${max_count} 首`;
    }
    return `整个活动最多投稿 ${max_count} 首`;
});
function zz7(val1) {
    return refVal3.value.find((val11)=>val11.timePeriod.id === val1)?.submissions?.length || 0;
}
function zz8(val1) {
    const val4_value = val4.value;
    if (!val4_value?.rules?.has_limit) {
        return true;
    }
    const { limit_scope, max_count } = val4_value.rules;
    if (max_count) {
        if (limit_scope === "period") {
            return zz7(val1) < max_count;
        }
        return refVal3.value.reduce((acc, item)=>acc + (item.submissions?.length || 0), 0) < max_count;
    }
    return true;
}
const val9 = applyDirectives(()=>{
    if (refVal2.value?.timePeriods) {
        return refVal2.value.timePeriods.filter((val1)=>zz8(val1.id));
    }
    return [];
});
const val10 = applyDirectives(()=>refVal3.value.reduce((acc, item)=>acc + (item.submissions?.length || 0), 0));
async function zz9() {
    try {
        const val1 = await getCampaignsById(val3.value);
        if (val1.data.code === 200) {
            refVal2.value = val1.data.data;
            if (refVal2.value.currentStage?.stageType !== "submission") {
                useToast1.error("当前不在投稿阶段");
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
async function zz10() {
    try {
        const val1 = await getSubmissionsCampaignsById(val3.value);
        if (val1.data.code === 200) {
            const val11 = val1.data.data;
            if ("timePeriods" in val11) {
                refVal3.value = val11.timePeriods;
                refVal4.value = val11.lastUserInfo || null;
            } else {
                refVal3.value = val11;
                refVal4.value = null;
            }
        }
    } catch (error) {
        console.error("获取用户投稿失败", error);
    }
}
async function zz11() {
    if (!useUserStore1.isLoggedIn) {
        useUserStore1.openLoginModal("请先登录以参与投稿");
        useRouter1.push("/ringtone");
        return;
    }
    refVal.value = true;
    try {
        await zz9();
        await zz10();
    } finally{
        refVal.value = false;
    }
}
function zz12() {
    refVal6.value = true;
    refVal5.value = "qq_music";
    refVal7.value = "";
    refVal10.value = [];
    refVal9.value = false;
    refVal13.value = null;
    refVal14.value = null;
    refVal16.value = [];
    refVal12.value = {
        song: "",
        singer: "",
        album: "",
        interval: "",
        cover: "",
        sourceUrl: ""
    };
    if (val5.value && refVal4.value) {
        refVal18.value = {
            dormitory: refVal4.value.dormitory || "",
            bed: refVal4.value.bed || "",
            student_id: refVal4.value.student_id || "",
            phone: refVal4.value.phone || ""
        };
    } else {
        refVal18.value = {
            dormitory: "",
            bed: "",
            student_id: "",
            phone: ""
        };
    }
}
function zz13() {
    refVal6.value = false;
    refVal5.value = "qq_music";
    refVal7.value = "";
    refVal10.value = [];
    refVal13.value = null;
    refVal14.value = null;
    refVal16.value = [];
    refVal12.value = {
        song: "",
        singer: "",
        album: "",
        interval: "",
        cover: "",
        sourceUrl: ""
    };
}
async function zz15() {
    if (refVal7.value.trim()) {
        refVal8.value = true;
        try {
            const val1 = await searchMusic(refVal7.value.trim(), 1, 50);
            if (val1.data.code === 200) {
                const { data } = val1.data.data;
                refVal10.value = data;
            } else {
                useToast1.error(val1.data.message || "搜索失败");
            }
        } catch  {
            useToast1.error("搜索失败");
        } finally{
            refVal8.value = false;
        }
    }
}
async function zz16(val1) {
    refVal13.value = val1;
    refVal15.value = true;
    try {
        const val11 = await getMusicDetail(val1.mid || val1.id);
        if (val11.data.code === 200) {
            refVal14.value = val11.data.data;
        } else {
            useToast1.error("获取歌曲详情失败");
            refVal13.value = null;
        }
    } catch  {
        useToast1.error("获取歌曲详情失败");
        refVal13.value = null;
    } finally{
        refVal15.value = false;
    }
}
function zz17() {
    refVal13.value = null;
    refVal14.value = null;
    refVal16.value = [];
}
function zz18(val1) {
    const val11 = refVal16.value.indexOf(val1);
    if (val11 === -1) {
        refVal16.value.push(val1);
    } else {
        refVal16.value.splice(val11, 1);
    }
}
function zz19() {
    if (refVal16.value.length === val9.value.length) {
        refVal16.value = [];
    } else {
        refVal16.value = val9.value.map((val1)=>val1.id);
    }
}
function zz20() {
    if (refVal14.value) {
        refVal20.value = refVal14.value;
    }
}
function onClose() {
    refVal20.value = null;
}
async function zz22() {
    if (refVal16.value.length === 0) {
        useToast1.error("请选择投稿时段");
        return;
    }
    if (val7.value) {
        if (!zz6()) {
            return;
        }
    } else if (!refVal13.value) {
        useToast1.error("请选择歌曲");
        return;
    }
    if (zz4()) {
        refVal19.value = true;
        try {
            const obj = {};
            if (val5.value) {
                for (const zz23 of val6.value){
                    const val11 = refVal18.value[zz23];
                    if (val11) {
                        obj[zz23] = val11.trim();
                    }
                }
            }
            const obj2 = {
                campaignId: val3.value,
                timePeriodIds: refVal16.value,
                userInfo: Object.keys(obj).length > 0 ? obj : undefined
            };
            if (val7.value) {
                obj2.platform = "custom";
                obj2.customMusic = {
                    song: refVal12.value.song.trim(),
                    singer: refVal12.value.singer.trim(),
                    album: refVal12.value.album?.trim() || undefined,
                    interval: refVal12.value.interval?.trim() || undefined,
                    cover: refVal12.value.cover?.trim() || undefined,
                    sourceUrl: refVal12.value.sourceUrl?.trim() || undefined
                };
            } else {
                obj2.platform = "qq_music";
                obj2.musicServiceId = refVal13.value.id;
            }
            const val1 = await createResourceSubmissions(obj2);
            if (val1.data.code === 200) {
                useToast1.success("投稿成功");
                zz13();
                await zz10();
            } else {
                useToast1.error(val1.data.message || "投稿失败");
            }
        } catch  {
            useToast1.error("投稿失败");
        } finally{
            refVal19.value = false;
        }
    }
}
function zz24(createdAt) {
    return new Date(createdAt).toLocaleDateString("zh-CN", {
        month: "numeric",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit"
    });
}
function zz25(endTime) {
    if (!endTime) {
        return "";
    }
    const date = new Date(endTime);
    const date2 = new Date();
    const val11 = date.getTime() - date2.getTime();
    if (val11 < 0) {
        return "已结束";
    }
    const val12 = Math.floor(val11 / (1000 * 60 * 60 * 24));
    const val13 = Math.floor(val11 % (1000 * 60 * 60 * 24) / (1000 * 60 * 60));
    if (val12 > 0) {
        return `剩余 ${val12}天${val13}小时`;
    }
    if (val13 > 0) {
        return `剩余 ${val13}小时`;
    }
    return `剩余 ${Math.floor(val11 / 60000)}分钟`;
}
watch(()=>useUserStore1.isLoggedIn, (val1)=>{
    if (val1) {
        zz11();
    }
});
onMounted(()=>{
    zz11();
});
function onInput() {
    if (refVal11.value) {
        clearTimeout(refVal11.value);
    }
    if (!refVal7.value.trim()) {
        refVal10.value = [];
        refVal9.value = false;
        return;
    }
    refVal8.value = true;
    refVal9.value = true;
    refVal11.value = setTimeout(()=>{
        zz15();
    }, 500);
}
</script>

<template>
  <div class="page-container">
    <PageHeader back-to="/ringtone" />
    <main class="page-content">
      <div class="content-container">
        <div class="breadcrumb-wrapper">
          <PageBreadcrumb />
        </div>
        <div v-if="refVal" class="loading-container">
          <div class="loading-spinner" />
          <p>加载中...</p>
        </div>
        <template v-else-if="refVal2">
          <div class="campaign-card">
            <div class="campaign-header">
              <div class="campaign-badge" data-v-36d6b317><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" data-v-36d6b317><path d="M9 18V5l12-2v13" data-v-36d6b317></path><circle cx="6" cy="18" r="3" data-v-36d6b317></circle><circle cx="18" cy="16" r="3" data-v-36d6b317></circle></svg></div>
              <div class="campaign-title-area">
                <h1 class="campaign-title">{{ refVal2.title }}</h1>
                <div class="campaign-tags">
                  <span class="tag campus">{{ refVal2.campus?.name }}</span>
                  <span v-if="refVal2.currentStage?.endTime" class="tag countdown">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <circle cx="12" cy="12" r="10" />
                      <polyline points="12 6 12 12 16 14" />
                    </svg>
                    {{ zz25(refVal2.currentStage.endTime) }}
                  </span>
                </div>
              </div>
            </div>
            <div class="campaign-info-and-submit">
              <div class="campaign-left-info">
                <div class="campaign-rules">
                  <span class="rules-label">投稿限制</span>
                  <span class="rules-divider">·</span>
                  <span class="rules-value">{{ val8 }}</span>
                </div>
                <p class="new-feature-tip">
                  <span class="new-badge">NEW</span>
                  <span>支持QQ音乐搜索及自定义投稿</span>
                </p>
              </div>
              <button class="submit-btn-compact" @click="zz12">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
                  <line x1="12" y1="5" x2="12" y2="19" />
                  <line x1="5" y1="12" x2="19" y2="12" />
                </svg>
              </button>
            </div>
          </div>
          <section class="submissions-card">
            <div class="submissions-card-header">
              <h2 class="submissions-card-title">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                </svg>
                 我的投稿 
              </h2>
              <span class="submissions-card-count">{{ val10 }} 首</span>
            </div>
            <div v-if="val10 === 0" class="empty-submissions"><div class="empty-icon" data-v-36d6b317><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" data-v-36d6b317><path d="M9 18V5l12-2v13" data-v-36d6b317></path><circle cx="6" cy="18" r="3" data-v-36d6b317></circle><circle cx="18" cy="16" r="3" data-v-36d6b317></circle></svg></div><p data-v-36d6b317>暂无投稿</p><span data-v-36d6b317>快去搜索喜欢的歌曲投稿吧</span></div>
            <div v-else class="submissions-by-period">
              <div v-for="item in refVal3" :key="item.timePeriod.id" class="period-group" :class="{ expanded: zz1(item.timePeriod.id) }">
                <button class="period-header" @click="zz0(item.timePeriod.id)">
                  <div class="period-header-left">
                    <span class="period-name">{{ item.timePeriod.name }}</span>
                    <span class="period-count">{{ item.submissions?.length || 0 }} 首</span>
                  </div>
                  <svg class="expand-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <polyline points="6 9 12 15 18 9" />
                  </svg>
                </button>
                <Transition name="expand">
                  <template v-slot:default>
                    <div v-if="zz1(item.timePeriod.id)" class="period-content">
                      <div v-if="item.submissions?.length" class="submissions-list">
                        <div v-for="item_1 in item.submissions" :key="item_1.id" class="submission-item">
                          <div class="music-cover-wrapper">
                            <img :src='item_1.music.cover || "/default-cover.png"' :alt="item_1.music.song" class="music-cover" />
                            <span v-if="item_1.music.platformName" class="platform-tag" :class="item_1.music.platform">{{ item_1.music.platformName }}</span>
                          </div>
                          <div class="music-info">
                            <h4 class="music-name">{{ item_1.music.song }}</h4>
                            <p class="music-singer">{{ item_1.music.singer }}</p>
                          </div>
                          <div class="submission-actions">
                            <a v-if="item_1.music.sourceUrl" :href="item_1.music.sourceUrl" target="_blank" rel="noopener noreferrer" class="play-link-btn" @click.stop>
                              <svg viewBox="0 0 24 24" fill="currentColor">
                                <polygon points="5 3 19 12 5 21 5 3" />
                              </svg>
                            </a>
                            <span class="submit-time">{{ zz24(item_1.createdAt) }}</span>
                          </div>
                        </div>
                      </div>
                      <div v-else class="period-empty">
                        <span>暂无投稿</span>
                      </div>
                    </div>
                  </template>
                </Transition>
              </div>
            </div>
          </section>
        </template>
      </div>
    </main>
    <PageFooter />
    <MusicPlayer :music="refVal20" @close="onClose" />
    <Transition name="modal-fade">
      <template v-slot:default>
        <div v-if="refVal6" class="modal-overlay" @click.self="zz13">
          <Transition name="modal-slide" appear>
            <template v-slot:default>
              <div v-if="refVal6" class="modal-content" @click.stop>
                <div class="modal-handle" />
                <div class="modal-header">
                  <h3 class="modal-title">投稿歌曲</h3>
                  <button class="modal-close" @click="zz13">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <line x1="18" y1="6" x2="6" y2="18" />
                      <line x1="6" y1="6" x2="18" y2="18" />
                    </svg>
                  </button>
                </div>
                <div v-if="!refVal13" class="platform-selector">
                  <div class="platform-indicator" :class='{ "at-custom": val7 }' />
                  <button class="platform-btn" :class='{ active: refVal5 === "qq_music" }' @click='refVal5 = "qq_music"'> QQ音乐搜索 </button>
                  <button class="platform-btn" :class='{ active: refVal5 === "custom" }' @click='refVal5 = "custom"'> 自定义填写 </button>
                </div>
                <div v-if="!refVal13" class="tab-content-wrapper">
                  <Transition name="tab-fade" mode="out-in">
                    <template v-slot:default>
                      <div v-if="val7" key="custom" class="tab-content">
                        <div class="custom-music-form">
                          <div class="form-row">
                            <div class="form-field required">
                              <label for="custom-song">歌曲名</label>
                              <input id="custom-song" type="text" placeholder="请输入歌曲名（必填）" v-model="refVal12.song" />
                            </div>
                            <div class="form-field required">
                              <label for="custom-singer">歌手</label>
                              <input id="custom-singer" type="text" placeholder="请输入歌手（必填）" v-model="refVal12.singer" />
                            </div>
                          </div>
                          <div class="form-row">
                            <div class="form-field">
                              <label for="custom-album">专辑</label>
                              <input id="custom-album" type="text" placeholder="可选" v-model="refVal12.album" />
                            </div>
                            <div class="form-field">
                              <label for="custom-interval">时长（秒）</label>
                              <input id="custom-interval" type="text" placeholder="例如：180" v-model="refVal12.interval" />
                            </div>
                          </div>
                          <div class="form-field">
                            <label for="custom-cover">封面URL</label>
                            <input id="custom-cover" type="text" placeholder="可选，填写图片链接" v-model="refVal12.cover" />
                          </div>
                          <div class="form-field">
                            <label for="custom-source-url">播放链接</label>
                            <input id="custom-source-url" type="text" placeholder="可选，填写音乐播放链接" v-model="refVal12.sourceUrl" />
                          </div>
                        </div>
                        <div v-if="val5 &amp;&amp; val6.length > 0" class="user-info-section">
                          <h4 class="section-label">填写信息</h4>
                          <div class="user-info-form">
                            <div v-for="item in val6" :key="item" class="form-field">
                              <label :for="`custom-field-${item}`">{{ zz2(item) }}</label>
                              <input :id="`custom-field-${item}`" type="text" :placeholder="zz3(item)" v-model="refVal18[item]" />
                            </div>
                          </div>
                        </div>
                        <div class="period-selection">
                          <div class="selection-header">
                            <h4 class="selection-title">选择投稿时段</h4>
                            <button v-if="val9.length > 1" class="select-all-btn" @click="zz19">{{ refVal16.length === val9.length ? "取消全选" : "全选" }}</button>
                          </div>
                          <div class="periods-grid">
                            <label v-for="item in refVal2?.timePeriods" :key="item.id" class="period-item" :class="{ selected: refVal16.includes(item.id), disabled: !zz8(item.id) }">
                              <input type="checkbox" :checked="refVal16.includes(item.id)" :disabled="!zz8(item.id)" @change="zz18(item.id)" />
                              <div class="period-content">
                                <span class="period-label">{{ item.name }}</span>
                                <span class="period-status">
                                  {{ zz7(item.id) }} 首 
                                  <template v-if="!(zz8(item.id))">
                                    （已满）
                                  </template>
                                </span>
                              </div>
                              <div class="period-check">
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3">
                                  <polyline points="20 6 9 17 4 12" />
                                </svg>
                              </div>
                            </label>
                          </div>
                        </div>
                        <div class="modal-actions">
                          <button class="action-btn cancel" @click="zz13">取消</button>
                          <button class="action-btn confirm" :disabled="refVal16.length === 0 || refVal19" @click="zz22">{{ refVal19 ? "提交中..." : `投稿到 ${refVal16.length} 个时段` }}</button>
                        </div>
                      </div>
                      <div v-else key="qq-music" class="tab-content">
                        <div class="search-box">
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <circle cx="11" cy="11" r="8" />
                            <line x1="21" y1="21" x2="16.65" y2="16.65" />
                          </svg>
                          <input type="text" placeholder="搜索歌曲名或歌手" @input="onInput" v-model="refVal7" />
                        </div>
                        <div class="search-results">
                          <div v-if="refVal8" class="search-loading">
                            <div class="loading-spinner-sm" />
                            <span>搜索中...</span>
                          </div>
                          <div v-else-if="refVal7 &amp;&amp; refVal9 &amp;&amp; refVal10.length === 0" class="search-empty">
                            <p>未找到相关歌曲</p>
                            <span>换个关键词试试</span>
                          </div>
                          <div v-else-if="refVal7 &amp;&amp; refVal10.length > 0" class="results-list">
                            <div v-for="item in refVal10" :key="item.mid || item.id" class="music-item" @click="zz16(item)">
                              <div class="music-icon">
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                                  <path d="M9 18V5l12-2v13" />
                                  <circle cx="6" cy="18" r="3" />
                                  <circle cx="18" cy="16" r="3" />
                                </svg>
                              </div>
                              <div class="music-details">
                                <h4 class="music-title">
                                  {{ item.title }}
                                  <span v-if="item.subtitle" class="music-subtitle">{{ item.subtitle }}</span>
                                </h4>
                                <p class="music-artist">{{ item.singer }} · {{ item.album }}</p>
                              </div>
                              <svg class="select-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <polyline points="9 18 15 12 9 6" />
                              </svg>
                            </div>
                          </div>
                          <div v-else class="search-hint">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                              <circle cx="11" cy="11" r="8" />
                              <line x1="21" y1="21" x2="16.65" y2="16.65" />
                            </svg>
                            <p>输入歌曲名或歌手搜索</p>
                          </div>
                        </div>
                      </div>
                    </template>
                  </Transition>
                </div>
                <template v-if="refVal13 &amp;&amp; !val7">
                  <button class="back-btn" @click="zz17">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <polyline points="15 18 9 12 15 6" />
                    </svg>
                     返回搜索 
                  </button>
                  <div v-if="refVal15" class="detail-loading">
                    <div class="loading-spinner-sm" />
                    <span>加载中...</span>
                  </div>
                  <div v-else-if="refVal14" class="music-detail-card">
                    <img :src="refVal14.cover" :alt="refVal14.title" class="detail-cover" />
                    <div class="detail-info">
                      <h3 class="detail-title">{{ refVal14.title }}</h3>
                      <p class="detail-singer">{{ refVal14.singer }}</p>
                      <div class="detail-meta">
                        <span>{{ refVal14.album }}</span>
                        <span>·</span>
                        <span>{{ refVal14.interval }}</span>
                      </div>
                    </div>
                    <button class="play-btn" @click="zz20">
                      <svg viewBox="0 0 24 24" fill="currentColor">
                        <polygon points="5 3 19 12 5 21 5 3" />
                      </svg>
                    </button>
                  </div>
                  <div v-if="val5 &amp;&amp; val6.length > 0" class="user-info-section">
                    <h4 class="section-label">填写信息</h4>
                    <div class="user-info-form">
                      <div v-for="item in val6" :key="item" class="form-field">
                        <label :for="`field-${item}`">{{ zz2(item) }}</label>
                        <input :id="`field-${item}`" type="text" :placeholder="zz3(item)" v-model="refVal18[item]" />
                      </div>
                    </div>
                  </div>
                  <div class="period-selection">
                    <div class="selection-header">
                      <h4 class="selection-title">选择投稿时段</h4>
                      <button v-if="val9.length > 1" class="select-all-btn" @click="zz19">{{ refVal16.length === val9.length ? "取消全选" : "全选" }}</button>
                    </div>
                    <div class="periods-grid">
                      <label v-for="item in refVal2?.timePeriods" :key="item.id" class="period-item" :class="{ selected: refVal16.includes(item.id), disabled: !zz8(item.id) }">
                        <input type="checkbox" :checked="refVal16.includes(item.id)" :disabled="!zz8(item.id)" @change="zz18(item.id)" />
                        <div class="period-content">
                          <span class="period-label">{{ item.name }}</span>
                          <span class="period-status">
                            {{ zz7(item.id) }} 首 
                            <template v-if="!(zz8(item.id))">
                              （已满）
                            </template>
                          </span>
                        </div>
                        <div class="period-check">
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3">
                            <polyline points="20 6 9 17 4 12" />
                          </svg>
                        </div>
                      </label>
                    </div>
                  </div>
                  <div class="modal-actions">
                    <button class="action-btn cancel" @click="zz13">取消</button>
                    <button class="action-btn confirm" :disabled="refVal16.length === 0 || refVal19" @click="zz22">{{ refVal19 ? "提交中..." : `投稿到 ${refVal16.length} 个时段` }}</button>
                  </div>
                </template>
              </div>
            </template>
          </Transition>
        </div>
      </template>
    </Transition>
  </div>
</template>

<style scoped src="@/styles/pages/CampaignSubmissionPage.css"></style>
