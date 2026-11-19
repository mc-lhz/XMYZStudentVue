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
              <div v-if="refVal3.length === 0" class="empty-state"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2"></path><rect x="9" y="3" width="6" height="4" rx="1"></rect><line x1="9" y1="12" x2="15" y2="12"></line><line x1="9" y1="16" x2="13" y2="16"></line></svg><p>暂无考试记录</p></div>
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
              <div class="bind-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><line x1="19" y1="8" x2="19" y2="14"></line><line x1="22" y1="11" x2="16" y2="11"></line></svg></div><h2 class="bind-title">绑定好分数账号</h2><p class="bind-desc">绑定后可以查看你的考试成绩和排名</p>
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
              <div class="bind-tips"><div class="tips-header"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line></svg><span>温馨提示</span></div><ul class="tips-list"><li>好分数账号是厦门一中平时考试时使用的第三方平台，账号所有权均属于好分数。</li><li>你无法在这里修改好分数密码，如果遗忘了账号密码，请前往<strong>好分数官方 App</strong> 处理。</li><li>如果提示&amp;quot;密码过于简单&amp;quot;，也请前往好分数 App 进行更改。</li><li>好分数账号仅用于查分，只有拥有<strong>好分数会员</strong>的账号可以查看排名。</li><li>我们无法从好分数会员中获得任何收益，好分数与我们没有任何关系。</li></ul></div>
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

<style scoped>
/*!
 * Smart-restored (UTF-8 decoded) CSS — annotated
 * Source : assets/GradePage-2gVFGkIW.css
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
  animation: spin-40a4fe53 .8s linear infinite;
  margin-bottom: var(--spacing-md);
}
/* ── 动画关键帧 @keyframes ── */
@keyframes spin-40a4fe53 {
  to {
    transform: rotate(360deg);
  }
}
.page-header-section {
  display: none;
  margin-bottom: var(--spacing-lg);
}
.page-title {
  font-size: var(--text-xl);
  font-weight: var(--font-bold);
  margin-bottom: var(--spacing-xs);
}
.page-desc {
  font-size: var(--text-sm);
  color: var(--color-text-secondary);
}
.bind-section {
  margin-bottom: var(--spacing-lg);
}
.bind-card {
  background: var(--color-card);
  border-radius: var(--radius-xl);
  padding: var(--spacing-xl);
  text-align: center;
}
.bind-icon {
  width: 64px;
  height: 64px;
  margin: 0 auto var(--spacing-md);
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--color-primary-bg);
  color: var(--color-primary);
  border-radius: var(--radius-full);
}
.bind-icon svg {
  width: 32px;
  height: 32px;
}
.bind-title {
  font-size: var(--text-lg);
  font-weight: var(--font-bold);
  margin-bottom: var(--spacing-xs);
}
.bind-desc {
  font-size: var(--text-sm);
  color: var(--color-text-secondary);
  margin-bottom: var(--spacing-lg);
}
.bind-error {
  padding: var(--spacing-sm) var(--spacing-md);
  background: var(--color-error-bg);
  color: var(--color-error);
  font-size: var(--text-sm);
  border-radius: var(--radius-md);
  margin-bottom: var(--spacing-md);
  text-align: left;
}
.bind-form {
  text-align: left;
  max-width: 360px;
  margin: 0 auto;
}
.form-group {
  margin-bottom: var(--spacing-md);
}
.form-label {
  display: block;
  font-size: var(--text-sm);
  font-weight: var(--font-medium);
  color: var(--color-text);
  margin-bottom: var(--spacing-xs);
}
.form-input {
  width: 100%;
  padding: var(--spacing-sm) var(--spacing-md);
  font-size: var(--text-base);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  background: var(--color-bg);
  color: var(--color-text);
  transition: all var(--transition-fast);
}
.form-input:focus {
  outline: none;
  border-color: var(--color-primary);
  box-shadow: 0 0 0 3px var(--color-primary-bg);
}
.form-input:disabled {
  opacity: .6;
  cursor: not-allowed;
}
.form-input::placeholder {
  color: var(--color-text-placeholder);
}
.role-options {
  display: flex;
  gap: var(--spacing-sm);
}
.role-btn {
  flex: 1;
  padding: var(--spacing-sm);
  font-size: var(--text-sm);
  font-weight: var(--font-medium);
  color: var(--color-text-secondary);
  background: var(--color-bg);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  cursor: pointer;
  transition: all var(--transition-fast);
}
.role-btn:hover:not(:disabled) {
  border-color: var(--color-primary);
  color: var(--color-primary);
}
.role-btn.active {
  background: var(--color-primary);
  border-color: var(--color-primary);
  color: #fff;
}
.role-btn.active:hover:not(:disabled) {
  border-color: var(--color-primary);
  color: #fff;
}
.role-btn:disabled {
  opacity: .6;
  cursor: not-allowed;
}
.bind-submit-btn {
  width: 100%;
  margin-top: var(--spacing-sm);
  padding: var(--spacing-md) var(--spacing-lg);
  background: var(--color-primary);
  color: #fff;
  border: none;
  border-radius: var(--radius-md);
  font-size: var(--text-base);
  font-weight: var(--font-medium);
  cursor: pointer;
  transition: all var(--transition-fast);
}
.bind-submit-btn:hover:not(:disabled) {
  background: var(--color-primary-dark);
}
.bind-submit-btn:disabled {
  opacity: .6;
  cursor: not-allowed;
}
.bind-tips {
  margin-top: var(--spacing-xl);
  padding: var(--spacing-md);
  background: var(--color-bg);
  border-radius: var(--radius-lg);
  text-align: left;
}
.tips-header {
  display: flex;
  align-items: center;
  gap: var(--spacing-xs);
  font-size: var(--text-sm);
  font-weight: var(--font-semibold);
  color: var(--color-text-secondary);
  margin-bottom: var(--spacing-sm);
}
.tips-header svg {
  width: 16px;
  height: 16px;
  color: var(--color-info);
}
.tips-list {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: var(--spacing-xs);
}
.tips-list li {
  font-size: var(--text-xs);
  color: var(--color-text-secondary);
  line-height: 1.6;
  padding-left: var(--spacing-md);
  position: relative;
}
.tips-list li:before {
  content: "\2022";
  position: absolute;
  left: 0;
  color: var(--color-text-placeholder);
}
.tips-list li strong {
  color: var(--color-text);
  font-weight: var(--font-medium);
}
.binding-info-section {
  margin-bottom: var(--spacing-lg);
}
.binding-info-card {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: var(--spacing-md);
  background: var(--color-card);
  border-radius: var(--radius-lg);
}
.binding-info-left {
  display: flex;
  align-items: center;
  gap: var(--spacing-sm);
}
.binding-icon {
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--color-success-bg);
  color: var(--color-success);
  border-radius: var(--radius-full);
  flex-shrink: 0;
}
.binding-icon svg {
  width: 20px;
  height: 20px;
}
.binding-text {
  display: flex;
  flex-direction: column;
  gap: 2px;
}
.binding-label {
  font-size: var(--text-xs);
  color: var(--color-text-secondary);
}
.binding-account {
  font-size: var(--text-sm);
  font-weight: var(--font-medium);
}
.unbind-btn {
  padding: var(--spacing-xs) var(--spacing-md);
  font-size: var(--text-sm);
  color: var(--color-text-secondary);
  background: transparent;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  cursor: pointer;
  transition: all var(--transition-fast);
}
.unbind-btn:hover {
  border-color: var(--color-error);
  color: var(--color-error);
  background: #ef44441a;
}
.exam-list-section {
  margin-bottom: var(--spacing-lg);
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
.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: var(--spacing-2xl);
  background: var(--color-card);
  border-radius: var(--radius-lg);
  color: var(--color-text-secondary);
}
.empty-state svg {
  width: 48px;
  height: 48px;
  margin-bottom: var(--spacing-sm);
  opacity: .5;
}
.empty-state p {
  font-size: var(--text-sm);
}
.exam-list {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-sm);
}
.exam-card {
  position: relative;
  background: var(--color-card);
  border-radius: var(--radius-lg);
  padding: var(--spacing-md);
  cursor: pointer;
  transition: all var(--transition-fast);
  overflow: hidden;
}
.exam-card:hover {
  transform: translateY(-2px);
  box-shadow: var(--shadow-md);
}
.exam-card:active {
  transform: scale(.98);
}
.exam-main {
  margin-bottom: var(--spacing-sm);
}
.exam-header {
  display: flex;
  align-items: center;
  gap: var(--spacing-sm);
  margin-bottom: 4px;
}
.exam-name {
  font-size: var(--text-base);
  font-weight: var(--font-semibold);
  flex: 1;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.exam-type {
  font-size: var(--text-xs);
  font-weight: var(--font-medium);
  color: var(--color-primary);
  background: var(--color-primary-bg);
  padding: 2px 8px;
  border-radius: var(--radius-full);
  flex-shrink: 0;
}
.exam-time {
  font-size: var(--text-xs);
  color: var(--color-text-secondary);
}
.exam-stats {
  display: flex;
  align-items: center;
  gap: var(--spacing-md);
  margin-bottom: var(--spacing-sm);
}
.stat-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  min-width: 60px;
}
.stat-item.score {
  flex-direction: row;
  gap: 2px;
  align-items: baseline;
}
.stat-value {
  font-size: var(--text-lg);
  font-weight: var(--font-bold);
  color: var(--color-text);
}
.stat-item.score .stat-value {
  font-size: var(--text-xl);
  color: var(--color-primary);
}
.stat-label {
  font-size: var(--text-xs);
  color: var(--color-text-secondary);
}
.stat-divider {
  width: 1px;
  height: 24px;
  background: var(--color-border);
}
.exam-progress {
  height: 4px;
  background: var(--color-border);
  border-radius: var(--radius-full);
  overflow: hidden;
}
.progress-bar {
  height: 100%;
  background:
    linear-gradient(
      90deg,
      var(--color-primary),
      var(--color-secondary));
  border-radius: var(--radius-full);
  transition: width var(--transition-normal);
}
.exam-arrow {
  position: absolute;
  right: var(--spacing-md);
  top: 50%;
  transform: translateY(-50%);
  width: 20px;
  height: 20px;
  color: var(--color-text-placeholder);
}
.load-more-btn {
  display: block;
  width: 100%;
  padding: var(--spacing-sm);
  font-size: var(--text-sm);
  color: var(--color-primary);
  background: var(--color-primary-bg);
  border: none;
  border-radius: var(--radius-md);
  cursor: pointer;
  transition: all var(--transition-fast);
  margin-top: var(--spacing-sm);
}
.load-more-btn:hover:not(:disabled) {
  background: var(--color-primary);
  color: #fff;
}
.load-more-btn:disabled {
  opacity: .6;
  cursor: not-allowed;
}
.modal-overlay {
  position: fixed;
  inset: 0;
  background: #00000080;
  -webkit-backdrop-filter: blur(4px);
  backdrop-filter: blur(4px);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  padding: var(--spacing-md);
}
.modal-content {
  background: var(--color-card);
  border-radius: var(--radius-xl);
  padding: var(--spacing-xl);
  max-width: 320px;
  width: 100%;
  text-align: center;
  box-shadow: var(--shadow-xl);
}
.modal-title {
  font-size: var(--text-lg);
  font-weight: var(--font-bold);
  margin-bottom: var(--spacing-sm);
}
.modal-message {
  font-size: var(--text-sm);
  color: var(--color-text-secondary);
  margin-bottom: var(--spacing-lg);
  line-height: 1.5;
}
.modal-actions {
  display: flex;
  gap: var(--spacing-sm);
}
.modal-btn {
  flex: 1;
  padding: var(--spacing-sm) var(--spacing-md);
  border-radius: var(--radius-md);
  font-size: var(--text-sm);
  font-weight: var(--font-medium);
  cursor: pointer;
  transition: all var(--transition-fast);
}
.modal-btn:disabled {
  opacity: .6;
  cursor: not-allowed;
}
.modal-btn.cancel {
  background: var(--color-border);
  border: none;
  color: var(--color-text);
}
.modal-btn.cancel:hover:not(:disabled) {
  background: var(--color-text-placeholder);
}
.modal-btn.confirm {
  background: var(--color-error);
  border: none;
  color: #fff;
}
.modal-btn.confirm:hover:not(:disabled) {
  background: #dc2626;
}
.modal-fade-enter-active,
.modal-fade-leave-active {
  transition: opacity var(--transition-normal);
}
.modal-fade-enter-from,
.modal-fade-leave-to {
  opacity: 0;
}
.modal-scale-enter-active,
.modal-scale-leave-active {
  transition: all var(--transition-normal);
}
.modal-scale-enter-from,
.modal-scale-leave-to {
  opacity: 0;
  transform: scale(.9);
}
/* ── 媒体查询 @media ── */
@media (min-width: 1024px) {
  .breadcrumb-wrapper,
  .page-header-section {
    display: block;
  }
  .page-content {
    padding: var(--spacing-xl);
  }
  .content-container {
    max-width: 900px;
  }
  .page-title {
    font-size: var(--text-2xl);
  }
  .bind-card {
    padding: var(--spacing-2xl);
  }
  .exam-card {
    padding: var(--spacing-lg);
  }
  .exam-stats {
    gap: var(--spacing-xl);
  }
}
</style>
