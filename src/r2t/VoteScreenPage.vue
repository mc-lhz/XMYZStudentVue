import { withDirectives, directiveBum, inject, onMounted, ref, watch } from "@/shared/runtime";
<script setup>

import { createDebateSocket } from "@/composables/useDebateSocket";

import { getDebateRound } from "@/api/debate";

import { mathHelper_zb5 } from "@/utils/browser";



const val2 = inject();
const val3 = applyDirectives(()=>Number(val2.query.round || 0));
const refVal = ref(null);
const refVal2 = ref(true);
const refVal3 = ref("");
const refVal4 = ref("");
const refVal5 = ref(null);
let val4 = null;
let val5 = null;
const val6 = applyDirectives(()=>{
    if (val3.value) {
        return `${window.location.origin}/vote?round=${val3.value}`;
    }
    return "";
});
const refVal6 = ref(null);
watch(val3, (val1)=>refVal6.value = val1 || null, {
    immediate: true
});
const { result } = createDebateSocket(refVal6);
const val8 = applyDirectives(()=>{
    if (!refVal.value || !refVal.value.isActive && !refVal.value.startedAt) {
        return "pending";
    }
    if (!refVal.value.isActive || refVal.value.locked) {
        return "ended";
    }
    return "live";
});
function zz1() {
    if (val5) {
        clearInterval(val5);
    }
    val5 = setInterval(()=>{
        if (refVal5.value !== null) {
            refVal5.value = Math.max(0, refVal5.value - 1);
            if (refVal5.value === 0 && refVal.value) {
                refVal.value.locked = true;
                if (val5) {
                    clearInterval(val5);
                }
            }
        }
    }, 1000);
}
async function zz2() {
    if (val6.value) {
        try {
            refVal4.value = await mathHelper_zb5.toDataURL(val6.value, {
                width: 900,
                margin: 1,
                errorCorrectionLevel: "M",
                color: {
                    dark: "#111827",
                    light: "#ffffff"
                }
            });
        } catch (error) {
            console.error("QR generation failed", error);
        }
    }
}
function zz3(val1) {
    if (val1 === null) {
        return "--:--";
    }
    const val9 = Math.floor(val1 / 60);
    const val10 = val1 % 60;
    return `${String(val9).padStart(2, "0")}:${String(val10).padStart(2, "0")}`;
}
function onClick() {
    if (document.fullscreenElement) {
        document.exitFullscreen?.();
    } else {
        document.documentElement.requestFullscreen?.();
    }
}
directiveBum(()=>{
    if (val4) {
        clearInterval(val4);
    }
    if (val5) {
        clearInterval(val5);
    }
});
async function zz0() {
    if (!val3.value) {
        refVal3.value = "URL 缺少 round 参数";
        refVal2.value = false;
        return;
    }
    try {
        const debateRound = await getDebateRound(val3.value);
        if (debateRound.data.code === 200 && debateRound.data.data) {
            refVal.value = debateRound.data.data;
            refVal5.value = refVal.value.secondsLeft;
            if (refVal.value.startedAt && refVal.value.isActive && !refVal.value.locked) {
                zz1();
            } else if (val5) {
                clearInterval(val5);
            }
        } else {
            refVal3.value = debateRound.data.message || "场次不存在";
        }
    } catch (error) {
        refVal3.value = error?.message || "加载失败";
    } finally{
        refVal2.value = false;
    }
}
onMounted(async ()=>{
    await zz0();
    await zz2();
    val4 = setInterval(zz0, 5000);
});
</script>

<template>
  <div class="screen-root">
    <div v-if="refVal2" class="placeholder">
      <div class="spinner" />
      <div>加载中…</div>
    </div>
    <div v-else-if="refVal3" class="placeholder error">{{ refVal3 }}</div>
    <template v-else-if="refVal">
      <header class="head">
        <div class="topic">{{ refVal.topic }}</div>
        <div class="sides">
          <span class="side">{{ refVal.sideAName }}</span>
          <span class="vs">VS</span>
          <span class="side">{{ refVal.sideBName }}</span>
        </div>
        <button class="fs-btn" @click="onClick" title="全屏">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3" />
          </svg>
        </button>
      </header>
      <main v-if='val8 !== "ended"' class="qr-stage">
        <div class="countdown-wrap">
          <div v-if="val8 === 'live'" class="countdown-label">距离投票结束还有</div>
          <div v-else class="countdown-label pending">等待主持人开启</div>
          <div v-if="val8 === 'live'" class="countdown-big" :class="{ urgent: (refVal5 ?? 0) &lt; 60 }">{{ zz3(refVal5) }}</div>
          <div v-else class="countdown-big pending">--:--</div>
          <div v-if="result &amp;&amp; result.totalVotes > 0" class="vote-tally">
             已投 
            <b>{{ result.totalVotes }}</b>
             票 
          </div>
        </div>
        <div class="qr-area">
          <img v-if="refVal4" :src="refVal4" alt="投票二维码" class="qr-img" />
          <div class="scan-title">微信扫一扫参与投票</div>
        </div>
      </main>
      <main v-else class="ended-stage">
        <div class="ended-title">本场投票已结束</div>
        <div class="ended-sub">感谢参与</div>
      </main>
    </template>
  </div>
</template>

<style scoped src="@/styles/pages/VoteScreenPage.css"></style>
