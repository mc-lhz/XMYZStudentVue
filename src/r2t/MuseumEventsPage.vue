import { withDirectives, nextTick, onMounted, ref, useRouter, useToast, useUserStore, watch } from "@/shared/runtime";
<script setup>
import { PageBreadcrumb } from "@/components/PageBreadcrumb.vue";
import { PageFooter } from "@/components/PageFooter.vue";
import { PageHeader } from "@/components/PageHeader.vue";

import { batchAdminMuseumEvents } from "@/api/museum";
import { deleteAdminMuseumEvents } from "@/api/museum";
import { featureAdminMuseumEvents } from "@/api/museum";
import { getAdminMuseumEvents } from "@/api/museum";
import { getAdminMuseumTags } from "@/api/museum";
import { museumTypeLabel } from "@/api/museumConst";


import { publishAdminMuseumEvents } from "@/api/museum";

import { unfeatureAdminMuseumEvents } from "@/api/museum";
import { unpublishAdminMuseumEvents } from "@/api/museum";




const useRouter1 = useRouter();
const useUserStore1 = useUserStore();
const useToast1 = useToast();
const refVal = ref(true);
const refVal2 = ref([]);
const refVal3 = ref([]);
const refVal4 = ref(0);
const refVal5 = ref(1);
const refVal6 = ref(20);
const refVal7 = ref("all");
const refVal8 = ref(null);
const refVal9 = ref("");
const list = [
    "all",
    0,
    1,
    2
];
const refVal10 = ref("");
const refVal11 = ref(false);
const refVal12 = ref(false);
const refVal13 = ref(null);
const refVal14 = ref(false);
const refVal15 = ref([]);
const val2 = applyDirectives(()=>{
    if (refVal2.value.length === 0) {
        return false;
    }
    return refVal2.value.every((val1)=>refVal15.value.includes(val1.id));
});
const val3 = applyDirectives(()=>Math.ceil(refVal4.value / refVal6.value));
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
    refVal.value = true;
    try {
        const obj = {
            page: refVal5.value,
            size: refVal6.value
        };
        if (refVal7.value !== "all") {
            obj.status = refVal7.value;
        }
        if (refVal8.value) {
            obj.tagId = refVal8.value;
        }
        if (refVal9.value.trim()) {
            obj.keyword = refVal9.value.trim();
        }
        const val1 = await getAdminMuseumEvents(obj);
        refVal2.value = val1.list;
        refVal4.value = val1.total;
        refVal15.value = [];
    } catch  {
        useToast1.error("获取活动列表失败");
    } finally{
        refVal.value = false;
    }
}
function zz2() {
    refVal5.value = 1;
    zz1();
}
function zz3() {
    refVal5.value = 1;
    zz1();
}
function zz4(val1) {
    if (!(val1 < 1 || val1 > val3.value)) {
        refVal5.value = val1;
        zz1();
    }
}
function zz5() {
    useRouter1.push("/admin/museum/events/create");
}
function zz6(val1) {
    useRouter1.push(`/admin/museum/events/${val1.id}/content`);
}
function zz7(val1, val4) {
    val4.stopPropagation();
    useRouter1.push(`/admin/museum/events/${val1.id}/edit`);
}
async function zz8(val1, val4) {
    val4.stopPropagation();
    try {
        await publishAdminMuseumEvents(val1.id);
        useToast1.success("已发布");
        zz1();
    } catch  {
        useToast1.error("发布失败");
    }
}
async function zz9(val1, val4) {
    val4.stopPropagation();
    try {
        await unpublishAdminMuseumEvents(val1.id);
        useToast1.success("已下架");
        zz1();
    } catch  {
        useToast1.error("下架失败");
    }
}
async function zz10(val1, val4) {
    val4.stopPropagation();
    try {
        if (val1.isFeatured) {
            await unfeatureAdminMuseumEvents(val1.id);
            useToast1.success("已取消精选");
        } else {
            await featureAdminMuseumEvents(val1.id);
            useToast1.success("已设为精选");
        }
        zz1();
    } catch  {
        useToast1.error("操作失败");
    }
}
function zz11(val1, val4) {
    val4.stopPropagation();
    refVal13.value = val1;
    refVal12.value = true;
}
async function zz12() {
    if (refVal13.value) {
        refVal14.value = true;
        try {
            await deleteAdminMuseumEvents(refVal13.value.id);
            useToast1.success("删除成功");
            refVal12.value = false;
            refVal13.value = null;
            zz1();
        } catch  {
            useToast1.error("删除失败");
        } finally{
            refVal14.value = false;
        }
    }
}
function zz13() {
    refVal12.value = false;
    refVal13.value = null;
}
function zz14(val1) {
    const val4 = refVal15.value.indexOf(val1);
    if (val4 === -1) {
        refVal15.value.push(val1);
    } else {
        refVal15.value.splice(val4, 1);
    }
}
function zz15() {
    if (val2.value) {
        refVal15.value = [];
    } else {
        refVal15.value = refVal2.value.map((val1)=>val1.id);
    }
}
async function zz16(action) {
    if (refVal15.value.length === 0) {
        useToast1.error("请先选择要操作的活动");
        return;
    }
    const obj = {
        publish: "发布",
        unpublish: "下架",
        feature: "设为精选",
        unfeature: "取消精选",
        delete: "删除"
    };
    try {
        await batchAdminMuseumEvents({
            ids: refVal15.value,
            action
        });
        useToast1.success(`批量${obj[action]}成功`);
        zz1();
    } catch  {
        useToast1.error(`批量${obj[action]}失败`);
    }
}
function zz17(startDate) {
    return new Date(startDate).toLocaleDateString("zh-CN", {
        year: "numeric",
        month: "2-digit",
        day: "2-digit"
    });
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
watch(refVal7, (val1, val4)=>{
    if (val4 === undefined) {
        return;
    }
    const val5 = list.indexOf(val4);
    const val6 = list.indexOf(val1);
    refVal10.value = val6 > val5 ? "left" : "right";
    refVal11.value = true;
    refVal5.value = 1;
    zz1();
    nextTick(()=>{
        setTimeout(()=>{
            refVal11.value = false;
            refVal10.value = "";
        }, 300);
    });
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
              <h1 class="page-title">活动管理</h1>
              <p class="page-subtitle">创建和管理时间线活动</p>
            </div>
            <div class="header-actions">
              <button class="action-button primary" @click="zz5">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <line x1="12" y1="5" x2="12" y2="19" />
                  <line x1="5" y1="12" x2="19" y2="12" />
                </svg>
                 创建活动 
              </button>
            </div>
          </div>
        </div>
        <div class="filter-bar">
          <div class="search-input-wrapper">
            <svg class="search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <circle cx="11" cy="11" r="8" />
              <path d="M21 21l-4.35-4.35" />
            </svg>
            <input type="text" class="search-input" placeholder="搜索活动..." @keyup.enter="zz2" v-model="refVal9" />
          </div>
          <select class="filter-select" @change="zz3" v-model="refVal8">
            <option :value="null">全部标签</option>
            <option v-for="item in refVal3" :key="item.id" :value="item.id">{{ item.name }}</option>
          </select>
          <button class="search-btn" @click="zz2">搜索</button>
        </div>
        <div class="status-tabs">
          <button class="status-tab" :class='{ active: refVal7 === "all" }' @click='refVal7 = "all"'> 全部 </button>
          <button class="status-tab" :class="{ active: refVal7 === 0 }" @click="refVal7 = 0"> 草稿 </button>
          <button class="status-tab" :class="{ active: refVal7 === 1 }" @click="refVal7 = 1"> 已发布 </button>
          <button class="status-tab" :class="{ active: refVal7 === 2 }" @click="refVal7 = 2"> 已下架 </button>
        </div>
        <div v-if="refVal2.length > 0" class="batch-actions">
          <label class="select-all">
            <input type="checkbox" :checked="val2" @change="zz15" />
            <span>全选</span>
          </label>
          <div class="batch-btns">
            <button class="batch-btn publish" :disabled="refVal15.length === 0" @click='zz16("publish")'> 批量发布 </button>
            <button class="batch-btn unpublish" :disabled="refVal15.length === 0" @click='zz16("unpublish")'> 批量下架 </button>
            <button class="batch-btn feature" :disabled="refVal15.length === 0" @click='zz16("feature")'> 批量精选 </button>
            <button class="batch-btn delete" :disabled="refVal15.length === 0" @click='zz16("delete")'> 批量删除 </button>
          </div>
        </div>
        <div v-if="refVal" class="loading-container">
          <div class="loading-spinner" />
          <p>加载中...</p>
        </div>
        <div v-else class="content-slide-wrapper" :class='{ "slide-left": refVal11 &amp;&amp; refVal10 === "left", "slide-right": refVal11 &amp;&amp; refVal10 === "right" }'>
          <div v-if="refVal2.length === 0" class="empty-container">
            <div class="empty-icon" data-v-52b15986><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" data-v-52b15986><rect x="3" y="4" width="18" height="18" rx="2" ry="2" data-v-52b15986></rect><line x1="16" y1="2" x2="16" y2="6" data-v-52b15986></line><line x1="8" y1="2" x2="8" y2="6" data-v-52b15986></line><line x1="3" y1="10" x2="21" y2="10" data-v-52b15986></line></svg></div>
            <h2>{{ refVal7 === "all" ? "暂无活动" : "暂无相关活动" }}</h2>
            <p>{{ refVal7 === "all" ? "还没有创建任何活动" : "没有找到该状态的活动" }}</p>
            <button v-if="refVal7 === 'all'" class="empty-action-btn" @click="zz5"> 创建第一个活动 </button>
          </div>
          <div v-else class="events-list">
            <div v-for="item in refVal2" :key="item.id" class="event-card" @click="zz6(item)">
              <div class="event-checkbox" @click.stop>
                <input type="checkbox" :checked="refVal15.includes(item.id)" @change="zz14(item.id)" />
              </div>
              <div class="event-cover">
                <img v-if="item.coverUrl" :src="item.coverUrl" :alt="item.title" class="cover-image" />
                <div v-else class="cover-placeholder"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" data-v-52b15986><rect x="3" y="4" width="18" height="18" rx="2" ry="2" data-v-52b15986></rect><line x1="16" y1="2" x2="16" y2="6" data-v-52b15986></line><line x1="8" y1="2" x2="8" y2="6" data-v-52b15986></line><line x1="3" y1="10" x2="21" y2="10" data-v-52b15986></line></svg></div>
                <span v-if="item.isFeatured" class="featured-badge">精选</span>
              </div>
              <div class="event-info">
                <div class="event-header">
                  <h3 class="event-title">{{ item.title }}</h3>
                  <span class="status-badge" :class="museumTypeLabel(item.status).class">{{ museumTypeLabel(item.status).label }}</span>
                </div>
                <p v-if="item.subtitle" class="event-subtitle">{{ item.subtitle }}</p>
                <div v-if="item.tags &amp;&amp; item.tags.length > 0" class="event-tags">
                  <span v-for="item_1 in item.tags" :key="item_1.id" class="event-tag" :style="{ backgroundColor: `${item_1.color}20`, color: item_1.color }">{{ item_1.name }}</span>
                </div>
                <div class="event-meta">
                  <span class="meta-item"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" data-v-52b15986><rect x="3" y="4" width="18" height="18" rx="2" ry="2" data-v-52b15986></rect><line x1="16" y1="2" x2="16" y2="6" data-v-52b15986></line><line x1="8" y1="2" x2="8" y2="6" data-v-52b15986></line><line x1="3" y1="10" x2="21" y2="10" data-v-52b15986></line></svg>{{ zz17(item.startDate) }}</span>
                  <span v-if="item.location" class="meta-item">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                      <circle cx="12" cy="10" r="3" />
                    </svg>
                    {{ item.location }}
                  </span>
                  <span class="meta-item">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                      <circle cx="12" cy="12" r="3" />
                    </svg>
                    {{ item.viewCount }}
                  </span>
                  <span class="meta-item">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <circle cx="12" cy="12" r="10" />
                      <polyline points="12 6 12 12 16 14" />
                    </svg>
                    {{ item.momentCount }}
                  </span>
                </div>
              </div>
              <div class="event-actions">
                <button class="action-btn edit" @click="zz7(item, $event)"> 编辑 </button>
                <button v-if="item.status === 0" class="action-btn publish" @click="zz8(item, $event)"> 发布 </button>
                <button v-if="item.status === 1" class="action-btn unpublish" @click="zz9(item, $event)"> 下架 </button>
                <button class="action-btn feature" :class="{ active: item.isFeatured }" @click="zz10(item, $event)">{{ item.isFeatured ? "取消精选" : "精选" }}</button>
                <button class="action-btn delete" @click="zz11(item, $event)"> 删除 </button>
                <div class="arrow-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <polyline points="9 18 15 12 9 6" />
                  </svg>
                </div>
              </div>
            </div>
          </div>
          <div v-if="val3 > 1" class="pagination">
            <button class="page-btn" :disabled="refVal5 === 1" @click="zz4(refVal5 - 1)"> 上一页 </button>
            <span class="page-info">{{ refVal5 }} / {{ val3 }}</span>
            <button class="page-btn" :disabled="refVal5 === val3" @click="zz4(refVal5 + 1)"> 下一页 </button>
          </div>
        </div>
      </div>
    </main>
    <PageFooter />
    <div v-if="refVal12" class="modal-overlay" @click.self="zz13">
      <div class="modal-content">
        <h3 class="modal-title">确认删除</h3>
        <p class="modal-desc"> 确定要删除活动"{{ refVal13?.title }}"吗？此操作不可撤销。 </p>
        <div class="modal-actions">
          <button class="modal-btn cancel" @click="zz13" :disabled="refVal14"> 取消 </button>
          <button class="modal-btn confirm danger" @click="zz12" :disabled="refVal14">{{ refVal14 ? "删除中..." : "确认删除" }}</button>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped src="@/styles/pages/MuseumEventsPage.css"></style>
