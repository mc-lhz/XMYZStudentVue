import { withDirectives, http, onMounted, ref, useRouter, useToast, useUserStore, watch } from "@/shared/runtime";
<script setup>
import { PageBreadcrumb } from "@/components/PageBreadcrumb.vue";
import { PageFooter } from "@/components/PageFooter.vue";
import { PageHeader } from "@/components/PageHeader.vue";









function zz0(val, status) {
    return http.get("/admin/messages/templates", {
        params: {
            type: val,
            status
        }
    });
}
function zz1(val) {
    return http.post("/admin/messages/templates", val);
}
function zz2(val, val2) {
    return http.put(`/admin/messages/templates/${val}`, val2);
}
function zz3(val) {
    return http.delete(`/admin/messages/templates/${val}`);
}
function zz4(zz5 = {}) {
    return http.get("/admin/messages", {
        params: {
            userId: zz5.userId,
            type: zz5.type,
            isRead: zz5.isRead,
            keyword: zz5.keyword,
            page: zz5.page || 1,
            size: zz5.size || 20
        }
    });
}
function zz6(val) {
    return http.post("/admin/messages/send", val);
}
function zz7(val) {
    return http.post("/admin/messages/broadcast", val);
}
function zz8(val) {
    return http.delete(`/admin/messages/${val}`);
}
function zz9(val) {
    return http.delete("/admin/messages/batch", {
        data: val
    });
}
function zz10() {
    return http.get("/admin/messages/stats");
}
const useRouter1 = useRouter();
const useUserStore1 = useUserStore();
const useToast1 = useToast();
const refVal = ref("messages");
const refVal2 = ref([]);
const refVal3 = ref(false);
const refVal4 = ref(1);
const refVal5 = ref(0);
const refVal6 = ref(20);
const refVal7 = ref("");
const refVal8 = ref("");
const refVal9 = ref([]);
const refVal10 = ref(false);
const refVal11 = ref(false);
const refVal12 = ref(null);
const refVal13 = ref([]);
const refVal14 = ref(false);
const refVal15 = ref("");
const refVal16 = ref(false);
const refVal17 = ref(false);
const refVal18 = ref(null);
const refVal19 = ref({
    code: "",
    titleTemplate: "",
    contentTemplate: "",
    type: "system",
    status: 1
});
const refVal20 = ref(false);
const refVal21 = ref(false);
const refVal22 = ref(null);
const refVal23 = ref(false);
const refVal24 = ref({
    userIds: "",
    type: "system",
    title: "",
    content: ""
});
const refVal25 = ref(false);
const refVal26 = ref(false);
const refVal27 = ref(null);
const refVal28 = ref(false);
const list = [
    {
        value: "ticket",
        label: "抢票"
    },
    {
        value: "rating",
        label: "社区"
    },
    {
        value: "contribution",
        label: "反馈"
    },
    {
        value: "system",
        label: "系统"
    }
];
const val2 = applyDirectives(()=>{
    if (refVal2.value.length === 0) {
        return false;
    }
    return refVal2.value.every((val1)=>refVal9.value.includes(val1.id));
});
async function zz11() {
    refVal3.value = true;
    try {
        const val1 = await zz4({
            type: refVal7.value || undefined,
            keyword: refVal8.value || undefined,
            page: refVal4.value,
            size: refVal6.value
        });
        if (val1.data.code === 200) {
            refVal2.value = val1.data.data.records;
            refVal5.value = val1.data.data.total;
        } else {
            useToast1.error(val1.data.message || "获取消息列表失败");
        }
    } catch  {
        useToast1.error("获取消息列表失败");
    } finally{
        refVal3.value = false;
    }
}
function zz12(val1) {
    refVal12.value = val1;
    refVal11.value = true;
}
function zz13(val1) {
    const val3 = refVal9.value.indexOf(val1);
    if (val3 === -1) {
        refVal9.value.push(val1);
    } else {
        refVal9.value.splice(val3, 1);
    }
}
function onChange() {
    if (val2.value) {
        refVal9.value = [];
    } else {
        refVal9.value = refVal2.value.map((val1)=>val1.id);
    }
}
async function zz15() {
    if (refVal9.value.length !== 0) {
        refVal10.value = true;
        try {
            const val1 = await zz9(refVal9.value);
            if (val1.data.code === 200) {
                useToast1.success("删除成功");
                refVal9.value = [];
                zz11();
            } else {
                useToast1.error(val1.data.message || "删除失败");
            }
        } catch  {
            useToast1.error("删除失败");
        } finally{
            refVal10.value = false;
        }
    }
}
async function zz16(id) {
    refVal22.value = {
        type: "message",
        id,
        name: "此消息"
    };
    refVal21.value = true;
}
async function zz17() {
    refVal14.value = true;
    try {
        const val1 = await zz0(refVal15.value || undefined);
        if (val1.data.code === 200) {
            refVal13.value = val1.data.data;
        } else {
            useToast1.error(val1.data.message || "获取模板列表失败");
        }
    } catch  {
        useToast1.error("获取模板列表失败");
    } finally{
        refVal14.value = false;
    }
}
function zz18() {
    refVal17.value = false;
    refVal18.value = null;
    refVal19.value = {
        code: "",
        titleTemplate: "",
        contentTemplate: "",
        type: "system",
        status: 1
    };
    refVal16.value = true;
}
function zz19(val1) {
    refVal17.value = true;
    refVal18.value = val1;
    refVal19.value = {
        code: val1.code,
        titleTemplate: val1.titleTemplate,
        contentTemplate: val1.contentTemplate,
        type: val1.type,
        status: val1.status
    };
    refVal16.value = true;
}
function zz20() {
    refVal16.value = false;
    refVal18.value = null;
}
async function zz21() {
    if (!refVal19.value.code.trim()) {
        useToast1.warning("请输入模板代码");
        return;
    }
    if (!refVal19.value.titleTemplate.trim()) {
        useToast1.warning("请输入标题模板");
        return;
    }
    if (!refVal19.value.contentTemplate.trim()) {
        useToast1.warning("请输入内容模板");
        return;
    }
    refVal20.value = true;
    try {
        if (refVal17.value && refVal18.value) {
            const val1 = await zz2(refVal18.value.id, {
                titleTemplate: refVal19.value.titleTemplate,
                contentTemplate: refVal19.value.contentTemplate,
                type: refVal19.value.type,
                status: refVal19.value.status
            });
            if (val1.data.code === 200) {
                useToast1.success("更新成功");
                zz20();
                zz17();
            } else {
                useToast1.error(val1.data.message || "更新失败");
            }
        } else {
            const val1 = await zz1({
                code: refVal19.value.code,
                titleTemplate: refVal19.value.titleTemplate,
                contentTemplate: refVal19.value.contentTemplate,
                type: refVal19.value.type,
                status: refVal19.value.status
            });
            if (val1.data.code === 200) {
                useToast1.success("创建成功");
                zz20();
                zz17();
            } else {
                useToast1.error(val1.data.message || "创建失败");
            }
        }
    } catch  {
        useToast1.error(refVal17.value ? "更新失败" : "创建失败");
    } finally{
        refVal20.value = false;
    }
}
function zz22(val1) {
    refVal22.value = {
        type: "template",
        id: val1.id,
        name: val1.code
    };
    refVal21.value = true;
}
async function zz23() {
    if (refVal22.value) {
        refVal23.value = true;
        try {
            if (refVal22.value.type === "template") {
                const val1 = await zz3(refVal22.value.id);
                if (val1.data.code === 200) {
                    useToast1.success("删除成功");
                    zz17();
                } else {
                    useToast1.error(val1.data.message || "删除失败");
                }
            } else {
                const val1 = await zz8(refVal22.value.id);
                if (val1.data.code === 200) {
                    useToast1.success("删除成功");
                    zz11();
                    if (refVal11.value) {
                        refVal11.value = false;
                    }
                } else {
                    useToast1.error(val1.data.message || "删除失败");
                }
            }
            refVal21.value = false;
            refVal22.value = null;
        } catch  {
            useToast1.error("删除失败");
        } finally{
            refVal23.value = false;
        }
    }
}
async function zz24() {
    if (!refVal24.value.userIds.trim()) {
        useToast1.warning("请输入用户ID");
        return;
    }
    if (!refVal24.value.title.trim()) {
        useToast1.warning("请输入标题");
        return;
    }
    if (!refVal24.value.content.trim()) {
        useToast1.warning("请输入内容");
        return;
    }
    const userIds = refVal24.value.userIds.split(/[,，\s]+/).map((val3)=>parseInt(val3.trim())).filter((val3)=>!isNaN(val3));
    if (userIds.length === 0) {
        useToast1.warning("请输入有效的用户ID");
        return;
    }
    refVal25.value = true;
    try {
        const val3 = await zz6({
            userIds,
            type: refVal24.value.type,
            title: refVal24.value.title,
            content: refVal24.value.content
        });
        if (val3.data.code === 200) {
            useToast1.success(val3.data.data || "发送成功");
            refVal24.value = {
                userIds: "",
                type: "system",
                title: "",
                content: ""
            };
        } else {
            useToast1.error(val3.data.message || "发送失败");
        }
    } catch  {
        useToast1.error("发送失败");
    } finally{
        refVal25.value = false;
    }
}
async function zz25() {
    if (!refVal24.value.title.trim()) {
        useToast1.warning("请输入标题");
        return;
    }
    if (!refVal24.value.content.trim()) {
        useToast1.warning("请输入内容");
        return;
    }
    refVal26.value = true;
    try {
        const val1 = await zz7({
            title: refVal24.value.title,
            content: refVal24.value.content
        });
        if (val1.data.code === 200) {
            useToast1.success(val1.data.data || "广播任务已提交");
            refVal24.value = {
                userIds: "",
                type: "system",
                title: "",
                content: ""
            };
        } else {
            useToast1.error(val1.data.message || "广播失败");
        }
    } catch  {
        useToast1.error("广播失败");
    } finally{
        refVal26.value = false;
    }
}
async function zz26() {
    refVal28.value = true;
    try {
        const val1 = await zz10();
        if (val1.data.code === 200) {
            refVal27.value = val1.data.data;
        } else {
            useToast1.error(val1.data.message || "获取统计信息失败");
        }
    } catch  {
        useToast1.error("获取统计信息失败");
    } finally{
        refVal28.value = false;
    }
}
function zz27(val1) {
    return new Date(val1).toLocaleString("zh-CN");
}
function zz28(type) {
    return list.find((val3)=>val3.value === type)?.label || type;
}
watch(refVal, (val1)=>{
    if (val1 === "messages" && refVal2.value.length === 0) {
        zz11();
    } else if (val1 === "templates" && refVal13.value.length === 0) {
        zz17();
    } else if (val1 === "stats") {
        zz26();
    }
});
watch([
    refVal7,
    refVal8
], ()=>{
    refVal4.value = 1;
    refVal9.value = [];
    zz11();
});
watch(refVal15, ()=>{
    zz17();
});
onMounted(()=>{
    if (!useUserStore1.isLoggedIn || !useUserStore1.canManageMessages) {
        useToast1.error("无权访问此页面");
        useRouter1.push("/");
        return;
    }
    zz11();
});
</script>

<template>
  <div class="message-manage-page">
    <PageHeader back-to="/" />
    <main class="page-content">
      <div class="content-container">
        <div class="breadcrumb-wrapper">
          <PageBreadcrumb />
        </div>
        <div class="tabs-section">
          <div class="tabs-scroll">
            <button class="tab-btn" :class='{ active: refVal === "messages" }' @click='refVal = "messages"'> 消息列表 </button>
            <button class="tab-btn" :class='{ active: refVal === "templates" }' @click='refVal = "templates"'> 模板管理 </button>
            <button class="tab-btn" :class='{ active: refVal === "send" }' @click='refVal = "send"'> 发送消息 </button>
            <button class="tab-btn" :class='{ active: refVal === "stats" }' @click='refVal = "stats"'> 统计 </button>
          </div>
        </div>
        <div v-if="refVal === 'messages'" class="tab-content">
          <div class="filter-bar">
            <select class="filter-select" v-model="refVal7">
              <option value>全部类型</option>
              <option v-for="item in list" :key="item.value" :value="item.value">{{ item.label }}</option>
            </select>
            <input type="text" class="filter-input" placeholder="搜索标题或内容..." v-model="refVal8" />
          </div>
          <div v-if="refVal9.length > 0" class="batch-bar">
            <span class="batch-count">已选择 {{ refVal9.length }} 条</span>
            <button class="batch-btn danger" :disabled="refVal10" @click="zz15">{{ refVal10 ? "删除中..." : "批量删除" }}</button>
          </div>
          <div v-if="refVal3" class="loading-container">
            <div class="loading-spinner" />
            <p>加载中...</p>
          </div>
          <div v-else-if="refVal2.length === 0" class="empty-container">
            <p>暂无消息</p>
          </div>
          <div v-else class="messages-list">
            <div class="list-header">
              <label class="checkbox-label">
                <input type="checkbox" :checked="val2" @change="onChange" />
              </label>
              <span class="col-user">用户</span><span class="col-type">类型</span><span class="col-title">标题</span><span class="col-status">状态</span><span class="col-time">时间</span><span class="col-action">操作</span>
            </div>
            <div v-for="item in refVal2" :key="item.id" class="list-item" @click="zz12(item)">
              <label class="checkbox-label" @click.stop>
                <input type="checkbox" :checked="refVal9.includes(item.id)" @change="zz13(item.id)" />
              </label>
              <span class="col-user">{{ item.username }}</span>
              <span class="col-type">
                <span class="type-badge" :class="`type-${item.type}`">{{ zz28(item.type) }}</span>
              </span>
              <span class="col-title">{{ item.title }}</span>
              <span class="col-status">
                <span v-if="item.isRead" class="status-read">已读</span>
                <span v-else class="status-unread">未读</span>
              </span>
              <span class="col-time">{{ zz27(item.createdAt) }}</span>
              <span class="col-action" @click.stop>
                <button class="action-btn" @click="zz16(item.id)">删除</button>
              </span>
            </div>
          </div>
          <div v-if="refVal5 > refVal6" class="pagination">
            <button class="page-btn" :disabled="refVal4 === 1" @click="refVal4--; zz11()"> 上一页 </button>
            <span class="page-info">{{ refVal4 }} / {{ Math.ceil(refVal5 / refVal6) }}</span>
            <button class="page-btn" :disabled="refVal4 >= Math.ceil(refVal5 / refVal6)" @click="refVal4++; zz11()"> 下一页 </button>
          </div>
        </div>
        <div v-if="refVal === 'templates'" class="tab-content">
          <div class="filter-bar">
            <select class="filter-select" v-model="refVal15">
              <option value>全部类型</option>
              <option v-for="item in list" :key="item.value" :value="item.value">{{ item.label }}</option>
            </select>
            <button class="primary-btn" @click="zz18">新建模板</button>
          </div>
          <div v-if="refVal14" class="loading-container">
            <div class="loading-spinner" />
            <p>加载中...</p>
          </div>
          <div v-else-if="refVal13.length === 0" class="empty-container">
            <p>暂无模板</p>
          </div>
          <div v-else class="templates-list">
            <div v-for="item in refVal13" :key="item.id" class="template-card">
              <div class="template-header">
                <span class="template-code">{{ item.code }}</span>
                <span class="type-badge" :class="`type-${item.type}`">{{ zz28(item.type) }}</span>
                <span v-if="item.status === 1" class="status-badge enabled">启用</span>
                <span v-else class="status-badge disabled">禁用</span>
              </div>
              <div class="template-title">{{ item.titleTemplate }}</div>
              <div class="template-content">{{ item.contentTemplate }}</div>
              <div class="template-footer">
                <span class="template-time">{{ zz27(item.updatedAt) }}</span>
                <div class="template-actions">
                  <button class="action-btn" @click="zz19(item)">编辑</button>
                  <button class="action-btn danger" @click="zz22(item)">删除</button>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div v-if="refVal === 'send'" class="tab-content">
          <div class="send-form">
            <div class="form-group">
              <label class="form-label">消息类型</label>
              <select class="form-select" v-model="refVal24.type">
                <option v-for="item in list" :key="item.value" :value="item.value">{{ item.label }}</option>
              </select>
            </div>
            <div class="form-group">
              <label class="form-label">接收用户ID（多个用逗号分隔）</label>
              <input type="text" class="form-input" placeholder="例如: 1, 2, 3" v-model="refVal24.userIds" />
            </div>
            <div class="form-group">
              <label class="form-label">标题</label>
              <input type="text" class="form-input" placeholder="请输入消息标题" v-model="refVal24.title" />
            </div>
            <div class="form-group">
              <label class="form-label">内容</label>
              <textarea class="form-textarea" placeholder="请输入消息内容" rows="5" v-model="refVal24.content" />
            </div>
            <div class="form-actions">
              <button class="primary-btn" :disabled="refVal25" @click="zz24">{{ refVal25 ? "发送中..." : "发送给指定用户" }}</button>
              <button class="secondary-btn" :disabled="refVal26" @click="zz25">{{ refVal26 ? "广播中..." : "广播给所有用户" }}</button>
            </div>
          </div>
        </div>
        <div v-if="refVal === 'stats'" class="tab-content">
          <div v-if="refVal28" class="loading-container">
            <div class="loading-spinner" />
            <p>加载中...</p>
          </div>
          <div v-else-if="refVal27" class="stats-grid">
            <div class="stat-card">
              <div class="stat-value">{{ refVal27.totalMessages }}</div>
              <div class="stat-label">总消息数</div>
            </div>
            <div class="stat-card">
              <div class="stat-value">{{ refVal27.unreadMessages }}</div>
              <div class="stat-label">未读消息</div>
            </div>
            <div class="stat-card">
              <div class="stat-value">{{ refVal27.readMessages }}</div>
              <div class="stat-label">已读消息</div>
            </div>
            <div class="stat-card">
              <div class="stat-value">{{ refVal27.todaySent }}</div>
              <div class="stat-label">今日发送</div>
            </div>
            <div class="stat-card wide">
              <div class="stat-label">按类型分布</div>
              <div class="type-stats">
                <div class="type-stat">
                  <span class="type-badge type-ticket">抢票</span>
                  <span class="type-count">{{ refVal27.typeStats.ticket }}</span>
                </div>
                <div class="type-stat">
                  <span class="type-badge type-rating">社区</span>
                  <span class="type-count">{{ refVal27.typeStats.rating }}</span>
                </div>
                <div class="type-stat">
                  <span class="type-badge type-contribution">反馈</span>
                  <span class="type-count">{{ refVal27.typeStats.contribution }}</span>
                </div>
                <div class="type-stat">
                  <span class="type-badge type-system">系统</span>
                  <span class="type-count">{{ refVal27.typeStats.system }}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
    <PageFooter />
    <Transition name="drawer-fade">
      <template v-slot:default>
        <div v-if="refVal11" class="drawer-overlay" @click="refVal11 = false">
          <Transition name="drawer-slide">
            <template v-slot:default>
              <div v-if="refVal11 &amp;&amp; refVal12" class="drawer-content" @click.stop>
                <div class="drawer-header">
                  <span class="type-badge" :class="`type-${refVal12.type}`">{{ zz28(refVal12.type) }}</span>
                  <button class="drawer-close" @click="refVal11 = false">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <line x1="18" y1="6" x2="6" y2="18" />
                      <line x1="6" y1="6" x2="18" y2="18" />
                    </svg>
                  </button>
                </div>
                <h3 class="drawer-title">{{ refVal12.title }}</h3>
                <div class="drawer-meta">
                  <span>用户: {{ refVal12.username }} (ID: {{ refVal12.userId }})</span>
                  <span>{{ zz27(refVal12.createdAt) }}</span>
                </div>
                <div class="drawer-body">{{ refVal12.content }}</div>
                <div class="drawer-footer">
                  <span v-if="refVal12.isRead" class="status-read">已读</span>
                  <span v-else class="status-unread">未读</span>
                  <button class="action-btn danger" @click="zz16(refVal12.id)"> 删除 </button>
                </div>
              </div>
            </template>
          </Transition>
        </div>
      </template>
    </Transition>
    <Transition name="drawer-fade">
      <template v-slot:default>
        <div v-if="refVal16" class="drawer-overlay" @click="zz20">
          <Transition name="drawer-slide">
            <template v-slot:default>
              <div v-if="refVal16" class="drawer-content" @click.stop>
                <div class="drawer-header">
                  <h3 class="drawer-title-text">{{ refVal17 ? "编辑模板" : "新建模板" }}</h3>
                  <button class="drawer-close" @click="zz20">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <line x1="18" y1="6" x2="6" y2="18" />
                      <line x1="6" y1="6" x2="18" y2="18" />
                    </svg>
                  </button>
                </div>
                <div class="form-group">
                  <label class="form-label">模板代码 *</label>
                  <input type="text" class="form-input" placeholder="例如: TICKET_GRAB_SUCCESS" :disabled="refVal17" v-model="refVal19.code" />
                </div>
                <div class="form-group">
                  <label class="form-label">消息类型</label>
                  <select class="form-select" v-model="refVal19.type">
                    <option v-for="item in list" :key="item.value" :value="item.value">{{ item.label }}</option>
                  </select>
                </div>
                <div class="form-group">
                  <label class="form-label">标题模板 *</label>
                  <input type="text" class="form-input" placeholder="支持 {变量名}" v-model="refVal19.titleTemplate" />
                </div>
                <div class="form-group">
                  <label class="form-label">内容模板 *</label>
                  <textarea class="form-textarea" placeholder="支持 {变量名}" rows="4" v-model="refVal19.contentTemplate" />
                </div>
                <div class="form-group">
                  <label class="form-label">状态</label>
                  <select class="form-select" v-model="refVal19.status">
                    <option :value="1">启用</option>
                    <option :value="0">禁用</option>
                  </select>
                </div>
                <div class="form-actions">
                  <button class="secondary-btn" @click="zz20">取消</button>
                  <button class="primary-btn" :disabled="refVal20" @click="zz21">{{ refVal20 ? "保存中..." : "保存" }}</button>
                </div>
              </div>
            </template>
          </Transition>
        </div>
      </template>
    </Transition>
    <Transition name="modal-fade">
      <template v-slot:default>
        <div v-if="refVal21" class="modal-overlay" @click="refVal21 = false">
          <Transition name="modal-scale">
            <template v-slot:default>
              <div v-if="refVal21" class="modal-content" @click.stop>
                <h3 class="modal-title">确认删除</h3>
                <p class="modal-message">确定要删除 {{ refVal22?.name }} 吗？此操作不可恢复。</p>
                <div class="modal-actions">
                  <button class="modal-btn cancel" @click="refVal21 = false">取消</button>
                  <button class="modal-btn confirm" :disabled="refVal23" @click="zz23">{{ refVal23 ? "删除中..." : "确定" }}</button>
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
 * Source : assets/MessageManagePage-Dtnd8bIt.css
 * Origin : https://xmyzstudent.com/
 * Date   : 2026-07-21
 * Note   : Beautified by esbuild; \uXXXX decoded to UTF-8; section comments added.
 */
.message-manage-page {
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
  max-width: 1000px;
  margin: 0 auto;
}
.breadcrumb-wrapper {
  display: none;
  margin-bottom: var(--spacing-lg);
}
.tabs-section {
  margin-bottom: var(--spacing-md);
}
.tabs-scroll {
  display: flex;
  gap: 2px;
  padding: 3px;
  background: var(--color-card);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  overflow-x: auto;
}
.tab-btn {
  flex: 1;
  min-width: 70px;
  padding: var(--spacing-xs) var(--spacing-sm);
  font-size: var(--text-xs);
  font-weight: var(--font-medium);
  color: var(--color-text-secondary);
  background: transparent;
  border: none;
  border-radius: var(--radius-md);
  cursor: pointer;
  transition: all var(--transition-fast);
  white-space: nowrap;
}
.tab-btn:hover {
  color: var(--color-text);
}
.tab-btn.active {
  color: var(--color-primary);
  background: var(--color-primary-bg);
}
.tab-content {
  animation: fadeIn-62c1fa07 .2s ease;
}
/* ── 动画关键帧 @keyframes ── */
@keyframes fadeIn-62c1fa07 {
  0% {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}
.filter-bar {
  display: flex;
  gap: var(--spacing-sm);
  margin-bottom: var(--spacing-md);
}
.filter-select,
.filter-input {
  padding: var(--spacing-xs) var(--spacing-sm);
  font-size: var(--text-sm);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  background: var(--color-card);
  color: var(--color-text);
}
.filter-input {
  flex: 1;
}
.filter-input:focus,
.filter-select:focus {
  outline: none;
  border-color: var(--color-primary);
}
.batch-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: var(--spacing-sm) var(--spacing-md);
  background: var(--color-primary-bg);
  border-radius: var(--radius-md);
  margin-bottom: var(--spacing-md);
}
.batch-count {
  font-size: var(--text-sm);
  color: var(--color-primary);
}
.batch-btn {
  padding: var(--spacing-xs) var(--spacing-sm);
  font-size: var(--text-xs);
  font-weight: var(--font-medium);
  border: none;
  border-radius: var(--radius-md);
  cursor: pointer;
  transition: all var(--transition-fast);
}
.batch-btn.danger {
  background: var(--color-error);
  color: #fff;
}
.batch-btn:disabled {
  opacity: .6;
  cursor: not-allowed;
}
.loading-container,
.empty-container {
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
  animation: spin-62c1fa07 .8s linear infinite;
  margin-bottom: var(--spacing-md);
}
/* ── 动画关键帧 @keyframes ── */
@keyframes spin-62c1fa07 {
  to {
    transform: rotate(360deg);
  }
}
.messages-list {
  background: var(--color-card);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  overflow: hidden;
}
.list-header {
  display: none;
  padding: var(--spacing-sm) var(--spacing-md);
  background: var(--color-bg);
  border-bottom: 1px solid var(--color-border);
  font-size: var(--text-xs);
  font-weight: var(--font-semibold);
  color: var(--color-text-secondary);
}
.list-item {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--spacing-sm);
  padding: var(--spacing-md);
  border-bottom: 1px solid var(--color-border);
  cursor: pointer;
  transition: background var(--transition-fast);
}
.list-item:last-child {
  border-bottom: none;
}
.list-item:hover {
  background: var(--color-bg);
}
.checkbox-label {
  flex-shrink: 0;
}
.col-user {
  font-size: var(--text-sm);
  font-weight: var(--font-medium);
  min-width: 80px;
}
.col-type {
  flex-shrink: 0;
}
.col-title {
  flex: 1;
  font-size: var(--text-sm);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.col-status {
  flex-shrink: 0;
}
.col-time {
  font-size: var(--text-xs);
  color: var(--color-text-secondary);
  flex-shrink: 0;
}
.col-action {
  flex-shrink: 0;
}
.type-badge {
  display: inline-block;
  padding: 2px 8px;
  font-size: 10px;
  font-weight: var(--font-semibold);
  border-radius: var(--radius-full);
}
.type-badge.type-ticket {
  background: #8b5cf61a;
  color: #8b5cf6;
}
.type-badge.type-rating {
  background: #f59e0b1a;
  color: #f59e0b;
}
.type-badge.type-contribution {
  background: #06b6d41a;
  color: #06b6d4;
}
.type-badge.type-system {
  background: #6b72801a;
  color: #6b7280;
}
.status-read {
  font-size: var(--text-xs);
  color: var(--color-text-placeholder);
}
.status-unread {
  font-size: var(--text-xs);
  color: var(--color-primary);
  font-weight: var(--font-medium);
}
.status-badge {
  font-size: 10px;
  padding: 2px 6px;
  border-radius: var(--radius-sm);
}
.status-badge.enabled {
  background: var(--color-success-bg);
  color: var(--color-success);
}
.status-badge.disabled {
  background: var(--color-error-bg);
  color: var(--color-error);
}
.action-btn {
  padding: var(--spacing-xs) var(--spacing-sm);
  font-size: var(--text-xs);
  font-weight: var(--font-medium);
  color: var(--color-text-secondary);
  background: transparent;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  cursor: pointer;
  transition: all var(--transition-fast);
}
.action-btn:hover {
  border-color: var(--color-text-secondary);
}
.action-btn.danger {
  color: var(--color-error);
}
.action-btn.danger:hover {
  background: var(--color-error-bg);
  border-color: var(--color-error);
}
.primary-btn {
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
.primary-btn:hover:not(:disabled) {
  background: var(--color-primary-dark);
}
.primary-btn:disabled {
  opacity: .6;
  cursor: not-allowed;
}
.secondary-btn {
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
.secondary-btn:hover:not(:disabled) {
  border-color: var(--color-text-secondary);
}
.secondary-btn:disabled {
  opacity: .6;
  cursor: not-allowed;
}
.pagination {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: var(--spacing-md);
  margin-top: var(--spacing-md);
}
.page-btn {
  padding: var(--spacing-xs) var(--spacing-sm);
  font-size: var(--text-sm);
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
.templates-list {
  display: grid;
  gap: var(--spacing-md);
}
.template-card {
  background: var(--color-card);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  padding: var(--spacing-md);
}
.template-header {
  display: flex;
  align-items: center;
  gap: var(--spacing-sm);
  margin-bottom: var(--spacing-sm);
}
.template-code {
  font-size: var(--text-sm);
  font-weight: var(--font-semibold);
  font-family: monospace;
}
.template-title {
  font-size: var(--text-sm);
  font-weight: var(--font-medium);
  margin-bottom: var(--spacing-xs);
}
.template-content {
  font-size: var(--text-xs);
  color: var(--color-text-secondary);
  line-height: 1.5;
  margin-bottom: var(--spacing-sm);
  overflow: hidden;
  text-overflow: ellipsis;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
}
.template-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.template-time {
  font-size: var(--text-xs);
  color: var(--color-text-placeholder);
}
.template-actions {
  display: flex;
  gap: var(--spacing-xs);
}
.send-form {
  background: var(--color-card);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  padding: var(--spacing-md);
}
.form-group {
  margin-bottom: var(--spacing-md);
}
.form-label {
  display: block;
  font-size: var(--text-sm);
  font-weight: var(--font-medium);
  margin-bottom: var(--spacing-xs);
}
.form-input,
.form-select,
.form-textarea {
  width: 100%;
  padding: var(--spacing-sm);
  font-size: var(--text-sm);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  background: var(--color-bg);
  color: var(--color-text);
}
.form-input:focus,
.form-select:focus,
.form-textarea:focus {
  outline: none;
  border-color: var(--color-primary);
}
.form-textarea {
  resize: vertical;
  line-height: 1.5;
}
.form-actions {
  display: flex;
  gap: var(--spacing-sm);
  margin-top: var(--spacing-lg);
}
.stats-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: var(--spacing-md);
}
.stat-card {
  background: var(--color-card);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  padding: var(--spacing-md);
  text-align: center;
}
.stat-card.wide {
  grid-column: span 2;
}
.stat-value {
  font-size: var(--text-2xl);
  font-weight: var(--font-bold);
  color: var(--color-primary);
}
.stat-label {
  font-size: var(--text-xs);
  color: var(--color-text-secondary);
  margin-top: var(--spacing-xs);
}
.type-stats {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: var(--spacing-md);
  margin-top: var(--spacing-md);
}
.type-stat {
  display: flex;
  align-items: center;
  gap: var(--spacing-xs);
}
.type-count {
  font-size: var(--text-sm);
  font-weight: var(--font-semibold);
}
.drawer-overlay {
  position: fixed;
  inset: 0;
  background: #00000080;
  -webkit-backdrop-filter: blur(4px);
  backdrop-filter: blur(4px);
  display: flex;
  align-items: flex-end;
  justify-content: center;
  z-index: 1000;
}
.drawer-content {
  background: var(--color-card);
  border-radius: var(--radius-xl) var(--radius-xl) 0 0;
  padding: var(--spacing-lg);
  padding-bottom: calc(var(--spacing-lg) + env(safe-area-inset-bottom, 0px));
  width: 100%;
  max-width: 500px;
  max-height: 85vh;
  overflow-y: auto;
  box-shadow: var(--shadow-xl);
}
.drawer-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: var(--spacing-md);
}
.drawer-title-text {
  font-size: var(--text-lg);
  font-weight: var(--font-bold);
}
.drawer-close {
  width: 32px;
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: transparent;
  border: none;
  color: var(--color-text-secondary);
  cursor: pointer;
  border-radius: var(--radius-md);
  transition: all var(--transition-fast);
}
.drawer-close:hover {
  background: var(--color-bg);
  color: var(--color-text);
}
.drawer-close svg {
  width: 20px;
  height: 20px;
}
.drawer-title {
  font-size: var(--text-lg);
  font-weight: var(--font-bold);
  margin-bottom: var(--spacing-xs);
}
.drawer-meta {
  display: flex;
  flex-wrap: wrap;
  gap: var(--spacing-md);
  font-size: var(--text-xs);
  color: var(--color-text-secondary);
  margin-bottom: var(--spacing-md);
}
.drawer-body {
  font-size: var(--text-sm);
  color: var(--color-text-secondary);
  line-height: 1.7;
  white-space: pre-wrap;
  margin-bottom: var(--spacing-lg);
}
.drawer-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.drawer-fade-enter-active,
.drawer-fade-leave-active {
  transition: opacity var(--transition-normal);
}
.drawer-fade-enter-from,
.drawer-fade-leave-to {
  opacity: 0;
}
.drawer-slide-enter-active,
.drawer-slide-leave-active {
  transition: all var(--transition-normal);
}
.drawer-slide-enter-from,
.drawer-slide-leave-to {
  opacity: 0;
  transform: translateY(100%);
}
.modal-overlay {
  position: fixed;
  inset: 0;
  background: #00000080;
  -webkit-backdrop-filter: blur(4px);
  backdrop-filter: blur(4px);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1001;
  padding: var(--spacing-md);
}
.modal-content {
  background: var(--color-card);
  border-radius: var(--radius-xl);
  padding: var(--spacing-xl);
  max-width: 320px;
  width: 100%;
  text-align: center;
  box-shadow: var(--shadow-xl);
}
.modal-title {
  font-size: var(--text-lg);
  font-weight: var(--font-bold);
  margin-bottom: var(--spacing-sm);
}
.modal-message {
  font-size: var(--text-sm);
  color: var(--color-text-secondary);
  margin-bottom: var(--spacing-lg);
}
.modal-actions {
  display: flex;
  gap: var(--spacing-sm);
}
.modal-btn {
  flex: 1;
  padding: var(--spacing-sm) var(--spacing-md);
  border-radius: var(--radius-md);
  font-size: var(--text-sm);
  font-weight: var(--font-medium);
  cursor: pointer;
  transition: all var(--transition-fast);
}
.modal-btn:disabled {
  opacity: .6;
  cursor: not-allowed;
}
.modal-btn.cancel {
  background: var(--color-border);
  border: none;
  color: var(--color-text);
}
.modal-btn.cancel:hover:not(:disabled) {
  background: var(--color-text-placeholder);
}
.modal-btn.confirm {
  background: var(--color-error);
  border: none;
  color: #fff;
}
.modal-btn.confirm:hover:not(:disabled) {
  background: #dc2626;
}
.modal-fade-enter-active,
.modal-fade-leave-active {
  transition: opacity var(--transition-normal);
}
.modal-fade-enter-from,
.modal-fade-leave-to {
  opacity: 0;
}
.modal-scale-enter-active,
.modal-scale-leave-active {
  transition: all var(--transition-normal);
}
.modal-scale-enter-from,
.modal-scale-leave-to {
  opacity: 0;
  transform: scale(.9);
}
/* ── 媒体查询 @media ── */
@media (min-width: 1024px) {
  .breadcrumb-wrapper {
    display: block;
  }
  .page-content {
    padding: var(--spacing-xl);
  }
  .tab-btn {
    font-size: var(--text-sm);
    padding: var(--spacing-sm) var(--spacing-md);
  }
  .list-header {
    display: flex;
    align-items: center;
    gap: var(--spacing-sm);
  }
  .list-item {
    flex-wrap: nowrap;
  }
  .stats-grid {
    grid-template-columns: repeat(4, 1fr);
  }
  .stat-card.wide {
    grid-column: span 4;
  }
  .drawer-overlay {
    align-items: center;
  }
  .drawer-content {
    border-radius: var(--radius-xl);
  }
}
</style>
