import { nextTick, onMounted, ref, useRouter, useToast, useUserStore, watch } from "@/shared/runtime";
<script setup>
import { PageBreadcrumb } from "@/components/PageBreadcrumb.vue";
import { PageFooter } from "@/components/PageFooter.vue";
import { PageHeader } from "@/components/PageHeader.vue";
import { createCollections } from "@/api/rating";
import { createCollectionsImage } from "@/api/rating";
import { deleteCollections } from "@/api/rating";
import { deleteCollectionsImage } from "@/api/rating";
import { getCollectionsById } from "@/api/rating";



import { statusLabel_zb47 } from "@/api/ratingConst";
import { updateCollections } from "@/api/rating";
import { updateCollectionsStatus } from "@/api/rating";





const useRouter1 = useRouter();
const useUserStore1 = useUserStore();
const useToast1 = useToast();
const refVal = ref(true);
const refVal2 = ref([]);
const refVal3 = ref(0);
const refVal4 = ref(1);
const refVal5 = ref(20);
const refVal6 = ref("all");
const list = [
    "all",
    1,
    0
];
const refVal7 = ref("");
const refVal8 = ref(false);
const refVal9 = ref(false);
const refVal10 = ref("create");
const refVal11 = ref(null);
const refVal12 = ref({
    name: "",
    description: "",
    sortOrder: 0
});
const refVal13 = ref(false);
const refVal14 = ref(null);
const refVal15 = ref(null);
const refVal16 = ref(false);
const refVal17 = ref(null);
const refVal18 = ref(false);
async function zz0() {
    try {
        const obj = {
            page: refVal4.value,
            size: refVal5.value
        };
        if (refVal6.value !== "all") {
            obj.status = refVal6.value;
        }
        const val1 = await getCollectionsById(obj);
        if (val1.data.code === 200) {
            refVal2.value = val1.data.data.items;
            refVal3.value = val1.data.data.total;
        } else {
            useToast1.error(val1.data.message || "获取合集列表失败");
        }
    } catch  {
        useToast1.error("获取合集列表失败");
    }
}
async function zz1() {
    refVal.value = true;
    try {
        await zz0();
    } finally{
        refVal.value = false;
    }
}
function zz2() {
    refVal10.value = "create";
    refVal11.value = null;
    refVal12.value = {
        name: "",
        description: "",
        sortOrder: 0
    };
    refVal14.value = null;
    refVal15.value = null;
    refVal9.value = true;
}
function zz3(val1, val2) {
    val2.stopPropagation();
    refVal10.value = "edit";
    refVal11.value = val1;
    refVal12.value = {
        name: val1.name,
        description: val1.description || "",
        sortOrder: val1.sortOrder
    };
    refVal14.value = null;
    refVal15.value = val1.coverUrl;
    refVal9.value = true;
}
function zz4() {
    refVal9.value = false;
    refVal11.value = null;
    refVal12.value = {
        name: "",
        description: "",
        sortOrder: 0
    };
    refVal14.value = null;
    refVal15.value = null;
}
function onChange({ target }) {
    if (target.files && target.files[0]) {
        const val3 = target.files[0];
        if (![
            "image/jpeg",
            "image/png",
            "image/gif",
            "image/webp",
            "image/bmp"
        ].includes(val3.type)) {
            useToast1.error("只支持 JPEG/PNG/GIF/WebP/BMP 格式");
            return;
        }
        if (val3.size > 10 * 1024 * 1024) {
            useToast1.error("图片大小不能超过 10MB");
            return;
        }
        refVal14.value = val3;
        const filereader = new FileReader();
        filereader.onload = (val4)=>{
            refVal15.value = val4.target?.result;
        };
        filereader.readAsDataURL(val3);
    }
}
function zz6() {
    refVal14.value = null;
    refVal15.value = null;
}
async function zz7() {
    if (!refVal12.value.name.trim()) {
        useToast1.error("请填写名称");
        return;
    }
    refVal13.value = true;
    try {
        if (refVal10.value === "create") {
            const val1 = await createCollections(refVal12.value);
            if (val1.data.code === 200) {
                if (refVal14.value) {
                    await createCollectionsImage(val1.data.data.id, refVal14.value);
                }
                useToast1.success("创建成功");
                zz4();
                await zz0();
            } else {
                useToast1.error(val1.data.message || "创建失败");
            }
        } else if (refVal11.value) {
            const obj = {
                name: refVal12.value.name,
                description: refVal12.value.description,
                sortOrder: refVal12.value.sortOrder
            };
            const val1 = await updateCollections(refVal11.value.id, obj);
            if (val1.data.code === 200) {
                if (refVal14.value) {
                    await createCollectionsImage(refVal11.value.id, refVal14.value);
                } else if (!refVal15.value && refVal11.value.coverUrl) {
                    await deleteCollectionsImage(refVal11.value.id);
                }
                useToast1.success("更新成功");
                zz4();
                await zz0();
            } else {
                useToast1.error(val1.data.message || "更新失败");
            }
        }
    } catch  {
        useToast1.error(refVal10.value === "create" ? "创建失败" : "更新失败");
    } finally{
        refVal13.value = false;
    }
}
async function zz8(val1, val2) {
    val2.stopPropagation();
    const status = val1.status === 1 ? 0 : 1;
    try {
        const val4 = await updateCollectionsStatus(val1.id, {
            status
        });
        if (val4.data.code === 200) {
            useToast1.success(status === 1 ? "已启用" : "已禁用");
            await zz0();
        } else {
            useToast1.error(val4.data.message || "操作失败");
        }
    } catch  {
        useToast1.error("操作失败");
    }
}
function zz9(val1, val2) {
    val2.stopPropagation();
    refVal17.value = val1;
    refVal16.value = true;
}
async function zz10() {
    if (refVal17.value) {
        refVal18.value = true;
        try {
            const val1 = await deleteCollections(refVal17.value.id);
            if (val1.data.code === 200) {
                useToast1.success("已删除");
                refVal16.value = false;
                refVal17.value = null;
                await zz0();
            } else {
                useToast1.error(val1.data.message || "删除失败");
            }
        } catch  {
            useToast1.error("删除失败");
        } finally{
            refVal18.value = false;
        }
    }
}
function zz11() {
    refVal16.value = false;
    refVal17.value = null;
}
function zz12(val1) {
    useRouter1.push(`/admin/rating/collections/${val1.id}`);
}
function zz13() {
    useRouter1.push("/admin/rating");
}
function zz14(createdAt) {
    return new Date(createdAt).toLocaleDateString("zh-CN", {
        year: "numeric",
        month: "2-digit",
        day: "2-digit"
    });
}
onMounted(()=>{
    if (!useUserStore1.isLoggedIn || !useUserStore1.canManageRating) {
        useToast1.error("无权访问此页面");
        useRouter1.push("/");
        return;
    }
    zz1();
});
watch(refVal6, (val1, val2)=>{
    if (val2 === undefined) {
        return;
    }
    const val3 = list.indexOf(val2);
    const val4 = list.indexOf(val1);
    refVal7.value = val4 > val3 ? "left" : "right";
    refVal8.value = true;
    zz0();
    nextTick(()=>{
        setTimeout(()=>{
            refVal8.value = false;
            refVal7.value = "";
        }, 300);
    });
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
          <div class="header-main">
            <div class="header-text">
              <h1 class="page-title">合集管理</h1>
              <p class="page-subtitle">管理评分项目合集</p>
            </div>
            <div class="header-actions">
              <button class="action-button secondary" @click="zz13">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <polyline points="15 18 9 12 15 6" />
                </svg>
                 返回 
              </button>
              <button class="action-button primary" @click="zz2">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <line x1="12" y1="5" x2="12" y2="19" />
                  <line x1="5" y1="12" x2="19" y2="12" />
                </svg>
                 添加合集 
              </button>
            </div>
          </div>
        </div>
        <div v-if="refVal" class="loading-container">
          <div class="loading-spinner" />
          <p>加载中...</p>
        </div>
        <template v-else>
          <div class="status-tabs">
            <button class="status-tab" :class='{ active: refVal6 === "all" }' @click='refVal6 = "all"'> 全部 </button>
            <button class="status-tab" :class="{ active: refVal6 === 1 }" @click="refVal6 = 1"> 启用 </button>
            <button class="status-tab" :class="{ active: refVal6 === 0 }" @click="refVal6 = 0"> 禁用 </button>
          </div>
          <div class="content-slide-wrapper" :class='{ "slide-left": refVal8 &amp;&amp; refVal7 === "left", "slide-right": refVal8 &amp;&amp; refVal7 === "right" }'>
            <div v-if="refVal2.length === 0" class="empty-container">
              <div class="empty-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="3" y="3" width="7" height="7"></rect><rect x="14" y="3" width="7" height="7"></rect><rect x="3" y="14" width="7" height="7"></rect><rect x="14" y="14" width="7" height="7"></rect></svg></div>
              <h2>{{ refVal6 === "all" ? "暂无合集" : "暂无相关合集" }}</h2>
              <p>{{ refVal6 === "all" ? "还没有添加任何合集" : "没有找到该状态的合集" }}</p>
              <button v-if="refVal6 === 'all'" class="empty-action-btn" @click="zz2"> 添加第一个合集 </button>
            </div>
            <div v-else class="items-list">
              <div v-for="item in refVal2" :key="item.id" class="item-card" @click="zz12(item)">
                <div class="item-cover">
                  <img v-if="item.coverUrl" :src="item.coverUrl" :alt="item.name" class="cover-image" />
                  <div v-else class="cover-placeholder">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                      <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
                      <circle cx="8.5" cy="8.5" r="1.5" />
                      <polyline points="21 15 16 10 5 21" />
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
                    <span class="meta-item">{{ item.itemCount }} 个项目</span>
                    <span class="meta-divider">·</span>
                    <span class="meta-item">排序: {{ item.sortOrder }}</span>
                    <span class="meta-divider">·</span>
                    <span class="meta-item">{{ zz14(item.createdAt) }}</span>
                  </div>
                </div>
                <div class="item-actions">
                  <button class="action-btn toggle" :class='{ "is-enabled": item.status === 1 }' @click="zz8(item, $event)">{{ item.status === 1 ? "禁用" : "启用" }}</button>
                  <button class="action-btn edit" @click="zz3(item, $event)"> 编辑 </button>
                  <button class="action-btn delete" @click="zz9(item, $event)"> 删除 </button>
                  <div class="arrow-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <polyline points="9 18 15 12 9 6" />
                    </svg>
                  </div>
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
        <div v-if="refVal9" class="modal-overlay" @click.self="zz4">
          <Transition name="modal-scale" appear>
            <template v-slot:default>
              <div v-if="refVal9" class="modal-content modal-large" @click.stop>
                <h3 class="modal-title">{{ refVal10 === "create" ? "添加合集" : "编辑合集" }}</h3>
                <div class="form-group">
                  <label class="form-label">名称 *</label>
                  <input type="text" class="form-input" placeholder="例如：新年晚会合集" maxlength="50" v-model="refVal12.name" />
                </div>
                <div class="form-group">
                  <label class="form-label">描述</label>
                  <textarea class="form-textarea" placeholder="简单描述一下这个合集..." rows="3" maxlength="200" v-model="refVal12.description" />
                </div>
                <div class="form-group">
                  <label class="form-label">排序权重</label>
                  <input type="number" class="form-input" placeholder="数字越小排序越靠前" min="0" v-model.number="refVal12.sortOrder" />
                  <p class="form-hint">数字越小排序越靠前，默认为0</p>
                </div>
                <div class="form-group">
                  <label class="form-label">封面图片</label>
                  <div class="image-upload-area">
                    <div v-if="refVal15" class="image-preview">
                      <img :src="refVal15" alt="预览" />
                      <button class="remove-image-btn" @click="zz6" type="button">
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
                  <button class="modal-btn cancel" @click="zz4" :disabled="refVal13"> 取消 </button>
                  <button class="modal-btn confirm primary" @click="zz7" :disabled="refVal13">{{ refVal13 ? "保存中..." : "保存" }}</button>
                </div>
              </div>
            </template>
          </Transition>
        </div>
      </template>
    </Transition>
    <Transition name="modal-fade">
      <template v-slot:default>
        <div v-if="refVal16" class="modal-overlay" @click.self="zz11">
          <Transition name="modal-scale" appear>
            <template v-slot:default>
              <div v-if="refVal16" class="modal-content" @click.stop>
                <h3 class="modal-title">确认删除</h3>
                <p class="modal-desc"> 确定要删除合集"{{ refVal17?.name }}"吗？此操作不可撤销。 </p>
                <p class="modal-warning">注意：删除合集不会删除其中的评分项目。</p>
                <div class="modal-actions">
                  <button class="modal-btn cancel" @click="zz11" :disabled="refVal18"> 取消 </button>
                  <button class="modal-btn confirm danger" @click="zz10" :disabled="refVal18">{{ refVal18 ? "删除中..." : "确认删除" }}</button>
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
 * Source : assets/RatingCollectionsPage-BqJJH2dS.css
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
  animation: spin-1f648761 .8s linear infinite;
  margin-bottom: var(--spacing-md);
}
/* ── 动画关键帧 @keyframes ── */
@keyframes spin-1f648761 {
  to {
    transform: rotate(360deg);
  }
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
  animation: slideInFromRight-1f648761 .3s ease;
}
.content-slide-wrapper.slide-right {
  animation: slideInFromLeft-1f648761 .3s ease;
}
/* ── 动画关键帧 @keyframes ── */
@keyframes slideInFromRight-1f648761 {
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
@keyframes slideInFromLeft-1f648761 {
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
.form-hint {
  font-size: var(--text-xs);
  color: var(--color-text-placeholder);
  margin-top: var(--spacing-xs);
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
