import { withDirectives, inject, onMounted, ref, useRouter, useToast, useUserStore } from "@/shared/runtime";
<script setup>
import { PageBreadcrumb } from "@/components/PageBreadcrumb.vue";
import { PageFooter } from "@/components/PageFooter.vue";
import { PageHeader } from "@/components/PageHeader.vue";

import { deleteAdminReviewSubmissions } from "@/api/campaign";
import { getAdminReviewCampaignsSubmissions } from "@/api/campaign";
import { getCampaignsById } from "@/api/campaign";







const useRouter1 = useRouter();
const val2 = inject();
const useUserStore1 = useUserStore();
const useToast1 = useToast();
const val3 = applyDirectives(()=>Number(val2.params.id));
const refVal = ref(true);
const refVal2 = ref(null);
const refVal3 = ref([]);
const refVal4 = ref(new Set());
const refVal5 = ref(false);
const refVal6 = ref(new Set());
const refVal7 = ref(false);
async function zz0() {
    refVal.value = true;
    try {
        const [val1, val6] = await Promise.all([
            getCampaignsById(val3.value),
            getAdminReviewCampaignsSubmissions(val3.value)
        ]);
        if (val1.data.code === 200) {
            refVal2.value = val1.data.data;
        } else {
            useToast1.error(val1.data.message || "获取活动详情失败");
            return;
        }
        if (val6.data.code === 200) {
            refVal3.value = val6.data.data;
            const val7 = refVal3.value[0];
            if (val7) {
                refVal6.value.add(val7.timePeriod.id);
            }
        } else {
            useToast1.error(val6.data.message || "获取投稿列表失败");
        }
    } catch  {
        useToast1.error("加载数据失败");
    } finally{
        refVal.value = false;
    }
}
function zz1(val1) {
    if (refVal6.value.has(val1)) {
        refVal6.value.delete(val1);
    } else {
        refVal6.value.add(val1);
    }
}
function zz2(val1) {
    return refVal6.value.has(val1);
}
function zz3(submissionIds) {
    if (submissionIds.every((val6)=>refVal4.value.has(val6))) {
        submissionIds.forEach((val6)=>refVal4.value.delete(val6));
    } else {
        submissionIds.forEach((val6)=>refVal4.value.add(val6));
    }
}
function zz4(submissionIds) {
    return submissionIds.some((val6)=>refVal4.value.has(val6));
}
function zz5(val1) {
    val1.submissions.forEach((val6)=>{
        val6.submissionIds.forEach((val7)=>refVal4.value.add(val7));
    });
}
function zz6(val1) {
    val1.submissions.forEach((val6)=>{
        val6.submissionIds.forEach((val7)=>refVal4.value.delete(val7));
    });
}
function zz7() {
    refVal3.value.forEach((val1)=>{
        val1.submissions.forEach((val6)=>{
            val6.submissionIds.forEach((val7)=>refVal4.value.add(val7));
        });
    });
}
function zz8() {
    const set = new Set();
    refVal3.value.forEach((val1)=>{
        val1.submissions.forEach((val6)=>{
            val6.submissionIds.forEach((val7)=>set.add(val7));
        });
    });
    set.forEach((val1)=>{
        if (refVal4.value.has(val1)) {
            refVal4.value.delete(val1);
        } else {
            refVal4.value.add(val1);
        }
    });
}
const val4 = applyDirectives(()=>refVal4.value.size);
const val5 = applyDirectives(()=>{
    let num = 0;
    refVal3.value.forEach((val1)=>{
        val1.submissions.forEach((val6)=>{
            num += val6.submissionIds.length;
        });
    });
    return num;
});
function zz9() {
    if (val4.value === 0) {
        useToast1.warning("请先选择要删除的投稿");
        return;
    }
    refVal7.value = true;
}
async function zz10() {
    if (val4.value !== 0) {
        refVal5.value = true;
        try {
            const val1 = await deleteAdminReviewSubmissions({
                submissionIds: Array.from(refVal4.value)
            });
            if (val1.data.code === 200) {
                useToast1.success("已删除选中投稿");
                refVal7.value = false;
                refVal4.value.clear();
                await zz0();
            } else {
                useToast1.error(val1.data.message || "删除失败");
            }
        } catch  {
            useToast1.error("删除失败");
        } finally{
            refVal5.value = false;
        }
    }
}
function zz11() {
    refVal7.value = false;
}
onMounted(()=>{
    if (!useUserStore1.isLoggedIn || !useUserStore1.canManageCampaigns) {
        useToast1.error("无权访问此页面");
        useRouter1.push("/");
        return;
    }
    zz0();
});
</script>

<template>
  <div class="page-container">
    <PageHeader back-to="/admin/campaigns" />
    <main class="page-content">
      <div class="content-container">
        <div class="breadcrumb-wrapper">
          <PageBreadcrumb />
        </div>
        <div class="page-header-section">
          <div class="header-main">
            <div class="header-text">
              <h1 class="page-title">审核投稿</h1>
              <p v-if="refVal2" class="page-subtitle">{{ refVal2.title }}</p>
            </div>
          </div>
        </div>
        <div v-if="refVal" class="loading-container">
          <div class="loading-spinner" />
          <p>加载中...</p>
        </div>
        <template v-else>
          <div class="action-bar">
            <div class="selection-info">
              <span v-if="val4 > 0">已选择 {{ val4 }} / {{ val5 }} 条</span>
              <span v-else>共 {{ val5 }} 条投稿</span>
            </div>
            <div class="action-buttons">
              <button class="action-btn select" @click="zz7"> 全选 </button>
              <button class="action-btn select" @click="zz8"> 反选 </button>
              <button class="action-btn delete" :disabled="val4 === 0 || refVal5" @click="zz9"> 批量删除 </button>
            </div>
          </div>
          <div v-if="refVal3.length === 0" class="empty-container">
            <div class="empty-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                <path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
              </svg>
            </div>
            <h2>暂无投稿</h2>
            <p>该活动还没有收到任何投稿</p>
          </div>
          <div v-else class="period-groups">
            <div v-for="item in refVal3" :key="item.timePeriod.id" class="period-group">
              <div class="period-header" @click="zz1(item.timePeriod.id)">
                <div class="period-info">
                  <h3 class="period-name">{{ item.timePeriod.name }}</h3>
                  <span class="period-count">{{ item.submissions.length }} 首音乐</span>
                </div>
                <div class="expand-icon" :class="{ expanded: zz2(item.timePeriod.id) }">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <polyline points="6 9 12 15 18 9" />
                  </svg>
                </div>
              </div>
              <Transition name="expand">
                <template v-slot:default>
                  <div v-if="zz2(item.timePeriod.id)" class="submissions-list">
                    <div class="submissions-header">
                      <button class="text-btn-sm" @click.stop="zz5(item)">全选本时段</button>
                      <button class="text-btn-sm" @click.stop="zz6(item)">取消</button>
                    </div>
                    <div v-for="item_1 in item.submissions" :key="item_1.music.id" class="submission-item" :class="{ selected: zz4(item_1.submissionIds) }" @click="zz3(item_1.submissionIds)">
                      <div class="submission-checkbox">
                        <div class="checkbox" :class="{ checked: zz4(item_1.submissionIds) }">
                          <svg v-if="zz4(item_1.submissionIds)" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3">
                            <polyline points="20 6 9 17 4 12" />
                          </svg>
                        </div>
                      </div>
                      <div class="music-cover">
                        <img v-if="item_1.music.cover" :src="item_1.music.cover" :alt="item_1.music.song" />
                        <div v-else class="cover-placeholder">
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <path d="M9 18V5l12-2v13" />
                            <circle cx="6" cy="18" r="3" />
                            <circle cx="18" cy="16" r="3" />
                          </svg>
                        </div>
                      </div>
                      <div class="music-info">
                        <h4 class="music-name">{{ item_1.music.song }}</h4>
                        <p class="music-artist">{{ item_1.music.singer }}</p>
                        <div class="music-meta">
                          <span class="meta-item">{{ item_1.music.album }}</span>
                          <span class="meta-divider">|</span>
                          <span class="meta-item">{{ item_1.music.interval }}</span>
                        </div>
                      </div>
                      <div class="submission-count">
                        <span class="count-value">{{ item_1.submissionCount }}</span>
                        <span class="count-label">人投稿</span>
                      </div>
                    </div>
                  </div>
                </template>
              </Transition>
            </div>
          </div>
        </template>
      </div>
    </main>
    <PageFooter />
    <Transition name="modal-fade">
      <template v-slot:default>
        <div v-if="refVal7" class="modal-overlay" @click.self="zz11">
          <Transition name="modal-scale" appear>
            <template v-slot:default>
              <div v-if="refVal7" class="modal-content" @click.stop>
                <h3 class="modal-title">确认删除</h3>
                <p class="modal-desc"> 确定要删除选中的 {{ val4 }} 条投稿吗？此操作不可撤销。 </p>
                <div class="modal-actions">
                  <button class="modal-btn cancel" @click="zz11" :disabled="refVal5">取消</button>
                  <button class="modal-btn confirm danger" @click="zz10" :disabled="refVal5">{{ refVal5 ? "删除中..." : "确认删除" }}</button>
                </div>
              </div>
            </template>
          </Transition>
        </div>
      </template>
    </Transition>
  </div>
</template>

<style scoped src="@/styles/pages/CampaignReviewPage.css"></style>
