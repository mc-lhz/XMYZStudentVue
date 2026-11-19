import { onMounted, ref, useToast } from "@/shared/runtime";
<script setup>
import { PageFooter } from "@/components/PageFooter.vue";
import { PageHeader } from "@/components/PageHeader.vue";
import { getAdminVoicesAnswers } from "@/api/voices";
import { getAdminVoicesQuestions } from "@/api/voices";
import { getAdminVoicesReports } from "@/api/voices";
import { getAdminVoicesStats } from "@/api/voices";
import { handleAdminVoicesReports } from "@/api/voices";
import { helper_zb59 } from "@/api/voices";


import { restoreAdminVoicesAnswers } from "@/api/voices";
import { restoreAdminVoicesQuestions } from "@/api/voices";
import { takedownAdminVoicesAnswers } from "@/api/voices";
import { takedownAdminVoicesQuestions } from "@/api/voices";

const VoicesManagePageConst0 = 20;
const useToast1 = useToast();
const refVal = ref("stats");
const refVal2 = ref(null);
async function zz0() {
    try {
        const val1 = await getAdminVoicesStats();
        if (val1.data.code === 200) {
            refVal2.value = val1.data.data;
        } else {
            useToast1.error(val1.data.message || "统计加载失败");
        }
    } catch  {
        useToast1.error("统计加载失败（可能没有 voices.manage 权限）");
    }
}
const refVal3 = ref([]);
const refVal4 = ref("");
const refVal5 = ref("");
const refVal6 = ref(1);
const refVal7 = ref(0);
const refVal8 = ref(false);
async function zz1(zz2 = false) {
    if (zz2) {
        refVal6.value = 1;
    }
    refVal8.value = true;
    try {
        const val2 = await getAdminVoicesQuestions({
            status: refVal4.value === "" ? undefined : refVal4.value,
            keyword: refVal5.value || undefined,
            page: refVal6.value,
            size: VoicesManagePageConst0
        });
        if (val2.data.code === 200) {
            refVal3.value = val2.data.data.records;
            refVal7.value = val2.data.data.total;
        } else {
            useToast1.error(val2.data.message || "加载失败");
        }
    } catch  {
        useToast1.error("加载失败");
    } finally{
        refVal8.value = false;
    }
}
async function zz3(val1) {
    const val2 = val1.status === 0;
    if (!(val2 && !confirm(`确认下架该问题？
「${val1.content}」
下架后墙上不可见，其回答也一并隐藏。`))) {
        try {
            const val3 = val2 ? await takedownAdminVoicesQuestions(val1.id) : await restoreAdminVoicesQuestions(val1.id);
            if (val3.data.code === 200) {
                useToast1.success(val2 ? "已下架" : "已恢复");
                await zz1();
            } else {
                useToast1.error(val3.data.message || "操作失败");
            }
        } catch  {
            useToast1.error("操作失败");
        }
    }
}
const refVal9 = ref([]);
const refVal10 = ref("");
const refVal11 = ref("");
const refVal12 = ref("");
const refVal13 = ref(1);
const refVal14 = ref(0);
const refVal15 = ref(false);
async function zz4(zz5 = false) {
    if (zz5) {
        refVal13.value = 1;
    }
    refVal15.value = true;
    try {
        const val2 = await getAdminVoicesAnswers({
            status: refVal10.value === "" ? undefined : refVal10.value,
            keyword: refVal11.value || undefined,
            questionId: refVal12.value ? Number(refVal12.value) : undefined,
            page: refVal13.value,
            size: VoicesManagePageConst0
        });
        if (val2.data.code === 200) {
            refVal9.value = val2.data.data.records;
            refVal14.value = val2.data.data.total;
        } else {
            useToast1.error(val2.data.message || "加载失败");
        }
    } catch  {
        useToast1.error("加载失败");
    } finally{
        refVal15.value = false;
    }
}
async function zz6(val1) {
    const val2 = val1.status === 0;
    if (!(val2 && !confirm(`确认下架该回答？
「${val1.content}」`))) {
        try {
            const val3 = val2 ? await takedownAdminVoicesAnswers(val1.id) : await restoreAdminVoicesAnswers(val1.id);
            if (val3.data.code === 200) {
                useToast1.success(val2 ? "已下架" : "已恢复");
                await zz4();
            } else {
                useToast1.error(val3.data.message || "操作失败");
            }
        } catch  {
            useToast1.error("操作失败");
        }
    }
}
const refVal16 = ref([]);
const refVal17 = ref(0);
const refVal18 = ref(1);
const refVal19 = ref(0);
const refVal20 = ref(false);
async function zz7(zz8 = false) {
    if (zz8) {
        refVal18.value = 1;
    }
    refVal20.value = true;
    try {
        const val2 = await getAdminVoicesReports({
            status: refVal17.value === "" ? undefined : refVal17.value,
            page: refVal18.value,
            size: VoicesManagePageConst0
        });
        if (val2.data.code === 200) {
            refVal16.value = val2.data.data.records;
            refVal19.value = val2.data.data.total;
        } else {
            useToast1.error(val2.data.message || "加载失败");
        }
    } catch  {
        useToast1.error("加载失败");
    } finally{
        refVal20.value = false;
    }
}
async function zz9(val1) {
    try {
        const val2 = await handleAdminVoicesReports(val1.id);
        if (val2.data.code === 200) {
            useToast1.success("已标记处理");
            await zz7();
        } else {
            useToast1.error(val2.data.message || "操作失败");
        }
    } catch  {
        useToast1.error("操作失败");
    }
}
async function zz10(val1) {
    if (confirm(`确认下架该${val1.targetType === 1 ? "问题" : "回答"}并标记举报已处理？
「${val1.targetContent}」`)) {
        try {
            const val2 = val1.targetType === 1 ? await takedownAdminVoicesQuestions(val1.targetId) : await takedownAdminVoicesAnswers(val1.targetId);
            if (val2.data.code !== 200) {
                useToast1.error(val2.data.message || "下架失败");
                return;
            }
            await handleAdminVoicesReports(val1.id);
            useToast1.success("已下架并处理");
            await zz7();
        } catch  {
            useToast1.error("操作失败");
        }
    }
}
function zz11(key) {
    refVal.value = key;
    if (key === "stats") {
        zz0();
    }
    if (key === "questions" && refVal3.value.length === 0) {
        zz1(true);
    }
    if (key === "answers" && refVal9.value.length === 0) {
        zz4(true);
    }
    if (key === "reports") {
        zz7(true);
    }
}
function zz12(createdAt) {
    return new Date(createdAt).toLocaleString("zh-CN");
}
onMounted(zz0);
</script>

<template>
  <div class="page-container">
    <PageHeader back-to="/" />
    <main class="page-content">
      <div class="content-container">
        <div class="page-title-row">
          <h1 class="page-title">跨代留声管理</h1>
          <router-link class="preview-link" to="/voices" target="_blank">
            <template v-slot:default>查看活动页 →</template>
          </router-link>
        </div>
        <div class="tabs">
          <button v-for='item in [ { key: "stats", label: "统计" }, { key: "questions", label: "问题管理" }, { key: "answers", label: "回答管理" }, { key: "reports", label: "举报处理" } ]' :key="item.key" class="tab" :class='{ "tab--active": refVal === item.key }' type="button" @click="zz11(item.key)">{{ item.label }}</button>
        </div>
        <section v-if="refVal === 'stats'">
          <div v-if="refVal2" class="stats-grid">
            <div class="stat-card">
              <div class="stat-num">{{ refVal2.questionCount }}</div>
              <div class="stat-label">在线问题</div>
            </div>
            <div class="stat-card">
              <div class="stat-num">{{ refVal2.answerCount }}</div>
              <div class="stat-label">在线回答</div>
            </div>
            <div class="stat-card">
              <div class="stat-num">{{ refVal2.bindCount }}</div>
              <div class="stat-label">身份登记人数</div>
            </div>
            <div class="stat-card">
              <div class="stat-num">{{ refVal2.takedownQuestionCount }} / {{ refVal2.takedownAnswerCount }}</div>
              <div class="stat-label">已下架 问题/回答</div>
            </div>
            <div class="stat-card">
              <div class="stat-num" :class='{ "stat-num--warn": refVal2.pendingReportCount > 0 }'>{{ refVal2.pendingReportCount }}</div>
              <div class="stat-label">待处理举报</div>
            </div>
          </div>
          <div v-if="refVal2" class="identity-stats">
            <div v-for="item in [ 1, 2, 3, 4 ]" :key="item" class="identity-stat">
              {{ helper_zb59(item) }}：
              <b>{{ refVal2.bindCountByIdentity?.[item] ?? 0 }}</b>
               人 
            </div>
          </div>
        </section>
        <section v-if="refVal === 'questions'">
          <div class="filter-row">
            <select class="filter-select" @change="zz1(true)" v-model="refVal4">
              <option value>全部状态</option>
              <option :value="0">正常</option>
              <option :value="1">已下架</option>
            </select>
            <input class="filter-input" placeholder="搜索问题内容" @keydown.enter="zz1(true)" v-model="refVal5" />
            <button class="btn" type="button" @click="zz1(true)">搜索</button>
            <span class="total-hint">共 {{ refVal7 }} 条</span>
          </div>
          <div class="table-wrap">
            <table class="data-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th class="col-content">内容</th>
                  <th>提问人</th>
                  <th>投放给</th>
                  <th>回答数</th>
                  <th>状态</th>
                  <th>时间</th>
                  <th>操作</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="item in refVal3" :key="item.id" :class='{ "row-takedown": item.status !== 0 }'>
                  <td>{{ item.id }}</td>
                  <td class="col-content">
                    <router-link :to="`/voices/question/${item.id}`" target="_blank">
                      <template v-slot:default>{{ item.content }}</template>
                    </router-link>
                  </td>
                  <td>{{ item.askerIdentityLabel }}（uid:{{ item.askerUserId }}）</td>
                  <td>{{ item.targetIdentities.map((val5)=>helper_zb59(val5)).join("、") }}</td>
                  <td>{{ item.answerCount }}</td>
                  <td>
                    <span :class='item.status === 0 ? "status-ok" : "status-down"'>{{ item.status === 0 ? "正常" : "已下架" }}</span>
                  </td>
                  <td class="col-time">{{ zz12(item.createdAt) }}</td>
                  <td>
                    <button class="btn btn--sm" :class='{ "btn--danger": item.status === 0 }' type="button" @click="zz3(item)">{{ item.status === 0 ? "下架" : "恢复" }}</button>
                  </td>
                </tr>
                <tr v-if="!refVal8 &amp;&amp; refVal3.length === 0">
                  <td colspan="8" class="empty-cell">暂无数据</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div class="pager">
            <button class="btn btn--sm" type="button" :disabled="refVal6 &lt;= 1" @click="refVal6--; zz1()">上一页</button>
            <span>第 {{ refVal6 }} 页</span>
            <button class="btn btn--sm" type="button" :disabled="refVal6 * VoicesManagePageConst0 >= refVal7" @click="refVal6++; zz1()">下一页</button>
          </div>
        </section>
        <section v-if="refVal === 'answers'">
          <div class="filter-row">
            <select class="filter-select" @change="zz4(true)" v-model="refVal10">
              <option value>全部状态</option>
              <option :value="0">正常</option>
              <option :value="1">已下架</option>
            </select>
            <input class="filter-input filter-input--narrow" placeholder="问题ID" @keydown.enter="zz4(true)" v-model="refVal12" />
            <input class="filter-input" placeholder="搜索回答内容" @keydown.enter="zz4(true)" v-model="refVal11" />
            <button class="btn" type="button" @click="zz4(true)">搜索</button>
            <span class="total-hint">共 {{ refVal14 }} 条</span>
          </div>
          <div class="table-wrap">
            <table class="data-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th class="col-content">回答内容</th>
                  <th class="col-content">所属问题</th>
                  <th>回答人</th>
                  <th>状态</th>
                  <th>时间</th>
                  <th>操作</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="item in refVal9" :key="item.id" :class='{ "row-takedown": item.status !== 0 }'>
                  <td>{{ item.id }}</td>
                  <td class="col-content">{{ item.content }}</td>
                  <td class="col-content">
                    <router-link :to="`/voices/question/${item.questionId}`" target="_blank">
                      <template v-slot:default>{{ item.questionContent }}</template>
                    </router-link>
                  </td>
                  <td>{{ item.answererIdentityLabel }}（uid:{{ item.answererUserId }}）</td>
                  <td>
                    <span :class='item.status === 0 ? "status-ok" : "status-down"'>{{ item.status === 0 ? "正常" : "已下架" }}</span>
                  </td>
                  <td class="col-time">{{ zz12(item.createdAt) }}</td>
                  <td>
                    <button class="btn btn--sm" :class='{ "btn--danger": item.status === 0 }' type="button" @click="zz6(item)">{{ item.status === 0 ? "下架" : "恢复" }}</button>
                  </td>
                </tr>
                <tr v-if="!refVal15 &amp;&amp; refVal9.length === 0">
                  <td colspan="7" class="empty-cell">暂无数据</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div class="pager">
            <button class="btn btn--sm" type="button" :disabled="refVal13 &lt;= 1" @click="refVal13--; zz4()">上一页</button>
            <span>第 {{ refVal13 }} 页</span>
            <button class="btn btn--sm" type="button" :disabled="refVal13 * VoicesManagePageConst0 >= refVal14" @click="refVal13++; zz4()">下一页</button>
          </div>
        </section>
        <section v-if="refVal === 'reports'">
          <div class="filter-row">
            <select class="filter-select" @change="zz7(true)" v-model="refVal17">
              <option :value="0">待处理</option>
              <option :value="1">已处理</option>
              <option value>全部</option>
            </select>
            <span class="total-hint">共 {{ refVal19 }} 条</span>
          </div>
          <div class="table-wrap">
            <table class="data-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>类型</th>
                  <th class="col-content">被举报内容</th>
                  <th class="col-content">举报理由</th>
                  <th>对象状态</th>
                  <th>举报人</th>
                  <th>时间</th>
                  <th>操作</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="item in refVal16" :key="item.id" :class='{ "row-takedown": item.status === 1 }'>
                  <td>{{ item.id }}</td>
                  <td>{{ item.targetType === 1 ? "问题" : "回答" }}</td>
                  <td class="col-content">
                    <router-link v-if="item.questionId" :to="`/voices/question/${item.questionId}`" target="_blank">
                      <template v-slot:default>{{ item.targetContent }}</template>
                    </router-link>
                    <template v-else>
                      {{ item.targetContent }}
                    </template>
                  </td>
                  <td class="col-content">{{ item.reason || "—" }}</td>
                  <td>
                    <span :class='item.targetStatus === 0 ? "status-ok" : "status-down"'>{{ item.targetStatus === 0 ? "正常" : item.targetStatus === 1 ? "已下架" : "已删除" }}</span>
                  </td>
                  <td>uid:{{ item.reporterUserId }}</td>
                  <td class="col-time">{{ zz12(item.createdAt) }}</td>
                  <td>
                    <template v-if="item.status === 0">
                      <button v-if="item.targetStatus === 0" class="btn btn--sm btn--danger" type="button" @click="zz10(item)"> 下架并处理 </button>
                      <button class="btn btn--sm" type="button" @click="zz9(item)">{{ item.targetStatus === 0 ? "忽略" : "标记已处理" }}</button>
                    </template>
                    <span v-else class="status-ok">已处理</span>
                  </td>
                </tr>
                <tr v-if="!refVal20 &amp;&amp; refVal16.length === 0">
                  <td colspan="8" class="empty-cell">暂无举报</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div class="pager">
            <button class="btn btn--sm" type="button" :disabled="refVal18 &lt;= 1" @click="refVal18--; zz7()">上一页</button>
            <span>第 {{ refVal18 }} 页</span>
            <button class="btn btn--sm" type="button" :disabled="refVal18 * VoicesManagePageConst0 >= refVal19" @click="refVal18++; zz7()">下一页</button>
          </div>
        </section>
      </div>
    </main>
    <PageFooter />
  </div>
</template>

<style scoped>
/*!
 * Smart-restored (UTF-8 decoded) CSS — annotated
 * Source : assets/VoicesManagePage-DW5sQgMQ.css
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
  padding: var(--spacing-md);
}
.content-container {
  max-width: 1100px;
  margin: 0 auto;
}
.page-title-row {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: var(--spacing-md);
}
.page-title {
  font-size: var(--text-2xl);
  font-weight: var(--font-bold);
  margin: 0;
}
.preview-link {
  font-size: var(--text-sm);
  color: var(--color-primary);
  text-decoration: none;
}
.tabs {
  display: flex;
  gap: var(--spacing-sm);
  margin-bottom: var(--spacing-lg);
  border-bottom: 1px solid var(--color-border);
}
.tab {
  padding: 8px 18px;
  border: none;
  background: transparent;
  color: var(--color-text-secondary);
  font-size: var(--text-base);
  cursor: pointer;
  border-bottom: 2px solid transparent;
}
.tab--active {
  color: var(--color-primary);
  border-bottom-color: var(--color-primary);
  font-weight: var(--font-semibold);
}
.stats-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
  gap: var(--spacing-md);
}
.stat-card {
  background: var(--color-card);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  padding: var(--spacing-lg);
  text-align: center;
}
.stat-num {
  font-size: var(--text-3xl);
  font-weight: var(--font-bold);
  color: var(--color-primary);
}
.stat-label {
  margin-top: 6px;
  font-size: var(--text-sm);
  color: var(--color-text-secondary);
}
.stat-num--warn {
  color: var(--color-warning);
}
.identity-stats {
  display: flex;
  gap: var(--spacing-lg);
  flex-wrap: wrap;
  margin-top: var(--spacing-lg);
  font-size: var(--text-sm);
  color: var(--color-text-secondary);
}
.identity-stat b {
  color: var(--color-text);
}
.filter-row {
  display: flex;
  align-items: center;
  gap: var(--spacing-sm);
  flex-wrap: wrap;
  margin-bottom: var(--spacing-md);
}
.filter-select,
.filter-input {
  background: var(--color-card);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  color: var(--color-text);
  padding: 7px 10px;
  font-size: var(--text-sm);
}
.filter-input {
  min-width: 200px;
}
.filter-input--narrow {
  min-width: 90px;
  width: 90px;
}
.total-hint {
  font-size: var(--text-sm);
  color: var(--color-text-secondary);
}
.btn {
  background: var(--color-card);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  color: var(--color-text);
  padding: 7px 16px;
  font-size: var(--text-sm);
  cursor: pointer;
  transition: all var(--transition-fast);
}
.btn:hover:not(:disabled) {
  border-color: var(--color-primary);
  color: var(--color-primary);
}
.btn:disabled {
  opacity: .5;
  cursor: not-allowed;
}
.btn--sm {
  padding: 4px 12px;
  font-size: var(--text-xs);
}
.btn--danger {
  color: var(--color-error);
  border-color: var(--color-error);
}
.table-wrap {
  overflow-x: auto;
  background: var(--color-card);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
}
.data-table {
  width: 100%;
  border-collapse: collapse;
  font-size: var(--text-sm);
}
.data-table th,
.data-table td {
  padding: 10px 12px;
  text-align: left;
  border-bottom: 1px solid var(--color-border);
  white-space: nowrap;
  vertical-align: top;
}
.data-table th {
  color: var(--color-text-secondary);
  font-weight: var(--font-medium);
  background: var(--color-bg);
}
.col-content {
  white-space: normal !important;
  min-width: 220px;
  max-width: 340px;
  word-break: break-word;
}
.col-content a {
  color: var(--color-text);
  text-decoration: none;
}
.col-content a:hover {
  color: var(--color-primary);
}
.col-time {
  font-size: var(--text-xs);
  color: var(--color-text-secondary);
}
.row-takedown {
  opacity: .55;
}
.status-ok {
  color: var(--color-success);
}
.status-down {
  color: var(--color-error);
}
.empty-cell {
  text-align: center;
  color: var(--color-text-placeholder);
  padding: var(--spacing-xl) !important;
}
.pager {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: var(--spacing-md);
  margin-top: var(--spacing-md);
  font-size: var(--text-sm);
  color: var(--color-text-secondary);
}
</style>
