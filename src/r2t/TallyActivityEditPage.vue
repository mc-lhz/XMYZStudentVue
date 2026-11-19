import { withDirectives, inject, onMounted, ref, useRouter, useToast } from "@/shared/runtime";
<script setup>
import { PageBreadcrumb } from "@/components/PageBreadcrumb.vue";
import { PageFooter } from "@/components/PageFooter.vue";
import { PageHeader } from "@/components/PageHeader.vue";

import { createAdminTallyActivitiesCandidates } from "@/api/tally";
import { deleteAdminTallyCandidates } from "@/api/tally";
import { getAdminTallyActivitiesById } from "@/api/tally";



import { updateAdminTallyActivities } from "@/api/tally";
import { updateAdminTallyCandidates } from "@/api/tally";


const val2 = inject();
const useRouter1 = useRouter();
const useToast1 = useToast();
const val3 = applyDirectives(()=>Number(val2.params.id));
const refVal = ref(true);
const refVal2 = ref(null);
const val4 = applyDirectives(()=>[
        ...refVal2.value?.candidates || []
    ].sort((val1, val5)=>val1.displayOrder - val5.displayOrder));
const refVal3 = ref(false);
const refVal4 = ref("");
const refVal5 = ref(false);
const refVal6 = ref(false);
const refVal7 = ref(null);
const refVal8 = ref({
    number: "",
    name: "",
    displayOrder: 0
});
const refVal9 = ref(false);
function zz0(status) {
    switch(status){
        case 0:
            return "待开始";
        case 1:
            return "进行中";
        default:
            return "已结束";
    }
}
function zz1(status) {
    switch(status){
        case 0:
            return "pending";
        case 1:
            return "live";
        default:
            return "ended";
    }
}
async function zz2() {
    if (!val3.value || Number.isNaN(val3.value)) {
        useToast1.error("活动 ID 无效");
        return;
    }
    refVal.value = true;
    try {
        const val1 = await getAdminTallyActivitiesById(val3.value);
        if (val1.data.code === 200) {
            refVal2.value = val1.data.data;
        } else {
            useToast1.error(val1.data.message || "加载失败");
        }
    } catch (error) {
        useToast1.error(error?.message || "网络错误");
    } finally{
        refVal.value = false;
    }
}
function zz3() {
    refVal4.value = refVal2.value?.title || "";
    refVal3.value = true;
}
function zz4() {
    if (!refVal5.value) {
        refVal3.value = false;
    }
}
async function zz5() {
    const title = refVal4.value.trim();
    if (!title) {
        useToast1.warning("标题不能为空");
        return;
    }
    refVal5.value = true;
    try {
        const val5 = await updateAdminTallyActivities(val3.value, {
            title
        });
        if (val5.data.code === 200) {
            useToast1.success("已更新");
            refVal3.value = false;
            await zz2();
        } else {
            useToast1.error(val5.data.message || "更新失败");
        }
    } catch (error) {
        useToast1.error(error?.message || "网络错误");
    } finally{
        refVal5.value = false;
    }
}
async function onChange(val1) {
    if (!refVal2.value) {
        return;
    }
    const val1_target = val1.target;
    const status_1 = Number(val1_target.value);
    const status = refVal2.value.status;
    if (status_1 !== status) {
        try {
            const val8 = await updateAdminTallyActivities(val3.value, {
                status: status_1
            });
            if (val8.data.code === 200) {
                useToast1.success("状态已更新");
                await zz2();
            } else {
                useToast1.error(val8.data.message || "更新失败");
                val1_target.value = String(status);
            }
        } catch (error) {
            useToast1.error(error?.message || "网络错误");
            val1_target.value = String(status);
        }
    }
}
function zz7() {
    refVal7.value = null;
    const val1 = val4.value.reduce((acc, item)=>Math.max(acc, item.displayOrder), 0);
    refVal8.value = {
        number: "",
        name: "",
        displayOrder: val1 + 1
    };
    refVal6.value = true;
}
function zz8(val1) {
    refVal7.value = val1.id;
    refVal8.value = {
        number: val1.number,
        name: val1.name,
        displayOrder: val1.displayOrder
    };
    refVal6.value = true;
}
function zz9() {
    if (!refVal9.value) {
        refVal6.value = false;
    }
}
async function zz10() {
    const number = refVal8.value.number.trim();
    const val5 = refVal8.value.name.trim();
    const displayOrder = Number(refVal8.value.displayOrder) || 0;
    if (!number) {
        useToast1.warning("请输入编号");
        return;
    }
    if (!val5) {
        useToast1.warning("请输入姓名");
        return;
    }
    refVal9.value = true;
    try {
        if (refVal7.value === null) {
            const val7 = await createAdminTallyActivitiesCandidates(val3.value, {
                number,
                name: val5,
                displayOrder
            });
            if (val7.data.code === 200) {
                useToast1.success("已添加");
                refVal6.value = false;
                await zz2();
            } else {
                useToast1.error(val7.data.message || "添加失败");
            }
        } else {
            const val7 = await updateAdminTallyCandidates(refVal7.value, {
                number,
                name: val5,
                displayOrder
            });
            if (val7.data.code === 200) {
                useToast1.success("已更新");
                refVal6.value = false;
                await zz2();
            } else {
                useToast1.error(val7.data.message || "更新失败");
            }
        }
    } catch (error) {
        useToast1.error(error?.message || "网络错误");
    } finally{
        refVal9.value = false;
    }
}
async function zz11(val1) {
    if (confirm(`确认删除候选人「${val1.number} · ${val1.name}」？
其历史唱票记录将一并删除。`)) {
        try {
            const val5 = await deleteAdminTallyCandidates(val1.id);
            if (val5.data.code === 200) {
                useToast1.success("已删除");
                await zz2();
            } else {
                useToast1.error(val5.data.message || "删除失败");
            }
        } catch (error) {
            useToast1.error(error?.message || "网络错误");
        }
    }
}
function zz12() {
    useRouter1.push(`/admin/tally/activities/${val3.value}/control`);
}
onMounted(zz2);
</script>

<template>
  <div class="page-container">
    <PageHeader back-to="/admin/tally" />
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
          <div class="page-header-section">
            <div class="header-main">
              <div class="header-text">
                <div class="title-row">
                  <h1 class="page-title">{{ refVal2.title }}</h1>
                  <span class="badge" :class="zz1(refVal2.status)">{{ zz0(refVal2.status) }}</span>
                </div>
                <p class="page-subtitle">配置候选人、调整状态</p>
              </div>
              <div class="header-actions">
                <button class="action-button secondary" @click="zz3">改名</button>
                <select class="status-select-lg" :value="refVal2.status" @change="onChange">
                  <option :value="0">待开始</option>
                  <option :value="1">进行中</option>
                  <option :value="2">已结束</option>
                </select>
                <button class="action-button primary" @click="zz12">进入唱票控制台</button>
              </div>
            </div>
          </div>
          <section class="candidates-section">
            <div class="section-head">
              <h2 class="section-title">候选人</h2>
              <button class="action-button primary" @click="zz7">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <line x1="12" y1="5" x2="12" y2="19" />
                  <line x1="5" y1="12" x2="19" y2="12" />
                </svg>
                 添加候选人 
              </button>
            </div>
            <div v-if="val4.length === 0" class="empty-mini">
              <p>暂无候选人，点击右上「添加候选人」</p>
            </div>
            <div v-else class="table-wrapper">
              <table class="data-table">
                <thead>
                  <tr>
                    <th class="col-num">编号</th>
                    <th>姓名</th>
                    <th class="col-order">显示顺序</th>
                    <th class="col-votes">当前票数</th>
                    <th class="col-actions">操作</th>
                  </tr>
                </thead>
                <tbody>
                  <tr v-for="item in val4" :key="item.id">
                    <td class="cell-num">{{ item.number }}</td>
                    <td class="cell-name">{{ item.name }}</td>
                    <td>{{ item.displayOrder }}</td>
                    <td class="cell-votes">{{ item.voteCount }}</td>
                    <td>
                      <div class="row-actions">
                        <button class="act-btn" @click="zz8(item)">编辑</button>
                        <button class="act-btn danger" @click="zz11(item)">删除</button>
                      </div>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>
          <div class="back-link-wrap">
            <router-link to="/admin/tally" class="back-link">
              <template v-slot:default>← 返回活动列表</template>
            </router-link>
          </div>
        </template>
      </div>
    </main>
    <PageFooter />
    <div v-if="refVal3" class="modal-mask" @click.self="zz4">
      <div class="modal">
        <header class="modal-head">
          <h2>修改活动标题</h2>
          <button class="modal-close" @click="zz4">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </header>
        <div class="modal-body">
          <div class="form-group">
            <label class="form-label">标题</label>
            <input type="text" class="form-input" @keydown.enter="zz5" v-model="refVal4" />
          </div>
        </div>
        <div class="modal-foot">
          <button class="modal-btn ghost" :disabled="refVal5" @click="zz4">取消</button>
          <button class="modal-btn primary" :disabled="refVal5" @click="zz5">{{ refVal5 ? "保存中..." : "保存" }}</button>
        </div>
      </div>
    </div>
    <div v-if="refVal6" class="modal-mask" @click.self="zz9">
      <div class="modal">
        <header class="modal-head">
          <h2>{{ refVal7 === null ? "添加候选人" : "编辑候选人" }}</h2>
          <button class="modal-close" @click="zz9">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </header>
        <div class="modal-body">
          <div class="form-row">
            <div class="form-group">
              <label class="form-label">编号</label>
              <input type="text" class="form-input" placeholder="如 01" v-model="refVal8.number" />
            </div>
            <div class="form-group">
              <label class="form-label">显示顺序</label>
              <input type="number" class="form-input" v-model.number="refVal8.displayOrder" />
            </div>
          </div>
          <div class="form-group">
            <label class="form-label">姓名</label>
            <input type="text" class="form-input" placeholder="候选人姓名" @keydown.enter="zz10" v-model="refVal8.name" />
          </div>
        </div>
        <div class="modal-foot">
          <button class="modal-btn ghost" :disabled="refVal9" @click="zz9">取消</button>
          <button class="modal-btn primary" :disabled="refVal9" @click="zz10">{{ refVal9 ? "保存中..." : "保存" }}</button>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
/*!
 * Smart-restored (UTF-8 decoded) CSS — annotated
 * Source : assets/TallyActivityEditPage-ZYDNOPki.css
 * Origin : https://xmyzstudent.com/
 * Date   : 2026-07-21
 * Note   : Beautified by esbuild; \uXXXX decoded to UTF-8; section comments added.
 */
.page-container {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  background: var(--color-bg);
}
.page-content {
  flex: 1;
  padding: var(--spacing-md);
}
.content-container {
  max-width: 1100px;
  margin: 0 auto;
}
.breadcrumb-wrapper {
  display: none;
  margin-bottom: var(--spacing-lg);
}
.page-header-section {
  margin-bottom: var(--spacing-lg);
}
.header-main {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-md);
}
.header-text {
  flex: 1;
}
.title-row {
  display: flex;
  align-items: center;
  gap: var(--spacing-sm);
  flex-wrap: wrap;
  margin-bottom: var(--spacing-xs);
}
.page-title {
  font-size: var(--text-xl);
  font-weight: var(--font-bold);
}
.page-subtitle {
  font-size: var(--text-sm);
  color: var(--color-text-secondary);
}
.header-actions {
  display: flex;
  gap: var(--spacing-sm);
  flex-wrap: wrap;
  align-items: center;
}
.action-button {
  display: inline-flex;
  align-items: center;
  gap: var(--spacing-xs);
  padding: var(--spacing-sm) var(--spacing-md);
  font-size: var(--text-sm);
  font-weight: var(--font-medium);
  border: none;
  border-radius: var(--radius-md);
  cursor: pointer;
  transition: all var(--transition-fast);
}
.action-button svg {
  width: 16px;
  height: 16px;
}
.action-button.primary {
  background: var(--color-primary);
  color: #fff;
}
.action-button.primary:hover {
  background: var(--color-primary-dark);
}
.action-button.secondary {
  background: var(--color-card);
  color: var(--color-text);
  border: 1px solid var(--color-border);
}
.action-button.secondary:hover {
  border-color: var(--color-primary);
  color: var(--color-primary);
}
.badge {
  display: inline-flex;
  align-items: center;
  padding: 2px 10px;
  font-size: var(--text-xs);
  font-weight: var(--font-semibold);
  border-radius: var(--radius-sm);
}
.badge.pending {
  background: var(--color-border);
  color: var(--color-text-secondary);
}
.badge.live {
  background: var(--color-success, var(--color-primary));
  color: #fff;
}
.badge.ended {
  background: var(--color-warning-bg, var(--color-border));
  color: var(--color-warning, var(--color-text-secondary));
}
.status-select-lg {
  padding: var(--spacing-sm) var(--spacing-md);
  font-size: var(--text-sm);
  font-weight: var(--font-medium);
  background: var(--color-card);
  color: var(--color-text);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  cursor: pointer;
}
.status-select-lg:focus {
  outline: none;
  border-color: var(--color-primary);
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
  animation: spin-4c5e1dfb .8s linear infinite;
  margin-bottom: var(--spacing-md);
}
/* ── 动画关键帧 @keyframes ── */
@keyframes spin-4c5e1dfb {
  to {
    transform: rotate(360deg);
  }
}
.candidates-section {
  background: var(--color-card);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  padding: var(--spacing-md);
  box-shadow: var(--shadow-sm);
}
.section-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: var(--spacing-md);
  flex-wrap: wrap;
  gap: var(--spacing-sm);
}
.section-title {
  font-size: var(--text-lg);
  font-weight: var(--font-semibold);
  color: var(--color-text);
}
.empty-mini {
  padding: var(--spacing-xl);
  text-align: center;
  color: var(--color-text-secondary);
  font-size: var(--text-sm);
  background: var(--color-bg);
  border-radius: var(--radius-md);
}
.table-wrapper {
  overflow-x: auto;
}
.data-table {
  width: 100%;
  border-collapse: collapse;
  min-width: 640px;
}
.data-table th,
.data-table td {
  padding: var(--spacing-sm) var(--spacing-md);
  text-align: left;
  font-size: var(--text-sm);
  border-bottom: 1px solid var(--color-border);
  vertical-align: middle;
}
.data-table th {
  background: var(--color-bg);
  color: var(--color-text-secondary);
  font-weight: var(--font-semibold);
  font-size: var(--text-xs);
  text-transform: uppercase;
  letter-spacing: .04em;
}
.data-table tbody tr:hover {
  background: var(--color-bg);
}
.data-table tbody tr:last-child td {
  border-bottom: none;
}
.col-num {
  width: 80px;
}
.col-order,
.col-votes {
  width: 100px;
}
.col-actions {
  width: 1px;
  white-space: nowrap;
}
.cell-num {
  font-family: var(--font-family-mono, monospace);
  font-weight: var(--font-bold);
  color: var(--color-primary);
}
.cell-name {
  font-weight: var(--font-medium);
}
.cell-votes {
  font-weight: var(--font-bold);
  font-variant-numeric: tabular-nums;
}
.row-actions {
  display: flex;
  gap: var(--spacing-xs);
  flex-wrap: wrap;
}
.act-btn {
  padding: 4px 10px;
  font-size: var(--text-xs);
  background: var(--color-card);
  color: var(--color-text);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  cursor: pointer;
}
.act-btn:hover {
  border-color: var(--color-primary);
  color: var(--color-primary);
}
.act-btn.danger {
  color: var(--color-error);
  border-color: var(--color-error-bg);
}
.act-btn.danger:hover {
  background: var(--color-error-bg);
  color: var(--color-error);
}
.back-link-wrap {
  margin-top: var(--spacing-lg);
}
.back-link {
  color: var(--color-text-secondary);
  text-decoration: none;
  font-size: var(--text-sm);
}
.back-link:hover {
  color: var(--color-primary);
}
.modal-mask {
  position: fixed;
  inset: 0;
  background: #00000080;
  z-index: 1000;
  display: flex;
  align-items: flex-end;
  justify-content: center;
}
.modal {
  background: var(--color-card);
  border-radius: var(--radius-lg) var(--radius-lg) 0 0;
  width: 100%;
  max-height: 92vh;
  display: flex;
  flex-direction: column;
  animation: slide-up-4c5e1dfb var(--transition-normal);
}
/* ── 动画关键帧 @keyframes ── */
@keyframes slide-up-4c5e1dfb {
  0% {
    transform: translateY(20px);
    opacity: 0;
  }
}
.modal-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: var(--spacing-md);
  border-bottom: 1px solid var(--color-border);
}
.modal-head h2 {
  font-size: var(--text-lg);
  font-weight: var(--font-semibold);
}
.modal-close {
  width: 32px;
  height: 32px;
  background: transparent;
  border: none;
  cursor: pointer;
  color: var(--color-text-secondary);
  border-radius: var(--radius-md);
  display: flex;
  align-items: center;
  justify-content: center;
}
.modal-close:hover {
  background: var(--color-border);
  color: var(--color-text);
}
.modal-close svg {
  width: 20px;
  height: 20px;
}
.modal-body {
  padding: var(--spacing-md);
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: var(--spacing-md);
}
.modal-foot {
  display: flex;
  justify-content: flex-end;
  gap: var(--spacing-sm);
  padding: var(--spacing-sm) var(--spacing-md);
  border-top: 1px solid var(--color-border);
  background: var(--color-bg);
}
.modal-btn {
  padding: var(--spacing-sm) var(--spacing-lg);
  font-size: var(--text-sm);
  font-weight: var(--font-medium);
  border: none;
  border-radius: var(--radius-md);
  cursor: pointer;
}
.modal-btn.ghost {
  background: var(--color-card);
  color: var(--color-text);
  border: 1px solid var(--color-border);
}
.modal-btn.ghost:hover {
  background: var(--color-border);
}
.modal-btn.primary {
  background: var(--color-primary);
  color: #fff;
}
.modal-btn.primary:hover {
  background: var(--color-primary-dark);
}
.modal-btn:disabled {
  opacity: .5;
  cursor: not-allowed;
}
.form-group {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-xs);
}
.form-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: var(--spacing-sm);
}
.form-label {
  font-size: var(--text-xs);
  font-weight: var(--font-medium);
  color: var(--color-text-secondary);
}
.form-input {
  padding: var(--spacing-sm) var(--spacing-md);
  font-size: var(--text-sm);
  color: var(--color-text);
  background: var(--color-card);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  width: 100%;
}
.form-input:focus {
  outline: none;
  border-color: var(--color-primary);
}
/* ── 媒体查询 @media ── */
@media (min-width: 768px) {
  .page-content {
    padding: var(--spacing-lg);
  }
  .breadcrumb-wrapper {
    display: block;
  }
  .header-main {
    flex-direction: row;
    justify-content: space-between;
    align-items: flex-start;
  }
  .modal-mask {
    align-items: center;
    padding: var(--spacing-lg);
  }
  .modal {
    max-width: 560px;
    border-radius: var(--radius-lg);
    animation: fade-in-4c5e1dfb var(--transition-normal);
  }
  /* ── 动画关键帧 @keyframes ── */
  @keyframes fade-in-4c5e1dfb {
    0% {
      opacity: 0;
      transform: translateY(8px);
    }
  }
}
</style>
