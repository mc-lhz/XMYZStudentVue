import { withDirectives, onMounted, ref, unref, useToast, watch } from "@/shared/runtime";
<script setup>
import { PageBreadcrumb } from "@/components/PageBreadcrumb.vue";
import { PageFooter } from "@/components/PageFooter.vue";
import { PageHeader } from "@/components/PageHeader.vue";

import { createAdminDebateRounds } from "@/api/debate";
import { createDebateSocket } from "@/composables/useDebateSocket";
import { deleteAdminDebateRounds } from "@/api/debate";
import { getAdminDebateRounds } from "@/api/debate";
import { lockAdminDebateRounds } from "@/api/debate";


import { regeneratePasswordAdminDebateRounds } from "@/api/debate";
import { resetAdminDebateRounds } from "@/api/debate";
import { unlockAdminDebateRounds } from "@/api/debate";

import { updateAdminDebateRounds } from "@/api/debate";
import { updateAdminDebateRoundsActive } from "@/api/debate";


const useToast1 = useToast();
const loading = ref(true);
const rounds = ref([]);
const activeRoundId = applyDirectives(()=>rounds.value.find((val1)=>val1.isActive === 1)?.id ?? null);
const activeRound = ref(null);
watch(activeRoundId, (val1)=>activeRound.value = val1, {
    immediate: true
});
const { result: activeRoundData } = createDebateSocket(activeRound);
function zz0(val1, val4) {
    return (val1.debaters || []).filter((val5)=>val5.side === val4);
}
function zz1(val1) {
    if (!activeRoundData.value) {
        return 0;
    }
    const val4 = activeRoundData.value.supportA + activeRoundData.value.supportB;
    if (val4 === 0) {
        return 0;
    }
    return Math.round(val1 / val4 * 100);
}
function zz2(secondsLeft) {
    if (secondsLeft === null) {
        return "--:--";
    }
    const val4 = Math.floor(secondsLeft / 60);
    const val5 = secondsLeft % 60;
    return `${String(val4).padStart(2, "0")}:${String(val5).padStart(2, "0")}`;
}
async function zz3() {
    loading.value = true;
    try {
        const val1 = await getAdminDebateRounds();
        if (val1.data.code === 200) {
            rounds.value = val1.data.data || [];
        } else {
            useToast1.error(val1.data.message || "加载失败");
        }
    } catch (error) {
        useToast1.error(error?.message || "网络错误");
    } finally{
        loading.value = false;
    }
}
async function zz4(val1) {
    if (confirm(`确认激活「${val1.topic}」？
激活后投票计时立即开始，其他场次会被自动停用。`)) {
        try {
            await updateAdminDebateRoundsActive(val1.id);
            useToast1.success("已激活");
            await zz3();
        } catch (error) {
            useToast1.error(error?.message || "操作失败");
        }
    }
}
async function zz5(val1) {
    if (confirm("确认立即锁票？锁后观众无法再投票。")) {
        try {
            await lockAdminDebateRounds(val1.id);
            useToast1.success("已锁票");
            await zz3();
        } catch (error) {
            useToast1.error(error?.message || "操作失败");
        }
    }
}
async function zz6(val1) {
    if (confirm(`确认为「${val1.topic}」重新生成操作员密码？
旧密码会立即失效，已在操作员界面登录的人会被踢出。`)) {
        try {
            const val4 = await regeneratePasswordAdminDebateRounds(val1.id);
            if (val4.data.code === 200) {
                useToast1.success(`新密码：${val4.data.data}`);
                await zz3();
            } else {
                useToast1.error(val4.data.message || "重置失败");
            }
        } catch (error) {
            useToast1.error(error?.message || "操作失败");
        }
    }
}
async function zz7(val1) {
    if (confirm(`确认重置「${val1.topic}」的倒计时？
倒计时将回到满 ${val1.voteDurationSeconds} 秒重新开始。已投的票数会保留。`)) {
        try {
            await resetAdminDebateRounds(val1.id);
            useToast1.success("倒计时已重置");
            await zz3();
        } catch (error) {
            useToast1.error(error?.message || "操作失败");
        }
    }
}
async function zz8(val1) {
    try {
        await unlockAdminDebateRounds(val1.id, 300);
        useToast1.success("已解锁，再开 5 分钟");
        await zz3();
    } catch (error) {
        useToast1.error(error?.message || "操作失败");
    }
}
async function zz9(val1) {
    if (confirm(`确认删除「${val1.topic}」？投票数据会保留但场次和辩手会删除。`)) {
        try {
            await deleteAdminDebateRounds(val1.id);
            useToast1.success("已删除");
            await zz3();
        } catch (error) {
            useToast1.error(error?.message || "操作失败");
        }
    }
}
const editDialogOpen = ref(false);
const editingRound = ref(null);
const savingDebaters = ref(false);
const roundForm = ref({
    topic: "",
    sideAName: "正方",
    sideBName: "反方",
    voteDurationSeconds: 600,
    displayOrder: 0,
    publicDisplay: false,
    debaters: []
});
const sideADebaters = ref([]);
const sideBDebaters = ref([]);
function zz10(val1) {
    editingRound.value = val1 || null;
    if (val1) {
        roundForm.value = {
            topic: val1.topic,
            sideAName: val1.sideAName,
            sideBName: val1.sideBName,
            voteDurationSeconds: val1.voteDurationSeconds,
            displayOrder: val1.displayOrder,
            publicDisplay: val1.publicDisplay === 1,
            debaters: []
        };
        sideADebaters.value = (val1.debaters || []).filter((val4)=>val4.side === "A").map((val4)=>({
                name: val4.name,
                side: "A",
                position: val4.position,
                displayOrder: val4.displayOrder
            }));
        sideBDebaters.value = (val1.debaters || []).filter((val4)=>val4.side === "B").map((val4)=>({
                name: val4.name,
                side: "B",
                position: val4.position,
                displayOrder: val4.displayOrder
            }));
    } else {
        roundForm.value = {
            topic: "",
            sideAName: "正方",
            sideBName: "反方",
            voteDurationSeconds: 600,
            displayOrder: rounds.value.length + 1,
            publicDisplay: false,
            debaters: []
        };
        sideADebaters.value = [
            {
                name: "",
                side: "A",
                position: "一辩",
                displayOrder: 1
            }
        ];
        sideBDebaters.value = [
            {
                name: "",
                side: "B",
                position: "一辩",
                displayOrder: 1
            }
        ];
    }
    editDialogOpen.value = true;
}
function onClick_1() {
    editDialogOpen.value = false;
}
function zz12(side) {
    const val4 = side === "A" ? sideADebaters : sideBDebaters;
    val4.value.push({
        name: "",
        side,
        position: "",
        displayOrder: val4.value.length + 1
    });
}
function zz13(val1) {
    sideADebaters.value = sideADebaters.value.filter((val4)=>val4 !== val1);
    sideBDebaters.value = sideBDebaters.value.filter((val4)=>val4 !== val1);
}
async function onClick() {
    const val1 = [
        ...sideADebaters.value,
        ...sideBDebaters.value
    ].filter((val4)=>val4.name.trim());
    if (!roundForm.value.topic.trim()) {
        useToast1.error("请填写辩题");
        return;
    }
    if (val1.length === 0) {
        useToast1.error("至少添加一名辩手");
        return;
    }
    roundForm.value.debaters = val1;
    savingDebaters.value = true;
    try {
        if (editingRound.value?.id) {
            await updateAdminDebateRounds(editingRound.value.id, roundForm.value);
            useToast1.success("已保存");
        } else {
            await createAdminDebateRounds(roundForm.value);
            useToast1.success("已创建");
        }
        onClick_1();
        await zz3();
    } catch (error) {
        useToast1.error(error?.message || "保存失败");
    } finally{
        savingDebaters.value = false;
    }
}
function zz15(val1, val4) {
    navigator.clipboard.writeText(val1).then(()=>useToast1.success(`已复制${val4}`), ()=>useToast1.error(`复制失败：${val1}`));
}
function zz16(val1) {
    return `${window.location.origin}/vote?round=${val1}`;
}
function zz17(val1) {
    return `${window.location.origin}/vote/screen?round=${val1}`;
}
function zz18(val1) {
    return `${window.location.origin}/vote/display?round=${val1}`;
}
onMounted(zz3);
</script>

<template>
  <div class="page-container">
    <PageHeader back-to="/" />
    <main class="page-content">
      <div class="content-container">
        <div class="breadcrumb-wrapper">
          <PageBreadcrumb />
        </div>
        <div class="page-header-section">
          <div class="header-main">
            <div class="header-text">
              <h1 class="page-title">辩论赛投票管理</h1>
              <p class="page-subtitle">录入场次与辩手、激活投票、实时查看结果</p>
            </div>
            <div class="header-actions">
              <button class="action-button primary" @click="zz10()">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <line x1="12" y1="5" x2="12" y2="19" />
                  <line x1="5" y1="12" x2="19" y2="12" />
                </svg>
                 新建场次 
              </button>
            </div>
          </div>
        </div>
        <div v-if="loading" class="loading-container">
          <div class="loading-spinner" />
          <p>加载中...</p>
        </div>
        <template v-else>
          <div v-if="rounds.length === 0" class="empty-container">
            <div class="empty-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
              </svg>
            </div>
            <h2>还没有任何辩论场次</h2>
            <p>点击右上角「新建场次」开始录入</p>
            <button class="empty-action-btn" @click="zz10()">新建第一场</button>
          </div>
          <div v-else class="rounds-list">
            <article v-for="item in rounds" :key="item.id" class="round-card" :class="{ active: item.isActive === 1, locked: item.locked === 1 }">
              <header class="card-head">
                <div class="badges">
                  <span class="badge order">第 {{ item.displayOrder }} 场</span>
                  <span v-if="item.isActive === 1" class="badge live">激活中</span>
                  <span v-if="item.locked === 1" class="badge locked">已锁票</span>
                  <span v-if="item.publicDisplay === 1" class="badge success">大屏公开</span>
                </div>
                <h3 class="card-topic">{{ item.topic }}</h3>
                <div class="card-sides">
                  <span class="side side-a">{{ item.sideAName }}</span>
                  <span class="vs">vs</span>
                  <span class="side side-b">{{ item.sideBName }}</span>
                </div>
              </header>
              <div class="debaters">
                <div class="dcol">
                  <h4>正方</h4>
                  <div class="dchips">
                    <span v-for='item_1 in zz0(item, "A")' :key="item_1.id" class="dchip">{{ item_1.position || "辩手" }}·{{ item_1.name }}</span>
                  </div>
                </div>
                <div class="dcol">
                  <h4>反方</h4>
                  <div class="dchips">
                    <span v-for='item_1 in zz0(item, "B")' :key="item_1.id" class="dchip">{{ item_1.position || "辩手" }}·{{ item_1.name }}</span>
                  </div>
                </div>
              </div>
              <div v-if="item.isActive === 1 &amp;&amp; activeRoundData &amp;&amp; activeRoundData.roundId === item.id" class="live-block">
                <div class="live-header">
                  <span class="live-total">
                     实时 
                    <b>{{ activeRoundData.totalVotes }}</b>
                     票 
                  </span>
                  <span class="live-timer" :class="{ urgent: (activeRoundData.secondsLeft ?? 0) &lt; 60 &amp;&amp; !activeRoundData.locked }">{{ activeRoundData.locked ? "已锁票" : `剩余 ${zz2(unref(activeRoundData).secondsLeft)}` }}</span>
                </div>
                <div class="live-bars">
                  <div class="lb-row">
                    <span class="lb-name">{{ activeRoundData.sideAName }}</span>
                    <div class="lb-track">
                      <div class="lb-fill a" :style="{ width: `${zz1(unref(activeRoundData).supportA)}%` }" />
                    </div>
                    <span class="lb-num">{{ activeRoundData.supportA }}</span>
                  </div>
                  <div class="lb-row">
                    <span class="lb-name">{{ activeRoundData.sideBName }}</span>
                    <div class="lb-track">
                      <div class="lb-fill b" :style="{ width: `${zz1(unref(activeRoundData).supportB)}%` }" />
                    </div>
                    <span class="lb-num">{{ activeRoundData.supportB }}</span>
                  </div>
                </div>
                <div class="live-debaters">
                  <div v-for="item_1 in activeRoundData.debaterVotes" :key="item_1.id" class="ld-chip" :class='item_1.side === "A" ? "a" : "b"'>
                    <span class="ld-name">{{ item_1.name }}</span>
                    <span class="ld-votes">{{ item_1.votes }}</span>
                  </div>
                </div>
              </div>
              <div class="urls">
                <div class="url-row">
                  <span class="url-label">观众投票</span>
                  <code class="url-code">{{ zz16(item.id) }}</code>
                  <button class="url-copy" @click='zz15(zz16(item.id), "观众投票链接")'>复制</button>
                </div>
                <div class="url-row">
                  <span class="url-label">投屏二维码</span>
                  <code class="url-code">{{ zz17(item.id) }}</code>
                  <button class="url-copy" @click='zz15(zz17(item.id), "投屏二维码链接")'>复制</button>
                  <a class="url-open" :href="zz17(item.id)" target="_blank">打开</a>
                </div>
                <div class="url-row">
                  <span class="url-label">实时结果</span>
                  <code class="url-code">{{ zz18(item.id) }}</code>
                  <button class="url-copy" @click='zz15(zz18(item.id), "实时结果链接")'>复制</button>
                  <a class="url-open" :href="zz18(item.id)" target="_blank">打开</a>
                </div>
                <div class="url-row password-row">
                  <span class="url-label">操作员密码</span>
                  <code class="url-code password">{{ item.accessPassword || "—" }}</code>
                  <button class="url-copy" @click='zz15(item.accessPassword || "", "操作员密码")'>复制</button>
                  <button class="url-copy warn" @click="zz6(item)">重新生成</button>
                </div>
              </div>
              <footer class="card-actions">
                <button v-if="item.isActive !== 1" class="act-btn primary" @click="zz4(item)"> 激活并开始 </button>
                <button v-if="item.isActive === 1" class="act-btn" @click="zz7(item)"> 重置倒计时 </button>
                <button v-if="item.isActive === 1 &amp;&amp; item.locked !== 1" class="act-btn warn" @click="zz5(item)"> 立即锁票 </button>
                <button v-if="item.locked === 1" class="act-btn" @click="zz8(item)"> 解锁再开 5 分钟 </button>
                <button class="act-btn" @click="zz10(item)">编辑</button>
                <button class="act-btn danger" @click="zz9(item)">删除</button>
              </footer>
            </article>
          </div>
        </template>
      </div>
    </main>
    <PageFooter />
    <div v-if="editDialogOpen" class="modal-mask" @click.self="onClick_1">
      <div class="modal">
        <header class="modal-head">
          <h2>{{ editingRound?.id ? "编辑场次" : "新建场次" }}</h2>
          <button class="modal-close" @click="onClick_1">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </header>
        <div class="modal-body">
          <div class="form-group">
            <label class="form-label">辩题</label>
            <input type="text" class="form-input" placeholder="例：高中生应不应该谈恋爱" v-model="roundForm.topic" />
          </div>
          <div class="form-row">
            <div class="form-group">
              <label class="form-label">正方名称</label>
              <input type="text" class="form-input" v-model="roundForm.sideAName" />
            </div>
            <div class="form-group">
              <label class="form-label">反方名称</label>
              <input type="text" class="form-input" v-model="roundForm.sideBName" />
            </div>
          </div>
          <div class="form-row">
            <div class="form-group">
              <label class="form-label">顺序</label>
              <input type="number" class="form-input" v-model.number="roundForm.displayOrder" />
            </div>
            <div class="form-group">
              <label class="form-label">投票时长（秒）</label>
              <input type="number" class="form-input" v-model.number="roundForm.voteDurationSeconds" />
            </div>
          </div>
          <label class="checkbox-row">
            <input type="checkbox" v-model="roundForm.publicDisplay" />
            <span>允许大屏公开展示（观众可访问 /vote/display）</span>
          </label>
          <div class="debater-editor">
            <div class="dec-col">
              <div class="dec-head">
                <h4>正方辩手</h4>
                <button type="button" class="add-btn" @click='zz12("A")'>+ 添加</button>
              </div>
              <div class="d-row-list">
                <div v-for="(item, index) in sideADebaters" :key="`a-${index}`" class="d-row">
                  <input class="d-input d-position" placeholder="一辩" v-model="item.position" />
                  <input class="d-input d-name" placeholder="姓名" v-model="item.name" />
                  <button class="d-remove" @click="zz13(item)" type="button">×</button>
                </div>
              </div>
            </div>
            <div class="dec-col">
              <div class="dec-head">
                <h4>反方辩手</h4>
                <button type="button" class="add-btn" @click='zz12("B")'>+ 添加</button>
              </div>
              <div class="d-row-list">
                <div v-for="(item, index) in sideBDebaters" :key="`b-${index}`" class="d-row">
                  <input class="d-input d-position" placeholder="一辩" v-model="item.position" />
                  <input class="d-input d-name" placeholder="姓名" v-model="item.name" />
                  <button class="d-remove" @click="zz13(item)" type="button">×</button>
                </div>
              </div>
            </div>
          </div>
        </div>
        <footer class="modal-foot">
          <button class="modal-btn ghost" @click="onClick_1">取消</button>
          <button class="modal-btn primary" :disabled="savingDebaters" @click="onClick">{{ savingDebaters ? "保存中…" : "保存" }}</button>
        </footer>
      </div>
    </div>
  </div>
</template>

<style scoped src="@/styles/pages/DebateAdminPage.css"></style>
