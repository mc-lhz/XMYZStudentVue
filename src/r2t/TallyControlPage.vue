import { withDirectives, inject, onMounted, ref, useToast } from "@/shared/runtime";
<script setup>
import { PageHeader } from "@/components/PageHeader.vue";

import { createTallySocket } from "@/composables/useTallySocket";
import { getAdminTallyActivitiesRecords } from "@/api/tally";



import { undoAdminTallyActivities } from "@/api/tally";

import { voteAdminTallyCandidates } from "@/api/tally";

const val2 = inject();
const useToast1 = useToast();
const refVal = ref(Number(val2.params.id) || null);
const { snapshot, connected } = createTallySocket(refVal);
const refVal2 = ref([]);
const refVal3 = ref(false);
const refVal4 = ref(false);
const refVal5 = ref({});
const refVal6 = ref(null);
const val5 = applyDirectives(()=>[
        ...snapshot.value?.candidates || []
    ].sort((val1, val8)=>val1.displayOrder - val8.displayOrder));
const val6 = applyDirectives(()=>snapshot.value?.status === 1);
function zz0() {
    if (refVal.value) {
        return `${window.location.origin}/tally/screen/${refVal.value}`;
    }
    return null;
}
function zz1() {
    const val1 = zz0();
    if (val1) {
        navigator.clipboard.writeText(val1).then(()=>useToast1.success(`已复制大屏链接：${val1}`), ()=>useToast1.error(`复制失败：${val1}`));
    }
}
function zz2() {
    const val1 = zz0();
    if (val1) {
        window.open(val1, "_blank", "noopener,noreferrer");
    }
}
const val7 = applyDirectives(()=>!val6.value || !snapshot.value);
function zz3(val1) {
    if (val1 === undefined) {
        return "加载中";
    }
    if (val1 === 0) {
        return "待开始";
    }
    if (val1 === 1) {
        return "进行中";
    }
    return "已结束";
}
function zz4(val1) {
    if (val1 === undefined || val1 === 0) {
        return "pending";
    }
    if (val1 === 1) {
        return "live";
    }
    return "ended";
}
function zz5(createdAt) {
    if (!createdAt) {
        return "";
    }
    const date = new Date(createdAt);
    const val8 = String(date.getHours()).padStart(2, "0");
    const val9 = String(date.getMinutes()).padStart(2, "0");
    const val10 = String(date.getSeconds()).padStart(2, "0");
    return `${val8}:${val9}:${val10}`;
}
async function zz6() {
    if (refVal.value) {
        refVal3.value = true;
        try {
            const val1 = await getAdminTallyActivitiesRecords(refVal.value);
            if (val1.data.code === 200) {
                refVal2.value = (val1.data.data || []).slice(0, 20);
            }
        } catch  {} finally{
            refVal3.value = false;
        }
    }
}
async function zz7(val1, val8) {
    if (!val7.value) {
        if (!Number.isFinite(val8) || val8 === 0) {
            useToast1.warning("票数变化不能为 0");
            return;
        }
        if (refVal6.value !== val1.id) {
            refVal6.value = val1.id;
            try {
                const val9 = await voteAdminTallyCandidates(val1.id, val8);
                if (val9.data.code === 200) {
                    await zz6();
                } else {
                    useToast1.error(val9.data.message || "录票失败");
                }
            } catch (error) {
                useToast1.error(error?.message || "网络错误");
            } finally{
                refVal6.value = null;
            }
        }
    }
}
async function zz8(val1) {
    const val8 = refVal5.value[val1.id];
    const val9 = Number(val8);
    if (!val8 || !Number.isFinite(val9) || val9 === 0) {
        useToast1.warning("请输入非 0 的整数");
        return;
    }
    await zz7(val1, Math.trunc(val9));
    refVal5.value[val1.id] = "";
}
async function zz9() {
    if (refVal.value && !refVal4.value) {
        refVal4.value = true;
        try {
            const val1 = await undoAdminTallyActivities(refVal.value);
            if (val1.data.code === 200) {
                if (val1.data.data) {
                    useToast1.success("已撤销最近一次操作");
                    await zz6();
                } else {
                    useToast1.info("无可撤销操作");
                }
            } else {
                useToast1.error(val1.data.message || "撤销失败");
            }
        } catch (error) {
            useToast1.error(error?.message || "网络错误");
        } finally{
            refVal4.value = false;
        }
    }
}
onMounted(()=>{
    zz6();
});
</script>

<template>
  <div class="page-container">
    <PageHeader back-to="/admin/tally" />
    <main class="control-main">
      <div class="topbar">
        <div class="topbar-left">
          <h1 class="control-title">{{ snapshot?.title || "加载中..." }}</h1>
          <div class="topbar-meta">
            <span class="badge" :class="zz4(snapshot?.status)">{{ zz3(snapshot?.status) }}</span>
            <span class="conn" :class="{ ok: connected }">
              <span class="dot" />
              {{ connected ? "已连接" : "断线重连中" }}
            </span>
          </div>
        </div>
        <div class="topbar-right">
          <router-link to="/admin/tally" class="back-link">
            <template v-slot:default>← 返回</template>
          </router-link>
          <button class="screen-btn" @click="zz2" title="新窗口打开大屏">打开大屏</button>
          <button class="screen-btn" @click="zz1" title="复制大屏链接">复制链接</button>
          <button class="undo-btn" :disabled="refVal4 || !snapshot" @click="zz9">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
              <path d="M3 7v6h6" />
              <path d="M21 17a9 9 0 0 0-15-6.7L3 13" />
            </svg>
            {{ refVal4 ? "撤销中..." : "撤销上一步" }}
          </button>
        </div>
      </div>
      <div v-if="snapshot &amp;&amp; !val6" class="banner warn"> 活动当前状态为「{{ zz3(snapshot.status) }}」，无法录票。请在活动配置页或活动列表将状态改为「进行中」。 </div>
      <div v-if="snapshot &amp;&amp; val5.length === 0" class="empty-block">
        <p>此活动暂无候选人，请先到「配置候选人」页添加。</p>
      </div>
      <div v-else-if="snapshot" class="candidates-grid">
        <article v-for="item in val5" :key="item.id" class="cand-card" :class="{ disabled: val7, busy: refVal6 === item.id }">
          <div class="cand-head">
            <div class="cand-number">{{ item.number }}</div>
            <div class="cand-name">{{ item.name }}</div>
            <div class="cand-votes">{{ item.voteCount }}</div>
          </div>
          <div class="cand-actions">
            <button class="big-btn plus" :disabled="val7 || refVal6 === item.id" @click="zz7(item, 1)">+1</button>
            <button class="big-btn plus" :disabled="val7 || refVal6 === item.id" @click="zz7(item, 5)">+5</button>
            <button class="big-btn plus" :disabled="val7 || refVal6 === item.id" @click="zz7(item, 10)">+10</button>
            <button class="big-btn minus" :disabled="val7 || refVal6 === item.id" @click="zz7(item, -1)">-1</button>
            <div class="custom-wrap">
              <input type="number" class="custom-input" placeholder="自定义" :disabled="val7" @keydown.enter="zz8(item)" v-model="refVal5[item.id]" />
              <button class="apply-btn" :disabled="val7 || refVal6 === item.id" @click="zz8(item)"> 应用 </button>
            </div>
          </div>
        </article>
      </div>
      <div v-else class="loading-block">
        <div class="loading-spinner" />
        <p>正在连接实时唱票通道...</p>
      </div>
      <section class="log-section">
        <div class="log-head">
          <h2 class="log-title">操作日志</h2>
          <button class="log-refresh" :disabled="refVal3" @click="zz6">{{ refVal3 ? "刷新中..." : "刷新" }}</button>
        </div>
        <div v-if="refVal2.length === 0" class="log-empty">暂无操作记录</div>
        <ul v-else class="log-list">
          <li v-for="item in refVal2" :key="item.id" class="log-item">
            <span class="log-time">{{ zz5(item.createdAt) }}</span>
            <span class="log-cand">{{ item.candidateNumber }} · {{ item.candidateName }}</span>
            <span class="log-delta" :class='item.delta >= 0 ? "up" : "down"'>{{ item.delta > 0 ? `+${item.delta}` : item.delta }}</span>
            <span class="log-type" :class='item.type === 1 ? "undo" : "normal"'>{{ item.type === 1 ? "撤销" : "普通" }}</span>
          </li>
        </ul>
      </section>
    </main>
  </div>
</template>

<style scoped>
/*!
 * Smart-restored (UTF-8 decoded) CSS — annotated
 * Source : assets/TallyControlPage-Dx3I3Pka.css
 * Origin : https://xmyzstudent.com/
 * Date   : 2026-07-21
 * Note   : Beautified by esbuild; \uXXXX decoded to UTF-8; section comments added.
 */
.page-container {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  background: var(--color-bg);
}
.control-main {
  flex: 1;
  padding: var(--spacing-md);
  max-width: 1400px;
  margin: 0 auto;
  width: 100%;
}
.topbar {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-md);
  margin-bottom: var(--spacing-md);
  padding: var(--spacing-md);
  background: var(--color-card);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-sm);
}
.topbar-left {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-xs);
}
.control-title {
  font-size: var(--text-xl);
  font-weight: var(--font-bold);
  color: var(--color-text);
  line-height: 1.3;
}
.topbar-meta {
  display: flex;
  align-items: center;
  gap: var(--spacing-sm);
  flex-wrap: wrap;
}
.badge {
  display: inline-flex;
  align-items: center;
  padding: 3px 10px;
  font-size: var(--text-xs);
  font-weight: var(--font-semibold);
  border-radius: var(--radius-sm);
}
.badge.pending {
  background: var(--color-border);
  color: var(--color-text-secondary);
}
.badge.live {
  background: var(--color-success, var(--color-primary));
  color: #fff;
}
.badge.ended {
  background: var(--color-warning-bg, var(--color-border));
  color: var(--color-warning, var(--color-text-secondary));
}
.conn {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: var(--text-xs);
  color: var(--color-text-secondary);
}
.conn .dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--color-error);
}
.conn.ok .dot {
  background: var(--color-success, #2ecc71);
}
.topbar-right {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--spacing-sm);
}
.back-link {
  font-size: var(--text-sm);
  color: var(--color-text-secondary);
  text-decoration: none;
}
.back-link:hover {
  color: var(--color-primary);
}
.undo-btn {
  display: inline-flex;
  align-items: center;
  gap: var(--spacing-xs);
  padding: var(--spacing-sm) var(--spacing-lg);
  font-size: var(--text-base);
  font-weight: var(--font-semibold);
  color: #fff;
  background: var(--color-warning, #f39c12);
  border: none;
  border-radius: var(--radius-md);
  cursor: pointer;
  transition: opacity var(--transition-fast);
  min-height: 44px;
}
.undo-btn svg {
  width: 18px;
  height: 18px;
}
.screen-btn {
  padding: var(--spacing-sm) var(--spacing-md);
  font-size: var(--text-sm);
  font-weight: var(--font-medium);
  color: var(--color-text);
  background: var(--color-card);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  cursor: pointer;
  transition: all var(--transition-fast);
  min-height: 44px;
}
.screen-btn:hover {
  border-color: var(--color-primary);
  color: var(--color-primary);
}
.undo-btn:hover:not(:disabled) {
  opacity: .9;
}
.undo-btn:disabled {
  opacity: .5;
  cursor: not-allowed;
}
.banner {
  margin-bottom: var(--spacing-md);
  padding: var(--spacing-md);
  border-radius: var(--radius-md);
  font-size: var(--text-sm);
  font-weight: var(--font-medium);
}
.banner.warn {
  background: var(--color-warning-bg, #fff7e6);
  color: var(--color-warning, #b06f00);
  border: 1px solid var(--color-warning, #f39c12);
}
.loading-block,
.empty-block {
  padding: var(--spacing-2xl);
  text-align: center;
  color: var(--color-text-secondary);
}
.loading-spinner {
  width: 32px;
  height: 32px;
  border: 3px solid var(--color-border);
  border-top-color: var(--color-primary);
  border-radius: 50%;
  animation: spin-cec9ba62 .8s linear infinite;
  margin: 0 auto var(--spacing-md);
}
/* ── 动画关键帧 @keyframes ── */
@keyframes spin-cec9ba62 {
  to {
    transform: rotate(360deg);
  }
}
.candidates-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--spacing-md);
  margin-bottom: var(--spacing-lg);
}
.cand-card {
  background: var(--color-card);
  border: 2px solid var(--color-border);
  border-radius: var(--radius-lg);
  padding: var(--spacing-md);
  box-shadow: var(--shadow-sm);
  transition: border-color var(--transition-fast), opacity var(--transition-fast);
}
.cand-card.disabled {
  opacity: .55;
}
.cand-card.busy {
  border-color: var(--color-primary);
}
.cand-head {
  display: flex;
  align-items: center;
  gap: var(--spacing-md);
  margin-bottom: var(--spacing-md);
  padding-bottom: var(--spacing-md);
  border-bottom: 1px dashed var(--color-border);
}
.cand-number {
  font-family: var(--font-family-mono, monospace);
  font-size: 2rem;
  font-weight: var(--font-bold);
  color: var(--color-primary);
  padding: 4px 14px;
  background: var(--color-primary-bg, rgba(231, 76, 60, .08));
  border-radius: var(--radius-md);
  min-width: 72px;
  text-align: center;
}
.cand-name {
  flex: 1;
  font-size: var(--text-lg);
  font-weight: var(--font-semibold);
  color: var(--color-text);
}
.cand-votes {
  font-size: 2.5rem;
  font-weight: var(--font-bold);
  font-variant-numeric: tabular-nums;
  color: var(--color-text);
  line-height: 1;
  min-width: 80px;
  text-align: right;
}
.cand-actions {
  display: flex;
  flex-wrap: wrap;
  gap: var(--spacing-sm);
  align-items: center;
}
.big-btn {
  flex: 1 0 60px;
  min-height: 56px;
  padding: var(--spacing-sm) var(--spacing-md);
  font-size: 1.4rem;
  font-weight: var(--font-bold);
  border: 2px solid transparent;
  border-radius: var(--radius-md);
  cursor: pointer;
  font-variant-numeric: tabular-nums;
  transition: transform var(--transition-fast), opacity var(--transition-fast);
}
.big-btn:active:not(:disabled) {
  transform: scale(.96);
}
.big-btn:disabled {
  opacity: .4;
  cursor: not-allowed;
}
.big-btn.plus {
  background: var(--color-primary);
  color: #fff;
  border-color: var(--color-primary);
}
.big-btn.plus:hover:not(:disabled) {
  background: var(--color-primary-dark);
}
.big-btn.minus {
  background: var(--color-card);
  color: var(--color-error);
  border-color: var(--color-error);
}
.big-btn.minus:hover:not(:disabled) {
  background: var(--color-error-bg);
}
.custom-wrap {
  display: flex;
  gap: var(--spacing-xs);
  flex: 2 0 200px;
  min-height: 56px;
}
.custom-input {
  flex: 1;
  min-width: 0;
  padding: 0 var(--spacing-md);
  font-size: var(--text-lg);
  font-weight: var(--font-medium);
  color: var(--color-text);
  background: var(--color-card);
  border: 2px solid var(--color-border);
  border-radius: var(--radius-md);
  text-align: center;
  font-variant-numeric: tabular-nums;
}
.custom-input:focus {
  outline: none;
  border-color: var(--color-primary);
}
.custom-input:disabled {
  opacity: .5;
}
.apply-btn {
  padding: 0 var(--spacing-lg);
  font-size: var(--text-base);
  font-weight: var(--font-semibold);
  color: #fff;
  background: var(--color-info, #3498db);
  border: 2px solid var(--color-info, #3498db);
  border-radius: var(--radius-md);
  cursor: pointer;
}
.apply-btn:hover:not(:disabled) {
  opacity: .9;
}
.apply-btn:disabled {
  opacity: .4;
  cursor: not-allowed;
}
.log-section {
  background: var(--color-card);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  padding: var(--spacing-md);
  box-shadow: var(--shadow-sm);
}
.log-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: var(--spacing-sm);
}
.log-title {
  font-size: var(--text-base);
  font-weight: var(--font-semibold);
  color: var(--color-text);
}
.log-refresh {
  padding: 4px 12px;
  font-size: var(--text-xs);
  background: var(--color-card);
  color: var(--color-text);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-sm);
  cursor: pointer;
}
.log-refresh:hover:not(:disabled) {
  border-color: var(--color-primary);
  color: var(--color-primary);
}
.log-empty {
  padding: var(--spacing-lg);
  text-align: center;
  color: var(--color-text-secondary);
  font-size: var(--text-sm);
}
.log-list {
  display: flex;
  flex-direction: column;
  gap: 4px;
  max-height: 320px;
  overflow-y: auto;
  list-style: none;
  padding: 0;
  margin: 0;
}
.log-item {
  display: grid;
  grid-template-columns: 80px 1fr 70px 60px;
  gap: var(--spacing-sm);
  align-items: center;
  padding: 6px var(--spacing-sm);
  font-size: var(--text-xs);
  background: var(--color-bg);
  border-radius: var(--radius-sm);
}
.log-time {
  font-family: var(--font-family-mono, monospace);
  color: var(--color-text-secondary);
}
.log-cand {
  color: var(--color-text);
  font-weight: var(--font-medium);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.log-delta {
  font-weight: var(--font-bold);
  font-variant-numeric: tabular-nums;
  text-align: right;
}
.log-delta.up {
  color: var(--color-success, #2ecc71);
}
.log-delta.down {
  color: var(--color-error);
}
.log-type {
  text-align: center;
  padding: 1px 6px;
  border-radius: var(--radius-sm);
  font-size: 10px;
  font-weight: var(--font-semibold);
}
.log-type.normal {
  background: var(--color-info-bg, rgba(52, 152, 219, .12));
  color: var(--color-info, #3498db);
}
.log-type.undo {
  background: var(--color-warning-bg, rgba(243, 156, 18, .12));
  color: var(--color-warning, #f39c12);
}
/* ── 媒体查询 @media ── */
@media (min-width: 768px) {
  .control-main {
    padding: var(--spacing-lg);
  }
  .topbar {
    flex-direction: row;
    justify-content: space-between;
    align-items: center;
  }
  .topbar-right {
    justify-content: flex-end;
    gap: var(--spacing-md);
  }
  .candidates-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}
/* ── 媒体查询 @media ── */
@media (min-width: 1200px) {
  .candidates-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}
</style>
