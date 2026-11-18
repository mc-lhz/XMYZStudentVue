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
                <span class="meta-item"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" data-v-2c0321e2><rect x="3" y="4" width="18" height="18" rx="2" ry="2" data-v-2c0321e2></rect><line x1="16" y1="2" x2="16" y2="6" data-v-2c0321e2></line><line x1="8" y1="2" x2="8" y2="6" data-v-2c0321e2></line><line x1="3" y1="10" x2="21" y2="10" data-v-2c0321e2></line></svg>{{ zz20(refVal2.startDate) }}</span>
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
              <div v-if="refVal3.length === 0" class="empty-blocks"><div class="empty-icon" data-v-2c0321e2><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" data-v-2c0321e2><rect x="3" y="3" width="18" height="18" rx="2" ry="2" data-v-2c0321e2></rect><line x1="3" y1="9" x2="21" y2="9" data-v-2c0321e2></line><line x1="9" y1="21" x2="9" y2="9" data-v-2c0321e2></line></svg></div><h3 data-v-2c0321e2>暂无内容模块</h3><p data-v-2c0321e2>点击下方按钮添加第一个内容模块</p></div>
            </div>
            <div class="add-block-section">
              <p class="add-block-hint">添加内容模块</p>
              <div class="add-block-buttons">
                <button v-for="item in list" :key="item.value" class="add-block-btn" @click="zz2(item.value)">
                  <svg v-if="item.icon === 'text'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" data-v-2c0321e2></path><polyline points="14 2 14 8 20 8" data-v-2c0321e2></polyline><line x1="16" y1="13" x2="8" y2="13" data-v-2c0321e2></line><line x1="16" y1="17" x2="8" y2="17" data-v-2c0321e2></line><polyline points="10 9 9 9 8 9" data-v-2c0321e2></polyline></svg>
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

<style scoped src="@/styles/pages/MuseumEventContentPage.css"></style>
