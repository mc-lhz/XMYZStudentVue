import { withDirectives, inject, onMounted, ref, useRouter, useToast, useUserStore } from "@/shared/runtime";
<script setup>
import { PageBreadcrumb } from "@/components/PageBreadcrumb.vue";
import { PageFooter } from "@/components/PageFooter.vue";
import { PageHeader } from "@/components/PageHeader.vue";

import { createCollectionsItems } from "@/api/rating";
import { deleteCollectionsItems } from "@/api/rating";
import { getCollectionsById2 } from "@/api/rating";
import { getCollectionsItemsById } from "@/api/rating";
import { getRatingItemsById } from "@/api/rating";
import { getRatingPathName } from "@/api/ratingConst";



import { sortCollectionsItems } from "@/api/rating";
import { statusLabel_zb49 } from "@/api/ratingConst";




const useRouter1 = useRouter();
const val2 = inject();
const useUserStore1 = useUserStore();
const useToast1 = useToast();
const val3 = applyDirectives(()=>Number(val2.params.collectionId));
const refVal = ref(true);
const refVal2 = ref(true);
const refVal3 = ref(null);
const refVal4 = ref([]);
const refVal5 = ref(0);
const refVal6 = ref(1);
const refVal7 = ref(50);
const refVal8 = ref(false);
const refVal9 = ref("");
const refVal10 = ref([]);
const refVal11 = ref(false);
const refVal12 = ref(null);
const refVal13 = ref(false);
const refVal14 = ref(false);
const refVal15 = ref(null);
const refVal16 = ref(0);
const refVal17 = ref(false);
const refVal18 = ref(false);
const refVal19 = ref(null);
const refVal20 = ref(false);
async function zz0() {
    try {
        const val1 = await getCollectionsById2(val3.value);
        if (val1.data.code === 200) {
            refVal3.value = val1.data.data;
        } else {
            useToast1.error("获取合集信息失败");
            useRouter1.push("/admin/rating/collections");
        }
    } catch  {
        useToast1.error("获取合集信息失败");
        useRouter1.push("/admin/rating/collections");
    }
}
async function zz1() {
    refVal2.value = true;
    try {
        const val1 = await getCollectionsItemsById(val3.value, {
            page: refVal6.value,
            size: refVal7.value
        });
        if (val1.data.code === 200) {
            refVal4.value = val1.data.data.items;
            refVal5.value = val1.data.data.total;
        } else {
            useToast1.error(val1.data.message || "获取项目列表失败");
        }
    } catch  {
        useToast1.error("获取项目列表失败");
    } finally{
        refVal2.value = false;
    }
}
async function zz2() {
    refVal.value = true;
    try {
        await zz0();
        await zz1();
    } finally{
        refVal.value = false;
    }
}
async function onInput() {
    if (!refVal9.value.trim()) {
        refVal10.value = [];
        return;
    }
    refVal11.value = true;
    try {
        const val1 = await getRatingItemsById({
            keyword: refVal9.value,
            size: 20,
            status: 1
        });
        if (val1.data.code === 200) {
            const set = new Set(refVal4.value.map((val4)=>val4.ratingItemId));
            refVal10.value = val1.data.data.items.filter((val4)=>!set.has(val4.id));
        }
    } catch  {
        useToast1.error("搜索失败");
    } finally{
        refVal11.value = false;
    }
}
function zz4() {
    refVal8.value = true;
    refVal9.value = "";
    refVal10.value = [];
    refVal12.value = null;
}
function zz5() {
    refVal8.value = false;
    refVal9.value = "";
    refVal10.value = [];
    refVal12.value = null;
}
function zz6(val1) {
    refVal12.value = val1.id;
}
async function zz7() {
    if (!refVal12.value) {
        useToast1.error("请选择要添加的项目");
        return;
    }
    refVal13.value = true;
    try {
        const val1 = await createCollectionsItems(val3.value, {
            ratingItemId: refVal12.value,
            sortOrder: 0
        });
        if (val1.data.code === 200) {
            useToast1.success("添加成功");
            zz5();
            await zz1();
            await zz0();
        } else {
            useToast1.error(val1.data.message || "添加失败");
        }
    } catch  {
        useToast1.error("添加失败");
    } finally{
        refVal13.value = false;
    }
}
function zz8(val1) {
    refVal15.value = val1;
    refVal16.value = val1.sortOrder;
    refVal14.value = true;
}
function zz9() {
    refVal14.value = false;
    refVal15.value = null;
    refVal16.value = 0;
}
async function zz10() {
    if (refVal15.value) {
        refVal17.value = true;
        try {
            const val1 = await sortCollectionsItems(val3.value, refVal15.value.ratingItemId, {
                sortOrder: refVal16.value
            });
            if (val1.data.code === 200) {
                useToast1.success("排序已更新");
                zz9();
                await zz1();
            } else {
                useToast1.error(val1.data.message || "更新失败");
            }
        } catch  {
            useToast1.error("更新失败");
        } finally{
            refVal17.value = false;
        }
    }
}
function zz11(val1) {
    refVal19.value = val1;
    refVal18.value = true;
}
async function zz12() {
    if (refVal19.value) {
        refVal20.value = true;
        try {
            const val1 = await deleteCollectionsItems(val3.value, refVal19.value.ratingItemId);
            if (val1.data.code === 200) {
                useToast1.success("已移除");
                refVal18.value = false;
                refVal19.value = null;
                await zz1();
                await zz0();
            } else {
                useToast1.error(val1.data.message || "移除失败");
            }
        } catch  {
            useToast1.error("移除失败");
        } finally{
            refVal20.value = false;
        }
    }
}
function zz13() {
    refVal18.value = false;
    refVal19.value = null;
}
function zz14() {
    useRouter1.push("/admin/rating/collections");
}
function zz15(averageScore) {
    return averageScore.toFixed(1);
}
onMounted(()=>{
    if (!useUserStore1.isLoggedIn || !useUserStore1.canManageRating) {
        useToast1.error("无权访问此页面");
        useRouter1.push("/");
        return;
    }
    zz2();
});
</script>

<template>
  <div class="page-container">
    <PageHeader back-to="/admin/rating/collections" />
    <main class="page-content">
      <div class="content-container">
        <div class="breadcrumb-wrapper">
          <PageBreadcrumb />
        </div>
        <div v-if="refVal" class="loading-container">
          <div class="loading-spinner" />
          <p>加载中...</p>
        </div>
        <template v-else-if="refVal3">
          <div class="collection-info-card">
            <div v-if="refVal3.coverUrl" class="collection-cover">
              <img :src="refVal3.coverUrl" :alt="refVal3.name" />
            </div>
            <div class="collection-details">
              <h1 class="collection-title">{{ refVal3.name }}</h1>
              <p v-if="refVal3.description" class="collection-desc">{{ refVal3.description }}</p>
              <div class="collection-stats">
                <span class="stat-item">{{ refVal3.itemCount }} 个项目</span>
                <span class="stat-divider">·</span>
                <span class="stat-item">排序权重: {{ refVal3.sortOrder }}</span>
              </div>
            </div>
            <div class="collection-actions">
              <button class="action-button secondary" @click="zz14">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <polyline points="15 18 9 12 15 6" />
                </svg>
                 返回 
              </button>
              <button class="action-button primary" @click="zz4">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <line x1="12" y1="5" x2="12" y2="19" />
                  <line x1="5" y1="12" x2="19" y2="12" />
                </svg>
                 添加项目 
              </button>
            </div>
          </div>
          <div class="items-section">
            <h2 class="section-title">合集项目</h2>
            <div v-if="refVal2" class="loading-inline">
              <div class="loading-spinner small" />
               加载中... 
            </div>
            <div v-else-if="refVal4.length === 0" class="empty-container">
              <div class="empty-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                  <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                </svg>
              </div>
              <h3>暂无项目</h3>
              <p>点击上方"添加项目"按钮添加评分项目</p>
            </div>
            <div v-else class="items-list">
              <div v-for="item in refVal4" :key="item.id" class="item-card">
                <div class="item-cover">
                  <img v-if="item.ratingItemImageUrl" :src="item.ratingItemImageUrl" :alt="item.ratingItemName" class="cover-image" />
                  <div v-else class="cover-placeholder">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                    </svg>
                  </div>
                </div>
                <div class="item-info">
                  <h3 class="item-name">{{ item.ratingItemName }}</h3>
                  <div class="item-breadcrumb">
                    <span>{{ statusLabel_zb49(item.breadcrumb).school }}</span>
                    <template v-for="(item_1, index) in statusLabel_zb49(item.breadcrumb).parts">
                      <span class="sep">/</span>
                      <span>{{ item_1 }}</span>
                    </template>
                  </div>
                  <div class="item-meta">
                    <span class="meta-item score">
                      <svg viewBox="0 0 24 24" fill="currentColor" width="12" height="12">
                        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                      </svg>
                      {{ zz15(item.averageScore) }}
                    </span>
                    <span class="meta-divider">·</span>
                    <span class="meta-item">{{ item.ratingCount }} 评分</span>
                    <span class="meta-divider">·</span>
                    <span class="meta-item">排序: {{ item.sortOrder }}</span>
                  </div>
                </div>
                <div class="item-actions">
                  <button class="action-btn sort" @click="zz8(item)"> 排序 </button>
                  <button class="action-btn remove" @click="zz11(item)"> 移除 </button>
                </div>
              </div>
            </div>
          </div>
        </template>
      </div>
    </main>
    <PageFooter />
    <Transition name="modal-fade">
      <template v-slot:default>
        <div v-if="refVal8" class="modal-overlay" @click.self="zz5">
          <Transition name="modal-scale" appear>
            <template v-slot:default>
              <div v-if="refVal8" class="modal-content modal-large" @click.stop>
                <h3 class="modal-title">添加评分项目</h3>
                <div class="search-box">
                  <input type="text" class="search-input" placeholder="搜索评分项目名称..." @input="onInput" v-model="refVal9" />
                  <div v-if="refVal11" class="search-loading">
                    <div class="loading-spinner small" />
                  </div>
                </div>
                <div class="search-results">
                  <div v-if="refVal10.length === 0 &amp;&amp; refVal9" class="empty-search">{{ refVal11 ? "搜索中..." : "没有找到匹配的项目" }}</div>
                  <div v-else-if="refVal10.length === 0" class="empty-search"> 输入关键词搜索评分项目 </div>
                  <div v-for="item in refVal10" :key="item.id" class="search-item" :class="{ selected: refVal12 === item.id }" @click="zz6(item)">
                    <div class="search-item-cover">
                      <img v-if="item.imageUrl" :src="item.imageUrl" :alt="item.name" />
                      <div v-else class="cover-placeholder-sm">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                        </svg>
                      </div>
                    </div>
                    <div class="search-item-info">
                      <div class="search-item-name">{{ item.name }}</div>
                      <div class="search-item-path">{{ getRatingPathName(item.breadcrumb) }}</div>
                    </div>
                    <div v-if="refVal12 === item.id" class="check-icon">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                    </div>
                  </div>
                </div>
                <div class="modal-actions">
                  <button class="modal-btn cancel" @click="zz5" :disabled="refVal13"> 取消 </button>
                  <button class="modal-btn confirm primary" @click="zz7" :disabled="refVal13 || !refVal12">{{ refVal13 ? "添加中..." : "确认添加" }}</button>
                </div>
              </div>
            </template>
          </Transition>
        </div>
      </template>
    </Transition>
    <Transition name="modal-fade">
      <template v-slot:default>
        <div v-if="refVal14" class="modal-overlay" @click.self="zz9">
          <Transition name="modal-scale" appear>
            <template v-slot:default>
              <div v-if="refVal14" class="modal-content" @click.stop>
                <h3 class="modal-title">编辑排序</h3>
                <p class="modal-desc">项目: {{ refVal15?.ratingItemName }}</p>
                <div class="form-group">
                  <label class="form-label">排序权重</label>
                  <input type="number" class="form-input" placeholder="数字越小排序越靠前" min="0" v-model.number="refVal16" />
                  <p class="form-hint">数字越小排序越靠前</p>
                </div>
                <div class="modal-actions">
                  <button class="modal-btn cancel" @click="zz9" :disabled="refVal17"> 取消 </button>
                  <button class="modal-btn confirm primary" @click="zz10" :disabled="refVal17">{{ refVal17 ? "保存中..." : "保存" }}</button>
                </div>
              </div>
            </template>
          </Transition>
        </div>
      </template>
    </Transition>
    <Transition name="modal-fade">
      <template v-slot:default>
        <div v-if="refVal18" class="modal-overlay" @click.self="zz13">
          <Transition name="modal-scale" appear>
            <template v-slot:default>
              <div v-if="refVal18" class="modal-content" @click.stop>
                <h3 class="modal-title">确认移除</h3>
                <p class="modal-desc"> 确定要从合集中移除"{{ refVal19?.ratingItemName }}"吗？ </p>
                <p class="modal-warning">注意：这不会删除评分项目本身。</p>
                <div class="modal-actions">
                  <button class="modal-btn cancel" @click="zz13" :disabled="refVal20"> 取消 </button>
                  <button class="modal-btn confirm danger" @click="zz12" :disabled="refVal20">{{ refVal20 ? "移除中..." : "确认移除" }}</button>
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
 * Source : assets/RatingCollectionDetailPage-C6OMZpEu.css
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
  animation: spin-eeecda30 .8s linear infinite;
  margin-bottom: var(--spacing-md);
}
.loading-spinner.small {
  width: 20px;
  height: 20px;
  border-width: 2px;
  margin-bottom: 0;
  margin-right: var(--spacing-sm);
}
/* ── 动画关键帧 @keyframes ── */
@keyframes spin-eeecda30 {
  to {
    transform: rotate(360deg);
  }
}
.loading-inline {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: var(--spacing-lg);
  color: var(--color-text-secondary);
  font-size: var(--text-sm);
}
.collection-info-card {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-md);
  padding: var(--spacing-md);
  background: var(--color-card);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  margin-bottom: var(--spacing-lg);
}
.collection-cover {
  width: 100%;
  max-width: 200px;
  aspect-ratio: 16/9;
  border-radius: var(--radius-md);
  overflow: hidden;
}
.collection-cover img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.collection-details {
  flex: 1;
}
.collection-title {
  font-size: var(--text-lg);
  font-weight: var(--font-bold);
  margin-bottom: var(--spacing-xs);
}
.collection-desc {
  font-size: var(--text-sm);
  color: var(--color-text-secondary);
  margin-bottom: var(--spacing-sm);
}
.collection-stats {
  display: flex;
  align-items: center;
  gap: var(--spacing-xs);
  font-size: var(--text-sm);
  color: var(--color-text-placeholder);
}
.stat-divider {
  color: var(--color-border);
}
.collection-actions {
  display: flex;
  gap: var(--spacing-sm);
}
.action-button {
  display: flex;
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
  background: var(--color-border);
}
.items-section {
  background: var(--color-card);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  overflow: hidden;
}
.section-title {
  font-size: var(--text-base);
  font-weight: var(--font-semibold);
  padding: var(--spacing-md);
  border-bottom: 1px solid var(--color-border);
}
.empty-container {
  text-align: center;
  padding: var(--spacing-2xl) var(--spacing-md);
}
.empty-icon {
  width: 48px;
  height: 48px;
  margin: 0 auto var(--spacing-md);
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--color-border);
  color: var(--color-text-secondary);
  border-radius: var(--radius-lg);
}
.empty-icon svg {
  width: 24px;
  height: 24px;
}
.empty-container h3 {
  font-size: var(--text-sm);
  font-weight: var(--font-semibold);
  margin-bottom: var(--spacing-xs);
}
.empty-container p {
  font-size: var(--text-xs);
  color: var(--color-text-secondary);
}
.items-list {
  display: flex;
  flex-direction: column;
}
.item-card {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-sm);
  padding: var(--spacing-md);
  border-bottom: 1px solid var(--color-border);
  transition: background var(--transition-fast);
}
.item-card:last-child {
  border-bottom: none;
}
.item-card:hover {
  background: var(--color-bg);
}
.item-cover {
  width: 48px;
  height: 48px;
  flex-shrink: 0;
  border-radius: var(--radius-md);
  overflow: hidden;
}
.cover-image {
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
  color: var(--color-text-placeholder);
}
.cover-placeholder svg {
  width: 20px;
  height: 20px;
}
.item-info {
  flex: 1;
  min-width: 0;
}
.item-name {
  font-size: var(--text-sm);
  font-weight: var(--font-semibold);
  margin-bottom: 2px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.item-breadcrumb {
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: var(--text-xs);
  color: var(--color-text-secondary);
  margin-bottom: 4px;
  flex-wrap: wrap;
}
.item-breadcrumb .sep {
  color: var(--color-border);
}
.item-meta {
  display: flex;
  align-items: center;
  gap: var(--spacing-xs);
  font-size: var(--text-xs);
  color: var(--color-text-placeholder);
}
.meta-item.score {
  display: flex;
  align-items: center;
  gap: 2px;
  color: var(--color-warning);
}
.meta-item.score svg {
  width: 12px;
  height: 12px;
}
.meta-divider {
  color: var(--color-border);
}
.item-actions {
  display: flex;
  gap: var(--spacing-sm);
  flex-shrink: 0;
}
.action-btn {
  padding: 4px 12px;
  font-size: var(--text-xs);
  font-weight: var(--font-medium);
  border: none;
  border-radius: var(--radius-md);
  cursor: pointer;
  transition: all var(--transition-fast);
}
.action-btn.sort {
  background: var(--color-border);
  color: var(--color-text-secondary);
}
.action-btn.sort:hover {
  background: var(--color-text-placeholder);
  color: #fff;
}
.action-btn.remove {
  background: var(--color-error-bg);
  color: var(--color-error);
}
.action-btn.remove:hover {
  background: var(--color-error);
  color: #fff;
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
  max-height: 90vh;
  overflow-y: auto;
}
.modal-content.modal-large {
  max-width: 500px;
}
.modal-title {
  font-size: var(--text-lg);
  font-weight: var(--font-semibold);
  margin-bottom: var(--spacing-md);
}
.modal-desc {
  font-size: var(--text-sm);
  color: var(--color-text-secondary);
  margin-bottom: var(--spacing-sm);
}
.modal-warning {
  font-size: var(--text-xs);
  color: var(--color-warning);
  margin-bottom: var(--spacing-lg);
}
.search-box {
  position: relative;
  margin-bottom: var(--spacing-md);
}
.search-input {
  width: 100%;
  padding: var(--spacing-sm) var(--spacing-md);
  font-size: var(--text-sm);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  background: var(--color-bg);
  color: var(--color-text);
}
.search-input:focus {
  outline: none;
  border-color: var(--color-primary);
}
.search-input::placeholder {
  color: var(--color-text-placeholder);
}
.search-loading {
  position: absolute;
  right: var(--spacing-sm);
  top: 50%;
  transform: translateY(-50%);
}
.search-results {
  max-height: 300px;
  overflow-y: auto;
  margin-bottom: var(--spacing-md);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
}
.empty-search {
  padding: var(--spacing-lg);
  text-align: center;
  color: var(--color-text-secondary);
  font-size: var(--text-sm);
}
.search-item {
  display: flex;
  align-items: center;
  gap: var(--spacing-sm);
  padding: var(--spacing-sm) var(--spacing-md);
  cursor: pointer;
  transition: background var(--transition-fast);
  border-bottom: 1px solid var(--color-border);
}
.search-item:last-child {
  border-bottom: none;
}
.search-item:hover {
  background: var(--color-bg);
}
.search-item.selected {
  background: var(--color-primary-bg);
}
.search-item-cover {
  width: 40px;
  height: 40px;
  flex-shrink: 0;
  border-radius: var(--radius-sm);
  overflow: hidden;
}
.search-item-cover img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.cover-placeholder-sm {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--color-border);
  color: var(--color-text-placeholder);
}
.cover-placeholder-sm svg {
  width: 16px;
  height: 16px;
}
.search-item-info {
  flex: 1;
  min-width: 0;
}
.search-item-name {
  font-size: var(--text-sm);
  font-weight: var(--font-medium);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.search-item-path {
  font-size: var(--text-xs);
  color: var(--color-text-secondary);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.check-icon {
  width: 20px;
  height: 20px;
  color: var(--color-primary);
  flex-shrink: 0;
}
.check-icon svg {
  width: 100%;
  height: 100%;
}
.form-group {
  margin-bottom: var(--spacing-md);
}
.form-label {
  display: block;
  font-size: var(--text-sm);
  font-weight: var(--font-medium);
  margin-bottom: var(--spacing-xs);
}
.form-input {
  width: 100%;
  padding: var(--spacing-sm) var(--spacing-md);
  font-size: var(--text-sm);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  background: var(--color-bg);
  color: var(--color-text);
}
.form-input:focus {
  outline: none;
  border-color: var(--color-primary);
}
.form-hint {
  font-size: var(--text-xs);
  color: var(--color-text-placeholder);
  margin-top: var(--spacing-xs);
}
.modal-actions {
  display: flex;
  gap: var(--spacing-sm);
  justify-content: flex-end;
  margin-top: var(--spacing-lg);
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
.modal-btn.confirm.primary {
  background: var(--color-primary);
  color: #fff;
}
.modal-btn.confirm.primary:hover:not(:disabled) {
  background: var(--color-primary-dark);
}
.modal-btn.confirm.danger {
  background: var(--color-error);
  color: #fff;
}
.modal-btn.confirm.danger:hover:not(:disabled) {
  opacity: .9;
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
/* ── 媒体查询 @media ── */
@media (min-width: 768px) {
  .collection-info-card {
    flex-direction: row;
    align-items: flex-start;
  }
  .item-card {
    flex-direction: row;
    align-items: center;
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
  .collection-title {
    font-size: var(--text-xl);
  }
  .item-name {
    font-size: var(--text-base);
  }
  .action-btn {
    padding: 6px 16px;
    font-size: var(--text-sm);
  }
}
</style>
