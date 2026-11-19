import { withDirectives, inject, nextTick, onMounted, ref, useRouter, useToast, useUserStore, watch } from "@/shared/runtime";
<script setup>
import { PageBreadcrumb } from "@/components/PageBreadcrumb.vue";
import { PageFooter } from "@/components/PageFooter.vue";
import { PageHeader } from "@/components/PageHeader.vue";

import { batchComments } from "@/api/rating";
import { batchRatings } from "@/api/rating";
import { deleteComments } from "@/api/rating";
import { deleteRatings } from "@/api/rating";
import { getCommentsById } from "@/api/rating";
import { getRatingItemsById2 } from "@/api/rating";
import { getRatingsById } from "@/api/rating";




import { statusLabel_zb48 } from "@/api/ratingConst";





const useRouter1 = useRouter();
const val2 = inject();
const useUserStore1 = useUserStore();
const useToast1 = useToast();
const val3 = applyDirectives(()=>Number(val2.params.itemId));
const refVal = ref(true);
const refVal2 = ref(null);
const refVal3 = ref("comments");
const list = [
    "comments",
    "ratings"
];
const refVal4 = ref("");
const refVal5 = ref(false);
watch(refVal3, (val1, val5)=>{
    if (!val5) {
        return;
    }
    const val6 = list.indexOf(val5);
    const val7 = list.indexOf(val1);
    refVal4.value = val7 > val6 ? "left" : "right";
    refVal5.value = true;
    nextTick(()=>{
        setTimeout(()=>{
            refVal5.value = false;
            refVal4.value = "";
        }, 300);
    });
});
const refVal6 = ref([]);
const refVal7 = ref(0);
const refVal8 = ref(1);
const refVal9 = ref(20);
const refVal10 = ref(true);
const refVal11 = ref([]);
const refVal12 = ref(0);
const refVal13 = ref(1);
const refVal14 = ref(20);
const refVal15 = ref(true);
const refVal16 = ref([]);
const refVal17 = ref([]);
const refVal18 = ref(false);
const refVal19 = ref("comment");
const refVal20 = ref(null);
const refVal21 = ref(false);
async function zz0() {
    try {
        const val1 = await getRatingItemsById2(val3.value);
        if (val1.data.code === 200) {
            refVal2.value = val1.data.data;
        } else {
            useToast1.error("获取评分项目信息失败");
            useRouter1.push("/admin/rating");
        }
    } catch  {
        useToast1.error("获取评分项目信息失败");
        useRouter1.push("/admin/rating");
    }
}
async function zz1() {
    refVal10.value = true;
    try {
        const val1 = await getCommentsById({
            page: refVal8.value,
            size: refVal9.value,
            ratingItemId: val3.value
        });
        if (val1.data.code === 200) {
            refVal6.value = val1.data.data.items;
            refVal7.value = val1.data.data.total;
        } else {
            useToast1.error(val1.data.message || "获取评论列表失败");
        }
    } catch  {
        useToast1.error("获取评论列表失败");
    } finally{
        refVal10.value = false;
    }
}
async function zz2() {
    refVal15.value = true;
    try {
        const val1 = await getRatingsById({
            page: refVal13.value,
            size: refVal14.value,
            ratingItemId: val3.value
        });
        if (val1.data.code === 200) {
            refVal11.value = val1.data.data.items;
            refVal12.value = val1.data.data.total;
        } else {
            useToast1.error(val1.data.message || "获取评分列表失败");
        }
    } catch  {
        useToast1.error("获取评分列表失败");
    } finally{
        refVal15.value = false;
    }
}
async function zz3() {
    refVal.value = true;
    try {
        await zz0();
        await Promise.all([
            zz1(),
            zz2()
        ]);
    } finally{
        refVal.value = false;
    }
}
function zz4(val1) {
    const val5 = refVal16.value.indexOf(val1);
    if (val5 === -1) {
        refVal16.value.push(val1);
    } else {
        refVal16.value.splice(val5, 1);
    }
}
function zz5() {
    if (refVal16.value.length === refVal6.value.length) {
        refVal16.value = [];
    } else {
        refVal16.value = refVal6.value.map((val1)=>val1.id);
    }
}
function zz6(val1) {
    const val5 = refVal17.value.indexOf(val1);
    if (val5 === -1) {
        refVal17.value.push(val1);
    } else {
        refVal17.value.splice(val5, 1);
    }
}
function zz7() {
    if (refVal17.value.length === refVal11.value.length) {
        refVal17.value = [];
    } else {
        refVal17.value = refVal11.value.map((val1)=>val1.id);
    }
}
function zz8(val1) {
    refVal19.value = "comment";
    refVal20.value = val1;
    refVal18.value = true;
}
function zz9() {
    if (refVal16.value.length === 0) {
        useToast1.warning("请先选择要删除的评论");
        return;
    }
    refVal19.value = "batch-comments";
    refVal18.value = true;
}
function zz10(val1) {
    refVal19.value = "rating";
    refVal20.value = val1;
    refVal18.value = true;
}
function zz11() {
    if (refVal17.value.length === 0) {
        useToast1.warning("请先选择要删除的评分");
        return;
    }
    refVal19.value = "batch-ratings";
    refVal18.value = true;
}
async function zz12() {
    refVal21.value = true;
    try {
        if (refVal19.value === "comment" && refVal20.value) {
            const val1 = await deleteComments(refVal20.value);
            if (val1.data.code === 200) {
                useToast1.success("评论已删除");
                await zz1();
                await zz0();
            } else {
                useToast1.error(val1.data.message || "删除失败");
            }
        } else if (refVal19.value === "batch-comments") {
            const val1 = await batchComments({
                ids: refVal16.value
            });
            if (val1.data.code === 200) {
                useToast1.success(`已删除 ${refVal16.value.length} 条评论`);
                refVal16.value = [];
                await zz1();
                await zz0();
            } else {
                useToast1.error(val1.data.message || "删除失败");
            }
        } else if (refVal19.value === "rating" && refVal20.value) {
            const val1 = await deleteRatings(refVal20.value);
            if (val1.data.code === 200) {
                useToast1.success("评分已删除");
                await zz2();
                await zz0();
            } else {
                useToast1.error(val1.data.message || "删除失败");
            }
        } else if (refVal19.value === "batch-ratings") {
            const val1 = await batchRatings({
                ids: refVal17.value
            });
            if (val1.data.code === 200) {
                useToast1.success(`已删除 ${refVal17.value.length} 条评分`);
                refVal17.value = [];
                await zz2();
                await zz0();
            } else {
                useToast1.error(val1.data.message || "删除失败");
            }
        }
        refVal18.value = false;
        refVal20.value = null;
    } catch  {
        useToast1.error("删除失败");
    } finally{
        refVal21.value = false;
    }
}
function zz13() {
    refVal18.value = false;
    refVal20.value = null;
}
function zz14() {
    if (refVal2.value) {
        useRouter1.push(`/admin/rating/categories/${refVal2.value.categoryId}`);
    } else {
        useRouter1.push("/admin/rating");
    }
}
function zz15(createdAt) {
    return new Date(createdAt).toLocaleDateString("zh-CN", {
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
        hour: "2-digit",
        minute: "2-digit"
    });
}
function zz16(val1) {
    return val1.toFixed(1);
}
function zz17(stars) {
    return "★".repeat(stars) + "☆".repeat(5 - stars);
}
const val4 = applyDirectives(()=>{
    switch(refVal19.value){
        case "comment":
            return {
                title: "确认删除评论",
                desc: "确定要删除这条评论吗？此操作不可撤销。",
                warning: "注意：会同时删除该评论的所有回复和点赞。"
            };
        case "batch-comments":
            return {
                title: "确认批量删除评论",
                desc: `确定要删除选中的 ${refVal16.value.length} 条评论吗？此操作不可撤销。`,
                warning: "注意：会同时删除这些评论的所有回复和点赞。"
            };
        case "rating":
            return {
                title: "确认删除评分",
                desc: "确定要删除这条评分吗？此操作不可撤销。",
                warning: ""
            };
        case "batch-ratings":
            return {
                title: "确认批量删除评分",
                desc: `确定要删除选中的 ${refVal17.value.length} 条评分吗？此操作不可撤销。`,
                warning: ""
            };
        default:
            return {
                title: "",
                desc: "",
                warning: ""
            };
    }
});
onMounted(()=>{
    if (!useUserStore1.isLoggedIn || !useUserStore1.canManageRating) {
        useToast1.error("无权访问此页面");
        useRouter1.push("/");
        return;
    }
    zz3();
});
</script>

<template>
  <div class="page-container">
    <PageHeader :back-to='refVal2 ? `/admin/rating/categories/${refVal2.categoryId}` : "/admin/rating"' />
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
          <div class="item-info-card">
            <div v-if="refVal2.imageUrl" class="item-cover">
              <img :src="refVal2.imageUrl" :alt="refVal2.name" />
            </div>
            <div class="item-details">
              <div class="item-breadcrumb">
                <router-link :to="statusLabel_zb48(refVal2.breadcrumb).school.path" class="breadcrumb-link">
                  <template v-slot:default>{{ statusLabel_zb48(refVal2.breadcrumb).school.name }}</template>
                </router-link>
                <template v-for="item in statusLabel_zb48(refVal2.breadcrumb).categories">
                  <span class="sep">/</span>
                  <span v-if="item.isCurrent" class="breadcrumb-current">{{ item.name }}</span>
                  <router-link v-else :to="item.path" class="breadcrumb-link">
                    <template v-slot:default>{{ item.name }}</template>
                  </router-link>
                </template>
              </div>
              <h1 class="item-title">{{ refVal2.name }}</h1>
              <p v-if="refVal2.description" class="item-desc">{{ refVal2.description }}</p>
              <div class="item-stats">
                <div class="stat">
                  <span class="stat-value score">
                    <svg viewBox="0 0 24 24" fill="currentColor">
                      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                    </svg>
                    {{ zz16(refVal2.averageScore) }}
                  </span>
                  <span class="stat-label">平均分</span>
                </div>
                <div class="stat">
                  <span class="stat-value">{{ refVal2.ratingCount }}</span>
                  <span class="stat-label">评分数</span>
                </div>
                <div class="stat">
                  <span class="stat-value">{{ refVal2.commentCount }}</span>
                  <span class="stat-label">评论数</span>
                </div>
              </div>
            </div>
            <button class="back-btn" @click="zz14">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <polyline points="15 18 9 12 15 6" />
              </svg>
               返回 
            </button>
          </div>
          <div class="status-tabs">
            <button class="status-tab" :class='{ active: refVal3 === "comments" }' @click='refVal3 = "comments"'> 评论管理 ({{ refVal7 }}) </button>
            <button class="status-tab" :class='{ active: refVal3 === "ratings" }' @click='refVal3 = "ratings"'> 评分管理 ({{ refVal12 }}) </button>
          </div>
          <div class="content-slide-wrapper" :class='{ "slide-left": refVal5 &amp;&amp; refVal4 === "left", "slide-right": refVal5 &amp;&amp; refVal4 === "right" }'>
            <div v-if="refVal3 === 'comments'" class="tab-content">
              <div v-if="refVal6.length > 0" class="batch-actions">
                <label class="checkbox-label">
                  <input type="checkbox" :checked="refVal16.length === refVal6.length &amp;&amp; refVal6.length > 0" @change="zz5" />
                   全选 
                </label>
                <button class="batch-btn danger" :disabled="refVal16.length === 0" @click="zz9"> 删除选中 ({{ refVal16.length }}) </button>
              </div>
              <div v-if="refVal10" class="loading-inline">
                <div class="loading-spinner small" />
                 加载中... 
              </div>
              <div v-else-if="refVal6.length === 0" class="empty-inline"> 暂无评论 </div>
              <div v-else class="comments-list">
                <div v-for="item in refVal6" :key="item.id" class="comment-item" :class="{ selected: refVal16.includes(item.id) }">
                  <label class="item-checkbox">
                    <input type="checkbox" :checked="refVal16.includes(item.id)" @change="zz4(item.id)" />
                  </label>
                  <div class="comment-content">
                    <div class="comment-header">
                      <span class="comment-user">{{ item.nickname || item.username }}</span>
                      <span class="comment-time">{{ zz15(item.createdAt) }}</span>
                    </div>
                    <p class="comment-text">{{ item.commentText }}</p>
                    <div class="comment-meta">
                      <span class="meta-item">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="14" height="14">
                          <path d="M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3zM7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3" />
                        </svg>
                        {{ item.likeCount }}
                      </span>
                      <span v-if="item.replyCount > 0" class="meta-item">{{ item.replyCount }} 回复 </span>
                      <span v-if="item.parentId" class="meta-item"> 回复评论 </span>
                    </div>
                  </div>
                  <button class="delete-btn" @click="zz8(item.id)">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <polyline points="3 6 5 6 21 6" />
                      <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
            <div v-if="refVal3 === 'ratings'" class="tab-content">
              <div v-if="refVal11.length > 0" class="batch-actions">
                <label class="checkbox-label">
                  <input type="checkbox" :checked="refVal17.length === refVal11.length &amp;&amp; refVal11.length > 0" @change="zz7" />
                   全选 
                </label>
                <button class="batch-btn danger" :disabled="refVal17.length === 0" @click="zz11"> 删除选中 ({{ refVal17.length }}) </button>
              </div>
              <div v-if="refVal15" class="loading-inline">
                <div class="loading-spinner small" />
                 加载中... 
              </div>
              <div v-else-if="refVal11.length === 0" class="empty-inline"> 暂无评分 </div>
              <div v-else class="ratings-list">
                <div v-for="item in refVal11" :key="item.id" class="rating-item" :class="{ selected: refVal17.includes(item.id) }">
                  <label class="item-checkbox">
                    <input type="checkbox" :checked="refVal17.includes(item.id)" @change="zz6(item.id)" />
                  </label>
                  <div class="rating-content">
                    <div class="rating-header">
                      <span class="rating-user">{{ item.nickname || item.username }}</span>
                      <span class="rating-time">{{ zz15(item.createdAt) }}</span>
                    </div>
                    <div class="rating-score">
                      <span class="stars">{{ zz17(item.stars) }}</span>
                      <span class="score-value">{{ zz16(item.score) }} 分</span>
                    </div>
                  </div>
                  <button class="delete-btn" @click="zz10(item.id)">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <polyline points="3 6 5 6 21 6" />
                      <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                    </svg>
                  </button>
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
        <div v-if="refVal18" class="modal-overlay" @click.self="zz13">
          <Transition name="modal-scale" appear>
            <template v-slot:default>
              <div v-if="refVal18" class="modal-content" @click.stop>
                <h3 class="modal-title">{{ val4.title }}</h3>
                <p class="modal-desc">{{ val4.desc }}</p>
                <p v-if="val4.warning" class="modal-warning">{{ val4.warning }}</p>
                <div class="modal-actions">
                  <button class="modal-btn cancel" @click="zz13" :disabled="refVal21"> 取消 </button>
                  <button class="modal-btn confirm danger" @click="zz12" :disabled="refVal21">{{ refVal21 ? "删除中..." : "确认删除" }}</button>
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
 * Source : assets/RatingItemDetailPage-DHNWIk7g.css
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
  animation: spin-168f8eb9 .8s linear infinite;
  margin-bottom: var(--spacing-md);
}
.loading-spinner.small {
  width: 20px;
  height: 20px;
  border-width: 2px;
  margin-bottom: 0;
  margin-right: var(--spacing-sm);
}
/* ── 动画关键帧 @keyframes ── */
@keyframes spin-168f8eb9 {
  to {
    transform: rotate(360deg);
  }
}
.loading-inline {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: var(--spacing-lg);
  color: var(--color-text-secondary);
  font-size: var(--text-sm);
}
.empty-inline {
  text-align: center;
  padding: var(--spacing-xl);
  color: var(--color-text-secondary);
  font-size: var(--text-sm);
}
.item-info-card {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-md);
  padding: var(--spacing-md);
  background: var(--color-card);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  margin-bottom: var(--spacing-md);
}
.item-cover {
  width: 100%;
  max-width: 200px;
  aspect-ratio: 16/9;
  border-radius: var(--radius-md);
  overflow: hidden;
}
.item-cover img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.item-details {
  flex: 1;
}
.item-breadcrumb {
  display: flex;
  align-items: center;
  gap: var(--spacing-xs);
  font-size: var(--text-xs);
  color: var(--color-text-secondary);
  margin-bottom: var(--spacing-xs);
  flex-wrap: wrap;
}
.item-breadcrumb .sep {
  color: var(--color-border);
}
.item-breadcrumb .breadcrumb-link {
  color: var(--color-text-secondary);
  text-decoration: none;
  transition: color var(--transition-fast);
}
.item-breadcrumb .breadcrumb-link:hover {
  color: var(--color-primary);
  text-decoration: underline;
}
.item-breadcrumb .breadcrumb-current {
  color: var(--color-text);
  font-weight: var(--font-medium);
}
.item-title {
  font-size: var(--text-lg);
  font-weight: var(--font-bold);
  margin-bottom: var(--spacing-xs);
}
.item-desc {
  font-size: var(--text-sm);
  color: var(--color-text-secondary);
  margin-bottom: var(--spacing-sm);
}
.item-stats {
  display: flex;
  gap: var(--spacing-lg);
}
.stat {
  display: flex;
  flex-direction: column;
  align-items: center;
}
.stat-value {
  font-size: var(--text-lg);
  font-weight: var(--font-bold);
}
.stat-value.score {
  display: flex;
  align-items: center;
  gap: 4px;
  color: var(--color-warning);
}
.stat-value.score svg {
  width: 18px;
  height: 18px;
}
.stat-label {
  font-size: var(--text-xs);
  color: var(--color-text-secondary);
}
.back-btn {
  display: none;
  align-items: center;
  gap: var(--spacing-xs);
  padding: var(--spacing-sm) var(--spacing-md);
  font-size: var(--text-sm);
  font-weight: var(--font-medium);
  color: var(--color-text);
  background: var(--color-border);
  border: none;
  border-radius: var(--radius-md);
  cursor: pointer;
  transition: all var(--transition-fast);
  align-self: flex-start;
}
.back-btn:hover {
  background: var(--color-text-placeholder);
  color: #fff;
}
.back-btn svg {
  width: 16px;
  height: 16px;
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
  min-width: 100px;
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
  animation: slideInFromRight-168f8eb9 .3s ease;
}
.content-slide-wrapper.slide-right {
  animation: slideInFromLeft-168f8eb9 .3s ease;
}
/* ── 动画关键帧 @keyframes ── */
@keyframes slideInFromRight-168f8eb9 {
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
@keyframes slideInFromLeft-168f8eb9 {
  0% {
    opacity: 0;
    transform: translate(-30px);
  }
  to {
    opacity: 1;
    transform: translate(0);
  }
}
.tab-content {
  background: var(--color-card);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  overflow: hidden;
}
.batch-actions {
  display: flex;
  align-items: center;
  gap: var(--spacing-md);
  padding: var(--spacing-sm) var(--spacing-md);
  background: var(--color-bg);
  border-bottom: 1px solid var(--color-border);
}
.checkbox-label {
  display: flex;
  align-items: center;
  gap: var(--spacing-xs);
  font-size: var(--text-sm);
  cursor: pointer;
}
.checkbox-label input {
  width: 16px;
  height: 16px;
  cursor: pointer;
}
.batch-btn {
  padding: 4px 12px;
  font-size: var(--text-xs);
  font-weight: var(--font-medium);
  border: none;
  border-radius: var(--radius-md);
  cursor: pointer;
  transition: all var(--transition-fast);
}
.batch-btn.danger {
  background: var(--color-error-bg);
  color: var(--color-error);
}
.batch-btn.danger:hover:not(:disabled) {
  background: var(--color-error);
  color: #fff;
}
.batch-btn:disabled {
  opacity: .5;
  cursor: not-allowed;
}
.comments-list {
  display: flex;
  flex-direction: column;
}
.comment-item {
  display: flex;
  align-items: flex-start;
  gap: var(--spacing-sm);
  padding: var(--spacing-md);
  border-bottom: 1px solid var(--color-border);
  transition: background var(--transition-fast);
}
.comment-item:last-child {
  border-bottom: none;
}
.comment-item.selected {
  background: var(--color-primary-bg);
}
.item-checkbox {
  flex-shrink: 0;
  padding-top: 2px;
}
.item-checkbox input {
  width: 16px;
  height: 16px;
  cursor: pointer;
}
.comment-content {
  flex: 1;
  min-width: 0;
}
.comment-header {
  display: flex;
  align-items: center;
  gap: var(--spacing-sm);
  margin-bottom: var(--spacing-xs);
}
.comment-user {
  font-size: var(--text-sm);
  font-weight: var(--font-semibold);
}
.comment-time {
  font-size: var(--text-xs);
  color: var(--color-text-placeholder);
}
.comment-text {
  font-size: var(--text-sm);
  color: var(--color-text);
  margin-bottom: var(--spacing-xs);
  word-break: break-word;
}
.comment-meta {
  display: flex;
  align-items: center;
  gap: var(--spacing-md);
  font-size: var(--text-xs);
  color: var(--color-text-placeholder);
}
.comment-meta .meta-item {
  display: flex;
  align-items: center;
  gap: 4px;
}
.delete-btn {
  flex-shrink: 0;
  width: 32px;
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: transparent;
  color: var(--color-text-placeholder);
  border: none;
  border-radius: var(--radius-md);
  cursor: pointer;
  transition: all var(--transition-fast);
}
.delete-btn:hover {
  background: var(--color-error-bg);
  color: var(--color-error);
}
.delete-btn svg {
  width: 16px;
  height: 16px;
}
.ratings-list {
  display: flex;
  flex-direction: column;
}
.rating-item {
  display: flex;
  align-items: center;
  gap: var(--spacing-sm);
  padding: var(--spacing-md);
  border-bottom: 1px solid var(--color-border);
  transition: background var(--transition-fast);
}
.rating-item:last-child {
  border-bottom: none;
}
.rating-item.selected {
  background: var(--color-primary-bg);
}
.rating-content {
  flex: 1;
  min-width: 0;
}
.rating-header {
  display: flex;
  align-items: center;
  gap: var(--spacing-sm);
  margin-bottom: var(--spacing-xs);
}
.rating-user {
  font-size: var(--text-sm);
  font-weight: var(--font-semibold);
}
.rating-time {
  font-size: var(--text-xs);
  color: var(--color-text-placeholder);
}
.rating-score {
  display: flex;
  align-items: center;
  gap: var(--spacing-sm);
}
.stars {
  font-size: var(--text-sm);
  color: var(--color-warning);
  letter-spacing: 2px;
}
.score-value {
  font-size: var(--text-sm);
  font-weight: var(--font-semibold);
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
.modal-title {
  font-size: var(--text-lg);
  font-weight: var(--font-semibold);
  margin-bottom: var(--spacing-sm);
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
.modal-actions {
  display: flex;
  gap: var(--spacing-sm);
  justify-content: flex-end;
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
  .item-info-card {
    flex-direction: row;
    align-items: flex-start;
  }
  .back-btn {
    display: flex;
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
  .item-title {
    font-size: var(--text-xl);
  }
  .status-tab {
    font-size: var(--text-sm);
    padding: var(--spacing-sm) var(--spacing-md);
  }
}
</style>
