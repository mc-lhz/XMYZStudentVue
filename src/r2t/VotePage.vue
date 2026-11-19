import { withDirectives, directiveBum, inject, onMounted, ref } from "@/shared/runtime";
<script setup>


import { getAdminDebateRounds_2 } from "@/api/debate";
import { getDebateActive } from "@/api/debate";
import { getDebateMe } from "@/api/debate";
import { getDebateRound } from "@/api/debate";
import { helper_zb17 } from "@/api/debate";



const val2 = inject();
const refVal = ref(true);
const refVal2 = ref(null);
const refVal3 = ref("");
const refVal4 = ref(false);
const refVal5 = ref(false);
const refVal6 = ref("");
const refVal7 = ref(null);
let val3 = null;
const refVal8 = ref({
    supportSide: "",
    bestAId: null,
    bestBId: null
});
const val4 = applyDirectives(()=>/MicroMessenger/i.test(navigator.userAgent));
const val5 = applyDirectives(()=>!!refVal2.value && (refVal2.value.debatersA?.length ?? 0) <= 1 && (refVal2.value.debatersB?.length ?? 0) <= 1);
const val6 = applyDirectives(()=>!!refVal8.value.supportSide && !!refVal8.value.bestAId && !!refVal8.value.bestBId);
function zz1() {
    if (val3) {
        clearInterval(val3);
    }
    val3 = setInterval(()=>{
        if (refVal7.value !== null) {
            refVal7.value = Math.max(0, refVal7.value - 1);
            if (refVal7.value === 0 && refVal2.value) {
                refVal2.value.locked = true;
                if (val3) {
                    clearInterval(val3);
                }
            }
        }
    }, 1000);
}
function zz2(val1) {
    if (val1 === null) {
        return "--:--";
    }
    const val7 = Math.floor(val1 / 60);
    const val8 = val1 % 60;
    return `${String(val7).padStart(2, "0")}:${String(val8).padStart(2, "0")}`;
}
async function zz3() {
    if (!(!refVal2.value || !val6.value)) {
        refVal5.value = true;
        refVal6.value = "";
        try {
            const val1 = await helper_zb17({
                roundId: refVal2.value.id,
                supportSide: refVal8.value.supportSide,
                bestAId: refVal8.value.bestAId,
                bestBId: refVal8.value.bestBId
            });
            if (val1.data.code === 200) {
                refVal4.value = true;
            } else {
                refVal6.value = val1.data.message || "投票失败";
            }
        } catch (error) {
            refVal6.value = error?.message || "网络异常，请重试";
        } finally{
            refVal5.value = false;
        }
    }
}
function onClick() {
    window.location.href = "/vote";
}
directiveBum(()=>{
    if (val3) {
        clearInterval(val3);
    }
});
async function zz0() {
    refVal.value = true;
    refVal3.value = "";
    if (val2.query.err) {
        refVal3.value = String(val2.query.err) === "oauth_failed" ? "微信登录失败，请重新扫码" : "会话已失效，请重新扫码";
        refVal.value = false;
        return;
    }
    let val1 = false;
    try {
        const val7 = await getDebateMe();
        if (val7.data.code !== 200) {
            refVal3.value = val7.data.message || "请求失败";
            return;
        }
        const val8 = val7.data.data;
        if (!val8.openid) {
            if (val4.value) {
                const val11 = window.location.pathname + window.location.search;
                val1 = true;
                window.location.replace(getAdminDebateRounds_2(val11));
                return;
            }
            return;
        }
        const val9 = val2.query.round;
        let val10;
        if (val9) {
            val10 = (await getDebateRound(Number(val9))).data.data;
        } else {
            val10 = (await getDebateActive()).data.data;
        }
        refVal2.value = val10;
        if (refVal2.value && (refVal7.value = refVal2.value.secondsLeft, refVal2.value.startedAt && !refVal2.value.locked && zz1(), refVal4.value = val8.votedActive && val8.activeRoundId === refVal2.value.id, val5.value)) {
            const val11 = refVal2.value.debatersA?.[0];
            const val12 = refVal2.value.debatersB?.[0];
            if (val11) {
                refVal8.value.bestAId = val11.id;
            }
            if (val12) {
                refVal8.value.bestBId = val12.id;
            }
        }
    } catch (error) {
        refVal3.value = error?.message || "加载失败";
    } finally{
        if (!val1) {
            refVal.value = false;
        }
    }
}
onMounted(zz0);
</script>

<template>
  <div class="vote-container">
    <div v-if="refVal" class="loading-wrap">
      <div class="spinner" />
      <div class="loading-text">正在进入投票系统，若长时间未响应请重新扫描二维码</div>
    </div>
    <div v-else-if="val4 &amp;&amp; refVal3" class="state error">
      {{ refVal3 }}
      <button class="btn" @click="onClick">刷新重试</button>
    </div>
    <div v-else-if="val4 &amp;&amp; refVal2 &amp;&amp; !refVal2.isActive &amp;&amp; !refVal2.startedAt" class="state">
      <h2>本场投票尚未开始</h2>
      <p class="sub">{{ refVal2.topic }}</p>
      <p class="hint">请等待主持人开启此场。</p>
    </div>
    <div v-else-if="val4 &amp;&amp; refVal2 &amp;&amp; refVal4" class="state success">
      <h2>✓ 你已为本场投票</h2>
      <p class="sub">{{ refVal2.topic }}</p>
      <p class="hint">感谢参与，等待主持人公布结果。</p>
    </div>
    <div v-else-if="val4 &amp;&amp; refVal2 &amp;&amp; (!refVal2.isActive || refVal2.locked)" class="state">
      <h2>本场投票已结束</h2>
      <p class="sub">{{ refVal2.topic }}</p>
    </div>
    <form v-else-if="val4 &amp;&amp; refVal2" class="vote-form" @submit.prevent="zz3">
      <div class="header">
        <div class="topic">{{ refVal2.topic }}</div>
        <div class="timer" :class="{ urgent: refVal7 !== null &amp;&amp; refVal7 &lt; 60 }"> 距离投票结束还有 {{ zz2(refVal7) }}</div>
      </div>
      <div class="section">
        <h3>你支持哪一方？</h3>
        <div class="side-pick">
          <label class="side-card" :class='{ active: refVal8.supportSide === "A" }'>
            <input type="radio" value="A" v-model="refVal8.supportSide" />
            <span class="side-tag">正方</span>
            <span class="side-name">{{ refVal2.sideAName }}</span>
          </label>
          <label class="side-card" :class='{ active: refVal8.supportSide === "B" }'>
            <input type="radio" value="B" v-model="refVal8.supportSide" />
            <span class="side-tag">反方</span>
            <span class="side-name">{{ refVal2.sideBName }}</span>
          </label>
        </div>
      </div>
      <template v-if="!val5">
        <div class="section">
          <h3>{{ refVal2.sideAName }}（正方）佳辩</h3>
          <div class="debater-list">
            <label v-for="item in refVal2.debatersA" :key="item.id" class="debater-card" :class="{ active: refVal8.bestAId === item.id }">
              <input type="radio" :value="item.id" v-model="refVal8.bestAId" />
              <span class="position">{{ item.position || "辩手" }}</span>
              <span class="name">{{ item.name }}</span>
            </label>
          </div>
        </div>
        <div class="section">
          <h3>{{ refVal2.sideBName }}（反方）佳辩</h3>
          <div class="debater-list">
            <label v-for="item in refVal2.debatersB" :key="item.id" class="debater-card" :class="{ active: refVal8.bestBId === item.id }">
              <input type="radio" :value="item.id" v-model="refVal8.bestBId" />
              <span class="position">{{ item.position || "辩手" }}</span>
              <span class="name">{{ item.name }}</span>
            </label>
          </div>
        </div>
      </template>
      <button class="btn primary" :disabled="!val6 || refVal5" type="submit">{{ refVal5 ? "提交中…" : "提交投票" }}</button>
      <p v-if="refVal6" class="form-error">{{ refVal6 }}</p>
    </form>
    <div v-else-if="val4" class="state">
      <h2>暂无进行中的投票</h2>
      <p>请等待主持人开启下一场。</p>
    </div>
    <div v-else class="state warn">
      <h2>请在微信中扫码进入</h2>
      <p>本投票需要使用微信进行身份识别（防止重复投票）。请回到大屏前用微信扫一扫。</p>
    </div>
  </div>
</template>

<style scoped>
/*!
 * Smart-restored (UTF-8 decoded) CSS — annotated
 * Source : assets/VotePage-5RJ3jrGu.css
 * Origin : https://xmyzstudent.com/
 * Date   : 2026-07-21
 * Note   : Beautified by esbuild; \uXXXX decoded to UTF-8; section comments added.
 */
.vote-container {
  min-height: 100vh;
  background: #f5f6fa;
  padding: 20px 16px 40px;
  font-family:
    -apple-system,
    BlinkMacSystemFont,
    PingFang SC,
    Microsoft YaHei,
    sans-serif;
}
.loading-wrap {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 14px;
  padding: 120px 20px 40px;
  color: #6b7280;
}
.spinner {
  width: 32px;
  height: 32px;
  border: 3px solid #e5e7eb;
  border-top-color: #2563eb;
  border-radius: 50%;
  animation: spin-e99d93ad .8s linear infinite;
}
/* ── 动画关键帧 @keyframes ── */
@keyframes spin-e99d93ad {
  to {
    transform: rotate(360deg);
  }
}
.loading-text {
  font-size: 14px;
  letter-spacing: .02em;
}
.state {
  max-width: 480px;
  margin: 80px auto;
  text-align: center;
  padding: 32px 24px;
  background: #fff;
  border-radius: 12px;
  box-shadow: 0 2px 12px #0000000d;
}
.state h2 {
  margin: 0 0 12px;
  font-size: 18px;
}
.state.warn {
  color: #d97706;
}
.state.error {
  color: #dc2626;
}
.state.success {
  color: #059669;
}
.state .sub {
  color: #6b7280;
  font-size: 14px;
  margin: 8px 0;
}
.state .hint {
  color: #9ca3af;
  font-size: 13px;
  margin-top: 16px;
}
.vote-form {
  max-width: 520px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 16px;
}
.header {
  background: #fff;
  border-radius: 12px;
  padding: 20px;
  box-shadow: 0 2px 12px #0000000d;
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.topic {
  font-size: 17px;
  font-weight: 600;
  line-height: 1.5;
  color: #111827;
}
.timer {
  font-size: 13px;
  color: #6b7280;
  font-variant-numeric: tabular-nums;
}
.timer.urgent {
  color: #dc2626;
  font-weight: 600;
}
.section {
  background: #fff;
  border-radius: 12px;
  padding: 20px;
  box-shadow: 0 2px 12px #0000000d;
}
.section h3 {
  font-size: 14px;
  font-weight: 600;
  margin: 0 0 14px;
  color: #374151;
}
.side-pick {
  display: flex;
  gap: 12px;
}
.side-card {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 16px 12px;
  border: 2px solid #e5e7eb;
  border-radius: 10px;
  cursor: pointer;
  transition: all .15s;
  position: relative;
}
.side-card input {
  position: absolute;
  opacity: 0;
}
.side-card.active {
  border-color: #2563eb;
  background: #eff6ff;
}
.side-tag {
  font-size: 12px;
  color: #6b7280;
  margin-bottom: 6px;
}
.side-card.active .side-tag {
  color: #2563eb;
}
.side-name {
  font-size: 15px;
  font-weight: 600;
  color: #111827;
  text-align: center;
}
.debater-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.debater-card {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 16px;
  border: 2px solid #e5e7eb;
  border-radius: 10px;
  cursor: pointer;
  transition: all .15s;
  position: relative;
}
.debater-card input {
  position: absolute;
  opacity: 0;
}
.debater-card.active {
  border-color: #2563eb;
  background: #eff6ff;
}
.debater-card .position {
  font-size: 12px;
  color: #6b7280;
  min-width: 36px;
}
.debater-card.active .position {
  color: #2563eb;
}
.debater-card .name {
  font-size: 15px;
  color: #111827;
}
.btn {
  display: inline-block;
  padding: 14px 24px;
  border: none;
  border-radius: 10px;
  font-size: 15px;
  font-weight: 600;
  cursor: pointer;
  background: #e5e7eb;
  color: #374151;
}
.btn.primary {
  background: #2563eb;
  color: #fff;
}
.btn.primary:disabled {
  background: #93c5fd;
  cursor: not-allowed;
}
.form-error {
  color: #dc2626;
  font-size: 13px;
  text-align: center;
  margin: 4px 0 0;
}
</style>
