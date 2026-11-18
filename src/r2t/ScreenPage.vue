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
    <div class="bg-aurora" aria-hidden="true" data-v-8dd12e5f><div class="blob blob-1" data-v-8dd12e5f></div><div class="blob blob-2" data-v-8dd12e5f></div><div class="blob blob-3" data-v-8dd12e5f></div><div class="blob blob-4" data-v-8dd12e5f></div></div>
  </div>
</template>
