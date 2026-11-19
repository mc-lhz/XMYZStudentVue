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
        <div class="page-header-section"><div class="header-main"><div class="header-text"><h1 class="page-title">瞬间管理</h1><p class="page-subtitle">审核和管理用户投稿的瞬间</p></div></div></div>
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

<style scoped>
/*!
 * Smart-restored (UTF-8 decoded) CSS — annotated
 * Source : assets/MomentManagePage-D1lzNsXS.css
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
.search-bar {
  display: flex;
  gap: var(--spacing-sm);
  margin-bottom: var(--spacing-md);
}
.search-input-wrapper {
  flex: 1;
  position: relative;
}
.search-icon {
  position: absolute;
  left: var(--spacing-sm);
  top: 50%;
  transform: translateY(-50%);
  width: 18px;
  height: 18px;
  color: var(--color-text-placeholder);
}
.search-input {
  width: 100%;
  padding: var(--spacing-sm) var(--spacing-sm) var(--spacing-sm) 40px;
  font-size: var(--text-sm);
  color: var(--color-text);
  background: var(--color-card);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  transition: all var(--transition-fast);
}
.search-input:focus {
  outline: none;
  border-color: var(--color-primary);
  box-shadow: 0 0 0 2px var(--color-primary-bg);
}
.search-btn {
  padding: var(--spacing-sm) var(--spacing-md);
  font-size: var(--text-sm);
  font-weight: var(--font-medium);
  color: #fff;
  background: var(--color-primary);
  border: none;
  border-radius: var(--radius-md);
  cursor: pointer;
  transition: all var(--transition-fast);
}
.search-btn:hover {
  background: var(--color-primary-dark);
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
  min-width: 50px;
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
.batch-actions {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: var(--spacing-sm) var(--spacing-md);
  margin-bottom: var(--spacing-md);
  background: var(--color-card);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
}
.select-all {
  display: flex;
  align-items: center;
  gap: var(--spacing-xs);
  font-size: var(--text-sm);
  color: var(--color-text-secondary);
  cursor: pointer;
}
.select-all input {
  width: 16px;
  height: 16px;
  cursor: pointer;
}
.batch-btns {
  display: flex;
  gap: var(--spacing-xs);
  flex-wrap: wrap;
}
.batch-btn {
  padding: 4px 10px;
  font-size: var(--text-xs);
  font-weight: var(--font-medium);
  border: none;
  border-radius: var(--radius-md);
  cursor: pointer;
  transition: all var(--transition-fast);
}
.batch-btn:disabled {
  opacity: .5;
  cursor: not-allowed;
}
.batch-btn.approve {
  background: var(--color-success-bg);
  color: var(--color-success);
}
.batch-btn.approve:hover:not(:disabled) {
  background: var(--color-success);
  color: #fff;
}
.batch-btn.reject {
  background: var(--color-warning-bg);
  color: var(--color-warning);
}
.batch-btn.reject:hover:not(:disabled) {
  background: var(--color-warning);
  color: #fff;
}
.batch-btn.takedown {
  background: var(--color-warning-bg);
  color: var(--color-warning);
}
.batch-btn.takedown:hover:not(:disabled) {
  background: var(--color-warning);
  color: #fff;
}
.batch-btn.delete {
  background: var(--color-error-bg);
  color: var(--color-error);
}
.batch-btn.delete:hover:not(:disabled) {
  background: var(--color-error);
  color: #fff;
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
  animation: spin-00cb84c2 .8s linear infinite;
  margin-bottom: var(--spacing-md);
}
/* ── 动画关键帧 @keyframes ── */
@keyframes spin-00cb84c2 {
  to {
    transform: rotate(360deg);
  }
}
.content-slide-wrapper {
  animation-fill-mode: both;
}
.content-slide-wrapper.slide-left {
  animation: slideInFromRight-00cb84c2 .3s ease;
}
.content-slide-wrapper.slide-right {
  animation: slideInFromLeft-00cb84c2 .3s ease;
}
/* ── 动画关键帧 @keyframes ── */
@keyframes slideInFromRight-00cb84c2 {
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
@keyframes slideInFromLeft-00cb84c2 {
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
}
.moments-list {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-md);
}
.moment-card {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-sm);
  padding: var(--spacing-md);
  background: var(--color-card);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  cursor: pointer;
  transition: all var(--transition-fast);
  position: relative;
}
.moment-card:hover {
  border-color: var(--color-primary);
  box-shadow: 0 2px 8px #0000000f;
}
.moment-checkbox {
  position: absolute;
  top: var(--spacing-md);
  right: var(--spacing-md);
}
.moment-checkbox input {
  width: 18px;
  height: 18px;
  cursor: pointer;
}
.moment-user {
  display: flex;
  align-items: center;
  gap: var(--spacing-sm);
}
.user-avatar {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background: var(--color-primary-bg);
  color: var(--color-primary);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: var(--text-sm);
  font-weight: var(--font-semibold);
  flex-shrink: 0;
}
.user-avatar.large {
  width: 48px;
  height: 48px;
  font-size: var(--text-base);
}
.user-info {
  display: flex;
  align-items: center;
  gap: var(--spacing-xs);
  flex-wrap: wrap;
}
.user-name {
  font-size: var(--text-sm);
  font-weight: var(--font-semibold);
}
.user-username {
  font-size: var(--text-xs);
  color: var(--color-text-placeholder);
}
.anonymous-badge {
  font-size: 10px;
  padding: 2px 6px;
  background: var(--color-border);
  color: var(--color-text-secondary);
  border-radius: var(--radius-sm);
}
.moment-content {
  padding-right: 30px;
}
.content-text {
  font-size: var(--text-sm);
  line-height: 1.6;
  color: var(--color-text);
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
.content-images {
  display: flex;
  gap: var(--spacing-xs);
  margin-top: var(--spacing-sm);
}
.content-image {
  width: 60px;
  height: 60px;
  object-fit: cover;
  border-radius: var(--radius-md);
}
.more-images {
  width: 60px;
  height: 60px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--color-border);
  color: var(--color-text-secondary);
  border-radius: var(--radius-md);
  font-size: var(--text-sm);
  font-weight: var(--font-medium);
}
.moment-meta {
  display: flex;
  align-items: center;
  gap: var(--spacing-sm);
  flex-wrap: wrap;
  font-size: var(--text-xs);
  color: var(--color-text-placeholder);
}
.status-badge {
  font-size: 10px;
  font-weight: var(--font-semibold);
  padding: 2px 6px;
  border-radius: var(--radius-sm);
  flex-shrink: 0;
}
.status-badge.status-pending {
  background: var(--color-warning-bg);
  color: var(--color-warning);
}
.status-badge.status-published {
  background: var(--color-success-bg);
  color: var(--color-success);
}
.status-badge.status-rejected {
  background: var(--color-error-bg);
  color: var(--color-error);
}
.status-badge.status-takedown {
  background: var(--color-border);
  color: var(--color-text-secondary);
}
.event-tag {
  font-size: 10px;
  padding: 2px 6px;
  background: var(--color-primary-bg);
  color: var(--color-primary);
  border-radius: var(--radius-sm);
}
.meta-item {
  display: flex;
  align-items: center;
  gap: 2px;
}
.meta-item svg {
  width: 12px;
  height: 12px;
}
.meta-time {
  margin-left: auto;
}
.moment-actions {
  display: flex;
  align-items: center;
  gap: var(--spacing-sm);
  padding-top: var(--spacing-sm);
  border-top: 1px solid var(--color-border);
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
.action-btn.approve {
  background: var(--color-success-bg);
  color: var(--color-success);
}
.action-btn.approve:hover {
  background: var(--color-success);
  color: #fff;
}
.action-btn.reject {
  background: var(--color-warning-bg);
  color: var(--color-warning);
}
.action-btn.reject:hover {
  background: var(--color-warning);
  color: #fff;
}
.action-btn.takedown {
  background: var(--color-warning-bg);
  color: var(--color-warning);
}
.action-btn.takedown:hover {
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
  margin-left: auto;
  color: var(--color-text-placeholder);
}
.arrow-icon svg {
  width: 16px;
  height: 16px;
}
.pagination {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: var(--spacing-md);
  margin-top: var(--spacing-lg);
}
.page-btn {
  padding: var(--spacing-sm) var(--spacing-md);
  font-size: var(--text-sm);
  font-weight: var(--font-medium);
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
.form-textarea {
  width: 100%;
  padding: var(--spacing-sm);
  font-size: var(--text-sm);
  color: var(--color-text);
  background: var(--color-bg);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  transition: all var(--transition-fast);
  resize: vertical;
  min-height: 80px;
}
.form-textarea:focus {
  outline: none;
  border-color: var(--color-primary);
  box-shadow: 0 0 0 2px var(--color-primary-bg);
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
.detail-user {
  display: flex;
  align-items: center;
  gap: var(--spacing-sm);
  margin-bottom: var(--spacing-md);
  flex-wrap: wrap;
}
.detail-user .status-badge {
  margin-left: auto;
}
.detail-content {
  padding: var(--spacing-md);
  background: var(--color-bg);
  border-radius: var(--radius-md);
  margin-bottom: var(--spacing-md);
}
.detail-content p {
  font-size: var(--text-sm);
  line-height: 1.8;
  white-space: pre-wrap;
  word-break: break-word;
}
.detail-images {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(100px, 1fr));
  gap: var(--spacing-sm);
  margin-bottom: var(--spacing-md);
}
.detail-image {
  width: 100%;
  aspect-ratio: 1;
  object-fit: cover;
  border-radius: var(--radius-md);
  cursor: pointer;
}
.detail-meta {
  padding: var(--spacing-md);
  background: var(--color-bg);
  border-radius: var(--radius-md);
  margin-bottom: var(--spacing-md);
}
.meta-row {
  display: flex;
  gap: var(--spacing-sm);
  margin-bottom: var(--spacing-xs);
  font-size: var(--text-sm);
}
.meta-row:last-child {
  margin-bottom: 0;
}
.meta-label {
  color: var(--color-text-secondary);
  flex-shrink: 0;
}
.meta-value {
  color: var(--color-text);
}
.detail-actions {
  display: flex;
  gap: var(--spacing-sm);
  flex-wrap: wrap;
}
.detail-actions .action-btn {
  padding: var(--spacing-sm) var(--spacing-md);
  font-size: var(--text-sm);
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
  .moment-card {
    flex-direction: row;
    align-items: flex-start;
    gap: var(--spacing-md);
  }
  .moment-checkbox {
    position: static;
    display: flex;
    align-items: center;
  }
  .moment-user {
    flex-shrink: 0;
    width: 120px;
    flex-direction: column;
    align-items: flex-start;
    text-align: left;
  }
  .moment-content {
    flex: 1;
    min-width: 0;
    padding-right: 0;
  }
  .content-text {
    -webkit-line-clamp: 2;
  }
  .moment-meta {
    width: 100%;
  }
  .moment-actions {
    flex-shrink: 0;
    padding-top: 0;
    padding-left: var(--spacing-md);
    border-top: none;
    border-left: 1px solid var(--color-border);
    flex-direction: column;
    align-items: flex-end;
  }
  .arrow-icon {
    margin-left: 0;
    margin-top: auto;
  }
  .action-btn {
    padding: 6px 16px;
    font-size: var(--text-sm);
  }
  .batch-btn {
    padding: 6px 14px;
    font-size: var(--text-sm);
  }
}
</style>
