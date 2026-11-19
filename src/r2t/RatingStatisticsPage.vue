import { withDirectives, onMounted, ref, useRouter, useToast, useUserStore, watch } from "@/shared/runtime";
<script setup>
import { PageBreadcrumb } from "@/components/PageBreadcrumb.vue";
import { PageFooter } from "@/components/PageFooter.vue";
import { PageHeader } from "@/components/PageHeader.vue";

import { getStatisticsDailyRatings } from "@/api/rating";
import { getStatisticsOverview } from "@/api/rating";






const useRouter1 = useRouter();
const useUserStore1 = useUserStore();
const useToast1 = useToast();
const loading = ref(true);
const loadingDaily = ref(false);
const overview = ref(null);
const dailyData = ref(null);
const rangeMode = ref("preset");
const presetDays = ref("last7days");
const startDate = ref("");
const endDate = ref("");
const list = [
    {
        value: "today",
        label: "今日"
    },
    {
        value: "yesterday",
        label: "昨日"
    },
    {
        value: "last7days",
        label: "近7天"
    },
    {
        value: "last30days",
        label: "近30天"
    }
];
async function zz0() {
    try {
        const val1 = await getStatisticsOverview();
        if (val1.data.code === 200) {
            overview.value = val1.data.data;
        }
    } catch (error) {
        console.error("获取统计概览失败", error);
    }
}
async function zz1() {
    loadingDaily.value = true;
    try {
        const val1 = rangeMode.value === "preset" ? {
            preset: presetDays.value
        } : {
            startDate: startDate.value,
            endDate: endDate.value
        };
        const val6 = await getStatisticsDailyRatings(val1);
        if (val6.data.code === 200) {
            dailyData.value = val6.data.data;
        } else {
            useToast1.error(val6.data.message || "获取数据失败");
        }
    } catch  {
        useToast1.error("获取数据失败");
    } finally{
        loadingDaily.value = false;
    }
}
watch([
    presetDays
], ()=>{
    if (rangeMode.value === "preset") {
        zz1();
    }
});
function onClick() {
    if (!startDate.value || !endDate.value) {
        useToast1.error("请选择开始和结束日期");
        return;
    }
    if (startDate.value > endDate.value) {
        useToast1.error("开始日期不能晚于结束日期");
        return;
    }
    zz1();
}
function zz3(val1) {
    rangeMode.value = val1;
    if (val1 === "preset") {
        zz1();
    }
}
const val2 = applyDirectives(()=>{
    if (!dailyData.value || dailyData.value.dailyStats.length === 0) {
        return null;
    }
    const dailyStats = dailyData.value.dailyStats;
    const maxCount = Math.max(...dailyStats.map((val7)=>val7.count), 1);
    return {
        stats: dailyStats,
        maxCount,
        width: 100,
        height: 60,
        points: dailyStats.map((val7, val8)=>({
                x: dailyStats.length === 1 ? 50 : val8 / (dailyStats.length - 1) * 100,
                y: 60 - val7.count / maxCount * 55 - 2.5,
                date: val7.date,
                count: val7.count
            }))
    };
});
const val3 = applyDirectives(()=>{
    if (!val2.value || val2.value.points.length === 0) {
        return "";
    }
    const points = val2.value.points;
    const val6 = points[0];
    if (val6) {
        if (points.length === 1) {
            return `M ${val6.x} ${val6.y}`;
        }
        return points.map((val7, val8)=>`${val8 === 0 ? "M" : "L"} ${val7.x} ${val7.y}`).join(" ");
    }
    return "";
});
const val4 = applyDirectives(()=>{
    if (!val2.value || val2.value.points.length === 0) {
        return "";
    }
    const points = val2.value.points;
    const height = val2.value.height;
    const val7 = points[0];
    const val8 = points[points.length - 1];
    if (!val7 || !val8) {
        return "";
    }
    if (points.length === 1) {
        return `M ${val7.x} ${height} L ${val7.x} ${val7.y} L ${val7.x} ${height} Z`;
    }
    const text = `M ${val7.x} ${height}`;
    const val9 = points.map((val10)=>`L ${val10.x} ${val10.y}`).join(" ");
    const text2 = `L ${val8.x} ${height} Z`;
    return `${text} ${val9} ${text2}`;
});
const val5 = applyDirectives(()=>{
    if (!val2.value || val2.value.stats.length === 0) {
        return null;
    }
    const stats = val2.value.stats;
    const first = stats[0];
    const last = stats[stats.length - 1];
    const mid = stats.length > 2 ? stats[Math.floor(stats.length / 2)] : null;
    if (!first || !last) {
        return null;
    }
    return {
        first,
        mid,
        last
    };
});
function zz4(val1) {
    const date = new Date(val1);
    return `${date.getMonth() + 1}/${date.getDate()}`;
}
function zz5(val1) {
    return new Date(val1).toLocaleDateString("zh-CN", {
        year: "numeric",
        month: "2-digit",
        day: "2-digit"
    });
}
async function zz6() {
    loading.value = true;
    try {
        const date = new Date();
        const date2 = new Date();
        date2.setDate(date.getDate() - 6);
        endDate.value = date.toISOString().split("T")[0] ?? "";
        startDate.value = date2.toISOString().split("T")[0] ?? "";
        await Promise.all([
            zz0(),
            zz1()
        ]);
    } finally{
        loading.value = false;
    }
}
onMounted(()=>{
    if (!useUserStore1.isLoggedIn || !useUserStore1.canManageRating) {
        useToast1.error("无权访问此页面");
        useRouter1.push("/");
        return;
    }
    zz6();
});
</script>

<template>
  <div class="page-container">
    <PageHeader back-to="/admin/rating" />
    <main class="page-content">
      <div class="content-container">
        <div class="breadcrumb-wrapper">
          <PageBreadcrumb />
        </div>
        <div class="page-header-section">
          <div class="header-text">
            <h1 class="page-title">数据统计</h1>
            <p class="page-subtitle">查看评分社区的数据统计</p>
          </div>
        </div>
        <div v-if="loading" class="loading-container">
          <div class="loading-spinner" />
          <p>加载中...</p>
        </div>
        <template v-else>
          <div v-if="overview" class="overview-section">
            <h2 class="section-title">数据概览</h2>
            <div class="overview-grid">
              <div class="overview-card">
                <div class="overview-value">{{ overview.userRatingCount }}</div>
                <div class="overview-label">总评分数</div>
              </div>
              <div class="overview-card">
                <div class="overview-value">{{ overview.commentCount }}</div>
                <div class="overview-label">总评论数</div>
              </div>
              <div class="overview-card">
                <div class="overview-value">{{ overview.ratingItemCount }}</div>
                <div class="overview-label">评分项目</div>
              </div>
              <div class="overview-card">
                <div class="overview-value">{{ overview.enabledRatingItemCount }}</div>
                <div class="overview-label">已启用项目</div>
              </div>
            </div>
          </div>
          <div class="chart-section">
            <h2 class="section-title">评分趋势</h2>
            <div class="range-selector">
              <div class="range-tabs">
                <button class="range-tab" :class='{ active: rangeMode === "preset" }' @click='zz3("preset")'> 预设 </button>
                <button class="range-tab" :class='{ active: rangeMode === "custom" }' @click='zz3("custom")'> 自定义 </button>
              </div>
              <div v-if="rangeMode === 'preset'" class="preset-options">
                <button v-for="item in list" :key="item.value" class="preset-btn" :class="{ active: presetDays === item.value }" @click="presetDays = item.value">{{ item.label }}</button>
              </div>
              <div v-else class="custom-range">
                <div class="date-inputs">
                  <input type="date" class="date-input" v-model="startDate" />
                  <span class="date-separator">至</span>
                  <input type="date" class="date-input" v-model="endDate" />
                </div>
                <button class="apply-btn" @click="onClick"> 查询 </button>
              </div>
            </div>
            <div class="chart-container">
              <div v-if="loadingDaily" class="chart-loading">
                <div class="loading-spinner small" />
              </div>
              <template v-else-if="dailyData &amp;&amp; val2">
                <div class="chart-summary">
                  <div class="summary-item">
                    <span class="summary-label">时间范围</span>
                    <span class="summary-value">{{ zz5(dailyData.startDate) }} - {{ zz5(dailyData.endDate) }}</span>
                  </div>
                  <div class="summary-item">
                    <span class="summary-label">总评分数</span>
                    <span class="summary-value highlight">{{ dailyData.totalRatings }}</span>
                  </div>
                  <div class="summary-item">
                    <span class="summary-label">日均评分</span>
                    <span class="summary-value">{{ dailyData.totalDays > 0 ? (dailyData.totalRatings / dailyData.totalDays).toFixed(1) : 0 }}</span>
                  </div>
                </div>
                <div class="chart-wrapper">
                  <svg class="line-chart" viewBox="0 0 100 60" preserveAspectRatio="none">
                    <line x1="0" y1="15" x2="100" y2="15" class="grid-line" />
                    <line x1="0" y1="30" x2="100" y2="30" class="grid-line" />
                    <line x1="0" y1="45" x2="100" y2="45" class="grid-line" />
                    <path :d="val4" class="chart-area" />
                    <path :d="val3" class="chart-line" />
                    <circle v-for="(item, index) in val2.points" :key="index" :cx="item.x" :cy="item.y" r="1.5" class="chart-point" />
                  </svg>
                  <div class="y-axis">
                    <span>{{ val2.maxCount }}</span>
                    <span>{{ Math.round(val2.maxCount / 2) }}</span>
                    <span>0</span>
                  </div>
                </div>
                <div v-if="val2.points.length > 1 &amp;&amp; val5" class="x-axis">
                  <span>{{ zz4(val5.first.date) }}</span>
                  <span v-if="val5.mid">{{ zz4(val5.mid.date) }}</span>
                  <span>{{ zz4(val5.last.date) }}</span>
                </div>
                <div class="data-list">
                  <div class="data-list-header">
                    <span>日期</span>
                    <span>评分数</span>
                  </div>
                  <div v-for="item in [ ...dailyData.dailyStats ].reverse()" :key="item.date" class="data-list-item">
                    <span class="data-date">{{ zz5(item.date) }}</span>
                    <span class="data-count">{{ item.count }}</span>
                  </div>
                </div>
              </template>
              <div v-else class="chart-empty">
                <p>暂无数据</p>
              </div>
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
 * Source : assets/RatingStatisticsPage-BtSFd3u9.css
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
  max-width: 800px;
  margin: 0 auto;
}
.breadcrumb-wrapper {
  display: none;
  margin-bottom: var(--spacing-lg);
}
.page-header-section {
  margin-bottom: var(--spacing-lg);
}
.header-text {
  display: none;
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
  animation: spin-2f893815 .8s linear infinite;
  margin-bottom: var(--spacing-md);
}
.loading-spinner.small {
  width: 24px;
  height: 24px;
  border-width: 2px;
  margin-bottom: 0;
}
/* ── 动画关键帧 @keyframes ── */
@keyframes spin-2f893815 {
  to {
    transform: rotate(360deg);
  }
}
.section-title {
  font-size: var(--text-base);
  font-weight: var(--font-semibold);
  margin-bottom: var(--spacing-md);
}
.overview-section {
  margin-bottom: var(--spacing-xl);
}
.overview-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: var(--spacing-sm);
}
.overview-card {
  padding: var(--spacing-md);
  background: var(--color-card);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  text-align: center;
}
.overview-value {
  font-size: var(--text-xl);
  font-weight: var(--font-bold);
  color: var(--color-primary);
  margin-bottom: 2px;
}
.overview-label {
  font-size: var(--text-xs);
  color: var(--color-text-secondary);
}
.chart-section {
  margin-bottom: var(--spacing-xl);
}
.range-selector {
  margin-bottom: var(--spacing-md);
}
.range-tabs {
  display: flex;
  gap: 2px;
  padding: 3px;
  background: var(--color-card);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  margin-bottom: var(--spacing-sm);
}
.range-tab {
  flex: 1;
  padding: var(--spacing-xs) var(--spacing-sm);
  font-size: var(--text-xs);
  font-weight: var(--font-medium);
  color: var(--color-text-secondary);
  background: transparent;
  border: none;
  border-radius: var(--radius-md);
  cursor: pointer;
  transition: all .2s ease;
}
.range-tab:hover {
  color: var(--color-text);
}
.range-tab.active {
  color: var(--color-primary);
  background: var(--color-primary-bg);
}
.preset-options {
  display: flex;
  flex-wrap: wrap;
  gap: var(--spacing-xs);
}
.preset-btn {
  padding: var(--spacing-xs) var(--spacing-md);
  font-size: var(--text-xs);
  font-weight: var(--font-medium);
  color: var(--color-text-secondary);
  background: var(--color-card);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  cursor: pointer;
  transition: all .2s ease;
}
.preset-btn:hover {
  border-color: var(--color-primary);
  color: var(--color-primary);
}
.preset-btn.active {
  background: var(--color-primary);
  border-color: var(--color-primary);
  color: #fff;
}
.custom-range {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-sm);
}
.date-inputs {
  display: flex;
  align-items: center;
  gap: var(--spacing-xs);
}
.date-input {
  flex: 1;
  padding: var(--spacing-xs) var(--spacing-sm);
  font-size: var(--text-xs);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  background: var(--color-card);
  color: var(--color-text);
}
.date-input:focus {
  outline: none;
  border-color: var(--color-primary);
}
.date-separator {
  font-size: var(--text-xs);
  color: var(--color-text-secondary);
  flex-shrink: 0;
}
.apply-btn {
  padding: var(--spacing-xs) var(--spacing-md);
  font-size: var(--text-sm);
  font-weight: var(--font-medium);
  color: #fff;
  background: var(--color-primary);
  border: none;
  border-radius: var(--radius-md);
  cursor: pointer;
  transition: all .2s ease;
}
.apply-btn:hover {
  background: var(--color-primary-dark);
}
.chart-container {
  background: var(--color-card);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  padding: var(--spacing-md);
}
.chart-loading {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: var(--spacing-2xl);
}
.chart-empty {
  text-align: center;
  padding: var(--spacing-2xl);
  color: var(--color-text-secondary);
}
.chart-summary {
  display: flex;
  flex-wrap: wrap;
  gap: var(--spacing-md);
  margin-bottom: var(--spacing-md);
  padding-bottom: var(--spacing-md);
  border-bottom: 1px solid var(--color-border);
}
.summary-item {
  display: flex;
  flex-direction: column;
  gap: 2px;
}
.summary-label {
  font-size: var(--text-xs);
  color: var(--color-text-secondary);
}
.summary-value {
  font-size: var(--text-sm);
  font-weight: var(--font-semibold);
}
.summary-value.highlight {
  color: var(--color-primary);
  font-size: var(--text-lg);
}
.chart-wrapper {
  position: relative;
  height: 180px;
  margin-bottom: var(--spacing-sm);
}
.line-chart {
  position: absolute;
  inset: 0 0 0 32px;
  width: calc(100% - 32px);
  height: 100%;
}
.grid-line {
  stroke: var(--color-border);
  stroke-width: .5;
  stroke-dasharray: 2 2;
}
.chart-area {
  fill: var(--color-primary);
  fill-opacity: .1;
}
.chart-line {
  fill: none;
  stroke: var(--color-primary);
  stroke-width: 1.5;
  stroke-linecap: round;
  stroke-linejoin: round;
}
.chart-point {
  fill: var(--color-primary);
}
.y-axis {
  position: absolute;
  left: 0;
  top: 0;
  bottom: 0;
  width: 28px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  font-size: 10px;
  color: var(--color-text-placeholder);
  text-align: right;
  padding: 2px 0;
}
.x-axis {
  display: flex;
  justify-content: space-between;
  padding-left: 32px;
  font-size: 10px;
  color: var(--color-text-placeholder);
}
.data-list {
  margin-top: var(--spacing-md);
  padding-top: var(--spacing-md);
  border-top: 1px solid var(--color-border);
  max-height: 200px;
  overflow-y: auto;
}
.data-list-header {
  display: flex;
  justify-content: space-between;
  padding: var(--spacing-xs) 0;
  font-size: var(--text-xs);
  font-weight: var(--font-medium);
  color: var(--color-text-secondary);
  border-bottom: 1px solid var(--color-border);
}
.data-list-item {
  display: flex;
  justify-content: space-between;
  padding: var(--spacing-xs) 0;
  font-size: var(--text-sm);
  border-bottom: 1px solid var(--color-border);
}
.data-list-item:last-child {
  border-bottom: none;
}
.data-date {
  color: var(--color-text-secondary);
}
.data-count {
  font-weight: var(--font-medium);
  color: var(--color-primary);
}
/* ── 媒体查询 @media ── */
@media (min-width: 768px) {
  .overview-grid {
    grid-template-columns: repeat(4, 1fr);
  }
  .custom-range {
    flex-direction: row;
    align-items: center;
  }
  .date-inputs {
    flex: 1;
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
  .page-title {
    font-size: var(--text-2xl);
  }
  .page-subtitle {
    font-size: var(--text-base);
  }
  .section-title {
    font-size: var(--text-lg);
  }
  .overview-value {
    font-size: var(--text-2xl);
  }
  .overview-label {
    font-size: var(--text-sm);
  }
  .chart-wrapper {
    height: 240px;
  }
  .range-tab,
  .preset-btn,
  .date-input {
    font-size: var(--text-sm);
  }
}
</style>
