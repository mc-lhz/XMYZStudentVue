import { withDirectives, inject, onMounted, ref, useRouter, useToast, useUserStore } from "@/shared/runtime";
<script setup>
import { PageBreadcrumb } from "@/components/PageBreadcrumb.vue";
import { PageFooter } from "@/components/PageFooter.vue";
import { PageHeader } from "@/components/PageHeader.vue";

import { getAdminVotingCampaignsResults } from "@/api/campaign";
import { getCampaignsById } from "@/api/campaign";







const useRouter1 = useRouter();
const val2 = inject();
const useUserStore1 = useUserStore();
const useToast1 = useToast();
const val3 = applyDirectives(()=>Number(val2.params.id));
const refVal = ref(true);
const refVal2 = ref(false);
const refVal3 = ref(null);
const refVal4 = ref([]);
const refVal5 = ref(new Set());
const refVal6 = ref(new Set());
function zz0(val1) {
    switch(val1){
        case 1:
            return "rank-gold";
        case 2:
            return "rank-silver";
        case 3:
            return "rank-bronze";
        default:
            return "";
    }
}
function zz1(val1) {
    switch(val1){
        case 1:
            return "🥇";
        case 2:
            return "🥈";
        case 3:
            return "🥉";
        default:
            return String(val1);
    }
}
const val4 = applyDirectives(()=>{
    let num = 0;
    refVal4.value.forEach((val1)=>{
        val1.buildingResults.forEach((val7)=>{
            num += val7.totalVotes;
        });
    });
    return num;
});
const val5 = applyDirectives(()=>{
    const set = new Set();
    refVal4.value.forEach((val1)=>{
        val1.buildingResults.forEach((val7)=>{
            set.add(val7.buildingCode);
        });
    });
    return set.size;
});
const val6 = applyDirectives(()=>{
    let num = 0;
    refVal4.value.forEach((val1)=>{
        val1.buildingResults.forEach((val7)=>{
            num += val7.options.length;
        });
    });
    return num;
});
function zz2(val1) {
    if (refVal5.value.has(val1)) {
        refVal5.value.delete(val1);
    } else {
        refVal5.value.add(val1);
    }
}
function zz3(val1) {
    return refVal5.value.has(val1);
}
function zz4(val1, val7) {
    return `${val1}-${val7}`;
}
function zz5(val1, buildingCode) {
    const val8 = zz4(val1, buildingCode);
    if (refVal6.value.has(val8)) {
        refVal6.value.delete(val8);
    } else {
        refVal6.value.add(val8);
    }
}
function zz6(val1, buildingCode) {
    return refVal6.value.has(zz4(val1, buildingCode));
}
async function zz7() {
    refVal.value = true;
    try {
        const [val1, val7] = await Promise.all([
            getCampaignsById(val3.value),
            getAdminVotingCampaignsResults(val3.value)
        ]);
        if (val1.data.code === 200) {
            refVal3.value = val1.data.data;
        } else {
            useToast1.error(val1.data.message || "获取活动详情失败");
            return;
        }
        if (val7.data.code === 200) {
            refVal4.value = val7.data.data;
            const val8 = refVal4.value[0];
            if (val8) {
                refVal5.value.add(val8.timePeriod.id);
                const val9 = val8.buildingResults[0];
                if (val9) {
                    refVal6.value.add(zz4(val8.timePeriod.id, val9.buildingCode));
                }
            }
        } else {
            useToast1.error(val7.data.message || "获取投票结果失败");
        }
    } catch  {
        useToast1.error("获取投票结果失败");
    } finally{
        refVal.value = false;
    }
}
const text = "https://api.xmyzstudent.com/api/v2";
async function onClick() {
    if (!refVal2.value) {
        refVal2.value = true;
        try {
            const item = localStorage.getItem("token");
            const obj = {};
            if (item) {
                obj.Authorization = `Bearer ${item}`;
            }
            const val7 = await fetch(`${text}/admin/voting/campaigns/${val3.value}/export`, {
                method: "GET",
                headers: obj
            });
            if (!val7.ok) {
                throw new Error("导出失败");
            }
            const val8 = val7.headers.get("Content-Disposition");
            let text1 = `voting-results-${val3.value}.xlsx`;
            if (val8) {
                const val12 = val8.match(/filename\*?=['"]?(?:UTF-8'')?([^;\r\n"']*)['"]?/i);
                if (val12 && val12[1]) {
                    text1 = decodeURIComponent(val12[1]);
                }
            }
            const val9 = await val7.blob();
            const objectURL = window.URL.createObjectURL(val9);
            const element = document.createElement("a");
            element.href = objectURL;
            element.download = text1;
            document.body.appendChild(element);
            element.click();
            document.body.removeChild(element);
            window.URL.revokeObjectURL(objectURL);
            useToast1.success("导出成功");
        } catch  {
            useToast1.error("导出失败，请稍后重试");
        } finally{
            refVal2.value = false;
        }
    }
}
onMounted(()=>{
    if (!useUserStore1.isLoggedIn || !useUserStore1.canManageCampaigns) {
        useToast1.error("无权访问此页面");
        useRouter1.push("/");
        return;
    }
    zz7();
});
</script>

<template>
  <div class="page-container">
    <PageHeader back-to="/admin/campaigns" />
    <main class="page-content">
      <div class="content-container">
        <div class="breadcrumb-wrapper">
          <PageBreadcrumb />
        </div>
        <div class="page-header-section">
          <div class="header-main">
            <div class="header-text">
              <h1 class="page-title">投票结果</h1>
              <p v-if="refVal3" class="page-subtitle">{{ refVal3.title }}</p>
            </div>
            <button class="export-btn desktop-only" :disabled="refVal2 || refVal" @click="onClick">
              <svg v-if="!refVal2" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                <polyline points="7 10 12 15 17 10" />
                <line x1="12" y1="15" x2="12" y2="3" />
              </svg>
              <span v-if="refVal2" class="export-spinner" />
              {{ refVal2 ? "导出中..." : "导出表格" }}
            </button>
          </div>
        </div>
        <div v-if="refVal" class="loading-container">
          <div class="loading-spinner" />
          <p>加载中...</p>
        </div>
        <template v-else>
          <div class="stats-grid">
            <div class="stat-card">
              <div class="stat-value">{{ val4 }}</div>
              <div class="stat-label">总投票数</div>
            </div>
            <div class="stat-card">
              <div class="stat-value">{{ val5 }}</div>
              <div class="stat-label">宿舍楼数</div>
            </div>
            <div class="stat-card">
              <div class="stat-value">{{ val6 }}</div>
              <div class="stat-label">候选音乐</div>
            </div>
          </div>
          <button class="export-btn mobile-only" :disabled="refVal2 || refVal" @click="onClick">
            <svg v-if="!refVal2" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
              <polyline points="7 10 12 15 17 10" />
              <line x1="12" y1="15" x2="12" y2="3" />
            </svg>
            <span v-if="refVal2" class="export-spinner" />
            {{ refVal2 ? "导出中..." : "导出表格" }}
          </button>
          <div v-if="refVal4.length === 0" class="empty-container">
            <div class="empty-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                <path d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
              </svg>
            </div>
            <h2>暂无投票数据</h2>
            <p>该活动还没有收到任何投票</p>
          </div>
          <div v-else class="period-groups">
            <div v-for="item in refVal4" :key="item.timePeriod.id" class="period-group">
              <div class="period-header" @click="zz2(item.timePeriod.id)">
                <div class="period-info">
                  <h3 class="period-name">{{ item.timePeriod.name }}</h3>
                  <span class="period-count">{{ item.buildingResults.length }} 栋宿舍楼</span>
                </div>
                <div class="expand-icon" :class="{ expanded: zz3(item.timePeriod.id) }">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <polyline points="6 9 12 15 18 9" />
                  </svg>
                </div>
              </div>
              <Transition name="expand">
                <template v-slot:default>
                  <div v-if="zz3(item.timePeriod.id)" class="buildings-list">
                    <div v-for="item_1 in item.buildingResults" :key="item_1.buildingCode" class="building-group">
                      <div class="building-header" @click="zz5(item.timePeriod.id, item_1.buildingCode)">
                        <div class="building-info">
                          <span class="building-name">{{ item_1.buildingName }}</span>
                          <span class="building-votes">{{ item_1.totalVotes }} 票</span>
                        </div>
                        <div class="building-expand-icon" :class="{ expanded: zz6(item.timePeriod.id, item_1.buildingCode) }">
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <polyline points="6 9 12 15 18 9" />
                          </svg>
                        </div>
                      </div>
                      <Transition name="expand">
                        <template v-slot:default>
                          <div v-if="zz6(item.timePeriod.id, item_1.buildingCode)" class="options-list">
                            <div v-if="item_1.options.length === 0" class="no-options"> 暂无投票数据 </div>
                            <div v-else v-for="(item_2, index) in item_1.options" :key="item_2.id" class="option-card" :class="zz0(index + 1)">
                              <div class="option-rank" :class="zz0(index + 1)">
                                <span v-if="index &lt; 3" class="rank-icon">{{ zz1(index + 1) }}</span>
                                <span v-else class="rank-number">{{ index + 1 }}</span>
                              </div>
                              <div class="option-music">
                                <div class="music-cover">
                                  <img v-if="item_2.music.cover" :src="item_2.music.cover" :alt="item_2.music.song" />
                                  <div v-else class="cover-placeholder">
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                      <path d="M9 18V5l12-2v13" />
                                      <circle cx="6" cy="18" r="3" />
                                      <circle cx="18" cy="16" r="3" />
                                    </svg>
                                  </div>
                                </div>
                                <div class="music-info">
                                  <h4 class="music-name">{{ item_2.music.song }}</h4>
                                  <p class="music-artist">{{ item_2.music.singer }}</p>
                                  <div class="music-meta">
                                    <span class="meta-item">{{ item_2.music.album }}</span>
                                    <span class="meta-divider">|</span>
                                    <span class="meta-item">{{ item_2.music.interval }}</span>
                                  </div>
                                </div>
                              </div>
                              <div class="option-votes">
                                <span class="vote-value">{{ item_2.voteCount }}</span>
                                <span class="vote-label">票</span>
                              </div>
                            </div>
                          </div>
                        </template>
                      </Transition>
                    </div>
                  </div>
                </template>
              </Transition>
            </div>
          </div>
        </template>
      </div>
    </main>
    <PageFooter />
  </div>
</template>

<style scoped>
/*!
 * Smart-restored (UTF-8 decoded) CSS — annotated
 * Source : assets/CampaignResultsPage-BPGHSndG.css
 * Origin : https://xmyzstudent.com/
 * Date   : 2026-07-21
 * Note   : Beautified by esbuild; \uXXXX decoded to UTF-8; section comments added.
 */
.page-container {
  min-height: 100vh;
  min-height: 100dvh;
  background: var(--color-bg);
  color: var(--color-text);
  display: flex;
  flex-direction: column;
}
.page-content {
  flex: 1;
  padding: var(--spacing-sm);
}
.content-container {
  max-width: 900px;
  margin: 0 auto;
}
.breadcrumb-wrapper {
  display: none;
  margin-bottom: var(--spacing-lg);
}
.page-header-section {
  margin-bottom: var(--spacing-md);
}
.header-main {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: var(--spacing-md);
}
.header-text {
  display: none;
}
.export-btn {
  display: inline-flex;
  align-items: center;
  gap: var(--spacing-xs);
  padding: var(--spacing-xs) var(--spacing-sm);
  font-size: var(--text-sm);
  font-weight: var(--font-medium);
  color: #fff;
  background: var(--color-primary);
  border: none;
  border-radius: var(--radius-md);
  cursor: pointer;
  transition: all var(--transition-fast);
  flex-shrink: 0;
}
.export-btn.desktop-only {
  display: none;
}
.export-btn.mobile-only {
  width: 100%;
  justify-content: center;
  padding: var(--spacing-sm);
  margin-bottom: var(--spacing-md);
}
.export-btn:hover:not(:disabled) {
  opacity: .9;
}
.export-btn:disabled {
  opacity: .6;
  cursor: not-allowed;
}
.export-btn svg {
  width: 16px;
  height: 16px;
}
.export-spinner {
  width: 14px;
  height: 14px;
  border: 2px solid rgba(255, 255, 255, .3);
  border-top-color: #fff;
  border-radius: 50%;
  animation: spin-55ed47f0 .8s linear infinite;
}
.page-title {
  font-size: var(--text-xl);
  font-weight: var(--font-bold);
  margin-bottom: var(--spacing-xs);
}
.page-subtitle {
  font-size: var(--text-sm);
  color: var(--color-text-secondary);
}
.loading-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: var(--spacing-2xl);
  color: var(--color-text-secondary);
}
.loading-spinner {
  width: 32px;
  height: 32px;
  border: 3px solid var(--color-border);
  border-top-color: var(--color-primary);
  border-radius: 50%;
  animation: spin-55ed47f0 .8s linear infinite;
  margin-bottom: var(--spacing-md);
}
/* ── 动画关键帧 @keyframes ── */
@keyframes spin-55ed47f0 {
  to {
    transform: rotate(360deg);
  }
}
.empty-container {
  text-align: center;
  padding: var(--spacing-2xl) var(--spacing-md);
}
.empty-icon {
  width: 64px;
  height: 64px;
  margin: 0 auto var(--spacing-md);
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--color-border);
  color: var(--color-text-secondary);
  border-radius: var(--radius-lg);
}
.empty-icon svg {
  width: 32px;
  height: 32px;
}
.empty-container h2 {
  font-size: var(--text-base);
  font-weight: var(--font-semibold);
  margin-bottom: var(--spacing-xs);
}
.empty-container p {
  font-size: var(--text-sm);
  color: var(--color-text-secondary);
}
.stats-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: var(--spacing-sm);
  margin-bottom: var(--spacing-lg);
}
.stat-card {
  background: var(--color-card);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  padding: var(--spacing-md);
  text-align: center;
}
.stat-value {
  font-size: var(--text-2xl);
  font-weight: var(--font-bold);
  color: var(--color-primary);
  margin-bottom: var(--spacing-xs);
}
.stat-label {
  font-size: var(--text-xs);
  color: var(--color-text-secondary);
}
.period-groups {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-md);
}
.period-group {
  background: var(--color-card);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  overflow: hidden;
}
.period-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: var(--spacing-md);
  cursor: pointer;
  transition: background var(--transition-fast);
}
.period-header:hover {
  background: var(--color-bg);
}
.period-info {
  display: flex;
  align-items: center;
  gap: var(--spacing-sm);
}
.period-name {
  font-size: var(--text-base);
  font-weight: var(--font-semibold);
}
.period-count {
  font-size: var(--text-xs);
  color: var(--color-text-secondary);
  background: var(--color-border);
  padding: 2px 8px;
  border-radius: var(--radius-full);
}
.expand-icon {
  width: 24px;
  height: 24px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--color-text-secondary);
  transition: transform .2s ease;
}
.expand-icon.expanded {
  transform: rotate(180deg);
}
.expand-icon svg {
  width: 16px;
  height: 16px;
}
.buildings-list {
  border-top: 1px solid var(--color-border);
  background: var(--color-bg);
}
.building-group {
  border-bottom: 1px solid var(--color-border);
}
.building-group:last-child {
  border-bottom: none;
}
.building-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: var(--spacing-sm) var(--spacing-md);
  cursor: pointer;
  transition: background var(--transition-fast);
}
.building-header:hover {
  background: var(--color-card);
}
.building-info {
  display: flex;
  align-items: center;
  gap: var(--spacing-sm);
}
.building-name {
  font-size: var(--text-sm);
  font-weight: var(--font-medium);
}
.building-votes {
  font-size: var(--text-xs);
  color: var(--color-primary);
  background: var(--color-primary-bg);
  padding: 2px 8px;
  border-radius: var(--radius-full);
}
.building-expand-icon {
  width: 20px;
  height: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--color-text-secondary);
  transition: transform .2s ease;
}
.building-expand-icon.expanded {
  transform: rotate(180deg);
}
.building-expand-icon svg {
  width: 14px;
  height: 14px;
}
.options-list {
  padding: var(--spacing-sm);
  background: var(--color-card);
  border-top: 1px solid var(--color-border);
}
.no-options {
  text-align: center;
  padding: var(--spacing-md);
  color: var(--color-text-secondary);
  font-size: var(--text-sm);
}
.option-card {
  display: flex;
  align-items: center;
  gap: var(--spacing-sm);
  padding: var(--spacing-sm);
  background: var(--color-bg);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  margin-bottom: var(--spacing-xs);
  transition: all var(--transition-fast);
}
.option-card:last-child {
  margin-bottom: 0;
}
.option-card:hover {
  border-color: var(--color-primary);
}
.option-card.rank-gold {
  background:
    linear-gradient(
      135deg,
      #fef3c7,
      #fde68a);
  border-color: #f59e0b;
}
.option-card.rank-silver {
  background:
    linear-gradient(
      135deg,
      #f1f5f9,
      #e2e8f0);
  border-color: #94a3b8;
}
.option-card.rank-bronze {
  background:
    linear-gradient(
      135deg,
      #fed7aa,
      #fdba74);
  border-color: #f97316;
}
.option-rank {
  width: 32px;
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--color-border);
  border-radius: 50%;
  flex-shrink: 0;
}
.option-rank.rank-gold {
  background:
    linear-gradient(
      135deg,
      #fbbf24,
      #f59e0b);
  color: #fff;
}
.option-rank.rank-silver {
  background:
    linear-gradient(
      135deg,
      #cbd5e1,
      #94a3b8);
  color: #fff;
}
.option-rank.rank-bronze {
  background:
    linear-gradient(
      135deg,
      #fb923c,
      #f97316);
  color: #fff;
}
.rank-icon {
  font-size: var(--text-sm);
}
.rank-number {
  font-size: var(--text-xs);
  font-weight: var(--font-bold);
  color: var(--color-text-secondary);
}
.option-music {
  display: flex;
  align-items: center;
  gap: var(--spacing-sm);
  flex: 1;
  min-width: 0;
}
.music-cover {
  width: 40px;
  height: 40px;
  border-radius: var(--radius-md);
  overflow: hidden;
  flex-shrink: 0;
}
.music-cover img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.cover-placeholder {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--color-border);
  color: var(--color-text-secondary);
}
.cover-placeholder svg {
  width: 18px;
  height: 18px;
}
.music-info {
  flex: 1;
  min-width: 0;
}
.music-name {
  font-size: var(--text-sm);
  font-weight: var(--font-semibold);
  margin-bottom: 2px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.music-artist {
  font-size: var(--text-xs);
  color: var(--color-text-secondary);
  margin-bottom: 2px;
}
.music-meta {
  display: none;
  align-items: center;
  gap: var(--spacing-xs);
  font-size: var(--text-xs);
  color: var(--color-text-placeholder);
}
.meta-divider {
  color: var(--color-border);
}
.option-votes {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2px;
  flex-shrink: 0;
  padding: 0 var(--spacing-sm);
}
.vote-value {
  font-size: var(--text-lg);
  font-weight: var(--font-bold);
  color: var(--color-primary);
}
.vote-label {
  font-size: 10px;
  color: var(--color-text-secondary);
}
.expand-enter-active,
.expand-leave-active {
  transition: all .2s ease;
  overflow: hidden;
}
.expand-enter-from,
.expand-leave-to {
  opacity: 0;
  max-height: 0;
}
/* ── 媒体查询 @media ── */
@media (min-width: 640px) {
  .stats-grid {
    gap: var(--spacing-md);
  }
  .stat-card {
    padding: var(--spacing-lg);
  }
  .stat-value {
    font-size: var(--text-3xl);
  }
  .stat-label {
    font-size: var(--text-sm);
  }
  .music-cover {
    width: 48px;
    height: 48px;
  }
  .music-meta {
    display: flex;
  }
}
/* ── 媒体查询 @media ── */
@media (min-width: 1024px) {
  .breadcrumb-wrapper {
    display: block;
  }
  .page-content {
    padding: var(--spacing-xl);
  }
  .header-text {
    display: block;
  }
  .export-btn.desktop-only {
    display: inline-flex;
  }
  .export-btn.mobile-only {
    display: none;
  }
  .page-title {
    font-size: var(--text-2xl);
  }
  .option-card {
    gap: var(--spacing-md);
    padding: var(--spacing-md);
  }
  .option-rank {
    width: 40px;
    height: 40px;
  }
  .rank-icon {
    font-size: var(--text-base);
  }
}
</style>
