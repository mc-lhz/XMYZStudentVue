import { withDirectives, inject, onMounted, ref, toDisplayString, useRouter, useToast, useUserStore } from "@/shared/runtime";
<script setup>
import { ref } from "vue";
import { PageBreadcrumb } from "@/components/PageBreadcrumb.vue";
import { PageFooter } from "@/components/PageFooter.vue";
import { PageHeader } from "@/components/PageHeader.vue";

import { createAdminMuseumEventsBlocks } from "@/api/museum";
import { deleteAdminMuseumEventsBlocks } from "@/api/museum";
import { getAdminMuseumEventsBlocks } from "@/api/museum";
import { getAdminMuseumEventsById } from "@/api/museum";

import { museumMediaTypeLabels } from "@/api/museumConst";


import { sortAdminMuseumEventsBlocks } from "@/api/museum";

import { updateAdminMuseumEventsBlocks } from "@/api/museum";
import { uploadFiles } from "@/api/rating";



const galleryFileInputRef = ref(null);

const useRouter1 = useRouter();
const val2 = inject();
const useUserStore1 = useUserStore();
const useToast1 = useToast();
const val3 = applyDirectives(()=>Number(val2.params.id));
const refVal = ref(true);
const refVal2 = ref(null);
const refVal3 = ref([]);
const refVal4 = ref(false);
const refVal5 = ref(false);
const refVal6 = ref(null);
const refVal7 = ref({
    blockType: "text",
    title: "",
    content: {
        text: ""
    },
    sortOrder: 0
});
const refVal8 = ref(false);
const refVal9 = ref(null);
const refVal10 = ref(false);
const refVal11 = ref(false);
const refVal12 = ref(null);
const refVal13 = ref(false);
const list = [
    {
        value: "text",
        label: "文字",
        icon: "text"
    },
    {
        value: "gallery",
        label: "图片画廊",
        icon: "gallery"
    },
    {
        value: "timeline",
        label: "时间线",
        icon: "timeline"
    },
    {
        value: "link",
        label: "链接",
        icon: "link"
    }
];
async function zz0() {
    try {
        refVal2.value = await getAdminMuseumEventsById(val3.value);
    } catch  {
        useToast1.error("获取活动详情失败");
        useRouter1.push("/admin/museum/events");
    }
}
async function zz1() {
    try {
        refVal3.value = await getAdminMuseumEventsBlocks(val3.value);
    } catch (error) {
        console.error("Failed to load blocks:", error);
    } finally{
        refVal.value = false;
    }
}
function zz3(blockType) {
    switch(blockType){
        case "text":
            return {
                text: ""
            };
        case "gallery":
            return {
                images: []
            };
        case "video":
            return {
                fileId: 0
            };
        case "file":
            return {
                files: []
            };
        case "timeline":
            return {
                items: []
            };
        case "link":
            return {
                links: []
            };
    }
}
function zz4(val1) {
    refVal5.value = true;
    refVal6.value = val1;
    refVal7.value = {
        blockType: val1.blockType,
        title: val1.title || "",
        content: JSON.parse(JSON.stringify(val1.content)),
        sortOrder: val1.sortOrder
    };
    refVal4.value = true;
}
function zz5() {
    refVal4.value = false;
    refVal6.value = null;
}
function zz6() {
    const content = refVal7.value.content;
    if (!content.items) {
        content.items = [];
    }
    content.items.push({
        time: "",
        title: "",
        description: ""
    });
}
function zz7(val1) {
    refVal7.value.content.items.splice(val1, 1);
}
function zz8() {
    const content = refVal7.value.content;
    if (!content.links) {
        content.links = [];
    }
    content.links.push({
        url: "",
        title: "",
        description: ""
    });
}
function zz9(val1) {
    refVal7.value.content.links.splice(val1, 1);
}
function zz10() {
    refVal9.value?.click();
}
async function onChange({ target }) {
    const target_files = target.files;
    if (!target_files || target_files.length === 0) {
        return;
    }
    refVal10.value = true;
    const content = refVal7.value.content;
    if (!content.images) {
        content.images = [];
    }
    try {
        for (const zz12 of Array.from(target_files)){
            if (!zz12.type.startsWith("image/")) {
                useToast1.error(`${zz12.name} 不是图片文件`);
                continue;
            }
            if (zz12.size > 20 * 1024 * 1024) {
                useToast1.error(`${zz12.name} 超过 20MB`);
                continue;
            }
            const val7 = await uploadFiles(zz12, "museum");
            content.images.push({
                fileId: val7.data.data.id,
                url: val7.data.data.fileUrl,
                caption: ""
            });
        }
        useToast1.success("图片上传成功");
    } catch  {
        useToast1.error("图片上传失败");
    } finally{
        refVal10.value = false;
        target.value = "";
    }
}
function zz13(val1) {
    refVal7.value.content.images.splice(val1, 1);
}
async function zz14() {
    refVal8.value = true;
    try {
        if (refVal5.value && refVal6.value) {
            await updateAdminMuseumEventsBlocks(val3.value, refVal6.value.id, refVal7.value);
            useToast1.success("更新成功");
        } else {
            await createAdminMuseumEventsBlocks(val3.value, refVal7.value);
            useToast1.success("添加成功");
        }
        zz5();
        zz1();
    } catch  {
        useToast1.error(refVal5.value ? "更新失败" : "添加失败");
    } finally{
        refVal8.value = false;
    }
}
function zz15(val1, val4) {
    val4.stopPropagation();
    refVal12.value = val1;
    refVal11.value = true;
}
async function zz16() {
    if (refVal12.value) {
        refVal13.value = true;
        try {
            await deleteAdminMuseumEventsBlocks(val3.value, refVal12.value.id);
            useToast1.success("删除成功");
            refVal11.value = false;
            refVal12.value = null;
            zz1();
        } catch  {
            useToast1.error("删除失败");
        } finally{
            refVal13.value = false;
        }
    }
}
function zz17() {
    refVal11.value = false;
    refVal12.value = null;
}
async function zz18(val1, val4) {
    const val5 = val4 === "up" ? val1 - 1 : val1 + 1;
    if (val5 < 0 || val5 >= refVal3.value.length) {
        return;
    }
    const list1 = [
        ...refVal3.value
    ];
    const [val6] = list1.splice(val1, 1);
    if (!val6) {
        return;
    }
    list1.splice(val5, 0, val6);
    const val7 = list1.map((val8)=>val8.id);
    try {
        await sortAdminMuseumEventsBlocks(val3.value, val7);
        refVal3.value = list1;
        useToast1.success("排序已更新");
    } catch  {
        useToast1.error("排序更新失败");
        zz1();
    }
}
function zz19(val1) {
    switch(val1.blockType){
        case "text":
            {
                const val4 = val1.content.text || "";
                if (val4.length > 100) {
                    return `${val4.substring(0, 100)}...`;
                }
                return val4;
            }
        case "gallery":
            return `${val1.content.images?.length || 0} 张图片`;
        case "timeline":
            return `${val1.content.items?.length || 0} 个时间点`;
        case "link":
            return `${val1.content.links?.length || 0} 个链接`;
        default:
            return "";
    }
}
function zz20(startDate) {
    return new Date(startDate).toLocaleDateString("zh-CN", {
        year: "numeric",
        month: "long",
        day: "numeric"
    });
}
function zz21() {
    useRouter1.push(`/admin/museum/events/${val3.value}/edit`);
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
function zz2(blockType) {
    refVal5.value = false;
    refVal6.value = null;
    refVal7.value = {
        blockType,
        title: "",
        content: zz3(blockType),
        sortOrder: refVal3.value.length
    };
    refVal4.value = true;
}
</script>

<template>
  <div class="page-container">
    <PageHeader back-to="/admin/museum/events" />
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
          <div class="event-header-card">
            <div v-if="refVal2.coverUrl" class="event-cover">
              <img :src="refVal2.coverUrl" :alt="refVal2.title" />
            </div>
            <div class="event-info">
              <h1 class="event-title">{{ refVal2.title }}</h1>
              <p v-if="refVal2.subtitle" class="event-subtitle">{{ refVal2.subtitle }}</p>
              <div class="event-meta">
                <span class="meta-item"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>{{ zz20(refVal2.startDate) }}</span>
                <span v-if="refVal2.location" class="meta-item">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                  {{ refVal2.location }}
                </span>
              </div>
              <button class="edit-info-btn" @click="zz21">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
                  <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
                </svg>
                 编辑基本信息 
              </button>
            </div>
          </div>
          <div class="content-editor">
            <div class="editor-header">
              <h2 class="editor-title">内容模块</h2>
              <p class="editor-hint">拖拽模块卡片可调整顺序，点击可编辑内容</p>
            </div>
            <div class="blocks-container">
              <div v-for="(item, index) in refVal3" :key="item.id" class="block-item" @click="zz4(item)">
                <div class="block-sort-controls">
                  <button class="sort-btn" :disabled="index === 0" @click.stop='zz18(index, "up")'>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <polyline points="18 15 12 9 6 15" />
                    </svg>
                  </button>
                  <span class="block-index">{{ index + 1 }}</span>
                  <button class="sort-btn" :disabled="index === refVal3.length - 1" @click.stop='zz18(index, "down")'>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <polyline points="6 9 12 15 18 9" />
                    </svg>
                  </button>
                </div>
                <div class="block-content">
                  <div class="block-type-badge">{{ museumMediaTypeLabels(item.blockType) }}</div>
                  <h4 v-if="item.title" class="block-title">{{ item.title }}</h4>
                  <p class="block-preview">{{ zz19(item) }}</p>
                  <div v-if='item.blockType === "gallery" &amp;&amp; item.content.images?.length' class="gallery-preview">
                    <img v-for="(item_1, index_1) in item.content.images.slice(0, 4)" :key="index_1" :src="item_1.url" :alt='item_1.caption || ""' class="gallery-thumb" />
                    <span v-if="item.content.images.length > 4" class="gallery-more"> +{{ item.content.images.length - 4 }}</span>
                  </div>
                  <div v-if='item.blockType === "timeline" &amp;&amp; item.content.items?.length' class="timeline-preview">
                    <div v-for="(item_1, index_1) in item.content.items.slice(0, 3)" :key="index_1" class="timeline-item-preview">
                      <span class="timeline-time">{{ item_1.time }}</span>
                      <span class="timeline-title">{{ item_1.title }}</span>
                    </div>
                  </div>
                  <div v-if='item.blockType === "link" &amp;&amp; item.content.links?.length' class="links-preview">
                    <div v-for="(item_1, index_1) in item.content.links.slice(0, 3)" :key="index_1" class="link-item-preview">{{ item_1.title || item_1.url }}</div>
                  </div>
                </div>
                <div class="block-actions">
                  <button class="block-action-btn edit" @click.stop="zz4(item)">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
                      <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
                    </svg>
                  </button>
                  <button class="block-action-btn delete" @click.stop="zz15(item, $event)">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <polyline points="3 6 5 6 21 6" />
                      <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                    </svg>
                  </button>
                </div>
              </div>
              <div v-if="refVal3.length === 0" class="empty-blocks"><div class="empty-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><line x1="3" y1="9" x2="21" y2="9"></line><line x1="9" y1="21" x2="9" y2="9"></line></svg></div><h3>暂无内容模块</h3><p>点击下方按钮添加第一个内容模块</p></div>
            </div>
            <div class="add-block-section">
              <p class="add-block-hint">添加内容模块</p>
              <div class="add-block-buttons">
                <button v-for="item in list" :key="item.value" class="add-block-btn" @click="zz2(item.value)">
                  <svg v-if="item.icon === 'text'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line><polyline points="10 9 9 9 8 9"></polyline></svg>
                  <svg v-if="item.icon === 'gallery'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
                    <circle cx="8.5" cy="8.5" r="1.5" />
                    <polyline points="21 15 16 10 5 21" />
                  </svg>
                  <svg v-if="item.icon === 'timeline'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <circle cx="12" cy="12" r="10" />
                    <polyline points="12 6 12 12 16 14" />
                  </svg>
                  <svg v-if="item.icon === 'link'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
                    <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
                  </svg>
                  <span>{{ item.label }}</span>
                </button>
              </div>
            </div>
          </div>
        </template>
      </div>
    </main>
    <PageFooter />
    <div v-if="refVal4" class="modal-overlay" @click.self="zz5">
      <div class="modal-content modal-lg">
        <h3 class="modal-title">{{ toDisplayString(refVal5 ? "编辑" : "添加") + toDisplayString(museumMediaTypeLabels(refVal7.blockType)) }}模块 </h3>
        <div class="form-group">
          <label class="form-label">模块标题（可选）</label>
          <input type="text" class="form-input" placeholder="请输入模块标题" v-model="refVal7.title" />
        </div>
        <div v-if="refVal7.blockType === 'text'" class="form-group">
          <label class="form-label">内容</label>
          <textarea class="form-textarea large" placeholder="请输入文字内容，支持多段落" rows="8" v-model="refVal7.content.text" />
        </div>
        <div v-if="refVal7.blockType === 'gallery'" class="form-group">
          <label class="form-label">图片</label>
          <input ref="galleryFileInputRef" type="file" accept="image/*" multiple class="file-input-hidden" @change="onChange" />
          <div class="gallery-grid">
            <div v-for="(item, index) in refVal7.content.images" :key="index" class="gallery-item">
              <img :src="item.url" :alt='item.caption || ""' />
              <button class="remove-image-btn" @click="zz13(index)">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>
              <input type="text" class="image-caption-input" placeholder="图片说明" v-model="item.caption" />
            </div>
            <button class="add-image-btn" @click="zz10" :disabled="refVal10">
              <template v-if="refVal10">
                <div class="upload-spinner" />
                <span>上传中...</span>
              </template>
              <template v-else>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <line x1="12" y1="5" x2="12" y2="19" />
                  <line x1="5" y1="12" x2="19" y2="12" />
                </svg>
                <span>添加图片</span>
              </template>
            </button>
          </div>
        </div>
        <div v-if="refVal7.blockType === 'timeline'" class="form-group">
          <label class="form-label">时间线项目</label>
          <div class="timeline-items">
            <div v-for="(item, index) in refVal7.content.items" :key="index" class="timeline-item-form">
              <div class="timeline-item-header">
                <span class="item-number">{{ index + 1 }}</span>
                <button class="remove-item-btn" @click="zz7(index)">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <line x1="18" y1="6" x2="6" y2="18" />
                    <line x1="6" y1="6" x2="18" y2="18" />
                  </svg>
                </button>
              </div>
              <input type="text" class="form-input" placeholder="时间（如：2024年1月）" v-model="item.time" />
              <input type="text" class="form-input" placeholder="标题" v-model="item.title" />
              <textarea class="form-textarea" placeholder="描述（可选）" rows="2" v-model="item.description" />
            </div>
          </div>
          <button class="add-item-btn" @click="zz6"> + 添加时间点 </button>
        </div>
        <div v-if="refVal7.blockType === 'link'" class="form-group">
          <label class="form-label">链接列表</label>
          <div class="link-items">
            <div v-for="(item, index) in refVal7.content.links" :key="index" class="link-item-form">
              <div class="link-item-header">
                <span class="item-number">{{ index + 1 }}</span>
                <button class="remove-item-btn" @click="zz9(index)">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <line x1="18" y1="6" x2="6" y2="18" />
                    <line x1="6" y1="6" x2="18" y2="18" />
                  </svg>
                </button>
              </div>
              <input type="url" class="form-input" placeholder="链接地址（https://...）" v-model="item.url" />
              <input type="text" class="form-input" placeholder="链接标题" v-model="item.title" />
              <input type="text" class="form-input" placeholder="描述（可选）" v-model="item.description" />
            </div>
          </div>
          <button class="add-item-btn" @click="zz8"> + 添加链接 </button>
        </div>
        <div class="modal-actions">
          <button class="modal-btn cancel" @click="zz5" :disabled="refVal8"> 取消 </button>
          <button class="modal-btn confirm" @click="zz14" :disabled="refVal8">{{ refVal8 ? "保存中..." : "保存" }}</button>
        </div>
      </div>
    </div>
    <div v-if="refVal11" class="modal-overlay" @click.self="zz17">
      <div class="modal-content">
        <h3 class="modal-title">确认删除</h3>
        <p class="modal-desc"> 确定要删除这个内容模块吗？此操作不可撤销。 </p>
        <div class="modal-actions">
          <button class="modal-btn cancel" @click="zz17" :disabled="refVal13"> 取消 </button>
          <button class="modal-btn confirm danger" @click="zz16" :disabled="refVal13">{{ refVal13 ? "删除中..." : "确认删除" }}</button>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
/*!
 * Smart-restored (UTF-8 decoded) CSS — annotated
 * Source : assets/MuseumEventContentPage-DmRcN1ue.css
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
  animation: spin-2c0321e2 .8s linear infinite;
  margin-bottom: var(--spacing-md);
}
/* ── 动画关键帧 @keyframes ── */
@keyframes spin-2c0321e2 {
  to {
    transform: rotate(360deg);
  }
}
.event-header-card {
  background: var(--color-card);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  overflow: hidden;
  margin-bottom: var(--spacing-lg);
}
.event-cover {
  width: 100%;
  height: 160px;
  overflow: hidden;
}
.event-cover img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.event-info {
  padding: var(--spacing-lg);
}
.event-title {
  font-size: var(--text-lg);
  font-weight: var(--font-bold);
  margin-bottom: var(--spacing-xs);
}
.event-subtitle {
  font-size: var(--text-sm);
  color: var(--color-text-secondary);
  margin-bottom: var(--spacing-sm);
}
.event-meta {
  display: flex;
  gap: var(--spacing-md);
  flex-wrap: wrap;
  margin-bottom: var(--spacing-md);
}
.meta-item {
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: var(--text-sm);
  color: var(--color-text-secondary);
}
.meta-item svg {
  width: 14px;
  height: 14px;
}
.edit-info-btn {
  display: inline-flex;
  align-items: center;
  gap: var(--spacing-xs);
  padding: var(--spacing-xs) var(--spacing-sm);
  font-size: var(--text-sm);
  font-weight: var(--font-medium);
  color: var(--color-primary);
  background: var(--color-primary-bg);
  border: none;
  border-radius: var(--radius-md);
  cursor: pointer;
  transition: all var(--transition-fast);
}
.edit-info-btn:hover {
  background: var(--color-primary);
  color: #fff;
}
.edit-info-btn svg {
  width: 14px;
  height: 14px;
}
.content-editor {
  background: var(--color-card);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  padding: var(--spacing-lg);
}
.editor-header {
  margin-bottom: var(--spacing-lg);
}
.editor-title {
  font-size: var(--text-base);
  font-weight: var(--font-semibold);
  margin-bottom: var(--spacing-xs);
}
.editor-hint {
  font-size: var(--text-sm);
  color: var(--color-text-secondary);
}
.blocks-container {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-md);
  margin-bottom: var(--spacing-lg);
}
.block-item {
  display: flex;
  gap: var(--spacing-md);
  padding: var(--spacing-md);
  background: var(--color-bg);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  cursor: pointer;
  transition: all var(--transition-fast);
}
.block-item:hover {
  border-color: var(--color-primary);
  box-shadow: 0 2px 8px #0000000f;
}
.block-sort-controls {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2px;
  flex-shrink: 0;
}
.sort-btn {
  width: 24px;
  height: 24px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: transparent;
  border: none;
  border-radius: var(--radius-sm);
  color: var(--color-text-placeholder);
  cursor: pointer;
  transition: all var(--transition-fast);
}
.sort-btn:hover:not(:disabled) {
  background: var(--color-primary-bg);
  color: var(--color-primary);
}
.sort-btn:disabled {
  opacity: .3;
  cursor: not-allowed;
}
.sort-btn svg {
  width: 16px;
  height: 16px;
}
.block-index {
  font-size: var(--text-xs);
  font-weight: var(--font-semibold);
  color: var(--color-text-placeholder);
  min-width: 20px;
  text-align: center;
}
.block-content {
  flex: 1;
  min-width: 0;
}
.block-type-badge {
  display: inline-block;
  font-size: 10px;
  font-weight: var(--font-semibold);
  color: var(--color-primary);
  background: var(--color-primary-bg);
  padding: 2px 8px;
  border-radius: var(--radius-sm);
  margin-bottom: var(--spacing-xs);
}
.block-title {
  font-size: var(--text-sm);
  font-weight: var(--font-medium);
  margin-bottom: 4px;
}
.block-preview {
  font-size: var(--text-sm);
  color: var(--color-text-secondary);
  line-height: 1.5;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
.gallery-preview {
  display: flex;
  gap: var(--spacing-xs);
  margin-top: var(--spacing-sm);
}
.gallery-thumb {
  width: 48px;
  height: 48px;
  object-fit: cover;
  border-radius: var(--radius-sm);
}
.gallery-more {
  width: 48px;
  height: 48px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--color-border);
  color: var(--color-text-secondary);
  font-size: var(--text-sm);
  font-weight: var(--font-medium);
  border-radius: var(--radius-sm);
}
.timeline-preview {
  display: flex;
  flex-direction: column;
  gap: 4px;
  margin-top: var(--spacing-sm);
}
.timeline-item-preview {
  display: flex;
  gap: var(--spacing-sm);
  font-size: var(--text-xs);
}
.timeline-time {
  color: var(--color-primary);
  font-weight: var(--font-medium);
  min-width: 80px;
}
.timeline-title {
  color: var(--color-text-secondary);
}
.links-preview {
  display: flex;
  flex-direction: column;
  gap: 4px;
  margin-top: var(--spacing-sm);
}
.link-item-preview {
  font-size: var(--text-xs);
  color: var(--color-primary);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.block-actions {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-xs);
  flex-shrink: 0;
}
.block-action-btn {
  width: 32px;
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: transparent;
  border: none;
  border-radius: var(--radius-sm);
  cursor: pointer;
  transition: all var(--transition-fast);
}
.block-action-btn svg {
  width: 16px;
  height: 16px;
}
.block-action-btn.edit {
  color: var(--color-text-placeholder);
}
.block-action-btn.edit:hover {
  color: var(--color-primary);
  background: var(--color-primary-bg);
}
.block-action-btn.delete {
  color: var(--color-text-placeholder);
}
.block-action-btn.delete:hover {
  color: var(--color-error);
  background: var(--color-error-bg);
}
.empty-blocks {
  text-align: center;
  padding: var(--spacing-xl);
  color: var(--color-text-secondary);
}
.empty-icon {
  width: 48px;
  height: 48px;
  margin: 0 auto var(--spacing-md);
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--color-border);
  border-radius: var(--radius-lg);
}
.empty-icon svg {
  width: 24px;
  height: 24px;
  color: var(--color-text-placeholder);
}
.empty-blocks h3 {
  font-size: var(--text-base);
  font-weight: var(--font-semibold);
  color: var(--color-text);
  margin-bottom: var(--spacing-xs);
}
.empty-blocks p {
  font-size: var(--text-sm);
}
.add-block-section {
  border-top: 1px solid var(--color-border);
  padding-top: var(--spacing-lg);
}
.add-block-hint {
  font-size: var(--text-sm);
  color: var(--color-text-secondary);
  margin-bottom: var(--spacing-md);
  text-align: center;
}
.add-block-buttons {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: var(--spacing-sm);
}
.add-block-btn {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--spacing-xs);
  padding: var(--spacing-md);
  background: var(--color-bg);
  border: 2px dashed var(--color-border);
  border-radius: var(--radius-md);
  cursor: pointer;
  transition: all var(--transition-fast);
}
.add-block-btn:hover {
  border-color: var(--color-primary);
  background: var(--color-primary-bg);
}
.add-block-btn svg {
  width: 24px;
  height: 24px;
  color: var(--color-text-secondary);
}
.add-block-btn:hover svg {
  color: var(--color-primary);
}
.add-block-btn span {
  font-size: var(--text-sm);
  font-weight: var(--font-medium);
  color: var(--color-text-secondary);
}
.add-block-btn:hover span {
  color: var(--color-primary);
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
.modal-content.modal-lg {
  max-width: 600px;
}
.modal-title {
  font-size: var(--text-lg);
  font-weight: var(--font-semibold);
  margin-bottom: var(--spacing-lg);
}
.modal-desc {
  font-size: var(--text-sm);
  color: var(--color-text-secondary);
  margin-bottom: var(--spacing-lg);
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
.form-input,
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
.form-textarea:focus {
  outline: none;
  border-color: var(--color-primary);
  box-shadow: 0 0 0 2px var(--color-primary-bg);
}
.form-textarea {
  resize: vertical;
  min-height: 80px;
}
.form-textarea.large {
  min-height: 160px;
}
.file-input-hidden {
  display: none;
}
.gallery-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: var(--spacing-sm);
}
.gallery-item {
  position: relative;
  aspect-ratio: 1;
  border-radius: var(--radius-md);
  overflow: hidden;
  border: 1px solid var(--color-border);
}
.gallery-item img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.remove-image-btn {
  position: absolute;
  top: 4px;
  right: 4px;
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
  transition: all var(--transition-fast);
}
.remove-image-btn:hover {
  background: var(--color-error);
}
.remove-image-btn svg {
  width: 14px;
  height: 14px;
}
.image-caption-input {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  padding: 4px 8px;
  font-size: 10px;
  color: #fff;
  background: #0009;
  border: none;
  outline: none;
}
.add-image-btn {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: var(--spacing-xs);
  aspect-ratio: 1;
  background: var(--color-bg);
  border: 2px dashed var(--color-border);
  border-radius: var(--radius-md);
  cursor: pointer;
  transition: all var(--transition-fast);
}
.add-image-btn:hover:not(:disabled) {
  border-color: var(--color-primary);
  background: var(--color-primary-bg);
}
.add-image-btn:disabled {
  opacity: .6;
  cursor: not-allowed;
}
.add-image-btn svg {
  width: 24px;
  height: 24px;
  color: var(--color-text-placeholder);
}
.add-image-btn span {
  font-size: var(--text-xs);
  color: var(--color-text-placeholder);
}
.upload-spinner {
  width: 20px;
  height: 20px;
  border: 2px solid var(--color-border);
  border-top-color: var(--color-primary);
  border-radius: 50%;
  animation: spin-2c0321e2 .8s linear infinite;
}
.timeline-items,
.link-items {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-md);
}
.timeline-item-form,
.link-item-form {
  padding: var(--spacing-md);
  background: var(--color-bg);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  display: flex;
  flex-direction: column;
  gap: var(--spacing-sm);
}
.timeline-item-header,
.link-item-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.item-number {
  font-size: var(--text-sm);
  font-weight: var(--font-semibold);
  color: var(--color-primary);
  background: var(--color-primary-bg);
  padding: 2px 8px;
  border-radius: var(--radius-sm);
}
.remove-item-btn {
  width: 28px;
  height: 28px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--color-error-bg);
  color: var(--color-error);
  border: none;
  border-radius: var(--radius-sm);
  cursor: pointer;
  transition: all var(--transition-fast);
}
.remove-item-btn:hover {
  background: var(--color-error);
  color: #fff;
}
.remove-item-btn svg {
  width: 14px;
  height: 14px;
}
.add-item-btn {
  padding: var(--spacing-sm);
  font-size: var(--text-sm);
  font-weight: var(--font-medium);
  color: var(--color-primary);
  background: var(--color-primary-bg);
  border: 1px dashed var(--color-primary);
  border-radius: var(--radius-md);
  cursor: pointer;
  transition: all var(--transition-fast);
}
.add-item-btn:hover {
  background: var(--color-primary);
  color: #fff;
}
/* ── 媒体查询 @media ── */
@media (min-width: 1024px) {
  .breadcrumb-wrapper {
    display: block;
  }
  .page-content {
    padding: var(--spacing-xl);
  }
  .event-cover {
    height: 200px;
  }
  .event-title {
    font-size: var(--text-xl);
  }
  .add-block-buttons {
    grid-template-columns: repeat(4, 1fr);
  }
}
/* ── 媒体查询 @media ── */
@media (max-width: 480px) {
  .gallery-grid {
    grid-template-columns: repeat(2, 1fr);
  }
  .add-block-buttons {
    grid-template-columns: 1fr;
  }
}
</style>
