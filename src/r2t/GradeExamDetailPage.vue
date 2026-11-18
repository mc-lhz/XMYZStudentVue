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

<style scoped src="@/styles/pages/GradeExamDetailPage.css"></style>
