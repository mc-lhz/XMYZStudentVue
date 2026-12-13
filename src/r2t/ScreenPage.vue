import { withDirectives, directiveBum, inject, onMounted, ref, watch } from "@/shared/runtime";
<script setup>

import { createTallySocket } from "@/composables/useTallySocket";





const local_zba1 = "tally-screen-mode";
const val2 = inject();
const refVal = ref(Number(val2.params.id) || null);
const refVal2 = ref(false);
function zz0() {
    refVal2.value = !!document.fullscreenElement;
}
function onClick() {
    if (document.fullscreenElement) {
        document.exitFullscreen().catch(()=>{});
    } else {
        document.documentElement.requestFullscreen().catch(()=>{});
    }
}
onMounted(()=>{
    document.body.classList.add(local_zba1);
    document.addEventListener("fullscreenchange", zz0);
});
directiveBum(()=>{
    document.body.classList.remove(local_zba1);
    document.removeEventListener("fullscreenchange", zz0);
    if (document.fullscreenElement) {
        document.exitFullscreen().catch(()=>{});
    }
});
const { snapshot, connected } = createTallySocket(refVal);
const val5 = applyDirectives(()=>[
        ...snapshot.value?.candidates || []
    ].sort((val1, val8)=>val1.displayOrder - val8.displayOrder));
function zz2(val1) {
    if (val1 <= 0) {
        return 10;
    }
    let val8;
    if (val1 < 25) {
        val8 = 5;
    } else if (val1 < 60) {
        val8 = 10;
    } else if (val1 < 150) {
        val8 = 25;
    } else if (val1 < 300) {
        val8 = 50;
    } else if (val1 < 600) {
        val8 = 100;
    } else if (val1 < 1500) {
        val8 = 250;
    } else if (val1 < 3000) {
        val8 = 500;
    } else if (val1 < 8000) {
        val8 = 1000;
    } else {
        val8 = 2500;
    }
    return Math.max(val8, Math.ceil(val1 / val8) * val8);
}
const refVal3 = ref([]);
const refVal4 = ref({});
watch(()=>snapshot.value?.candidates, (val1)=>{
    if (val1) {
        for (const zz3 of val1){
            const val8 = refVal4.value[zz3.id];
            if (val8 !== undefined && val8 !== zz3.voteCount) {
                const delta = zz3.voteCount - val8;
                const text = `${zz3.id}-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
                refVal3.value.push({
                    id: text,
                    candidateId: zz3.id,
                    delta
                });
                window.setTimeout(()=>{
                    refVal3.value = refVal3.value.filter((val10)=>val10.id !== text);
                }, 1400);
            }
            refVal4.value[zz3.id] = zz3.voteCount;
        }
    }
}, {
    deep: true,
    immediate: true
});
function zz4(val1) {
    return refVal3.value.filter((val8)=>val8.candidateId === val1);
}
function zz5(delta) {
    if (delta > 0) {
        return `+${delta}`;
    }
    return `${delta}`;
}
const val6 = applyDirectives(()=>{
    const val1 = val5.value.reduce((acc, item)=>Math.max(acc, item.voteCount), 0);
    const val8 = Math.max(val1 * 1.2, 10);
    return zz2(val8);
});
const val7 = applyDirectives(()=>{
    const list = [];
    for(let num = 5; num >= 0; num--){
        list.push(val6.value * num / 5);
    }
    return list;
});
function zz6(val1) {
    if (val6.value <= 0) {
        return 0;
    }
    return Math.min(100, val1.voteCount / val6.value * 100);
}
</script>

<template>
  <div class="screen-root">
    <template v-if="snapshot">
      <header class="screen-header">
        <h1 class="title">{{ snapshot.title }}</h1>
      </header>
      <main class="chart-wrapper">
        <p v-if="val5.length === 0" class="empty">暂无候选人</p>
        <div v-else class="chart">
          <div class="y-ticks">
            <div v-for="(item, index) in val7" :key="index" class="y-tick" :style="{ top: `${index / (val7.length - 1) * 100}%` }">
              <span class="y-label">{{ Math.round(item) }}</span>
            </div>
          </div>
          <div class="bars-area">
            <div v-for="(item, index) in val7" :key="`g-${index}`" class="gridline" :style="{ top: `${index / (val7.length - 1) * 100}%` }" />
            <div v-for="item in val5" :key="item.id" class="bar-cell">
              <div class="vote-label" :style="{ bottom: `${zz6(item)}%` }">{{ item.voteCount }}</div>
              <div class="popups" :style="{ bottom: `${zz6(item)}%` }">
                <span v-for="item_1 in zz4(item.id)" :key="item_1.id" class="popup" :class='item_1.delta > 0 ? "positive" : "negative"'>{{ zz5(item_1.delta) }}</span>
              </div>
              <div class="bar" :style="{ height: `${zz6(item)}%` }" />
            </div>
          </div>
          <div class="axis-spacer" />
          <div class="x-labels">
            <div v-for="item in val5" :key="`xl-${item.id}`" class="x-label">
              <span class="cand-name">{{ item.name }}</span>
            </div>
          </div>
        </div>
      </main>
    </template>
    <div v-else class="loading">加载中...</div>
    <button class="fullscreen-btn" :title='refVal2 ? "退出全屏" : "进入全屏"' @click="onClick">
      <svg v-if="refVal2" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <path d="M8 3v5H3" />
        <path d="M16 3v5h5" />
        <path d="M8 21v-5H3" />
        <path d="M16 21v-5h5" />
      </svg>
      <svg v-else viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <path d="M3 8V3h5" />
        <path d="M21 8V3h-5" />
        <path d="M3 16v5h5" />
        <path d="M21 16v5h-5" />
      </svg>
    </button>
    <div class="conn-indicator" :class="{ ok: connected }">
      <span class="dot" />
      <span class="conn-text">{{ connected ? "已连接" : "重连中…" }}</span>
    </div>
    <div class="bg-aurora" aria-hidden="true"><div class="blob blob-1"></div><div class="blob blob-2"></div><div class="blob blob-3"></div><div class="blob blob-4"></div></div>
  </div>
</template>

<style scoped>
/*!
 * Smart-restored (UTF-8 decoded) CSS — annotated
 * Source : assets/ScreenPage-DXdZRHQT.css
 * Origin : https://xmyzstudent.com/
 * Date   : 2026-07-21
 * Note   : Beautified by esbuild; \uXXXX decoded to UTF-8; section comments added.
 */
html:has(body.tally-screen-mode),
body.tally-screen-mode {
  margin: 0;
  padding: 0;
  overflow: hidden;
  width: 100%;
  height: 100%;
}
.screen-root {
  position: fixed;
  inset: 0;
  background: #fafbfc;
  color: #1a1a1a;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  padding: 3vh 4vw 9vh 4vw;
  box-sizing: border-box;
  font-family:
    PingFang SC,
    Microsoft YaHei,
    system-ui,
    -apple-system,
    sans-serif;
}
.screen-header,
.chart-wrapper,
.loading {
  position: relative;
  z-index: 1;
}
.screen-header {
  display: flex;
  justify-content: center;
  margin-bottom: 2vh;
  flex-shrink: 0;
}
.title {
  font-size: clamp(1.4rem, 2.6vw, 2.8rem);
  font-weight: 700;
  margin: 0;
  letter-spacing: .02em;
  color: #0f172a;
  text-align: center;
}
.chart-wrapper {
  flex: 1;
  min-height: 0;
  position: relative;
}
.chart {
  width: 100%;
  height: 100%;
  display: grid;
  grid-template-columns: clamp(40px, 3.5vw, 70px) 1fr;
  grid-template-rows: 1fr auto;
}
.y-ticks {
  grid-row: 1;
  grid-column: 1;
  position: relative;
  border-right: 1px solid #cbd5e1;
}
.y-tick {
  position: absolute;
  right: .5rem;
  transform: translateY(-50%);
  white-space: nowrap;
}
.y-label {
  font-size: clamp(.7rem, .9vw, 1rem);
  font-weight: 600;
  color: #64748b;
  font-variant-numeric: tabular-nums;
}
.bars-area {
  grid-row: 1;
  grid-column: 2;
  position: relative;
  display: flex;
  align-items: stretch;
  gap: clamp(6px, 1vw, 18px);
  padding: 0 clamp(8px, 1.5vw, 24px);
  border-bottom: 1px solid #cbd5e1;
}
.gridline {
  position: absolute;
  left: 0;
  right: 0;
  height: 1px;
  background: #e2e8f0;
  transform: translateY(-50%);
  pointer-events: none;
}
.bar-cell {
  position: relative;
  flex: 1 1 0;
  min-width: 0;
  display: flex;
  align-items: flex-end;
  justify-content: center;
}
.bar {
  width: 60%;
  max-width: 120px;
  background:
    linear-gradient(
      180deg,
      #3b82f6,
      #2563eb);
  border-radius: .4rem .4rem 0 0;
  box-shadow: 0 -2px 6px #2563eb26;
  transition: height .6s cubic-bezier(.4, 0, .2, 1);
}
.vote-label {
  position: absolute;
  left: 0;
  right: 0;
  text-align: center;
  font-size: clamp(.95rem, 1.5vw, 1.7rem);
  font-weight: 800;
  color: #0f172a;
  font-variant-numeric: tabular-nums;
  line-height: 1;
  transform: translateY(calc(-100% + .6em));
  transition: bottom .6s cubic-bezier(.4, 0, .2, 1);
  pointer-events: none;
}
.popups {
  position: absolute;
  left: 0;
  right: 0;
  text-align: center;
  pointer-events: none;
  transition: bottom .6s cubic-bezier(.4, 0, .2, 1);
  transform: translateY(calc(-100% - 1.8rem));
}
.popup {
  display: inline-block;
  font-size: clamp(1rem, 1.7vw, 1.9rem);
  font-weight: 800;
  font-variant-numeric: tabular-nums;
  line-height: 1;
  text-shadow: 0 2px 6px rgba(0, 0, 0, .12);
  animation: popup-rise-8dd12e5f 1.4s cubic-bezier(.2, .7, .2, 1) forwards;
}
.popup.positive {
  color: #16a34a;
}
.popup.negative {
  color: #dc2626;
}
/* ── 动画关键帧 @keyframes ── */
@keyframes popup-rise-8dd12e5f {
  0% {
    transform: translateY(0) scale(.6);
    opacity: 0;
  }
  15% {
    transform: translateY(-20%) scale(1.15);
    opacity: 1;
  }
  30% {
    transform: translateY(-55%) scale(1);
    opacity: 1;
  }
  to {
    transform: translateY(-200%) scale(1);
    opacity: 0;
  }
}
.axis-spacer {
  grid-row: 2;
  grid-column: 1;
}
.x-labels {
  grid-row: 2;
  grid-column: 2;
  display: flex;
  align-items: flex-start;
  gap: clamp(6px, 1vw, 18px);
  padding: .5rem clamp(8px, 1.5vw, 24px) 0;
}
.x-label {
  flex: 1 1 0;
  min-width: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: .15rem;
}
.cand-name {
  font-size: clamp(.95rem, 1.4vw, 1.6rem);
  font-weight: 700;
  color: #1e293b;
  line-height: 1.1;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  max-width: 100%;
}
.empty {
  text-align: center;
  font-size: 1.5rem;
  color: #94a3b8;
  margin-top: 10vh;
}
.loading {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 2rem;
  color: #94a3b8;
}
.conn-indicator {
  position: absolute;
  bottom: 2vh;
  right: 1.5vw;
  display: flex;
  align-items: center;
  gap: .4rem;
  font-size: .8rem;
  color: #94a3b8;
  opacity: .7;
  z-index: 2;
}
.fullscreen-btn {
  position: absolute;
  top: 2vh;
  right: 1.5vw;
  width: 2.6rem;
  height: 2.6rem;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0;
  background: #ffffff8c;
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
  border: 1px solid rgba(15, 23, 42, .08);
  border-radius: .5rem;
  color: #475569;
  cursor: pointer;
  transition:
    background .2s ease,
    color .2s ease,
    transform .15s ease;
  z-index: 2;
}
.fullscreen-btn:hover {
  background: #ffffffd9;
  color: #0f172a;
}
.fullscreen-btn:active {
  transform: scale(.95);
}
.fullscreen-btn svg {
  width: 1.3rem;
  height: 1.3rem;
}
.bg-aurora {
  position: absolute;
  inset: 0;
  overflow: hidden;
  pointer-events: none;
  z-index: 0;
}
.blob {
  position: absolute;
  border-radius: 50%;
  filter: blur(90px);
  opacity: .55;
  will-change: transform;
}
.blob-1 {
  width: 55vw;
  height: 55vw;
  background:
    radial-gradient(
      circle at center,
      #93c5fd,
      #93c5fd00 70%);
  top: -15vh;
  left: -15vw;
  animation: drift-1-8dd12e5f 28s ease-in-out infinite alternate;
}
.blob-2 {
  width: 45vw;
  height: 45vw;
  background:
    radial-gradient(
      circle at center,
      #c4b5fd,
      #c4b5fd00 70%);
  bottom: -15vh;
  right: -10vw;
  animation: drift-2-8dd12e5f 34s ease-in-out infinite alternate;
}
.blob-3 {
  width: 40vw;
  height: 40vw;
  background:
    radial-gradient(
      circle at center,
      #a5f3fc,
      #a5f3fc00 70%);
  top: 30vh;
  left: 45vw;
  animation: drift-3-8dd12e5f 42s ease-in-out infinite alternate;
  opacity: .5;
}
.blob-4 {
  width: 38vw;
  height: 38vw;
  background:
    radial-gradient(
      circle at center,
      #a7f3d0,
      #a7f3d000 70%);
  top: 55vh;
  left: -10vw;
  animation: drift-4-8dd12e5f 38s ease-in-out infinite alternate;
  opacity: .4;
}
/* ── 动画关键帧 @keyframes ── */
@keyframes drift-1-8dd12e5f {
  0% {
    transform: translate(0) scale(1);
  }
  to {
    transform: translate(18vw, 22vh) scale(1.2);
  }
}
/* ── 动画关键帧 @keyframes ── */
@keyframes drift-2-8dd12e5f {
  0% {
    transform: translate(0) scale(1);
  }
  to {
    transform: translate(-22vw, -25vh) scale(1.15);
  }
}
/* ── 动画关键帧 @keyframes ── */
@keyframes drift-3-8dd12e5f {
  0% {
    transform: translate(0) scale(.9);
  }
  to {
    transform: translate(-28vw, 15vh) scale(1.25);
  }
}
/* ── 动画关键帧 @keyframes ── */
@keyframes drift-4-8dd12e5f {
  0% {
    transform: translate(0) scale(1);
  }
  to {
    transform: translate(25vw, -18vh) scale(1.1);
  }
}
.conn-indicator .dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #ef4444;
}
.conn-indicator.ok .dot {
  background: #22c55e;
}
</style>
