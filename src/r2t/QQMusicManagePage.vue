import { withDirectives, directiveUm, http, onMounted, ref, useRouter, useToast, useUserStore } from "@/shared/runtime";
<script setup>
import { PageBreadcrumb } from "@/components/PageBreadcrumb.vue";
import { PageFooter } from "@/components/PageFooter.vue";
import { PageHeader } from "@/components/PageHeader.vue";









function zz0() {
    return http.get("/qqmusic/auth/qrcode");
}
function zz1(val) {
    return http.get("/qqmusic/auth/qrcode/status", {
        params: {
            qrKey: val
        }
    });
}
function zz2() {
    return http.get("/qqmusic/auth/status");
}
const useRouter1 = useRouter();
const useUserStore1 = useUserStore();
const useToast1 = useToast();
const refVal = ref(true);
const refVal2 = ref(null);
const refVal3 = ref(false);
const refVal4 = ref(null);
const refVal5 = ref(null);
const refVal6 = ref(false);
const refVal7 = ref(null);
const refVal8 = ref(null);
const refVal9 = ref(0);
const val2 = applyDirectives(()=>{
    if (refVal2.value) {
        if (refVal2.value.loggedIn) {
            if (refVal2.value.expired) {
                return {
                    status: "expired",
                    label: "已过期",
                    class: "status-error",
                    desc: "凭证已过期，请重新登录"
                };
            }
            if ((refVal2.value.remainingSeconds || 0) < 3600) {
                return {
                    status: "expiring",
                    label: "即将过期",
                    class: "status-warning",
                    desc: "凭证即将过期，建议重新登录"
                };
            }
            return {
                status: "normal",
                label: "正常",
                class: "status-success",
                desc: "凭证有效"
            };
        }
        return {
            status: "not-logged",
            label: "未登录",
            class: "status-error",
            desc: "尚未登录QQ音乐账号"
        };
    }
    return {
        status: "unknown",
        label: "未知",
        class: "status-unknown",
        desc: "无法获取状态信息"
    };
});
const val3 = applyDirectives(()=>{
    if (!refVal5.value) {
        return "等待扫描";
    }
    switch(refVal5.value.code){
        case 0:
            return "登录成功";
        case 66:
            return "等待扫描二维码";
        case 67:
            if (refVal5.value.nickname) {
                return `${refVal5.value.nickname} 已扫码，请在手机上确认`;
            }
            return "已扫码，请在手机上确认";
        case 65:
            return "二维码已过期，请刷新";
        case 68:
            return "用户取消登录";
        default:
            return "未知状态";
    }
});
const val4 = applyDirectives(()=>{
    if (!refVal5.value) {
        return "";
    }
    switch(refVal5.value.code){
        case 0:
            return "status-success";
        case 66:
            return "";
        case 67:
            return "status-info";
        case 65:
        case 68:
            return "status-error";
        default:
            return "";
    }
});
function zz3(remainingSeconds) {
    if (remainingSeconds === null || remainingSeconds <= 0) {
        return "已过期";
    }
    const val5 = Math.floor(remainingSeconds / 86400);
    const val6 = Math.floor(remainingSeconds % 86400 / 3600);
    const val7 = Math.floor(remainingSeconds % 3600 / 60);
    if (val5 > 0) {
        return `${val5}天${val6}小时`;
    }
    if (val6 > 0) {
        return `${val6}小时${val7}分钟`;
    }
    return `${val7}分钟`;
}
function zz4(expiredAt) {
    if (expiredAt) {
        return new Date(expiredAt * 1000).toLocaleString("zh-CN", {
            year: "numeric",
            month: "2-digit",
            day: "2-digit",
            hour: "2-digit",
            minute: "2-digit"
        });
    }
    return "未知";
}
async function zz5() {
    refVal.value = true;
    try {
        const val1 = await zz2();
        if (val1.data.code === 200) {
            refVal2.value = val1.data.data;
        } else {
            useToast1.error(val1.data.message || "获取登录状态失败");
        }
    } catch  {
        useToast1.error("获取登录状态失败");
    } finally{
        refVal.value = false;
    }
}
function zz10() {
    if (refVal8.value) {
        clearInterval(refVal8.value);
        refVal8.value = null;
    }
}
function zz12() {
    if (refVal7.value) {
        clearInterval(refVal7.value);
        refVal7.value = null;
    }
}
onMounted(()=>{
    if (!useUserStore1.isLoggedIn || !useUserStore1.canManageCampaigns) {
        useToast1.error("无权访问此页面");
        useRouter1.push("/");
        return;
    }
    zz5();
});
directiveUm(()=>{
    zz12();
    zz10();
});
function zz7() {
    refVal3.value = false;
    zz12();
    zz10();
    refVal4.value = null;
    refVal5.value = null;
}
function zz9() {
    zz10();
    refVal8.value = window.setInterval(()=>{
        if (refVal9.value > 0) {
            refVal9.value--;
        } else {
            zz10();
        }
    }, 1000);
}
function zz11() {
    if (refVal4.value?.qrKey) {
        refVal7.value = window.setInterval(async ()=>{
            if (!refVal4.value?.qrKey) {
                zz12();
                return;
            }
            try {
                const val1 = await zz1(refVal4.value.qrKey);
                if (val1.data.code === 200) {
                    refVal5.value = val1.data.data;
                    switch(val1.data.data.code){
                        case 0:
                            zz12();
                            zz10();
                            useToast1.success("登录成功");
                            zz7();
                            await zz5();
                            break;
                        case 65:
                        case 68:
                            zz12();
                            zz10();
                            break;
                    }
                }
            } catch (error) {
                console.error("Check QR code status failed:", error);
            }
        }, 2000);
    }
}
async function zz8() {
    refVal6.value = true;
    zz12();
    zz10();
    refVal5.value = null;
    try {
        const val1 = await zz0();
        if (val1.data.code === 200) {
            refVal4.value = val1.data.data;
            refVal9.value = val1.data.data.expiresIn;
            zz9();
            zz11();
        } else {
            useToast1.error(val1.data.message || "获取二维码失败");
        }
    } catch  {
        useToast1.error("获取二维码失败");
    } finally{
        refVal6.value = false;
    }
}
async function onClick() {
    refVal3.value = true;
    refVal5.value = null;
    await zz8();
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
        <div class="page-header-section" data-v-d049d8e2><div class="header-main" data-v-d049d8e2><div class="header-text" data-v-d049d8e2><h1 class="page-title" data-v-d049d8e2>QQ音乐管理</h1><p class="page-subtitle" data-v-d049d8e2>管理QQ音乐账号登录状态</p></div></div></div>
        <div v-if="refVal" class="loading-container">
          <div class="loading-spinner" />
          <p>加载中...</p>
        </div>
        <template v-else>
          <div class="status-card">
            <div class="status-header">
              <div class="status-icon" :class="val2.class">
                <svg v-if="val2.status === 'normal'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                  <polyline points="22 4 12 14.01 9 11.01" />
                </svg>
                <svg v-else-if="val2.status === 'expiring'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
                  <line x1="12" y1="9" x2="12" y2="13" />
                  <line x1="12" y1="17" x2="12.01" y2="17" />
                </svg>
                <svg v-else viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <circle cx="12" cy="12" r="10" />
                  <line x1="15" y1="9" x2="9" y2="15" />
                  <line x1="9" y1="9" x2="15" y2="15" />
                </svg>
              </div>
              <div class="status-text">
                <span class="status-label" :class="val2.class">{{ val2.label }}</span>
                <p class="status-desc">{{ val2.desc }}</p>
              </div>
            </div>
            <div v-if="refVal2?.loggedIn" class="status-details">
              <div class="detail-item">
                <span class="detail-label">用户ID</span>
                <span class="detail-value">{{ refVal2.musicid }}</span>
              </div>
              <div class="detail-item">
                <span class="detail-label">剩余有效期</span>
                <span class="detail-value" :class='{ "text-warning": (refVal2.remainingSeconds || 0) &lt; 86400 }'>{{ zz3(refVal2.remainingSeconds) }}</span>
              </div>
              <div class="detail-item">
                <span class="detail-label">过期时间</span>
                <span class="detail-value">{{ zz4(refVal2.expiredAt) }}</span>
              </div>
            </div>
            <div class="status-actions">
              <button class="action-button secondary" @click="zz5" :disabled="refVal">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <polyline points="23 4 23 10 17 10" />
                  <path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10" />
                </svg>
                 刷新状态 
              </button>
              <button class="action-button primary" @click="onClick"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" data-v-d049d8e2><rect x="3" y="3" width="7" height="7" data-v-d049d8e2></rect><rect x="14" y="3" width="7" height="7" data-v-d049d8e2></rect><rect x="3" y="14" width="7" height="7" data-v-d049d8e2></rect><rect x="14" y="14" width="7" height="7" data-v-d049d8e2></rect></svg>{{ refVal2?.loggedIn && !refVal2?.expired ? "重新登录" : "扫码登录" }}</button>
            </div>
          </div>
          <div class="info-card" data-v-d049d8e2><h3 class="info-title" data-v-d049d8e2><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" data-v-d049d8e2><circle cx="12" cy="12" r="10" data-v-d049d8e2></circle><line x1="12" y1="16" x2="12" y2="12" data-v-d049d8e2></line><line x1="12" y1="8" x2="12.01" y2="8" data-v-d049d8e2></line></svg> 使用说明 </h3><ul class="info-list" data-v-d049d8e2><li data-v-d049d8e2>QQ音乐账号用于获取音乐资源，需要保持登录状态</li><li data-v-d049d8e2>登录凭证有效期有限，过期后需要重新扫码登录</li><li data-v-d049d8e2>建议在凭证即将过期时提前刷新登录</li><li data-v-d049d8e2>扫码登录需要使用QQ或QQ音乐APP扫描</li></ul></div>
        </template>
      </div>
    </main>
    <PageFooter />
    <Transition name="modal-fade">
      <template v-slot:default>
        <div v-if="refVal3" class="modal-overlay" @click.self="zz7">
          <Transition name="modal-scale" appear>
            <template v-slot:default>
              <div v-if="refVal3" class="modal-content qrcode-modal" @click.stop>
                <h3 class="modal-title">扫码登录QQ音乐</h3>
                <p class="modal-subtitle">请使用QQ或QQ音乐APP扫描二维码</p>
                <div class="qrcode-container">
                  <div v-if="refVal6" class="qrcode-loading">
                    <div class="loading-spinner" />
                    <p>加载中...</p>
                  </div>
                  <template v-else-if="refVal4">
                    <div class="qrcode-wrapper" :class="{ expired: refVal5?.code === 65 || refVal5?.code === 68 }">
                      <img :src="refVal4.qrCodeBase64" alt="QQ音乐登录二维码" class="qrcode-image" />
                      <div v-if="refVal5?.code === 65 || refVal5?.code === 68" class="qrcode-overlay">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                          <polyline points="23 4 23 10 17 10" />
                          <path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10" />
                        </svg>
                        <span>点击刷新</span>
                      </div>
                      <div v-if="refVal5?.code === 65 || refVal5?.code === 68" class="qrcode-refresh-click" @click="zz8" />
                    </div>
                    <div v-if="refVal9 > 0 &amp;&amp; refVal5?.code !== 65" class="qrcode-timer"> 二维码有效期：{{ refVal9 }}秒 </div>
                  </template>
                </div>
                <div class="qrcode-status" :class="val4">
                  <img v-if="refVal5?.code === 67 &amp;&amp; refVal5.avatar" :src="refVal5.avatar" alt="头像" class="qrcode-avatar" />
                  <span>{{ val3 }}</span>
                </div>
                <div class="modal-actions">
                  <button class="modal-btn cancel" @click="zz7">取消</button>
                  <button class="modal-btn confirm" @click="zz8" :disabled="refVal6">{{ refVal6 ? "加载中..." : "刷新二维码" }}</button>
                </div>
              </div>
            </template>
          </Transition>
        </div>
      </template>
    </Transition>
  </div>
</template>

<style scoped src="@/styles/pages/QQMusicManagePage.css"></style>
