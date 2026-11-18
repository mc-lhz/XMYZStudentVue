import { onMounted, ref, unref, useRouter, useUserStore, watch } from "@/shared/runtime";
<script setup>
import { IdentityBindModalScoped as IdentityBindModal } from "@/composables/useVoiceIdentity";
import { IdentityIcon } from "@/composables/useVoiceIdentity";
import { VxBackButton } from "@/composables/voicesTheme";
import { VxNoticeHostScoped as VxNoticeHost } from "@/composables/voicesTheme";
import { VxSealLine } from "@/composables/useVoiceIdentity";
import { getVoicesQuestions } from "@/api/voices";
import { getVoicesStatus } from "@/api/voices";
import { helper_zb55 } from "@/api/voices";
import { helper_zb59 } from "@/api/voices";


import { scopedStyle_zb2 as VxFooter } from "@/components/VxFooter.vue";
import { showToast } from "@/composables/voicesTheme";
import { syncVoiceUserId } from "@/composables/useVoiceIdentity";

import { usePageScrollLock } from "@/composables/usePageScrollLock";




const VoicesHomePageConst0 = "vx-participant-count";
const useRouter1 = useRouter();
const useUserStore1 = useUserStore();
const { identity, setIdentity, syncFromServer } = syncVoiceUserId();
const val5 = showToast();
const refVal = ref(null);
const refVal2 = ref(false);
const refVal3 = ref(false);
const refVal4 = ref(null);
const refVal5 = ref(null);
const refVal6 = ref(sessionStorage.getItem(VoicesHomePageConst0) ?? "--");
function zz1(val1) {
    if (!useUserStore1.isLoggedIn) {
        useUserStore1.openLoginModal();
        return;
    }
    if (identity.value) {
        useRouter1.push(val1);
        return;
    }
    if (!refVal2.value) {
        refVal5.value = val1;
        return;
    }
    refVal4.value = val1;
    refVal3.value = true;
}
function onBound(val1) {
    setIdentity(val1);
    if (refVal.value) {
        refVal.value.myIdentity = val1;
        refVal.value.myIdentityLabel = helper_zb59(val1);
    }
    refVal3.value = false;
    if (refVal4.value) {
        useRouter1.push(refVal4.value);
        refVal4.value = null;
    }
}
const refVal7 = ref([]);
const refVal8 = ref(false);
let val6 = false;
async function zz3() {
    if (!val6) {
        val6 = true;
        try {
            const val1 = await getVoicesQuestions({
                scope: "all",
                sort: "latest",
                page: 1,
                size: 12
            });
            if (val1.data.code === 200) {
                refVal7.value = val1.data.data.records;
            }
        } catch  {} finally{
            refVal8.value = true;
        }
    }
}
watch(val5, (val1)=>val1 && zz3(), {
    immediate: true
});
usePageScrollLock();
async function zz0() {
    try {
        const voicesStatus = await getVoicesStatus();
        if (voicesStatus.data.code === 200) {
            refVal.value = voicesStatus.data.data;
            refVal6.value = String(voicesStatus.data.data.participantCount);
            sessionStorage.setItem(VoicesHomePageConst0, refVal6.value);
            if (useUserStore1.isLoggedIn) {
                syncFromServer(voicesStatus.data.data.myIdentity);
            }
        }
    } catch  {} finally{
        refVal2.value = true;
        if (refVal5.value) {
            const refVal5Value = refVal5.value;
            refVal5.value = null;
            zz1(refVal5Value);
        }
    }
}
onMounted(zz0);
</script>

<template>
  <div class="vx-page vx-page--lock">
    <VxBackButton v-if="val5" to="/" home class="vx-desk-back" />
    <header v-else class="vx-topbar vx-topbar--center">
      <VxBackButton to="/" home />
      <span class="vx-topbar-title">跨代留声</span>
    </header>
    <main class="vx-container home-container">
      <div class="home-grid">
        <div class="home-left">
          <section class="hero">
            <h1 class="hero-title">跨代留声</h1>
            <p class="hero-sub vx-kaiti">
               初中生的大问题、高中生的中问题、大学生的小问题、社会人的老问题——
              <br />
               把你的问题投给另一代人，匿名出卷，匿名作答。 
            </p>
            <div class="hero-stats">
               已有 
              <b>{{ refVal6 }}</b>
               人参与活动 
            </div>
          </section>
          <div class="identity-line">
            <template v-if="useUserStore1.isLoggedIn &amp;&amp; identity">
              <span class="vx-kaiti">考生身份：</span>
              <b class="vx-kaiti" :class="`vx-id-${unref(identity)}`">
                <IdentityIcon :identity="identity" :size="20" />
                {{ helper_zb59(identity) }}
              </b>
              <button class="archive-btn" type="button" @click='useRouter1.push("/voices/mine")'>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M4 8 a2 2 0 0 1 2 -2 h4 l2 2 h6 a2 2 0 0 1 2 2 v8 a2 2 0 0 1 -2 2 H6 a2 2 0 0 1 -2 -2 Z" />
                </svg>
                <span>档案袋</span>
              </button>
            </template>
            <span v-else-if="useUserStore1.isLoggedIn &amp;&amp; !refVal2" class="vx-kaiti identity-placeholder">考生身份核对中…</span>
            <template v-else-if="useUserStore1.isLoggedIn">
              <span class="vx-kaiti">尚未登记考生身份</span>
              <button class="vx-btn vx-btn--red vx-btn--sm" type="button" @click="refVal3 = true"> 填写登记表 </button>
            </template>
            <template v-else>
              <span class="vx-kaiti">登录后即可出卷、答卷</span>
              <button class="vx-btn vx-btn--sm" type="button" @click="useUserStore1.openLoginModal()"> 登录 </button>
            </template>
          </div>
          <section class="entries">
            <div class="vx-paper-card entry-card" role="button" tabindex="0" @click='zz1("/voices/ask")' @keydown.enter='zz1("/voices/ask")'>
              <VxSealLine />
              <div class="vx-exam-head">
                <h3>我要出卷</h3>
                <span class="vx-stamp">提问</span>
              </div>
              <p class="entry-desc vx-kaiti">写下你想问另一代人的问题，选好投放对象，等他们来答。</p>
              <div class="entry-foot">去出题 →</div>
            </div>
            <div class="vx-paper-card entry-card" role="button" tabindex="0" @click='useRouter1.push("/voices/answer")' @keydown.enter='useRouter1.push("/voices/answer")'>
              <VxSealLine />
              <div class="vx-exam-head">
                <h3>我要答卷</h3>
                <span class="vx-stamp">回答</span>
              </div>
              <p class="entry-desc vx-kaiti">看看另一代人给你出了什么题，选题作答。</p>
              <div class="entry-foot">进入答题大厅 →</div>
            </div>
          </section>
        </div>
        <aside v-if="val5" class="home-right vx-paper-card">
          <VxSealLine />
          <div class="vx-exam-head panel-head">
            <h3>考题速览</h3>
            <router-link class="panel-link" to="/voices/answer">
              <template v-slot:default>进入答题大厅 →</template>
            </router-link>
          </div>
          <div class="panel-list">
            <div v-for="(item, index) in refVal7" :key="item.id" class="pq" role="button" tabindex="0" @click="useRouter1.push(`/voices/question/${item.id}`)" @keydown.enter="useRouter1.push(`/voices/question/${item.id}`)">
              <span class="pq-num">{{ index + 1 }}.</span>
              <div class="pq-body">
                <div class="pq-text vx-kaiti">{{ item.content }}</div>
                <div class="pq-meta">
                  <span class="pq-from">
                    <IdentityIcon :identity="item.askerIdentity" :size="14" />
                    {{ helper_zb55(item.askerIdentity) }}
                  </span>
                  <span class="pq-count">
                    已有 
                    <b>{{ item.answerCount }}</b>
                     人作答
                  </span>
                </div>
              </div>
            </div>
            <div v-if="refVal8 &amp;&amp; !refVal7.length" class="vx-empty"> 还没有人出题，去出第一道吧 </div>
          </div>
        </aside>
      </div>
      <VxFooter class="home-footer" />
    </main>
    <Transition name="vx-modal">
      <template v-slot:default>
        <IdentityBindModal v-if="refVal3" @bound="onBound" @close="refVal3 = false; refVal4 = null" />
      </template>
    </Transition>
    <VxNoticeHost />
  </div>
</template>

<style scoped src="@/styles/pages/VoicesHomePage.css"></style>
