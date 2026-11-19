import { http, onMounted, ref, useRouter, useToast, useUserStore, withSlots } from "@/shared/runtime";
<script setup>
import { PageBreadcrumb } from "@/components/PageBreadcrumb.vue";
import { PageFooter } from "@/components/PageFooter.vue";
import { PageHeader } from "@/components/PageHeader.vue";
import { getMusicDetail } from "@/api/campaign";
import { getMusicUrl } from "@/api/campaign";

import { mathHelper_zb1 } from "@/components/MusicPlayer.vue";


import { searchMusic } from "@/api/campaign";




const useRouter1 = useRouter();
const useUserStore1 = useUserStore();
const useToast1 = useToast();
const refVal = ref("");
const refVal2 = ref(false);
const refVal3 = ref(false);
const refVal4 = ref([]);
const refVal5 = ref(null);
const refVal6 = ref(null);
const refVal7 = ref(null);
const refVal8 = ref(false);
const refVal9 = ref(null);
const refVal10 = ref([]);
const refVal11 = ref(8);
const refVal12 = ref(false);
const refVal13 = ref("");
async function zz1() {
    if (refVal.value.trim()) {
        refVal2.value = true;
        try {
            const val1 = await searchMusic(refVal.value.trim(), 1, 50);
            if (val1.data.code === 200) {
                const { data } = val1.data.data;
                refVal4.value = data;
            } else {
                useToast1.error(val1.data.message || "搜索失败");
            }
        } catch  {
            useToast1.error("搜索失败");
        } finally{
            refVal2.value = false;
        }
    }
}
async function zz2(val1) {
    refVal6.value = val1;
    refVal8.value = true;
    try {
        const val2 = await getMusicDetail(val1.mid || val1.id);
        if (val2.data.code === 200) {
            refVal7.value = val2.data.data;
        } else {
            useToast1.error("获取歌曲详情失败");
            refVal6.value = null;
        }
    } catch  {
        useToast1.error("获取歌曲详情失败");
        refVal6.value = null;
    } finally{
        refVal8.value = false;
    }
}
function zz3() {
    refVal6.value = null;
    refVal7.value = null;
}
function zz4() {
    if (refVal7.value) {
        refVal9.value = refVal7.value;
    }
}
function onClose() {
    refVal9.value = null;
}
function zz7(val1) {
    const val2 = val1.match(/\.(\w+)(?:\?|$)/);
    if (val2 && val2[1]) {
        const val3 = val2[1].toLowerCase();
        if ([
            "mp3",
            "flac",
            "m4a",
            "ogg",
            "ape",
            "mp4",
            "wav"
        ].includes(val3)) {
            return val3;
        }
    }
    return null;
}
function zz8(type) {
    return ({
        "audio/mpeg": "mp3",
        "audio/mp3": "mp3",
        "audio/flac": "flac",
        "audio/ogg": "ogg",
        "audio/mp4": "m4a",
        "audio/x-m4a": "m4a",
        "audio/ape": "ape"
    })[type] || null;
}
async function zz9() {
    try {
        const val1 = await http.get("/qqmusic/qualities");
        if (val1.data.code === 200) {
            refVal10.value = val1.data.data;
        }
    } catch  {
        refVal10.value = [
            {
                id: 0,
                name: "试听",
                description: "音乐试听"
            },
            {
                id: 7,
                name: "128mp3",
                description: "标准音质"
            },
            {
                id: 8,
                name: "320mp3",
                description: "HQ高音质"
            },
            {
                id: 10,
                name: "无损",
                description: "SQ无损音质"
            }
        ];
    }
}
onMounted(async ()=>{
    if (!useUserStore1.isLoggedIn || !useUserStore1.canManageCampaigns) {
        useToast1.error("无权访问此页面");
        useRouter1.push("/");
        return;
    }
    await zz9();
});
function onInput() {
    if (refVal5.value) {
        clearTimeout(refVal5.value);
    }
    if (!refVal.value.trim()) {
        refVal4.value = [];
        refVal3.value = false;
        return;
    }
    refVal2.value = true;
    refVal3.value = true;
    refVal5.value = setTimeout(()=>{
        zz1();
    }, 500);
}
async function zz6() {
    if (refVal7.value) {
        refVal12.value = true;
        refVal13.value = "正在获取下载链接...";
        try {
            const val1 = await getMusicUrl(refVal7.value.mid, refVal11.value);
            if (val1.data.code === 200 && val1.data.data.url) {
                const val2 = val1.data.data.url.replace(/^http:\/\//, "https://");
                const val3 = refVal10.value.find((val9)=>val9.id === refVal11.value)?.name || "";
                const text = `${refVal7.value.singer} - ${refVal7.value.title} (${val3})`;
                refVal13.value = "正在下载文件...";
                const val4 = await fetch(val2);
                if (!val4.ok) {
                    throw new Error("下载失败");
                }
                const val5 = await val4.blob();
                refVal13.value = "正在保存...";
                const val6 = zz7(val2) || zz8(val5.type) || "mp3";
                const objectURL = URL.createObjectURL(val5);
                const element = document.createElement("a");
                element.href = objectURL;
                element.download = `${text}.${val6}`;
                document.body.appendChild(element);
                element.click();
                document.body.removeChild(element);
                URL.revokeObjectURL(objectURL);
                useToast1.success("下载成功");
            } else {
                useToast1.error(val1.data.message || "获取下载链接失败");
            }
        } catch  {
            useToast1.error("下载失败，请稍后重试");
        } finally{
            refVal12.value = false;
            refVal13.value = "";
        }
    }
}
</script>

<template>
  <div class="page">
    {{ PageHeader }}{{ PageBreadcrumb }}
    <main class="page-content">
      <div class="container">
        <h1 class="page-title">歌曲下载</h1>
        <p class="page-desc">搜索并下载歌曲，支持多种音质选择</p>
        <div class="search-section">
          <div class="search-box">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
            <input type="text" placeholder="搜索歌曲名或歌手" @input="onInput" v-model="refVal" />
            <button v-if="refVal" class="clear-btn" @click='refVal = ""; refVal4 = []; refVal3 = false'>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
          </div>
        </div>
        {{ withSlots }}
      </div>
    </main>
    {{ PageFooter }}{{ mathHelper_zb1 }}
  </div>
</template>

<style scoped>
/*!
 * Smart-restored (UTF-8 decoded) CSS — annotated
 * Source : assets/MusicDownloadPage-C9XzvoQo.css
 * Origin : https://xmyzstudent.com/
 * Date   : 2026-07-21
 * Note   : Beautified by esbuild; \uXXXX decoded to UTF-8; section comments added.
 */
.page {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}
.page-content {
  flex: 1;
  padding: var(--spacing-lg) var(--spacing-md);
}
.container {
  max-width: 640px;
  margin: 0 auto;
}
.page-title {
  font-size: var(--text-2xl);
  font-weight: var(--font-bold);
  margin-bottom: var(--spacing-xs);
}
.page-desc {
  font-size: var(--text-sm);
  color: var(--color-text-secondary);
  margin-bottom: var(--spacing-lg);
}
.search-section {
  margin-bottom: var(--spacing-lg);
}
.search-box {
  display: flex;
  align-items: center;
  gap: var(--spacing-sm);
  padding: var(--spacing-sm) var(--spacing-md);
  background: var(--color-card);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  transition: all var(--transition-fast);
}
.search-box:focus-within {
  border-color: var(--color-primary);
  box-shadow: 0 0 0 3px var(--color-primary-bg);
}
.search-box svg {
  width: 20px;
  height: 20px;
  color: var(--color-text-placeholder);
  flex-shrink: 0;
}
.search-box input {
  flex: 1;
  border: none;
  background: none;
  font-size: var(--text-sm);
  color: var(--color-text);
  outline: none;
}
.search-box input::placeholder {
  color: var(--color-text-placeholder);
}
.clear-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 24px;
  height: 24px;
  background: none;
  border: none;
  color: var(--color-text-placeholder);
  cursor: pointer;
  border-radius: var(--radius-full);
  transition: all var(--transition-fast);
}
.clear-btn:hover {
  background: var(--color-bg);
  color: var(--color-text-secondary);
}
.clear-btn svg {
  width: 16px;
  height: 16px;
}
.search-results {
  min-height: 200px;
}
.search-loading,
.search-empty,
.search-hint {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: var(--spacing-xl);
  color: var(--color-text-secondary);
  text-align: center;
}
.search-hint svg {
  width: 48px;
  height: 48px;
  color: var(--color-border);
  margin-bottom: var(--spacing-sm);
}
.search-hint p,
.search-empty p {
  font-size: var(--text-sm);
  margin-bottom: var(--spacing-xs);
}
.search-empty span {
  font-size: var(--text-xs);
  color: var(--color-text-placeholder);
}
.loading-spinner-sm {
  width: 24px;
  height: 24px;
  border: 2px solid var(--color-border);
  border-top-color: var(--color-primary);
  border-radius: 50%;
  animation: spin-9562a6d5 .8s linear infinite;
  margin-bottom: var(--spacing-sm);
}
.results-list {
  display: flex;
  flex-direction: column;
}
.music-item {
  display: flex;
  align-items: center;
  gap: var(--spacing-sm);
  padding: var(--spacing-sm);
  border-radius: var(--radius-md);
  cursor: pointer;
  transition: all var(--transition-fast);
}
.music-item:hover {
  background: var(--color-card);
}
.music-item:active {
  transform: scale(.98);
}
.music-icon {
  width: 44px;
  height: 44px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--color-primary-bg);
  color: var(--color-primary);
  border-radius: var(--radius-md);
  flex-shrink: 0;
}
.music-icon svg {
  width: 22px;
  height: 22px;
}
.music-details {
  flex: 1;
  min-width: 0;
}
.music-title {
  font-size: var(--text-sm);
  font-weight: var(--font-medium);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.music-subtitle {
  font-weight: 400;
  color: var(--color-text-secondary);
}
.music-artist {
  font-size: var(--text-xs);
  color: var(--color-text-secondary);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.select-arrow {
  width: 16px;
  height: 16px;
  color: var(--color-text-placeholder);
  flex-shrink: 0;
}
.back-btn {
  display: flex;
  align-items: center;
  gap: var(--spacing-xs);
  font-size: var(--text-sm);
  color: var(--color-text-secondary);
  background: none;
  border: none;
  cursor: pointer;
  margin-bottom: var(--spacing-md);
  transition: color var(--transition-fast);
}
.back-btn:hover {
  color: var(--color-text);
}
.back-btn svg {
  width: 16px;
  height: 16px;
}
.detail-loading {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: var(--spacing-xl);
  color: var(--color-text-secondary);
}
.music-detail-card {
  display: flex;
  align-items: center;
  gap: var(--spacing-md);
  padding: var(--spacing-md);
  background: var(--color-card);
  border-radius: var(--radius-lg);
  margin-bottom: var(--spacing-lg);
}
.detail-cover {
  width: 72px;
  height: 72px;
  border-radius: var(--radius-md);
  object-fit: cover;
  flex-shrink: 0;
}
.detail-info {
  flex: 1;
  min-width: 0;
}
.detail-title {
  font-size: var(--text-base);
  font-weight: var(--font-semibold);
  margin-bottom: 2px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.detail-singer {
  font-size: var(--text-sm);
  color: var(--color-text-secondary);
  margin-bottom: 2px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.detail-meta {
  display: flex;
  align-items: center;
  gap: var(--spacing-xs);
  font-size: var(--text-xs);
  color: var(--color-text-placeholder);
}
.play-btn {
  width: 44px;
  height: 44px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #fff;
  background: var(--color-primary);
  border: none;
  border-radius: var(--radius-full);
  cursor: pointer;
  flex-shrink: 0;
  transition: all var(--transition-fast);
}
.play-btn:hover {
  transform: scale(1.05);
}
.play-btn:active {
  transform: scale(.95);
}
.play-btn svg {
  width: 18px;
  height: 18px;
  margin-left: 2px;
}
.quality-section {
  margin-bottom: var(--spacing-lg);
}
.section-label {
  font-size: var(--text-sm);
  font-weight: var(--font-semibold);
  margin-bottom: var(--spacing-sm);
}
.quality-select-wrapper {
  position: relative;
}
.quality-select {
  width: 100%;
  appearance: none;
  -webkit-appearance: none;
  padding: var(--spacing-sm) var(--spacing-md);
  padding-right: 40px;
  font-size: var(--text-sm);
  color: var(--color-text);
  background: var(--color-card);
  border: 1.5px solid var(--color-border);
  border-radius: var(--radius-md);
  cursor: pointer;
  transition: all var(--transition-fast);
}
.quality-select:focus {
  outline: none;
  border-color: var(--color-primary);
  box-shadow: 0 0 0 3px var(--color-primary-bg);
}
.quality-select-arrow {
  position: absolute;
  right: 12px;
  top: 50%;
  transform: translateY(-50%);
  width: 18px;
  height: 18px;
  color: var(--color-text-secondary);
  pointer-events: none;
}
.quality-grid {
  display: none;
}
.quality-item {
  display: flex;
  align-items: center;
  gap: var(--spacing-sm);
  padding: var(--spacing-sm) var(--spacing-md);
  background: var(--color-card);
  border: 1.5px solid var(--color-border);
  border-radius: var(--radius-md);
  cursor: pointer;
  transition: all var(--transition-fast);
}
.quality-item:hover {
  border-color: var(--color-primary-light, var(--color-primary));
}
.quality-item.selected {
  border-color: var(--color-primary);
  background: var(--color-primary-bg);
}
.quality-item input {
  display: none;
}
.quality-content {
  flex: 1;
  display: flex;
  align-items: center;
  gap: var(--spacing-sm);
}
.quality-name {
  font-size: var(--text-sm);
  font-weight: var(--font-medium);
}
.quality-tag {
  font-size: var(--text-xs);
  color: var(--color-text-secondary);
  background: var(--color-bg);
  padding: 1px 6px;
  border-radius: var(--radius-sm);
}
.quality-item.selected .quality-tag {
  background: rgba(var(--color-primary-rgb, 99, 102, 241), .15);
  color: var(--color-primary);
}
.quality-check {
  width: 20px;
  height: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--color-primary);
  opacity: 0;
  transition: opacity var(--transition-fast);
}
.quality-item.selected .quality-check {
  opacity: 1;
}
.quality-check svg {
  width: 16px;
  height: 16px;
}
.download-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: var(--spacing-sm);
  width: 100%;
  padding: var(--spacing-md);
  font-size: var(--text-base);
  font-weight: var(--font-semibold);
  color: #fff;
  background: var(--color-primary);
  border: none;
  border-radius: var(--radius-lg);
  cursor: pointer;
  transition: all var(--transition-fast);
}
.download-btn:hover:not(:disabled) {
  filter: brightness(1.05);
  transform: translateY(-1px);
  box-shadow: 0 4px 12px rgba(var(--color-primary-rgb, 99, 102, 241), .3);
}
.download-btn:active:not(:disabled) {
  transform: translateY(0);
}
.download-btn:disabled {
  opacity: .6;
  cursor: not-allowed;
}
.download-btn svg {
  width: 20px;
  height: 20px;
}
.download-overlay {
  position: fixed;
  inset: 0;
  z-index: 500;
  background: #00000080;
  -webkit-backdrop-filter: blur(4px);
  backdrop-filter: blur(4px);
  display: flex;
  align-items: center;
  justify-content: center;
}
.download-overlay-content {
  background: var(--color-card);
  border-radius: var(--radius-xl);
  padding: var(--spacing-xl) var(--spacing-2xl);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--spacing-md);
  box-shadow: 0 20px 60px #0003;
  min-width: 220px;
}
.download-spinner {
  width: 40px;
  height: 40px;
  border: 3px solid var(--color-border);
  border-top-color: var(--color-primary);
  border-radius: 50%;
  animation: spin-9562a6d5 .8s linear infinite;
}
.download-status-text {
  font-size: var(--text-sm);
  font-weight: var(--font-medium);
  color: var(--color-text);
  text-align: center;
}
.download-status-hint {
  font-size: var(--text-xs);
  color: var(--color-text-placeholder);
}
.fade-enter-active,
.fade-leave-active {
  transition: opacity .2s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
/* ── 动画关键帧 @keyframes ── */
@keyframes spin-9562a6d5 {
  to {
    transform: rotate(360deg);
  }
}
/* ── 媒体查询 @media ── */
@media (min-width: 768px) {
  .page-content {
    padding: var(--spacing-xl) var(--spacing-lg);
  }
  .quality-select-wrapper {
    display: none;
  }
  .quality-grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: var(--spacing-sm);
  }
}
</style>
