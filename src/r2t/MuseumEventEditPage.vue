import { withDirectives, inject, onMounted, ref, useRouter, useToast, useUserStore } from "@/shared/runtime";
<script setup>
import { ref } from "vue";
import { PageBreadcrumb } from "@/components/PageBreadcrumb.vue";
import { PageFooter } from "@/components/PageFooter.vue";
import { PageHeader } from "@/components/PageHeader.vue";

import { createAdminMuseumEvents } from "@/api/museum";
import { getAdminMuseumEventsById } from "@/api/museum";
import { getAdminMuseumTags } from "@/api/museum";



import { updateAdminMuseumEvents } from "@/api/museum";
import { uploadFiles } from "@/api/rating";



const fileInputRef = ref(null);

const useRouter1 = useRouter();
const val2 = inject();
const useUserStore1 = useUserStore();
const useToast1 = useToast();
const val3 = applyDirectives(()=>val2.params.id && val2.params.id !== "create");
const val4 = applyDirectives(()=>{
    if (val3.value) {
        return Number(val2.params.id);
    }
    return null;
});
const refVal = ref(true);
const refVal2 = ref(false);
const refVal3 = ref([]);
const refVal4 = ref({
    title: "",
    subtitle: "",
    description: "",
    coverUrl: "",
    startDate: "",
    endDate: "",
    location: "",
    tagIds: []
});
const refVal5 = ref(null);
const refVal6 = ref(false);
async function zz0() {
    try {
        refVal3.value = await getAdminMuseumTags({
            status: 1
        });
    } catch (error) {
        console.error("Failed to load tags:", error);
    }
}
async function zz1() {
    if (!val4.value) {
        refVal.value = false;
        return;
    }
    try {
        const val1 = await getAdminMuseumEventsById(val4.value);
        refVal4.value = {
            title: val1.title,
            subtitle: val1.subtitle || "",
            description: val1.description || "",
            coverUrl: val1.coverUrl || "",
            startDate: val1.startDate,
            endDate: val1.endDate || "",
            location: val1.location || "",
            tagIds: val1.tags?.map((val5)=>val5.id) || []
        };
    } catch  {
        useToast1.error("获取活动详情失败");
        useRouter1.push("/admin/museum/events");
    } finally{
        refVal.value = false;
    }
}
function zz2() {
    refVal5.value?.click();
}
async function onChange({ target }) {
    const val6 = target.files?.[0];
    if (val6) {
        if (!val6.type.startsWith("image/")) {
            useToast1.error("请选择图片文件");
            return;
        }
        if (val6.size > 20 * 1024 * 1024) {
            useToast1.error("图片大小不能超过 20MB");
            return;
        }
        refVal6.value = true;
        try {
            const val7 = await uploadFiles(val6, "museum");
            refVal4.value.coverUrl = val7.data.data.fileUrl;
            useToast1.success("图片上传成功");
        } catch  {
            useToast1.error("图片上传失败");
        } finally{
            refVal6.value = false;
            target.value = "";
        }
    }
}
function zz4() {
    refVal4.value.coverUrl = "";
}
function zz5(val1) {
    if ((refVal4.value.tagIds?.indexOf(val1) ?? -1) === -1) {
        refVal4.value.tagIds = [
            ...refVal4.value.tagIds || [],
            val1
        ];
    } else {
        refVal4.value.tagIds = refVal4.value.tagIds?.filter((val5)=>val5 !== val1) || [];
    }
}
async function zz6() {
    if (!refVal4.value.title.trim()) {
        useToast1.error("请输入活动标题");
        return;
    }
    if (!refVal4.value.startDate) {
        useToast1.error("请选择活动开始日期");
        return;
    }
    refVal2.value = true;
    try {
        if (val3.value && val4.value) {
            await updateAdminMuseumEvents(val4.value, refVal4.value);
            useToast1.success("更新成功");
            useRouter1.push("/admin/museum/events");
        } else {
            const val1 = await createAdminMuseumEvents(refVal4.value);
            useToast1.success("创建成功");
            useRouter1.replace(`/admin/museum/events/${val1.id}/content`);
        }
    } catch  {
        useToast1.error(val3.value ? "更新失败" : "创建失败");
    } finally{
        refVal2.value = false;
    }
}
onMounted(()=>{
    if (!useUserStore1.isLoggedIn || !useUserStore1.canManageMuseum) {
        useToast1.error("无权访问此页面");
        useRouter1.push("/");
        return;
    }
    zz0();
    zz1();
});
</script>

<template>
  <div class="page-container">
    <PageHeader :back-to='(val3, "/admin/museum/events")' />
    <main class="page-content">
      <div class="content-container">
        <div class="breadcrumb-wrapper">
          <PageBreadcrumb />
        </div>
        <div class="page-header-section">
          <div class="header-main">
            <div class="header-text">
              <h1 class="page-title">{{ val3 ? "编辑活动" : "创建活动" }}</h1>
              <p class="page-subtitle">{{ val3 ? "修改活动基本信息" : "填写活动基本信息" }}</p>
            </div>
          </div>
        </div>
        <div v-if="refVal" class="loading-container">
          <div class="loading-spinner" />
          <p>加载中...</p>
        </div>
        <div v-else class="form-section">
          <h2 class="section-title">基本信息</h2>
          <div class="form-group">
            <label class="form-label">
               活动标题 
              <span class="required">*</span>
            </label>
            <input type="text" class="form-input" placeholder="请输入活动标题" maxlength="100" v-model="refVal4.title" />
          </div>
          <div class="form-group">
            <label class="form-label">副标题</label>
            <input type="text" class="form-input" placeholder="请输入副标题（可选）" maxlength="200" v-model="refVal4.subtitle" />
          </div>
          <div class="form-group">
            <label class="form-label">活动描述</label>
            <textarea class="form-textarea" placeholder="请输入活动描述（可选）" rows="3" v-model="refVal4.description" />
          </div>
          <div class="form-group">
            <label class="form-label">封面图片</label>
            <input ref="fileInputRef" type="file" accept="image/*" class="file-input-hidden" @change="onChange" />
            <div v-if="refVal4.coverUrl" class="uploaded-image-wrapper">
              <img :src="refVal4.coverUrl" alt="封面预览" class="uploaded-image" />
              <div class="image-actions">
                <button type="button" class="image-action-btn replace" @click="zz2" :disabled="refVal6"> 更换 </button>
                <button type="button" class="image-action-btn remove" @click="zz4" :disabled="refVal6"> 移除 </button>
              </div>
            </div>
            <div v-else class="upload-area" :class="{ uploading: refVal6 }" @click="zz2">
              <div v-if="refVal6" class="upload-loading">
                <div class="upload-spinner" />
                <span>上传中...</span>
              </div>
              <template v-else>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="17 8 12 3 7 8"></polyline><line x1="12" y1="3" x2="12" y2="15"></line></svg><span class="upload-text">点击上传封面图片</span><span class="upload-hint">建议尺寸 16:9，不超过 20MB</span>
              </template>
            </div>
          </div>
          <div class="form-row">
            <div class="form-group">
              <label class="form-label">
                 开始日期 
                <span class="required">*</span>
              </label>
              <input type="date" class="form-input" v-model="refVal4.startDate" />
            </div>
            <div class="form-group">
              <label class="form-label">结束日期</label>
              <input type="date" class="form-input" v-model="refVal4.endDate" />
            </div>
          </div>
          <div class="form-group">
            <label class="form-label">活动地点</label>
            <input type="text" class="form-input" placeholder="请输入活动地点（可选）" v-model="refVal4.location" />
          </div>
          <div class="form-group">
            <label class="form-label">标签</label>
            <div class="tags-select">
              <button v-for="item in refVal3" :key="item.id" class="tag-option" :class="{ active: refVal4.tagIds?.includes(item.id) }" :style='{ "--tag-color": item.color, backgroundColor: refVal4.tagIds?.includes(item.id) ? `${item.color}20` : undefined, borderColor: refVal4.tagIds?.includes(item.id) ? item.color : undefined, color: refVal4.tagIds?.includes(item.id) ? item.color : undefined }' @click="zz5(item.id)">{{ item.name }}</button>
            </div>
          </div>
          <div class="form-actions">
            <button class="save-btn" @click="zz6" :disabled="refVal2">{{ refVal2 ? "保存中..." : val3 ? "保存修改" : "创建活动" }}</button>
          </div>
        </div>
      </div>
    </main>
    <PageFooter />
  </div>
</template>

<style scoped>
/*!
 * Smart-restored (UTF-8 decoded) CSS — annotated
 * Source : assets/MuseumEventEditPage-CHs4Bjgn.css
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
  max-width: 700px;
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
  animation: spin-07650535 .8s linear infinite;
  margin-bottom: var(--spacing-md);
}
/* ── 动画关键帧 @keyframes ── */
@keyframes spin-07650535 {
  to {
    transform: rotate(360deg);
  }
}
.form-section {
  background: var(--color-card);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  padding: var(--spacing-lg);
  margin-bottom: var(--spacing-lg);
}
.section-title {
  font-size: var(--text-base);
  font-weight: var(--font-semibold);
  margin-bottom: var(--spacing-md);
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
  min-height: 80px;
}
.form-hint {
  font-size: var(--text-sm);
  color: var(--color-text-secondary);
  padding: var(--spacing-md);
  background: var(--color-bg);
  border-radius: var(--radius-md);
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
  animation: spin-07650535 .8s linear infinite;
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
.tags-select {
  display: flex;
  flex-wrap: wrap;
  gap: var(--spacing-xs);
}
.tag-option {
  padding: var(--spacing-xs) var(--spacing-sm);
  font-size: var(--text-sm);
  font-weight: var(--font-medium);
  color: var(--color-text-secondary);
  background: var(--color-bg);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  cursor: pointer;
  transition: all var(--transition-fast);
}
.tag-option:hover {
  border-color: var(--tag-color, var(--color-primary));
}
.tag-option.active {
  border-width: 2px;
}
.form-actions {
  display: flex;
  justify-content: flex-end;
  margin-top: var(--spacing-lg);
}
.save-btn {
  padding: var(--spacing-sm) var(--spacing-xl);
  font-size: var(--text-sm);
  font-weight: var(--font-medium);
  color: #fff;
  background: var(--color-primary);
  border: none;
  border-radius: var(--radius-md);
  cursor: pointer;
  transition: all var(--transition-fast);
}
.save-btn:hover:not(:disabled) {
  background: var(--color-primary-dark);
}
.save-btn:disabled {
  opacity: .6;
  cursor: not-allowed;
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
  .header-text {
    display: block;
  }
  .page-title {
    font-size: var(--text-2xl);
  }
  .page-subtitle {
    font-size: var(--text-base);
  }
}
</style>
