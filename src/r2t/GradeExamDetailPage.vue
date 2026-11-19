import { withDirectives, inject, onMounted, ref, useRouter, useToast, useUserStore, watch } from "@/shared/runtime";
<script setup>
import { PageBreadcrumb } from "@/components/PageBreadcrumb.vue";
import { PageFooter } from "@/components/PageFooter.vue";
import { PageHeader } from "@/components/PageHeader.vue";

import { getGradeExamsById } from "@/api/grade";
import { getGradeTypeName } from "@/api/grade";







const val2 = inject();
const useRouter1 = useRouter();
const useUserStore1 = useUserStore();
const useToast1 = useToast();
const val3 = applyDirectives(()=>Number(val2.params.examId));
const refVal = ref(true);
const refVal2 = ref(null);
async function zz0() {
    try {
        const val1 = await getGradeExamsById(val3.value);
        if (val1.data.code === 200) {
            refVal2.value = val1.data.data;
        } else {
            useToast1.error(val1.data.message || "获取考试详情失败");
            useRouter1.push("/grade");
        }
    } catch  {
        useToast1.error("网络错误，请稍后重试");
        useRouter1.push("/grade");
    } finally{
        refVal.value = false;
    }
}
function zz1(time) {
    return new Date(time).toLocaleDateString("zh-CN", {
        year: "numeric",
        month: "long",
        day: "numeric"
    });
}
function zz2(score, manfen) {
    return Math.round(score / manfen * 100);
}
function zz3(val1) {
    if (val1 >= 85) {
        return "var(--color-success)";
    }
    if (val1 >= 70) {
        return "var(--color-primary)";
    }
    if (val1 >= 60) {
        return "var(--color-warning)";
    }
    return "var(--color-error)";
}
watch(()=>useUserStore1.isLoggedIn, (val1)=>{
    if (val1) {
        zz0();
    }
});
onMounted(()=>{
    if (!useUserStore1.isLoggedIn) {
        useUserStore1.openLoginModal("请先登录以查看成绩");
        useRouter1.push("/");
        return;
    }
    zz0();
});
</script>

<template>
  <div class="page-container">
    <PageHeader back-to="/grade" />
    <main class="page-content">
      <div class="content-container">
        <div class="breadcrumb-wrapper">
          <PageBreadcrumb />
        </div>
        <div v-if="refVal" class="loading-container">
          <div class="loading-spinner" />
          <p>加载中...</p>
        </div>
        <template v-else-if="refVal2">
          <section class="exam-header-section">
            <div class="exam-header-card">
              <div class="exam-title-row">
                <h1 class="exam-title">{{ refVal2.name }}</h1>
                <span class="exam-type">{{ getGradeTypeName(refVal2.type) }}</span>
              </div>
              <p class="exam-time">{{ zz1(refVal2.time) }}</p>
              <div class="total-score">
                <div class="score-main">
                  <span class="score-value">{{ refVal2.score }}</span>
                  <span class="score-divider">/</span>
                  <span class="score-full">{{ refVal2.manfen }}</span>
                </div>
                <div class="score-rate" :style="{ color: zz3(zz2(refVal2.score, refVal2.manfen)) }">{{ zz2(refVal2.score, refVal2.manfen) }}% </div>
              </div>
              <div class="score-progress">
                <div class="progress-bar" :style="{ width: `${zz2(refVal2.score, refVal2.manfen)}%`, background: zz3(zz2(refVal2.score, refVal2.manfen)) }" />
              </div>
            </div>
          </section>
          <section class="rank-section">
            <h2 class="section-title">排名信息</h2>
            <div class="rank-cards">
              <div class="rank-card">
                <div class="rank-header">
                  <span class="rank-label">班级排名</span>
                  <span class="rank-total">共 {{ refVal2.rankInfo.classStuNum }} 人</span>
                </div>
                <div class="rank-value">{{ refVal2.rankInfo.classRank }}</div>
                <div class="rank-defeat">
                   超越 
                  <span class="defeat-value">{{ refVal2.rankInfo.classDefeatRatio }}%</span>
                   同学 
                </div>
              </div>
              <div class="rank-card">
                <div class="rank-header">
                  <span class="rank-label">年级排名</span>
                  <span class="rank-total">共 {{ refVal2.rankInfo.gradeStuNum }} 人</span>
                </div>
                <div class="rank-value">{{ refVal2.rankInfo.gradeRank }}</div>
                <div class="rank-defeat">
                   超越 
                  <span class="defeat-value">{{ refVal2.rankInfo.gradeDefeatRatio }}%</span>
                   同学 
                </div>
              </div>
            </div>
          </section>
          <section v-if="refVal2.compareInfo" class="compare-section">
            <h2 class="section-title">成绩对比</h2>
            <div class="compare-card">
              <div class="compare-row">
                <span class="compare-label">班级最高分</span>
                <span class="compare-value">{{ refVal2.compareInfo.classHighest ?? "-" }}</span>
              </div>
              <div class="compare-row">
                <span class="compare-label">班级平均分</span>
                <span class="compare-value">{{ refVal2.compareInfo.classAvg ?? "-" }}</span>
              </div>
              <div class="compare-divider" />
              <div class="compare-row">
                <span class="compare-label">年级最高分</span>
                <span class="compare-value">{{ refVal2.compareInfo.gradeHighest ?? "-" }}</span>
              </div>
              <div class="compare-row">
                <span class="compare-label">年级平均分</span>
                <span class="compare-value">{{ refVal2.compareInfo.gradeAvg ?? "-" }}</span>
              </div>
            </div>
          </section>
          <section class="subjects-section">
            <h2 class="section-title">科目成绩</h2>
            <div class="subjects-list">
              <div v-for="item in refVal2.subjects" :key="item.paperId" class="subject-card">
                <div class="subject-info">
                  <span class="subject-name">{{ item.subject }}</span>
                  <span class="subject-score">
                    <span class="subject-score-value">{{ item.score }}</span>
                    <span class="subject-score-full">/ {{ item.manfen }}</span>
                  </span>
                </div>
                <div class="subject-progress">
                  <div class="progress-bar" :style="{ width: `${zz2(item.score, item.manfen)}%`, background: zz3(zz2(item.score, item.manfen)) }" />
                </div>
                <div class="subject-rate" :style="{ color: zz3(zz2(item.score, item.manfen)) }">{{ zz2(item.score, item.manfen) }}% </div>
              </div>
            </div>
          </section>
        </template>
      </div>
    </main>
    <PageFooter />
  </div>
</template>

<style scoped>
/*!
 * Smart-restored (UTF-8 decoded) CSS — annotated
 * Source : assets/GradeExamDetailPage-Dv6LG-EZ.css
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
  animation: spin-f1259e7e .8s linear infinite;
  margin-bottom: var(--spacing-md);
}
/* ── 动画关键帧 @keyframes ── */
@keyframes spin-f1259e7e {
  to {
    transform: rotate(360deg);
  }
}
.section-title {
  font-size: var(--text-sm);
  font-weight: var(--font-semibold);
  color: var(--color-text-secondary);
  text-transform: uppercase;
  letter-spacing: .5px;
  margin-bottom: var(--spacing-md);
  padding: 0 var(--spacing-xs);
}
.exam-header-section {
  margin-bottom: var(--spacing-lg);
}
.exam-header-card {
  background:
    linear-gradient(
      135deg,
      var(--color-primary) 0%,
      var(--color-primary-dark) 100%);
  color: #fff;
  border-radius: var(--radius-xl);
  padding: var(--spacing-lg);
}
.exam-title-row {
  display: flex;
  align-items: center;
  gap: var(--spacing-sm);
  margin-bottom: var(--spacing-xs);
}
.exam-title {
  font-size: var(--text-lg);
  font-weight: var(--font-bold);
  flex: 1;
}
.exam-type {
  font-size: var(--text-xs);
  font-weight: var(--font-medium);
  background: #fff3;
  padding: 2px 8px;
  border-radius: var(--radius-full);
  flex-shrink: 0;
}
.exam-time {
  font-size: var(--text-sm);
  opacity: .9;
  margin-bottom: var(--spacing-lg);
}
.total-score {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  margin-bottom: var(--spacing-sm);
}
.score-main {
  display: flex;
  align-items: baseline;
  gap: 4px;
}
.score-value {
  font-size: var(--text-4xl);
  font-weight: var(--font-bold);
}
.score-divider,
.score-full {
  font-size: var(--text-xl);
  opacity: .7;
}
.score-rate {
  font-size: var(--text-2xl);
  font-weight: var(--font-bold);
  background: #fff3;
  padding: 4px 12px;
  border-radius: var(--radius-md);
}
.score-progress {
  height: 8px;
  background: #fff3;
  border-radius: var(--radius-full);
  overflow: hidden;
}
.score-progress .progress-bar {
  height: 100%;
  background: #fff;
  border-radius: var(--radius-full);
  transition: width var(--transition-normal);
}
.rank-section {
  margin-bottom: var(--spacing-lg);
}
.rank-cards {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: var(--spacing-sm);
}
.rank-card {
  background: var(--color-card);
  border-radius: var(--radius-lg);
  padding: var(--spacing-md);
  text-align: center;
}
.rank-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: var(--spacing-sm);
}
.rank-label {
  font-size: var(--text-sm);
  font-weight: var(--font-medium);
  color: var(--color-text-secondary);
}
.rank-total {
  font-size: var(--text-xs);
  color: var(--color-text-placeholder);
}
.rank-value {
  font-size: var(--text-3xl);
  font-weight: var(--font-bold);
  color: var(--color-primary);
  margin-bottom: var(--spacing-xs);
}
.rank-defeat {
  font-size: var(--text-xs);
  color: var(--color-text-secondary);
}
.defeat-value {
  font-weight: var(--font-semibold);
  color: var(--color-success);
}
.compare-section {
  margin-bottom: var(--spacing-lg);
}
.compare-card {
  background: var(--color-card);
  border-radius: var(--radius-lg);
  padding: var(--spacing-md);
}
.compare-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: var(--spacing-xs) 0;
}
.compare-label {
  font-size: var(--text-sm);
  color: var(--color-text-secondary);
}
.compare-value {
  font-size: var(--text-sm);
  font-weight: var(--font-semibold);
}
.compare-divider {
  height: 1px;
  background: var(--color-border);
  margin: var(--spacing-sm) 0;
}
.subjects-section {
  margin-bottom: var(--spacing-lg);
}
.subjects-list {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-sm);
}
.subject-card {
  background: var(--color-card);
  border-radius: var(--radius-lg);
  padding: var(--spacing-md);
}
.subject-info {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: var(--spacing-sm);
}
.subject-name {
  font-size: var(--text-base);
  font-weight: var(--font-semibold);
}
.subject-score {
  display: flex;
  align-items: baseline;
  gap: 2px;
}
.subject-score-value {
  font-size: var(--text-lg);
  font-weight: var(--font-bold);
}
.subject-score-full {
  font-size: var(--text-sm);
  color: var(--color-text-secondary);
}
.subject-progress {
  height: 6px;
  background: var(--color-border);
  border-radius: var(--radius-full);
  overflow: hidden;
  margin-bottom: var(--spacing-xs);
}
.subject-progress .progress-bar {
  height: 100%;
  border-radius: var(--radius-full);
  transition: width var(--transition-normal);
}
.subject-rate {
  font-size: var(--text-xs);
  font-weight: var(--font-semibold);
  text-align: right;
}
/* ── 媒体查询 @media ── */
@media (min-width: 1024px) {
  .breadcrumb-wrapper {
    display: block;
  }
  .page-content {
    padding: var(--spacing-xl);
  }
  .content-container {
    max-width: 900px;
  }
  .exam-header-card {
    padding: var(--spacing-xl);
  }
  .exam-title {
    font-size: var(--text-xl);
  }
  .score-value {
    font-size: var(--text-5xl);
  }
  .rank-cards {
    gap: var(--spacing-md);
  }
  .rank-card {
    padding: var(--spacing-lg);
  }
  .subjects-list {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: var(--spacing-md);
  }
}
</style>
