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

<style scoped>
/*!
 * Smart-restored (UTF-8 decoded) CSS — annotated
 * Source : assets/VoteDisplayPage-BYy7wvYm.css
 * Origin : https://xmyzstudent.com/
 * Date   : 2026-07-21
 * Note   : Beautified by esbuild; \uXXXX decoded to UTF-8; section comments added.
 */
.display-root {
  min-height: 100vh;
  min-height: 100dvh;
  background: #f9fafb;
  color: #1f2937;
  font-family:
    -apple-system,
    BlinkMacSystemFont,
    PingFang SC,
    Microsoft YaHei,
    sans-serif;
  padding: 40px 56px 80px;
  display: flex;
  flex-direction: column;
  gap: 36px;
}
.placeholder {
  margin: auto;
  text-align: center;
  color: #6b7280;
  font-size: 18px;
  display: flex;
  flex-direction: column;
  gap: 16px;
  align-items: center;
}
.spinner {
  width: 40px;
  height: 40px;
  border: 4px solid #e5e7eb;
  border-top-color: #2563eb;
  border-radius: 50%;
  animation: spin-931d8ad0 .8s linear infinite;
}
/* ── 动画关键帧 @keyframes ── */
@keyframes spin-931d8ad0 {
  to {
    transform: rotate(360deg);
  }
}
.head {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 32px;
  flex-wrap: wrap;
}
.topic {
  font-size: 44px;
  font-weight: 700;
  line-height: 1.25;
  margin: 0 0 16px;
  color: #111827;
}
.sides {
  display: flex;
  align-items: center;
  gap: 24px;
  font-size: 22px;
  font-weight: 600;
}
.sides .a {
  color: #2563eb;
}
.sides .b {
  color: #dc2626;
}
.sides .vs {
  color: #9ca3af;
  font-size: 18px;
}
.meta-block {
  display: flex;
  gap: 20px;
  align-items: center;
  flex-wrap: wrap;
}
.total {
  background: #fff;
  border: 1px solid #e5e7eb;
  border-radius: 14px;
  padding: 14px 24px;
  text-align: center;
  box-shadow: 0 2px 8px #0000000a;
}
.total-num {
  display: block;
  font-size: 36px;
  font-weight: 700;
  color: #f59e0b;
  font-variant-numeric: tabular-nums;
  line-height: 1;
}
.total-label {
  font-size: 13px;
  color: #6b7280;
  margin-top: 4px;
  display: block;
}
.badge {
  padding: 10px 18px;
  border-radius: 10px;
  font-size: 18px;
  font-weight: 600;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-variant-numeric: tabular-nums;
}
.badge.live {
  background: #fee2e2;
  color: #dc2626;
}
.badge.locked {
  background: #e5e7eb;
  color: #6b7280;
}
.badge .dot {
  width: 8px;
  height: 8px;
  background: #dc2626;
  border-radius: 50%;
  animation: pulse-931d8ad0 1.2s ease-in-out infinite;
}
/* ── 动画关键帧 @keyframes ── */
@keyframes pulse-931d8ad0 {
  50% {
    opacity: .3;
  }
}
.bars {
  display: flex;
  flex-direction: column;
  gap: 24px;
}
.bar-row {
  display: flex;
  align-items: center;
  gap: 20px;
}
.bar-label {
  font-size: 22px;
  font-weight: 600;
  min-width: 220px;
}
.bar-label.a {
  color: #2563eb;
}
.bar-label.b {
  color: #dc2626;
}
.bar-track {
  flex: 1;
  height: 48px;
  background: #fff;
  border: 1px solid #e5e7eb;
  border-radius: 10px;
  overflow: hidden;
  position: relative;
  box-shadow: inset 0 1px 2px #0000000a;
}
.bar-fill {
  height: 100%;
  transition: width .6s cubic-bezier(.2, .8, .2, 1);
}
.bar-fill.a {
  background:
    linear-gradient(
      90deg,
      #2563eb,
      #60a5fa);
}
.bar-fill.b {
  background:
    linear-gradient(
      90deg,
      #dc2626,
      #f87171);
}
.bar-num {
  position: absolute;
  right: 16px;
  top: 50%;
  transform: translateY(-50%);
  font-size: 22px;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
  color: #111827;
}
.debaters-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 32px;
}
.dcol h3 {
  font-size: 18px;
  color: #374151;
  font-weight: 600;
  margin-bottom: 12px;
}
.dcol ol {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.dcol li {
  display: flex;
  align-items: center;
  gap: 14px;
  background: #fff;
  border: 1px solid #e5e7eb;
  padding: 12px 18px;
  border-radius: 10px;
  font-size: 17px;
  box-shadow: 0 1px 2px #00000008;
}
.dcol li:first-child {
  background:
    linear-gradient(
      90deg,
      #fffbeb,
      #fff);
  border-color: #fbbf24;
}
.rank {
  color: #6b7280;
  font-size: 13px;
  min-width: 40px;
}
.dname {
  flex: 1;
  font-weight: 600;
  color: #111827;
}
.dvotes {
  font-size: 22px;
  font-weight: 700;
  color: #f59e0b;
  font-variant-numeric: tabular-nums;
}
.op-trigger {
  position: fixed;
  right: 24px;
  bottom: 24px;
  width: 48px;
  height: 48px;
  background: #fff;
  border: 1px solid #e5e7eb;
  border-radius: 50%;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #6b7280;
  box-shadow: 0 4px 16px #00000014;
  transition: all .15s;
  z-index: 100;
}
.op-trigger:hover {
  color: #2563eb;
  border-color: #2563eb;
  transform: translateY(-2px);
}
.op-trigger svg {
  width: 22px;
  height: 22px;
}
.op-toolbar {
  position: fixed;
  right: 24px;
  bottom: 24px;
  z-index: 100;
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 12px;
}
.op-toggle {
  width: 52px;
  height: 52px;
  background: #2563eb;
  color: #fff;
  border: none;
  border-radius: 50%;
  cursor: pointer;
  box-shadow: 0 6px 20px #2563eb59;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all .2s;
}
.op-toggle:hover {
  background: #1d4ed8;
  transform: scale(1.05);
}
.op-toggle svg {
  width: 24px;
  height: 24px;
}
.op-menu {
  background: #fff;
  border: 1px solid #e5e7eb;
  border-radius: 14px;
  padding: 10px;
  box-shadow: 0 12px 32px #00000026;
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-width: 220px;
  animation: slide-up-931d8ad0 .2s ease-out;
}
/* ── 动画关键帧 @keyframes ── */
@keyframes slide-up-931d8ad0 {
  0% {
    opacity: 0;
    transform: translateY(10px);
  }
}
.op-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 6px 10px 10px;
  border-bottom: 1px solid #f3f4f6;
  margin-bottom: 6px;
}
.op-title {
  font-size: 13px;
  color: #6b7280;
  font-weight: 600;
}
.op-logout {
  background: none;
  border: none;
  color: #9ca3af;
  font-size: 12px;
  cursor: pointer;
}
.op-logout:hover {
  color: #dc2626;
}
.op-btn {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px 12px;
  font-size: 14px;
  background: transparent;
  color: #1f2937;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  text-align: left;
  transition: background .12s;
}
.op-btn:hover {
  background: #f3f4f6;
}
.op-btn.danger {
  color: #dc2626;
}
.op-btn.danger:hover {
  background: #fee2e2;
}
.op-icon {
  font-size: 16px;
  width: 20px;
  display: inline-flex;
  justify-content: center;
}
.modal-mask {
  position: fixed;
  inset: 0;
  background: #0006;
  z-index: 200;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
}
.modal-card {
  background: #fff;
  border-radius: 16px;
  padding: 28px;
  width: 100%;
  max-width: 380px;
  box-shadow: 0 20px 60px #0000004d;
}
.modal-card.editor {
  max-width: 720px;
  max-height: 90vh;
  display: flex;
  flex-direction: column;
  padding-bottom: 0;
}
.modal-card h2 {
  font-size: 20px;
  font-weight: 600;
  margin: 0 0 6px;
}
.modal-sub {
  color: #6b7280;
  font-size: 13px;
  margin: 0 0 18px;
}
.pwd-input {
  width: 100%;
  padding: 16px;
  font-size: 28px;
  font-weight: 600;
  text-align: center;
  letter-spacing: .4em;
  border: 2px solid #e5e7eb;
  border-radius: 10px;
  outline: none;
  transition: border-color .15s;
  font-variant-numeric: tabular-nums;
}
.pwd-input:focus {
  border-color: #2563eb;
}
.modal-error {
  color: #dc2626;
  font-size: 13px;
  margin: 8px 0 0;
  text-align: center;
}
.modal-foot {
  display: flex;
  justify-content: flex-end;
  gap: 8px;
  margin-top: 18px;
  padding: 12px 0 0;
}
.modal-card.editor .modal-foot {
  margin: 0;
  padding: 12px 0;
  border-top: 1px solid #e5e7eb;
}
.modal-btn {
  padding: 10px 18px;
  font-size: 14px;
  font-weight: 500;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  transition: all .15s;
}
.modal-btn.ghost {
  background: #f3f4f6;
  color: #374151;
}
.modal-btn.ghost:hover {
  background: #e5e7eb;
}
.modal-btn.primary {
  background: #2563eb;
  color: #fff;
}
.modal-btn.primary:hover:not(:disabled) {
  background: #1d4ed8;
}
.modal-btn:disabled {
  opacity: .5;
  cursor: not-allowed;
}
.editor-body {
  display: flex;
  flex-direction: column;
  gap: 14px;
  padding: 8px 0;
  overflow-y: auto;
  flex: 1;
}
.field {
  display: flex;
  flex-direction: column;
  gap: 4px;
  flex: 1;
}
.field span {
  font-size: 12px;
  color: #6b7280;
  font-weight: 500;
}
.field.check {
  flex-direction: row;
  align-items: center;
  gap: 6px;
  font-size: 13px;
}
.field-row {
  display: flex;
  gap: 10px;
}
.form-input {
  padding: 8px 10px;
  font-size: 14px;
  border: 1px solid #d1d5db;
  border-radius: 6px;
  outline: none;
}
.form-input:focus {
  border-color: #2563eb;
}
.debater-editor {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
  background: #f9fafb;
  padding: 14px;
  border-radius: 10px;
}
.dec-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 8px;
}
.dec-head h4 {
  font-size: 13px;
  font-weight: 600;
}
.add-btn {
  padding: 3px 10px;
  font-size: 12px;
  background: #fff;
  border: 1px solid #2563eb;
  color: #2563eb;
  border-radius: 4px;
  cursor: pointer;
}
.add-btn:hover {
  background: #2563eb;
  color: #fff;
}
.d-row {
  display: flex;
  gap: 6px;
  margin-bottom: 6px;
}
.d-input {
  padding: 6px 8px;
  border: 1px solid #d1d5db;
  border-radius: 4px;
  font-size: 13px;
  outline: none;
  min-width: 0;
}
.d-input:focus {
  border-color: #2563eb;
}
.d-input.pos {
  flex: 0 0 80px;
}
.d-input.name {
  flex: 1;
}
.d-remove {
  width: 30px;
  background: transparent;
  border: 1px solid #d1d5db;
  color: #9ca3af;
  border-radius: 4px;
  cursor: pointer;
  line-height: 1;
  font-size: 18px;
}
.d-remove:hover {
  color: #dc2626;
  border-color: #dc2626;
}
/* ── 媒体查询 @media ── */
@media (max-width: 768px) {
  .display-root {
    padding: 20px 16px 80px;
    gap: 24px;
  }
  .topic {
    font-size: 28px;
  }
  .sides {
    font-size: 16px;
    gap: 12px;
  }
  .head {
    flex-direction: column;
  }
  .meta-block {
    width: 100%;
    justify-content: space-between;
  }
  .bar-label {
    min-width: 0;
    font-size: 16px;
  }
  .bar-row {
    flex-direction: column;
    align-items: stretch;
    gap: 8px;
  }
  .bar-track {
    height: 36px;
  }
  .bar-num {
    font-size: 18px;
    right: 12px;
  }
  .debaters-grid {
    grid-template-columns: 1fr;
    gap: 20px;
  }
  .debater-editor {
    grid-template-columns: 1fr;
  }
  .field-row {
    flex-wrap: wrap;
  }
}
</style>
