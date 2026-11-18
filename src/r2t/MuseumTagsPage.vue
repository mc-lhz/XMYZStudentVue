import { withDirectives, nextTick, onMounted, ref, useRouter, useToast, useUserStore, watch } from "@/shared/runtime";
<script setup>
import { PageBreadcrumb } from "@/components/PageBreadcrumb.vue";
import { PageFooter } from "@/components/PageFooter.vue";
import { PageHeader } from "@/components/PageHeader.vue";

import { createAdminMuseumTags } from "@/api/museum";
import { deleteAdminMuseumTags } from "@/api/museum";
import { getAdminMuseumTags } from "@/api/museum";



import { toggleStatusAdminMuseumTags } from "@/api/museum";
import { updateAdminMuseumTags } from "@/api/museum";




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
const refVal13 = ref({
    name: "",
    color: "#6366f1",
    icon: "",
    sortOrder: 0
});
const list2 = [
    "#ef4444",
    "#f97316",
    "#f59e0b",
    "#eab308",
    "#84cc16",
    "#22c55e",
    "#10b981",
    "#14b8a6",
    "#06b6d4",
    "#0ea5e9",
    "#3b82f6",
    "#6366f1",
    "#8b5cf6",
    "#a855f7",
    "#d946ef",
    "#ec4899"
];
const val2 = applyDirectives(()=>{
    if (refVal3.value === "all") {
        return refVal2.value;
    }
    const val1 = refVal3.value === "enabled" ? 1 : 0;
    return refVal2.value.filter((val3)=>val3.status === val1);
});
async function zz0() {
    try {
        const val1 = await getAdminMuseumTags();
        refVal2.value = val1;
    } catch  {
        useToast1.error("获取标签列表失败");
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
async function zz2(val1, val3) {
    val3.stopPropagation();
    try {
        const val4 = await toggleStatusAdminMuseumTags(val1.id);
        const val5 = refVal2.value.findIndex((val6)=>val6.id === val1.id);
        if (val5 !== -1) {
            refVal2.value[val5] = val4;
        }
        useToast1.success(val4.status === 1 ? "已启用" : "已禁用");
    } catch  {
        useToast1.error("操作失败");
    }
}
function zz3() {
    refVal10.value = false;
    refVal12.value = null;
    refVal13.value = {
        name: "",
        color: "#6366f1",
        icon: "",
        sortOrder: refVal2.value.length
    };
    refVal9.value = true;
}
function zz4(val1, val3) {
    refVal10.value = true;
    refVal12.value = val1;
    refVal13.value = {
        name: val1.name,
        color: val1.color,
        icon: val1.icon || "",
        sortOrder: val1.sortOrder
    };
    refVal9.value = true;
}
function zz5() {
    refVal9.value = false;
    refVal12.value = null;
}
async function zz6() {
    if (!refVal13.value.name.trim()) {
        useToast1.error("请输入标签名称");
        return;
    }
    refVal11.value = true;
    try {
        if (refVal10.value && refVal12.value) {
            const val1 = await updateAdminMuseumTags(refVal12.value.id, refVal13.value);
            const val3 = refVal2.value.findIndex((val4)=>val4.id === refVal12.value.id);
            if (val3 !== -1) {
                refVal2.value[val3] = val1;
            }
            useToast1.success("更新成功");
        } else {
            const val1 = await createAdminMuseumTags(refVal13.value);
            refVal2.value.push(val1);
            useToast1.success("创建成功");
        }
        zz5();
    } catch  {
        useToast1.error(refVal10.value ? "更新失败" : "创建失败");
    } finally{
        refVal11.value = false;
    }
}
function zz7(val1, val3) {
    val3.stopPropagation();
    refVal7.value = val1;
    refVal6.value = true;
}
async function zz8() {
    if (refVal7.value) {
        refVal8.value = true;
        try {
            await deleteAdminMuseumTags(refVal7.value.id);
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
function zz9() {
    refVal6.value = false;
    refVal7.value = null;
}
onMounted(()=>{
    if (!useUserStore1.isLoggedIn || !useUserStore1.canManageMuseum) {
        useToast1.error("无权访问此页面");
        useRouter1.push("/");
        return;
    }
    zz0();
});
</script>

<template>
  <div class="page-container">
    <PageHeader back-to="/admin/museum" />
    <main class="page-content">
      <div class="content-container">
        <div class="breadcrumb-wrapper">
          <PageBreadcrumb />
        </div>
        <div class="page-header-section">
          <div class="header-main">
            <div class="header-text">
              <h1 class="page-title">标签管理</h1>
              <p class="page-subtitle">管理活动分类标签</p>
            </div>
            <div class="header-actions">
              <button class="action-button primary" @click="zz3">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <line x1="12" y1="5" x2="12" y2="19" />
                  <line x1="5" y1="12" x2="19" y2="12" />
                </svg>
                 添加标签 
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
              <div class="empty-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                  <path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z" />
                  <line x1="7" y1="7" x2="7.01" y2="7" />
                </svg>
              </div>
              <h2>{{ refVal3 === "all" ? "暂无标签" : "暂无相关标签" }}</h2>
              <p>{{ refVal3 === "all" ? "还没有添加任何标签" : "没有找到该状态的标签" }}</p>
              <button v-if="refVal3 === 'all'" class="empty-action-btn" @click="zz3"> 添加第一个标签 </button>
            </div>
            <div v-else class="tags-list">
              <div v-for="item in val2" :key="item.id" class="tag-card" @click="zz4(item)">
                <div class="tag-color" :style="{ backgroundColor: item.color }" />
                <div class="tag-info">
                  <div class="tag-header">
                    <h3 class="tag-name">{{ item.name }}</h3>
                    <span class="status-badge" :class="zz1(item.status).class">{{ zz1(item.status).label }}</span>
                  </div>
                  <div class="tag-meta">
                    <span v-if="item.icon" class="meta-item">图标: {{ item.icon }}</span>
                    <span class="meta-item">排序: {{ item.sortOrder }}</span>
                    <span class="meta-item">活动数: {{ item.eventCount }}</span>
                  </div>
                </div>
                <div class="tag-actions">
                  <button class="action-btn" :class='item.status === 1 ? "disable" : "enable"' @click="zz2(item, $event)">{{ item.status === 1 ? "禁用" : "启用" }}</button>
                  <button class="action-btn delete" @click="zz7(item, $event)"> 删除 </button>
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
    <div v-if="refVal9" class="modal-overlay" @click.self="zz5">
      <div class="modal-content">
        <h3 class="modal-title">{{ refVal10 ? "编辑标签" : "添加标签" }}</h3>
        <div class="form-group">
          <label class="form-label">
             标签名称 
            <span class="required">*</span>
          </label>
          <input type="text" class="form-input" placeholder="请输入标签名称" maxlength="20" v-model="refVal13.name" />
        </div>
        <div class="form-group">
          <label class="form-label">标签颜色</label>
          <div class="color-picker">
            <div class="color-preview" :style="{ backgroundColor: refVal13.color }" />
            <input type="text" class="form-input color-input" placeholder="#6366f1" v-model="refVal13.color" />
          </div>
          <div class="preset-colors">
            <button v-for="item in list2" :key="item" class="preset-color" :class="{ active: refVal13.color === item }" :style="{ backgroundColor: item }" @click="refVal13.color = item" />
          </div>
        </div>
        <div class="form-group">
          <label class="form-label">图标名称</label>
          <input type="text" class="form-input" placeholder="如: music, trophy, star" v-model="refVal13.icon" />
        </div>
        <div class="form-group">
          <label class="form-label">排序</label>
          <input type="number" class="form-input" placeholder="0" min="0" v-model.number="refVal13.sortOrder" />
        </div>
        <div class="modal-actions">
          <button class="modal-btn cancel" @click="zz5" :disabled="refVal11"> 取消 </button>
          <button class="modal-btn confirm" @click="zz6" :disabled="refVal11">{{ refVal11 ? "保存中..." : "保存" }}</button>
        </div>
      </div>
    </div>
    <div v-if="refVal6" class="modal-overlay" @click.self="zz9">
      <div class="modal-content">
        <h3 class="modal-title">确认删除</h3>
        <p class="modal-desc"> 确定要删除标签"{{ refVal7?.name }}"吗？此操作不可撤销。 </p>
        <div class="modal-actions">
          <button class="modal-btn cancel" @click="zz9" :disabled="refVal8"> 取消 </button>
          <button class="modal-btn confirm danger" @click="zz8" :disabled="refVal8">{{ refVal8 ? "删除中..." : "确认删除" }}</button>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped src="@/styles/pages/MuseumTagsPage.css"></style>
