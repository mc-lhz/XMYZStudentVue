import { withDirectives, inject, onMounted, ref, useRouter, useToast, useUserStore } from "@/shared/runtime";
<script setup>
import { PageBreadcrumb } from "@/components/PageBreadcrumb.vue";
import { PageFooter } from "@/components/PageFooter.vue";
import { PageHeader } from "@/components/PageHeader.vue";

import { deleteAdminReviewSubmissions } from "@/api/campaign";
import { getAdminReviewCampaignsSubmissions } from "@/api/campaign";
import { getCampaignsById } from "@/api/campaign";







const useRouter1 = useRouter();
const val2 = inject();
const useUserStore1 = useUserStore();
const useToast1 = useToast();
const val3 = applyDirectives(()=>Number(val2.params.id));
const refVal = ref(true);
const refVal2 = ref(null);
const refVal3 = ref([]);
const refVal4 = ref(new Set());
const refVal5 = ref(false);
const refVal6 = ref(new Set());
const refVal7 = ref(false);
async function zz0() {
    refVal.value = true;
    try {
        const [val1, val6] = await Promise.all([
            getCampaignsById(val3.value),
            getAdminReviewCampaignsSubmissions(val3.value)
        ]);
        if (val1.data.code === 200) {
            refVal2.value = val1.data.data;
        } else {
            useToast1.error(val1.data.message || "获取活动详情失败");
            return;
        }
        if (val6.data.code === 200) {
            refVal3.value = val6.data.data;
            const val7 = refVal3.value[0];
            if (val7) {
                refVal6.value.add(val7.timePeriod.id);
            }
        } else {
            useToast1.error(val6.data.message || "获取投稿列表失败");
        }
    } catch  {
        useToast1.error("加载数据失败");
    } finally{
        refVal.value = false;
    }
}
function zz1(val1) {
    if (refVal6.value.has(val1)) {
        refVal6.value.delete(val1);
    } else {
        refVal6.value.add(val1);
    }
}
function zz2(val1) {
    return refVal6.value.has(val1);
}
function zz3(submissionIds) {
    if (submissionIds.every((val6)=>refVal4.value.has(val6))) {
        submissionIds.forEach((val6)=>refVal4.value.delete(val6));
    } else {
        submissionIds.forEach((val6)=>refVal4.value.add(val6));
    }
}
function zz4(submissionIds) {
    return submissionIds.some((val6)=>refVal4.value.has(val6));
}
function zz5(val1) {
    val1.submissions.forEach((val6)=>{
        val6.submissionIds.forEach((val7)=>refVal4.value.add(val7));
    });
}
function zz6(val1) {
    val1.submissions.forEach((val6)=>{
        val6.submissionIds.forEach((val7)=>refVal4.value.delete(val7));
    });
}
function zz7() {
    refVal3.value.forEach((val1)=>{
        val1.submissions.forEach((val6)=>{
            val6.submissionIds.forEach((val7)=>refVal4.value.add(val7));
        });
    });
}
function zz8() {
    const set = new Set();
    refVal3.value.forEach((val1)=>{
        val1.submissions.forEach((val6)=>{
            val6.submissionIds.forEach((val7)=>set.add(val7));
        });
    });
    set.forEach((val1)=>{
        if (refVal4.value.has(val1)) {
            refVal4.value.delete(val1);
        } else {
            refVal4.value.add(val1);
        }
    });
}
const val4 = applyDirectives(()=>refVal4.value.size);
const val5 = applyDirectives(()=>{
    let num = 0;
    refVal3.value.forEach((val1)=>{
        val1.submissions.forEach((val6)=>{
            num += val6.submissionIds.length;
        });
    });
    return num;
});
function zz9() {
    if (val4.value === 0) {
        useToast1.warning("请先选择要删除的投稿");
        return;
    }
    refVal7.value = true;
}
async function zz10() {
    if (val4.value !== 0) {
        refVal5.value = true;
        try {
            const val1 = await deleteAdminReviewSubmissions({
                submissionIds: Array.from(refVal4.value)
            });
            if (val1.data.code === 200) {
                useToast1.success("已删除选中投稿");
                refVal7.value = false;
                refVal4.value.clear();
                await zz0();
            } else {
                useToast1.error(val1.data.message || "删除失败");
            }
        } catch  {
            useToast1.error("删除失败");
        } finally{
            refVal5.value = false;
        }
    }
}
function zz11() {
    refVal7.value = false;
}
onMounted(()=>{
    if (!useUserStore1.isLoggedIn || !useUserStore1.canManageCampaigns) {
        useToast1.error("无权访问此页面");
        useRouter1.push("/");
        return;
    }
    zz0();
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
              <h1 class="page-title">审核投稿</h1>
              <p v-if="refVal2" class="page-subtitle">{{ refVal2.title }}</p>
            </div>
          </div>
        </div>
        <div v-if="refVal" class="loading-container">
          <div class="loading-spinner" />
          <p>加载中...</p>
        </div>
        <template v-else>
          <div class="action-bar">
            <div class="selection-info">
              <span v-if="val4 > 0">已选择 {{ val4 }} / {{ val5 }} 条</span>
              <span v-else>共 {{ val5 }} 条投稿</span>
            </div>
            <div class="action-buttons">
              <button class="action-btn select" @click="zz7"> 全选 </button>
              <button class="action-btn select" @click="zz8"> 反选 </button>
              <button class="action-btn delete" :disabled="val4 === 0 || refVal5" @click="zz9"> 批量删除 </button>
            </div>
          </div>
          <div v-if="refVal3.length === 0" class="empty-container">
            <div class="empty-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                <path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
              </svg>
            </div>
            <h2>暂无投稿</h2>
            <p>该活动还没有收到任何投稿</p>
          </div>
          <div v-else class="period-groups">
            <div v-for="item in refVal3" :key="item.timePeriod.id" class="period-group">
              <div class="period-header" @click="zz1(item.timePeriod.id)">
                <div class="period-info">
                  <h3 class="period-name">{{ item.timePeriod.name }}</h3>
                  <span class="period-count">{{ item.submissions.length }} 首音乐</span>
                </div>
                <div class="expand-icon" :class="{ expanded: zz2(item.timePeriod.id) }">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <polyline points="6 9 12 15 18 9" />
                  </svg>
                </div>
              </div>
              <Transition name="expand">
                <template v-slot:default>
                  <div v-if="zz2(item.timePeriod.id)" class="submissions-list">
                    <div class="submissions-header">
                      <button class="text-btn-sm" @click.stop="zz5(item)">全选本时段</button>
                      <button class="text-btn-sm" @click.stop="zz6(item)">取消</button>
                    </div>
                    <div v-for="item_1 in item.submissions" :key="item_1.music.id" class="submission-item" :class="{ selected: zz4(item_1.submissionIds) }" @click="zz3(item_1.submissionIds)">
                      <div class="submission-checkbox">
                        <div class="checkbox" :class="{ checked: zz4(item_1.submissionIds) }">
                          <svg v-if="zz4(item_1.submissionIds)" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3">
                            <polyline points="20 6 9 17 4 12" />
                          </svg>
                        </div>
                      </div>
                      <div class="music-cover">
                        <img v-if="item_1.music.cover" :src="item_1.music.cover" :alt="item_1.music.song" />
                        <div v-else class="cover-placeholder">
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <path d="M9 18V5l12-2v13" />
                            <circle cx="6" cy="18" r="3" />
                            <circle cx="18" cy="16" r="3" />
                          </svg>
                        </div>
                      </div>
                      <div class="music-info">
                        <h4 class="music-name">{{ item_1.music.song }}</h4>
                        <p class="music-artist">{{ item_1.music.singer }}</p>
                        <div class="music-meta">
                          <span class="meta-item">{{ item_1.music.album }}</span>
                          <span class="meta-divider">|</span>
                          <span class="meta-item">{{ item_1.music.interval }}</span>
                        </div>
                      </div>
                      <div class="submission-count">
                        <span class="count-value">{{ item_1.submissionCount }}</span>
                        <span class="count-label">人投稿</span>
                      </div>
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
    <Transition name="modal-fade">
      <template v-slot:default>
        <div v-if="refVal7" class="modal-overlay" @click.self="zz11">
          <Transition name="modal-scale" appear>
            <template v-slot:default>
              <div v-if="refVal7" class="modal-content" @click.stop>
                <h3 class="modal-title">确认删除</h3>
                <p class="modal-desc"> 确定要删除选中的 {{ val4 }} 条投稿吗？此操作不可撤销。 </p>
                <div class="modal-actions">
                  <button class="modal-btn cancel" @click="zz11" :disabled="refVal5">取消</button>
                  <button class="modal-btn confirm danger" @click="zz10" :disabled="refVal5">{{ refVal5 ? "删除中..." : "确认删除" }}</button>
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
 * Source : assets/CampaignReviewPage-DkeY_tQc.css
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
  flex-direction: column;
  gap: var(--spacing-md);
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
  animation: spin-0cf90f1b .8s linear infinite;
  margin-bottom: var(--spacing-md);
}
/* ── 动画关键帧 @keyframes ── */
@keyframes spin-0cf90f1b {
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
.action-bar {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-sm);
  padding: var(--spacing-md);
  background: var(--color-card);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  margin-bottom: var(--spacing-md);
}
.selection-info {
  display: flex;
  align-items: center;
  gap: var(--spacing-sm);
  font-size: var(--text-sm);
  color: var(--color-text-secondary);
}
.text-btn-sm {
  background: none;
  border: none;
  color: var(--color-primary);
  font-size: var(--text-xs);
  cursor: pointer;
  padding: 0;
}
.text-btn-sm:hover {
  text-decoration: underline;
}
.action-buttons {
  display: flex;
  flex-wrap: wrap;
  gap: var(--spacing-xs);
}
.action-btn {
  padding: var(--spacing-xs) var(--spacing-sm);
  font-size: var(--text-xs);
  font-weight: var(--font-medium);
  border: none;
  border-radius: var(--radius-md);
  cursor: pointer;
  transition: all var(--transition-fast);
}
.action-btn:disabled {
  opacity: .5;
  cursor: not-allowed;
}
.action-btn.select {
  background: var(--color-primary-bg);
  color: var(--color-primary);
}
.action-btn.select:hover:not(:disabled) {
  background: var(--color-primary);
  color: #fff;
}
.action-btn.delete {
  background: var(--color-error-bg);
  color: var(--color-error);
}
.action-btn.delete:hover:not(:disabled) {
  background: var(--color-error);
  color: #fff;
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
.submissions-list {
  border-top: 1px solid var(--color-border);
  padding: var(--spacing-sm);
  background: var(--color-bg);
}
.submissions-header {
  display: flex;
  gap: var(--spacing-sm);
  padding: var(--spacing-xs) var(--spacing-sm);
  margin-bottom: var(--spacing-sm);
}
.submission-item {
  display: flex;
  align-items: center;
  gap: var(--spacing-sm);
  padding: var(--spacing-sm);
  background: var(--color-card);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  margin-bottom: var(--spacing-xs);
  cursor: pointer;
  transition: all var(--transition-fast);
}
.submission-item:last-child {
  margin-bottom: 0;
}
.submission-item:hover {
  border-color: var(--color-primary);
}
.submission-item.selected {
  background: var(--color-primary-bg);
  border-color: var(--color-primary);
}
.submission-checkbox {
  flex-shrink: 0;
}
.checkbox {
  width: 20px;
  height: 20px;
  border: 2px solid var(--color-border);
  border-radius: var(--radius-sm);
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all var(--transition-fast);
}
.checkbox.checked {
  background: var(--color-primary);
  border-color: var(--color-primary);
}
.checkbox svg {
  width: 12px;
  height: 12px;
  color: #fff;
}
.music-cover {
  width: 48px;
  height: 48px;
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
  width: 20px;
  height: 20px;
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
.submission-count {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2px;
  flex-shrink: 0;
  padding: 0 var(--spacing-sm);
}
.count-value {
  font-size: var(--text-lg);
  font-weight: var(--font-bold);
  color: var(--color-primary);
}
.count-label {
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
  padding-top: 0;
  padding-bottom: 0;
}
.modal-overlay {
  position: fixed;
  inset: 0;
  background: #00000080;
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  padding: var(--spacing-md);
}
.modal-content {
  background: var(--color-card);
  border-radius: var(--radius-lg);
  padding: var(--spacing-lg);
  max-width: 400px;
  width: 100%;
}
.modal-title {
  font-size: var(--text-lg);
  font-weight: var(--font-semibold);
  margin-bottom: var(--spacing-sm);
}
.modal-desc {
  font-size: var(--text-sm);
  color: var(--color-text-secondary);
  margin-bottom: var(--spacing-md);
}
.modal-actions {
  display: flex;
  gap: var(--spacing-sm);
  justify-content: flex-end;
}
.modal-btn {
  padding: var(--spacing-sm) var(--spacing-lg);
  font-size: var(--text-sm);
  font-weight: var(--font-medium);
  border: none;
  border-radius: var(--radius-md);
  cursor: pointer;
  transition: all var(--transition-fast);
}
.modal-btn:disabled {
  opacity: .6;
  cursor: not-allowed;
}
.modal-btn.cancel {
  background: var(--color-border);
  color: var(--color-text);
}
.modal-btn.cancel:hover:not(:disabled) {
  background: var(--color-text-placeholder);
}
.modal-btn.confirm {
  background: var(--color-primary);
  color: #fff;
}
.modal-btn.confirm:hover:not(:disabled) {
  background: var(--color-primary-dark);
}
.modal-btn.confirm.danger {
  background: var(--color-error);
}
.modal-btn.confirm.danger:hover:not(:disabled) {
  opacity: .9;
}
/* ── 媒体查询 @media ── */
@media (min-width: 768px) {
  .action-bar {
    flex-direction: row;
    justify-content: space-between;
    align-items: center;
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
  .page-title {
    font-size: var(--text-2xl);
  }
  .music-name {
    font-size: var(--text-base);
  }
  .action-btn {
    padding: var(--spacing-sm) var(--spacing-md);
    font-size: var(--text-sm);
  }
}
.modal-fade-enter-active,
.modal-fade-leave-active {
  transition: opacity .2s ease;
}
.modal-fade-enter-from,
.modal-fade-leave-to {
  opacity: 0;
}
.modal-scale-enter-active,
.modal-scale-leave-active {
  transition: all .2s ease;
}
.modal-scale-enter-from,
.modal-scale-leave-to {
  opacity: 0;
  transform: scale(.9);
}
</style>
