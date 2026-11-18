import { withDirectives, directiveBum, inject, onMounted, ref, useToast, watch } from "@/shared/runtime";
<script setup>

import { createDebateSocket } from "@/composables/useDebateSocket";

import { getDebateActive } from "@/api/debate";
import { getDebateResults } from "@/api/debate";
import { helper_zb13 } from "@/api/debate";


import { putDebateOperatorRounds } from "@/api/debate";
import { putDebateOperatorRoundsActive } from "@/api/debate";
import { putDebateOperatorRoundsLock } from "@/api/debate";
import { putDebateOperatorRoundsReset } from "@/api/debate";



const VoteDisplayPageConst0 = "debate_op_pwd";
const val2 = inject();
const useToast1 = useToast();
const refVal = ref(null);
const { result } = createDebateSocket(refVal);
const refVal2 = ref(null);
const val4 = applyDirectives(()=>result.value || refVal2.value);
const refVal3 = ref(null);
let val5 = null;
function zz0() {
    if (val5) {
        clearInterval(val5);
    }
    if (!(!val4.value || val4.value.locked)) {
        val5 = setInterval(()=>{
            if (refVal3.value === null || refVal3.value <= 0) {
                if (val5) {
                    clearInterval(val5);
                }
                return;
            }
            refVal3.value -= 1;
        }, 1000);
    }
}
watch(()=>val4.value?.secondsLeft, (val1)=>{
    if (val1 == null) {
        refVal3.value = null;
    } else {
        refVal3.value = val1;
    }
    zz0();
});
watch(()=>val4.value?.locked, (val1)=>{
    if (val1 && val5) {
        clearInterval(val5);
        refVal3.value = 0;
    }
});
const val6 = applyDirectives(()=>(val4.value?.debaterVotes || []).filter((val1)=>val1.side === "A").sort((val1, val9)=>val9.votes - val1.votes));
const val7 = applyDirectives(()=>(val4.value?.debaterVotes || []).filter((val1)=>val1.side === "B").sort((val1, val9)=>val9.votes - val1.votes));
const val8 = applyDirectives(()=>val6.value.length <= 1 && val7.value.length <= 1);
function zz1(val1) {
    if (!val4.value) {
        return 0;
    }
    const val9 = val4.value.supportA + val4.value.supportB;
    if (val9 === 0) {
        return 0;
    }
    return Math.round(val1 / val9 * 100);
}
function zz2(val1) {
    if (val1 == null) {
        return "--:--";
    }
    const val9 = Math.floor(val1 / 60);
    const val10 = val1 % 60;
    return `${String(val9).padStart(2, "0")}:${String(val10).padStart(2, "0")}`;
}
const refVal4 = ref(false);
const refVal5 = ref("");
const refVal6 = ref(false);
const refVal7 = ref("");
const refVal8 = ref(false);
const refVal9 = ref(null);
const refVal10 = ref(false);
function zz3() {
    return refVal.value && sessionStorage.getItem(`${VoteDisplayPageConst0}:${refVal.value}`) || "";
}
function zz4(val1) {
    if (refVal.value) {
        sessionStorage.setItem(`${VoteDisplayPageConst0}:${refVal.value}`, val1);
    }
}
function zz5() {
    if (refVal.value) {
        sessionStorage.removeItem(`${VoteDisplayPageConst0}:${refVal.value}`);
    }
}
async function zz6() {
    if (!refVal.value) {
        return;
    }
    const val1 = zz3();
    if (val1) {
        try {
            const val9 = await helper_zb13(refVal.value, val1);
            if (val9.data.code === 200 && val9.data.data) {
                refVal9.value = val9.data.data;
                refVal8.value = true;
            } else {
                zz5();
            }
        } catch  {
            zz5();
        }
    }
}
function zz7() {
    refVal7.value = "";
    refVal5.value = "";
    refVal4.value = true;
}
async function zz8() {
    if (!refVal.value) {
        return;
    }
    const val1 = refVal5.value.trim();
    if (!val1) {
        refVal7.value = "请输入密码";
        return;
    }
    refVal6.value = true;
    refVal7.value = "";
    try {
        const val9 = await helper_zb13(refVal.value, val1);
        if (val9.data.code === 200 && val9.data.data) {
            zz4(val1);
            refVal9.value = val9.data.data;
            refVal8.value = true;
            refVal4.value = false;
            refVal10.value = true;
            useToast1.success("已进入操作员模式");
        } else {
            refVal7.value = val9.data.message || "密码错误";
        }
    } catch (error) {
        refVal7.value = error?.message || "验证失败";
    } finally{
        refVal6.value = false;
    }
}
function zz9() {
    zz5();
    refVal8.value = false;
    refVal9.value = null;
    refVal10.value = false;
}
function zz13() {
    if (!refVal.value) {
        return;
    }
    const text = `${window.location.origin}/vote/screen?round=${refVal.value}`;
    navigator.clipboard.writeText(text).then(()=>useToast1.success("投屏二维码链接已复制"), ()=>useToast1.error(`复制失败：${text}`));
}
async function zz14() {
    if (refVal.value) {
        try {
            const val1 = await helper_zb13(refVal.value, zz3());
            if (val1.data.code === 200 && val1.data.data) {
                refVal9.value = val1.data.data;
            }
            const val9 = await getDebateResults(refVal.value);
            if (val9.data.code === 200) {
                refVal2.value = val9.data.data;
            }
        } catch  {}
    }
}
const refVal11 = ref(false);
const refVal12 = ref({
    topic: "",
    sideAName: "",
    sideBName: "",
    voteDurationSeconds: 600,
    displayOrder: 0,
    publicDisplay: false,
    debaters: []
});
const refVal13 = ref([]);
const refVal14 = ref([]);
const refVal15 = ref(false);
function zz15() {
    const refVal9Value = refVal9.value;
    if (refVal9Value) {
        refVal12.value = {
            topic: refVal9Value.topic,
            sideAName: refVal9Value.sideAName,
            sideBName: refVal9Value.sideBName,
            voteDurationSeconds: refVal9Value.voteDurationSeconds,
            displayOrder: refVal9Value.displayOrder,
            publicDisplay: refVal9Value.publicDisplay === 1,
            debaters: []
        };
        refVal13.value = (refVal9Value.debaters || []).filter((val9)=>val9.side === "A").map((val9)=>({
                name: val9.name,
                side: "A",
                position: val9.position,
                displayOrder: val9.displayOrder
            }));
        refVal14.value = (refVal9Value.debaters || []).filter((val9)=>val9.side === "B").map((val9)=>({
                name: val9.name,
                side: "B",
                position: val9.position,
                displayOrder: val9.displayOrder
            }));
        refVal11.value = true;
    }
}
function zz16(side) {
    const val9 = side === "A" ? refVal13 : refVal14;
    val9.value.push({
        name: "",
        side,
        position: "",
        displayOrder: val9.value.length + 1
    });
}
function zz17(val1) {
    refVal13.value = refVal13.value.filter((val9)=>val9 !== val1);
    refVal14.value = refVal14.value.filter((val9)=>val9 !== val1);
}
async function zz18() {
    if (!refVal.value) {
        return;
    }
    const val1 = [
        ...refVal13.value,
        ...refVal14.value
    ].filter((val9)=>val9.name.trim());
    if (!refVal12.value.topic.trim()) {
        useToast1.error("辩题不能为空");
        return;
    }
    if (val1.length === 0) {
        useToast1.error("至少需要一名辩手");
        return;
    }
    refVal12.value.debaters = val1;
    refVal15.value = true;
    try {
        const val9 = await putDebateOperatorRounds(refVal.value, zz3(), refVal12.value);
        if (val9.data.code === 200) {
            refVal9.value = val9.data.data;
            useToast1.success("已保存");
            refVal11.value = false;
        } else {
            useToast1.error(val9.data.message || "保存失败");
        }
    } catch (error) {
        useToast1.error(error?.message || "保存失败");
    } finally{
        refVal15.value = false;
    }
}
onMounted(async ()=>{
    const round = val2.query.round;
    if (round) {
        refVal.value = Number(round);
    } else {
        try {
            const val9 = await getDebateActive();
            if (val9.data.code === 200 && val9.data.data) {
                refVal.value = val9.data.data.id;
            }
        } catch  {}
    }
    if (refVal.value) {
        try {
            const val9 = await getDebateResults(refVal.value);
            if (val9.data.code === 200) {
                refVal2.value = val9.data.data;
            }
        } catch  {}
        await zz6();
    }
});
directiveBum(()=>{
    if (val5) {
        clearInterval(val5);
    }
});
async function zz10() {
    if (refVal.value && confirm("确认重置倒计时？时钟会回到满时长重新开始，已投票数保留。")) {
        try {
            const val1 = await putDebateOperatorRoundsReset(refVal.value, zz3());
            if (val1.data.code === 200) {
                useToast1.success("已重置倒计时");
                await zz14();
            } else {
                useToast1.error(val1.data.message || "操作失败");
            }
        } catch (error) {
            useToast1.error(error?.message || "操作失败");
        }
    }
}
async function zz11() {
    if (refVal.value && confirm("确认立即锁票？观众将无法再投票。")) {
        try {
            const val1 = await putDebateOperatorRoundsLock(refVal.value, zz3());
            if (val1.data.code === 200) {
                useToast1.success("已锁票");
                await zz14();
            } else {
                useToast1.error(val1.data.message || "操作失败");
            }
        } catch (error) {
            useToast1.error(error?.message || "操作失败");
        }
    }
}
async function zz12() {
    if (refVal.value && confirm(`确认激活此场并开始计时？
其他场次会被自动停用。`)) {
        try {
            const val1 = await putDebateOperatorRoundsActive(refVal.value, zz3());
            if (val1.data.code === 200) {
                useToast1.success("已激活");
                await zz14();
            } else {
                useToast1.error(val1.data.message || "操作失败");
            }
        } catch (error) {
            useToast1.error(error?.message || "操作失败");
        }
    }
}
</script>

<template>
  <div class="display-root">
    <template v-if="val4">
      <header class="head">
        <div class="topic-block">
          <h1 class="topic">{{ val4.topic }}</h1>
          <div class="sides">
            <span class="side a">{{ val4.sideAName }}</span>
            <span class="vs">VS</span>
            <span class="side b">{{ val4.sideBName }}</span>
          </div>
        </div>
        <div class="meta-block">
          <div class="total">
            <span class="total-num">{{ val4.totalVotes }}</span>
            <span class="total-label">总票数</span>
          </div>
          <div class="badge" :class='val4.locked ? "locked" : "live"'>
            <span v-if="val4.locked">已锁票</span>
            <span v-else>
              <span class="dot" />
               进行中 · {{ zz2(refVal3) }}
            </span>
          </div>
        </div>
      </header>
      <section class="bars">
        <div class="bar-row">
          <div class="bar-label a">{{ val4.sideAName }}（正方）</div>
          <div class="bar-track">
            <div class="bar-fill a" :style="{ width: `${zz1(val4.supportA)}%` }" />
            <span class="bar-num">{{ val4.supportA }}</span>
          </div>
        </div>
        <div class="bar-row">
          <div class="bar-label b">{{ val4.sideBName }}（反方）</div>
          <div class="bar-track">
            <div class="bar-fill b" :style="{ width: `${zz1(val4.supportB)}%` }" />
            <span class="bar-num">{{ val4.supportB }}</span>
          </div>
        </div>
      </section>
      <section v-if="!val8" class="debaters-grid">
        <div class="dcol">
          <h3>{{ val4.sideAName }} 佳辩排行</h3>
          <ol>
            <li v-for="item in val6" :key="item.id">
              <span class="rank">{{ item.position || "" }}</span>
              <span class="dname">{{ item.name }}</span>
              <span class="dvotes">{{ item.votes }}</span>
            </li>
          </ol>
        </div>
        <div class="dcol">
          <h3>{{ val4.sideBName }} 佳辩排行</h3>
          <ol>
            <li v-for="item in val7" :key="item.id">
              <span class="rank">{{ item.position || "" }}</span>
              <span class="dname">{{ item.name }}</span>
              <span class="dvotes">{{ item.votes }}</span>
            </li>
          </ol>
        </div>
      </section>
    </template>
    <div v-else class="placeholder">
      <div class="spinner" />
      <div>加载中…</div>
    </div>
    <div v-if="refVal8" class="op-toolbar" :class="{ open: refVal10 }">
      <button class="op-toggle" @click="refVal10 = !refVal10" title="操作员面板">
        <svg v-if="refVal10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <line x1="18" y1="6" x2="6" y2="18" />
          <line x1="6" y1="6" x2="18" y2="18" />
        </svg>
        <svg v-else viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <circle cx="12" cy="12" r="3" />
          <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
        </svg>
      </button>
      <div v-if="refVal10" class="op-menu">
        <div class="op-header">
          <span class="op-title">操作员</span>
          <button class="op-logout" @click="zz9">登出</button>
        </div>
        <button class="op-btn" @click="zz15">
          <span class="op-icon">✏️</span>
          <span>编辑场次信息</span>
        </button>
        <button class="op-btn" @click="zz10">
          <span class="op-icon">🔄</span>
          <span>重置倒计时</span>
        </button>
        <button v-if="refVal9 &amp;&amp; refVal9.isActive !== 1" class="op-btn" @click="zz12">
          <span class="op-icon">▶️</span>
          <span>激活并开始</span>
        </button>
        <button v-if="refVal9 &amp;&amp; refVal9.isActive === 1 &amp;&amp; refVal9.locked !== 1" class="op-btn danger" @click="zz11">
          <span class="op-icon">🔒</span>
          <span>立即锁票</span>
        </button>
        <button class="op-btn" @click="zz13">
          <span class="op-icon">🔗</span>
          <span>复制二维码链接</span>
        </button>
      </div>
    </div>
    <button v-else class="op-trigger" @click="zz7" title="操作员登录">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <rect x="3" y="11" width="18" height="11" rx="2" />
        <path d="M7 11V7a5 5 0 0 1 10 0v4" />
      </svg>
    </button>
    <div v-if="refVal4" class="modal-mask" @click.self="refVal4 = false">
      <div class="modal-card">
        <h2>操作员登录</h2>
        <p class="modal-sub">输入管理员提供的 6 位操作员密码</p>
        <input class="pwd-input" type="tel" inputmode="numeric" maxlength="6" placeholder="••••••" autofocus @keyup.enter="zz8" v-model="refVal5" />
        <p v-if="refVal7" class="modal-error">{{ refVal7 }}</p>
        <div class="modal-foot">
          <button class="modal-btn ghost" @click="refVal4 = false">取消</button>
          <button class="modal-btn primary" :disabled="refVal6" @click="zz8">{{ refVal6 ? "验证中…" : "进入" }}</button>
        </div>
      </div>
    </div>
    <div v-if="refVal11" class="modal-mask" @click.self="refVal11 = false">
      <div class="modal-card editor">
        <h2>编辑场次</h2>
        <div class="editor-body">
          <label class="field">
            <span>辩题</span>
            <input class="form-input" type="text" v-model="refVal12.topic" />
          </label>
          <div class="field-row">
            <label class="field">
              <span>正方名称</span>
              <input class="form-input" type="text" v-model="refVal12.sideAName" />
            </label>
            <label class="field">
              <span>反方名称</span>
              <input class="form-input" type="text" v-model="refVal12.sideBName" />
            </label>
          </div>
          <div class="field-row">
            <label class="field">
              <span>时长（秒）</span>
              <input class="form-input" type="number" v-model.number="refVal12.voteDurationSeconds" />
            </label>
            <label class="field">
              <span>顺序</span>
              <input class="form-input" type="number" v-model.number="refVal12.displayOrder" />
            </label>
            <label class="field check">
              <input type="checkbox" v-model="refVal12.publicDisplay" />
               大屏公开 
            </label>
          </div>
          <div class="debater-editor">
            <div class="dec-col">
              <div class="dec-head">
                <h4>正方辩手</h4>
                <button type="button" class="add-btn" @click='zz16("A")'>+ 添加</button>
              </div>
              <div v-for="(item, index) in refVal13" :key="`a-${index}`" class="d-row">
                <input class="d-input pos" placeholder="一辩" v-model="item.position" />
                <input class="d-input name" placeholder="姓名" v-model="item.name" />
                <button class="d-remove" @click="zz17(item)" type="button">×</button>
              </div>
            </div>
            <div class="dec-col">
              <div class="dec-head">
                <h4>反方辩手</h4>
                <button type="button" class="add-btn" @click='zz16("B")'>+ 添加</button>
              </div>
              <div v-for="(item, index) in refVal14" :key="`b-${index}`" class="d-row">
                <input class="d-input pos" placeholder="一辩" v-model="item.position" />
                <input class="d-input name" placeholder="姓名" v-model="item.name" />
                <button class="d-remove" @click="zz17(item)" type="button">×</button>
              </div>
            </div>
          </div>
        </div>
        <div class="modal-foot">
          <button class="modal-btn ghost" @click="refVal11 = false">取消</button>
          <button class="modal-btn primary" :disabled="refVal15" @click="zz18">{{ refVal15 ? "保存中…" : "保存" }}</button>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped src="@/styles/pages/VoteDisplayPage.css"></style>
