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

<style scoped src="@/styles/pages/QQBindPage.css"></style>
