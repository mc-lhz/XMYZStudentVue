import { withDirectives, directiveBum, onMounted, ref, useRouter, useUserStore, watch } from "@/shared/runtime";
<script setup>
import { ref } from "vue";
import { IdentityBindModalScoped as IdentityBindModal } from "@/composables/useVoiceIdentity";
import { IdentityIcon } from "@/composables/useVoiceIdentity";
import { VxBackButton } from "@/composables/voicesTheme";
import { VxNoticeHostScoped as VxNoticeHost } from "@/composables/voicesTheme";
import { VxSealLine } from "@/composables/useVoiceIdentity";


import { getVoicesQuestions } from "@/api/voices";
import { getVoicesStatus } from "@/api/voices";
import { helper_zb4 as VxTabs } from "./VxTabs.vue_vue_type_script_setup_true_lang-fKsEzOL3.js";
import { helper_zb50 } from "@/api/voices";
import { helper_zb55 } from "@/api/voices";
import { helper_zb59 } from "@/api/voices";


import { scopedStyle_zb3 as VxLoading } from "@/components/VxLoading.vue";
import { showToast } from "@/composables/voicesTheme";
import { syncVoiceUserId } from "@/composables/useVoiceIdentity";


import { useVxToast } from "@/composables/voicesTheme";


const sentinel = ref(null);

const VoicesAnswerPageConst0 = 10;
const VoicesAnswerPageConst1 = "vx-wall-guide-shown";
const useRouter1 = useRouter();
const useUserStore1 = useUserStore();
const val2 = useVxToast();
const { identity, setIdentity, syncFromServer } = syncVoiceUserId();
const val6 = showToast();
const refVal = ref(null);
const refVal2 = ref(useUserStore1.isLoggedIn && identity.value ? "mine" : "all");
const refVal3 = ref("random");
const list = [
    {
        value: "mine",
        label: "可能问我"
    },
    {
        value: "all",
        label: "全部试卷"
    }
];
const list2 = [
    {
        value: "random",
        label: "默认"
    },
    {
        value: "latest",
        label: "最新"
    },
    {
        value: "hot",
        label: "最热"
    }
];
const refVal4 = ref([]);
const refVal5 = ref(1);
const refVal6 = ref(0);
const refVal7 = ref(false);
let num = 0;
const refVal8 = ref(0);
const val7 = applyDirectives(()=>refVal3.value !== "random" && refVal4.value.length < refVal6.value);
const val8 = applyDirectives(()=>!!(useUserStore1.isLoggedIn && identity.value));
const val9 = applyDirectives(()=>refVal3.value !== "random" && !val7.value && !refVal7.value && refVal4.value.length > 0);
const refVal9 = ref([]);
async function zz1(zz2 = false) {
    const val12 = ++num;
    if (zz2) {
        refVal5.value = 1;
    }
    refVal7.value = true;
    try {
        const val13 = await getVoicesQuestions({
            scope: refVal2.value,
            sort: refVal3.value,
            targets: refVal2.value === "all" ? refVal9.value : undefined,
            page: refVal5.value,
            size: VoicesAnswerPageConst0
        });
        if (val12 !== num) {
            return;
        }
        if (val13.data.code === 200) {
            refVal4.value = zz2 ? val13.data.data.records : [
                ...refVal4.value,
                ...val13.data.data.records
            ];
            refVal6.value = val13.data.data.total;
            if (zz2) {
                refVal8.value += 1;
            }
        } else {
            val2.error(val13.data.message || "加载失败");
        }
    } catch  {
        if (val12 === num) {
            val2.error("网络错误，请稍后再试");
        }
    } finally{
        if (val12 === num) {
            refVal7.value = false;
        }
    }
}
function zz3(val1) {
    if (refVal2.value !== val1) {
        refVal2.value = val1;
        refVal4.value = [];
        refVal6.value = 0;
        zz1(true);
    }
}
function zz4(val1) {
    if (refVal3.value !== val1) {
        refVal3.value = val1;
        refVal4.value = [];
        refVal6.value = 0;
        zz1(true);
    }
}
const refVal10 = ref(null);
let val10 = false;
let val11 = null;
function zz5() {
    if (val10 && val7.value && !refVal7.value) {
        refVal5.value += 1;
        zz1();
    }
}
watch(refVal7, (val1)=>{
    if (!val1) {
        zz5();
    }
});
const refVal11 = ref(false);
function zz7() {
    if (refVal11.value) {
        refVal11.value = false;
        localStorage.setItem(VoicesAnswerPageConst1, "1");
    }
}
const refVal12 = ref(false);
function zz8() {
    if (!useUserStore1.isLoggedIn) {
        useUserStore1.openLoginModal();
        return;
    }
    refVal12.value = true;
}
function onBound(val1) {
    setIdentity(val1);
    refVal12.value = false;
    refVal2.value = "mine";
    refVal4.value = [];
    refVal6.value = 0;
    zz1(true);
}
onMounted(()=>{
    zz1(true);
    getVoicesStatus().then((val1)=>{
        if (val1.data.code === 200) {
            refVal.value = val1.data.data;
            if (useUserStore1.isLoggedIn) {
                syncFromServer(val1.data.data.myIdentity);
                if (!val1.data.data.myIdentity && refVal2.value === "mine") {
                    refVal2.value = "all";
                    zz1(true);
                }
            }
        }
    }).catch(()=>{});
    if (!localStorage.getItem(VoicesAnswerPageConst1)) {
        refVal11.value = true;
    }
    val11 = new IntersectionObserver((val1)=>{
        val10 = val1[0]?.isIntersecting ?? false;
        zz5();
    }, {
        rootMargin: "240px"
    });
    if (refVal10.value) {
        val11.observe(refVal10.value);
    }
});
directiveBum(()=>val11?.disconnect());
function zz0(val1) {
    const val12 = refVal9.value.indexOf(val1);
    if (val12 >= 0) {
        refVal9.value.splice(val12, 1);
    } else {
        refVal9.value.push(val1);
    }
    refVal4.value = [];
    refVal6.value = 0;
    zz1(true);
}
function zz6() {
    zz7();
    if (refVal3.value !== "random") {
        refVal3.value = "random";
    }
    zz1(true);
}
</script>

<template>
  <div class="vx-page">
    <VxBackButton v-if="val6" to="/voices" class="vx-desk-back" />
    <header v-else class="vx-topbar vx-topbar--center">
      <VxBackButton to="/voices" />
      <span class="vx-topbar-title">答题大厅</span>
    </header>
    <main class="vx-container wall-container">
      <div class="wall-toolbar" :class='{ "vx-desk-head": val6 }'>
        <h2 v-if="val6">答题大厅</h2>
        <VxTabs v-if="val8" :options="list" :model-value="refVal2" @update:modelValue="zz3" />
        <button v-else class="wall-tip vx-kaiti" type="button" @click="zz8">{{ useUserStore1.isLoggedIn ? "登记身份后可筛选可能问你的试卷 →" : "登录并登记身份后即可作答 →" }}</button>
        <VxTabs class="wall-sort" :options="list2" :model-value="refVal3" @update:modelValue="zz4" />
      </div>
      <Transition name="target-row">
        <template v-slot:default>
          <div v-if="refVal2 === 'all'" class="target-filter-row">
            <span class="target-filter-label">只看投给：</span>
            <button v-for="item in helper_zb50" :key="item" type="button" class="vx-target-option target-filter-option" :class='{ "vx-target-option--active": refVal9.includes(item) }' @click="zz0(item)">{{ helper_zb59(item) }}</button>
          </div>
        </template>
      </Transition>
      <div v-if="!refVal7 &amp;&amp; refVal4.length === 0" class="vx-empty">{{ refVal2 === "mine" ? "还没有投放给你的试卷，去看看全部试卷吧" : "还没有人出题，去出第一道吧" }}</div>
      <div :key="refVal8" class="vx-grid">
        <div v-for="(item, index) in refVal4" :key="item.id" class="vx-paper-card vx-paper-card--clickable wall-card-in" :style="{ animationDelay: `${index % VoicesAnswerPageConst0 * 45}ms` }" @click="useRouter1.push(`/voices/question/${item.id}`)">
          <VxSealLine />
          <span v-if="item.answeredByMe" class="vx-corner-stamp">已答</span>
          <span v-else-if="item.mine" class="vx-corner-stamp">我出的</span>
          <div class="vx-exam-head">
            <h3>
              <IdentityIcon :identity="item.askerIdentity" :size="16" />
              {{ helper_zb55(item.askerIdentity) }}
            </h3>
          </div>
          <div class="vx-question-text wall-q">{{ item.content }}</div>
          <div class="vx-card-meta">
            <span class="wall-targets">
              <span v-for="item_1 in item.targetIdentities" :key="item_1" class="vx-target-chip">{{ helper_zb59(item_1) }}卷</span>
            </span>
            <span class="wall-count">
              已有 
              <b>{{ item.answerCount }}</b>
               人回答
            </span>
          </div>
        </div>
      </div>
      <div ref="sentinel" class="wall-sentinel" />
      <VxLoading v-if="refVal7 &amp;&amp; refVal4.length === 0" text="翻卷中…" />
      <VxLoading v-else-if="refVal7 &amp;&amp; val7" text="翻卷中…" />
      <div v-else-if="val9" class="wall-bottom vx-kaiti">—— 你已经到达底部啦！——</div>
    </main>
    <button class="wall-refresh" :class='{ "wall-refresh--spinning": refVal7 &amp;&amp; refVal3 === "random", "wall-refresh--guiding": refVal11 }' type="button" title="换一批" aria-label="换一批" @click="zz6">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M21 12 a9 9 0 1 1 -2.64 -6.36" />
        <path d="M21 3 v5 h-5" />
      </svg>
    </button>
    <Transition name="guide-fade">
      <template v-slot:default>
        <div v-if="refVal11" class="guide-mask" @click="zz7">
          <div class="guide-bubble vx-kaiti">
             当筛选器处于【默认】时，
            <br />
            可以点我刷新一组问题！ 
            <span class="guide-arrow" />
          </div>
        </div>
      </template>
    </Transition>
    <Transition name="vx-modal">
      <template v-slot:default>
        <IdentityBindModal v-if="refVal12" @bound="onBound" @close="refVal12 = false" />
      </template>
    </Transition>
    <VxNoticeHost />
  </div>
</template>

<style scoped>
/*!
 * Smart-restored (UTF-8 decoded) CSS — annotated
 * Source : assets/VoicesAnswerPage-DK28CLSn.css
 * Origin : https://xmyzstudent.com/
 * Date   : 2026-07-21
 * Note   : Beautified by esbuild; \uXXXX decoded to UTF-8; section comments added.
 */
.wall-toolbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  flex-wrap: nowrap;
  margin-bottom: 20px;
}
.wall-toolbar .vx-tab {
  padding: 5px 10px;
  font-size: 12px;
  letter-spacing: .5px;
}
.wall-tip {
  font-size: 13px;
  color: var(--vx-ink-faint);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  background: none;
  border: none;
  cursor: pointer;
  padding: 0;
  font-family: var(--vx-kaiti);
  transition: color .15s ease;
}
.wall-tip:hover {
  color: var(--vx-red);
}
.target-filter-row {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
  margin: -8px 0 18px;
}
.target-filter-label {
  font-size: 12px;
  color: var(--vx-ink-faint);
  letter-spacing: 1px;
}
.target-filter-option {
  font-size: 12px;
  padding: 4px 12px;
}
.target-row-enter-active,
.target-row-leave-active {
  transition: opacity .2s ease, transform .2s ease;
}
.target-row-enter-from,
.target-row-leave-to {
  opacity: 0;
  transform: translateY(-6px);
}
.wall-card-in {
  animation: wall-card-in-692b188f .24s ease-out both;
}
/* ── 动画关键帧 @keyframes ── */
@keyframes wall-card-in-692b188f {
  0% {
    opacity: 0;
    transform: translate(-28px);
  }
  to {
    opacity: 1;
    transform: none;
  }
}
.wall-q {
  min-height: 66px;
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
.wall-targets {
  display: flex;
  gap: 5px;
  flex-wrap: wrap;
}
.vx-grid {
  gap: 12px;
}
.wall-count {
  font-size: 11px;
  white-space: nowrap;
}
.wall-count b {
  font-size: 13px;
}
.wall-sentinel {
  height: 1px;
}
.wall-bottom {
  text-align: center;
  font-size: 14px;
  color: var(--vx-ink-faint);
  letter-spacing: 2px;
  padding: 28px 0 8px;
}
.wall-refresh {
  position: fixed;
  right: 22px;
  bottom: 26px;
  z-index: 60;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 48px;
  height: 48px;
  border-radius: 50%;
  border: 1.5px solid var(--vx-ink);
  background: var(--vx-paper);
  color: var(--vx-ink-soft);
  cursor: pointer;
  box-shadow: 2px 3px #786e5a59;
  transition:
    color .15s ease,
    border-color .15s ease,
    transform .15s ease;
}
.wall-refresh:hover {
  color: var(--vx-red);
  border-color: var(--vx-red);
  transform: translateY(-2px);
}
.wall-refresh--spinning svg {
  animation: wall-refresh-spin-692b188f .6s linear infinite;
}
.wall-refresh--guiding {
  z-index: 72;
  color: var(--vx-red);
  border-color: var(--vx-red);
  box-shadow: 0 0 0 6px #fdfbf42e, 2px 3px #0006;
}
/* ── 动画关键帧 @keyframes ── */
@keyframes wall-refresh-spin-692b188f {
  0% {
    transform: rotate(0);
  }
  to {
    transform: rotate(360deg);
  }
}
.guide-mask {
  position: fixed;
  inset: 0;
  background: #0a0806c7;
  z-index: 70;
}
.guide-bubble {
  position: fixed;
  right: 22px;
  bottom: 92px;
  z-index: 72;
  max-width: 240px;
  background: var(--vx-paper);
  border: 1px solid var(--vx-line);
  box-shadow: 3px 4px #00000059;
  padding: 12px 16px;
  font-size: 15px;
  line-height: 1.7;
  color: var(--vx-ink);
  text-align: center;
}
.guide-arrow {
  position: absolute;
  right: 16px;
  bottom: -8px;
  width: 14px;
  height: 14px;
  background: var(--vx-paper);
  border-right: 1px solid var(--vx-line);
  border-bottom: 1px solid var(--vx-line);
  transform: rotate(45deg);
}
.guide-fade-enter-active,
.guide-fade-leave-active {
  transition: opacity .25s ease;
}
.guide-fade-enter-from,
.guide-fade-leave-to {
  opacity: 0;
}
/* ── 媒体查询 @media ── */
@media (min-width: 920px) {
  .wall-container {
    max-width: 1200px;
  }
  .wall-toolbar {
    justify-content: flex-start;
    gap: 16px;
  }
  .wall-sort {
    margin-left: auto;
  }
  .wall-toolbar .vx-tab {
    font-size: 13px;
    padding: 6px 14px;
    letter-spacing: 1px;
  }
}
</style>
