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

<style scoped>
/*!
 * Smart-restored (UTF-8 decoded) CSS — annotated
 * Source : assets/MusicPlayer-C0wDtiTq.css
 * Origin : https://xmyzstudent.com/
 * Date   : 2026-07-21
 * Note   : Beautified by esbuild; \uXXXX decoded to UTF-8; section comments added.
 */
.floating-disc {
  position: fixed;
  right: var(--spacing-md);
  bottom: 80px;
  z-index: 200;
  cursor: pointer;
}
.disc-wrapper {
  width: 56px;
  height: 56px;
  border-radius: 50%;
  overflow: hidden;
  position: relative;
  box-shadow: 0 4px 20px #0003;
  animation: none;
}
.floating-disc.playing .disc-wrapper {
  animation: spin-7172e2b6 8s linear infinite;
}
.disc-cover {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.disc-center {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 16px;
  height: 16px;
  background: var(--color-card);
  border-radius: 50%;
  border: 2px solid var(--color-border);
}
.disc-control {
  position: absolute;
  bottom: -4px;
  right: -4px;
  width: 24px;
  height: 24px;
  background: var(--color-primary);
  color: #fff;
  border: 2px solid var(--color-card);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all var(--transition-fast);
}
.disc-control:hover {
  transform: scale(1.1);
}
.disc-control svg {
  width: 10px;
  height: 10px;
}
.disc-control .loading-icon {
  animation: spin-7172e2b6 1s linear infinite;
}
.player-modal-overlay {
  position: fixed;
  inset: 0;
  background: #0009;
  -webkit-backdrop-filter: blur(8px);
  backdrop-filter: blur(8px);
  display: flex;
  align-items: flex-end;
  justify-content: center;
  z-index: 1000;
}
.player-modal {
  background: var(--color-card);
  border-radius: var(--radius-xl) var(--radius-xl) 0 0;
  padding: var(--spacing-md);
  padding-bottom: calc(var(--spacing-xl) + env(safe-area-inset-bottom));
  width: 100%;
  max-height: 90vh;
  overflow-y: auto;
}
.modal-handle {
  width: 40px;
  height: 4px;
  background: var(--color-border);
  border-radius: 2px;
  margin: 0 auto var(--spacing-md);
}
.modal-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: var(--spacing-lg);
}
.modal-title {
  font-size: var(--text-sm);
  color: var(--color-text-secondary);
  font-weight: var(--font-medium);
}
.close-btn {
  width: 32px;
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--color-bg);
  border: none;
  border-radius: var(--radius-full);
  color: var(--color-text-secondary);
  cursor: pointer;
  transition: all var(--transition-fast);
}
.close-btn:hover {
  background: var(--color-border);
  color: var(--color-error);
}
.close-btn svg {
  width: 18px;
  height: 18px;
}
.album-disc-container {
  display: flex;
  justify-content: center;
  margin-bottom: var(--spacing-lg);
}
.album-disc {
  width: 200px;
  height: 200px;
  border-radius: 50%;
  overflow: hidden;
  position: relative;
  box-shadow:
    0 0 0 8px var(--color-bg),
    0 0 0 10px var(--color-border),
    0 10px 40px #0003;
  animation: none;
}
.album-disc.playing {
  animation: spin-7172e2b6 8s linear infinite;
}
.album-cover {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.album-center {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 40px;
  height: 40px;
  background: var(--color-card);
  border-radius: 50%;
  border: 4px solid var(--color-border);
  box-shadow: inset 0 2px 4px #0000001a;
}
.song-info {
  text-align: center;
  margin-bottom: var(--spacing-lg);
}
.song-title {
  font-size: var(--text-xl);
  font-weight: var(--font-bold);
  margin-bottom: var(--spacing-xs);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.song-artist {
  font-size: var(--text-base);
  color: var(--color-text-secondary);
  margin-bottom: 2px;
}
.song-album {
  font-size: var(--text-sm);
  color: var(--color-text-placeholder);
}
.progress-section {
  margin-bottom: var(--spacing-lg);
}
.progress-bar {
  height: 32px;
  display: flex;
  align-items: center;
  position: relative;
  cursor: pointer;
}
.progress-bg {
  position: absolute;
  left: 0;
  right: 0;
  height: 4px;
  background: var(--color-border);
  border-radius: var(--radius-full);
}
.progress-fill {
  position: absolute;
  left: 0;
  height: 4px;
  background: var(--color-primary);
  border-radius: var(--radius-full);
  transition: width .1s linear;
}
.progress-thumb {
  position: absolute;
  width: 14px;
  height: 14px;
  background: var(--color-primary);
  border-radius: 50%;
  transform: translate(-50%);
  box-shadow: 0 2px 6px #0003;
}
.time-display {
  display: flex;
  justify-content: space-between;
  font-size: var(--text-xs);
  color: var(--color-text-placeholder);
  margin-top: var(--spacing-xs);
}
.control-section {
  display: flex;
  justify-content: center;
  padding-bottom: var(--spacing-md);
}
.main-play-btn {
  width: 64px;
  height: 64px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--color-primary);
  color: #fff;
  border: none;
  border-radius: 50%;
  cursor: pointer;
  transition: all var(--transition-fast);
}
.main-play-btn:hover:not(:disabled) {
  transform: scale(1.05);
}
.main-play-btn:active:not(:disabled) {
  transform: scale(.95);
}
.main-play-btn:disabled {
  opacity: .6;
  cursor: not-allowed;
}
.main-play-btn svg {
  width: 28px;
  height: 28px;
}
.main-play-btn.loading .loading-spinner {
  width: 28px;
  height: 28px;
  border: 3px solid rgba(255, 255, 255, .3);
  border-top-color: #fff;
  border-radius: 50%;
  animation: spin-7172e2b6 .8s linear infinite;
}
/* ── 动画关键帧 @keyframes ── */
@keyframes spin-7172e2b6 {
  to {
    transform: rotate(360deg);
  }
}
.disc-pop-enter-active,
.disc-pop-leave-active {
  transition: all .3s ease;
}
.disc-pop-enter-from,
.disc-pop-leave-to {
  opacity: 0;
  transform: scale(.5);
}
.modal-fade-enter-active,
.modal-fade-leave-active {
  transition: opacity .2s ease;
}
.modal-fade-enter-from,
.modal-fade-leave-to {
  opacity: 0;
}
.modal-slide-enter-active,
.modal-slide-leave-active {
  transition: all .3s ease;
}
.modal-slide-enter-from,
.modal-slide-leave-to {
  opacity: 0;
  transform: translateY(100%);
}
/* ── 媒体查询 @media ── */
@media (min-width: 768px) {
  .floating-disc {
    bottom: 100px;
    right: var(--spacing-xl);
  }
  .disc-wrapper {
    width: 64px;
    height: 64px;
  }
  .disc-center {
    width: 18px;
    height: 18px;
  }
  .disc-control {
    width: 28px;
    height: 28px;
  }
  .disc-control svg {
    width: 12px;
    height: 12px;
  }
  .player-modal-overlay {
    align-items: center;
    padding: var(--spacing-xl);
  }
  .player-modal {
    border-radius: var(--radius-xl);
    max-width: 400px;
    padding-bottom: var(--spacing-xl);
  }
  .modal-handle {
    display: none;
  }
  .album-disc {
    width: 240px;
    height: 240px;
  }
  .album-center {
    width: 48px;
    height: 48px;
  }
  .modal-slide-enter-from,
  .modal-slide-leave-to {
    transform: scale(.95);
  }
}
</style>
