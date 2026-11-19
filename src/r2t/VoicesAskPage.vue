import { withDirectives, onMounted, ref, unref, useRouter, useUserStore, watch } from "@/shared/runtime";
<script setup>
import { IdentityBindModalScoped as IdentityBindModal } from "@/composables/useVoiceIdentity";
import { IdentityIcon } from "@/composables/useVoiceIdentity";
import { VxBackButton } from "@/composables/voicesTheme";
import { VxNoticeHostScoped as VxNoticeHost } from "@/composables/voicesTheme";
import { VxPenScoped as VxPen } from "@/composables/useVoiceIdentity";
import { VxSealLine } from "@/composables/useVoiceIdentity";

import { createVoicesQuestions } from "@/api/voices";
import { getVoicesStatus } from "@/api/voices";
import { helper_zb50 } from "@/api/voices";
import { helper_zb55 } from "@/api/voices";


import { scopedStyle_zb2 as VxFooter } from "@/components/VxFooter.vue";
import { scopedStyle_zb3 as VxLoading } from "@/components/VxLoading.vue";
import { showToast } from "@/composables/voicesTheme";
import { syncVoiceUserId } from "@/composables/useVoiceIdentity";

import { usePageScrollLock } from "@/composables/usePageScrollLock";


import { useVxToast } from "@/composables/voicesTheme";
import { voiceIdentityTypeLabels } from "@/api/voices";


const VoicesAskPageConst0 = 200;
const Me = 4;
const VoicesAskPageConst1 = "vx-draft-ask";
const useRouter1 = useRouter();
const useUserStore1 = useUserStore();
const val2 = useVxToast();
const { identity, setIdentity, syncFromServer } = syncVoiceUserId();
usePageScrollLock();
const val6 = showToast();
const refVal = ref(false);
const refVal2 = ref(false);
const refVal3 = ref("");
const refVal4 = ref([]);
const refVal5 = ref(false);
const refVal6 = ref(false);
try {
    const item = localStorage.getItem(VoicesAskPageConst1);
    if (item) {
        const val10 = JSON.parse(item);
        refVal3.value = val10.content ?? "";
        refVal4.value = val10.targets ?? [];
    }
} catch  {
    localStorage.removeItem(VoicesAskPageConst1);
}
watch([
    refVal3,
    refVal4
], ()=>{
    if (refVal3.value.trim() || refVal4.value.length) {
        localStorage.setItem(VoicesAskPageConst1, JSON.stringify({
            content: refVal3.value,
            targets: refVal4.value
        }));
    } else {
        localStorage.removeItem(VoicesAskPageConst1);
    }
}, {
    deep: true
});
const refVal7 = ref([]);
const refVal8 = ref("paper-fold");
const val7 = applyDirectives(()=>{
    if (identity.value) {
        return helper_zb55(identity.value);
    }
    return "＿＿的问题";
});
const val8 = applyDirectives(()=>refVal3.value.trim().length);
const val9 = applyDirectives(()=>!refVal5.value && val8.value >= Me && val8.value <= VoicesAskPageConst0 && refVal4.value.length > 0);
function zz0(val1) {
    const val10 = refVal4.value.indexOf(val1);
    if (val10 >= 0) {
        refVal4.value.splice(val10, 1);
    } else {
        refVal4.value.push(val1);
    }
}
async function zz1() {
    if (val9.value) {
        refVal5.value = true;
        try {
            const val1 = await createVoicesQuestions(refVal3.value.trim(), [
                ...refVal4.value
            ].sort());
            if (val1.data.code === 200) {
                refVal7.value = [
                    ...refVal4.value
                ].sort();
                refVal8.value = "paper-fold";
                refVal6.value = true;
                localStorage.removeItem(VoicesAskPageConst1);
            } else {
                val2.error(val1.data.message || "递交失败");
            }
        } catch (error) {
            val2.error(error.response?.data?.message || "网络错误，请稍后再试");
        } finally{
            refVal5.value = false;
        }
    }
}
function zz2() {
    refVal3.value = "";
    refVal4.value = [];
    localStorage.removeItem(VoicesAskPageConst1);
    refVal8.value = "paper-pass";
    refVal6.value = false;
}
onMounted(async ()=>{
    if (!useUserStore1.isLoggedIn) {
        useUserStore1.openLoginModal();
        useRouter1.replace("/voices");
        return;
    }
    try {
        const val1 = await getVoicesStatus();
        if (val1.data.code === 200) {
            if (!val1.data.data.open) {
                val2.info("活动已结束，不再收卷");
                useRouter1.replace("/voices");
                return;
            }
            syncFromServer(val1.data.data.myIdentity);
            if (!val1.data.data.myIdentity) {
                refVal2.value = true;
            }
        }
    } catch  {
        val2.error("加载失败，请稍后再试");
    } finally{
        refVal.value = true;
    }
});
function onBound(val1) {
    setIdentity(val1);
    refVal2.value = false;
}
function onClose() {
    refVal2.value = false;
    if (!identity.value) {
        useRouter1.replace("/voices");
    }
}
</script>

<template>
  <div class="vx-page vx-page--lock">
    <VxBackButton v-if="val6" to="/voices" class="vx-desk-back" />
    <header v-else class="vx-topbar vx-topbar--center">
      <VxBackButton to="/voices" />
      <span class="vx-topbar-title">我要出卷</span>
    </header>
    <main class="vx-container ask-container">
      <div v-if="val6" class="vx-desk-head">
        <h2>我要出卷</h2>
      </div>
      <Transition :name="refVal8" mode="out-in">
        <template v-slot:default>
          <VxLoading v-if="!identity &amp;&amp; !refVal" key="loading" text="备卷中…" />
          <div v-else-if="refVal6" key="done" class="vx-paper-card ask-paper ask-done">
            <VxSealLine />
            <div class="done-stamp">已收卷</div>
            <h2 class="done-title vx-kaiti">试卷已递交</h2>
            <p class="done-sub">
               你的问题已进入答题大厅，等待 
              <template v-for="(item, index) in refVal7">
                {{ index > 0 ? "、" : "" }}
                {{ voiceIdentityTypeLabels[item] }}
              </template>
               来作答。收到答卷后可在「我的档案袋」查看。 
            </p>
            <div class="ask-actions done-actions">
              <button class="vx-btn" type="button" @click="zz2">再出一题</button>
              <router-link class="vx-btn vx-btn--red" to="/voices/answer">
                <template v-slot:default>去答题大厅</template>
              </router-link>
            </div>
          </div>
          <div v-else key="form" class="vx-paper-card ask-paper">
            <VxSealLine />
            <div class="vx-exam-head">
              <h3>{{ val7 }}</h3>
              <span class="vx-stamp">全国卷</span>
            </div>
            <div class="ask-by">
               出题人：
              <b v-if="identity" class="vx-kaiti" :class="`vx-id-${unref(identity)}`">
                <IdentityIcon :identity="identity" :size="17" />
                一位匿名的{{ voiceIdentityTypeLabels[identity] }}
              </b>
              <span v-else class="vx-kaiti">（待登记）</span>
            </div>
            <div class="vx-field-label">题 目</div>
            <textarea class="vx-textarea ask-textarea" :maxlength="VoicesAskPageConst0 + 20" rows="4" placeholder="写下你想问另一代人的问题，比如：幸福是什么？" v-model="refVal3" />
            <div class="vx-char-count" :class='{ "vx-char-count--over": val8 > VoicesAskPageConst0 }'>{{ val8 }} / {{ VoicesAskPageConst0 }}</div>
            <div class="vx-field-label">投 放 给（可多选）</div>
            <div class="vx-target-select">
              <button v-for="item in helper_zb50" :key="item" type="button" class="vx-target-option" :class='{ "vx-target-option--active": refVal4.includes(item) }' @click="zz0(item)">{{ voiceIdentityTypeLabels[item] }}</button>
            </div>
            <p class="ask-hint">小提示：你的问题将会指定投放给所选身份的人</p>
            <div class="ask-actions">
              <button class="vx-btn vx-btn--red" type="button" :disabled="!val9" @click="zz1">
                <template v-if="refVal5">
                  <VxPen />
                   递交中…
                </template>
                <template v-else>
                  递 交 试 卷
                </template>
              </button>
            </div>
          </div>
        </template>
      </Transition>
      <VxFooter />
    </main>
    <Transition name="vx-modal" appear>
      <template v-slot:default>
        <IdentityBindModal v-if="refVal2" @bound="onBound" @close="onClose" />
      </template>
    </Transition>
    <VxNoticeHost />
  </div>
</template>

<style scoped>
/*!
 * Smart-restored (UTF-8 decoded) CSS — annotated
 * Source : assets/VoicesAskPage-CK2Ifr8n.css
 * Origin : https://xmyzstudent.com/
 * Date   : 2026-07-21
 * Note   : Beautified by esbuild; \uXXXX decoded to UTF-8; section comments added.
 */
.ask-container {
  max-width: 680px;
  perspective: 1100px;
  display: flex;
  flex-direction: column;
  min-height: 0;
  padding-top: 16px;
  padding-bottom: 16px;
}
.ask-paper {
  flex: 1;
  min-height: 0;
  display: flex;
  flex-direction: column;
  padding-top: 20px;
  padding-bottom: 18px;
}
.ask-textarea {
  flex: 1;
  min-height: 3em;
  resize: none;
  overflow-y: auto;
}
.ask-container .vx-footer {
  margin-top: 12px;
}
.ask-by {
  font-size: 13px;
  color: var(--vx-ink-faint);
  margin-bottom: 4px;
}
.ask-by b {
  font-size: 15px;
}
.ask-hint {
  font-size: 12px;
  color: var(--vx-ink-faint);
  margin: 10px 0 0;
}
.ask-actions {
  display: flex;
  justify-content: center;
  margin-top: 14px;
}
.ask-done {
  text-align: center;
  position: relative;
}
.done-stamp {
  position: absolute;
  right: 26px;
  top: 20px;
  font-size: 14px;
  color: var(--vx-red);
  border: 2px solid var(--vx-red);
  border-radius: 50%;
  width: 64px;
  height: 64px;
  display: flex;
  align-items: center;
  justify-content: center;
  transform: rotate(14deg);
  letter-spacing: 2px;
  opacity: .9;
}
.done-title {
  font-size: 30px;
  margin: 28px 0 10px;
}
.done-sub {
  font-size: 14px;
  line-height: 1.9;
  color: var(--vx-ink-faint);
  max-width: 400px;
  margin: 0 auto;
}
.done-actions {
  gap: 14px;
}
.paper-fold-leave-active {
  animation: paper-submit-bac938af .55s cubic-bezier(.5, 0, .85, .4) forwards;
}
.paper-pass-leave-active {
  transition: transform .4s ease-in, opacity .36s ease-in;
}
.paper-fold-enter-active,
.paper-pass-enter-active {
  transition: transform .48s cubic-bezier(.2, .85, .3, 1.08), opacity .36s ease-out;
}
.paper-fold-enter-from {
  transform: translateY(30px) rotate(1.2deg);
  opacity: 0;
}
.paper-pass-leave-to {
  transform: translateY(-115%) rotate(-5deg);
  opacity: 0;
}
.paper-pass-enter-active {
  transform-origin: 50% 0;
}
.paper-pass-enter-from {
  transform: rotateX(80deg);
  opacity: 0;
}
/* ── 动画关键帧 @keyframes ── */
@keyframes paper-submit-bac938af {
  0% {
    transform: none;
    opacity: 1;
  }
  32% {
    transform: translateY(-14px) rotate(-1.6deg) scale(1.01);
    box-shadow: 6px 14px 22px #786e5a59;
    opacity: 1;
  }
  to {
    transform: translateY(-130%) rotate(-8deg) scale(.92);
    box-shadow: 2px 3px #786e5a2e;
    opacity: 0;
  }
}
/* ── 媒体查询 @media ── */
@media (max-width: 560px) {
  .ask-container {
    padding-top: 8px;
    padding-bottom: 8px;
  }
  .ask-paper {
    padding-top: 14px;
    padding-bottom: 12px;
  }
}
</style>
