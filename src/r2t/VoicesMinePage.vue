import { onMounted, ref, useRouter, useUserStore } from "@/shared/runtime";
<script setup>
import { VxBackButton } from "@/composables/voicesTheme";
import { VxNoticeHostScoped as VxNoticeHost } from "@/composables/voicesTheme";
import { getVoicesMineAnswers } from "@/api/voices";
import { getVoicesMineFavorites } from "@/api/voices";
import { getVoicesMineQuestions } from "@/api/voices";
import { helper_zb4 as VxTabs } from "./VxTabs.vue_vue_type_script_setup_true_lang-fKsEzOL3.js";
import { helper_zb59 } from "@/api/voices";


import { scopedStyle_zb2 as VxFooter } from "@/components/VxFooter.vue";
import { scopedStyle_zb3 as VxLoading } from "@/components/VxLoading.vue";
import { showToast } from "@/composables/voicesTheme";


import { useVxToast } from "@/composables/voicesTheme";

const useRouter1 = useRouter();
const useUserStore1 = useUserStore();
const vxToast = useVxToast();
const val3 = showToast();
const refVal = ref("questions");
const refVal2 = ref([]);
const refVal3 = ref([]);
const refVal4 = ref([]);
const refVal5 = ref(false);
async function zz0() {
    try {
        const [val1, val4, val5] = await Promise.all([
            getVoicesMineQuestions(1, 50),
            getVoicesMineAnswers(1, 50),
            getVoicesMineFavorites(1, 50)
        ]);
        if (val1.data.code === 200) {
            refVal2.value = val1.data.data.records;
        }
        if (val4.data.code === 200) {
            refVal3.value = val4.data.data.records;
        }
        if (val5.data.code === 200) {
            refVal4.value = val5.data.data.records;
        }
        refVal5.value = true;
    } catch  {
        vxToast.error("档案袋加载失败");
    }
}
onMounted(()=>{
    if (!useUserStore1.isLoggedIn) {
        useUserStore1.openLoginModal();
        useRouter1.replace("/voices");
        return;
    }
    zz0();
});
</script>

<template>
  <div class="vx-page">
    <VxBackButton v-if="val3" to="/voices" class="vx-desk-back" />
    <header v-else class="vx-topbar vx-topbar--center">
      <VxBackButton to="/voices" />
      <span class="vx-topbar-title">我的档案袋</span>
    </header>
    <main class="vx-container mine-container">
      <div class="mine-head" :class='{ "vx-desk-head": val3 }'>
        <h2 v-if="val3">我的档案袋</h2>
        <VxTabs v-model="refVal" :options='[ { value: "questions", label: `我出的卷（${refVal2.length}）` }, { value: "answers", label: `我交的答卷（${refVal3.length}）` }, { value: "favorites", label: `我的收藏（${refVal4.length}）` } ]' />
      </div>
      <template v-if="refVal5 &amp;&amp; refVal === 'questions'">
        <div v-if="refVal2.length === 0" class="vx-empty"> 还没出过题，去出第一道吧 </div>
        <div v-for="item in refVal2" :key="item.id" class="vx-paper-card vx-paper-card--plain vx-paper-card--clickable mine-item" @click="item.status === 0">
          <div class="mine-item-content vx-kaiti">{{ item.content }}</div>
          <div class="vx-card-meta">
            <span>
               投给：
              <span v-for="item_1 in item.targetIdentities" :key="item_1" class="vx-target-chip" :style='{ "margin-right": "4px" }'>{{ helper_zb59(item_1) }}卷</span>
            </span>
            <span v-if="item.status !== 0" class="mine-takedown">已下架</span>
            <span v-else>
              已收 
              <b>{{ item.answerCount }}</b>
               份答卷
            </span>
          </div>
        </div>
      </template>
      <template v-else-if="refVal5 &amp;&amp; refVal === 'favorites'">
        <div v-if="refVal4.length === 0" class="vx-empty"> 还没收藏过题目，看到喜欢的题点「收藏」就会出现在这里 </div>
        <div v-for="item in refVal4" :key="item.id" class="vx-paper-card vx-paper-card--plain vx-paper-card--clickable mine-item" @click="useRouter1.push(`/voices/question/${item.id}`)">
          <div class="mine-item-q">{{ item.askerIdentityLabel }} 出的题</div>
          <div class="mine-item-content vx-kaiti">{{ item.content }}</div>
          <div class="vx-card-meta">
            <span>
               投给：
              <span v-for="item_1 in item.targetIdentities" :key="item_1" class="vx-target-chip" :style='{ "margin-right": "4px" }'>{{ helper_zb59(item_1) }}卷</span>
            </span>
            <span>
              已收 
              <b>{{ item.answerCount }}</b>
               份答卷
            </span>
          </div>
        </div>
      </template>
      <template v-else-if="refVal5">
        <div v-if="refVal3.length === 0" class="vx-empty"> 还没交过答卷，去答题大厅看看 </div>
        <div v-for="item in refVal3" :key="item.id" class="vx-paper-card vx-paper-card--plain vx-paper-card--clickable mine-item" @click="useRouter1.push(`/voices/question/${item.questionId}`)">
          <div class="mine-item-q">问：{{ item.questionContent }}</div>
          <div class="mine-item-content vx-kaiti">答：{{ item.content }}</div>
          <div class="vx-card-meta">
            <span>{{ new Date(item.createdAt).toLocaleDateString("zh-CN") }}</span>
            <span v-if="item.status !== 0" class="mine-takedown">已下架</span>
          </div>
        </div>
      </template>
      <VxLoading v-else text="翻档案中…" />
      <VxFooter />
    </main>
    <VxNoticeHost />
  </div>
</template>

<style scoped>
/*!
 * Smart-restored (UTF-8 decoded) CSS — annotated
 * Source : assets/VoicesMinePage-BaAgcR6v.css
 * Origin : https://xmyzstudent.com/
 * Date   : 2026-07-21
 * Note   : Beautified by esbuild; \uXXXX decoded to UTF-8; section comments added.
 */
.mine-container {
  max-width: 680px;
}
.mine-head {
  display: flex;
  justify-content: center;
  margin: 8px 0 20px;
}
.mine-head .vx-tab {
  padding: 5px 9px;
  font-size: 12px;
  letter-spacing: 0;
}
.mine-item {
  margin-bottom: 12px;
}
.mine-item-q {
  font-size: 13px;
  color: var(--vx-ink-faint);
  margin-bottom: 6px;
}
.mine-item-content {
  font-size: 18px;
  word-break: break-word;
}
.mine-takedown {
  color: var(--vx-red);
}
/* ── 媒体查询 @media ── */
@media (max-width: 560px) {
  .mine-head {
    margin-top: 2px;
  }
}
/* ── 媒体查询 @media ── */
@media (min-width: 920px) {
  .mine-container {
    max-width: 760px;
  }
  .mine-head.vx-desk-head {
    justify-content: space-between;
  }
  .mine-head .vx-tab {
    font-size: 13px;
    padding: 6px 12px;
    letter-spacing: .5px;
  }
}
</style>
