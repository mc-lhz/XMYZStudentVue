import { onMounted, ref, useRouter, useToast, useUserStore, watch } from "@/shared/runtime";
<script setup>
import { PageBreadcrumb } from "@/components/PageBreadcrumb.vue";
import { PageFooter } from "@/components/PageFooter.vue";
import { PageHeader } from "@/components/PageHeader.vue";
import { bindGrade } from "@/api/grade";
import { getGradeExams } from "@/api/grade";
import { getGradeStatus } from "@/api/grade";
import { getGradeTypeName } from "@/api/grade";


import { unbindGrade } from "@/api/grade";





const Wa = 10;
const useRouter1 = useRouter();
const useUserStore1 = useUserStore();
const useToast1 = useToast();
const refVal = ref(true);
const refVal2 = ref(null);
const refVal3 = ref([]);
const refVal4 = ref(1);
const refVal5 = ref(0);
const refVal6 = ref(false);
const refVal7 = ref({
    account: "",
    password: "",
    roleType: 1
});
const refVal8 = ref(false);
const refVal9 = ref("");
const refVal10 = ref(false);
const refVal11 = ref(false);
async function zz1(zz2 = false) {
    if (zz2) {
        refVal6.value = true;
    }
    try {
        const val2 = zz2 ? refVal4.value + 1 : 1;
        const val3 = await getGradeExams(val2, Wa);
        if (val3.data.code === 200) {
            if (zz2) {
                refVal3.value = [
                    ...refVal3.value,
                    ...val3.data.data.list
                ];
                refVal4.value = val2;
            } else {
                refVal3.value = val3.data.data.list;
                refVal4.value = 1;
            }
            refVal5.value = val3.data.data.totalCount;
        } else {
            useToast1.error(val3.data.message || "获取考试列表失败");
        }
    } catch  {
        useToast1.error("网络错误，请稍后重试");
    } finally{
        refVal6.value = false;
    }
}
async function zz3() {
    if (!refVal7.value.account.trim()) {
        refVal9.value = "请输入账号";
        return;
    }
    if (!refVal7.value.password.trim()) {
        refVal9.value = "请输入密码";
        return;
    }
    refVal8.value = true;
    refVal9.value = "";
    try {
        const val1 = await bindGrade({
            account: refVal7.value.account.trim(),
            password: refVal7.value.password,
            roleType: refVal7.value.roleType
        });
        if (val1.data.code === 200) {
            useToast1.success("绑定成功");
            refVal2.value = val1.data.data;
            await zz1();
        } else {
            refVal9.value = val1.data.message || "绑定失败";
        }
    } catch  {
        refVal9.value = "网络错误，请稍后重试";
    } finally{
        refVal8.value = false;
    }
}
function zz4() {
    refVal10.value = true;
}
async function zz5() {
    refVal11.value = true;
    try {
        const val1 = await unbindGrade();
        if (val1.data.code === 200) {
            useToast1.success("解绑成功");
            refVal2.value = {
                bound: false,
                account: null,
                name: null,
                studentId: null,
                roleType: null,
                bindTime: null
            };
            refVal3.value = [];
            refVal10.value = false;
            refVal7.value = {
                account: "",
                password: "",
                roleType: 1
            };
        } else {
            useToast1.error(val1.data.message || "解绑失败");
        }
    } catch  {
        useToast1.error("网络错误，请稍后重试");
    } finally{
        refVal11.value = false;
    }
}
function zz6() {
    refVal10.value = false;
}
function zz7(examId) {
    useRouter1.push(`/grade/${examId}`);
}
function zz8(time) {
    return new Date(time).toLocaleDateString("zh-CN", {
        year: "numeric",
        month: "long",
        day: "numeric"
    });
}
function zz9(score, manfen) {
    return Math.round(score / manfen * 100);
}
function zz10() {
    return refVal3.value.length < refVal5.value;
}
async function zz0() {
    try {
        const val1 = await getGradeStatus();
        if (val1.data.code === 200) {
            refVal2.value = val1.data.data;
            if (refVal2.value?.bound) {
                await zz1();
            }
        } else {
            useToast1.error(val1.data.message || "获取绑定状态失败");
        }
    } catch  {
        useToast1.error("网络错误，请稍后重试");
    } finally{
        refVal.value = false;
    }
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
    <PageHeader back-to="/" />
    <main class="page-content">
      <div class="content-container">
        <div class="breadcrumb-wrapper">
          <PageBreadcrumb />
        </div>
        <div v-if="refVal" class="loading-container">
          <div class="loading-spinner" />
          <p>加载中...</p>
        </div>
        <template v-else>
          <div class="page-header-section">
            <h1 class="page-title">分数查询</h1>
            <p class="page-desc">查看你的好分数考试成绩</p>
          </div>
          <template v-if="refVal2?.bound">
            <section class="binding-info-section">
              <div class="binding-info-card">
                <div class="binding-info-left">
                  <div class="binding-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                      <polyline points="22 4 12 14.01 9 11.01" />
                    </svg>
                  </div>
                  <div class="binding-text">
                    <span class="binding-label">已绑定账号</span>
                    <span class="binding-account">{{ refVal2.account }}</span>
                  </div>
                </div>
                <button class="unbind-btn" @click="zz4"> 解绑 </button>
              </div>
            </section>
            <section class="exam-list-section">
              <h2 class="section-title">考试记录</h2>
              <div v-if="refVal3.length === 0" class="empty-state"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" data-v-40a4fe53><path d="M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2" data-v-40a4fe53></path><rect x="9" y="3" width="6" height="4" rx="1" data-v-40a4fe53></rect><line x1="9" y1="12" x2="15" y2="12" data-v-40a4fe53></line><line x1="9" y1="16" x2="13" y2="16" data-v-40a4fe53></line></svg><p data-v-40a4fe53>暂无考试记录</p></div>
              <div v-else class="exam-list">
                <div v-for="item in refVal3" :key="item.examId" class="exam-card" @click="zz7(item.examId)">
                  <div class="exam-main">
                    <div class="exam-header">
                      <h3 class="exam-name">{{ item.name }}</h3>
                      <span class="exam-type">{{ getGradeTypeName(item.type) }}</span>
                    </div>
                    <div class="exam-time">{{ zz8(item.time) }}</div>
                  </div>
                  <div class="exam-stats">
                    <div class="stat-item score">
                      <span class="stat-value">{{ item.score }}</span>
                      <span class="stat-label">/ {{ item.manfen }}</span>
                    </div>
                    <div class="stat-divider" />
                    <div class="stat-item">
                      <span class="stat-value">{{ item.classRank }}</span>
                      <span class="stat-label">班级名次</span>
                    </div>
                    <div class="stat-divider" />
                    <div class="stat-item">
                      <span class="stat-value">{{ item.gradeRank }}</span>
                      <span class="stat-label">年级名次</span>
                    </div>
                  </div>
                  <div class="exam-progress">
                    <div class="progress-bar" :style="{ width: `${zz9(item.score, item.manfen)}%` }" />
                  </div>
                  <svg class="exam-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <polyline points="9 18 15 12 9 6" />
                  </svg>
                </div>
                <button v-if="zz10()" class="load-more-btn" :disabled="refVal6" @click="zz1(true)">{{ refVal6 ? "加载中..." : `加载更多 (${refVal5 - refVal3.length}条)` }}</button>
              </div>
            </section>
          </template>
          <section v-else class="bind-section">
            <div class="bind-card">
              <div class="bind-icon" data-v-40a4fe53><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" data-v-40a4fe53><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" data-v-40a4fe53></path><circle cx="9" cy="7" r="4" data-v-40a4fe53></circle><line x1="19" y1="8" x2="19" y2="14" data-v-40a4fe53></line><line x1="22" y1="11" x2="16" y2="11" data-v-40a4fe53></line></svg></div><h2 class="bind-title" data-v-40a4fe53>绑定好分数账号</h2><p class="bind-desc" data-v-40a4fe53>绑定后可以查看你的考试成绩和排名</p>
              <div v-if="refVal9" class="bind-error">{{ refVal9 }}</div>
              <form class="bind-form" @submit.prevent="zz3">
                <div class="form-group">
                  <label class="form-label">账号（手机号）</label>
                  <input type="text" class="form-input" placeholder="请输入好分数账号" :disabled="refVal8" v-model="refVal7.account" />
                </div>
                <div class="form-group">
                  <label class="form-label">密码</label>
                  <input type="password" class="form-input" placeholder="请输入好分数密码" :disabled="refVal8" v-model="refVal7.password" />
                </div>
                <div class="form-group">
                  <label class="form-label">角色</label>
                  <div class="role-options">
                    <button type="button" class="role-btn" :class="{ active: refVal7.roleType === 1 }" :disabled="refVal8" @click="refVal7.roleType = 1"> 学生 </button>
                    <button type="button" class="role-btn" :class="{ active: refVal7.roleType === 2 }" :disabled="refVal8" @click="refVal7.roleType = 2"> 家长 </button>
                  </div>
                </div>
                <button type="submit" class="bind-submit-btn" :disabled="refVal8">{{ refVal8 ? "绑定中..." : "绑定账号" }}</button>
              </form>
              <div class="bind-tips" data-v-40a4fe53><div class="tips-header" data-v-40a4fe53><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" data-v-40a4fe53><circle cx="12" cy="12" r="10" data-v-40a4fe53></circle><line x1="12" y1="16" x2="12" y2="12" data-v-40a4fe53></line><line x1="12" y1="8" x2="12.01" y2="8" data-v-40a4fe53></line></svg><span data-v-40a4fe53>温馨提示</span></div><ul class="tips-list" data-v-40a4fe53><li data-v-40a4fe53>好分数账号是厦门一中平时考试时使用的第三方平台，账号所有权均属于好分数。</li><li data-v-40a4fe53>你无法在这里修改好分数密码，如果遗忘了账号密码，请前往<strong data-v-40a4fe53>好分数官方 App</strong> 处理。</li><li data-v-40a4fe53>如果提示&amp;quot;密码过于简单&amp;quot;，也请前往好分数 App 进行更改。</li><li data-v-40a4fe53>好分数账号仅用于查分，只有拥有<strong data-v-40a4fe53>好分数会员</strong>的账号可以查看排名。</li><li data-v-40a4fe53>我们无法从好分数会员中获得任何收益，好分数与我们没有任何关系。</li></ul></div>
            </div>
          </section>
        </template>
      </div>
    </main>
    <PageFooter />
    <Transition name="modal-fade">
      <template v-slot:default>
        <div v-if="refVal10" class="modal-overlay" @click="zz6">
          <Transition name="modal-scale">
            <template v-slot:default>
              <div v-if="refVal10" class="modal-content" @click.stop>
                <h3 class="modal-title">确认解绑</h3>
                <p class="modal-message"> 确定要解绑好分数账号吗？解绑后需要重新绑定才能查看成绩。 </p>
                <div class="modal-actions">
                  <button class="modal-btn cancel" @click="zz6" :disabled="refVal11">取消</button>
                  <button class="modal-btn confirm" @click="zz5" :disabled="refVal11">{{ refVal11 ? "解绑中..." : "确定" }}</button>
                </div>
              </div>
            </template>
          </Transition>
        </div>
      </template>
    </Transition>
  </div>
</template>

<style scoped src="@/styles/pages/GradePage.css"></style>
