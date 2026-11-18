import { withDirectives, directiveUm, nextTick, ref, useToast, watch } from "@/shared/runtime";
<script setup>
import { ref } from "vue";


import { getMusicUrl } from "@/api/campaign";





const props = defineProps({
    music: {}
});
const { music } = props;

const val4 = defineEmits([
    "close"
]);

const audioRef = ref(null);

const useToast1 = useToast();
const refVal = ref(false);
const refVal2 = ref(false);
const refVal3 = ref(false);
const refVal4 = ref("");
const refVal5 = ref(0);
const refVal6 = ref(0);
const refVal7 = ref(null);
const val5 = applyDirectives(()=>{
    if (refVal6.value === 0) {
        return 0;
    }
    return refVal5.value / refVal6.value * 100;
});
function zz1(val1) {
    const val6 = Math.floor(val1 / 60);
    const val7 = Math.floor(val1 % 60);
    return `${val6}:${val7.toString().padStart(2, "0")}`;
}
async function zz2() {
    if (music) {
        refVal3.value = true;
        try {
            const val1 = await getMusicUrl(music.mid);
            if (val1.data.code === 200 && val1.data.data.url) {
                refVal4.value = val1.data.data.url.replace(/^http:\/\//, "https://");
                await nextTick();
                if (refVal7.value) {
                    refVal7.value.play().catch(()=>{});
                }
            } else {
                useToast1.error("获取播放链接失败");
            }
        } catch  {
            useToast1.error("获取播放链接失败");
        } finally{
            refVal3.value = false;
        }
    }
}
function zz3() {
    if (refVal7.value) {
        if (refVal2.value) {
            refVal7.value.pause();
        } else {
            refVal7.value.play();
        }
    }
}
function onPlay() {
    refVal2.value = true;
}
function onPause() {
    refVal2.value = false;
}
function onTimeupdate() {
    if (refVal7.value) {
        refVal5.value = refVal7.value.currentTime;
    }
}
function onLoadedmetadata() {
    if (refVal7.value) {
        refVal6.value = refVal7.value.duration;
    }
}
function onEnded() {
    refVal2.value = false;
    refVal5.value = 0;
}
function onCanplay() {
    if (refVal7.value && !refVal2.value) {
        refVal7.value.play().catch(()=>{});
    }
}
function zz10(val1) {
    if (!refVal7.value || refVal6.value === 0) {
        return;
    }
    const boundingClientRect = val1.currentTarget.getBoundingClientRect();
    const val7 = (val1.clientX - boundingClientRect.left) / boundingClientRect.width;
    refVal7.value.currentTime = val7 * refVal6.value;
}
function zz11() {
    if (refVal7.value) {
        refVal7.value.pause();
    }
    refVal.value = false;
    val4("close");
}
function zz12() {
    refVal.value = true;
}
function zz13() {
    refVal.value = false;
}
watch(()=>music, (val1)=>{
    if (val1) {
        refVal5.value = 0;
        refVal6.value = 0;
        refVal2.value = false;
        refVal4.value = "";
        zz2();
    }
}, {
    immediate: true
});
directiveUm(()=>{
    if (refVal7.value) {
        refVal7.value.pause();
    }
});
</script>

<template>
  <audio v-if="music" ref="audioRef" :src="refVal4" @play="onPlay" @pause="onPause" @timeupdate="onTimeupdate" @loadedmetadata="onLoadedmetadata" @ended="onEnded" @canplay="onCanplay" />
  <Transition name="disc-pop">
    <template v-slot:default>
      <div v-if="music" class="floating-disc" :class="{ playing: refVal2 }" @click="zz12">
        <div class="disc-wrapper">
          <img :src="music.cover" :alt="music.title" class="disc-cover" />
          <div class="disc-center" />
        </div>
        <button class="disc-control" @click.stop="zz3">
          <svg v-if="refVal3" class="loading-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <circle cx="12" cy="12" r="10" stroke-dasharray="60" stroke-linecap="round" />
          </svg>
          <svg v-else-if="refVal2" viewBox="0 0 24 24" fill="currentColor">
            <rect x="6" y="4" width="4" height="16" rx="1" />
            <rect x="14" y="4" width="4" height="16" rx="1" />
          </svg>
          <svg v-else viewBox="0 0 24 24" fill="currentColor">
            <polygon points="5 3 19 12 5 21 5 3" />
          </svg>
        </button>
      </div>
    </template>
  </Transition>
  <Transition name="modal-fade">
    <template v-slot:default>
      <div v-if="music &amp;&amp; refVal" class="player-modal-overlay" @click.self="zz13">
        <Transition name="modal-slide" appear>
          <template v-slot:default>
            <div v-if="refVal" class="player-modal">
              <div class="modal-handle" />
              <div class="modal-header">
                <span class="modal-title">正在播放</span>
                <button class="close-btn" @click="zz11">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <line x1="18" y1="6" x2="6" y2="18" />
                    <line x1="6" y1="6" x2="18" y2="18" />
                  </svg>
                </button>
              </div>
              <div class="album-disc-container">
                <div class="album-disc" :class="{ playing: refVal2 }">
                  <img :src="music.cover" :alt="music.title" class="album-cover" />
                  <div class="album-center" />
                </div>
              </div>
              <div class="song-info">
                <h2 class="song-title">{{ music.title }}</h2>
                <p class="song-artist">{{ music.singer }}</p>
                <p class="song-album">{{ music.album }}</p>
              </div>
              <div class="progress-section">
                <div class="progress-bar" @click="zz10">
                  <div class="progress-bg" />
                  <div class="progress-fill" :style="{ width: `${val5}%` }" />
                  <div class="progress-thumb" :style="{ left: `${val5}%` }" />
                </div>
                <div class="time-display">
                  <span>{{ zz1(refVal5) }}</span>
                  <span>{{ zz1(refVal6) }}</span>
                </div>
              </div>
              <div class="control-section">
                <button class="main-play-btn" :class="{ loading: refVal3 }" :disabled="refVal3 || !refVal4" @click="zz3">
                  <div v-if="refVal3" class="loading-spinner" />
                  <svg v-else-if="refVal2" viewBox="0 0 24 24" fill="currentColor">
                    <rect x="6" y="4" width="4" height="16" rx="1" />
                    <rect x="14" y="4" width="4" height="16" rx="1" />
                  </svg>
                  <svg v-else viewBox="0 0 24 24" fill="currentColor">
                    <polygon points="5 3 19 12 5 21 5 3" />
                  </svg>
                </button>
              </div>
            </div>
          </template>
        </Transition>
      </div>
    </template>
  </Transition>
</template>

<style scoped src="@/styles/pages/MusicPlayer.css"></style>
