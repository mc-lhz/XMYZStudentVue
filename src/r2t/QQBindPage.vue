import { cloneIfRaw, inject, onMounted, ref, useRouter, useToast, useUserStore } from "@/shared/runtime";
<script setup>







const val2 = inject();
const useRouter1 = useRouter();
const useUserStore1 = useUserStore();
const useToast1 = useToast();
const refVal = ref("choose");
const refVal2 = ref(false);
const refVal3 = ref("");
const val3 = cloneIfRaw({
    openid: "",
    unionid: "",
    nickname: "",
    avatar: ""
});
const val4 = cloneIfRaw({
    username: "",
    password: ""
});
const val5 = cloneIfRaw({
    username: "",
    password: ""
});
onMounted(()=>{
    const { openid, unionid, nickname, avatar } = val2.query;
    if (!openid) {
        useRouter1.push("/");
        return;
    }
    val3.openid = openid;
    val3.unionid = unionid || undefined;
    val3.nickname = nickname || undefined;
    val3.avatar = avatar || undefined;
});
async function zz0() {
    if (!val4.username || !val4.password) {
        refVal3.value = "请填写用户名和密码";
        return;
    }
    refVal2.value = true;
    refVal3.value = "";
    try {
        const val1 = await useUserStore1.qqBind(val4.username, val4.password, val3);
        if (val1.code === 200) {
            useToast1.success("绑定成功");
            const val6 = useUserStore1.consumeRedirectRoute();
            useRouter1.push(val6 || "/");
        } else {
            refVal3.value = val1.message || "绑定失败";
        }
    } catch  {
        refVal3.value = "网络错误";
    } finally{
        refVal2.value = false;
    }
}
async function zz1() {
    if (!val5.username || !val5.password) {
        refVal3.value = "请填写用户名和密码";
        return;
    }
    if (val5.password.length < 6) {
        refVal3.value = "密码至少 6 位";
        return;
    }
    if (!/^[a-zA-Z0-9_]+$/.test(val5.username)) {
        refVal3.value = "用户名只能包含英文字母、数字和下划线";
        return;
    }
    refVal2.value = true;
    refVal3.value = "";
    try {
        const val1 = await useUserStore1.qqRegister(val5.username, val5.password, val3);
        if (val1.code === 200) {
            useToast1.success("注册成功");
            const val6 = useUserStore1.consumeRedirectRoute();
            useRouter1.push(val6 || "/");
        } else {
            refVal3.value = val1.message || "注册失败";
        }
    } catch  {
        refVal3.value = "网络错误";
    } finally{
        refVal2.value = false;
    }
}
</script>

<template>
  <div class="qq-bind-page">
    <div class="card">
      <div class="qq-info">
        <img v-if="val3.avatar" :src="val3.avatar" alt="头像" class="qq-avatar" />
        <div v-else class="qq-avatar-placeholder">QQ</div>
        <span class="qq-nickname">{{ val3.nickname || "QQ用户" }}</span>
      </div>
      <div v-if="refVal === 'choose'" class="mode-choose">
        <h2>请选择操作</h2>
        <p class="hint">该 QQ 尚未绑定账号，请选择：</p>
        <div class="button-group">
          <button class="btn btn-primary" @click='refVal = "bind"'> 绑定已有账号 </button>
          <button class="btn btn-secondary" @click='refVal = "register"'> 注册新账号 </button>
        </div>
      </div>
      <div v-else-if="refVal === 'bind'" class="form-section">
        <h2>绑定已有账号</h2>
        <div class="form-group">
          <label>用户名</label>
          <input type="text" placeholder="请输入用户名" :disabled="refVal2" v-model="val4.username" />
        </div>
        <div class="form-group">
          <label>密码</label>
          <input type="password" placeholder="请输入密码" :disabled="refVal2" v-model="val4.password" />
        </div>
        <p v-if="refVal3" class="error-message">{{ refVal3 }}</p>
        <div class="button-group">
          <button class="btn btn-primary" :disabled="refVal2" @click="zz0">{{ refVal2 ? "绑定中..." : "确认绑定" }}</button>
          <button class="btn btn-text" :disabled="refVal2" @click='refVal = "choose"'> 返回 </button>
        </div>
      </div>
      <div v-else-if="refVal === 'register'" class="form-section">
        <h2>注册新账号</h2>
        <div class="form-group">
          <label>用户名</label>
          <input type="text" placeholder="英文字母、数字、下划线" :disabled="refVal2" v-model="val5.username" />
        </div>
        <div class="form-group">
          <label>密码</label>
          <input type="password" placeholder="至少 6 位" :disabled="refVal2" v-model="val5.password" />
        </div>
        <p v-if="refVal3" class="error-message">{{ refVal3 }}</p>
        <div class="button-group">
          <button class="btn btn-primary" :disabled="refVal2" @click="zz1">{{ refVal2 ? "注册中..." : "确认注册" }}</button>
          <button class="btn btn-text" :disabled="refVal2" @click='refVal = "choose"'> 返回 </button>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
/*!
 * Smart-restored (UTF-8 decoded) CSS — annotated
 * Source : assets/QQBindPage-AtbFaL-O.css
 * Origin : https://xmyzstudent.com/
 * Date   : 2026-07-21
 * Note   : Beautified by esbuild; \uXXXX decoded to UTF-8; section comments added.
 */
.qq-bind-page {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--color-bg);
  padding: var(--spacing-md);
}
.card {
  width: 100%;
  max-width: 400px;
  background: var(--color-card);
  border-radius: var(--radius-lg);
  padding: var(--spacing-xl);
  box-shadow: var(--shadow-lg);
}
.qq-info {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--spacing-sm);
  margin-bottom: var(--spacing-xl);
  padding-bottom: var(--spacing-lg);
  border-bottom: 1px solid var(--color-border);
}
.qq-avatar {
  width: 64px;
  height: 64px;
  border-radius: 50%;
  object-fit: cover;
}
.qq-avatar-placeholder {
  width: 64px;
  height: 64px;
  border-radius: 50%;
  background: var(--color-primary);
  color: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: var(--font-bold);
}
.qq-nickname {
  font-size: var(--text-lg);
  font-weight: var(--font-semibold);
  color: var(--color-text);
}
.mode-choose h2,
.form-section h2 {
  text-align: center;
  font-size: var(--text-xl);
  margin-bottom: var(--spacing-sm);
  color: var(--color-text);
}
.hint {
  text-align: center;
  color: var(--color-text-secondary);
  margin-bottom: var(--spacing-lg);
}
.form-group {
  margin-bottom: var(--spacing-md);
}
.form-group label {
  display: block;
  margin-bottom: var(--spacing-xs);
  font-size: var(--text-sm);
  color: var(--color-text-secondary);
}
.form-group input {
  width: 100%;
  padding: var(--spacing-sm) var(--spacing-md);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  font-size: var(--text-base);
  background: var(--color-bg);
  color: var(--color-text);
}
.form-group input:focus {
  outline: none;
  border-color: var(--color-primary);
}
.form-group input:disabled {
  opacity: .6;
}
.error-message {
  color: var(--color-error);
  font-size: var(--text-sm);
  margin-bottom: var(--spacing-md);
}
.button-group {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-sm);
}
.btn {
  padding: var(--spacing-sm) var(--spacing-lg);
  border-radius: var(--radius-md);
  font-size: var(--text-base);
  font-weight: var(--font-medium);
  cursor: pointer;
  transition: all var(--transition-fast);
  border: none;
}
.btn:disabled {
  opacity: .6;
  cursor: not-allowed;
}
.btn-primary {
  background: var(--color-primary);
  color: #fff;
}
.btn-primary:hover:not(:disabled) {
  background: var(--color-primary-dark);
}
.btn-secondary {
  background: var(--color-bg);
  border: 1px solid var(--color-border);
  color: var(--color-text);
}
.btn-secondary:hover:not(:disabled) {
  background: var(--color-border);
}
.btn-text {
  background: transparent;
  color: var(--color-text-secondary);
}
.btn-text:hover:not(:disabled) {
  color: var(--color-text);
}
</style>
