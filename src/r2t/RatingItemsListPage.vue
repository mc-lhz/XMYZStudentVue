import { withDirectives, inject, nextTick, onMounted, ref, useRouter, useToast, useUserStore, watch } from "@/shared/runtime";
<script setup>
import { PageBreadcrumb } from "@/components/PageBreadcrumb.vue";
import { PageFooter } from "@/components/PageFooter.vue";
import { PageHeader } from "@/components/PageHeader.vue";

import { createRatingItems } from "@/api/rating";
import { deleteRatingItems } from "@/api/rating";
import { deleteRatingItemsImage } from "@/api/rating";
import { getCategoriesById } from "@/api/rating";
import { getRatingItemsById } from "@/api/rating";




import { statusLabel_zb47 } from "@/api/ratingConst";
import { updateRatingItems } from "@/api/rating";
import { updateRatingItemsStatus } from "@/api/rating";





const useRouter1 = useRouter();
const val2 = inject();
const useUserStore1 = useUserStore();
const useToast1 = useToast();
const val3 = applyDirectives(()=>{
    if (val2.params.categoryId) {
        return Number(val2.params.categoryId);
    }
    if (val2.params.minorSectionId) {
        return Number(val2.params.minorSectionId);
    }
    return 0;
});
const refVal = ref(true);
const refVal2 = ref(null);
const refVal3 = ref([]);
const refVal4 = ref(0);
const refVal5 = ref(1);
const refVal6 = ref(20);
const refVal7 = ref("all");
const refVal8 = ref("");
const list = [
    "all",
    1,
    0
];
const refVal9 = ref("");
const refVal10 = ref(false);
const refVal11 = ref(false);
const refVal12 = ref("create");
const refVal13 = ref(null);
const refVal14 = ref({
    categoryId: 0,
    name: "",
    description: ""
});
const refVal15 = ref(false);
const refVal16 = ref(null);
const refVal17 = ref(null);
const refVal18 = ref(false);
const refVal19 = ref(null);
const refVal20 = ref(false);
async function zz0() {
    try {
        const val1 = await getCategoriesById(val3.value);
        if (val1.data.code === 200) {
            refVal2.value = val1.data.data;
        } else {
            useToast1.error("获取分类信息失败");
            useRouter1.push("/admin/rating");
        }
    } catch  {
        useToast1.error("获取分类信息失败");
        useRouter1.push("/admin/rating");
    }
}
async function zz1() {
    try {
        const obj = {
            page: refVal5.value,
            size: refVal6.value,
            categoryId: val3.value
        };
        if (refVal7.value !== "all") {
            obj.status = refVal7.value;
        }
        if (refVal8.value.trim()) {
            obj.keyword = refVal8.value.trim();
        }
        const val1 = await getRatingItemsById(obj);
        if (val1.data.code === 200) {
            refVal3.value = val1.data.data.items;
            refVal4.value = val1.data.data.total;
        } else {
            useToast1.error(val1.data.message || "获取评分项目列表失败");
        }
    } catch  {
        useToast1.error("获取评分项目列表失败");
    }
}
function zz2() {
    refVal5.value = 1;
    zz1();
}
async function zz3() {
    refVal.value = true;
    try {
        await Promise.all([
            zz0(),
            zz1()
        ]);
    } finally{
        refVal.value = false;
    }
}
function zz4() {
    refVal12.value = "create";
    refVal13.value = null;
    refVal14.value = {
        categoryId: val3.value,
        name: "",
        description: ""
    };
    refVal16.value = null;
    refVal17.value = null;
    refVal11.value = true;
}
function zz5(val1, val4) {
    val4.stopPropagation();
    refVal12.value = "edit";
    refVal13.value = val1;
    refVal14.value = {
        categoryId: val1.categoryId,
        name: val1.name,
        description: val1.description || ""
    };
    refVal16.value = null;
    refVal17.value = val1.imageUrl;
    refVal11.value = true;
}
function zz6() {
    refVal11.value = false;
    refVal13.value = null;
    refVal14.value = {
        categoryId: val3.value,
        name: "",
        description: ""
    };
    refVal16.value = null;
    refVal17.value = null;
}
function onChange({ target }) {
    if (target.files && target.files[0]) {
        const val5 = target.files[0];
        if (![
            "image/jpeg",
            "image/png",
            "image/gif",
            "image/webp",
            "image/bmp"
        ].includes(val5.type)) {
            useToast1.error("只支持 JPEG/PNG/GIF/WebP/BMP 格式");
            return;
        }
        if (val5.size > 10 * 1024 * 1024) {
            useToast1.error("图片大小不能超过 10MB");
            return;
        }
        refVal16.value = val5;
        const filereader = new FileReader();
        filereader.onload = (val6)=>{
            refVal17.value = val6.target?.result;
        };
        filereader.readAsDataURL(val5);
    }
}
function zz8() {
    refVal16.value = null;
    refVal17.value = null;
}
async function zz9() {
    if (!refVal14.value.name.trim()) {
        useToast1.error("请填写名称");
        return;
    }
    refVal15.value = true;
    try {
        if (refVal12.value === "create") {
            const val1 = await createRatingItems(refVal14.value);
            if (val1.data.code === 200) {
                if (refVal16.value) {
                    await getRatingItemsById(val1.data.data.id, refVal16.value);
                }
                useToast1.success("创建成功");
                zz6();
                await zz1();
            } else {
                useToast1.error(val1.data.message || "创建失败");
            }
        } else if (refVal13.value) {
            const obj = {
                name: refVal14.value.name,
                description: refVal14.value.description
            };
            const val1 = await updateRatingItems(refVal13.value.id, obj);
            if (val1.data.code === 200) {
                if (refVal16.value) {
                    await getRatingItemsById(refVal13.value.id, refVal16.value);
                } else if (!refVal17.value && refVal13.value.imageUrl) {
                    await deleteRatingItemsImage(refVal13.value.id);
                }
                useToast1.success("更新成功");
                zz6();
                await zz1();
            } else {
                useToast1.error(val1.data.message || "更新失败");
            }
        }
    } catch  {
        useToast1.error(refVal12.value === "create" ? "创建失败" : "更新失败");
    } finally{
        refVal15.value = false;
    }
}
async function zz10(val1, val4) {
    val4.stopPropagation();
    const status = val1.status === 1 ? 0 : 1;
    try {
        const val6 = await updateRatingItemsStatus(val1.id, {
            status
        });
        if (val6.data.code === 200) {
            useToast1.success(status === 1 ? "已启用" : "已禁用");
            await zz1();
        } else {
            useToast1.error(val6.data.message || "操作失败");
        }
    } catch  {
        useToast1.error("操作失败");
    }
}
function zz11(val1, val4) {
    val4.stopPropagation();
    refVal19.value = val1;
    refVal18.value = true;
}
async function zz12() {
    if (refVal19.value) {
        refVal20.value = true;
        try {
            const val1 = await deleteRatingItems(refVal19.value.id);
            if (val1.data.code === 200) {
                useToast1.success("已删除");
                refVal18.value = false;
                refVal19.value = null;
                await zz1();
            } else {
                useToast1.error(val1.data.message || "删除失败");
            }
        } catch  {
            useToast1.error("删除失败");
        } finally{
            refVal20.value = false;
        }
    }
}
function zz13() {
    refVal18.value = false;
    refVal19.value = null;
}
function zz14(val1) {
    useRouter1.push(`/admin/rating/items/${val1.id}`);
}
function zz15() {
    if (refVal2.value && refVal2.value.parentId) {
        useRouter1.push(`/admin/rating/categories/${refVal2.value.parentId}`);
    } else {
        useRouter1.push("/admin/rating");
    }
}
function zz16(createdAt) {
    return new Date(createdAt).toLocaleDateString("zh-CN", {
        year: "numeric",
        month: "2-digit",
        day: "2-digit"
    });
}
function zz17(averageScore) {
    return averageScore.toFixed(1);
}
onMounted(()=>{
    if (!useUserStore1.isLoggedIn || !useUserStore1.canManageRating) {
        useToast1.error("无权访问此页面");
        useRouter1.push("/");
        return;
    }
    zz3();
});
watch(refVal7, (val1, val4)=>{
    if (val4 === undefined) {
        return;
    }
    const val5 = list.indexOf(val4);
    const val6 = list.indexOf(val1);
    refVal9.value = val6 > val5 ? "left" : "right";
    refVal10.value = true;
    zz1();
    nextTick(()=>{
        setTimeout(()=>{
            refVal10.value = false;
            refVal9.value = "";
        }, 300);
    });
});
</script>

<template>
  <div class="page-container">
    <PageHeader :back-to='refVal2 &amp;&amp; refVal2.parentId ? `/admin/rating/categories/${refVal2.parentId}` : "/admin/rating"' />
    <main class="page-content">
      <div class="content-container">
        <div class="breadcrumb-wrapper">
          <PageBreadcrumb />
        </div>
        <div class="page-header-section">
          <div class="header-main">
            <div class="header-text">
              <div v-if="refVal2" class="header-breadcrumb">
                <span class="breadcrumb-item">{{ refVal2.schoolName }}</span>
                <template v-for="(item_1, index) in refVal2.breadcrumb">
                  <span class="breadcrumb-sep">/</span>
                  <span :class='index === refVal2.breadcrumb.length - 1 ? "breadcrumb-current" : "breadcrumb-item"'>{{ item_1.name }}</span>
                </template>
              </div>
              <h1 class="page-title">{{ refVal2?.name || "加载中..." }}</h1>
              <p class="page-subtitle">管理评分项目</p>
            </div>
            <div class="header-actions">
              <button class="action-button secondary" @click="zz15">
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
                 添加评分项目 
              </button>
            </div>
          </div>
        </div>
        <div v-if="refVal" class="loading-container">
          <div class="loading-spinner" />
          <p>加载中...</p>
        </div>
        <template v-else>
          <div class="search-bar">
            <input type="text" class="search-input" placeholder="搜索评分项目..." @keyup.enter="zz2" v-model="refVal8" />
            <button class="search-btn" @click="zz2">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <circle cx="11" cy="11" r="8" />
                <line x1="21" y1="21" x2="16.65" y2="16.65" />
              </svg>
            </button>
          </div>
          <div class="status-tabs">
            <button class="status-tab" :class='{ active: refVal7 === "all" }' @click='refVal7 = "all"'> 全部 </button>
            <button class="status-tab" :class="{ active: refVal7 === 1 }" @click="refVal7 = 1"> 启用 </button>
            <button class="status-tab" :class="{ active: refVal7 === 0 }" @click="refVal7 = 0"> 禁用 </button>
          </div>
          <div class="content-slide-wrapper" :class='{ "slide-left": refVal10 &amp;&amp; refVal9 === "left", "slide-right": refVal10 &amp;&amp; refVal9 === "right" }'>
            <div v-if="refVal3.length === 0" class="empty-container">
              <div class="empty-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                  <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                </svg>
              </div>
              <h2>{{ refVal7 === "all" ? "暂无评分项目" : "暂无相关评分项目" }}</h2>
              <p>{{ refVal7 === "all" ? "还没有添加任何评分项目" : "没有找到该状态的评分项目" }}</p>
              <button v-if="refVal7 === 'all'" class="empty-action-btn" @click="zz4"> 添加第一个评分项目 </button>
            </div>
            <div v-else class="items-list">
              <div v-for="item in refVal3" :key="item.id" class="item-card" @click="zz14(item)">
                <div class="item-cover">
                  <img v-if="item.imageUrl" :src="item.imageUrl" :alt="item.name" class="cover-image" />
                  <div v-else class="cover-placeholder">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                    </svg>
                  </div>
                </div>
                <div class="item-info">
                  <div class="item-header">
                    <h3 class="item-name">{{ item.name }}</h3>
                    <span class="status-badge" :class="statusLabel_zb47(item.status).class">{{ statusLabel_zb47(item.status).label }}</span>
                  </div>
                  <p v-if="item.description" class="item-desc">{{ item.description }}</p>
                  <div class="item-meta">
                    <span class="meta-item score">
                      <svg viewBox="0 0 24 24" fill="currentColor" width="12" height="12">
                        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                      </svg>
                      {{ zz17(item.averageScore) }}
                    </span>
                    <span class="meta-divider">·</span>
                    <span class="meta-item">{{ item.ratingCount }} 评分</span>
                    <span class="meta-divider">·</span>
                    <span class="meta-item">{{ item.commentCount }} 评论</span>
                    <span class="meta-divider">·</span>
                    <span class="meta-item">{{ zz16(item.createdAt) }}</span>
                  </div>
                </div>
                <div class="item-actions">
                  <button class="action-btn toggle" :class='{ "is-enabled": item.status === 1 }' @click="zz10(item, $event)">{{ item.status === 1 ? "禁用" : "启用" }}</button>
                  <button class="action-btn edit" @click="zz5(item, $event)"> 编辑 </button>
                  <button class="action-btn delete" @click="zz11(item, $event)"> 删除 </button>
                  <div class="arrow-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <polyline points="9 18 15 12 9 6" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
            <div v-if="refVal4 > refVal6" class="pagination">
              <button class="page-btn" :disabled="refVal5 === 1" @click="refVal5--; zz1()"> 上一页 </button>
              <span class="page-info">{{ refVal5 }} / {{ Math.ceil(refVal4 / refVal6) }}</span>
              <button class="page-btn" :disabled="refVal5 >= Math.ceil(refVal4 / refVal6)" @click="refVal5++; zz1()"> 下一页 </button>
            </div>
          </div>
        </template>
      </div>
    </main>
    <PageFooter />
    <Transition name="modal-fade">
      <template v-slot:default>
        <div v-if="refVal11" class="modal-overlay" @click.self="zz6">
          <Transition name="modal-scale" appear>
            <template v-slot:default>
              <div v-if="refVal11" class="modal-content modal-large" @click.stop>
                <h3 class="modal-title">{{ refVal12 === "create" ? "添加评分项目" : "编辑评分项目" }}</h3>
                <div class="form-group">
                  <label class="form-label">名称 *</label>
                  <input type="text" class="form-input" placeholder="例如：黄焖鸡米饭" maxlength="50" v-model="refVal14.name" />
                </div>
                <div class="form-group">
                  <label class="form-label">描述</label>
                  <textarea class="form-textarea" placeholder="简单描述一下..." rows="3" maxlength="500" v-model="refVal14.description" />
                </div>
                <div class="form-group">
                  <label class="form-label">封面图片</label>
                  <div class="image-upload-area">
                    <div v-if="refVal17" class="image-preview">
                      <img :src="refVal17" alt="预览" />
                      <button class="remove-image-btn" @click="zz8" type="button">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                          <line x1="18" y1="6" x2="6" y2="18" />
                          <line x1="6" y1="6" x2="18" y2="18" />
                        </svg>
                      </button>
                    </div>
                    <label v-else class="upload-placeholder">
                      <input type="file" accept="image/jpeg,image/png,image/gif,image/webp,image/bmp" @change="onChange" class="hidden-input" />
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                        <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
                        <circle cx="8.5" cy="8.5" r="1.5" />
                        <polyline points="21 15 16 10 5 21" />
                      </svg>
                      <span>点击上传图片</span>
                      <span class="upload-hint">支持 JPEG/PNG/GIF/WebP/BMP，最大 10MB</span>
                    </label>
                  </div>
                </div>
                <div class="modal-actions">
                  <button class="modal-btn cancel" @click="zz6" :disabled="refVal15"> 取消 </button>
                  <button class="modal-btn confirm primary" @click="zz9" :disabled="refVal15">{{ refVal15 ? "保存中..." : "保存" }}</button>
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
                <h3 class="modal-title">确认删除</h3>
                <p class="modal-desc"> 确定要删除评分项目"{{ refVal19?.name }}"吗？此操作不可撤销。 </p>
                <p class="modal-warning">注意：删除后会同时删除关联的所有评分和评论。</p>
                <div class="modal-actions">
                  <button class="modal-btn cancel" @click="zz13" :disabled="refVal20"> 取消 </button>
                  <button class="modal-btn confirm danger" @click="zz12" :disabled="refVal20">{{ refVal20 ? "删除中..." : "确认删除" }}</button>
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
 * Source : assets/RatingItemsListPage-DyC92LOQ.css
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
.header-breadcrumb {
  display: flex;
  align-items: center;
  gap: var(--spacing-xs);
  font-size: var(--text-sm);
  color: var(--color-text-secondary);
  margin-bottom: var(--spacing-xs);
  flex-wrap: wrap;
}
.breadcrumb-sep {
  color: var(--color-border);
}
.breadcrumb-current {
  color: var(--color-text);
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
.header-actions {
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
  animation: spin-849c66d3 .8s linear infinite;
  margin-bottom: var(--spacing-md);
}
/* ── 动画关键帧 @keyframes ── */
@keyframes spin-849c66d3 {
  to {
    transform: rotate(360deg);
  }
}
.search-bar {
  display: flex;
  gap: var(--spacing-sm);
  margin-bottom: var(--spacing-md);
}
.search-input {
  flex: 1;
  padding: var(--spacing-sm) var(--spacing-md);
  font-size: var(--text-sm);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  background: var(--color-card);
  color: var(--color-text);
  transition: border-color var(--transition-fast);
}
.search-input:focus {
  outline: none;
  border-color: var(--color-primary);
}
.search-input::placeholder {
  color: var(--color-text-placeholder);
}
.search-btn {
  padding: var(--spacing-sm);
  background: var(--color-primary);
  color: #fff;
  border: none;
  border-radius: var(--radius-md);
  cursor: pointer;
  transition: background var(--transition-fast);
}
.search-btn:hover {
  background: var(--color-primary-dark);
}
.search-btn svg {
  width: 18px;
  height: 18px;
}
.status-tabs {
  position: relative;
  display: flex;
  gap: 2px;
  margin-bottom: var(--spacing-md);
  padding: 3px;
  background: var(--color-card);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  overflow-x: auto;
  -webkit-overflow-scrolling: touch;
  scrollbar-width: none;
}
.status-tabs::-webkit-scrollbar {
  display: none;
}
.status-tab {
  flex: 1;
  min-width: 60px;
  padding: var(--spacing-xs) var(--spacing-sm);
  font-size: var(--text-xs);
  font-weight: var(--font-medium);
  color: var(--color-text-secondary);
  background: transparent;
  border: none;
  border-radius: var(--radius-md);
  cursor: pointer;
  transition:
    color .2s ease,
    background-color .3s ease,
    transform .2s ease;
  text-align: center;
  white-space: nowrap;
}
.status-tab:hover {
  color: var(--color-text);
}
.status-tab:active {
  transform: scale(.95);
}
.status-tab.active {
  color: var(--color-primary);
  background: var(--color-primary-bg);
}
.content-slide-wrapper {
  animation-fill-mode: both;
}
.content-slide-wrapper.slide-left {
  animation: slideInFromRight-849c66d3 .3s ease;
}
.content-slide-wrapper.slide-right {
  animation: slideInFromLeft-849c66d3 .3s ease;
}
/* ── 动画关键帧 @keyframes ── */
@keyframes slideInFromRight-849c66d3 {
  0% {
    opacity: 0;
    transform: translate(30px);
  }
  to {
    opacity: 1;
    transform: translate(0);
  }
}
/* ── 动画关键帧 @keyframes ── */
@keyframes slideInFromLeft-849c66d3 {
  0% {
    opacity: 0;
    transform: translate(-30px);
  }
  to {
    opacity: 1;
    transform: translate(0);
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
  margin-bottom: var(--spacing-md);
}
.empty-action-btn {
  padding: var(--spacing-sm) var(--spacing-lg);
  font-size: var(--text-sm);
  font-weight: var(--font-medium);
  color: #fff;
  background: var(--color-primary);
  border: none;
  border-radius: var(--radius-md);
  cursor: pointer;
  transition: all var(--transition-fast);
}
.empty-action-btn:hover {
  background: var(--color-primary-dark);
}
.items-list {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-md);
}
.item-card {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-sm);
  padding: var(--spacing-md);
  background: var(--color-card);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  cursor: pointer;
  transition: all var(--transition-fast);
}
.item-card:hover {
  border-color: var(--color-primary);
  box-shadow: 0 2px 8px #0000000f;
}
.item-cover {
  width: 60px;
  height: 60px;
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
  width: 24px;
  height: 24px;
}
.item-info {
  flex: 1;
  min-width: 0;
}
.item-header {
  display: flex;
  align-items: center;
  gap: var(--spacing-sm);
  margin-bottom: 4px;
  flex-wrap: wrap;
}
.item-name {
  font-size: var(--text-sm);
  font-weight: var(--font-semibold);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.status-badge {
  font-size: 10px;
  font-weight: var(--font-semibold);
  padding: 2px 6px;
  border-radius: var(--radius-sm);
  flex-shrink: 0;
}
.status-badge.status-enabled {
  background: var(--color-success-bg);
  color: var(--color-success);
}
.status-badge.status-disabled {
  background: var(--color-border);
  color: var(--color-text-secondary);
}
.item-desc {
  font-size: var(--text-xs);
  color: var(--color-text-secondary);
  margin-bottom: 4px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.item-meta {
  display: flex;
  align-items: center;
  gap: var(--spacing-xs);
  font-size: var(--text-xs);
  color: var(--color-text-placeholder);
  flex-wrap: wrap;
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
  align-items: center;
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
.action-btn.toggle {
  background: var(--color-info-bg);
  color: var(--color-info);
}
.action-btn.toggle:hover {
  background: var(--color-info);
  color: #fff;
}
.action-btn.toggle.is-enabled {
  background: var(--color-warning-bg);
  color: var(--color-warning);
}
.action-btn.toggle.is-enabled:hover {
  background: var(--color-warning);
  color: #fff;
}
.action-btn.edit {
  background: var(--color-border);
  color: var(--color-text-secondary);
}
.action-btn.edit:hover {
  background: var(--color-text-placeholder);
  color: #fff;
}
.action-btn.delete {
  background: var(--color-error-bg);
  color: var(--color-error);
}
.action-btn.delete:hover {
  background: var(--color-error);
  color: #fff;
}
.arrow-icon {
  color: var(--color-text-placeholder);
  margin-left: auto;
}
.arrow-icon svg {
  width: 16px;
  height: 16px;
}
.pagination {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: var(--spacing-md);
  margin-top: var(--spacing-lg);
}
.page-btn {
  padding: var(--spacing-xs) var(--spacing-md);
  font-size: var(--text-sm);
  color: var(--color-text);
  background: var(--color-card);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  cursor: pointer;
  transition: all var(--transition-fast);
}
.page-btn:hover:not(:disabled) {
  border-color: var(--color-primary);
  color: var(--color-primary);
}
.page-btn:disabled {
  opacity: .5;
  cursor: not-allowed;
}
.page-info {
  font-size: var(--text-sm);
  color: var(--color-text-secondary);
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
.form-group {
  margin-bottom: var(--spacing-md);
}
.form-label {
  display: block;
  font-size: var(--text-sm);
  font-weight: var(--font-medium);
  margin-bottom: var(--spacing-xs);
}
.form-input,
.form-textarea {
  width: 100%;
  padding: var(--spacing-sm) var(--spacing-md);
  font-size: var(--text-sm);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  background: var(--color-bg);
  color: var(--color-text);
  transition: border-color var(--transition-fast);
  font-family: inherit;
}
.form-textarea {
  resize: vertical;
  min-height: 80px;
}
.form-input:focus,
.form-textarea:focus {
  outline: none;
  border-color: var(--color-primary);
}
.form-input::placeholder,
.form-textarea::placeholder {
  color: var(--color-text-placeholder);
}
.image-upload-area {
  width: 100%;
}
.image-preview {
  position: relative;
  width: 100%;
  max-width: 200px;
  aspect-ratio: 16/9;
  border-radius: var(--radius-md);
  overflow: hidden;
}
.image-preview img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.remove-image-btn {
  position: absolute;
  top: 8px;
  right: 8px;
  width: 24px;
  height: 24px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #0009;
  color: #fff;
  border: none;
  border-radius: 50%;
  cursor: pointer;
  transition: background var(--transition-fast);
}
.remove-image-btn:hover {
  background: var(--color-error);
}
.remove-image-btn svg {
  width: 14px;
  height: 14px;
}
.upload-placeholder {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: var(--spacing-xs);
  width: 100%;
  max-width: 200px;
  aspect-ratio: 16/9;
  border: 2px dashed var(--color-border);
  border-radius: var(--radius-md);
  color: var(--color-text-secondary);
  cursor: pointer;
  transition: all var(--transition-fast);
  text-align: center;
  padding: var(--spacing-sm);
}
.upload-placeholder:hover {
  border-color: var(--color-primary);
  color: var(--color-primary);
}
.upload-placeholder svg {
  width: 32px;
  height: 32px;
  flex-shrink: 0;
}
.upload-placeholder span {
  font-size: var(--text-sm);
  white-space: nowrap;
}
.upload-hint {
  font-size: var(--text-xs) !important;
  color: var(--color-text-placeholder) !important;
  white-space: normal !important;
  line-height: 1.3;
}
.hidden-input {
  display: none;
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
  .page-header-section {
    margin-bottom: var(--spacing-lg);
  }
  .header-main {
    flex-direction: row;
    justify-content: space-between;
    align-items: flex-start;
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
  .status-tab {
    font-size: var(--text-sm);
    padding: var(--spacing-sm) var(--spacing-md);
  }
  .item-cover {
    width: 80px;
    height: 80px;
  }
  .item-name {
    font-size: var(--text-base);
  }
  .item-desc,
  .item-meta {
    font-size: var(--text-sm);
  }
  .status-badge {
    font-size: var(--text-xs);
    padding: 3px 8px;
  }
  .action-btn {
    padding: 6px 16px;
    font-size: var(--text-sm);
  }
}
</style>
