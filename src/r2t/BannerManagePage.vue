import { withDirectives, createAdminBanner, deleteAdminBanner, getAdminBanners, nextTick, onMounted, ref, toggleAdminBannerStatus, updateAdminBanner, useRouter, useToast, useUserStore, watch } from "@/shared/runtime";
<script setup>
import { ref } from "vue";
import { PageBreadcrumb } from "@/components/PageBreadcrumb.vue";
import { PageFooter } from "@/components/PageFooter.vue";
import { PageHeader } from "@/components/PageHeader.vue";









import { uploadFiles } from "@/api/rating";




const fileInputRef = ref(null);

const useRouter1 = useRouter();
const useUserStore1 = useUserStore();
const useToast1 = useToast();
const refVal = ref(true);
const refVal2 = ref([]);
const refVal3 = ref("all");
const list = [
    "all",
    "enabled",
    "disabled"
];
const refVal4 = ref("");
const refVal5 = ref(false);
watch(refVal3, (val1, val3)=>{
    if (!val3) {
        return;
    }
    const val4 = list.indexOf(val3);
    const val5 = list.indexOf(val1);
    refVal4.value = val5 > val4 ? "left" : "right";
    refVal5.value = true;
    nextTick(()=>{
        setTimeout(()=>{
            refVal5.value = false;
            refVal4.value = "";
        }, 300);
    });
});
const refVal6 = ref(false);
const refVal7 = ref(null);
const refVal8 = ref(false);
const refVal9 = ref(false);
const refVal10 = ref(false);
const refVal11 = ref(false);
const refVal12 = ref(null);
const refVal13 = ref(null);
const refVal14 = ref(false);
const refVal15 = ref({
    title: "",
    description: "",
    imageUrl: "",
    linkUrl: "",
    linkType: "none",
    position: "home",
    sortOrder: 0,
    startTime: null,
    endTime: null
});
const val2 = applyDirectives(()=>{
    if (refVal3.value === "all") {
        return refVal2.value;
    }
    const val1 = refVal3.value === "enabled" ? 1 : 0;
    return refVal2.value.filter((val3)=>val3.status === val1);
});
async function zz0() {
    try {
        const adminBanners = await getAdminBanners();
        refVal2.value = adminBanners;
    } catch  {
        useToast1.error("获取轮播图列表失败");
    } finally{
        refVal.value = false;
    }
}
function zz1(status) {
    if (status === 1) {
        return {
            label: "启用",
            class: "status-enabled"
        };
    }
    return {
        label: "禁用",
        class: "status-disabled"
    };
}
function zz2(linkType) {
    return ({
        internal: "站内",
        external: "站外",
        none: "无"
    })[linkType] || linkType;
}
function zz3() {
    refVal13.value?.click();
}
async function onChange({ target }) {
    const val4 = target.files?.[0];
    if (val4) {
        if (!val4.type.startsWith("image/")) {
            useToast1.error("请选择图片文件");
            return;
        }
        if (val4.size > 20 * 1024 * 1024) {
            useToast1.error("图片大小不能超过 20MB");
            return;
        }
        refVal14.value = true;
        try {
            const val5 = await uploadFiles(val4, "banner");
            refVal15.value.imageUrl = val5.data.data.fileUrl;
            useToast1.success("图片上传成功");
        } catch  {
            useToast1.error("图片上传失败");
        } finally{
            refVal14.value = false;
            target.value = "";
        }
    }
}
function zz5() {
    refVal15.value.imageUrl = "";
}
async function zz6(val1, val3) {
    val3.stopPropagation();
    try {
        const adminBannerStatus = await toggleAdminBannerStatus(val1.id);
        const val5 = refVal2.value.findIndex((val6)=>val6.id === val1.id);
        if (val5 !== -1) {
            refVal2.value[val5] = adminBannerStatus;
        }
        useToast1.success(adminBannerStatus.status === 1 ? "已启用" : "已禁用");
    } catch  {
        useToast1.error("操作失败");
    }
}
function zz7() {
    refVal10.value = false;
    refVal12.value = null;
    refVal15.value = {
        title: "",
        description: "",
        imageUrl: "",
        linkUrl: "",
        linkType: "none",
        position: "home",
        sortOrder: 0,
        startTime: null,
        endTime: null
    };
    refVal9.value = true;
}
function zz8(val1, val3) {
    refVal10.value = true;
    refVal12.value = val1;
    refVal15.value = {
        title: val1.title,
        description: val1.description || "",
        imageUrl: val1.imageUrl,
        linkUrl: val1.linkUrl || "",
        linkType: val1.linkType,
        position: val1.position,
        sortOrder: val1.sortOrder,
        startTime: val1.startTime,
        endTime: val1.endTime
    };
    refVal9.value = true;
}
function zz9() {
    refVal9.value = false;
    refVal12.value = null;
}
async function zz10() {
    if (!refVal15.value.title.trim()) {
        useToast1.error("请输入标题");
        return;
    }
    if (!refVal15.value.imageUrl.trim()) {
        useToast1.error("请上传图片");
        return;
    }
    refVal11.value = true;
    try {
        if (refVal10.value && refVal12.value) {
            const obj = {
                title: refVal15.value.title,
                description: refVal15.value.description || undefined,
                imageUrl: refVal15.value.imageUrl,
                linkUrl: refVal15.value.linkUrl || undefined,
                linkType: refVal15.value.linkType,
                position: refVal15.value.position,
                sortOrder: refVal15.value.sortOrder,
                startTime: refVal15.value.startTime,
                endTime: refVal15.value.endTime
            };
            const adminBanner = await updateAdminBanner(refVal12.value.id, obj);
            const val3 = refVal2.value.findIndex((val4)=>val4.id === refVal12.value.id);
            if (val3 !== -1) {
                refVal2.value[val3] = adminBanner;
            }
            useToast1.success("更新成功");
        } else {
            const adminBanner = await createAdminBanner(refVal15.value);
            refVal2.value.unshift(adminBanner);
            useToast1.success("创建成功");
        }
        zz9();
    } catch  {
        useToast1.error(refVal10.value ? "更新失败" : "创建失败");
    } finally{
        refVal11.value = false;
    }
}
function zz11(val1, val3) {
    val3.stopPropagation();
    refVal7.value = val1;
    refVal6.value = true;
}
async function zz12() {
    if (refVal7.value) {
        refVal8.value = true;
        try {
            await deleteAdminBanner(refVal7.value.id);
            refVal2.value = refVal2.value.filter((val1)=>val1.id !== refVal7.value.id);
            useToast1.success("删除成功");
            refVal6.value = false;
            refVal7.value = null;
        } catch  {
            useToast1.error("删除失败");
        } finally{
            refVal8.value = false;
        }
    }
}
function zz13() {
    refVal6.value = false;
    refVal7.value = null;
}
function zz14(createdAt) {
    if (createdAt) {
        return new Date(createdAt).toLocaleDateString("zh-CN", {
            year: "numeric",
            month: "2-digit",
            day: "2-digit"
        });
    }
    return "-";
}
onMounted(()=>{
    if (!useUserStore1.isLoggedIn || !useUserStore1.canManageBanners) {
        useToast1.error("无权访问此页面");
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
        <div class="page-header-section">
          <div class="header-main">
            <div class="header-text">
              <h1 class="page-title">轮播图管理</h1>
              <p class="page-subtitle">管理首页轮播图展示</p>
            </div>
            <div class="header-actions">
              <button class="action-button primary" @click="zz7">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <line x1="12" y1="5" x2="12" y2="19" />
                  <line x1="5" y1="12" x2="19" y2="12" />
                </svg>
                 添加轮播图 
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
            <button class="status-tab" :class='{ active: refVal3 === "all" }' @click='refVal3 = "all"'> 全部 </button>
            <button class="status-tab" :class='{ active: refVal3 === "enabled" }' @click='refVal3 = "enabled"'> 已启用 </button>
            <button class="status-tab" :class='{ active: refVal3 === "disabled" }' @click='refVal3 = "disabled"'> 已禁用 </button>
          </div>
          <div class="content-slide-wrapper" :class='{ "slide-left": refVal5 &amp;&amp; refVal4 === "left", "slide-right": refVal5 &amp;&amp; refVal4 === "right" }'>
            <div v-if="val2.length === 0" class="empty-container">
              <div class="empty-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="2" y="3" width="20" height="14" rx="2" ry="2"></rect><line x1="8" y1="21" x2="16" y2="21"></line><line x1="12" y1="17" x2="12" y2="21"></line></svg></div>
              <h2>{{ refVal3 === "all" ? "暂无轮播图" : "暂无相关轮播图" }}</h2>
              <p>{{ refVal3 === "all" ? "还没有添加任何轮播图" : "没有找到该状态的轮播图" }}</p>
              <button v-if="refVal3 === 'all'" class="empty-action-btn" @click="zz7"> 添加第一个轮播图 </button>
            </div>
            <div v-else class="banners-list">
              <div v-for="item in val2" :key="item.id" class="banner-card" @click="zz8(item)">
                <div class="banner-cover">
                  <img v-if="item.imageUrl" :src="item.imageUrl" :alt="item.title" class="cover-image" />
                  <div v-else class="cover-placeholder">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                      <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
                      <line x1="8" y1="21" x2="16" y2="21" />
                      <line x1="12" y1="17" x2="12" y2="21" />
                    </svg>
                  </div>
                </div>
                <div class="banner-info">
                  <div class="banner-header">
                    <h3 class="banner-name">{{ item.title }}</h3>
                    <span class="status-badge" :class="zz1(item.status).class">{{ zz1(item.status).label }}</span>
                  </div>
                  <p v-if="item.description" class="banner-desc">{{ item.description }}</p>
                  <div class="banner-meta">
                    <span class="meta-item">排序: {{ item.sortOrder }}</span>
                    <span class="meta-divider">·</span>
                    <span class="meta-item">链接: {{ zz2(item.linkType) }}</span>
                    <span class="meta-divider">·</span>
                    <span class="meta-item">{{ zz14(item.createdAt) }}</span>
                  </div>
                </div>
                <div class="banner-actions">
                  <button class="action-btn" :class='item.status === 1 ? "disable" : "enable"' @click="zz6(item, $event)">{{ item.status === 1 ? "禁用" : "启用" }}</button>
                  <button class="action-btn delete" @click="zz11(item, $event)"> 删除 </button>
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
    <div v-if="refVal9" class="modal-overlay" @click.self="zz9">
      <div class="modal-content modal-lg">
        <h3 class="modal-title">{{ refVal10 ? "编辑轮播图" : "添加轮播图" }}</h3>
        <div class="form-group">
          <label class="form-label">
             标题 
            <span class="required">*</span>
          </label>
          <input type="text" class="form-input" placeholder="请输入标题" maxlength="100" v-model="refVal15.title" />
        </div>
        <div class="form-group">
          <label class="form-label">描述</label>
          <textarea class="form-textarea" placeholder="请输入描述（可选）" maxlength="500" rows="2" v-model="refVal15.description" />
        </div>
        <div class="form-group">
          <label class="form-label">
             轮播图图片 
            <span class="required">*</span>
          </label>
          <input ref="fileInputRef" type="file" accept="image/*" class="file-input-hidden" @change="onChange" />
          <div v-if="refVal15.imageUrl" class="uploaded-image-wrapper">
            <img :src="refVal15.imageUrl" alt="预览" class="uploaded-image" />
            <div class="image-actions">
              <button type="button" class="image-action-btn replace" @click="zz3" :disabled="refVal14">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                  <polyline points="17 8 12 3 7 8" />
                  <line x1="12" y1="3" x2="12" y2="15" />
                </svg>
                 更换 
              </button>
              <button type="button" class="image-action-btn remove" @click="zz5" :disabled="refVal14">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <polyline points="3 6 5 6 21 6" />
                  <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                </svg>
                 移除 
              </button>
            </div>
          </div>
          <div v-else class="upload-area" :class="{ uploading: refVal14 }" @click="zz3">
            <div v-if="refVal14" class="upload-loading">
              <div class="upload-spinner" />
              <span>上传中...</span>
            </div>
            <template v-else>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="17 8 12 3 7 8"></polyline><line x1="12" y1="3" x2="12" y2="15"></line></svg><span class="upload-text">点击上传图片</span><span class="upload-hint">支持 JPG、PNG、GIF，不超过 20MB</span>
            </template>
          </div>
        </div>
        <div class="form-row">
          <div class="form-group">
            <label class="form-label">链接类型</label>
            <select class="form-select" v-model="refVal15.linkType">
              <option value="none">不跳转</option>
              <option value="internal">站内链接</option>
              <option value="external">站外链接</option>
            </select>
          </div>
          <div class="form-group">
            <label class="form-label">排序</label>
            <input type="number" class="form-input" placeholder="0" min="0" v-model.number="refVal15.sortOrder" />
          </div>
        </div>
        <div v-if='refVal15.linkType !== "none"' class="form-group">
          <label class="form-label">跳转链接</label>
          <input type="url" class="form-input" :placeholder='refVal15.linkType === "internal" ? "如: /ticket" : "如: https://example.com"' v-model="refVal15.linkUrl" />
        </div>
        <div class="form-row">
          <div class="form-group">
            <label class="form-label">生效开始时间</label>
            <input type="datetime-local" class="form-input" v-model="refVal15.startTime" />
          </div>
          <div class="form-group">
            <label class="form-label">生效结束时间</label>
            <input type="datetime-local" class="form-input" v-model="refVal15.endTime" />
          </div>
        </div>
        <div class="modal-actions">
          <button class="modal-btn cancel" @click="zz9" :disabled="refVal11"> 取消 </button>
          <button class="modal-btn confirm" @click="zz10" :disabled="refVal11">{{ refVal11 ? "保存中..." : "保存" }}</button>
        </div>
      </div>
    </div>
    <div v-if="refVal6" class="modal-overlay" @click.self="zz13">
      <div class="modal-content">
        <h3 class="modal-title">确认删除</h3>
        <p class="modal-desc"> 确定要删除轮播图"{{ refVal7?.title }}"吗？此操作不可撤销。 </p>
        <div class="modal-actions">
          <button class="modal-btn cancel" @click="zz13" :disabled="refVal8"> 取消 </button>
          <button class="modal-btn confirm danger" @click="zz12" :disabled="refVal8">{{ refVal8 ? "删除中..." : "确认删除" }}</button>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
/*!
 * Smart-restored (UTF-8 decoded) CSS — annotated
 * Source : assets/BannerManagePage-Dxqboc9I.css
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
  animation: spin-9e679418 .8s linear infinite;
  margin-bottom: var(--spacing-md);
}
/* ── 动画关键帧 @keyframes ── */
@keyframes spin-9e679418 {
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
  animation: slideInFromRight-9e679418 .3s ease;
}
.content-slide-wrapper.slide-right {
  animation: slideInFromLeft-9e679418 .3s ease;
}
/* ── 动画关键帧 @keyframes ── */
@keyframes slideInFromRight-9e679418 {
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
@keyframes slideInFromLeft-9e679418 {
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
.banners-list {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-md);
}
.banner-card {
  display: flex;
  align-items: center;
  gap: var(--spacing-md);
  padding: var(--spacing-md);
  background: var(--color-card);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  cursor: pointer;
  transition: all var(--transition-fast);
}
.banner-card:hover {
  border-color: var(--color-primary);
  box-shadow: 0 2px 8px #0000000f;
}
.banner-cover {
  width: 80px;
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
.banner-info {
  flex: 1;
  min-width: 0;
}
.banner-header {
  display: flex;
  align-items: center;
  gap: var(--spacing-sm);
  margin-bottom: 4px;
  flex-wrap: wrap;
}
.banner-name {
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
.banner-desc {
  font-size: var(--text-xs);
  color: var(--color-text-secondary);
  margin-bottom: 4px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.banner-meta {
  display: flex;
  align-items: center;
  gap: var(--spacing-xs);
  font-size: var(--text-xs);
  color: var(--color-text-placeholder);
}
.meta-divider {
  color: var(--color-border);
}
.banner-actions {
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
.action-btn.enable {
  background: var(--color-success-bg);
  color: var(--color-success);
}
.action-btn.enable:hover {
  background: var(--color-success);
  color: #fff;
}
.action-btn.disable {
  background: var(--color-warning-bg);
  color: var(--color-warning);
}
.action-btn.disable:hover {
  background: var(--color-warning);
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
}
.modal-content.modal-lg {
  max-width: 500px;
  max-height: 85vh;
  overflow-y: auto;
}
.modal-title {
  font-size: var(--text-lg);
  font-weight: var(--font-semibold);
  margin-bottom: var(--spacing-md);
}
.modal-desc {
  font-size: var(--text-sm);
  color: var(--color-text-secondary);
  margin-bottom: var(--spacing-lg);
}
.form-group {
  margin-bottom: var(--spacing-md);
}
.form-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: var(--spacing-md);
}
.form-label {
  display: block;
  font-size: var(--text-sm);
  font-weight: var(--font-medium);
  color: var(--color-text);
  margin-bottom: var(--spacing-xs);
}
.form-label .required {
  color: var(--color-error);
}
.form-input,
.form-select,
.form-textarea {
  width: 100%;
  padding: var(--spacing-sm);
  font-size: var(--text-sm);
  color: var(--color-text);
  background: var(--color-bg);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  transition: all var(--transition-fast);
}
.form-input:focus,
.form-select:focus,
.form-textarea:focus {
  outline: none;
  border-color: var(--color-primary);
  box-shadow: 0 0 0 2px var(--color-primary-bg);
}
.form-textarea {
  resize: vertical;
  min-height: 60px;
}
.file-input-hidden {
  display: none;
}
.upload-area {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: var(--spacing-xl) var(--spacing-md);
  border: 2px dashed var(--color-border);
  border-radius: var(--radius-lg);
  background: var(--color-bg);
  cursor: pointer;
  transition: all var(--transition-fast);
}
.upload-area:hover {
  border-color: var(--color-primary);
  background: var(--color-primary-bg);
}
.upload-area.uploading {
  cursor: not-allowed;
  opacity: .8;
}
.upload-area svg {
  width: 32px;
  height: 32px;
  color: var(--color-text-secondary);
  margin-bottom: var(--spacing-sm);
}
.upload-text {
  font-size: var(--text-sm);
  font-weight: var(--font-medium);
  color: var(--color-text);
  margin-bottom: var(--spacing-xs);
}
.upload-hint {
  font-size: var(--text-xs);
  color: var(--color-text-placeholder);
}
.upload-loading {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--spacing-sm);
  color: var(--color-primary);
}
.upload-spinner {
  width: 24px;
  height: 24px;
  border: 3px solid var(--color-border);
  border-top-color: var(--color-primary);
  border-radius: 50%;
  animation: spin-9e679418 .8s linear infinite;
}
.uploaded-image-wrapper {
  position: relative;
  border-radius: var(--radius-lg);
  overflow: hidden;
  border: 1px solid var(--color-border);
}
.uploaded-image {
  width: 100%;
  max-height: 200px;
  object-fit: cover;
  display: block;
}
.image-actions {
  display: flex;
  gap: var(--spacing-sm);
  padding: var(--spacing-sm);
  background: var(--color-bg);
  border-top: 1px solid var(--color-border);
}
.image-action-btn {
  display: flex;
  align-items: center;
  gap: var(--spacing-xs);
  padding: var(--spacing-xs) var(--spacing-sm);
  font-size: var(--text-xs);
  font-weight: var(--font-medium);
  border: none;
  border-radius: var(--radius-md);
  cursor: pointer;
  transition: all var(--transition-fast);
}
.image-action-btn:disabled {
  opacity: .5;
  cursor: not-allowed;
}
.image-action-btn svg {
  width: 14px;
  height: 14px;
}
.image-action-btn.replace {
  background: var(--color-primary-bg);
  color: var(--color-primary);
}
.image-action-btn.replace:hover:not(:disabled) {
  background: var(--color-primary);
  color: #fff;
}
.image-action-btn.remove {
  background: var(--color-error-bg);
  color: var(--color-error);
}
.image-action-btn.remove:hover:not(:disabled) {
  background: var(--color-error);
  color: #fff;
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
  .banner-cover {
    width: 100px;
    height: 75px;
  }
  .banner-name {
    font-size: var(--text-base);
  }
  .banner-desc,
  .banner-meta {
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
