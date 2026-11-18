import { http, onMounted, ref, useRouter, useToast, useUserStore, withSlots } from "@/shared/runtime";
<script setup>
import { PageBreadcrumb } from "@/components/PageBreadcrumb.vue";
import { PageFooter } from "@/components/PageFooter.vue";
import { PageHeader } from "@/components/PageHeader.vue";
import { getMusicDetail } from "@/api/campaign";
import { getMusicUrl } from "@/api/campaign";

import { mathHelper_zb1 } from "@/components/MusicPlayer.vue";


import { searchMusic } from "@/api/campaign";




const useRouter1 = useRouter();
const useUserStore1 = useUserStore();
const useToast1 = useToast();
const refVal = ref("");
const refVal2 = ref(false);
const refVal3 = ref(false);
const refVal4 = ref([]);
const refVal5 = ref(null);
const refVal6 = ref(null);
const refVal7 = ref(null);
const refVal8 = ref(false);
const refVal9 = ref(null);
const refVal10 = ref([]);
const refVal11 = ref(8);
const refVal12 = ref(false);
const refVal13 = ref("");
async function zz1() {
    if (refVal.value.trim()) {
        refVal2.value = true;
        try {
            const val1 = await searchMusic(refVal.value.trim(), 1, 50);
            if (val1.data.code === 200) {
                const { data } = val1.data.data;
                refVal4.value = data;
            } else {
                useToast1.error(val1.data.message || "搜索失败");
            }
        } catch  {
            useToast1.error("搜索失败");
        } finally{
            refVal2.value = false;
        }
    }
}
async function zz2(val1) {
    refVal6.value = val1;
    refVal8.value = true;
    try {
        const val2 = await getMusicDetail(val1.mid || val1.id);
        if (val2.data.code === 200) {
            refVal7.value = val2.data.data;
        } else {
            useToast1.error("获取歌曲详情失败");
            refVal6.value = null;
        }
    } catch  {
        useToast1.error("获取歌曲详情失败");
        refVal6.value = null;
    } finally{
        refVal8.value = false;
    }
}
function zz3() {
    refVal6.value = null;
    refVal7.value = null;
}
function zz4() {
    if (refVal7.value) {
        refVal9.value = refVal7.value;
    }
}
function onClose() {
    refVal9.value = null;
}
function zz7(val1) {
    const val2 = val1.match(/\.(\w+)(?:\?|$)/);
    if (val2 && val2[1]) {
        const val3 = val2[1].toLowerCase();
        if ([
            "mp3",
            "flac",
            "m4a",
            "ogg",
            "ape",
            "mp4",
            "wav"
        ].includes(val3)) {
            return val3;
        }
    }
    return null;
}
function zz8(type) {
    return ({
        "audio/mpeg": "mp3",
        "audio/mp3": "mp3",
        "audio/flac": "flac",
        "audio/ogg": "ogg",
        "audio/mp4": "m4a",
        "audio/x-m4a": "m4a",
        "audio/ape": "ape"
    })[type] || null;
}
async function zz9() {
    try {
        const val1 = await http.get("/qqmusic/qualities");
        if (val1.data.code === 200) {
            refVal10.value = val1.data.data;
        }
    } catch  {
        refVal10.value = [
            {
                id: 0,
                name: "试听",
                description: "音乐试听"
            },
            {
                id: 7,
                name: "128mp3",
                description: "标准音质"
            },
            {
                id: 8,
                name: "320mp3",
                description: "HQ高音质"
            },
            {
                id: 10,
                name: "无损",
                description: "SQ无损音质"
            }
        ];
    }
}
onMounted(async ()=>{
    if (!useUserStore1.isLoggedIn || !useUserStore1.canManageCampaigns) {
        useToast1.error("无权访问此页面");
        useRouter1.push("/");
        return;
    }
    await zz9();
});
function onInput() {
    if (refVal5.value) {
        clearTimeout(refVal5.value);
    }
    if (!refVal.value.trim()) {
        refVal4.value = [];
        refVal3.value = false;
        return;
    }
    refVal2.value = true;
    refVal3.value = true;
    refVal5.value = setTimeout(()=>{
        zz1();
    }, 500);
}
async function zz6() {
    if (refVal7.value) {
        refVal12.value = true;
        refVal13.value = "正在获取下载链接...";
        try {
            const val1 = await getMusicUrl(refVal7.value.mid, refVal11.value);
            if (val1.data.code === 200 && val1.data.data.url) {
                const val2 = val1.data.data.url.replace(/^http:\/\//, "https://");
                const val3 = refVal10.value.find((val9)=>val9.id === refVal11.value)?.name || "";
                const text = `${refVal7.value.singer} - ${refVal7.value.title} (${val3})`;
                refVal13.value = "正在下载文件...";
                const val4 = await fetch(val2);
                if (!val4.ok) {
                    throw new Error("下载失败");
                }
                const val5 = await val4.blob();
                refVal13.value = "正在保存...";
                const val6 = zz7(val2) || zz8(val5.type) || "mp3";
                const objectURL = URL.createObjectURL(val5);
                const element = document.createElement("a");
                element.href = objectURL;
                element.download = `${text}.${val6}`;
                document.body.appendChild(element);
                element.click();
                document.body.removeChild(element);
                URL.revokeObjectURL(objectURL);
                useToast1.success("下载成功");
            } else {
                useToast1.error(val1.data.message || "获取下载链接失败");
            }
        } catch  {
            useToast1.error("下载失败，请稍后重试");
        } finally{
            refVal12.value = false;
            refVal13.value = "";
        }
    }
}
</script>

<template>
  <div class="page">
    {{ PageHeader }}{{ PageBreadcrumb }}
    <main class="page-content">
      <div class="container">
        <h1 class="page-title">歌曲下载</h1>
        <p class="page-desc">搜索并下载歌曲，支持多种音质选择</p>
        <div class="search-section">
          <div class="search-box">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
            <input type="text" placeholder="搜索歌曲名或歌手" @input="onInput" v-model="refVal" />
            <button v-if="refVal" class="clear-btn" @click='refVal = ""; refVal4 = []; refVal3 = false'>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
          </div>
        </div>
        {{ withSlots }}
      </div>
    </main>
    {{ PageFooter }}{{ mathHelper_zb1 }}
  </div>
</template>

<style scoped src="@/styles/pages/MusicDownloadPage.css"></style>
