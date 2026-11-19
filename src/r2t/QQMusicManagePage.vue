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
        <div class="page-header-section"><div class="header-main"><div class="header-text"><h1 class="page-title">QQ音乐管理</h1><p class="page-subtitle">管理QQ音乐账号登录状态</p></div></div></div>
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
              <button class="action-button primary" @click="onClick"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7"></rect><rect x="14" y="3" width="7" height="7"></rect><rect x="3" y="14" width="7" height="7"></rect><rect x="14" y="14" width="7" height="7"></rect></svg>{{ refVal2?.loggedIn && !refVal2?.expired ? "重新登录" : "扫码登录" }}</button>
            </div>
          </div>
          <div class="info-card"><h3 class="info-title"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line></svg> 使用说明 </h3><ul class="info-list"><li>QQ音乐账号用于获取音乐资源，需要保持登录状态</li><li>登录凭证有效期有限，过期后需要重新扫码登录</li><li>建议在凭证即将过期时提前刷新登录</li><li>扫码登录需要使用QQ或QQ音乐APP扫描</li></ul></div>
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

<style scoped>
/*!
 * Smart-restored (UTF-8 decoded) CSS — annotated
 * Source : assets/QQMusicManagePage-rbrWRbLm.css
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
  max-width: 600px;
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
  animation: spin-d049d8e2 .8s linear infinite;
  margin-bottom: var(--spacing-md);
}
/* ── 动画关键帧 @keyframes ── */
@keyframes spin-d049d8e2 {
  to {
    transform: rotate(360deg);
  }
}
.status-card {
  background: var(--color-card);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  padding: var(--spacing-lg);
  margin-bottom: var(--spacing-md);
}
.status-header {
  display: flex;
  align-items: flex-start;
  gap: var(--spacing-md);
  margin-bottom: var(--spacing-lg);
}
.status-icon {
  width: 48px;
  height: 48px;
  border-radius: var(--radius-md);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}
.status-icon svg {
  width: 24px;
  height: 24px;
}
.status-icon.status-success {
  background: var(--color-success-bg);
  color: var(--color-success);
}
.status-icon.status-warning {
  background: var(--color-warning-bg);
  color: var(--color-warning);
}
.status-icon.status-error {
  background: var(--color-error-bg);
  color: var(--color-error);
}
.status-icon.status-unknown {
  background: var(--color-border);
  color: var(--color-text-secondary);
}
.status-text {
  flex: 1;
  min-width: 0;
}
.status-label {
  display: inline-block;
  font-size: var(--text-sm);
  font-weight: var(--font-semibold);
  padding: 2px 8px;
  border-radius: var(--radius-sm);
  margin-bottom: var(--spacing-xs);
}
.status-label.status-success {
  background: var(--color-success-bg);
  color: var(--color-success);
}
.status-label.status-warning {
  background: var(--color-warning-bg);
  color: var(--color-warning);
}
.status-label.status-error {
  background: var(--color-error-bg);
  color: var(--color-error);
}
.status-label.status-unknown {
  background: var(--color-border);
  color: var(--color-text-secondary);
}
.status-desc {
  font-size: var(--text-sm);
  color: var(--color-text-secondary);
}
.status-details {
  background: var(--color-bg);
  border-radius: var(--radius-md);
  padding: var(--spacing-md);
  margin-bottom: var(--spacing-lg);
}
.detail-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: var(--spacing-xs) 0;
}
.detail-item:not(:last-child) {
  border-bottom: 1px solid var(--color-border);
}
.detail-label {
  font-size: var(--text-sm);
  color: var(--color-text-secondary);
}
.detail-value {
  font-size: var(--text-sm);
  font-weight: var(--font-medium);
}
.detail-value.text-warning {
  color: var(--color-warning);
}
.status-actions {
  display: flex;
  gap: var(--spacing-sm);
}
.action-button {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: var(--spacing-xs);
  padding: var(--spacing-sm) var(--spacing-md);
  font-size: var(--text-sm);
  font-weight: var(--font-medium);
  border: none;
  border-radius: var(--radius-md);
  cursor: pointer;
  transition: all var(--transition-fast);
}
.action-button svg {
  width: 16px;
  height: 16px;
}
.action-button:disabled {
  opacity: .6;
  cursor: not-allowed;
}
.action-button.primary {
  background: var(--color-primary);
  color: #fff;
}
.action-button.primary:hover:not(:disabled) {
  background: var(--color-primary-dark);
}
.action-button.secondary {
  background: var(--color-border);
  color: var(--color-text);
}
.action-button.secondary:hover:not(:disabled) {
  background: var(--color-text-placeholder);
}
.info-card {
  background: var(--color-card);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  padding: var(--spacing-lg);
}
.info-title {
  display: flex;
  align-items: center;
  gap: var(--spacing-sm);
  font-size: var(--text-base);
  font-weight: var(--font-semibold);
  margin-bottom: var(--spacing-md);
}
.info-title svg {
  width: 18px;
  height: 18px;
  color: var(--color-primary);
}
.info-list {
  list-style: none;
  padding: 0;
  margin: 0;
}
.info-list li {
  position: relative;
  padding-left: var(--spacing-md);
  font-size: var(--text-sm);
  color: var(--color-text-secondary);
  line-height: 1.6;
}
.info-list li:not(:last-child) {
  margin-bottom: var(--spacing-xs);
}
.info-list li:before {
  content: "";
  position: absolute;
  left: 0;
  top: 8px;
  width: 4px;
  height: 4px;
  background: var(--color-text-placeholder);
  border-radius: 50%;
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
  max-width: 360px;
  width: 100%;
  max-height: 90vh;
  overflow-y: auto;
}
.modal-title {
  font-size: var(--text-lg);
  font-weight: var(--font-semibold);
  margin-bottom: var(--spacing-xs);
  text-align: center;
}
.modal-subtitle {
  font-size: var(--text-sm);
  color: var(--color-text-secondary);
  text-align: center;
  margin-bottom: var(--spacing-lg);
}
.modal-actions {
  display: flex;
  gap: var(--spacing-sm);
  justify-content: center;
  margin-top: var(--spacing-lg);
}
.modal-btn {
  flex: 1;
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
.qrcode-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  min-height: 200px;
  justify-content: center;
}
.qrcode-loading {
  display: flex;
  flex-direction: column;
  align-items: center;
  color: var(--color-text-secondary);
}
.qrcode-wrapper {
  position: relative;
  width: 200px;
  height: 200px;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  overflow: hidden;
  background: #fff;
}
.qrcode-wrapper.expired {
  opacity: .3;
}
.qrcode-image {
  width: 100%;
  height: 100%;
  object-fit: contain;
}
.qrcode-overlay {
  position: absolute;
  inset: 0;
  background: #000000b3;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  color: #fff;
  gap: var(--spacing-xs);
  opacity: 1;
}
.qrcode-wrapper.expired .qrcode-overlay {
  opacity: 1;
}
.qrcode-overlay svg {
  width: 32px;
  height: 32px;
}
.qrcode-overlay span {
  font-size: var(--text-sm);
}
.qrcode-refresh-click {
  position: absolute;
  inset: 0;
  cursor: pointer;
}
.qrcode-timer {
  margin-top: var(--spacing-sm);
  font-size: var(--text-xs);
  color: var(--color-text-secondary);
}
.qrcode-status {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: var(--spacing-sm);
  margin-top: var(--spacing-md);
  padding: var(--spacing-sm) var(--spacing-md);
  background: var(--color-bg);
  border-radius: var(--radius-md);
  font-size: var(--text-sm);
  color: var(--color-text-secondary);
}
.qrcode-status.status-success {
  background: var(--color-success-bg);
  color: var(--color-success);
}
.qrcode-status.status-info {
  background: var(--color-info-bg);
  color: var(--color-info);
}
.qrcode-status.status-error {
  background: var(--color-error-bg);
  color: var(--color-error);
}
.qrcode-avatar {
  width: 24px;
  height: 24px;
  border-radius: 50%;
}
/* ── 媒体查询 @media ── */
@media (min-width: 768px) {
  .action-button {
    flex: none;
    min-width: 140px;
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
