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
              <div class="empty-icon" data-v-9e679418><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" data-v-9e679418><rect x="2" y="3" width="20" height="14" rx="2" ry="2" data-v-9e679418></rect><line x1="8" y1="21" x2="16" y2="21" data-v-9e679418></line><line x1="12" y1="17" x2="12" y2="21" data-v-9e679418></line></svg></div>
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
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" data-v-9e679418><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" data-v-9e679418></path><polyline points="17 8 12 3 7 8" data-v-9e679418></polyline><line x1="12" y1="3" x2="12" y2="15" data-v-9e679418></line></svg><span class="upload-text" data-v-9e679418>点击上传图片</span><span class="upload-hint" data-v-9e679418>支持 JPG、PNG、GIF，不超过 20MB</span>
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

<style scoped src="@/styles/pages/BannerManagePage.css"></style>
