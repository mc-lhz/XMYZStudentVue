import { nextTick, onMounted, ref, useRouter, useToast, useUserStore, watch } from "@/shared/runtime";
<script setup>
import { PageBreadcrumb } from "@/components/PageBreadcrumb.vue";
import { PageFooter } from "@/components/PageFooter.vue";
import { PageHeader } from "@/components/PageHeader.vue";
import { createAdminBuildings } from "@/api/dorm";
import { createAdminBuildingsTimePeriods } from "@/api/dorm";
import { createAdminCampuses } from "@/api/dorm";
import { createAdminResourceTimePeriods } from "@/api/dorm";
import { deleteAdminBuildings } from "@/api/dorm";
import { deleteAdminBuildingsTimePeriods } from "@/api/dorm";
import { deleteAdminCampuses } from "@/api/dorm";
import { deleteAdminResourceTimePeriods } from "@/api/dorm";
import { getBuildings } from "@/api/dorm";
import { getBuildingsTimePeriods } from "@/api/dorm";
import { getCampuses } from "@/api/dorm";
import { getResourceTimePeriods } from "@/api/dorm";



import { updateAdminBuildings } from "@/api/dorm";
import { updateAdminCampuses } from "@/api/dorm";
import { updateAdminResourceTimePeriods } from "@/api/dorm";





const is = {
    class: "meta-item"
};
const useRouter1 = useRouter();
const useUserStore1 = useUserStore();
const useToast1 = useToast();
const refVal = ref(true);
const refVal2 = ref("campus");
const list = [
    "campus",
    "building",
    "timePeriod"
];
const refVal3 = ref("");
const refVal4 = ref(false);
watch(refVal2, (val1, val2)=>{
    if (!val2) {
        return;
    }
    const val3 = list.indexOf(val2);
    const val4 = list.indexOf(val1);
    refVal3.value = val4 > val3 ? "left" : "right";
    refVal4.value = true;
    nextTick(()=>{
        setTimeout(()=>{
            refVal4.value = false;
            refVal3.value = "";
        }, 300);
    });
});
const refVal5 = ref([]);
const refVal6 = ref(false);
const refVal7 = ref("create");
const refVal8 = ref(null);
const refVal9 = ref({
    name: "",
    code: ""
});
const refVal10 = ref(false);
const refVal11 = ref(false);
const refVal12 = ref(null);
const refVal13 = ref(false);
const refVal14 = ref([]);
const refVal15 = ref(false);
const refVal16 = ref("create");
const refVal17 = ref(null);
const refVal18 = ref({
    campusId: 0,
    name: "",
    code: ""
});
const refVal19 = ref(false);
const refVal20 = ref(false);
const refVal21 = ref(null);
const refVal22 = ref(false);
const refVal23 = ref(false);
const refVal24 = ref(null);
const refVal25 = ref([]);
const refVal26 = ref(false);
const refVal27 = ref([]);
const refVal28 = ref(false);
const refVal29 = ref("create");
const refVal30 = ref(null);
const refVal31 = ref({
    name: "",
    code: "",
    description: "",
    sortOrder: 0
});
const refVal32 = ref(false);
const refVal33 = ref(false);
const refVal34 = ref(null);
const refVal35 = ref(false);
async function zz0() {
    try {
        const val1 = await getCampuses();
        if (val1.data.code === 200) {
            refVal5.value = val1.data.data;
        } else {
            useToast1.error(val1.data.message || "获取校区列表失败");
        }
    } catch  {
        useToast1.error("获取校区列表失败");
    }
}
async function zz1() {
    try {
        const val1 = await getBuildings();
        if (val1.data.code === 200) {
            refVal14.value = val1.data.data;
        } else {
            useToast1.error(val1.data.message || "获取宿舍楼列表失败");
        }
    } catch  {
        useToast1.error("获取宿舍楼列表失败");
    }
}
async function zz2() {
    try {
        const val1 = await getResourceTimePeriods();
        if (val1.data.code === 200) {
            refVal27.value = val1.data.data;
        } else {
            useToast1.error(val1.data.message || "获取铃声时段列表失败");
        }
    } catch  {
        useToast1.error("获取铃声时段列表失败");
    }
}
async function zz3() {
    refVal.value = true;
    try {
        await Promise.all([
            zz0(),
            zz1(),
            zz2()
        ]);
    } finally{
        refVal.value = false;
    }
}
function zz4() {
    refVal7.value = "create";
    refVal8.value = null;
    refVal9.value = {
        name: "",
        code: ""
    };
    refVal6.value = true;
}
function zz5(val1) {
    refVal7.value = "edit";
    refVal8.value = val1;
    refVal9.value = {
        name: val1.name,
        code: val1.code
    };
    refVal6.value = true;
}
function zz6() {
    refVal6.value = false;
    refVal8.value = null;
}
async function zz7() {
    if (!refVal9.value.name.trim() || !refVal9.value.code.trim()) {
        useToast1.error("请填写完整信息");
        return;
    }
    refVal10.value = true;
    try {
        if (refVal7.value === "create") {
            const val1 = await createAdminCampuses(refVal9.value);
            if (val1.data.code === 200) {
                useToast1.success("校区创建成功");
                zz6();
                await zz0();
            } else {
                useToast1.error(val1.data.message || "创建失败");
            }
        } else if (refVal8.value) {
            const obj = {
                name: refVal9.value.name,
                code: refVal9.value.code
            };
            const val1 = await updateAdminCampuses(refVal8.value.id, obj);
            if (val1.data.code === 200) {
                useToast1.success("校区更新成功");
                zz6();
                await zz0();
            } else {
                useToast1.error(val1.data.message || "更新失败");
            }
        }
    } catch  {
        useToast1.error(refVal7.value === "create" ? "创建失败" : "更新失败");
    } finally{
        refVal10.value = false;
    }
}
async function zz8(val1) {
    try {
        const val2 = await updateAdminCampuses(val1.id, {
            status: val1.status === 1 ? 0 : 1
        });
        if (val2.data.code === 200) {
            useToast1.success(val1.status === 1 ? "已禁用" : "已启用");
            await zz0();
        } else {
            useToast1.error(val2.data.message || "操作失败");
        }
    } catch  {
        useToast1.error("操作失败");
    }
}
function zz9(val1) {
    refVal12.value = val1;
    refVal11.value = true;
}
async function zz10() {
    if (refVal12.value) {
        refVal13.value = true;
        try {
            const val1 = await deleteAdminCampuses(refVal12.value.id);
            if (val1.data.code === 200) {
                useToast1.success("校区已删除");
                refVal11.value = false;
                refVal12.value = null;
                await zz0();
            } else {
                useToast1.error(val1.data.message || "删除失败");
            }
        } catch  {
            useToast1.error("删除失败");
        } finally{
            refVal13.value = false;
        }
    }
}
function zz11() {
    refVal11.value = false;
    refVal12.value = null;
}
function zz12() {
    const val1 = refVal5.value[0];
    if (!val1) {
        useToast1.warning("请先创建校区");
        return;
    }
    refVal16.value = "create";
    refVal17.value = null;
    refVal18.value = {
        campusId: val1.id,
        name: "",
        code: ""
    };
    refVal15.value = true;
}
function zz13(val1) {
    refVal16.value = "edit";
    refVal17.value = val1;
    refVal18.value = {
        campusId: val1.campusId,
        name: val1.name,
        code: val1.code
    };
    refVal15.value = true;
}
function zz14() {
    refVal15.value = false;
    refVal17.value = null;
}
async function zz15() {
    if (!refVal18.value.name.trim() || !refVal18.value.code.trim()) {
        useToast1.error("请填写完整信息");
        return;
    }
    refVal19.value = true;
    try {
        if (refVal16.value === "create") {
            const val1 = await createAdminBuildings(refVal18.value);
            if (val1.data.code === 200) {
                useToast1.success("宿舍楼创建成功");
                zz14();
                await zz1();
            } else {
                useToast1.error(val1.data.message || "创建失败");
            }
        } else if (refVal17.value) {
            const obj = {
                campusId: refVal18.value.campusId,
                name: refVal18.value.name,
                code: refVal18.value.code
            };
            const val1 = await updateAdminBuildings(refVal17.value.id, obj);
            if (val1.data.code === 200) {
                useToast1.success("宿舍楼更新成功");
                zz14();
                await zz1();
            } else {
                useToast1.error(val1.data.message || "更新失败");
            }
        }
    } catch  {
        useToast1.error(refVal16.value === "create" ? "创建失败" : "更新失败");
    } finally{
        refVal19.value = false;
    }
}
async function zz16(val1) {
    try {
        const val2 = await updateAdminBuildings(val1.id, {
            status: val1.status === 1 ? 0 : 1
        });
        if (val2.data.code === 200) {
            useToast1.success(val1.status === 1 ? "已禁用" : "已启用");
            await zz1();
        } else {
            useToast1.error(val2.data.message || "操作失败");
        }
    } catch  {
        useToast1.error("操作失败");
    }
}
function zz17(val1) {
    refVal21.value = val1;
    refVal20.value = true;
}
async function zz18() {
    if (refVal21.value) {
        refVal22.value = true;
        try {
            const val1 = await deleteAdminBuildings(refVal21.value.id);
            if (val1.data.code === 200) {
                useToast1.success("宿舍楼已删除");
                refVal20.value = false;
                refVal21.value = null;
                await zz1();
            } else {
                useToast1.error(val1.data.message || "删除失败");
            }
        } catch  {
            useToast1.error("删除失败");
        } finally{
            refVal22.value = false;
        }
    }
}
function zz19() {
    refVal20.value = false;
    refVal21.value = null;
}
async function zz20(val1) {
    refVal24.value = val1;
    refVal26.value = true;
    refVal23.value = true;
    try {
        const val2 = await getBuildingsTimePeriods(val1.id);
        if (val2.data.code === 200) {
            refVal25.value = val2.data.data;
        } else {
            useToast1.error(val2.data.message || "获取时段列表失败");
        }
    } catch  {
        useToast1.error("获取时段列表失败");
    } finally{
        refVal26.value = false;
    }
}
function zz21() {
    refVal23.value = false;
    refVal24.value = null;
    refVal25.value = [];
}
function zz22(val1) {
    return refVal25.value.some((val2)=>val2.id === val1);
}
async function zz23(val1) {
    if (!refVal24.value) {
        return;
    }
    const val2 = zz22(val1.id);
    try {
        if (val2) {
            const val3 = await deleteAdminBuildingsTimePeriods({
                buildingId: refVal24.value.id,
                timePeriodId: val1.id
            });
            if (val3.data.code === 200) {
                useToast1.success("已移除时段");
                refVal25.value = refVal25.value.filter((val4)=>val4.id !== val1.id);
            } else {
                useToast1.error(val3.data.message || "操作失败");
            }
        } else {
            const val3 = await createAdminBuildingsTimePeriods({
                buildingId: refVal24.value.id,
                timePeriodId: val1.id
            });
            if (val3.data.code === 200) {
                useToast1.success("已添加时段");
                refVal25.value.push(val1);
            } else {
                useToast1.error(val3.data.message || "操作失败");
            }
        }
    } catch  {
        useToast1.error("操作失败");
    }
}
function zz24() {
    refVal29.value = "create";
    refVal30.value = null;
    refVal31.value = {
        name: "",
        code: "",
        description: "",
        sortOrder: 0
    };
    refVal28.value = true;
}
function zz25(val1) {
    refVal29.value = "edit";
    refVal30.value = val1;
    refVal31.value = {
        name: val1.name,
        code: val1.code,
        description: val1.description || "",
        sortOrder: val1.sortOrder
    };
    refVal28.value = true;
}
function zz26() {
    refVal28.value = false;
    refVal30.value = null;
}
async function zz27() {
    if (!refVal31.value.name.trim() || !refVal31.value.code.trim()) {
        useToast1.error("请填写完整信息");
        return;
    }
    refVal32.value = true;
    try {
        if (refVal29.value === "create") {
            const val1 = await createAdminResourceTimePeriods(refVal31.value);
            if (val1.data.code === 200) {
                useToast1.success("铃声时段创建成功");
                zz26();
                await zz2();
            } else {
                useToast1.error(val1.data.message || "创建失败");
            }
        } else if (refVal30.value) {
            const obj = {
                name: refVal31.value.name,
                code: refVal31.value.code,
                description: refVal31.value.description,
                sortOrder: refVal31.value.sortOrder
            };
            const val1 = await updateAdminResourceTimePeriods(refVal30.value.id, obj);
            if (val1.data.code === 200) {
                useToast1.success("铃声时段更新成功");
                zz26();
                await zz2();
            } else {
                useToast1.error(val1.data.message || "更新失败");
            }
        }
    } catch  {
        useToast1.error(refVal29.value === "create" ? "创建失败" : "更新失败");
    } finally{
        refVal32.value = false;
    }
}
async function zz28(val1) {
    try {
        const val2 = await updateAdminResourceTimePeriods(val1.id, {
            status: val1.status === 1 ? 0 : 1
        });
        if (val2.data.code === 200) {
            useToast1.success(val1.status === 1 ? "已禁用" : "已启用");
            await zz2();
        } else {
            useToast1.error(val2.data.message || "操作失败");
        }
    } catch  {
        useToast1.error("操作失败");
    }
}
function zz29(val1) {
    refVal34.value = val1;
    refVal33.value = true;
}
async function zz30() {
    if (refVal34.value) {
        refVal35.value = true;
        try {
            const val1 = await deleteAdminResourceTimePeriods(refVal34.value.id);
            if (val1.data.code === 200) {
                useToast1.success("铃声时段已删除");
                refVal33.value = false;
                refVal34.value = null;
                await zz2();
            } else {
                useToast1.error(val1.data.message || "删除失败");
            }
        } catch  {
            useToast1.error("删除失败");
        } finally{
            refVal35.value = false;
        }
    }
}
function zz31() {
    refVal33.value = false;
    refVal34.value = null;
}
function zz32(status) {
    if (status === 1) {
        return {
            label: "启用",
            class: "status-enabled"
        };
    }
    return {
        label: "禁用",
        class: "status-disabled"
    };
}
function zz33(createdAt) {
    return new Date(createdAt).toLocaleDateString("zh-CN", {
        year: "numeric",
        month: "2-digit",
        day: "2-digit"
    });
}
function zz34(campusId) {
    return refVal5.value.find((val2)=>val2.id === campusId)?.name || "未知校区";
}
onMounted(()=>{
    if (!useUserStore1.isLoggedIn || !useUserStore1.canManageCampaigns) {
        useToast1.error("无权访问此页面");
        useRouter1.push("/");
        return;
    }
    zz3();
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
        <div class="page-header-section"><div class="header-main"><div class="header-text"><h1 class="page-title">宿舍管理</h1><p class="page-subtitle">管理校区、宿舍楼和铃声时段</p></div></div></div>
        <div v-if="refVal" class="loading-container">
          <div class="loading-spinner" />
          <p>加载中...</p>
        </div>
        <template v-else>
          <div class="status-tabs">
            <button class="status-tab" :class='{ active: refVal2 === "campus" }' @click='refVal2 = "campus"'> 校区 </button>
            <button class="status-tab" :class='{ active: refVal2 === "building" }' @click='refVal2 = "building"'> 宿舍楼 </button>
            <button class="status-tab" :class='{ active: refVal2 === "timePeriod" }' @click='refVal2 = "timePeriod"'> 铃声时段 </button>
          </div>
          <div class="content-slide-wrapper" :class='{ "slide-left": refVal4 &amp;&amp; refVal3 === "left", "slide-right": refVal4 &amp;&amp; refVal3 === "right" }'>
            <template v-if="refVal2 === 'campus'">
              <div class="tab-header">
                <span class="tab-count">共 {{ refVal5.length }} 个校区</span>
                <button class="action-button primary" @click="zz4">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <line x1="12" y1="5" x2="12" y2="19" />
                    <line x1="5" y1="12" x2="19" y2="12" />
                  </svg>
                   添加校区 
                </button>
              </div>
              <div v-if="refVal5.length === 0" class="empty-container">
                <div class="empty-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                    <path d="M3 21h18M3 7v14M21 7v14M6 11h4M6 15h4M14 11h4M14 15h4M12 3l9 4H3l9-4z" />
                  </svg>
                </div>
                <h2>暂无校区</h2>
                <p>还没有创建任何校区</p>
                <button class="empty-action-btn" @click="zz4">创建第一个校区</button>
              </div>
              <div v-else class="items-list">
                <div v-for="item in refVal5" :key="item.id" class="item-card">
                  <div class="item-info">
                    <div class="item-header">
                      <h3 class="item-name">{{ item.name }}</h3>
                      <span class="status-badge" :class="zz32(item.status).class">{{ zz32(item.status).label }}</span>
                    </div>
                    <div class="item-meta">
                      <span class="meta-item">代码: {{ item.code }}</span>
                      <span class="meta-divider">·</span>
                      <span class="meta-item">{{ zz33(item.createdAt) }}</span>
                    </div>
                  </div>
                  <div class="item-actions">
                    <button class="action-btn toggle" :class='{ "is-enabled": item.status === 1 }' @click="zz8(item)">{{ item.status === 1 ? "禁用" : "启用" }}</button>
                    <button class="action-btn edit" @click="zz5(item)">编辑</button>
                    <button class="action-btn delete" @click="zz9(item)">删除</button>
                  </div>
                </div>
              </div>
            </template>
            <template v-if="refVal2 === 'building'">
              <div class="tab-header">
                <span class="tab-count">共 {{ refVal14.length }} 栋宿舍楼</span>
                <button class="action-button primary" @click="zz12">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <line x1="12" y1="5" x2="12" y2="19" />
                    <line x1="5" y1="12" x2="19" y2="12" />
                  </svg>
                   添加宿舍楼 
                </button>
              </div>
              <div v-if="refVal14.length === 0" class="empty-container">
                <div class="empty-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="4" y="2" width="16" height="20" rx="2"></rect><line x1="9" y1="7" x2="15" y2="7"></line><line x1="9" y1="11" x2="15" y2="11"></line><line x1="9" y1="15" x2="15" y2="15"></line></svg></div><h2>暂无宿舍楼</h2>
                <p>{{ refVal5.length === 0 ? "请先创建校区" : "还没有创建任何宿舍楼" }}</p>
                <button v-if="refVal5.length > 0" class="empty-action-btn" @click="zz12"> 创建第一栋宿舍楼 </button>
              </div>
              <div v-else class="items-list">
                <div v-for="item in refVal14" :key="item.id" class="item-card">
                  <div class="item-info">
                    <div class="item-header">
                      <h3 class="item-name">{{ item.name }}</h3>
                      <span class="status-badge" :class="zz32(item.status).class">{{ zz32(item.status).label }}</span>
                    </div>
                    <div class="item-meta">
                      <span class="meta-item">{{ zz34(item.campusId) }}</span>
                      <span class="meta-divider">·</span>
                      <span class="meta-item">代码: {{ item.code }}</span>
                      <span class="meta-divider">·</span>
                      <span class="meta-item">{{ zz33(item.createdAt) }}</span>
                    </div>
                  </div>
                  <div class="item-actions">
                    <button class="action-btn link" @click="zz20(item)">时段</button>
                    <button class="action-btn toggle" :class='{ "is-enabled": item.status === 1 }' @click="zz16(item)">{{ item.status === 1 ? "禁用" : "启用" }}</button>
                    <button class="action-btn edit" @click="zz13(item)">编辑</button>
                    <button class="action-btn delete" @click="zz17(item)">删除</button>
                  </div>
                </div>
              </div>
            </template>
            <template v-if="refVal2 === 'timePeriod'">
              <div class="tab-header">
                <span class="tab-count">共 {{ refVal27.length }} 个时段</span>
                <button class="action-button primary" @click="zz24">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <line x1="12" y1="5" x2="12" y2="19" />
                    <line x1="5" y1="12" x2="19" y2="12" />
                  </svg>
                   添加时段 
                </button>
              </div>
              <div v-if="refVal27.length === 0" class="empty-container">
                <div class="empty-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                    <circle cx="12" cy="12" r="10" />
                    <polyline points="12 6 12 12 16 14" />
                  </svg>
                </div>
                <h2>暂无铃声时段</h2>
                <p>还没有创建任何铃声时段</p>
                <button class="empty-action-btn" @click="zz24">创建第一个时段</button>
              </div>
              <div v-else class="items-list">
                <div v-for="item in refVal27" :key="item.id" class="item-card">
                  <div class="item-info">
                    <div class="item-header">
                      <h3 class="item-name">{{ item.name }}</h3>
                      <span class="status-badge" :class="zz32(item.status).class">{{ zz32(item.status).label }}</span>
                    </div>
                    <p v-if="item.description" class="item-desc">{{ item.description }}</p>
                    <div class="item-meta">
                      <span class="meta-item">代码: {{ item.code }}</span>
                      <span class="meta-divider">·</span>
                      <span class="meta-item">排序: {{ item.sortOrder }}</span>
                      <span class="meta-divider">·</span>
                      <span class="meta-item">{{ zz33(item.createdAt) }}</span>
                    </div>
                  </div>
                  <div class="item-actions">
                    <button class="action-btn toggle" :class='{ "is-enabled": item.status === 1 }' @click="zz28(item)">{{ item.status === 1 ? "禁用" : "启用" }}</button>
                    <button class="action-btn edit" @click="zz25(item)">编辑</button>
                    <button class="action-btn delete" @click="zz29(item)">删除</button>
                  </div>
                </div>
              </div>
            </template>
          </div>
        </template>
      </div>
    </main>
    <PageFooter />
    <Transition name="modal-fade">
      <template v-slot:default>
        <div v-if="refVal6" class="modal-overlay" @click.self="zz6">
          <Transition name="modal-scale" appear>
            <template v-slot:default>
              <div v-if="refVal6" class="modal-content" @click.stop>
                <h3 class="modal-title">{{ refVal7 === "create" ? "添加校区" : "编辑校区" }}</h3>
                <div class="form-group">
                  <label class="form-label">校区名称</label>
                  <input type="text" class="form-input" placeholder="例如：南校区" maxlength="50" v-model="refVal9.name" />
                </div>
                <div class="form-group">
                  <label class="form-label">校区代码</label>
                  <input type="text" class="form-input" placeholder="例如：SOUTH" maxlength="20" v-model="refVal9.code" />
                </div>
                <div class="modal-actions">
                  <button class="modal-btn cancel" @click="zz6" :disabled="refVal10">取消</button>
                  <button class="modal-btn confirm" @click="zz7" :disabled="refVal10">{{ refVal10 ? "保存中..." : "保存" }}</button>
                </div>
              </div>
            </template>
          </Transition>
        </div>
      </template>
    </Transition>
    <Transition name="modal-fade">
      <template v-slot:default>
        <div v-if="refVal15" class="modal-overlay" @click.self="zz14">
          <Transition name="modal-scale" appear>
            <template v-slot:default>
              <div v-if="refVal15" class="modal-content" @click.stop>
                <h3 class="modal-title">{{ refVal16 === "create" ? "添加宿舍楼" : "编辑宿舍楼" }}</h3>
                <div class="form-group">
                  <label class="form-label">所属校区</label>
                  <select class="form-select" v-model="refVal18.campusId">
                    <option v-for="item in refVal5" :key="item.id" :value="item.id">{{ item.name }}</option>
                  </select>
                </div>
                <div class="form-group">
                  <label class="form-label">宿舍楼名称</label>
                  <input type="text" class="form-input" placeholder="例如：1号楼" maxlength="50" v-model="refVal18.name" />
                </div>
                <div class="form-group">
                  <label class="form-label">宿舍楼代码</label>
                  <input type="text" class="form-input" placeholder="例如：B1" maxlength="20" v-model="refVal18.code" />
                </div>
                <div class="modal-actions">
                  <button class="modal-btn cancel" @click="zz14" :disabled="refVal19">取消</button>
                  <button class="modal-btn confirm" @click="zz15" :disabled="refVal19">{{ refVal19 ? "保存中..." : "保存" }}</button>
                </div>
              </div>
            </template>
          </Transition>
        </div>
      </template>
    </Transition>
    <Transition name="modal-fade">
      <template v-slot:default>
        <div v-if="refVal28" class="modal-overlay" @click.self="zz26">
          <Transition name="modal-scale" appear>
            <template v-slot:default>
              <div v-if="refVal28" class="modal-content" @click.stop>
                <h3 class="modal-title">{{ refVal29 === "create" ? "添加铃声时段" : "编辑铃声时段" }}</h3>
                <div class="form-group">
                  <label class="form-label">时段名称</label>
                  <input type="text" class="form-input" placeholder="例如：起床铃" maxlength="50" v-model="refVal31.name" />
                </div>
                <div class="form-group">
                  <label class="form-label">时段代码</label>
                  <input type="text" class="form-input" placeholder="例如：WAKE_UP" maxlength="20" v-model="refVal31.code" />
                </div>
                <div class="form-group">
                  <label class="form-label">时段描述</label>
                  <textarea class="form-textarea" placeholder="例如：早上起床铃声" maxlength="200" rows="3" v-model="refVal31.description" />
                </div>
                <div class="form-group">
                  <label class="form-label">排序顺序</label>
                  <input type="number" class="form-input" placeholder="数值越小越靠前" v-model.number="refVal31.sortOrder" />
                </div>
                <div class="modal-actions">
                  <button class="modal-btn cancel" @click="zz26" :disabled="refVal32">取消</button>
                  <button class="modal-btn confirm" @click="zz27" :disabled="refVal32">{{ refVal32 ? "保存中..." : "保存" }}</button>
                </div>
              </div>
            </template>
          </Transition>
        </div>
      </template>
    </Transition>
    <Transition name="modal-fade">
      <template v-slot:default>
        <div v-if="refVal23" class="modal-overlay" @click.self="zz21">
          <Transition name="modal-scale" appear>
            <template v-slot:default>
              <div v-if="refVal23" class="modal-content modal-lg" @click.stop>
                <h3 class="modal-title">管理铃声时段 - {{ refVal24?.name }}</h3>
                <p class="modal-subtitle">选择该宿舍楼适用的铃声时段</p>
                <div v-if="refVal26" class="modal-loading">
                  <div class="loading-spinner" />
                  <p>加载中...</p>
                </div>
                <div v-else class="time-period-list">
                  <div v-for="item in refVal27" :key="item.id" class="time-period-item" :class='{ "is-linked": zz22(item.id) }' @click="zz23(item)">
                    <div class="tp-info">
                      <span class="tp-name">{{ item.name }}</span>
                      <span class="tp-code">{{ item.code }}</span>
                    </div>
                    <div class="tp-check">
                      <svg v-if="zz22(item.id)" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3">
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                    </div>
                  </div>
                </div>
                <div class="modal-actions">
                  <button class="modal-btn cancel" @click="zz21">完成</button>
                </div>
              </div>
            </template>
          </Transition>
        </div>
      </template>
    </Transition>
    <Transition name="modal-fade">
      <template v-slot:default>
        <div v-if="refVal11" class="modal-overlay" @click.self="zz11">
          <Transition name="modal-scale" appear>
            <template v-slot:default>
              <div v-if="refVal11" class="modal-content" @click.stop>
                <h3 class="modal-title">确认删除</h3>
                <p class="modal-desc"> 确定要删除校区"{{ refVal12?.name }}"吗？此操作不可撤销。 </p>
                <div class="modal-actions">
                  <button class="modal-btn cancel" @click="zz11" :disabled="refVal13">取消</button>
                  <button class="modal-btn confirm danger" @click="zz10" :disabled="refVal13">{{ refVal13 ? "删除中..." : "确认删除" }}</button>
                </div>
              </div>
            </template>
          </Transition>
        </div>
      </template>
    </Transition>
    <Transition name="modal-fade">
      <template v-slot:default>
        <div v-if="refVal20" class="modal-overlay" @click.self="zz19">
          <Transition name="modal-scale" appear>
            <template v-slot:default>
              <div v-if="refVal20" class="modal-content" @click.stop>
                <h3 class="modal-title">确认删除</h3>
                <p class="modal-desc"> 确定要删除宿舍楼"{{ refVal21?.name }}"吗？此操作不可撤销。 </p>
                <div class="modal-actions">
                  <button class="modal-btn cancel" @click="zz19" :disabled="refVal22">取消</button>
                  <button class="modal-btn confirm danger" @click="zz18" :disabled="refVal22">{{ refVal22 ? "删除中..." : "确认删除" }}</button>
                </div>
              </div>
            </template>
          </Transition>
        </div>
      </template>
    </Transition>
    <Transition name="modal-fade">
      <template v-slot:default>
        <div v-if="refVal33" class="modal-overlay" @click.self="zz31">
          <Transition name="modal-scale" appear>
            <template v-slot:default>
              <div v-if="refVal33" class="modal-content" @click.stop>
                <h3 class="modal-title">确认删除</h3>
                <p class="modal-desc"> 确定要删除铃声时段"{{ refVal34?.name }}"吗？此操作不可撤销。 </p>
                <div class="modal-actions">
                  <button class="modal-btn cancel" @click="zz31" :disabled="refVal35">取消</button>
                  <button class="modal-btn confirm danger" @click="zz30" :disabled="refVal35">{{ refVal35 ? "删除中..." : "确认删除" }}</button>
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
 * Source : assets/DormManagePage-DQ_E5nzr.css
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
  animation: spin-b1c9bdaf .8s linear infinite;
  margin-bottom: var(--spacing-md);
}
/* ── 动画关键帧 @keyframes ── */
@keyframes spin-b1c9bdaf {
  to {
    transform: rotate(360deg);
  }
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
  min-width: 80px;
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
  animation: slideInFromRight-b1c9bdaf .3s ease;
}
.content-slide-wrapper.slide-right {
  animation: slideInFromLeft-b1c9bdaf .3s ease;
}
/* ── 动画关键帧 @keyframes ── */
@keyframes slideInFromRight-b1c9bdaf {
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
@keyframes slideInFromLeft-b1c9bdaf {
  0% {
    opacity: 0;
    transform: translate(-30px);
  }
  to {
    opacity: 1;
    transform: translate(0);
  }
}
.tab-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: var(--spacing-md);
}
.tab-count {
  font-size: var(--text-sm);
  color: var(--color-text-secondary);
}
.action-button {
  display: flex;
  align-items: center;
  gap: var(--spacing-xs);
  padding: var(--spacing-xs) var(--spacing-sm);
  font-size: var(--text-xs);
  font-weight: var(--font-medium);
  border: none;
  border-radius: var(--radius-md);
  cursor: pointer;
  transition: all var(--transition-fast);
}
.action-button svg {
  width: 14px;
  height: 14px;
}
.action-button.primary {
  background: var(--color-primary);
  color: #fff;
}
.action-button.primary:hover {
  background: var(--color-primary-dark);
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
  margin-bottom: var(--spacing-md);
}
.empty-action-btn {
  padding: var(--spacing-sm) var(--spacing-lg);
  font-size: var(--text-sm);
  font-weight: var(--font-medium);
  color: #fff;
  background: var(--color-primary);
  border: none;
  border-radius: var(--radius-md);
  cursor: pointer;
  transition: all var(--transition-fast);
}
.empty-action-btn:hover {
  background: var(--color-primary-dark);
}
.items-list {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-sm);
}
.item-card {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-sm);
  padding: var(--spacing-md);
  background: var(--color-card);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  transition: all var(--transition-fast);
}
.item-card:hover {
  border-color: var(--color-primary);
  box-shadow: 0 2px 8px #0000000f;
}
.item-info {
  flex: 1;
  min-width: 0;
}
.item-header {
  display: flex;
  align-items: center;
  gap: var(--spacing-sm);
  margin-bottom: 4px;
  flex-wrap: wrap;
}
.item-name {
  font-size: var(--text-sm);
  font-weight: var(--font-semibold);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.item-desc {
  font-size: var(--text-xs);
  color: var(--color-text-secondary);
  margin-bottom: 4px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.status-badge {
  font-size: 10px;
  font-weight: var(--font-semibold);
  padding: 2px 6px;
  border-radius: var(--radius-sm);
  flex-shrink: 0;
}
.status-badge.status-enabled {
  background: var(--color-success-bg);
  color: var(--color-success);
}
.status-badge.status-disabled {
  background: var(--color-border);
  color: var(--color-text-tertiary);
}
.item-meta {
  display: flex;
  align-items: center;
  gap: var(--spacing-xs);
  font-size: var(--text-xs);
  color: var(--color-text-placeholder);
  flex-wrap: wrap;
}
.meta-divider {
  color: var(--color-border);
}
.item-actions {
  display: flex;
  align-items: center;
  gap: var(--spacing-xs);
  flex-wrap: wrap;
}
.action-btn {
  padding: 4px 10px;
  font-size: var(--text-xs);
  font-weight: var(--font-medium);
  border: none;
  border-radius: var(--radius-md);
  cursor: pointer;
  transition: all var(--transition-fast);
}
.action-btn.toggle {
  background: var(--color-warning-bg);
  color: var(--color-warning);
}
.action-btn.toggle:hover {
  background: var(--color-warning);
  color: #fff;
}
.action-btn.toggle.is-enabled {
  background: var(--color-border);
  color: var(--color-text-secondary);
}
.action-btn.toggle.is-enabled:hover {
  background: var(--color-text-secondary);
  color: #fff;
}
.action-btn.link {
  background: var(--color-info-bg);
  color: var(--color-info);
}
.action-btn.link:hover {
  background: var(--color-info);
  color: #fff;
}
.action-btn.edit {
  background: var(--color-primary-bg);
  color: var(--color-primary);
}
.action-btn.edit:hover {
  background: var(--color-primary);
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
  max-height: 80vh;
  overflow-y: auto;
}
.modal-content.modal-lg {
  max-width: 500px;
}
.modal-title {
  font-size: var(--text-lg);
  font-weight: var(--font-semibold);
  margin-bottom: var(--spacing-sm);
}
.modal-subtitle {
  font-size: var(--text-sm);
  color: var(--color-text-secondary);
  margin-bottom: var(--spacing-md);
}
.modal-desc {
  font-size: var(--text-sm);
  color: var(--color-text-secondary);
  margin-bottom: var(--spacing-lg);
}
.modal-loading {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: var(--spacing-lg);
  color: var(--color-text-secondary);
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
.form-group {
  margin-bottom: var(--spacing-md);
}
.form-label {
  display: block;
  font-size: var(--text-sm);
  font-weight: var(--font-medium);
  margin-bottom: var(--spacing-xs);
  color: var(--color-text);
}
.form-input,
.form-select,
.form-textarea {
  width: 100%;
  padding: var(--spacing-sm) var(--spacing-md);
  font-size: var(--text-sm);
  color: var(--color-text);
  background: var(--color-bg);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  transition: all var(--transition-fast);
}
.form-input:focus,
.form-select:focus,
.form-textarea:focus {
  outline: none;
  border-color: var(--color-primary);
  box-shadow: 0 0 0 3px var(--color-primary-bg);
}
.form-input::placeholder,
.form-textarea::placeholder {
  color: var(--color-text-placeholder);
}
.form-textarea {
  resize: vertical;
  min-height: 80px;
}
.time-period-list {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-xs);
  margin-bottom: var(--spacing-md);
}
.time-period-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: var(--spacing-sm) var(--spacing-md);
  background: var(--color-bg);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  cursor: pointer;
  transition: all var(--transition-fast);
}
.time-period-item:hover {
  border-color: var(--color-primary);
}
.time-period-item.is-linked {
  background: var(--color-primary-bg);
  border-color: var(--color-primary);
}
.tp-info {
  display: flex;
  flex-direction: column;
  gap: 2px;
}
.tp-name {
  font-size: var(--text-sm);
  font-weight: var(--font-medium);
}
.tp-code {
  font-size: var(--text-xs);
  color: var(--color-text-secondary);
}
.tp-check {
  width: 20px;
  height: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--color-primary);
}
.tp-check svg {
  width: 16px;
  height: 16px;
}
/* ── 媒体查询 @media ── */
@media (min-width: 768px) {
  .item-card {
    flex-direction: row;
    align-items: center;
  }
  .item-actions {
    flex-shrink: 0;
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
  .action-button {
    padding: var(--spacing-sm) var(--spacing-md);
    font-size: var(--text-sm);
  }
  .action-button svg {
    width: 16px;
    height: 16px;
  }
  .item-name {
    font-size: var(--text-base);
  }
  .item-desc,
  .item-meta {
    font-size: var(--text-sm);
  }
  .status-badge {
    font-size: var(--text-xs);
    padding: 3px 8px;
  }
  .action-btn {
    padding: 6px 14px;
    font-size: var(--text-sm);
  }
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
</style>
