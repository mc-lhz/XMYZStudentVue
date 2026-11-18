import { withDirectives, inject, onMounted, ref, useRouter, useToast, useUserStore } from "@/shared/runtime";
<script setup>
import { PageBreadcrumb } from "@/components/PageBreadcrumb.vue";
import { PageFooter } from "@/components/PageFooter.vue";
import { PageHeader } from "@/components/PageHeader.vue";

import { createCollectionsItems } from "@/api/rating";
import { deleteCollectionsItems } from "@/api/rating";
import { getCollectionsById2 } from "@/api/rating";
import { getCollectionsItemsById } from "@/api/rating";
import { getRatingItemsById } from "@/api/rating";
import { getRatingPathName } from "@/api/ratingConst";



import { sortCollectionsItems } from "@/api/rating";
import { statusLabel_zb49 } from "@/api/ratingConst";




const useRouter1 = useRouter();
const val2 = inject();
const useUserStore1 = useUserStore();
const useToast1 = useToast();
const val3 = applyDirectives(()=>Number(val2.params.collectionId));
const refVal = ref(true);
const refVal2 = ref(true);
const refVal3 = ref(null);
const refVal4 = ref([]);
const refVal5 = ref(0);
const refVal6 = ref(1);
const refVal7 = ref(50);
const refVal8 = ref(false);
const refVal9 = ref("");
const refVal10 = ref([]);
const refVal11 = ref(false);
const refVal12 = ref(null);
const refVal13 = ref(false);
const refVal14 = ref(false);
const refVal15 = ref(null);
const refVal16 = ref(0);
const refVal17 = ref(false);
const refVal18 = ref(false);
const refVal19 = ref(null);
const refVal20 = ref(false);
async function zz0() {
    try {
        const val1 = await getCollectionsById2(val3.value);
        if (val1.data.code === 200) {
            refVal3.value = val1.data.data;
        } else {
            useToast1.error("获取合集信息失败");
            useRouter1.push("/admin/rating/collections");
        }
    } catch  {
        useToast1.error("获取合集信息失败");
        useRouter1.push("/admin/rating/collections");
    }
}
async function zz1() {
    refVal2.value = true;
    try {
        const val1 = await getCollectionsItemsById(val3.value, {
            page: refVal6.value,
            size: refVal7.value
        });
        if (val1.data.code === 200) {
            refVal4.value = val1.data.data.items;
            refVal5.value = val1.data.data.total;
        } else {
            useToast1.error(val1.data.message || "获取项目列表失败");
        }
    } catch  {
        useToast1.error("获取项目列表失败");
    } finally{
        refVal2.value = false;
    }
}
async function zz2() {
    refVal.value = true;
    try {
        await zz0();
        await zz1();
    } finally{
        refVal.value = false;
    }
}
async function onInput() {
    if (!refVal9.value.trim()) {
        refVal10.value = [];
        return;
    }
    refVal11.value = true;
    try {
        const val1 = await getRatingItemsById({
            keyword: refVal9.value,
            size: 20,
            status: 1
        });
        if (val1.data.code === 200) {
            const set = new Set(refVal4.value.map((val4)=>val4.ratingItemId));
            refVal10.value = val1.data.data.items.filter((val4)=>!set.has(val4.id));
        }
    } catch  {
        useToast1.error("搜索失败");
    } finally{
        refVal11.value = false;
    }
}
function zz4() {
    refVal8.value = true;
    refVal9.value = "";
    refVal10.value = [];
    refVal12.value = null;
}
function zz5() {
    refVal8.value = false;
    refVal9.value = "";
    refVal10.value = [];
    refVal12.value = null;
}
function zz6(val1) {
    refVal12.value = val1.id;
}
async function zz7() {
    if (!refVal12.value) {
        useToast1.error("请选择要添加的项目");
        return;
    }
    refVal13.value = true;
    try {
        const val1 = await createCollectionsItems(val3.value, {
            ratingItemId: refVal12.value,
            sortOrder: 0
        });
        if (val1.data.code === 200) {
            useToast1.success("添加成功");
            zz5();
            await zz1();
            await zz0();
        } else {
            useToast1.error(val1.data.message || "添加失败");
        }
    } catch  {
        useToast1.error("添加失败");
    } finally{
        refVal13.value = false;
    }
}
function zz8(val1) {
    refVal15.value = val1;
    refVal16.value = val1.sortOrder;
    refVal14.value = true;
}
function zz9() {
    refVal14.value = false;
    refVal15.value = null;
    refVal16.value = 0;
}
async function zz10() {
    if (refVal15.value) {
        refVal17.value = true;
        try {
            const val1 = await sortCollectionsItems(val3.value, refVal15.value.ratingItemId, {
                sortOrder: refVal16.value
            });
            if (val1.data.code === 200) {
                useToast1.success("排序已更新");
                zz9();
                await zz1();
            } else {
                useToast1.error(val1.data.message || "更新失败");
            }
        } catch  {
            useToast1.error("更新失败");
        } finally{
            refVal17.value = false;
        }
    }
}
function zz11(val1) {
    refVal19.value = val1;
    refVal18.value = true;
}
async function zz12() {
    if (refVal19.value) {
        refVal20.value = true;
        try {
            const val1 = await deleteCollectionsItems(val3.value, refVal19.value.ratingItemId);
            if (val1.data.code === 200) {
                useToast1.success("已移除");
                refVal18.value = false;
                refVal19.value = null;
                await zz1();
                await zz0();
            } else {
                useToast1.error(val1.data.message || "移除失败");
            }
        } catch  {
            useToast1.error("移除失败");
        } finally{
            refVal20.value = false;
        }
    }
}
function zz13() {
    refVal18.value = false;
    refVal19.value = null;
}
function zz14() {
    useRouter1.push("/admin/rating/collections");
}
function zz15(averageScore) {
    return averageScore.toFixed(1);
}
onMounted(()=>{
    if (!useUserStore1.isLoggedIn || !useUserStore1.canManageRating) {
        useToast1.error("无权访问此页面");
        useRouter1.push("/");
        return;
    }
    zz2();
});
</script>

<template>
  <div class="page-container">
    <PageHeader back-to="/admin/rating/collections" />
    <main class="page-content">
      <div class="content-container">
        <div class="breadcrumb-wrapper">
          <PageBreadcrumb />
        </div>
        <div v-if="refVal" class="loading-container">
          <div class="loading-spinner" />
          <p>加载中...</p>
        </div>
        <template v-else-if="refVal3">
          <div class="collection-info-card">
            <div v-if="refVal3.coverUrl" class="collection-cover">
              <img :src="refVal3.coverUrl" :alt="refVal3.name" />
            </div>
            <div class="collection-details">
              <h1 class="collection-title">{{ refVal3.name }}</h1>
              <p v-if="refVal3.description" class="collection-desc">{{ refVal3.description }}</p>
              <div class="collection-stats">
                <span class="stat-item">{{ refVal3.itemCount }} 个项目</span>
                <span class="stat-divider">·</span>
                <span class="stat-item">排序权重: {{ refVal3.sortOrder }}</span>
              </div>
            </div>
            <div class="collection-actions">
              <button class="action-button secondary" @click="zz14">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <polyline points="15 18 9 12 15 6" />
                </svg>
                 返回 
              </button>
              <button class="action-button primary" @click="zz4">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <line x1="12" y1="5" x2="12" y2="19" />
                  <line x1="5" y1="12" x2="19" y2="12" />
                </svg>
                 添加项目 
              </button>
            </div>
          </div>
          <div class="items-section">
            <h2 class="section-title">合集项目</h2>
            <div v-if="refVal2" class="loading-inline">
              <div class="loading-spinner small" />
               加载中... 
            </div>
            <div v-else-if="refVal4.length === 0" class="empty-container">
              <div class="empty-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                  <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                </svg>
              </div>
              <h3>暂无项目</h3>
              <p>点击上方"添加项目"按钮添加评分项目</p>
            </div>
            <div v-else class="items-list">
              <div v-for="item in refVal4" :key="item.id" class="item-card">
                <div class="item-cover">
                  <img v-if="item.ratingItemImageUrl" :src="item.ratingItemImageUrl" :alt="item.ratingItemName" class="cover-image" />
                  <div v-else class="cover-placeholder">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                    </svg>
                  </div>
                </div>
                <div class="item-info">
                  <h3 class="item-name">{{ item.ratingItemName }}</h3>
                  <div class="item-breadcrumb">
                    <span>{{ statusLabel_zb49(item.breadcrumb).school }}</span>
                    <template v-for="(item_1, index) in statusLabel_zb49(item.breadcrumb).parts">
                      <span class="sep">/</span>
                      <span>{{ item_1 }}</span>
                    </template>
                  </div>
                  <div class="item-meta">
                    <span class="meta-item score">
                      <svg viewBox="0 0 24 24" fill="currentColor" width="12" height="12">
                        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                      </svg>
                      {{ zz15(item.averageScore) }}
                    </span>
                    <span class="meta-divider">·</span>
                    <span class="meta-item">{{ item.ratingCount }} 评分</span>
                    <span class="meta-divider">·</span>
                    <span class="meta-item">排序: {{ item.sortOrder }}</span>
                  </div>
                </div>
                <div class="item-actions">
                  <button class="action-btn sort" @click="zz8(item)"> 排序 </button>
                  <button class="action-btn remove" @click="zz11(item)"> 移除 </button>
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
        <div v-if="refVal8" class="modal-overlay" @click.self="zz5">
          <Transition name="modal-scale" appear>
            <template v-slot:default>
              <div v-if="refVal8" class="modal-content modal-large" @click.stop>
                <h3 class="modal-title">添加评分项目</h3>
                <div class="search-box">
                  <input type="text" class="search-input" placeholder="搜索评分项目名称..." @input="onInput" v-model="refVal9" />
                  <div v-if="refVal11" class="search-loading">
                    <div class="loading-spinner small" />
                  </div>
                </div>
                <div class="search-results">
                  <div v-if="refVal10.length === 0 &amp;&amp; refVal9" class="empty-search">{{ refVal11 ? "搜索中..." : "没有找到匹配的项目" }}</div>
                  <div v-else-if="refVal10.length === 0" class="empty-search"> 输入关键词搜索评分项目 </div>
                  <div v-for="item in refVal10" :key="item.id" class="search-item" :class="{ selected: refVal12 === item.id }" @click="zz6(item)">
                    <div class="search-item-cover">
                      <img v-if="item.imageUrl" :src="item.imageUrl" :alt="item.name" />
                      <div v-else class="cover-placeholder-sm">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                        </svg>
                      </div>
                    </div>
                    <div class="search-item-info">
                      <div class="search-item-name">{{ item.name }}</div>
                      <div class="search-item-path">{{ getRatingPathName(item.breadcrumb) }}</div>
                    </div>
                    <div v-if="refVal12 === item.id" class="check-icon">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                    </div>
                  </div>
                </div>
                <div class="modal-actions">
                  <button class="modal-btn cancel" @click="zz5" :disabled="refVal13"> 取消 </button>
                  <button class="modal-btn confirm primary" @click="zz7" :disabled="refVal13 || !refVal12">{{ refVal13 ? "添加中..." : "确认添加" }}</button>
                </div>
              </div>
            </template>
          </Transition>
        </div>
      </template>
    </Transition>
    <Transition name="modal-fade">
      <template v-slot:default>
        <div v-if="refVal14" class="modal-overlay" @click.self="zz9">
          <Transition name="modal-scale" appear>
            <template v-slot:default>
              <div v-if="refVal14" class="modal-content" @click.stop>
                <h3 class="modal-title">编辑排序</h3>
                <p class="modal-desc">项目: {{ refVal15?.ratingItemName }}</p>
                <div class="form-group">
                  <label class="form-label">排序权重</label>
                  <input type="number" class="form-input" placeholder="数字越小排序越靠前" min="0" v-model.number="refVal16" />
                  <p class="form-hint">数字越小排序越靠前</p>
                </div>
                <div class="modal-actions">
                  <button class="modal-btn cancel" @click="zz9" :disabled="refVal17"> 取消 </button>
                  <button class="modal-btn confirm primary" @click="zz10" :disabled="refVal17">{{ refVal17 ? "保存中..." : "保存" }}</button>
                </div>
              </div>
            </template>
          </Transition>
        </div>
      </template>
    </Transition>
    <Transition name="modal-fade">
      <template v-slot:default>
        <div v-if="refVal18" class="modal-overlay" @click.self="zz13">
          <Transition name="modal-scale" appear>
            <template v-slot:default>
              <div v-if="refVal18" class="modal-content" @click.stop>
                <h3 class="modal-title">确认移除</h3>
                <p class="modal-desc"> 确定要从合集中移除"{{ refVal19?.ratingItemName }}"吗？ </p>
                <p class="modal-warning">注意：这不会删除评分项目本身。</p>
                <div class="modal-actions">
                  <button class="modal-btn cancel" @click="zz13" :disabled="refVal20"> 取消 </button>
                  <button class="modal-btn confirm danger" @click="zz12" :disabled="refVal20">{{ refVal20 ? "移除中..." : "确认移除" }}</button>
                </div>
              </div>
            </template>
          </Transition>
        </div>
      </template>
    </Transition>
  </div>
</template>

<style scoped src="@/styles/pages/RatingCollectionDetailPage.css"></style>
