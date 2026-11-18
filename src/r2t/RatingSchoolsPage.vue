import { nextTick, onMounted, ref, useRouter, useToast, useUserStore, watch } from "@/shared/runtime";
<script setup>
import { PageBreadcrumb } from "@/components/PageBreadcrumb.vue";
import { PageFooter } from "@/components/PageFooter.vue";
import { PageHeader } from "@/components/PageHeader.vue";
import { createSchools } from "@/api/rating";
import { deleteSchools } from "@/api/rating";
import { getContributionsPendingCount } from "@/api/rating";
import { getSchoolsById2 } from "@/api/rating";
import { getStatisticsOverview } from "@/api/rating";



import { statusLabel_zb47 } from "@/api/ratingConst";
import { updateSchools } from "@/api/rating";
import { updateSchoolsStatus } from "@/api/rating";





const useRouter1 = useRouter();
const useUserStore1 = useUserStore();
const useToast1 = useToast();
const refVal = ref(true);
const refVal2 = ref(null);
const refVal3 = ref(0);
const refVal4 = ref([]);
const refVal5 = ref(0);
const refVal6 = ref(1);
const refVal7 = ref(20);
const refVal8 = ref("all");
const list = [
    "all",
    1,
    0
];
const refVal9 = ref("");
const refVal10 = ref(false);
const refVal11 = ref(false);
const refVal12 = ref("create");
const refVal13 = ref(null);
const refVal14 = ref({
    name: ""
});
const refVal15 = ref(false);
const refVal16 = ref(false);
const refVal17 = ref(null);
const refVal18 = ref(false);
async function zz0() {
    try {
        const val1 = await getStatisticsOverview();
        if (val1.data.code === 200) {
            refVal2.value = val1.data.data;
        }
    } catch (error) {
        console.error("获取统计数据失败", error);
    }
}
async function zz1() {
    try {
        const val1 = await getContributionsPendingCount();
        if (val1.data.code === 200) {
            refVal3.value = val1.data.data;
        }
    } catch (error) {
        console.error("获取待审核数量失败", error);
    }
}
async function zz2() {
    try {
        const obj = {
            page: refVal6.value,
            size: refVal7.value
        };
        if (refVal8.value !== "all") {
            obj.status = refVal8.value;
        }
        const val1 = await getSchoolsById2(obj);
        if (val1.data.code === 200) {
            refVal4.value = val1.data.data.items;
            refVal5.value = val1.data.data.total;
        } else {
            useToast1.error(val1.data.message || "获取学校列表失败");
        }
    } catch  {
        useToast1.error("获取学校列表失败");
    }
}
async function zz3() {
    refVal.value = true;
    try {
        await Promise.all([
            zz0(),
            zz2(),
            zz1()
        ]);
    } finally{
        refVal.value = false;
    }
}
function zz4() {
    refVal12.value = "create";
    refVal13.value = null;
    refVal14.value = {
        name: ""
    };
    refVal11.value = true;
}
function zz5(val1, val2) {
    val2.stopPropagation();
    refVal12.value = "edit";
    refVal13.value = val1;
    refVal14.value = {
        name: val1.name
    };
    refVal11.value = true;
}
function zz6() {
    refVal11.value = false;
    refVal13.value = null;
    refVal14.value = {
        name: ""
    };
}
async function zz7() {
    if (!refVal14.value.name.trim()) {
        useToast1.error("请填写学校名称");
        return;
    }
    refVal15.value = true;
    try {
        if (refVal12.value === "create") {
            const val1 = await createSchools(refVal14.value);
            if (val1.data.code === 200) {
                useToast1.success("学校创建成功");
                zz6();
                await zz3();
            } else {
                useToast1.error(val1.data.message || "创建失败");
            }
        } else if (refVal13.value) {
            const val1 = await updateSchools(refVal13.value.id, refVal14.value);
            if (val1.data.code === 200) {
                useToast1.success("学校更新成功");
                zz6();
                await zz2();
            } else {
                useToast1.error(val1.data.message || "更新失败");
            }
        }
    } catch  {
        useToast1.error(refVal12.value === "create" ? "创建失败" : "更新失败");
    } finally{
        refVal15.value = false;
    }
}
async function zz8(val1, val2) {
    val2.stopPropagation();
    const status = val1.status === 1 ? 0 : 1;
    try {
        const val4 = await updateSchoolsStatus(val1.id, {
            status
        });
        if (val4.data.code === 200) {
            useToast1.success(status === 1 ? "已启用" : "已禁用");
            await zz2();
        } else {
            useToast1.error(val4.data.message || "操作失败");
        }
    } catch  {
        useToast1.error("操作失败");
    }
}
function zz9(val1, val2) {
    val2.stopPropagation();
    refVal17.value = val1;
    refVal16.value = true;
}
async function zz10() {
    if (refVal17.value) {
        refVal18.value = true;
        try {
            const val1 = await deleteSchools(refVal17.value.id);
            if (val1.data.code === 200) {
                useToast1.success("学校已删除");
                refVal16.value = false;
                refVal17.value = null;
                await zz3();
            } else {
                useToast1.error(val1.data.message || "删除失败");
            }
        } catch  {
            useToast1.error("删除失败");
        } finally{
            refVal18.value = false;
        }
    }
}
function zz11() {
    refVal16.value = false;
    refVal17.value = null;
}
function zz12(val1) {
    useRouter1.push(`/admin/rating/categories?schoolId=${val1.id}`);
}
function zz13(createdAt) {
    return new Date(createdAt).toLocaleDateString("zh-CN", {
        year: "numeric",
        month: "2-digit",
        day: "2-digit"
    });
}
onMounted(()=>{
    if (!useUserStore1.isLoggedIn || !useUserStore1.canManageRating) {
        useToast1.error("无权访问此页面");
        useRouter1.push("/");
        return;
    }
    zz3();
});
watch(refVal8, (val1, val2)=>{
    if (val2 === undefined) {
        return;
    }
    const val3 = list.indexOf(val2);
    const val4 = list.indexOf(val1);
    refVal9.value = val4 > val3 ? "left" : "right";
    refVal10.value = true;
    zz2();
    nextTick(()=>{
        setTimeout(()=>{
            refVal10.value = false;
            refVal9.value = "";
        }, 300);
    });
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
              <h1 class="page-title">评分社区管理</h1>
              <p class="page-subtitle">管理学校、分区和评分项目</p>
            </div>
            <div class="header-actions">
              <button class="action-button secondary" @click='useRouter1.push("/admin/rating/statistics")'><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" data-v-e49e552a><path d="M3 3v18h18" data-v-e49e552a></path><path d="M18 17V9" data-v-e49e552a></path><path d="M13 17V5" data-v-e49e552a></path><path d="M8 17v-3" data-v-e49e552a></path></svg> 数据统计 </button>
              <button class="action-button secondary" @click='useRouter1.push("/admin/rating/contributions")'>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2" />
                  <rect x="9" y="3" width="6" height="4" rx="1" />
                  <path d="M9 12l2 2 4-4" />
                </svg>
                 审核反馈 
                <span v-if="refVal3 > 0" class="pending-count">{{ refVal3 }}</span>
              </button>
              <button class="action-button secondary" @click='useRouter1.push("/admin/rating/collections")'><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" data-v-e49e552a><rect x="3" y="3" width="7" height="7" data-v-e49e552a></rect><rect x="14" y="3" width="7" height="7" data-v-e49e552a></rect><rect x="3" y="14" width="7" height="7" data-v-e49e552a></rect><rect x="14" y="14" width="7" height="7" data-v-e49e552a></rect></svg> 合集管理 </button>
              <button class="action-button primary" @click="zz4">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <line x1="12" y1="5" x2="12" y2="19" />
                  <line x1="5" y1="12" x2="19" y2="12" />
                </svg>
                 添加学校 
              </button>
            </div>
          </div>
        </div>
        <div v-if="refVal" class="loading-container">
          <div class="loading-spinner" />
          <p>加载中...</p>
        </div>
        <template v-else>
          <div v-if="refVal2" class="statistics-grid">
            <div class="stat-card">
              <div class="stat-value">{{ refVal2.schoolCount }}</div>
              <div class="stat-label">学校总数</div>
              <div class="stat-sub">{{ refVal2.enabledSchoolCount }} 个启用</div>
            </div>
            <div class="stat-card">
              <div class="stat-value">{{ refVal2.majorSectionCount }}</div>
              <div class="stat-label">大分区</div>
            </div>
            <div class="stat-card">
              <div class="stat-value">{{ refVal2.minorSectionCount }}</div>
              <div class="stat-label">小分区</div>
            </div>
            <div class="stat-card">
              <div class="stat-value">{{ refVal2.ratingItemCount }}</div>
              <div class="stat-label">评分项目</div>
              <div class="stat-sub">{{ refVal2.enabledRatingItemCount }} 个启用</div>
            </div>
            <div class="stat-card">
              <div class="stat-value">{{ refVal2.userRatingCount }}</div>
              <div class="stat-label">用户评分</div>
            </div>
            <div class="stat-card">
              <div class="stat-value">{{ refVal2.commentCount }}</div>
              <div class="stat-label">评论数</div>
            </div>
          </div>
          <div class="section-header">
            <h2 class="section-title">学校列表</h2>
          </div>
          <div class="status-tabs">
            <button class="status-tab" :class='{ active: refVal8 === "all" }' @click='refVal8 = "all"'> 全部 </button>
            <button class="status-tab" :class="{ active: refVal8 === 1 }" @click="refVal8 = 1"> 启用 </button>
            <button class="status-tab" :class="{ active: refVal8 === 0 }" @click="refVal8 = 0"> 禁用 </button>
          </div>
          <div class="content-slide-wrapper" :class='{ "slide-left": refVal10 &amp;&amp; refVal9 === "left", "slide-right": refVal10 &amp;&amp; refVal9 === "right" }'>
            <div v-if="refVal4.length === 0" class="empty-container">
              <div class="empty-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                  <path d="M3 21h18M3 10h18M3 7l9-4 9 4M4 10h16v11H4z" />
                </svg>
              </div>
              <h2>{{ refVal8 === "all" ? "暂无学校" : "暂无相关学校" }}</h2>
              <p>{{ refVal8 === "all" ? "还没有添加任何学校" : "没有找到该状态的学校" }}</p>
              <button v-if="refVal8 === 'all'" class="empty-action-btn" @click="zz4"> 添加第一个学校 </button>
            </div>
            <div v-else class="items-list">
              <div v-for="item in refVal4" :key="item.id" class="item-card" @click="zz12(item)">
                <div class="item-info">
                  <div class="item-header">
                    <h3 class="item-name">{{ item.name }}</h3>
                    <span class="status-badge" :class="statusLabel_zb47(item.status).class">{{ statusLabel_zb47(item.status).label }}</span>
                  </div>
                  <div class="item-meta">
                    <span class="meta-item">{{ item.majorSectionCount }} 个大分区</span>
                    <span class="meta-divider">·</span>
                    <span class="meta-item">{{ zz13(item.createdAt) }}</span>
                  </div>
                </div>
                <div class="item-actions">
                  <button class="action-btn toggle" :class='{ "is-enabled": item.status === 1 }' @click="zz8(item, $event)">{{ item.status === 1 ? "禁用" : "启用" }}</button>
                  <button class="action-btn edit" @click="zz5(item, $event)"> 编辑 </button>
                  <button class="action-btn delete" @click="zz9(item, $event)"> 删除 </button>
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
    <Transition name="modal-fade">
      <template v-slot:default>
        <div v-if="refVal11" class="modal-overlay" @click.self="zz6">
          <Transition name="modal-scale" appear>
            <template v-slot:default>
              <div v-if="refVal11" class="modal-content" @click.stop>
                <h3 class="modal-title">{{ refVal12 === "create" ? "添加学校" : "编辑学校" }}</h3>
                <div class="form-group">
                  <label class="form-label">学校名称</label>
                  <input type="text" class="form-input" placeholder="例如：西门一中" maxlength="50" v-model="refVal14.name" />
                </div>
                <div class="modal-actions">
                  <button class="modal-btn cancel" @click="zz6" :disabled="refVal15"> 取消 </button>
                  <button class="modal-btn confirm primary" @click="zz7" :disabled="refVal15">{{ refVal15 ? "保存中..." : "保存" }}</button>
                </div>
              </div>
            </template>
          </Transition>
        </div>
      </template>
    </Transition>
    <Transition name="modal-fade">
      <template v-slot:default>
        <div v-if="refVal16" class="modal-overlay" @click.self="zz11">
          <Transition name="modal-scale" appear>
            <template v-slot:default>
              <div v-if="refVal16" class="modal-content" @click.stop>
                <h3 class="modal-title">确认删除</h3>
                <p class="modal-desc"> 确定要删除学校"{{ refVal17?.name }}"吗？此操作不可撤销。 </p>
                <p class="modal-warning">注意：如果该学校下有大分区，将无法删除。</p>
                <div class="modal-actions">
                  <button class="modal-btn cancel" @click="zz11" :disabled="refVal18"> 取消 </button>
                  <button class="modal-btn confirm danger" @click="zz10" :disabled="refVal18">{{ refVal18 ? "删除中..." : "确认删除" }}</button>
                </div>
              </div>
            </template>
          </Transition>
        </div>
      </template>
    </Transition>
  </div>
</template>

<style scoped src="@/styles/pages/RatingSchoolsPage.css"></style>
