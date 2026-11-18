import { onMounted, ref, useRouter, useToast, useUserStore, watch } from "@/shared/runtime";
<script setup>
import { PageBreadcrumb } from "@/components/PageBreadcrumb.vue";
import { PageFooter } from "@/components/PageFooter.vue";
import { PageHeader } from "@/components/PageHeader.vue";
import { activateAdminCampaigns } from "@/api/campaign";
import { closeAdminCampaigns } from "@/api/campaign";
import { createAdminCampaigns } from "@/api/campaign";
import { getCampaigns } from "@/api/campaign";
import { getCampaignsById } from "@/api/campaign";
import { getCampuses } from "@/api/dorm";
import { getCampusesBuildingsById } from "@/api/dorm";
import { getResourceTimePeriods } from "@/api/dorm";


import { stageOperationAdminCampaigns } from "@/api/campaign";
import { updateAdminCampaigns } from "@/api/campaign";





const useRouter1 = useRouter();
const useUserStore1 = useUserStore();
const useToast1 = useToast();
const refVal = ref(true);
const refVal2 = ref([]);
const refVal3 = ref([]);
const refVal4 = ref([]);
const refVal5 = ref([]);
const refVal6 = ref(false);
const refVal7 = ref(false);
const refVal8 = ref("create");
const refVal9 = ref(null);
const refVal10 = ref(false);
const refVal11 = ref(false);
const list = [
    {
        value: "dormitory",
        label: "宿舍楼"
    },
    {
        value: "bed",
        label: "床位号"
    },
    {
        value: "student_id",
        label: "学号"
    }
];
function zz0() {
    return {
        has_limit: true,
        limit_scope: "period",
        min_count: 1,
        max_count: 3
    };
}
const refVal12 = ref({
    title: "",
    description: "",
    campusId: null,
    timePeriodIds: [],
    buildingIds: [],
    globalConfig: {
        auto_stage_transition: true
    },
    stages: [
        {
            stageType: "submission",
            stageName: "投稿阶段",
            startTime: "",
            endTime: "",
            description: "用户提交铃声歌曲",
            submissionRules: zz0(),
            require_user_info: false,
            user_info_fields: []
        },
        {
            stageType: "review",
            stageName: "审核阶段",
            startTime: "",
            endTime: "",
            description: "管理员审核投稿"
        },
        {
            stageType: "voting",
            stageName: "投票阶段",
            startTime: "",
            endTime: "",
            description: "用户投票选择铃声",
            votingRules: {
                has_limit: true,
                limit_scope: "period",
                min_count: 1,
                max_count: 1
            },
            voting_mode: "unified"
        },
        {
            stageType: "result",
            stageName: "结果公示",
            startTime: "",
            endTime: "",
            description: "公示投票结果"
        }
    ]
});
watch(()=>refVal12.value.campusId, async (val1)=>{
    if (val1) {
        refVal6.value = true;
        try {
            const val2 = await getCampusesBuildingsById(val1);
            if (val2.data.code === 200) {
                refVal5.value = val2.data.data;
                if (refVal8.value === "create") {
                    refVal12.value.buildingIds = [];
                }
            }
        } catch (error) {
            console.error("获取宿舍楼列表失败", error);
        } finally{
            refVal6.value = false;
        }
    } else {
        refVal5.value = [];
        refVal12.value.buildingIds = [];
    }
});
const refVal13 = ref(false);
const refVal14 = ref(null);
const refVal15 = ref(false);
const obj = {
    pending: "待开始",
    active: "进行中",
    completed: "已完成",
    draft: "草稿",
    cancelled: "已取消",
    closed: "已关闭",
    archived: "已归档"
};
const obj2 = {
    pending: "status-pending",
    active: "status-active",
    completed: "status-completed",
    draft: "status-draft",
    cancelled: "status-cancelled",
    closed: "status-closed",
    archived: "status-archived"
};
const obj3 = {
    pending: "stage-pending",
    active: "stage-active",
    completed: "stage-completed"
};
function zz1(status) {
    return obj[status] || status;
}
function zz2(status) {
    return obj2[status] || "";
}
function zz3(val1) {
    if (val1.currentStage) {
        return {
            label: val1.currentStage.stageName,
            class: obj3[val1.currentStage.status] || "stage-pending"
        };
    }
    return {
        label: "未开始",
        class: "stage-pending"
    };
}
function zz4(createdAt) {
    return new Date(createdAt).toLocaleDateString("zh-CN", {
        year: "numeric",
        month: "2-digit",
        day: "2-digit"
    });
}
function zz5(val1) {
    if (!val1) {
        return "";
    }
    const date = new Date(val1);
    const timezoneOffset = date.getTimezoneOffset();
    const val3 = Math.abs(Math.floor(timezoneOffset / 60));
    const val4 = Math.abs(timezoneOffset % 60);
    const text = `${timezoneOffset <= 0 ? "+" : "-"}${String(val3).padStart(2, "0")}:${String(val4).padStart(2, "0")}`;
    const fullYear = date.getFullYear();
    const val6 = String(date.getMonth() + 1).padStart(2, "0");
    const val7 = String(date.getDate()).padStart(2, "0");
    const val8 = String(date.getHours()).padStart(2, "0");
    const we = String(date.getMinutes()).padStart(2, "0");
    const val9 = String(date.getSeconds()).padStart(2, "0");
    return `${fullYear}-${val6}-${val7}T${val8}:${we}:${val9}${text}`;
}
function zz6(val1) {
    if (!val1) {
        return "";
    }
    const date = new Date(val1);
    const fullYear = date.getFullYear();
    const val3 = String(date.getMonth() + 1).padStart(2, "0");
    const val4 = String(date.getDate()).padStart(2, "0");
    const val5 = String(date.getHours()).padStart(2, "0");
    const val6 = String(date.getMinutes()).padStart(2, "0");
    return `${fullYear}-${val3}-${val4}T${val5}:${val6}`;
}
async function zz7() {
    try {
        const val1 = await getCampuses();
        if (val1.data.code === 200) {
            refVal3.value = val1.data.data;
        }
    } catch (error) {
        console.error("获取校区列表失败", error);
    }
}
async function zz8() {
    try {
        const val1 = await getResourceTimePeriods();
        if (val1.data.code === 200) {
            refVal4.value = val1.data.data;
        }
    } catch (error) {
        console.error("获取时段列表失败", error);
    }
}
async function zz9() {
    refVal.value = true;
    try {
        const val1 = await getCampaigns();
        if (val1.data.code === 200) {
            refVal2.value = val1.data.data;
        } else {
            useToast1.error(val1.data.message || "获取活动列表失败");
        }
    } catch  {
        useToast1.error("获取活动列表失败");
    } finally{
        refVal.value = false;
    }
}
function zz11(val1) {
    const val1_config = val1.config;
    if (val1.stageType === "submission") {
        const val3 = val1_config?.rules;
        return {
            submissionRules: val3 ? {
                has_limit: val3.has_limit,
                limit_scope: val3.limit_scope || "period",
                min_count: val3.min_count ?? null,
                max_count: val3.max_count ?? null
            } : zz0(),
            require_user_info: val1_config?.require_user_info || false,
            user_info_fields: val1_config?.user_info_fields || []
        };
    }
    if (val1.stageType === "voting") {
        const val3 = val1_config?.rules;
        return {
            votingRules: val3 ? {
                has_limit: val3.has_limit,
                limit_scope: val3.limit_scope || "period",
                min_count: val3.min_count ?? null,
                max_count: val3.max_count ?? null
            } : {
                has_limit: true,
                limit_scope: "period",
                min_count: 1,
                max_count: 1
            },
            voting_mode: val1_config?.voting_mode || "unified"
        };
    }
    return {};
}
function zz13() {
    return [
        {
            stageType: "submission",
            stageName: "投稿阶段",
            startTime: "",
            endTime: "",
            description: "用户提交铃声歌曲",
            submissionRules: zz0(),
            require_user_info: false,
            user_info_fields: []
        },
        {
            stageType: "review",
            stageName: "审核阶段",
            startTime: "",
            endTime: "",
            description: "管理员审核投稿"
        },
        {
            stageType: "voting",
            stageName: "投票阶段",
            startTime: "",
            endTime: "",
            description: "用户投票选择铃声",
            votingRules: {
                has_limit: true,
                limit_scope: "period",
                min_count: 1,
                max_count: 1
            },
            voting_mode: "unified"
        },
        {
            stageType: "result",
            stageName: "结果公示",
            startTime: "",
            endTime: "",
            description: "公示投票结果"
        }
    ];
}
function zz14() {
    refVal12.value = {
        title: "",
        description: "",
        campusId: null,
        timePeriodIds: [],
        buildingIds: [],
        globalConfig: {
            auto_stage_transition: false
        },
        stages: zz13()
    };
    refVal5.value = [];
}
function zz15() {
    refVal7.value = false;
    refVal9.value = null;
}
function zz16(val1) {
    if (val1.stageType === "submission") {
        const obj1 = {};
        if (val1.submissionRules) {
            const obj4 = {
                has_limit: val1.submissionRules.has_limit
            };
            if (val1.submissionRules.has_limit) {
                obj4.limit_scope = val1.submissionRules.limit_scope;
                if (val1.submissionRules.min_count !== null) {
                    obj4.min_count = val1.submissionRules.min_count;
                }
                if (val1.submissionRules.max_count !== null) {
                    obj4.max_count = val1.submissionRules.max_count;
                }
            }
            obj1.rules = obj4;
        }
        if (val1.require_user_info) {
            obj1.require_user_info = true;
            obj1.user_info_fields = val1.user_info_fields || [];
        }
        return obj1;
    }
    if (val1.stageType === "voting") {
        const obj1 = {};
        if (val1.votingRules) {
            const obj4 = {
                has_limit: val1.votingRules.has_limit
            };
            if (val1.votingRules.has_limit) {
                obj4.limit_scope = val1.votingRules.limit_scope;
                if (val1.votingRules.min_count !== null) {
                    obj4.min_count = val1.votingRules.min_count;
                }
                if (val1.votingRules.max_count !== null) {
                    obj4.max_count = val1.votingRules.max_count;
                }
            }
            obj1.rules = obj4;
        }
        if (val1.voting_mode) {
            obj1.voting_mode = val1.voting_mode;
        }
        return obj1;
    }
    return {};
}
async function zz17() {
    if (!refVal12.value.title.trim()) {
        useToast1.error("请填写活动标题");
        return;
    }
    if (!refVal12.value.description.trim()) {
        useToast1.error("请填写活动描述");
        return;
    }
    if (!refVal12.value.campusId) {
        useToast1.error("请选择校区");
        return;
    }
    if (refVal12.value.timePeriodIds.length === 0) {
        useToast1.error("请选择至少一个铃声时段");
        return;
    }
    if (refVal12.value.buildingIds.length === 0) {
        useToast1.error("请选择至少一栋宿舍楼");
        return;
    }
    for (const zz18 of refVal12.value.stages){
        if (!zz18.startTime || !zz18.endTime) {
            useToast1.error(`请填写${zz18.stageName}的时间`);
            return;
        }
        if (new Date(zz18.startTime) >= new Date(zz18.endTime)) {
            useToast1.error(`${zz18.stageName}的开始时间必须早于结束时间`);
            return;
        }
    }
    refVal10.value = true;
    try {
        const stages = refVal12.value.stages.map((val2)=>({
                stageType: val2.stageType,
                stageName: val2.stageName,
                startTime: zz5(val2.startTime),
                endTime: zz5(val2.endTime),
                description: val2.description,
                config: zz16(val2)
            }));
        if (refVal8.value === "create") {
            const obj1 = {
                title: refVal12.value.title,
                description: refVal12.value.description,
                campusId: refVal12.value.campusId,
                timePeriodIds: refVal12.value.timePeriodIds,
                buildingIds: refVal12.value.buildingIds,
                globalConfig: refVal12.value.globalConfig,
                stages
            };
            const val2 = await createAdminCampaigns(obj1);
            if (val2.data.code === 200) {
                useToast1.success("活动创建成功");
                zz15();
                await zz9();
            } else {
                useToast1.error(val2.data.message || "创建失败");
            }
        } else if (refVal9.value) {
            const obj1 = {
                title: refVal12.value.title,
                description: refVal12.value.description,
                campusId: refVal12.value.campusId,
                timePeriodIds: refVal12.value.timePeriodIds,
                buildingIds: refVal12.value.buildingIds,
                globalConfig: refVal12.value.globalConfig,
                stages
            };
            const val2 = await updateAdminCampaigns(refVal9.value.id, obj1);
            if (val2.data.code === 200) {
                useToast1.success("活动更新成功");
                zz15();
                await zz9();
            } else {
                useToast1.error(val2.data.message || "更新失败");
            }
        }
    } catch  {
        useToast1.error(refVal8.value === "create" ? "创建失败" : "更新失败");
    } finally{
        refVal10.value = false;
    }
}
function zz19(campaign, operationType) {
    const val3 = {
        activate: {
            title: "开始活动",
            message: `确定要开始活动"${campaign.title}"吗？活动将进入投稿阶段。`
        },
        close: {
            title: "关闭活动",
            message: `确定要关闭活动"${campaign.title}"吗？关闭后活动将无法继续。`
        },
        next: {
            title: "进入下一阶段",
            message: `确定要将活动"${campaign.title}"推进到下一阶段吗？`
        },
        previous: {
            title: "返回上一阶段",
            message: `确定要将活动"${campaign.title}"返回到上一阶段吗？`
        }
    }[operationType];
    refVal14.value = {
        campaign,
        type: operationType,
        title: val3.title,
        message: val3.message
    };
    refVal13.value = true;
}
async function zz20() {
    if (!refVal14.value) {
        return;
    }
    refVal15.value = true;
    const { campaign, type } = refVal14.value;
    try {
        let val3;
        switch(type){
            case "activate":
                val3 = await activateAdminCampaigns(campaign.id);
                break;
            case "close":
                val3 = await closeAdminCampaigns(campaign.id);
                break;
            default:
                val3 = await stageOperationAdminCampaigns(campaign.id, {
                    operation: type
                });
        }
        if (val3.data.code === 200) {
            const obj1 = {
                activate: "活动已开始",
                close: "活动已关闭",
                next: "已进入下一阶段",
                previous: "已返回上一阶段"
            };
            useToast1.success(obj1[type]);
            refVal13.value = false;
            refVal14.value = null;
            await zz9();
        } else {
            useToast1.error(val3.data.message || "操作失败");
        }
    } catch  {
        useToast1.error("操作失败");
    } finally{
        refVal15.value = false;
    }
}
function zz21() {
    refVal13.value = false;
    refVal14.value = null;
}
function zz22(val1) {
    const list1 = [];
    if (val1.status === "closed" || val1.status === "completed" || val1.status === "cancelled" || val1.status === "archived") {
        return list1;
    }
    if (val1.status === "pending" || val1.status === "draft") {
        list1.push({
            label: "开始活动",
            operationType: "activate",
            btnType: "primary"
        });
        return list1;
    }
    if (val1.status === "active" && val1.currentStage) {
        const val2 = val1.currentStage.stageType;
        if (val2 !== "submission") {
            list1.push({
                label: "上一阶段",
                operationType: "previous",
                btnType: "secondary"
            });
        }
        if (val2 !== "result") {
            list1.push({
                label: "下一阶段",
                operationType: "next",
                btnType: "info"
            });
        }
        list1.push({
            label: "关闭活动",
            operationType: "close",
            btnType: "danger"
        });
    }
    return list1;
}
function zz23(val1) {
    return val1.status === "pending" || val1.status === "draft";
}
function zz24(val1) {
    const val2 = val1.currentStage?.stageType;
    return val2 === "submission" || val2 === "review";
}
function zz25(val1) {
    if (val1.currentStage?.stageType === "submission") {
        return "查看投稿结果";
    }
    return "审核";
}
function zz26(val1) {
    const val2 = val1.currentStage?.stageType;
    return val2 === "voting" || val2 === "result";
}
function zz27(val1) {
    useRouter1.push(`/admin/campaigns/${val1.id}/review`);
}
function zz28(val1) {
    useRouter1.push(`/admin/campaigns/${val1.id}/results`);
}
onMounted(async ()=>{
    if (!useUserStore1.isLoggedIn || !useUserStore1.canManageCampaigns) {
        useToast1.error("无权访问此页面");
        useRouter1.push("/");
        return;
    }
    await Promise.all([
        zz9(),
        zz7(),
        zz8()
    ]);
});
function zz10() {
    refVal8.value = "create";
    refVal9.value = null;
    zz14();
    refVal7.value = true;
}
async function zz12(val1) {
    refVal8.value = "edit";
    refVal9.value = val1;
    refVal11.value = true;
    refVal7.value = true;
    try {
        const val2 = await getCampaignsById(val1.id);
        if (val2.data.code !== 200) {
            useToast1.error(val2.data.message || "获取活动详情失败");
            refVal7.value = false;
            return;
        }
        const val3 = val2.data.data;
        if (val3.campus?.id) {
            try {
                const val4 = await getCampusesBuildingsById(val3.campus.id);
                if (val4.data.code === 200) {
                    refVal5.value = val4.data.data;
                }
            } catch (error) {
                console.error("获取宿舍楼列表失败", error);
            }
        }
        refVal12.value = {
            title: val3.title,
            description: val3.description,
            campusId: val3.campus?.id || null,
            timePeriodIds: val3.timePeriods?.map((val4)=>val4.id) || [],
            buildingIds: val3.buildings?.map((val4)=>val4.id) || [],
            globalConfig: {
                auto_stage_transition: val3.globalConfig?.auto_stage_transition ?? true
            },
            stages: val3.stages?.map((val4)=>({
                    stageType: val4.stageType,
                    stageName: val4.stageName,
                    startTime: zz6(val4.startTime),
                    endTime: val4.endTime ? zz6(val4.endTime) : "",
                    description: val4.description || "",
                    ...zz11(val4)
                })) || zz13()
        };
    } catch  {
        useToast1.error("获取活动详情失败");
        refVal7.value = false;
    } finally{
        refVal11.value = false;
    }
}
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
              <h1 class="page-title">活动管理</h1>
              <p class="page-subtitle">管理铃声征集投票活动</p>
            </div>
            <button class="action-button primary desktop-only" @click="zz10">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <line x1="12" y1="5" x2="12" y2="19" />
                <line x1="5" y1="12" x2="19" y2="12" />
              </svg>
               创建活动 
            </button>
          </div>
        </div>
        <div v-if="refVal" class="loading-container">
          <div class="loading-spinner" />
          <p>加载中...</p>
        </div>
        <template v-else>
          <div v-if="refVal2.length === 0" class="empty-container">
            <div class="empty-icon" data-v-cf66f48d><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" data-v-cf66f48d><path d="M9 18V5l12-2v13" data-v-cf66f48d></path><circle cx="6" cy="18" r="3" data-v-cf66f48d></circle><circle cx="18" cy="16" r="3" data-v-cf66f48d></circle></svg></div><h2 data-v-cf66f48d>暂无活动</h2><p data-v-cf66f48d>还没有创建任何活动</p>
            <button class="empty-action-btn" @click="zz10">创建第一个活动</button>
          </div>
          <div v-else class="campaigns-list">
            <div v-for="item in refVal2" :key="item.id" class="campaign-card">
              <div class="campaign-info">
                <div class="campaign-header">
                  <h3 class="campaign-name">{{ item.title }}</h3>
                  <div class="badges">
                    <span v-if="item.currentStage" class="stage-badge" :class="zz3(item).class">{{ zz3(item).label }}</span>
                    <span class="status-badge" :class="zz2(item.status)">{{ zz1(item.status) }}</span>
                  </div>
                </div>
                <p class="campaign-desc">{{ item.description }}</p>
                <div class="campaign-meta">
                  <span class="meta-item"> 校区: {{ item.campus?.name || "未设置" }}</span>
                  <span class="meta-divider">|</span>
                  <span class="meta-item">{{ zz4(item.createdAt) }}</span>
                </div>
              </div>
              <div class="campaign-actions">
                <div class="stage-operations">
                  <button v-for="item_1 in zz22(item)" :key="item_1.operationType" class="action-btn" :class="item_1.btnType" :disabled="refVal15" @click="zz19(item, item_1.operationType)">{{ item_1.label }}</button>
                </div>
                <div class="manage-actions">
                  <button v-if="zz24(item)" class="action-btn review" :disabled="refVal15" @click="zz27(item)">{{ zz25(item) }}</button>
                  <button v-if="zz26(item)" class="action-btn results" :disabled="refVal15" @click="zz28(item)"> 结果 </button>
                  <button v-if="zz23(item)" class="action-btn edit" :disabled="refVal15" @click="zz12(item)"> 编辑 </button>
                </div>
              </div>
            </div>
          </div>
        </template>
      </div>
    </main>
    <PageFooter />
    <button class="floating-create-btn mobile-only" @click="zz10">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
        <line x1="12" y1="5" x2="12" y2="19" />
        <line x1="5" y1="12" x2="19" y2="12" />
      </svg>
      <span>创建活动</span>
    </button>
    <Transition name="modal-fade">
      <template v-slot:default>
        <div v-if="refVal7" class="modal-overlay" @click.self="zz15">
          <Transition name="modal-scale" appear>
            <template v-slot:default>
              <div v-if="refVal7" class="modal-content modal-lg" @click.stop>
                <h3 class="modal-title">{{ refVal8 === "create" ? "创建活动" : "编辑活动" }}</h3>
                <div v-if="refVal11" class="modal-loading">
                  <div class="loading-spinner" />
                  <p>加载活动详情...</p>
                </div>
                <template v-else>
                  <div class="form-section">
                    <h4 class="form-section-title">基本信息</h4>
                    <div class="form-group">
                      <label class="form-label">活动标题 *</label>
                      <input type="text" class="form-input" placeholder="例如：2024秋季宿舍铃声征集" maxlength="100" v-model="refVal12.title" />
                    </div>
                    <div class="form-group">
                      <label class="form-label">活动描述 *</label>
                      <textarea class="form-textarea" placeholder="描述活动内容和规则" maxlength="500" rows="3" v-model="refVal12.description" />
                    </div>
                    <div class="form-group">
                      <label class="form-label">所属校区 *</label>
                      <select class="form-select" v-model="refVal12.campusId">
                        <option :value="null" disabled>请选择校区</option>
                        <option v-for="item in refVal3" :key="item.id" :value="item.id">{{ item.name }}</option>
                      </select>
                    </div>
                  </div>
                  <div class="form-section">
                    <h4 class="form-section-title">活动范围</h4>
                    <div class="form-group">
                      <label class="form-label">铃声时段 *</label>
                      <p class="form-hint">选择本次活动包含的铃声时段</p>
                      <div class="selection-list">
                        <label v-for="item in refVal4" :key="item.id" class="selection-item" :class="{ selected: refVal12.timePeriodIds.includes(item.id) }">
                          <input type="checkbox" :value="item.id" class="selection-checkbox" v-model="refVal12.timePeriodIds" />
                          <span class="selection-name">{{ item.name }}</span>
                          <span class="selection-code">{{ item.code }}</span>
                        </label>
                        <div v-if="refVal4.length === 0" class="selection-empty"> 暂无铃声时段，请先在宿舍管理中创建 </div>
                      </div>
                    </div>
                    <div class="form-group">
                      <label class="form-label">宿舍楼 *</label>
                      <p class="form-hint">选择本次活动覆盖的宿舍楼（请先选择校区）</p>
                      <div v-if="refVal6" class="selection-loading">
                        <div class="loading-spinner-sm" />
                        <span>加载中...</span>
                      </div>
                      <div v-else class="selection-list">
                        <label v-for="item in refVal5" :key="item.id" class="selection-item" :class="{ selected: refVal12.buildingIds.includes(item.id) }">
                          <input type="checkbox" :value="item.id" class="selection-checkbox" v-model="refVal12.buildingIds" />
                          <span class="selection-name">{{ item.name }}</span>
                          <span class="selection-code">{{ item.code }}</span>
                        </label>
                        <div v-if="refVal12.campusId &amp;&amp; refVal5.length === 0" class="selection-empty"> 该校区暂无宿舍楼 </div>
                        <div v-else class="selection-empty"> 请先选择校区 </div>
                      </div>
                      <div v-if="refVal5.length > 0" class="selection-actions">
                        <button type="button" class="selection-action-btn" @click="refVal12.buildingIds = refVal5.map((val4)=>val4.id)"> 全选 </button>
                        <button type="button" class="selection-action-btn" @click="refVal12.buildingIds = []"> 取消全选 </button>
                      </div>
                    </div>
                  </div>
                  <div class="form-section">
                    <h4 class="form-section-title">阶段配置</h4>
                    <div class="form-group">
                      <label class="form-label checkbox-label disabled-checkbox">
                        <input type="checkbox" class="form-checkbox" disabled checked v-model="refVal12.globalConfig.auto_stage_transition" />
                         启用阶段自动转换 
                      </label>
                      <p class="form-hint">阶段将在到达设定时间时自动转换到下一阶段（默认开启）</p>
                    </div>
                    <div v-for="(item, index) in refVal12.stages" :key="item.stageType" class="stage-config">
                      <div class="stage-header">
                        <div class="stage-label">
                          <span class="stage-number">{{ index + 1 }}</span>
                          <span class="stage-type">{{ item.stageName }}</span>
                        </div>
                        <div class="stage-times">
                          <div class="form-group">
                            <label class="form-label-sm">开始时间</label>
                            <input type="datetime-local" class="form-input" v-model="item.startTime" />
                          </div>
                          <div class="form-group">
                            <label class="form-label-sm">结束时间</label>
                            <input type="datetime-local" class="form-input" v-model="item.endTime" />
                          </div>
                        </div>
                      </div>
                      <div v-if='item.stageType === "submission" &amp;&amp; item.submissionRules' class="stage-extra-config">
                        <div class="config-row">
                          <label class="form-label checkbox-label">
                            <input type="checkbox" class="form-checkbox" v-model="item.submissionRules.has_limit" />
                             启用投稿数量限制 
                          </label>
                        </div>
                        <div class="config-details" :class="{ expanded: item.submissionRules.has_limit }">
                          <div class="config-details-inner">
                            <div class="form-row">
                              <div class="form-group half">
                                <label class="form-label-sm">限制范围</label>
                                <select class="form-select" v-model="item.submissionRules.limit_scope">
                                  <option value="period">每个时段分别限制</option>
                                  <option value="activity">整个活动总限制</option>
                                </select>
                              </div>
                            </div>
                            <div class="form-row">
                              <div class="form-group half">
                                <label class="form-label-sm">最少投稿数</label>
                                <input type="number" class="form-input" min="0" placeholder="不限" v-model.number="item.submissionRules.min_count" />
                              </div>
                              <div class="form-group half">
                                <label class="form-label-sm">最多投稿数</label>
                                <input type="number" class="form-input" min="1" placeholder="不限" v-model.number="item.submissionRules.max_count" />
                              </div>
                            </div>
                          </div>
                        </div>
                        <div class="config-row">
                          <label class="form-label checkbox-label">
                            <input type="checkbox" class="form-checkbox" v-model="item.require_user_info" />
                             需要填写用户信息 
                          </label>
                        </div>
                        <div class="config-details" :class="{ expanded: item.require_user_info }">
                          <div class="config-details-inner">
                            <label class="form-label-sm">选择需要的信息字段</label>
                            <div class="checkbox-group">
                              <label v-for="item_1 in list" :key="item_1.value" class="checkbox-item">
                                <input type="checkbox" :value="item_1.value" class="form-checkbox" v-model="item.user_info_fields" />
                                {{ item_1.label }}
                              </label>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div v-if='item.stageType === "voting" &amp;&amp; item.votingRules' class="stage-extra-config">
                        <div class="form-row">
                          <div class="form-group half">
                            <label class="form-label-sm">投票模式</label>
                            <select class="form-select" v-model="item.voting_mode">
                              <option value="unified">统一投票（海沧校区）</option>
                              <option value="per_building">分宿舍投票（思明校区）</option>
                            </select>
                          </div>
                        </div>
                        <div class="config-row">
                          <label class="form-label checkbox-label">
                            <input type="checkbox" class="form-checkbox" v-model="item.votingRules.has_limit" />
                             启用投票数量限制 
                          </label>
                        </div>
                        <div class="config-details" :class="{ expanded: item.votingRules.has_limit }">
                          <div class="config-details-inner">
                            <div class="form-row">
                              <div class="form-group half">
                                <label class="form-label-sm">限制范围</label>
                                <select class="form-select" v-model="item.votingRules.limit_scope">
                                  <option value="period">每个时段分别限制</option>
                                  <option value="activity">整个活动总限制</option>
                                </select>
                              </div>
                            </div>
                            <div class="form-row">
                              <div class="form-group half">
                                <label class="form-label-sm">最少投票数</label>
                                <input type="number" class="form-input" min="0" placeholder="不限" v-model.number="item.votingRules.min_count" />
                              </div>
                              <div class="form-group half">
                                <label class="form-label-sm">最多投票数</label>
                                <input type="number" class="form-input" min="1" placeholder="不限" v-model.number="item.votingRules.max_count" />
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div class="modal-actions">
                    <button class="modal-btn cancel" @click="zz15" :disabled="refVal10">取消</button>
                    <button class="modal-btn confirm" @click="zz17" :disabled="refVal10">{{ refVal10 ? "保存中..." : "保存" }}</button>
                  </div>
                </template>
              </div>
            </template>
          </Transition>
        </div>
      </template>
    </Transition>
    <Transition name="modal-fade">
      <template v-slot:default>
        <div v-if="refVal13" class="modal-overlay" @click.self="zz21">
          <Transition name="modal-scale" appear>
            <template v-slot:default>
              <div v-if="refVal13" class="modal-content" @click.stop>
                <h3 class="modal-title">{{ refVal14?.title }}</h3>
                <p class="modal-desc">{{ refVal14?.message }}</p>
                <div class="modal-actions">
                  <button class="modal-btn cancel" @click="zz21" :disabled="refVal15">取消</button>
                  <button class="modal-btn confirm" :class='{ danger: refVal14?.type === "close" }' @click="zz20" :disabled="refVal15">{{ refVal15 ? "处理中..." : "确认" }}</button>
                </div>
              </div>
            </template>
          </Transition>
        </div>
      </template>
    </Transition>
  </div>
</template>

<style scoped src="@/styles/pages/CampaignManagePage.css"></style>
