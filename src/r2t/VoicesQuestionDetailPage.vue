import { TransitionGroup, withDirectives, inject, onMounted, ref, useUserStore, watch, withSlots } from "@/shared/runtime";
<script setup>
import { IdentityIcon } from "@/composables/useVoiceIdentity";

import { VxBackButton } from "@/composables/voicesTheme";
import { VxNoticeHostScoped } from "@/composables/voicesTheme";
import { VxPenScoped } from "@/composables/useVoiceIdentity";
import { VxSealLine } from "@/composables/useVoiceIdentity";

import { createVoicesQuestionsAnswers } from "@/api/voices";
import { favoriteVoicesQuestions } from "@/api/voices";
import { getVoicesQuestions2 } from "@/api/voices";
import { helper_zb55 } from "@/api/voices";
import { helper_zb59 } from "@/api/voices";

import { likeVoicesAnswers } from "@/api/voices";
import { mathHelper_zb5 } from "@/utils/browser";


import { reportVoices } from "@/api/voices";
import { scopedStyle_zb2 } from "@/components/VxFooter.vue";
import { scopedStyle_zb3 as VxLoading } from "@/components/VxLoading.vue";
import { showToast } from "@/composables/voicesTheme";
import { syncVoiceUserId } from "@/composables/useVoiceIdentity";

import { useVxToast } from "@/composables/voicesTheme";


const VoicesQuestionDetailPageConst0 = 500;
const $t = 2;
const VoicesQuestionDetailPageConst1 = 200;
const val2 = inject();
const useUserStore1 = useUserStore();
const val3 = useVxToast();
const { identity, setIdentity } = syncVoiceUserId();
const val6 = showToast();
const val7 = Number(val2.params.id);
const refVal = ref(null);
const refVal2 = ref(true);
const refVal3 = ref(null);
const refVal4 = ref("");
mathHelper_zb5.toDataURL(`${window.location.origin}/voices/question/${val7}`, {
    margin: 0,
    width: 128,
    color: {
        dark: "#1a1611",
        light: "#fdfbf4"
    }
}).then((val1)=>refVal4.value = val1).catch(()=>{});
const refVal5 = ref(false);
const refVal6 = ref("");
const refVal7 = ref(false);
const text = `vx-draft-answer-${val7}`;
try {
    refVal6.value = localStorage.getItem(text) ?? "";
} catch  {}
watch(refVal6, (val1)=>{
    if (val1.trim()) {
        localStorage.setItem(text, val1);
    } else {
        localStorage.removeItem(text);
    }
});
const val8 = applyDirectives(()=>refVal6.value.trim().length);
const val9 = applyDirectives(()=>!refVal7.value && val8.value >= $t && val8.value <= VoicesQuestionDetailPageConst0);
const refVal8 = ref(0);
const refVal9 = ref(false);
const refVal10 = ref("latest");
const refVal11 = ref(new Map());
const obj = {
    latest: "最新",
    hot: "最热",
    random: "随机"
};
const val10 = applyDirectives(()=>{
    if (refVal8.value === 0) {
        return "全部";
    }
    return helper_zb59(refVal8.value);
});
function zz2() {
    const val1 = (refVal.value?.answers ?? []).map((val12)=>val12.id);
    for(let zz3 = val1.length - 1; zz3 > 0; zz3--){
        const val12 = Math.floor(Math.random() * (zz3 + 1));
        const val13 = val1[zz3];
        val1[zz3] = val1[val12];
        val1[val12] = val13;
    }
    refVal11.value = new Map(val1.map((val12, val13)=>[
            val12,
            val13
        ]));
}
const val11 = applyDirectives(()=>{
    let list = [
        ...refVal.value?.answers ?? []
    ];
    if (refVal8.value !== 0) {
        list = list.filter((val1)=>val1.answererIdentity === refVal8.value);
    }
    if (refVal10.value === "latest") {
        list.sort((val1, val12)=>new Date(val12.createdAt).getTime() - new Date(val1.createdAt).getTime());
    } else if (refVal10.value === "hot") {
        list.sort((val1, val12)=>val12.likeCount - val1.likeCount || val1.id - val12.id);
    } else {
        list.sort((val1, val12)=>(refVal11.value.get(val1.id) ?? -1) - (refVal11.value.get(val12.id) ?? -1));
    }
    return [
        ...list.filter((val1)=>val1.mine),
        ...list.filter((val1)=>!val1.mine)
    ];
});
function zz6(val1, val12, content) {
    const refValValue = refVal.value;
    if (refValValue) {
        refValValue.answers = refValValue.answers.filter((val15)=>val15.id !== val1.id);
        refValValue.answerCount = Math.max(0, refValValue.answerCount - 1);
        refValValue.canAnswer = val12.canAnswer;
        refValValue.cannotAnswerReason = val12.reason;
        refValValue.answeredByMe = val12.answeredByMe;
        refVal6.value = content;
        refVal5.value = true;
    }
}
const map = new Map();
function zz7(val1) {
    let val12 = map.get(val1.id);
    if (!val12) {
        val12 = {
            inFlight: false,
            serverLiked: val1.likedByMe,
            serverCount: val1.likeCount
        };
        map.set(val1.id, val12);
    }
    return val12;
}
async function zz9(val1, val12) {
    if (!val12.inFlight) {
        val12.inFlight = true;
        try {
            while(val12.serverLiked !== val1.likedByMe){
                const val13 = await likeVoicesAnswers(val1.id);
                if (val13.data.code === 200) {
                    val12.serverLiked = val13.data.data.liked;
                    val12.serverCount = val13.data.data.likeCount;
                } else {
                    val1.likedByMe = val12.serverLiked;
                    val1.likeCount = val12.serverCount;
                    val3.error(val13.data.message || "操作失败");
                    return;
                }
            }
            val1.likeCount = val12.serverCount;
        } catch  {
            val1.likedByMe = val12.serverLiked;
            val1.likeCount = val12.serverCount;
            val3.error("网络错误，请稍后再试");
        } finally{
            val12.inFlight = false;
            if (val12.serverLiked !== val1.likedByMe) {
                zz9(val1, val12);
            }
        }
    }
}
const obj2 = {
    inFlight: false,
    serverFavorited: false,
    initialized: false
};
async function zz11() {
    if (!(obj2.inFlight || !refVal.value)) {
        obj2.inFlight = true;
        try {
            while(refVal.value && obj2.serverFavorited !== refVal.value.favoritedByMe){
                const val1 = await favoriteVoicesQuestions(val7);
                if (val1.data.code === 200) {
                    obj2.serverFavorited = val1.data.data.favorited;
                } else {
                    refVal.value.favoritedByMe = obj2.serverFavorited;
                    val3.error(val1.data.message || "操作失败");
                    return;
                }
            }
        } catch  {
            if (refVal.value) {
                refVal.value.favoritedByMe = obj2.serverFavorited;
            }
            val3.error("网络错误，请稍后再试");
        } finally{
            obj2.inFlight = false;
            if (refVal.value && obj2.serverFavorited !== refVal.value.favoritedByMe) {
                zz11();
            }
        }
    }
}
const refVal12 = ref(null);
const refVal13 = ref("");
const refVal14 = ref(false);
function zz12(type, id, summary) {
    if (!useUserStore1.isLoggedIn) {
        useUserStore1.openLoginModal();
        return;
    }
    if (!(id < 0)) {
        refVal13.value = "";
        refVal12.value = {
            type,
            id,
            summary
        };
    }
}
async function zz13() {
    if (!(!refVal12.value || refVal14.value)) {
        if (refVal13.value.trim().length > VoicesQuestionDetailPageConst1) {
            val3.error(`举报理由最多 ${VoicesQuestionDetailPageConst1} 字`);
            return;
        }
        refVal14.value = true;
        try {
            const val1 = await reportVoices(refVal12.value.type, refVal12.value.id, refVal13.value.trim() || undefined);
            if (val1.data.code === 200) {
                val3.success("已收到举报，我们会尽快处理");
                refVal12.value = null;
            } else {
                val3.error(val1.data.message || "举报失败");
            }
        } catch (error) {
            val3.error(error.response?.data?.message || "网络错误，请稍后再试");
        } finally{
            refVal14.value = false;
        }
    }
}
const refVal15 = ref(false);
function zz0() {
    const list = [
        "latest",
        "hot",
        "random"
    ];
    const val1 = list[(list.indexOf(refVal10.value) + 1) % list.length] ?? "latest";
    refVal10.value = val1;
    if (val1 === "random") {
        zz2();
    }
}
function zz1() {
    if (refVal10.value !== "random") {
        refVal10.value = "random";
    }
    zz2();
}
async function zz4() {
    refVal2.value = true;
    refVal3.value = null;
    try {
        const val1 = await getVoicesQuestions2(val7);
        if (val1.data.code === 200) {
            refVal.value = val1.data.data;
            map.clear();
            obj2.serverFavorited = val1.data.data.favoritedByMe;
            obj2.initialized = true;
        } else {
            refVal3.value = val1.data.message || "加载失败";
        }
    } catch (error) {
        refVal3.value = error.response?.data?.message || "问题不存在或已下架";
    } finally{
        refVal2.value = false;
    }
}
onMounted(zz4);
async function zz5() {
    if (!val9.value || !refVal.value) {
        return;
    }
    const content = refVal6.value.trim();
    const refValValue = refVal.value;
    const obj1 = {
        id: -Date.now(),
        content,
        answererIdentity: identity.value ?? 1,
        answererIdentityLabel: helper_zb59(identity.value),
        createdAt: new Date().toISOString(),
        mine: true,
        likeCount: 0,
        likedByMe: false
    };
    const obj3 = {
        canAnswer: refValValue.canAnswer,
        reason: refValValue.cannotAnswerReason,
        answeredByMe: refValValue.answeredByMe
    };
    refValValue.answers.unshift(obj1);
    refValValue.answerCount += 1;
    refValValue.canAnswer = false;
    refValValue.cannotAnswerReason = "你已经交过卷了";
    refValValue.answeredByMe = true;
    refVal5.value = false;
    refVal6.value = "";
    localStorage.removeItem(text);
    refVal10.value = "latest";
    refVal7.value = true;
    try {
        const val13 = await createVoicesQuestionsAnswers(val7, content);
        if (val13.data.code === 200) {
            const val14 = refValValue.answers.findIndex((val15)=>val15.id === obj1.id);
            if (val14 >= 0) {
                refValValue.answers[val14] = val13.data.data;
            }
            val3.success("答卷已交");
        } else {
            zz6(obj1, obj3, content);
            val3.error(val13.data.message || "交卷失败");
        }
    } catch (error) {
        const val14 = error;
        zz6(obj1, obj3, content);
        val3.error(val14.response?.data?.message || "网络错误，答卷已帮你留在草稿里");
    } finally{
        refVal7.value = false;
    }
}
function zz8(val1) {
    if (!useUserStore1.isLoggedIn) {
        useUserStore1.openLoginModal();
        return;
    }
    if (val1.id < 0) {
        return;
    }
    const val12 = zz7(val1);
    val1.likedByMe = !val1.likedByMe;
    val1.likeCount = val12.serverCount + (val1.likedByMe === val12.serverLiked ? 0 : val1.likedByMe ? 1 : -1);
    zz9(val1, val12);
}
function zz10() {
    if (refVal.value) {
        if (!useUserStore1.isLoggedIn) {
            useUserStore1.openLoginModal();
            return;
        }
        if (!obj2.initialized) {
            obj2.serverFavorited = refVal.value.favoritedByMe;
            obj2.initialized = true;
        }
        refVal.value.favoritedByMe = !refVal.value.favoritedByMe;
        zz11();
    }
}
function onBound(val1) {
    setIdentity(val1);
    refVal15.value = false;
    zz4();
}
</script>

<template>
  <div class="vx-page">
    <VxBackButton v-if="val6" class="vx-desk-back" />
    <header v-else class="vx-topbar vx-topbar--center">
      {{ VxBackButton }}
      <span class="vx-topbar-title">试题详情</span>
    </header>
    <main class="vx-container detail-container">
      <VxLoading v-if="refVal2" text="调卷中…" />
      <div v-else-if="refVal3" class="vx-paper-card vx-paper-card--plain detail-error">
        <p class="vx-kaiti">{{ refVal3 }}</p>
        {{ val13 }}
      </div>
      <div v-else-if="refVal" class="vx-paper-card detail-paper">
        {{ VxSealLine }}
        <div class="vx-exam-head">
          <h3>{{ IdentityIcon }}{{ helper_zb55(refVal.askerIdentity) }}</h3>
          <button class="report-stamp" type="button" @click="zz12(1, refVal.id, refVal.content)"> 举报 </button>
        </div>
        <div class="vx-question-text detail-q">{{ refVal.content }}</div>
        <div class="detail-meta">
          <div class="detail-by">
            <span>
               出题人：
              <b :class="`vx-id-${refVal.askerIdentity}`">{{ IdentityIcon }}一位匿名的{{ refVal.askerIdentityLabel }}</b>
            </span>
            <span class="detail-targets">
               投放给：
              <span v-for="item in refVal.targetIdentities" :key="item" class="vx-target-chip" :style='{ "margin-right": "4px" }'>{{ helper_zb59(item) }}卷</span>
            </span>
          </div>
          <div class="detail-side">
            <img v-if="refVal4" :src="refVal4" class="detail-qr" alt="扫码打开这道题" />
            <span class="detail-qr-tip">扫码看题</span>
            <button class="fav-btn" :class='{ "fav-btn--on": refVal.favoritedByMe }' type="button" :aria-label='refVal.favoritedByMe ? "取消收藏" : "收藏"' @click="zz10">
              <span class="fav-seal">藏</span>
              <span class="fav-label">{{ refVal.favoritedByMe ? "已收藏" : "收藏" }}</span>
            </button>
          </div>
        </div>
        <div class="vx-answer-sheet">
          <div class="sheet-head" v-show="!refVal5">
            <div class="vx-sheet-label" :style='{ margin: "0" }'>答 题 区</div>
            <div v-if="refVal.answers.length > 0" class="sheet-tools">
              <button class="sheet-tool" type="button" @click="refVal9 = true"> 只看：{{ val10 }}</button>
              <button class="sheet-tool" type="button" @click="zz0"> 排序：{{ obj[refVal10] }}</button>
              <button class="sheet-tool sheet-tool--icon" type="button" title="换一换" aria-label="换一换" @click="zz1">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M21 12 a9 9 0 1 1 -2.64 -6.36" />
                  <path d="M21 3 v5 h-5" />
                </svg>
              </button>
            </div>
          </div>
          <component v-if="refVal.canAnswer" :is="withSlots" name="write-swap" mode="out-in">
            <template v-slot:default>
              <div v-if="refVal5" key="form" class="detail-write">
                <div class="vx-field-label" :style='{ "margin-top": "4px" }'>我 来 作 答</div>
                <textarea class="vx-textarea" :maxlength="VoicesQuestionDetailPageConst0 + 20" rows="4" placeholder="写下你的回答…" v-model="refVal6" />
                <div class="vx-char-count" :class='{ "vx-char-count--over": val8 > VoicesQuestionDetailPageConst0 }'>{{ val8 }} / {{ VoicesQuestionDetailPageConst0 }}</div>
                <div class="write-actions">
                  <button class="vx-btn vx-btn--red" type="button" :disabled="!val9" @click="zz5">
                    <template v-if="refVal7">
                      {{ VxPenScoped }}
                       交卷中…
                    </template>
                    <template v-else>
                      交 卷
                    </template>
                  </button>
                  <button class="write-cancel" type="button" @click="refVal5 = false"> 我不想回答了 </button>
                </div>
              </div>
              <button v-else key="cta" class="answer-cta" type="button" @click="refVal5 = true">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M4 20 l1.2 -4.2 L16.6 4.4 a2 2 0 0 1 2.8 0 l0.2 0.2 a2 2 0 0 1 0 2.8 L8.2 18.8 Z" />
                  <path d="M14.5 6.5 l3 3" />
                </svg>
                 点我回答这个问题 
              </button>
            </template>
          </component>
          <div v-else-if="refVal.cannotAnswerReason" class="vx-notice detail-reason">
            {{ refVal.cannotAnswerReason }}
            <button v-if='useUserStore1.isLoggedIn &amp;&amp; refVal.cannotAnswerReason.includes("绑定身份")' class="vx-btn vx-btn--sm" :style='{ "margin-left": "10px" }' type="button" @click="refVal15 = true"> 去登记身份 </button>
            <button v-else class="vx-btn vx-btn--sm" :style='{ "margin-left": "10px" }' type="button" @click="useUserStore1.openLoginModal()"> 登录 </button>
          </div>
          <div class="answers-collapse" :class='{ "answers-collapse--closed": refVal5 }'>
            <div class="answers-inner">
              <div v-if="refVal.answers.length === 0" class="vx-empty detail-noanswer"> 还没有人交卷，第一份答卷等你来写 </div>
              <div v-else-if="val11.length === 0" class="vx-empty detail-noanswer"> 没有「{{ val10 }}」的答卷，换个身份看看 </div>
              {{ TransitionGroup }}
            </div>
          </div>
        </div>
      </div>
      {{ scopedStyle_zb2 }}
    </main>
    {{ withSlots }}{{ withSlots }}{{ withSlots }}{{ VxNoticeHostScoped }}
  </div>
</template>

<style scoped>
/*!
 * Smart-restored (UTF-8 decoded) CSS — annotated
 * Source : assets/VoicesQuestionDetailPage-BOdFExIq.css
 * Origin : https://xmyzstudent.com/
 * Date   : 2026-07-21
 * Note   : Beautified by esbuild; \uXXXX decoded to UTF-8; section comments added.
 */
.detail-container {
  max-width: 680px;
}
.detail-paper {
  margin-top: 24px;
  padding-top: 24px;
  padding-bottom: 24px;
}
.detail-q {
  font-size: 21px;
  margin: 6px 0 10px;
}
.detail-meta {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  gap: 14px;
  margin-bottom: 16px;
}
.detail-by {
  display: flex;
  flex-direction: column;
  gap: 8px;
  font-size: 13px;
  color: var(--vx-ink-faint);
}
.detail-by b {
  font-size: 14px;
}
.detail-side {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  flex-shrink: 0;
}
.detail-qr {
  width: 64px;
  height: 64px;
  border: 1px solid var(--vx-line);
  background: var(--vx-paper);
  padding: 3px;
  image-rendering: pixelated;
}
.detail-qr-tip {
  font-size: 10px;
  letter-spacing: 2px;
  color: var(--vx-ink-faint);
}
.fav-btn {
  margin-top: 4px;
  display: inline-flex;
  align-items: center;
  gap: 5px;
  background: none;
  border: none;
  padding: 0 2px;
  cursor: pointer;
  color: #b4ac94;
  transition: color .15s ease;
}
.fav-btn:hover {
  color: var(--vx-red);
}
.fav-seal {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 22px;
  height: 22px;
  border-radius: 50%;
  border: 1.5px dashed currentColor;
  font-family: var(--vx-serif);
  font-size: 11px;
  transform: rotate(-8deg);
}
.fav-label {
  font-family: var(--vx-serif);
  font-size: 12px;
  min-width: 3em;
  text-align: center;
}
.fav-btn--on {
  color: var(--vx-red);
}
.fav-btn--on .fav-seal {
  border-style: solid;
  font-weight: 700;
  animation: like-stamp-eaeecdfb .36s cubic-bezier(.2, 1.6, .4, 1);
}
.report-stamp {
  font-family: var(--vx-serif);
  font-size: 12px;
  color: var(--vx-ink-faint);
  border: 1.5px dashed var(--vx-line-dash);
  border-radius: 3px;
  padding: 1px 7px;
  transform: rotate(6deg);
  background: none;
  cursor: pointer;
  white-space: nowrap;
  transition: color .15s ease, border-color .15s ease;
}
.report-stamp:hover {
  color: var(--vx-red);
  border-color: var(--vx-red);
  border-style: solid;
}
.report-btn--inline {
  float: right;
  margin-right: 10px;
  padding-top: 4px;
  background: none;
  border: none;
  font-family: var(--vx-serif);
  font-size: 11px;
  color: #b4ac94;
  cursor: pointer;
  transition: color .15s ease;
}
.report-btn--inline:hover {
  color: var(--vx-red);
}
.report-modal {
  max-width: 380px;
}
.report-quote {
  font-size: 14px;
  color: var(--vx-ink-soft);
  margin: 0 0 4px;
  word-break: break-word;
}
.report-actions {
  display: flex;
  justify-content: flex-end;
  gap: 10px;
  margin-top: 16px;
}
.vx-answer-sheet {
  perspective: 900px;
}
.sheet-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  margin: 8px 0 10px;
}
.sheet-tools {
  display: flex;
  gap: 8px;
}
.sheet-tool {
  font-family: var(--vx-serif);
  font-size: 12px;
  letter-spacing: .5px;
  padding: 3px 10px;
  border: 1px solid var(--vx-line-dash);
  background: var(--vx-paper);
  color: var(--vx-ink-faint);
  cursor: pointer;
  transition: all .15s ease;
  white-space: nowrap;
}
.sheet-tool:hover {
  color: var(--vx-red);
  border-color: var(--vx-red);
}
.sheet-tool--icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 3px 6px;
}
.answer-cta {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 7px;
  width: 100%;
  font-family: var(--vx-serif);
  font-size: 14px;
  letter-spacing: 2px;
  color: var(--vx-red);
  border: 1px dashed rgba(192, 57, 43, .45);
  background: #c0392b0a;
  padding: 11px 14px;
  cursor: pointer;
  transition: all .15s ease;
  margin-bottom: 10px;
}
.answer-cta:hover {
  border-style: solid;
  background: #c0392b14;
}
.detail-write {
  margin-bottom: 10px;
}
.write-actions {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-top: 12px;
}
.write-cancel {
  font-family: var(--vx-serif);
  font-size: 13px;
  color: var(--vx-ink-faint);
  background: none;
  border: none;
  border-bottom: 1px dashed var(--vx-line-dash);
  padding: 2px 2px 3px;
  cursor: pointer;
  transition: color .15s ease;
}
.write-cancel:hover {
  color: var(--vx-red);
  border-bottom-color: var(--vx-red);
}
.write-swap-enter-active {
  transition: transform .3s ease-out, opacity .26s ease-out;
  transform-origin: 50% 0;
}
.write-swap-leave-active {
  transition: transform .22s ease-in, opacity .2s ease-in;
  transform-origin: 50% 0;
}
.write-swap-enter-from {
  transform: rotateX(58deg);
  opacity: 0;
}
.write-swap-leave-to {
  transform: rotateX(-50deg);
  opacity: 0;
}
.answers-collapse {
  display: grid;
  grid-template-rows: 1fr;
  transition: grid-template-rows .38s ease, opacity .3s ease;
}
.answers-collapse--closed {
  grid-template-rows: 0fr;
  opacity: 0;
}
.answers-inner {
  overflow: hidden;
  min-height: 0;
}
.answers-list {
  position: relative;
}
.ans-move,
.ans-enter-active,
.ans-leave-active {
  transition: transform .45s cubic-bezier(.25, .8, .3, 1), opacity .3s ease;
}
.ans-enter-from,
.ans-leave-to {
  opacity: 0;
  transform: translateY(12px);
}
.ans-leave-active {
  position: absolute;
  left: 0;
  right: 0;
}
.detail-noanswer {
  padding: 28px 8px;
}
.detail-reason {
  margin-top: 4px;
  margin-bottom: 10px;
}
.like-btn {
  float: right;
  display: inline-flex;
  align-items: center;
  gap: 5px;
  background: none;
  border: none;
  padding: 0 2px;
  cursor: pointer;
  color: #b4ac94;
  transition: color .15s ease;
}
.like-btn:hover {
  color: var(--vx-red);
}
.like-seal {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 22px;
  height: 22px;
  border-radius: 50%;
  border: 1.5px dashed currentColor;
  font-family: var(--vx-serif);
  font-size: 11px;
  transform: rotate(8deg);
}
.like-count {
  font-family: var(--vx-serif);
  font-size: 13px;
}
.like-btn--on {
  color: var(--vx-red);
}
.like-btn--on .like-seal {
  border-style: solid;
  font-weight: 700;
  animation: like-stamp-eaeecdfb .36s cubic-bezier(.2, 1.6, .4, 1);
}
/* ── 动画关键帧 @keyframes ── */
@keyframes like-stamp-eaeecdfb {
  0% {
    transform: rotate(8deg) scale(1.7);
    opacity: .4;
  }
  60% {
    transform: rotate(4deg) scale(.92);
    opacity: 1;
  }
  to {
    transform: rotate(8deg) scale(1);
  }
}
.view-modal {
  max-width: 340px;
}
.view-options {
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.view-option {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  font-family: var(--vx-kaiti);
  font-size: 17px;
  font-weight: 700;
  color: var(--vx-ink);
  padding: 10px 8px;
  background: var(--vx-paper-dim);
  border: 1.5px dashed var(--vx-line-dash);
  cursor: pointer;
  transition: all .15s ease;
}
.view-option--active {
  border: 1.5px solid var(--vx-red);
  color: var(--vx-red);
  background: var(--vx-paper);
}
.detail-error {
  margin-top: 40px;
  text-align: center;
  padding: 40px 20px;
}
.detail-error p {
  font-size: 18px;
  margin: 0 0 18px;
}
/* ── 媒体查询 @media ── */
@media (max-width: 560px) {
  .detail-paper {
    margin-top: 8px;
  }
  .detail-q {
    font-size: 19px;
  }
}
/* ── 媒体查询 @media ── */
@media (min-width: 920px) {
  .detail-container {
    max-width: 760px;
  }
  .detail-paper {
    margin-top: 12px;
  }
}
</style>
