import { onMounted, ref, useRouter, useToast } from "@/shared/runtime";
<script setup>
import { PageBreadcrumb } from "@/components/PageBreadcrumb.vue";
import { PageFooter } from "@/components/PageFooter.vue";
import { PageHeader } from "@/components/PageHeader.vue";
import { createAdminTallyActivities } from "@/api/tally";
import { deleteAdminTallyActivities } from "@/api/tally";
import { getAdminTallyActivities } from "@/api/tally";


import { updateAdminTallyActivities } from "@/api/tally";


const useRouter1 = useRouter();
const useToast1 = useToast();
const refVal = ref(true);
const refVal2 = ref([]);
const refVal3 = ref(false);
const refVal4 = ref("");
const refVal5 = ref(false);
function zz0(status) {
    switch(status){
        case 0:
            return "待开始";
        case 1:
            return "进行中";
        default:
            return "已结束";
    }
}
function zz1(status) {
    switch(status){
        case 0:
            return "pending";
        case 1:
            return "live";
        default:
            return "ended";
    }
}
function zz2(createdAt) {
    if (createdAt) {
        return new Date(createdAt).toLocaleString("zh-CN");
    }
    return "—";
}
async function zz3() {
    refVal.value = true;
    try {
        const val1 = await getAdminTallyActivities();
        if (val1.data.code === 200) {
            refVal2.value = val1.data.data || [];
        } else {
            useToast1.error(val1.data.message || "加载失败");
        }
    } catch (error) {
        useToast1.error(error?.message || "网络错误");
    } finally{
        refVal.value = false;
    }
}
function onClick() {
    refVal4.value = "";
    refVal3.value = true;
}
function zz5() {
    if (!refVal5.value) {
        refVal3.value = false;
    }
}
async function zz6() {
    const val1 = refVal4.value.trim();
    if (!val1) {
        useToast1.warning("请输入活动标题");
        return;
    }
    refVal5.value = true;
    try {
        const val2 = await createAdminTallyActivities(val1);
        if (val2.data.code === 200) {
            useToast1.success("已创建");
            refVal3.value = false;
            await zz3();
        } else {
            useToast1.error(val2.data.message || "创建失败");
        }
    } catch (error) {
        useToast1.error(error?.message || "网络错误");
    } finally{
        refVal5.value = false;
    }
}
async function zz7(val1, { target }) {
    const status = Number(target.value);
    if (status !== val1.status) {
        try {
            const val5 = await updateAdminTallyActivities(val1.id, {
                status
            });
            if (val5.data.code === 200) {
                useToast1.success("状态已更新");
                await zz3();
            } else {
                useToast1.error(val5.data.message || "更新失败");
                target.value = String(val1.status);
            }
        } catch (error) {
            useToast1.error(error?.message || "网络错误");
            target.value = String(val1.status);
        }
    }
}
async function zz8(val1) {
    if (confirm(`确认删除活动「${val1.title}」？
候选人与唱票记录将一并删除，不可恢复。`)) {
        try {
            const val2 = await deleteAdminTallyActivities(val1.id);
            if (val2.data.code === 200) {
                useToast1.success("已删除");
                await zz3();
            } else {
                useToast1.error(val2.data.message || "删除失败");
            }
        } catch (error) {
            useToast1.error(error?.message || "网络错误");
        }
    }
}
function zz9(val1) {
    useRouter1.push(`/admin/tally/activities/${val1}/edit`);
}
function zz10(val1) {
    useRouter1.push(`/admin/tally/activities/${val1}/control`);
}
function zz11(val1) {
    return `${window.location.origin}/tally/screen/${val1}`;
}
function zz12(val1) {
    const val2 = zz11(val1);
    navigator.clipboard.writeText(val2).then(()=>useToast1.success(`已复制大屏链接：${val2}`), ()=>useToast1.error(`复制失败：${val2}`));
}
function zz13(val1) {
    window.open(zz11(val1), "_blank", "noopener,noreferrer");
}
onMounted(zz3);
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
              <h1 class="page-title">实时唱票管理</h1>
              <p class="page-subtitle">管理活动、候选人、唱票控制台</p>
            </div>
            <div class="header-actions">
              <button class="action-button primary" @click="onClick">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <line x1="12" y1="5" x2="12" y2="19" />
                  <line x1="5" y1="12" x2="19" y2="12" />
                </svg>
                 新建活动 
              </button>
            </div>
          </div>
        </div>
        <div v-if="refVal" class="loading-container">
          <div class="loading-spinner" />
          <p>加载中...</p>
        </div>
        <template v-else>
          <div v-if="refVal2.length === 0" class="empty-container">
            <div class="empty-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
              </svg>
            </div>
            <h2>暂无唱票活动</h2>
            <p>点击右上角「新建活动」开始</p>
            <button class="empty-action-btn" @click="onClick">新建第一个活动</button>
          </div>
          <div v-else class="table-wrapper">
            <table class="data-table">
              <thead>
                <tr>
                  <th>标题</th>
                  <th class="col-status">状态</th>
                  <th class="col-time">创建时间</th>
                  <th class="col-actions">操作</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="item in refVal2" :key="item.id">
                  <td class="cell-title">{{ item.title }}</td>
                  <td>
                    <span class="badge" :class="zz1(item.status)">{{ zz0(item.status) }}</span>
                  </td>
                  <td class="cell-time">{{ zz2(item.createdAt) }}</td>
                  <td>
                    <div class="row-actions">
                      <button class="act-btn" @click="zz9(item.id)">配置候选人</button>
                      <button class="act-btn primary" @click="zz10(item.id)">唱票控制台</button>
                      <button class="act-btn" @click="zz13(item.id)">打开大屏</button>
                      <button class="act-btn" @click="zz12(item.id)">复制大屏链接</button>
                      <select class="status-select" :value="item.status" @change="zz7(item, $event)">
                        <option :value="0">待开始</option>
                        <option :value="1">进行中</option>
                        <option :value="2">已结束</option>
                      </select>
                      <button class="act-btn danger" @click="zz8(item)">删除</button>
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </template>
      </div>
    </main>
    <PageFooter />
    <div v-if="refVal3" class="modal-mask" @click.self="zz5">
      <div class="modal">
        <header class="modal-head">
          <h2>新建活动</h2>
          <button class="modal-close" @click="zz5">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </header>
        <div class="modal-body">
          <div class="form-group">
            <label class="form-label">活动标题</label>
            <input type="text" class="form-input" placeholder="例：2026 年校园歌手大赛决赛" @keydown.enter="zz6" v-model="refVal4" />
          </div>
        </div>
        <div class="modal-foot">
          <button class="modal-btn ghost" :disabled="refVal5" @click="zz5">取消</button>
          <button class="modal-btn primary" :disabled="refVal5" @click="zz6">{{ refVal5 ? "创建中..." : "确认创建" }}</button>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped src="@/styles/pages/TallyActivitiesPage.css"></style>
