import { withDirectives, nextTick, onMounted, ref, useRouter, useToast, useUserStore, watch } from "@/shared/runtime";
<script setup>
import { PageBreadcrumb } from "@/components/PageBreadcrumb.vue";
import { PageFooter } from "@/components/PageFooter.vue";
import { PageHeader } from "@/components/PageHeader.vue";

import { getContributionsById } from "@/api/rating";
import { getContributionsPendingCount } from "@/api/rating";


import { ratingStatusLabel } from "@/api/ratingConst";
import { ratingTargetLabel } from "@/api/ratingConst";
import { ratingTypeLabel } from "@/api/ratingConst";

import { reviewContributions } from "@/api/rating";





const useRouter1 = useRouter();
const useUserStore1 = useUserStore();
const useToast1 = useToast();
const refVal = ref(true);
const refVal2 = ref([]);
const refVal3 = ref(0);
const refVal4 = ref(1);
const refVal5 = ref(20);
const refVal6 = ref(0);
const refVal7 = ref("all");
const refVal8 = ref("all");
const refVal9 = ref("all");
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
const refVal14 = ref("approve");
const refVal15 = ref("");
const refVal16 = ref(false);
const refVal17 = ref(new Set());
const val2 = applyDirectives(()=>refVal2.value.length < refVal3.value);
async function zz0(zz1 = false) {
    if (zz1) {
        refVal4.value = 1;
        refVal2.value = [];
    }
    refVal.value = true;
    try {
        const obj = {
            page: refVal4.value,
            size: refVal5.value
        };
        if (refVal7.value !== "all") {
            obj.status = refVal7.value;
        }
        if (refVal8.value !== "all") {
            obj.contributionType = refVal8.value;
        }
        if (refVal9.value !== "all") {
            obj.targetType = refVal9.value;
        }
        const val3 = await getContributionsById(obj);
        if (val3.data.code === 200) {
            if (zz1) {
                refVal2.value = val3.data.data.items;
            } else {
                refVal2.value = [
                    ...refVal2.value,
                    ...val3.data.data.items
                ];
            }
            refVal3.value = val3.data.data.total;
        } else {
            useToast1.error(val3.data.message || "获取贡献列表失败");
        }
    } catch  {
        useToast1.error("获取贡献列表失败");
    } finally{
        refVal.value = false;
    }
}
async function zz2() {
    try {
        const val1 = await getContributionsPendingCount();
        if (val1.data.code === 200) {
            refVal6.value = val1.data.data;
        }
    } catch  {}
}
function zz3() {
    if (!(!val2.value || refVal.value)) {
        refVal4.value++;
        zz0();
    }
}
function zz4(val1) {
    if (refVal17.value.has(val1)) {
        refVal17.value.delete(val1);
    } else {
        refVal17.value.add(val1);
    }
}
function zz5(val1) {
    return refVal17.value.has(val1);
}
function zz6(val1, val3) {
    refVal13.value = val1;
    refVal14.value = val3;
    refVal15.value = "";
    refVal12.value = true;
}
function zz7() {
    refVal12.value = false;
    refVal13.value = null;
    refVal15.value = "";
}
async function zz8() {
    if (refVal13.value) {
        if (refVal14.value === "reject" && !refVal15.value.trim()) {
            useToast1.error("请填写拒绝原因");
            return;
        }
        refVal16.value = true;
        try {
            const obj = {
                status: refVal14.value === "approve" ? 1 : 2,
                rejectReason: refVal14.value === "reject" ? refVal15.value.trim() : undefined
            };
            const val1 = await reviewContributions(refVal13.value.id, obj);
            if (val1.data.code === 200) {
                useToast1.success(refVal14.value === "approve" ? "已通过审核" : "已拒绝");
                zz7();
                await Promise.all([
                    zz0(true),
                    zz2()
                ]);
            } else {
                useToast1.error(val1.data.message || "审核失败");
            }
        } catch  {
            useToast1.error("审核失败");
        } finally{
            refVal16.value = false;
        }
    }
}
function zz9(val1) {
    const date = new Date(val1);
    const val3 = new Date().getTime() - date.getTime();
    const val4 = Math.floor(val3 / (1000 * 60 * 60 * 24));
    if (val4 === 0) {
        const val5 = Math.floor(val3 / 3600000);
        if (val5 === 0) {
            const val6 = Math.floor(val3 / 60000);
            if (val6 <= 0) {
                return "刚刚";
            }
            return `${val6}分钟前`;
        }
        return `${val5}小时前`;
    } else {
        if (val4 === 1) {
            return "昨天";
        }
        if (val4 < 7) {
            return `${val4}天前`;
        }
        return `${date.getMonth() + 1}月${date.getDate()}日`;
    }
}
function zz10(fieldName) {
    switch(fieldName){
        case "name":
            return "名称";
        case "description":
            return "描述";
        case "image":
            return "图片";
        default:
            return fieldName;
    }
}
onMounted(()=>{
    if (!useUserStore1.isLoggedIn || !useUserStore1.canManageRating) {
        useToast1.error("无权访问此页面");
        useRouter1.push("/");
        return;
    }
    zz0(true);
    zz2();
});
watch(refVal7, (val1, val3)=>{
    if (val3 === undefined) {
        return;
    }
    const val4 = list.indexOf(val3);
    const val5 = list.indexOf(val1);
    refVal10.value = val5 > val4 ? "left" : "right";
    refVal11.value = true;
    zz0(true);
    nextTick(()=>{
        setTimeout(()=>{
            refVal11.value = false;
            refVal10.value = "";
        }, 300);
    });
});
watch([
    refVal8,
    refVal9
], ()=>{
    zz0(true);
});
</script>

<template>
  <div class="page-container">
    <PageHeader back-to="/admin/rating" />
    <main class="page-content">
      <div class="content-container">
        <div class="breadcrumb-wrapper">
          <PageBreadcrumb />
        </div>
        <div class="page-header-section">
          <div class="header-main">
            <div class="header-text">
              <h1 class="page-title">审核反馈</h1>
              <p class="page-subtitle">
                 审核用户提交的内容修改和新增请求 
                <span v-if="refVal6 > 0" class="pending-badge">{{ refVal6 }} 条待审核</span>
              </p>
            </div>
          </div>
        </div>
        <div class="status-tabs">
          <button class="status-tab" :class='{ active: refVal7 === "all" }' @click='refVal7 = "all"'> 全部 </button>
          <button class="status-tab" :class="{ active: refVal7 === 0 }" @click="refVal7 = 0">
             待审核 
            <span v-if="refVal6 > 0 &amp;&amp; refVal7 !== 0" class="tab-count">{{ refVal6 }}</span>
          </button>
          <button class="status-tab" :class="{ active: refVal7 === 1 }" @click="refVal7 = 1"> 已通过 </button>
          <button class="status-tab" :class="{ active: refVal7 === 2 }" @click="refVal7 = 2"> 已拒绝 </button>
        </div>
        <div class="filter-row">
          <div class="filter-group">
            <label class="filter-label">贡献类型</label>
            <select class="filter-select" v-model="refVal8">
              <option value="all">全部类型</option>
              <option :value="1">修改现有</option>
              <option :value="2">新增内容</option>
            </select>
          </div>
          <div class="filter-group">
            <label class="filter-label">目标类型</label>
            <select class="filter-select" v-model="refVal9">
              <option value="all">全部目标</option>
              <option :value="1">分类</option>
              <option :value="2">评分项目</option>
              <option :value="3">合集</option>
            </select>
          </div>
        </div>
        <div v-if="refVal &amp;&amp; refVal2.length === 0" class="loading-container">
          <div class="loading-spinner" />
          <p>加载中...</p>
        </div>
        <div v-else class="content-slide-wrapper" :class='{ "slide-left": refVal11 &amp;&amp; refVal10 === "left", "slide-right": refVal11 &amp;&amp; refVal10 === "right" }'>
          <div v-if="refVal2.length === 0" class="empty-container">
            <div class="empty-icon" data-v-a540bc2e><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" data-v-a540bc2e><path d="M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2" data-v-a540bc2e></path><rect x="9" y="3" width="6" height="4" rx="1" data-v-a540bc2e></rect><path d="M9 12h6M9 16h6" data-v-a540bc2e></path></svg></div><h2 data-v-a540bc2e>暂无反馈</h2>
            <p>{{ refVal7 === "all" ? "还没有用户提交任何反馈" : "没有找到符合条件的反馈" }}</p>
          </div>
          <div v-else class="contributions-list">
            <div v-for="item in refVal2" :key="item.id" class="contribution-card" :class="{ expanded: zz5(item.id) }">
              <div class="card-header" @click="zz4(item.id)">
                <div class="card-badges">
                  <span class="type-badge" :class="ratingTypeLabel(item.contributionType).class">
                    <svg v-if="item.contributionType === 1" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
                      <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
                    </svg>
                    <svg v-else viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <circle cx="12" cy="12" r="10" />
                      <line x1="12" y1="8" x2="12" y2="16" />
                      <line x1="8" y1="12" x2="16" y2="12" />
                    </svg>
                    {{ item.contributionTypeDisplay }}
                  </span>
                  <span class="target-badge" :class="ratingTargetLabel(item.targetType).class">{{ item.targetTypeDisplay }}</span>
                  <span class="status-badge" :class="ratingStatusLabel(item.status).class">{{ item.statusDisplay }}</span>
                </div>
                <div class="card-meta">
                  <span class="card-user">{{ item.nickname || item.username }}</span>
                  <span class="card-time">{{ zz9(item.createdAt) }}</span>
                  <div class="expand-icon" :class="{ expanded: zz5(item.id) }">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <polyline points="6 9 12 15 18 9" />
                    </svg>
                  </div>
                </div>
              </div>
              <div class="card-summary">
                <h3 class="card-title">
                  <template v-if="item.contributionType === 1">
                     修改「
                    {{ item.targetName || "未知目标" }}
                    」 
                  </template>
                  <template v-else>
                     新建
                    {{ item.targetTypeDisplay }}
                    <template v-if="item.parentName">
                       （位于「
                      {{ item.parentName }}
                      」下） 
                    </template>
                  </template>
                </h3>
                <p class="card-reason">{{ item.reason }}</p>
              </div>
              <Transition name="expand">
                <template v-slot:default>
                  <div v-if="zz5(item.id)" class="card-details">
                    <div v-for="(item_1, index) in item.details" :key="index" class="detail-item">
                      <span class="detail-label">{{ item_1.fieldNameDisplay || zz10(item_1.fieldName) }}</span>
                      <div v-if="item_1.fieldName === 'image'" class="detail-images">
                        <div v-if="item.contributionType === 1" class="image-compare">
                          <div class="image-box">
                            <span class="image-label">修改前</span>
                            <img v-if="item_1.oldImageUrl" :src="item_1.oldImageUrl" alt="修改前图片" class="detail-image" />
                            <div v-else class="image-placeholder">无图片</div>
                          </div>
                          <svg class="arrow-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <path d="M5 12h14M12 5l7 7-7 7" />
                          </svg>
                          <div class="image-box">
                            <span class="image-label">修改后</span>
                            <img v-if="item_1.newImageUrl" :src="item_1.newImageUrl" alt="修改后图片" class="detail-image" />
                            <div v-else class="image-placeholder">无图片</div>
                          </div>
                        </div>
                        <template v-else>
                          <img v-if="item_1.newImageUrl" :src="item_1.newImageUrl" alt="新建图片" class="detail-image single" />
                          <div v-else class="image-placeholder">未上传图片</div>
                        </template>
                      </div>
                      <div v-else class="detail-content">
                        <div v-if="item.contributionType === 1 &amp;&amp; item_1.oldValue !== undefined" class="text-compare">
                          <span class="old-value">{{ item_1.oldValue || "（空）" }}</span>
                          <svg class="arrow-icon small" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <path d="M5 12h14M12 5l7 7-7 7" />
                          </svg>
                          <span class="new-value">{{ item_1.newValue }}</span>
                        </div>
                        <span v-else class="new-value">{{ item_1.newValue }}</span>
                      </div>
                    </div>
                    <div v-if="item.status === 2 &amp;&amp; item.rejectReason" class="reject-reason">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <circle cx="12" cy="12" r="10" />
                        <line x1="12" y1="8" x2="12" y2="12" />
                        <line x1="12" y1="16" x2="12.01" y2="16" />
                      </svg>
                      <span>拒绝原因：{{ item.rejectReason }}</span>
                    </div>
                    <div v-if="item.reviewedAt" class="review-info">
                      <span>审核人：{{ item.reviewerUsername || "未知" }}</span>
                      <span>审核于 {{ zz9(item.reviewedAt) }}</span>
                    </div>
                    <div v-if="item.status === 0" class="review-actions">
                      <button class="review-btn approve" @click.stop='zz6(item, "approve")'>
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                          <polyline points="20 6 9 17 4 12" />
                        </svg>
                         通过 
                      </button>
                      <button class="review-btn reject" @click.stop='zz6(item, "reject")'>
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                          <line x1="18" y1="6" x2="6" y2="18" />
                          <line x1="6" y1="6" x2="18" y2="18" />
                        </svg>
                         拒绝 
                      </button>
                    </div>
                  </div>
                </template>
              </Transition>
            </div>
            <div v-if="val2" class="load-more">
              <button class="load-more-btn" :disabled="refVal" @click="zz3">{{ refVal ? "加载中..." : "加载更多" }}</button>
            </div>
            <div v-else-if="refVal2.length > 0" class="no-more"> 已加载全部 </div>
          </div>
        </div>
      </div>
    </main>
    <PageFooter />
    <Transition name="modal-fade">
      <template v-slot:default>
        <div v-if="refVal12" class="modal-overlay" @click.self="zz7">
          <Transition name="modal-scale" appear>
            <template v-slot:default>
              <div v-if="refVal12" class="modal-content" @click.stop>
                <h3 class="modal-title">{{ refVal14 === "approve" ? "确认通过" : "确认拒绝" }}</h3>
                <p class="modal-desc">{{ refVal14 === "approve" ? "确定要通过这条反馈吗？审核通过后内容将被更新。" : "请填写拒绝原因，以便用户了解情况。" }}</p>
                <div v-if="refVal14 === 'reject'" class="form-group">
                  <label class="form-label">
                    拒绝原因 
                    <span class="required">*</span>
                  </label>
                  <textarea class="form-textarea" placeholder="请说明拒绝的原因，帮助用户改进..." rows="3" maxlength="200" v-model="refVal15" />
                  <div class="char-count">{{ refVal15.length }}/200</div>
                </div>
                <div class="modal-actions">
                  <button class="modal-btn cancel" @click="zz7" :disabled="refVal16"> 取消 </button>
                  <button class="modal-btn confirm" :class='refVal14 === "approve" ? "primary" : "danger"' @click="zz8" :disabled="refVal16">{{ refVal16 ? "处理中..." : refVal14 === "approve" ? "确认通过" : "确认拒绝" }}</button>
                </div>
              </div>
            </template>
          </Transition>
        </div>
      </template>
    </Transition>
  </div>
</template>

<style scoped src="@/styles/pages/RatingContributionsPage.css"></style>
