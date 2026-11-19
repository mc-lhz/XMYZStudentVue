import { TransitionGroup, withDirectives, inject, onMounted, ref, useRouter, useToast, useUserStore, watch } from "@/shared/runtime";
<script setup>
import { ref } from "vue";
import { PageBreadcrumb } from "@/components/PageBreadcrumb.vue";
import { PageFooter } from "@/components/PageFooter.vue";
import { PageHeader } from "@/components/PageHeader.vue";


import { createAdminTicketActivities } from "@/api/ticket";
import { createAdminTicketActivitiesSessions } from "@/api/ticket";
import { createAdminTicketActivitiesStatus } from "@/api/ticket";
import { deleteAdminTicketActivities } from "@/api/ticket";
import { deleteAdminTicketSessions } from "@/api/ticket";
import { exportAdminTicketActivity } from "@/api/ticket";
import { getAdminTicketActivitiesById } from "@/api/ticket";
import { getAdminTicketActivitiesStats } from "@/api/ticket";



import { updateAdminTicketActivities } from "@/api/ticket";
import { updateAdminTicketSessions } from "@/api/ticket";
import { uploadFiles } from "@/api/rating";




const imageInputRef = ref(null);

const useRouter1 = useRouter();
const val2 = inject();
const useUserStore1 = useUserStore();
const useToast1 = useToast();
const val3 = applyDirectives(()=>!val2.params.id || val2.params.id === "new" || val2.name === "admin-tickets-new");
const val4 = applyDirectives(()=>{
    if (val3.value) {
        return null;
    }
    return Number(val2.params.id);
});
const refVal = ref(true);
const refVal2 = ref(false);
const refVal3 = ref(null);
const refVal4 = ref(null);
const refVal5 = ref({
    name: "",
    description: "",
    imageUrl: "",
    config: {
        require_campus_binding: false,
        require_extra_info: false,
        extra_info_fields: [],
        require_approval: false,
        max_tickets_per_user: 1,
        auto_confirm_tickets: true
    }
});
const refVal6 = ref(false);
const refVal7 = ref(false);
const refVal8 = ref(null);
const refVal9 = ref({
    name: "",
    description: "",
    startTime: "",
    endTime: "",
    totalTickets: 100
});
const refVal10 = ref(false);
const refVal11 = ref("activity");
const refVal12 = ref(null);
const refVal13 = ref("");
const refVal14 = ref(false);
const refVal15 = ref(false);
const refVal16 = ref(null);
const refVal17 = ref(false);
const list = [
    {
        value: "text",
        label: "文本"
    },
    {
        value: "number",
        label: "数字"
    },
    {
        value: "email",
        label: "邮箱"
    },
    {
        value: "phone",
        label: "手机号"
    },
    {
        value: "textarea",
        label: "多行文本"
    }
];
async function zz0() {
    if (val3.value) {
        refVal.value = false;
        return;
    }
    try {
        const [val1, val5] = await Promise.all([
            getAdminTicketActivitiesById(val4.value),
            getAdminTicketActivitiesStats(val4.value)
        ]);
        if (val1.data.code === 200) {
            refVal3.value = val1.data.data;
            refVal5.value.name = refVal3.value.name;
            refVal5.value.description = refVal3.value.description || "";
            refVal5.value.imageUrl = refVal3.value.imageUrl || "";
            refVal5.value.config = {
                ...refVal3.value.config
            };
        } else {
            useToast1.error(val1.data.message || "获取活动详情失败");
            useRouter1.push("/admin/tickets");
            return;
        }
        if (val5.data.code === 200) {
            refVal4.value = val5.data.data;
        }
    } catch  {
        useToast1.error("获取活动详情失败");
        useRouter1.push("/admin/tickets");
    } finally{
        refVal.value = false;
    }
}
async function zz1() {
    if (!refVal5.value.name.trim()) {
        useToast1.error("请输入活动名称");
        return;
    }
    refVal2.value = true;
    try {
        if (val3.value) {
            const adminTicketActivity = await createAdminTicketActivities({
                name: refVal5.value.name,
                description: refVal5.value.description || undefined,
                imageUrl: refVal5.value.imageUrl || undefined,
                config: refVal5.value.config
            });
            if (adminTicketActivity.data.code === 200) {
                useToast1.success("活动创建成功");
                useRouter1.replace(`/admin/tickets/${adminTicketActivity.data.data.id}`);
            } else {
                useToast1.error(adminTicketActivity.data.message || "创建失败");
            }
        } else {
            const adminTicketActivity = await updateAdminTicketActivities(val4.value, {
                name: refVal5.value.name,
                description: refVal5.value.description || undefined,
                imageUrl: refVal5.value.imageUrl || undefined,
                config: refVal5.value.config
            });
            if (adminTicketActivity.data.code === 200) {
                useToast1.success("保存成功");
                refVal3.value = adminTicketActivity.data.data;
            } else {
                useToast1.error(adminTicketActivity.data.message || "保存失败");
            }
        }
    } catch  {
        useToast1.error("保存失败");
    } finally{
        refVal2.value = false;
    }
}
const refVal18 = ref(false);
const refVal19 = ref(false);
const refVal20 = ref(null);
const list2 = [
    {
        value: "draft",
        label: "草稿",
        desc: "活动未发布，仅管理员可见"
    },
    {
        value: "published",
        label: "已发布",
        desc: "活动已发布，用户可见但不可抢票"
    },
    {
        value: "active",
        label: "进行中",
        desc: "活动进行中，用户可抢票"
    },
    {
        value: "ended",
        label: "已结束",
        desc: "活动已结束，不可抢票"
    },
    {
        value: "cancelled",
        label: "已取消",
        desc: "活动已取消"
    }
];
function zz2() {
    if (refVal3.value) {
        refVal20.value = refVal3.value.status;
        refVal18.value = true;
    }
}
async function zz3() {
    if (!(!val4.value || !refVal20.value)) {
        refVal19.value = true;
        try {
            const adminTicketActivityStatus = await createAdminTicketActivitiesStatus(val4.value, refVal20.value);
            if (adminTicketActivityStatus.data.code === 200) {
                useToast1.success("状态更新成功");
                refVal3.value = adminTicketActivityStatus.data.data;
                refVal18.value = false;
            } else {
                useToast1.error(adminTicketActivityStatus.data.message || "更新失败");
            }
        } catch  {
            useToast1.error("更新失败");
        } finally{
            refVal19.value = false;
        }
    }
}
async function zz4(val1) {
    if (val4.value) {
        try {
            const adminTicketActivityStatus = await createAdminTicketActivitiesStatus(val4.value, val1);
            if (adminTicketActivityStatus.data.code === 200) {
                useToast1.success("状态更新成功");
                refVal3.value = adminTicketActivityStatus.data.data;
            } else {
                useToast1.error(adminTicketActivityStatus.data.message || "更新失败");
            }
        } catch  {
            useToast1.error("更新失败");
        }
    }
}
function zz5() {
    refVal7.value = false;
    refVal8.value = null;
    refVal9.value = {
        name: "",
        description: "",
        startTime: "",
        endTime: "",
        totalTickets: 100
    };
    refVal6.value = true;
}
function zz7(val1) {
    return new Date(val1).toISOString().slice(0, 16);
}
async function zz8() {
    if (!refVal9.value.name.trim()) {
        useToast1.error("请输入档期名称");
        return;
    }
    if (!refVal9.value.startTime || !refVal9.value.endTime) {
        useToast1.error("请选择开始和结束时间");
        return;
    }
    if (refVal9.value.totalTickets < 1) {
        useToast1.error("票数至少为 1");
        return;
    }
    refVal2.value = true;
    try {
        if (refVal7.value && refVal8.value) {
            const adminTicketSession = await updateAdminTicketSessions(refVal8.value, {
                name: refVal9.value.name,
                description: refVal9.value.description || undefined,
                startTime: refVal9.value.startTime,
                endTime: refVal9.value.endTime,
                totalTickets: refVal9.value.totalTickets
            });
            if (adminTicketSession.data.code === 200) {
                useToast1.success("档期更新成功");
                refVal6.value = false;
                zz0();
            } else {
                useToast1.error(adminTicketSession.data.message || "更新失败");
            }
        } else {
            const adminTicketSession = await createAdminTicketActivitiesSessions(val4.value, {
                name: refVal9.value.name,
                description: refVal9.value.description || undefined,
                startTime: refVal9.value.startTime,
                endTime: refVal9.value.endTime,
                totalTickets: refVal9.value.totalTickets
            });
            if (adminTicketSession.data.code === 200) {
                useToast1.success("档期创建成功");
                refVal6.value = false;
                zz0();
            } else {
                useToast1.error(adminTicketSession.data.message || "创建失败");
            }
        }
    } catch  {
        useToast1.error("保存失败");
    } finally{
        refVal2.value = false;
    }
}
function zz9(val1, val5, name) {
    refVal11.value = val1;
    refVal12.value = val5;
    refVal13.value = name;
    refVal10.value = true;
}
async function zz10() {
    if (refVal12.value) {
        refVal14.value = true;
        try {
            if (refVal11.value === "activity") {
                const adminTicketActivity = await deleteAdminTicketActivities(refVal12.value);
                if (adminTicketActivity.data.code === 200) {
                    useToast1.success("活动已删除");
                    useRouter1.push("/admin/tickets");
                } else {
                    useToast1.error(adminTicketActivity.data.message || "删除失败");
                }
            } else {
                const adminTicketSession = await deleteAdminTicketSessions(refVal12.value);
                if (adminTicketSession.data.code === 200) {
                    useToast1.success("档期已删除");
                    refVal10.value = false;
                    zz0();
                } else {
                    useToast1.error(adminTicketSession.data.message || "删除失败");
                }
            }
        } catch  {
            useToast1.error("删除失败");
        } finally{
            refVal14.value = false;
        }
    }
}
function zz11() {
    if (!refVal5.value.config.extra_info_fields) {
        refVal5.value.config.extra_info_fields = [];
    }
    refVal5.value.config.extra_info_fields.push({
        name: `field_${Date.now()}`,
        label: "",
        type: "text",
        required: false
    });
}
function zz12(val1) {
    refVal5.value.config.extra_info_fields.splice(val1, 1);
}
function zz13() {
    if (val4.value) {
        useRouter1.push(`/admin/tickets/${val4.value}/review`);
    }
}
async function zz14() {
    if (!(refVal17.value || !val4.value)) {
        refVal17.value = true;
        try {
            const val1 = await exportAdminTicketActivity(val4.value);
            if (val1.success) {
                useToast1.success("导出成功");
            } else {
                useToast1.error(val1.error || "导出失败，请稍后重试");
            }
        } catch  {
            useToast1.error("导出失败，请稍后重试");
        } finally{
            refVal17.value = false;
        }
    }
}
function zz15() {
    refVal16.value?.click();
}
async function onChange({ target }) {
    const val6 = target.files?.[0];
    if (val6) {
        if (!val6.type.startsWith("image/")) {
            useToast1.error("请选择图片文件");
            return;
        }
        if (val6.size > 10 * 1024 * 1024) {
            useToast1.error("图片大小不能超过 10MB");
            return;
        }
        refVal15.value = true;
        try {
            const val7 = await uploadFiles(val6, "activity_image");
            if (val7.data.code === 200) {
                refVal5.value.imageUrl = val7.data.data.fileUrl;
                useToast1.success("图片上传成功");
            } else {
                useToast1.error(val7.data.message || "上传失败");
            }
        } catch  {
            useToast1.error("上传失败，请重试");
        } finally{
            refVal15.value = false;
            target.value = "";
        }
    }
}
function zz17() {
    refVal5.value.imageUrl = "";
}
function zz18(label) {
    return ({
        draft: {
            label: "草稿",
            class: "status-draft"
        },
        published: {
            label: "已发布",
            class: "status-published"
        },
        active: {
            label: "进行中",
            class: "status-active"
        },
        ended: {
            label: "已结束",
            class: "status-ended"
        },
        cancelled: {
            label: "已取消",
            class: "status-cancelled"
        },
        waiting: {
            label: "等待中",
            class: "status-waiting"
        }
    })[label] || {
        label,
        class: ""
    };
}
function zz19(val1) {
    return new Date(val1).toLocaleString("zh-CN", {
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
        hour: "2-digit",
        minute: "2-digit"
    });
}
onMounted(()=>{
    if (!useUserStore1.isLoggedIn || !useUserStore1.canManageTickets) {
        useToast1.error("无权访问此页面");
        useRouter1.push("/");
        return;
    }
    zz0();
});
watch(()=>val2.params.id, ()=>{
    if (val2.path.includes("/admin/tickets/")) {
        zz0();
    }
});
watch(()=>refVal5.value.config.require_approval, (val1)=>{
    if (val1) {
        refVal5.value.config.auto_confirm_tickets = false;
    }
});
watch(()=>refVal5.value.config.auto_confirm_tickets, (val1)=>{
    if (val1) {
        refVal5.value.config.require_approval = false;
    }
});
function zz6(val1) {
    refVal7.value = true;
    refVal8.value = val1.id;
    refVal9.value = {
        name: val1.name,
        description: val1.description || "",
        startTime: zz7(val1.startTime),
        endTime: zz7(val1.endTime),
        totalTickets: val1.totalTickets
    };
    refVal6.value = true;
}
</script>

<template>
  <div class="page-container">
    <PageHeader back-to="/admin/tickets" />
    <main class="page-content">
      <div class="content-container">
        <div class="breadcrumb-wrapper">
          <PageBreadcrumb />
        </div>
        <div v-if="refVal" class="loading-container">
          <div class="loading-spinner" />
          <p>加载中...</p>
        </div>
        <template v-else>
          <div class="page-header-section">
            <div class="header-main">
              <div>
                <h1 class="page-title">{{ val3 ? "创建活动" : "编辑活动" }}</h1>
                <p class="page-subtitle">{{ val3 ? "填写活动信息" : refVal3?.name }}</p>
              </div>
              <div v-if="!val3 &amp;&amp; refVal3" class="header-status">
                <button class="status-badge-btn" :class="zz18(refVal3.status).class" @click="zz2">
                  {{ zz18(refVal3.status).label }}
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <polyline points="6 9 12 15 18 9" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
          <div v-if="!val3 &amp;&amp; refVal3" class="mobile-status-bar">
            <span class="mobile-status-label">活动状态</span>
            <button class="status-badge-btn" :class="zz18(refVal3.status).class" @click="zz2">
              {{ zz18(refVal3.status).label }}
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <polyline points="6 9 12 15 18 9" />
              </svg>
            </button>
          </div>
          <div v-if="!val3 &amp;&amp; refVal4" class="stats-section">
            <div class="stats-grid">
              <div class="stat-card">
                <div class="stat-value">{{ refVal4.totalTickets }}</div>
                <div class="stat-label">总票数</div>
              </div>
              <div class="stat-card">
                <div class="stat-value">{{ refVal4.grabbedTickets }}</div>
                <div class="stat-label">已抢票</div>
              </div>
              <div class="stat-card">
                <div class="stat-value">{{ refVal4.pendingTickets }}</div>
                <div class="stat-label">待审核</div>
              </div>
              <div class="stat-card">
                <div class="stat-value">{{ refVal4.usedTickets }}</div>
                <div class="stat-label">已使用</div>
              </div>
            </div>
            <div class="stats-actions">
              <button v-if="refVal4.pendingTickets > 0" class="review-btn" @click="zz13"> 查看待审核票据 </button>
              <button class="export-btn" @click="zz14" :disabled="refVal17">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                  <polyline points="7 10 12 15 17 10" />
                  <line x1="12" y1="15" x2="12" y2="3" />
                </svg>
                {{ refVal17 ? "导出中..." : "导出票据" }}
              </button>
            </div>
          </div>
          <div class="form-section">
            <h2 class="section-title">基本信息</h2>
            <div class="form-group">
              <label class="form-label">活动名称 *</label>
              <input type="text" class="form-input" placeholder="请输入活动名称" v-model="refVal5.name" />
            </div>
            <div class="form-group">
              <label class="form-label">活动描述</label>
              <textarea class="form-textarea" placeholder="请输入活动描述" rows="3" v-model="refVal5.description" />
            </div>
            <div class="form-group">
              <label class="form-label">封面图片</label>
              <input ref="imageInputRef" type="file" accept="image/*" class="hidden-input" @change="onChange" />
              <div v-if="refVal5.imageUrl" class="image-preview-wrapper">
                <img :src="refVal5.imageUrl" alt="封面预览" class="preview-image" />
                <div class="image-actions">
                  <button type="button" class="image-action-btn change" @click="zz15" :disabled="refVal15">{{ refVal15 ? "上传中..." : "更换图片" }}</button>
                  <button type="button" class="image-action-btn remove" @click="zz17"> 删除 </button>
                </div>
              </div>
              <div v-else class="image-upload-area" @click="zz15">
                <div v-if="refVal15" class="upload-loading">
                  <div class="loading-spinner small" />
                  <span>上传中...</span>
                </div>
                <template v-else>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><circle cx="8.5" cy="8.5" r="1.5"></circle><polyline points="21 15 16 10 5 21"></polyline></svg><span>点击上传封面图片</span><span class="upload-hint">支持 JPG、PNG、GIF，最大 10MB</span>
                </template>
              </div>
            </div>
          </div>
          <div class="form-section">
            <h2 class="section-title">活动配置</h2>
            <div class="config-grid">
              <label class="config-item">
                <input type="checkbox" v-model="refVal5.config.require_campus_binding" />
                <span class="config-text">
                  <span class="config-label">需要绑定校园网</span>
                  <span class="config-desc">用户必须先绑定校园网账号才能抢票</span>
                </span>
              </label>
              <label class="config-item">
                <input type="checkbox" v-model="refVal5.config.require_approval" />
                <span class="config-text">
                  <span class="config-label">需要管理员审核</span>
                  <span class="config-desc">抢票后需要管理员审核通过才能使用</span>
                </span>
              </label>
              <label class="config-item">
                <input type="checkbox" v-model="refVal5.config.auto_confirm_tickets" />
                <span class="config-text">
                  <span class="config-label">自动确认票据</span>
                  <span class="config-desc">抢票成功后自动确认（无需审核时有效）</span>
                </span>
              </label>
            </div>
            <div class="form-group">
              <label class="form-label">每用户最大抢票数</label>
              <input type="number" class="form-input small" min="1" v-model.number="refVal5.config.max_tickets_per_user" />
            </div>
          </div>
          <div class="form-section">
            <div class="section-header">
              <h2 class="section-title">额外信息收集</h2>
              <label class="config-toggle">
                <input type="checkbox" v-model="refVal5.config.require_extra_info" />
                <span>启用</span>
              </label>
            </div>
            <template v-if="refVal5.config.require_extra_info">
              <TransitionGroup name="field-list" tag="div" class="extra-fields-container">
                <template v-slot:default>
                  <div v-for="(item, index) in refVal5.config.extra_info_fields" :key="item.name" class="extra-field-item">
                    <input type="text" class="form-input" placeholder="字段名称" v-model="item.label" />
                    <select class="form-select" v-model="item.type">
                      <option v-for="item_1 in list" :key="item_1.value" :value="item_1.value">{{ item_1.label }}</option>
                    </select>
                    <label class="field-required">
                      <input type="checkbox" v-model="item.required" />
                      <span>必填</span>
                    </label>
                    <button class="remove-field-btn" @click="zz12(index)">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <line x1="18" y1="6" x2="6" y2="18" />
                        <line x1="6" y1="6" x2="18" y2="18" />
                      </svg>
                    </button>
                  </div>
                </template>
              </TransitionGroup>
              <button class="add-field-btn" @click="zz11">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <line x1="12" y1="5" x2="12" y2="19" />
                  <line x1="5" y1="12" x2="19" y2="12" />
                </svg>
                 添加字段 
              </button>
            </template>
          </div>
          <div v-if="!val3 &amp;&amp; refVal3" class="form-section">
            <div class="section-header">
              <h2 class="section-title">档期管理</h2>
              <button class="add-session-btn" @click="zz5">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <line x1="12" y1="5" x2="12" y2="19" />
                  <line x1="5" y1="12" x2="19" y2="12" />
                </svg>
                 添加档期 
              </button>
            </div>
            <div v-if="refVal3.sessions.length === 0" class="empty-sessions">
              <p>暂无档期，请添加档期</p>
            </div>
            <div v-else class="sessions-list">
              <div v-for="item in refVal3.sessions" :key="item.id" class="session-card">
                <div class="session-info">
                  <div class="session-header">
                    <h3 class="session-name">{{ item.name }}</h3>
                    <span class="status-badge small" :class="zz18(item.status).class">{{ zz18(item.status).label }}</span>
                  </div>
                  <p class="session-time">{{ zz19(item.startTime) }} - {{ zz19(item.endTime) }}</p>
                  <p class="session-tickets"> 已售 {{ item.totalTickets - item.availableTickets }} / {{ item.totalTickets }} 票 </p>
                </div>
                <div class="session-actions">
                  <button class="session-btn edit" @click="zz6(item)"> 编辑 </button>
                  <button class="session-btn delete" @click='zz9("session", item.id, item.name)'> 删除 </button>
                </div>
              </div>
            </div>
          </div>
          <div class="action-section">
            <div class="action-left">
              <button v-if='!val3 &amp;&amp; refVal3 &amp;&amp; (refVal3.status === "draft" || refVal3.status === "ended")' class="delete-btn" @click='zz9("activity", refVal3.id, refVal3.name)'> 删除活动 </button>
            </div>
            <div class="action-right">
              <button class="cancel-btn" @click='useRouter1.push("/admin/tickets")'> 取消 </button>
              <button v-if='!val3 &amp;&amp; refVal3?.status === "draft"' class="publish-btn" @click='zz4("published")'> 发布活动 </button>
              <button class="save-btn" @click="zz1" :disabled="refVal2">{{ refVal2 ? "保存中..." : "保存" }}</button>
            </div>
          </div>
        </template>
      </div>
    </main>
    <PageFooter />
    <div v-if="refVal6" class="modal-overlay" @click.self="refVal6 = false">
      <div class="modal-content">
        <h3 class="modal-title">{{ refVal7 ? "编辑档期" : "添加档期" }}</h3>
        <div class="modal-form">
          <div class="form-group">
            <label class="form-label">档期名称 *</label>
            <input type="text" class="form-input" placeholder="如：第一场" v-model="refVal9.name" />
          </div>
          <div class="form-group">
            <label class="form-label">档期描述</label>
            <textarea class="form-textarea" placeholder="档期描述（可选）" rows="2" v-model="refVal9.description" />
          </div>
          <div class="form-row">
            <div class="form-group">
              <label class="form-label">开始时间 *</label>
              <input type="datetime-local" class="form-input" v-model="refVal9.startTime" />
            </div>
            <div class="form-group">
              <label class="form-label">结束时间 *</label>
              <input type="datetime-local" class="form-input" v-model="refVal9.endTime" />
            </div>
          </div>
          <div class="form-group">
            <label class="form-label">总票数 *</label>
            <input type="number" class="form-input small" min="1" v-model.number="refVal9.totalTickets" />
          </div>
        </div>
        <div class="modal-actions">
          <button class="modal-btn cancel" @click="refVal6 = false"> 取消 </button>
          <button class="modal-btn confirm" @click="zz8" :disabled="refVal2">{{ refVal2 ? "保存中..." : "保存" }}</button>
        </div>
      </div>
    </div>
    <div v-if="refVal10" class="modal-overlay" @click.self="refVal10 = false">
      <div class="modal-content">
        <h3 class="modal-title">确认删除</h3>
        <p class="modal-desc"> 确定要删除{{ refVal11 === "activity" ? "活动" : "档期" }}"{{ refVal13 }}"吗？此操作不可撤销。 </p>
        <div class="modal-actions">
          <button class="modal-btn cancel" @click="refVal10 = false" :disabled="refVal14"> 取消 </button>
          <button class="modal-btn confirm danger" @click="zz10" :disabled="refVal14">{{ refVal14 ? "删除中..." : "确认删除" }}</button>
        </div>
      </div>
    </div>
    <div v-if="refVal18" class="modal-overlay" @click.self="refVal18 = false">
      <div class="modal-content">
        <h3 class="modal-title">切换活动状态</h3>
        <div class="status-options">
          <label v-for="item in list2" :key="item.value" class="status-option" :class="{ active: refVal20 === item.value, current: refVal3?.status === item.value }">
            <input type="radio" :value="item.value" class="status-radio" v-model="refVal20" />
            <div class="status-option-content">
              <span class="status-option-label">{{ item.label }}</span>
              <span class="status-option-desc">{{ item.desc }}</span>
            </div>
            <span v-if="refVal3?.status === item.value" class="current-tag">当前</span>
          </label>
        </div>
        <div class="modal-actions">
          <button class="modal-btn cancel" @click="refVal18 = false" :disabled="refVal19"> 取消 </button>
          <button class="modal-btn confirm" @click="zz3" :disabled="refVal19 || refVal20 === refVal3?.status">{{ refVal19 ? "切换中..." : "确认切换" }}</button>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
/*!
 * Smart-restored (UTF-8 decoded) CSS — annotated
 * Source : assets/AdminActivityDetailPage-jQNI5kgL.css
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
  max-width: 700px;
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
  animation: spin-26169958 .8s linear infinite;
  margin-bottom: var(--spacing-md);
}
/* ── 动画关键帧 @keyframes ── */
@keyframes spin-26169958 {
  to {
    transform: rotate(360deg);
  }
}
.page-header-section {
  display: none;
  margin-bottom: var(--spacing-lg);
}
.header-main {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: var(--spacing-md);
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
.stats-section {
  margin-bottom: var(--spacing-lg);
}
.stats-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: var(--spacing-sm);
  margin-bottom: var(--spacing-md);
}
.stat-card {
  background: var(--color-card);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  padding: var(--spacing-md);
  text-align: center;
}
.stat-value {
  font-size: var(--text-xl);
  font-weight: var(--font-bold);
  color: var(--color-primary);
}
.stat-label {
  font-size: var(--text-xs);
  color: var(--color-text-secondary);
  margin-top: 4px;
}
.stats-actions {
  display: flex;
  gap: var(--spacing-sm);
}
.review-btn {
  flex: 1;
  padding: var(--spacing-sm);
  font-size: var(--text-sm);
  font-weight: var(--font-medium);
  color: var(--color-warning);
  background: var(--color-warning-bg);
  border: none;
  border-radius: var(--radius-md);
  cursor: pointer;
  transition: all var(--transition-fast);
}
.review-btn:hover {
  background: var(--color-warning);
  color: #fff;
}
.export-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: var(--spacing-xs);
  flex: 1;
  padding: var(--spacing-sm);
  font-size: var(--text-sm);
  font-weight: var(--font-medium);
  color: var(--color-primary);
  background: var(--color-primary-bg);
  border: none;
  border-radius: var(--radius-md);
  cursor: pointer;
  transition: all var(--transition-fast);
}
.export-btn svg {
  width: 16px;
  height: 16px;
}
.export-btn:hover:not(:disabled) {
  background: var(--color-primary);
  color: #fff;
}
.export-btn:disabled {
  opacity: .6;
  cursor: not-allowed;
}
.form-section {
  background: var(--color-card);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  padding: var(--spacing-md);
  margin-bottom: var(--spacing-md);
}
.section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: var(--spacing-md);
}
.section-title {
  font-size: var(--text-base);
  font-weight: var(--font-semibold);
  margin-bottom: var(--spacing-md);
}
.section-header .section-title {
  margin-bottom: 0;
}
.form-group {
  margin-bottom: var(--spacing-md);
}
.form-group:last-child {
  margin-bottom: 0;
}
.form-label {
  display: block;
  font-size: var(--text-sm);
  font-weight: var(--font-medium);
  margin-bottom: var(--spacing-xs);
}
.form-input,
.form-textarea,
.form-select {
  width: 100%;
  padding: var(--spacing-sm);
  font-size: var(--text-sm);
  color: var(--color-text);
  background: var(--color-bg);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  transition: all var(--transition-fast);
}
.form-input:focus,
.form-textarea:focus,
.form-select:focus {
  outline: none;
  border-color: var(--color-primary);
}
.form-input.small {
  width: 120px;
}
.form-textarea {
  min-height: 100px;
  resize: vertical;
}
.form-row {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-md);
}
.hidden-input {
  display: none;
}
.image-upload-area {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: var(--spacing-sm);
  padding: var(--spacing-xl);
  border: 2px dashed var(--color-border);
  border-radius: var(--radius-lg);
  cursor: pointer;
  transition: all var(--transition-fast);
  color: var(--color-text-secondary);
}
.image-upload-area:hover {
  border-color: var(--color-primary);
  background: var(--color-primary-bg);
}
.image-upload-area svg {
  width: 48px;
  height: 48px;
  color: var(--color-text-placeholder);
}
.image-upload-area span {
  font-size: var(--text-sm);
}
.upload-hint {
  font-size: var(--text-xs) !important;
  color: var(--color-text-placeholder);
}
.upload-loading {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--spacing-sm);
}
.loading-spinner.small {
  width: 24px;
  height: 24px;
  border-width: 2px;
}
.image-preview-wrapper {
  position: relative;
  max-width: 300px;
}
.preview-image {
  width: 100%;
  border-radius: var(--radius-lg);
  display: block;
}
.image-actions {
  display: flex;
  gap: var(--spacing-xs);
  margin-top: var(--spacing-sm);
}
.image-action-btn {
  flex: 1;
  padding: var(--spacing-xs) var(--spacing-sm);
  font-size: var(--text-xs);
  font-weight: var(--font-medium);
  border: none;
  border-radius: var(--radius-md);
  cursor: pointer;
  transition: all var(--transition-fast);
}
.image-action-btn.change {
  background: var(--color-primary-bg);
  color: var(--color-primary);
}
.image-action-btn.change:disabled {
  opacity: .6;
  cursor: not-allowed;
}
.image-action-btn.remove {
  background: var(--color-error-bg);
  color: var(--color-error);
}
.config-grid {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-md);
  margin-bottom: var(--spacing-md);
}
.config-item {
  display: flex;
  align-items: flex-start;
  gap: var(--spacing-sm);
  cursor: pointer;
}
.config-item input[type=checkbox] {
  margin-top: 2px;
  width: 16px;
  height: 16px;
}
.config-text {
  display: flex;
  flex-direction: column;
}
.config-label {
  font-size: var(--text-sm);
  font-weight: var(--font-medium);
}
.config-desc {
  font-size: var(--text-xs);
  color: var(--color-text-secondary);
}
.config-toggle {
  display: flex;
  align-items: center;
  gap: var(--spacing-xs);
  font-size: var(--text-sm);
  cursor: pointer;
}
.extra-fields-container {
  position: relative;
}
.extra-field-item {
  display: flex;
  align-items: center;
  gap: var(--spacing-sm);
  margin-bottom: var(--spacing-sm);
}
.field-list-enter-active {
  animation: fieldSlideIn-26169958 .3s ease;
}
.field-list-leave-active {
  animation: fieldSlideOut-26169958 .25s ease;
  position: absolute;
  width: 100%;
}
.field-list-move {
  transition: transform .3s ease;
}
/* ── 动画关键帧 @keyframes ── */
@keyframes fieldSlideIn-26169958 {
  0% {
    opacity: 0;
    transform: translateY(-10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
/* ── 动画关键帧 @keyframes ── */
@keyframes fieldSlideOut-26169958 {
  0% {
    opacity: 1;
    transform: translateY(0);
  }
  to {
    opacity: 0;
    transform: translate(20px);
  }
}
.extra-field-item .form-input {
  flex: 1;
}
.extra-field-item .form-select {
  width: 100px;
}
.field-required {
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: var(--text-xs);
  white-space: nowrap;
}
.remove-field-btn {
  width: 32px;
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--color-error-bg);
  color: var(--color-error);
  border: none;
  border-radius: var(--radius-md);
  cursor: pointer;
}
.remove-field-btn svg {
  width: 16px;
  height: 16px;
}
.add-field-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: var(--spacing-xs);
  width: 100%;
  padding: var(--spacing-sm);
  font-size: var(--text-sm);
  color: var(--color-primary);
  background: transparent;
  border: 1px dashed var(--color-border);
  border-radius: var(--radius-md);
  cursor: pointer;
}
.add-field-btn svg {
  width: 16px;
  height: 16px;
}
.add-session-btn {
  display: flex;
  align-items: center;
  gap: var(--spacing-xs);
  padding: var(--spacing-xs) var(--spacing-sm);
  font-size: var(--text-xs);
  font-weight: var(--font-medium);
  color: var(--color-primary);
  background: var(--color-primary-bg);
  border: none;
  border-radius: var(--radius-md);
  cursor: pointer;
}
.add-session-btn svg {
  width: 14px;
  height: 14px;
}
.empty-sessions {
  text-align: center;
  padding: var(--spacing-lg);
  color: var(--color-text-secondary);
}
.sessions-list {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-sm);
}
.session-card {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: var(--spacing-md);
  background: var(--color-bg);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
}
.session-header {
  display: flex;
  align-items: center;
  gap: var(--spacing-sm);
  margin-bottom: 4px;
}
.session-name {
  font-size: var(--text-sm);
  font-weight: var(--font-semibold);
}
.session-time,
.session-tickets {
  font-size: var(--text-xs);
  color: var(--color-text-secondary);
}
.session-actions {
  display: flex;
  gap: var(--spacing-xs);
}
.session-btn {
  padding: 4px 10px;
  font-size: var(--text-xs);
  font-weight: var(--font-medium);
  border: none;
  border-radius: var(--radius-sm);
  cursor: pointer;
}
.session-btn.edit {
  background: var(--color-primary-bg);
  color: var(--color-primary);
}
.session-btn.delete {
  background: var(--color-error-bg);
  color: var(--color-error);
}
.status-badge {
  font-size: 10px;
  font-weight: var(--font-semibold);
  padding: 2px 6px;
  border-radius: var(--radius-sm);
}
.status-badge.small {
  font-size: 9px;
  padding: 1px 4px;
}
.status-badge.status-draft {
  background: var(--color-border);
  color: var(--color-text-secondary);
}
.status-badge.status-published {
  background: var(--color-info-bg);
  color: var(--color-info);
}
.status-badge.status-active {
  background: var(--color-success-bg);
  color: var(--color-success);
}
.status-badge.status-ended {
  background: var(--color-border);
  color: var(--color-text-tertiary);
}
.status-badge.status-cancelled {
  background: var(--color-error-bg);
  color: var(--color-error);
}
.status-badge.status-waiting {
  background: var(--color-warning-bg);
  color: var(--color-warning);
}
.mobile-status-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: var(--spacing-md);
  background: var(--color-card);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  margin-bottom: var(--spacing-md);
}
.mobile-status-label {
  font-size: var(--text-sm);
  font-weight: var(--font-medium);
  color: var(--color-text-secondary);
}
.status-badge-btn {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  font-size: var(--text-xs);
  font-weight: var(--font-semibold);
  padding: 4px 10px;
  border-radius: var(--radius-md);
  border: none;
  cursor: pointer;
  transition: all var(--transition-fast);
}
.status-badge-btn svg {
  width: 14px;
  height: 14px;
}
.status-badge-btn:hover {
  opacity: .85;
}
.status-badge-btn.status-draft {
  background: var(--color-border);
  color: var(--color-text-secondary);
}
.status-badge-btn.status-published {
  background: var(--color-info-bg);
  color: var(--color-info);
}
.status-badge-btn.status-active {
  background: var(--color-success-bg);
  color: var(--color-success);
}
.status-badge-btn.status-ended {
  background: var(--color-border);
  color: var(--color-text-tertiary);
}
.status-badge-btn.status-cancelled {
  background: var(--color-error-bg);
  color: var(--color-error);
}
.status-options {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-sm);
  margin-bottom: var(--spacing-lg);
}
.status-option {
  display: flex;
  align-items: center;
  gap: var(--spacing-sm);
  padding: var(--spacing-md);
  background: var(--color-bg);
  border: 2px solid var(--color-border);
  border-radius: var(--radius-md);
  cursor: pointer;
  transition: all var(--transition-fast);
}
.status-option:hover {
  border-color: var(--color-primary);
}
.status-option.active {
  border-color: var(--color-primary);
  background: var(--color-primary-bg);
}
.status-option.current {
  background: var(--color-bg);
}
.status-radio {
  width: 18px;
  height: 18px;
  accent-color: var(--color-primary);
  flex-shrink: 0;
}
.status-option-content {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 2px;
}
.status-option-label {
  font-size: var(--text-sm);
  font-weight: var(--font-medium);
}
.status-option-desc {
  font-size: var(--text-xs);
  color: var(--color-text-secondary);
}
.current-tag {
  font-size: var(--text-xs);
  font-weight: var(--font-medium);
  padding: 2px 8px;
  background: var(--color-primary-bg);
  color: var(--color-primary);
  border-radius: var(--radius-sm);
  flex-shrink: 0;
}
.action-section {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: var(--spacing-md) 0;
  gap: var(--spacing-md);
}
.action-right {
  display: flex;
  gap: var(--spacing-sm);
}
.delete-btn {
  padding: var(--spacing-sm) var(--spacing-md);
  font-size: var(--text-sm);
  font-weight: var(--font-medium);
  color: var(--color-error);
  background: transparent;
  border: 1px solid var(--color-error);
  border-radius: var(--radius-md);
  cursor: pointer;
}
.cancel-btn {
  padding: var(--spacing-sm) var(--spacing-md);
  font-size: var(--text-sm);
  font-weight: var(--font-medium);
  color: var(--color-text);
  background: var(--color-border);
  border: none;
  border-radius: var(--radius-md);
  cursor: pointer;
}
.publish-btn {
  padding: var(--spacing-sm) var(--spacing-md);
  font-size: var(--text-sm);
  font-weight: var(--font-medium);
  color: var(--color-info);
  background: var(--color-info-bg);
  border: none;
  border-radius: var(--radius-md);
  cursor: pointer;
}
.save-btn {
  padding: var(--spacing-sm) var(--spacing-lg);
  font-size: var(--text-sm);
  font-weight: var(--font-medium);
  color: #fff;
  background: var(--color-primary);
  border: none;
  border-radius: var(--radius-md);
  cursor: pointer;
}
.save-btn:disabled {
  opacity: .6;
  cursor: not-allowed;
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
  animation: fadeIn-26169958 .2s ease;
}
/* ── 动画关键帧 @keyframes ── */
@keyframes fadeIn-26169958 {
  0% {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}
.modal-content {
  background: var(--color-card);
  border-radius: var(--radius-lg);
  padding: var(--spacing-lg);
  max-width: 500px;
  width: 100%;
  max-height: 90vh;
  overflow-y: auto;
  animation: slideUp-26169958 .25s ease;
}
/* ── 动画关键帧 @keyframes ── */
@keyframes slideUp-26169958 {
  0% {
    opacity: 0;
    transform: translateY(20px) scale(.95);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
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
.modal-form {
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
.modal-btn.confirm {
  background: var(--color-primary);
  color: #fff;
}
.modal-btn.confirm.danger {
  background: var(--color-error);
}
/* ── 媒体查询 @media ── */
@media (min-width: 1024px) {
  .breadcrumb-wrapper,
  .page-header-section {
    display: block;
  }
  .mobile-status-bar {
    display: none;
  }
  .page-content {
    padding: var(--spacing-xl);
  }
  .page-title {
    font-size: var(--text-2xl);
  }
  .form-row {
    flex-direction: row;
  }
  .form-row .form-group {
    flex: 1;
  }
}
</style>
