import { withDirectives, http, nextTick, onMounted, ref, useRouter, useToast, useUserStore } from "@/shared/runtime";
<script setup>
import { PageBreadcrumb } from "@/components/PageBreadcrumb.vue";
import { PageFooter } from "@/components/PageFooter.vue";
import { PageHeader } from "@/components/PageHeader.vue";









function zz0(val) {
    return http.get("/admin/users/search/by-campus-name", {
        params: {
            name: val
        }
    });
}
function zz1(val) {
    return http.get("/admin/users/search/by-campus-account", {
        params: {
            campusAccount: val
        }
    });
}
function zz2(val) {
    return http.get("/admin/users/search/by-user", {
        params: val
    });
}
const useRouter1 = useRouter();
const useUserStore1 = useUserStore();
const useToast1 = useToast();
const refVal = ref("campus-name");
const refVal2 = ref("");
const refVal3 = ref("");
const refVal4 = ref("");
const refVal5 = ref("");
const refVal6 = ref("right");
const refVal7 = ref(false);
const refVal8 = ref([]);
const refVal9 = ref(false);
const refVal10 = ref(false);
const refVal11 = ref(false);
const refVal12 = ref(null);
const list = [
    {
        value: "campus-name",
        label: "校园网姓名",
        placeholder: "输入校园网真实姓名..."
    },
    {
        value: "campus-account",
        label: "校园网账号",
        placeholder: "输入校园网账号..."
    },
    {
        value: "user-info",
        label: "用户信息",
        placeholder: ""
    }
];
const val2 = applyDirectives(()=>list.findIndex((val1)=>val1.value === refVal.value));
function zz3() {
    return list.find((val1)=>val1.value === refVal.value)?.placeholder || "";
}
function zz4(val1) {
    const val3 = list.findIndex((val5)=>val5.value === val1);
    const val2_value = val2.value;
    refVal6.value = val3 > val2_value ? "right" : "left";
    refVal7.value = true;
    refVal.value = val1;
    refVal2.value = "";
    refVal3.value = "";
    refVal4.value = "";
    refVal5.value = "";
    refVal8.value = [];
    refVal10.value = false;
    nextTick(()=>{
        setTimeout(()=>{
            refVal7.value = false;
        }, 250);
    });
}
async function onClick_1() {
    if (refVal.value === "campus-name" || refVal.value === "campus-account") {
        if (!refVal2.value.trim()) {
            useToast1.warning("请输入搜索关键词");
            return;
        }
    } else if (refVal.value === "user-info" && !refVal3.value.trim() && !refVal4.value.trim() && !refVal5.value.trim()) {
        useToast1.warning("请至少输入一个搜索条件");
        return;
    }
    refVal9.value = true;
    refVal10.value = true;
    try {
        let val1;
        if (refVal.value === "campus-name") {
            val1 = await zz0(refVal2.value.trim());
        } else if (refVal.value === "campus-account") {
            val1 = await zz1(refVal2.value.trim());
        } else {
            const obj = {};
            if (refVal3.value.trim()) {
                const int = parseInt(refVal3.value.trim());
                if (!isNaN(int)) {
                    obj.userId = int;
                }
            }
            if (refVal4.value.trim()) {
                obj.username = refVal4.value.trim();
            }
            if (refVal5.value.trim()) {
                obj.nickname = refVal5.value.trim();
            }
            val1 = await zz2(obj);
        }
        if (val1.data.code === 200) {
            refVal8.value = val1.data.data;
            if (refVal8.value.length === 0) {
                useToast1.info("未找到匹配的用户");
            }
        } else {
            useToast1.error(val1.data.message || "搜索失败");
            refVal8.value = [];
        }
    } catch  {
        useToast1.error("搜索失败");
        refVal8.value = [];
    } finally{
        refVal9.value = false;
    }
}
function zz6(val1) {
    refVal12.value = val1;
    refVal11.value = true;
}
function onClick() {
    refVal11.value = false;
    refVal12.value = null;
}
function zz8(val1) {
    if (val1) {
        return new Date(val1).toLocaleString("zh-CN");
    }
    return "-";
}
function zz9(gender) {
    switch(gender){
        case 1:
            return "男";
        case 2:
            return "女";
        default:
            return "未设置";
    }
}
function zz10(status) {
    if (status === 1) {
        return "正常";
    }
    return "禁用";
}
onMounted(()=>{
    if (!useUserStore1.isLoggedIn || !useUserStore1.canManageUsers) {
        useToast1.error("无权访问此页面");
        useRouter1.push("/");
        return;
    }
});
</script>

<template>
  <div class="campus-manage-page">
    <PageHeader back-to="/" />
    <main class="page-content">
      <div class="content-container">
        <div class="breadcrumb-wrapper">
          <PageBreadcrumb />
        </div>
        <div class="search-section">
          <div class="search-card">
            <div class="search-type-tabs">
              <div class="tabs-indicator" :style="{ transform: `translateX(${val2 * 100}%)` }" />
              <button v-for="item in list" :key="item.value" class="search-type-tab" :class="{ active: refVal === item.value }" @click="zz4(item.value)">{{ item.label }}</button>
            </div>
            <div class="search-inputs-wrapper">
              <Transition :name='refVal6 === "right" ? "slide-right" : "slide-left"' mode="out-in">
                <template v-slot:default>
                  <div class="search-inputs" :key="refVal">
                    <div v-if='refVal === "campus-name" || refVal === "campus-account"' class="search-input-row">
                      <input type="text" class="search-input" :placeholder="zz3()" @keyup.enter="onClick_1" v-model="refVal2" />
                      <button class="search-btn" :disabled="refVal9" @click="onClick_1">
                        <span v-if="refVal9" class="btn-spinner" />
                        <svg v-else viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                          <circle cx="11" cy="11" r="8" />
                          <line x1="21" y1="21" x2="16.65" y2="16.65" />
                        </svg>
                      </button>
                    </div>
                    <template v-else>
                      <div class="search-fields">
                        <div class="search-field">
                          <label class="field-label">用户ID</label>
                          <input type="text" class="field-input" placeholder="精确匹配" @keyup.enter="onClick_1" v-model="refVal3" />
                        </div>
                        <div class="search-field">
                          <label class="field-label">用户名</label>
                          <input type="text" class="field-input" placeholder="模糊搜索" @keyup.enter="onClick_1" v-model="refVal4" />
                        </div>
                        <div class="search-field">
                          <label class="field-label">昵称</label>
                          <input type="text" class="field-input" placeholder="模糊搜索" @keyup.enter="onClick_1" v-model="refVal5" />
                        </div>
                      </div>
                      <button class="search-btn-full" :disabled="refVal9" @click="onClick_1">{{ refVal9 ? "搜索中..." : "搜索" }}</button>
                    </template>
                  </div>
                </template>
              </Transition>
            </div>
          </div>
        </div>
        <div class="results-section">
          <div v-if="refVal9" class="loading-container">
            <div class="loading-spinner" />
            <p>搜索中...</p>
          </div>
          <div v-else-if="refVal10 &amp;&amp; refVal8.length === 0" class="empty-container">
            <svg class="empty-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
            <p>未找到匹配的用户</p>
          </div>
          <div v-else-if="refVal10" class="results-list">
            <div class="results-header">
              <span class="results-count">找到 {{ refVal8.length }} 个用户</span>
            </div>
            <div v-for="item in refVal8" :key="item.userId" class="user-card" @click="zz6(item)">
              <div class="user-avatar">{{ item.hasCampusBinding ? item.name?.charAt(0) : item.nickname?.charAt(0) || item.username?.charAt(0) || "?" }}</div>
              <div class="user-content">
                <template v-if="item.hasCampusBinding">
                  <div class="user-primary">
                    <span class="campus-name">{{ item.name }}</span>
                    <span class="campus-badge bound">已绑定</span>
                  </div>
                  <div class="campus-class">{{ item.classAlias }}</div>
                  <div class="user-secondary">
                    <span class="user-nickname">{{ item.nickname }}</span>
                    <span class="user-divider">·</span>
                    <span class="user-id">ID: {{ item.userId }}</span>
                  </div>
                </template>
                <template v-else>
                  <div class="user-primary">
                    <span class="user-nickname-main">{{ item.nickname || item.username }}</span>
                    <span class="campus-badge unbound">未绑定</span>
                  </div>
                  <div class="user-secondary">
                    <span class="user-id">ID: {{ item.userId }}</span>
                    <span class="user-divider">·</span>
                    <span class="user-status" :class="{ disabled: item.status !== 1 }">{{ zz10(item.status) }}</span>
                  </div>
                </template>
              </div>
              <svg class="user-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <polyline points="9 18 15 12 9 6" />
              </svg>
            </div>
          </div>
          <div v-else class="empty-container"><svg class="empty-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" data-v-65760fb5><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" data-v-65760fb5></path><circle cx="9" cy="7" r="4" data-v-65760fb5></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87" data-v-65760fb5></path><path d="M16 3.13a4 4 0 0 1 0 7.75" data-v-65760fb5></path></svg><p data-v-65760fb5>输入关键词搜索用户校园网绑定信息</p></div>
        </div>
      </div>
    </main>
    <PageFooter />
    <Transition name="drawer-fade">
      <template v-slot:default>
        <div v-if="refVal11" class="drawer-overlay" @click="onClick">
          <Transition name="drawer-slide">
            <template v-slot:default>
              <div v-if="refVal11 &amp;&amp; refVal12" class="drawer-content" @click.stop>
                <div class="drawer-header">
                  <h3 class="drawer-title">用户详情</h3>
                  <button class="drawer-close" @click="onClick">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <line x1="18" y1="6" x2="6" y2="18" />
                      <line x1="6" y1="6" x2="18" y2="18" />
                    </svg>
                  </button>
                </div>
                <div class="detail-section">
                  <h4 class="section-title">账号信息</h4>
                  <div class="detail-grid">
                    <div class="detail-item">
                      <span class="detail-label">用户ID</span>
                      <span class="detail-value">{{ refVal12.userId }}</span>
                    </div>
                    <div class="detail-item">
                      <span class="detail-label">用户名</span>
                      <span class="detail-value">{{ refVal12.username }}</span>
                    </div>
                    <div class="detail-item">
                      <span class="detail-label">昵称</span>
                      <span class="detail-value">{{ refVal12.nickname }}</span>
                    </div>
                    <div class="detail-item">
                      <span class="detail-label">性别</span>
                      <span class="detail-value">{{ zz9(refVal12.gender) }}</span>
                    </div>
                    <div class="detail-item">
                      <span class="detail-label">状态</span>
                      <span class="detail-value" :class='{ "status-disabled": refVal12.status !== 1 }'>{{ zz10(refVal12.status) }}</span>
                    </div>
                    <div class="detail-item">
                      <span class="detail-label">注册时间</span>
                      <span class="detail-value">{{ zz8(refVal12.userCreatedAt) }}</span>
                    </div>
                    <div v-if="refVal12.signature" class="detail-item full">
                      <span class="detail-label">个性签名</span>
                      <span class="detail-value">{{ refVal12.signature }}</span>
                    </div>
                  </div>
                </div>
                <div class="detail-section">
                  <h4 class="section-title">
                     校园网绑定 
                    <span class="binding-status" :class="{ bound: refVal12.hasCampusBinding }">{{ refVal12.hasCampusBinding ? "已绑定" : "未绑定" }}</span>
                  </h4>
                  <div v-if="refVal12.hasCampusBinding" class="detail-grid">
                    <div class="detail-item">
                      <span class="detail-label">绑定ID</span>
                      <span class="detail-value">{{ refVal12.campusBindingId }}</span>
                    </div>
                    <div class="detail-item">
                      <span class="detail-label">校园网账号</span>
                      <span class="detail-value">{{ refVal12.campusAccount }}</span>
                    </div>
                    <div class="detail-item">
                      <span class="detail-label">真实姓名</span>
                      <span class="detail-value highlight">{{ refVal12.name }}</span>
                    </div>
                    <div class="detail-item">
                      <span class="detail-label">学号</span>
                      <span class="detail-value">{{ refVal12.studentId || "-" }}</span>
                    </div>
                    <div class="detail-item full">
                      <span class="detail-label">班级</span>
                      <span class="detail-value">{{ refVal12.classAlias || "-" }}</span>
                    </div>
                    <div class="detail-item">
                      <span class="detail-label">手机号</span>
                      <span class="detail-value">{{ refVal12.mobilePhone || "-" }}</span>
                    </div>
                    <div class="detail-item">
                      <span class="detail-label">校区</span>
                      <span class="detail-value">{{ refVal12.address || "-" }}</span>
                    </div>
                    <div class="detail-item">
                      <span class="detail-label">绑定时间</span>
                      <span class="detail-value">{{ zz8(refVal12.campusBindingCreatedAt) }}</span>
                    </div>
                    <div class="detail-item">
                      <span class="detail-label">更新时间</span>
                      <span class="detail-value">{{ zz8(refVal12.campusBindingUpdatedAt) }}</span>
                    </div>
                  </div>
                  <div v-else class="unbound-notice">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <circle cx="12" cy="12" r="10" />
                      <line x1="12" y1="8" x2="12" y2="12" />
                      <line x1="12" y1="16" x2="12.01" y2="16" />
                    </svg>
                    <span>该用户尚未绑定校园网账号</span>
                  </div>
                </div>
              </div>
            </template>
          </Transition>
        </div>
      </template>
    </Transition>
  </div>
</template>

<style scoped src="@/styles/pages/CampusManagePage.css"></style>
