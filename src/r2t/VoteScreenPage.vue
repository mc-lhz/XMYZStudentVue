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

<style scoped>
/*!
 * Smart-restored (UTF-8 decoded) CSS — annotated
 * Source : assets/VoteScreenPage-GhnHXzFR.css
 * Origin : https://xmyzstudent.com/
 * Date   : 2026-07-21
 * Note   : Beautified by esbuild; \uXXXX decoded to UTF-8; section comments added.
 */
.screen-root {
  min-height: 100vh;
  min-height: 100dvh;
  background: #f9fafb;
  color: #1f2937;
  font-family:
    -apple-system,
    PingFang SC,
    Microsoft YaHei,
    sans-serif;
  padding: 32px 48px;
  display: flex;
  flex-direction: column;
  gap: 32px;
}
.placeholder {
  margin: auto;
  text-align: center;
  font-size: 24px;
  color: #6b7280;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 20px;
}
.placeholder.error {
  color: #dc2626;
}
.spinner {
  width: 48px;
  height: 48px;
  border: 4px solid #e5e7eb;
  border-top-color: #2563eb;
  border-radius: 50%;
  animation: spin-27dced3a .8s linear infinite;
}
/* ── 动画关键帧 @keyframes ── */
@keyframes spin-27dced3a {
  to {
    transform: rotate(360deg);
  }
}
.head {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 18px;
  text-align: center;
  position: relative;
  margin-top: 64px;
}
.topic {
  font-size: 64px;
  font-weight: 800;
  line-height: 1.2;
  color: #111827;
  letter-spacing: -.02em;
  max-width: 1200px;
}
.sides {
  display: flex;
  align-items: center;
  gap: 40px;
  font-size: 36px;
}
.sides .side {
  font-weight: 700;
  color: #111827;
}
.sides .vs {
  color: #111827;
  font-size: 24px;
  font-weight: 700;
  opacity: .4;
}
.fs-btn {
  position: absolute;
  top: 0;
  right: 0;
  width: 44px;
  height: 44px;
  background: transparent;
  border: 1px solid #e5e7eb;
  color: #6b7280;
  border-radius: 10px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all .15s;
}
.fs-btn:hover {
  color: #2563eb;
  border-color: #2563eb;
}
.fs-btn svg {
  width: 20px;
  height: 20px;
}
.qr-stage {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 64px;
  flex-wrap: wrap;
}
.countdown-wrap {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 20px;
  min-width: 360px;
}
.countdown-label {
  font-size: 26px;
  color: #6b7280;
  font-weight: 500;
}
.countdown-label.pending {
  color: #f59e0b;
}
.countdown-big {
  font-size: 220px;
  font-weight: 800;
  line-height: 1;
  color: #111827;
  font-variant-numeric: tabular-nums;
  letter-spacing: -.04em;
  padding: 20px 40px;
  transition: color .3s;
}
.countdown-big.urgent {
  color: #dc2626;
  animation: pulse-red-27dced3a 1s ease-in-out infinite;
}
.countdown-big.pending {
  color: #d1d5db;
}
/* ── 动画关键帧 @keyframes ── */
@keyframes pulse-red-27dced3a {
  50% {
    opacity: .75;
  }
}
.vote-tally {
  font-size: 26px;
  color: #6b7280;
}
.vote-tally b {
  color: #f59e0b;
  font-size: 40px;
  margin: 0 8px;
  font-variant-numeric: tabular-nums;
}
.qr-area {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 20px;
}
.qr-img {
  width: min(60vh, 640px);
  height: min(60vh, 640px);
  display: block;
}
.scan-title {
  font-size: 32px;
  font-weight: 700;
  color: #111827;
}
.ended-stage {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 16px;
  color: #6b7280;
}
.ended-title {
  font-size: 72px;
  font-weight: 800;
  color: #111827;
  letter-spacing: -.02em;
}
.ended-sub {
  font-size: 28px;
  color: #6b7280;
}
/* ── 媒体查询 @media ── */
@media (max-width: 768px) {
  .screen-root {
    padding: 20px 16px;
    gap: 20px;
  }
  .head {
    margin-top: 24px;
  }
  .topic {
    font-size: 28px;
  }
  .sides {
    font-size: 18px;
    gap: 16px;
  }
  .sides .vs {
    font-size: 14px;
  }
  .fs-btn {
    width: 36px;
    height: 36px;
  }
  .qr-stage {
    flex-direction: column;
    gap: 24px;
  }
  .countdown-big {
    font-size: 120px;
    padding: 12px;
  }
  .countdown-label,
  .vote-tally {
    font-size: 18px;
  }
  .vote-tally b {
    font-size: 26px;
  }
  .qr-area {
    gap: 14px;
  }
  .qr-img {
    width: 360px;
    height: 360px;
  }
  .scan-title {
    font-size: 22px;
  }
  .ended-title {
    font-size: 44px;
  }
  .ended-sub {
    font-size: 20px;
  }
}
</style>
