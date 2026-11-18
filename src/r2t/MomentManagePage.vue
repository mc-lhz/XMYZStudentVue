import { withDirectives, nextTick, onMounted, ref, useRouter, useToast, useUserStore, watch } from "@/shared/runtime";
<script setup>
import { PageBreadcrumb } from "@/components/PageBreadcrumb.vue";
import { PageFooter } from "@/components/PageFooter.vue";
import { PageHeader } from "@/components/PageHeader.vue";

import { approveAdminMuseumMoments } from "@/api/museum";
import { batchAdminMuseumMoments } from "@/api/museum";
import { deleteAdminMuseumMoments } from "@/api/museum";
import { getAdminMuseumMoments } from "@/api/museum";
import { museumStatusLabel } from "@/api/museumConst";



import { rejectAdminMuseumMoments } from "@/api/museum";
import { takedownAdminMuseumMoments } from "@/api/museum";




const useRouter1 = useRouter();
const useUserStore1 = useUserStore();
const useToast1 = useToast();
const refVal = ref(true);
const refVal2 = ref([]);
const refVal3 = ref(0);
const refVal4 = ref(1);
const refVal5 = ref(20);
const refVal6 = ref("all");
const refVal7 = ref("");
const list = [
    "all",
    0,
    1,
    2,
    3
];
const refVal8 = ref("");
const refVal9 = ref(false);
const refVal10 = ref(false);
const refVal11 = ref(null);
const refVal12 = ref(false);
const refVal13 = ref(false);
const refVal14 = ref(null);
const refVal15 = ref("");
const refVal16 = ref(false);
const refVal17 = ref("reject");
const refVal18 = ref(false);
const refVal19 = ref(null);
const refVal20 = ref([]);
const val2 = applyDirectives(()=>{
    if (refVal2.value.length === 0) {
        return false;
    }
    return refVal2.value.every((val1)=>refVal20.value.includes(val1.id));
});
const val3 = applyDirectives(()=>Math.ceil(refVal3.value / refVal5.value));
async function zz0() {
    refVal.value = true;
    try {
        const obj = {
            page: refVal4.value,
            size: refVal5.value
        };
        if (refVal6.value !== "all") {
            obj.status = refVal6.value;
        }
        if (refVal7.value.trim()) {
            obj.keyword = refVal7.value.trim();
        }
        const val1 = await getAdminMuseumMoments(obj);
        refVal2.value = val1.list;
        refVal3.value = val1.total;
        refVal20.value = [];
    } catch  {
        useToast1.error("获取瞬间列表失败");
    } finally{
        refVal.value = false;
    }
}
function zz1() {
    refVal4.value = 1;
    zz0();
}
function zz2(val1) {
    if (!(val1 < 1 || val1 > val3.value)) {
        refVal4.value = val1;
        zz0();
    }
}
async function zz3(val1, val4) {
    val4?.stopPropagation();
    try {
        await approveAdminMuseumMoments(val1.id);
        useToast1.success("已通过审核");
        zz0();
    } catch  {
        useToast1.error("操作失败");
    }
}
function zz4(val1, val4, val5) {
    val5?.stopPropagation();
    refVal14.value = val1;
    refVal17.value = val4;
    refVal15.value = "";
    refVal13.value = true;
}
async function zz5() {
    if (refVal14.value) {
        if (!refVal15.value.trim()) {
            useToast1.error("请输入原因");
            return;
        }
        refVal16.value = true;
        try {
            if (refVal17.value === "reject") {
                await rejectAdminMuseumMoments(refVal14.value.id, {
                    reason: refVal15.value.trim()
                });
                useToast1.success("已拒绝");
            } else {
                await takedownAdminMuseumMoments(refVal14.value.id, {
                    reason: refVal15.value.trim()
                });
                useToast1.success("已下架");
            }
            refVal13.value = false;
            refVal14.value = null;
            zz0();
        } catch  {
            useToast1.error("操作失败");
        } finally{
            refVal16.value = false;
        }
    }
}
function zz6() {
    refVal13.value = false;
    refVal14.value = null;
    refVal15.value = "";
}
function zz7(val1, val4) {
    val4?.stopPropagation();
    refVal11.value = val1;
    refVal10.value = true;
}
async function zz8() {
    if (refVal11.value) {
        refVal12.value = true;
        try {
            await deleteAdminMuseumMoments(refVal11.value.id);
            useToast1.success("删除成功");
            refVal10.value = false;
            refVal11.value = null;
            zz0();
        } catch  {
            useToast1.error("删除失败");
        } finally{
            refVal12.value = false;
        }
    }
}
function zz9() {
    refVal10.value = false;
    refVal11.value = null;
}
function zz10(val1) {
    refVal19.value = val1;
    refVal18.value = true;
}
function zz11() {
    refVal18.value = false;
    refVal19.value = null;
}
function zz12(val1) {
    const val4 = refVal20.value.indexOf(val1);
    if (val4 === -1) {
        refVal20.value.push(val1);
    } else {
        refVal20.value.splice(val4, 1);
    }
}
function onChange() {
    if (val2.value) {
        refVal20.value = [];
    } else {
        refVal20.value = refVal2.value.map((val1)=>val1.id);
    }
}
async function zz14(action) {
    if (refVal20.value.length === 0) {
        useToast1.error("请先选择要操作的瞬间");
        return;
    }
    const obj = {
        approve: "通过",
        reject: "拒绝",
        takedown: "下架",
        delete: "删除"
    };
    try {
        await batchAdminMuseumMoments({
            ids: refVal20.value,
            action
        });
        useToast1.success(`批量${obj[action]}成功`);
        zz0();
    } catch  {
        useToast1.error(`批量${obj[action]}失败`);
    }
}
function zz15(val1) {
    return new Date(val1).toLocaleString("zh-CN", {
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
        hour: "2-digit",
        minute: "2-digit"
    });
}
function zz16(createdAt) {
    return new Date(createdAt).toLocaleDateString("zh-CN", {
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
});
watch(refVal6, (val1, val4)=>{
    if (val4 === undefined) {
        return;
    }
    const val5 = list.indexOf(val4);
    const val6 = list.indexOf(val1);
    refVal8.value = val6 > val5 ? "left" : "right";
    refVal9.value = true;
    refVal4.value = 1;
    zz0();
    nextTick(()=>{
        setTimeout(()=>{
            refVal9.value = false;
            refVal8.value = "";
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
        <div class="page-header-section" data-v-00cb84c2><div class="header-main" data-v-00cb84c2><div class="header-text" data-v-00cb84c2><h1 class="page-title" data-v-00cb84c2>瞬间管理</h1><p class="page-subtitle" data-v-00cb84c2>审核和管理用户投稿的瞬间</p></div></div></div>
        <div class="search-bar">
          <div class="search-input-wrapper">
            <svg class="search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <circle cx="11" cy="11" r="8" />
              <path d="M21 21l-4.35-4.35" />
            </svg>
            <input type="text" class="search-input" placeholder="搜索瞬间内容..." @keyup.enter="zz1" v-model="refVal7" />
          </div>
          <button class="search-btn" @click="zz1">搜索</button>
        </div>
        <div class="status-tabs">
          <button class="status-tab" :class='{ active: refVal6 === "all" }' @click='refVal6 = "all"'> 全部 </button>
          <button class="status-tab" :class="{ active: refVal6 === 0 }" @click="refVal6 = 0"> 待审核 </button>
          <button class="status-tab" :class="{ active: refVal6 === 1 }" @click="refVal6 = 1"> 已发布 </button>
          <button class="status-tab" :class="{ active: refVal6 === 2 }" @click="refVal6 = 2"> 已拒绝 </button>
          <button class="status-tab" :class="{ active: refVal6 === 3 }" @click="refVal6 = 3"> 已下架 </button>
        </div>
        <div v-if="refVal2.length > 0" class="batch-actions">
          <label class="select-all">
            <input type="checkbox" :checked="val2" @change="onChange" />
            <span>全选</span>
          </label>
          <div class="batch-btns">
            <button v-if='refVal6 === 0 || refVal6 === "all"' class="batch-btn approve" :disabled="refVal20.length === 0" @click='zz14("approve")'> 批量通过 </button>
            <button v-if='refVal6 === 0 || refVal6 === "all"' class="batch-btn reject" :disabled="refVal20.length === 0" @click='zz14("reject")'> 批量拒绝 </button>
            <button v-if='refVal6 === 1 || refVal6 === "all"' class="batch-btn takedown" :disabled="refVal20.length === 0" @click='zz14("takedown")'> 批量下架 </button>
            <button class="batch-btn delete" :disabled="refVal20.length === 0" @click='zz14("delete")'> 批量删除 </button>
          </div>
        </div>
        <div v-if="refVal" class="loading-container">
          <div class="loading-spinner" />
          <p>加载中...</p>
        </div>
        <div v-else class="content-slide-wrapper" :class='{ "slide-left": refVal9 &amp;&amp; refVal8 === "left", "slide-right": refVal9 &amp;&amp; refVal8 === "right" }'>
          <div v-if="refVal2.length === 0" class="empty-container">
            <div class="empty-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                <circle cx="12" cy="12" r="10" />
                <polyline points="12 6 12 12 16 14" />
              </svg>
            </div>
            <h2>{{ refVal6 === "all" ? "暂无瞬间" : "暂无相关瞬间" }}</h2>
            <p>{{ refVal6 === "all" ? "还没有用户投稿瞬间" : "没有找到该状态的瞬间" }}</p>
          </div>
          <div v-else class="moments-list">
            <div v-for="item in refVal2" :key="item.id" class="moment-card" @click="zz10(item)">
              <div class="moment-checkbox" @click.stop>
                <input type="checkbox" :checked="refVal20.includes(item.id)" @change="zz12(item.id)" />
              </div>
              <div class="moment-user">
                <div class="user-avatar">{{ item.isAnonymous ? "匿" : item.nickname?.charAt(0) || item.username.charAt(0) }}</div>
                <div class="user-info">
                  <span class="user-name">{{ item.isAnonymous ? "匿名用户" : item.nickname || item.username }}</span>
                  <span v-if="item.isAnonymous" class="anonymous-badge">匿名</span>
                </div>
              </div>
              <div class="moment-content">
                <p class="content-text">{{ item.content }}</p>
                <div v-if="item.images &amp;&amp; item.images.length > 0" class="content-images">
                  <img v-for="(item_1, index) in item.images.slice(0, 3)" :key="index" :src="item_1" class="content-image" />
                  <div v-if="item.images.length > 3" class="more-images"> +{{ item.images.length - 3 }}</div>
                </div>
              </div>
              <div class="moment-meta">
                <span class="status-badge" :class="museumStatusLabel(item.status).class">{{ museumStatusLabel(item.status).label }}</span>
                <span v-if="item.eventTitle" class="event-tag">{{ item.eventTitle }}</span>
                <span class="meta-item">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                  </svg>
                  {{ item.likeCount }}
                </span>
                <span class="meta-item">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                  </svg>
                  {{ item.commentCount }}
                </span>
                <span class="meta-time">{{ zz16(item.createdAt) }}</span>
              </div>
              <div class="moment-actions">
                <button v-if="item.status === 0" class="action-btn approve" @click="zz3(item, $event)"> 通过 </button>
                <button v-if="item.status === 0" class="action-btn reject" @click='zz4(item, "reject", $event)'> 拒绝 </button>
                <button v-if="item.status === 1" class="action-btn takedown" @click='zz4(item, "takedown", $event)'> 下架 </button>
                <button class="action-btn delete" @click="zz7(item, $event)"> 删除 </button>
                <div class="arrow-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <polyline points="9 18 15 12 9 6" />
                  </svg>
                </div>
              </div>
            </div>
          </div>
          <div v-if="val3 > 1" class="pagination">
            <button class="page-btn" :disabled="refVal4 === 1" @click="zz2(refVal4 - 1)"> 上一页 </button>
            <span class="page-info">{{ refVal4 }} / {{ val3 }}</span>
            <button class="page-btn" :disabled="refVal4 === val3" @click="zz2(refVal4 + 1)"> 下一页 </button>
          </div>
        </div>
      </div>
    </main>
    <PageFooter />
    <div v-if="refVal13" class="modal-overlay" @click.self="zz6">
      <div class="modal-content">
        <h3 class="modal-title">{{ refVal17 === "reject" ? "拒绝审核" : "下架瞬间" }}</h3>
        <div class="form-group">
          <label class="form-label">
            {{ refVal17 === "reject" ? "拒绝原因" : "下架原因" }}
            <span class="required">*</span>
          </label>
          <textarea class="form-textarea" :placeholder='refVal17 === "reject" ? "请输入拒绝原因" : "请输入下架原因"' rows="3" v-model="refVal15" />
        </div>
        <div class="modal-actions">
          <button class="modal-btn cancel" @click="zz6" :disabled="refVal16"> 取消 </button>
          <button class="modal-btn confirm danger" @click="zz5" :disabled="refVal16">{{ refVal16 ? "处理中..." : "确认" }}</button>
        </div>
      </div>
    </div>
    <div v-if="refVal10" class="modal-overlay" @click.self="zz9">
      <div class="modal-content">
        <h3 class="modal-title">确认删除</h3>
        <p class="modal-desc"> 确定要删除这条瞬间吗？此操作不可撤销。 </p>
        <div class="modal-actions">
          <button class="modal-btn cancel" @click="zz9" :disabled="refVal12"> 取消 </button>
          <button class="modal-btn confirm danger" @click="zz8" :disabled="refVal12">{{ refVal12 ? "删除中..." : "确认删除" }}</button>
        </div>
      </div>
    </div>
    <div v-if="refVal18 &amp;&amp; refVal19" class="modal-overlay" @click.self="zz11">
      <div class="modal-content modal-lg">
        <h3 class="modal-title">瞬间详情</h3>
        <div class="detail-user">
          <div class="user-avatar large">{{ refVal19.isAnonymous ? "匿" : refVal19.nickname?.charAt(0) || refVal19.username.charAt(0) }}</div>
          <div class="user-info">
            <span class="user-name">{{ refVal19.isAnonymous ? "匿名用户" : refVal19.nickname || refVal19.username }}</span>
            <span v-if="!refVal19.isAnonymous" class="user-username">@{{ refVal19.username }}</span>
            <span v-if="refVal19.isAnonymous" class="anonymous-badge">匿名投稿</span>
          </div>
          <span class="status-badge" :class="museumStatusLabel(refVal19.status).class">{{ museumStatusLabel(refVal19.status).label }}</span>
        </div>
        <div class="detail-content">
          <p>{{ refVal19.content }}</p>
        </div>
        <div v-if="refVal19.images &amp;&amp; refVal19.images.length > 0" class="detail-images">
          <img v-for="(item, index) in refVal19.images" :key="index" :src="item" class="detail-image" />
        </div>
        <div class="detail-meta">
          <div class="meta-row">
            <span class="meta-label">瞬间时间：</span>
            <span class="meta-value">{{ zz15(refVal19.momentTime) }}</span>
          </div>
          <div class="meta-row">
            <span class="meta-label">投稿时间：</span>
            <span class="meta-value">{{ zz15(refVal19.createdAt) }}</span>
          </div>
          <div v-if="refVal19.eventTitle" class="meta-row">
            <span class="meta-label">关联活动：</span>
            <span class="meta-value">{{ refVal19.eventTitle }}</span>
          </div>
          <div class="meta-row">
            <span class="meta-label">点赞数：</span>
            <span class="meta-value">{{ refVal19.likeCount }}</span>
          </div>
          <div class="meta-row">
            <span class="meta-label">评论数：</span>
            <span class="meta-value">{{ refVal19.commentCount }}</span>
          </div>
        </div>
        <div class="detail-actions">
          <button v-if="refVal19.status === 0" class="action-btn approve" @click="zz3(refVal19); zz11()"> 通过审核 </button>
          <button v-if="refVal19.status === 0" class="action-btn reject" @click='zz11(); zz4(refVal19, "reject")'> 拒绝 </button>
          <button v-if="refVal19.status === 1" class="action-btn takedown" @click='zz11(); zz4(refVal19, "takedown")'> 下架 </button>
          <button class="action-btn delete" @click="zz11(); zz7(refVal19)"> 删除 </button>
          <button class="modal-btn cancel" @click="zz11"> 关闭 </button>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped src="@/styles/pages/MomentManagePage.css"></style>
