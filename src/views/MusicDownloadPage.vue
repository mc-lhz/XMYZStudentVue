<script>
/**
 * MusicDownloadPage —— 逆向还原组件
 * 来源 chunk: MusicDownloadPage-BtuHNt6X.js
 * 路由: /admin/music-download   name=admin-music-download   层级=2   需登录=是
 * 职责: 歌曲下载
 * 说明: 保留原编译后的 render 函数（真实 Vue3 运行时 API 调用）。
 *       转写为 template 风险极高且无法保证与原始 DOM/动画 100% 一致，
 *       故按还原规范保留 render 并标注；setup 业务逻辑为原产物逐句还原。
 */
/*!
 * 页面模块：歌曲下载（MusicDownloadPage）
 * 路由：/admin/music-download   name=admin-music-download   层级=2   需登录=是
 * 功能：登录后的「歌曲下载」页面，承载该业务模块的视图与交互逻辑。
 * 来源：assets/MusicDownloadPage-BtuHNt6X.js    站点：https://xmyzstudent.com/    日期：2026-07-21
 */
/* 导入：应用入口模块 —— Vue 运行时渲染辅助 / 全局状态(useUserStore) / 路由(useRouter) / Toast(useToast) 等 */
import { defineComponent, useUserStore, ref, onMounted, useToast, useRouter, createElementBlock, createVNode, createElementVNode, withDirectives, createCommentVNode, vModelText, withCtx, Transition, http, createTextVNode, toDisplayString, deepDirectiveOptions, Fragment, renderList, normalizeClass, directiveCreated, openBlock, applyScopeId } from "@/shared/runtime";
/* 导入：本地模块 campaign（站点内功能模块） */
import { searchMusic as searchMusic, getMusicDetail as getMusicDetail, getMusicUrl as getMusicUrl } from "@/api/campaign";
/* 导入：通用组件 —— 页面公共头部组件 */
import { PageHeader } from "@/components/PageHeader.vue";
/* 导入：通用组件 —— 页面公共底部组件 */
import { PageFooter } from "@/components/PageFooter.vue";
/* 导入：通用组件 —— 面包屑导航组件 */
import { PageBreadcrumb } from "@/components/PageBreadcrumb.vue";
/* 导入：本地模块 MusicPlayer-D（站点内功能模块） */
import { mathHelper_zb1 as mathHelper_zb1 } from "@/components/MusicPlayer.vue";
const pageProps = {
    class: "page"
  },
  pageContentProps = {
    class: "page-content"
  },
  containerProps = {
    class: "container"
  },
  searchSectionProps = {
    class: "search-section"
  },
  searchBoxProps = {
    class: "search-box"
  },
  detailSectionProps = {
    key: "detail",
    class: "detail-section"
  },
  detailLoadingProps = {
    key: 0,
    class: "detail-loading"
  },
  selectedDetailProps = {
    key: 1,
    class: "selected-detail"
  },
  musicDetailCardProps = {
    class: "music-detail-card"
  },
  srcaltProps = ["src", "alt"],
  detailInfoProps = {
    class: "detail-info"
  },
  detailTitleProps = {
    class: "detail-title"
  },
  detailSingerProps = {
    class: "detail-singer"
  },
  detailMetaProps = {
    class: "detail-meta"
  },
  qualitySectionProps = {
    class: "quality-section"
  },
  qualitySelectWrapperProps = {
    class: "quality-select-wrapper"
  },
  valueProps = ["value"],
  qualityGridProps = {
    class: "quality-grid"
  },
  valueProps_2 = ["value"],
  qualityContentProps = {
    class: "quality-content"
  },
  qualityNameProps = {
    class: "quality-name"
  },
  qualityTagProps = {
    class: "quality-tag"
  },
  disabledProps = ["disabled"],
  downloadOverlayProps = {
    key: 0,
    class: "download-overlay"
  },
  downloadOverlayContentProps = {
    class: "download-overlay-content"
  },
  downloadStatusTextProps = {
    class: "download-status-text"
  },
  searchResultsProps = {
    key: "search",
    class: "search-results"
  },
  searchLoadingProps = {
    key: 0,
    class: "search-loading"
  },
  searchHintProps = {
    key: 1,
    class: "search-hint"
  },
  searchEmptyProps = {
    key: 2,
    class: "search-empty"
  },
  resultsListProps = {
    key: 3,
    class: "results-list"
  },
  clickProps = ["onClick"],
  musicDetailsProps = {
    class: "music-details"
  },
  musicTitleProps = {
    class: "music-title"
  },
  musicSubtitleProps = {
    key: 0,
    class: "music-subtitle"
  },
  musicArtistProps = {
    class: "music-artist"
  },
  Je = defineComponent({
    __name: "MusicDownloadPage",
    setup(item_2) {
      const useRouter1 = useRouter(),
        useUserStore1 = useUserStore(),
        useToast1 = useToast(),
        refVal = ref(""),
        isNumValue = ref(!1),
        isNumValue_2 = ref(!1),
        refVal4 = ref([]),
        setTimeoutResult = ref(null),
        refVal6 = ref(null),
        entry = ref(null),
        isNumValue_3 = ref(!1),
        musicFilter = ref(null),
        refVal10 = ref([]),
        refVal11 = ref(8),
        disabledFilter = ref(!1),
        refVal13 = ref("");
      function onInput_2() {
        if (setTimeoutResult.value && clearTimeout(setTimeoutResult.value), !refVal.value.trim()) {
          refVal4.value = [], isNumValue_2.value = !1;
          return;
        }
        isNumValue.value = !0, isNumValue_2.value = !0, setTimeoutResult.value = setTimeout(() => {
          loadData();
        }, 500);
      }
      async function loadData() {
        if (refVal.value.trim()) {
          isNumValue.value = !0;
          try {
            const musicResponse = await searchMusic(refVal.value.trim(), 1, 50);
            if (musicResponse.data.code === 200) {
              const {
                data: data
              } = musicResponse.data.data;
              refVal4.value = data;
            } else useToast1.error(musicResponse.data.message || "搜索失败");
          } catch {
            useToast1.error("搜索失败");
          } finally {
            isNumValue.value = !1;
          }
        }
      }
      async function loadData_2(mid_2) {
        refVal6.value = mid_2, isNumValue_3.value = !0;
        try {
          const musicDetailResponse = await getMusicDetail(mid_2.mid || mid_2.id);
          musicDetailResponse.data.code === 200 ? entry.value = musicDetailResponse.data.data : (useToast1.error("获取歌曲详情失败"), refVal6.value = null);
        } catch {
          useToast1.error("获取歌曲详情失败"), refVal6.value = null;
        } finally {
          isNumValue_3.value = !1;
        }
      }
      function onClick_2() {
        refVal6.value = null, entry.value = null;
      }
      function onClick_3() {
        entry.value && (musicFilter.value = entry.value);
      }
      function onClose_2() {
        musicFilter.value = null;
      }
      async function onClick_4() {
        if (entry.value) {
          disabledFilter.value = !0, refVal13.value = "正在获取下载链接...";
          try {
            const musicUrlResponse = await getMusicUrl(entry.value.mid, refVal11.value);
            if (musicUrlResponse.data.code === 200 && musicUrlResponse.data.data.url) {
              const localValue_5 = musicUrlResponse.data.data.url.replace(/^http:\/\//, "https://"),
                staticText = refVal10.value.find(item => item.id === refVal11.value)?.name || "",
                text = `${entry.value.singer} - ${entry.value.title} (${staticText})`;
              refVal13.value = "正在下载文件...";
              const fetchResponse = await fetch(localValue_5);
              if (!fetchResponse.ok) throw new Error("下载失败");
              const localValue_8 = await fetchResponse.blob();
              refVal13.value = "正在保存...";
              const conditionResponse = checkCondition(localValue_5) || checkCondition_2(localValue_8.type) || "mp3",
                objectURL = URL.createObjectURL(localValue_8),
                element = document.createElement("a");
              element.href = objectURL, element.download = `${text}.${conditionResponse}`, document.body.appendChild(element), element.click(), document.body.removeChild(element), URL.revokeObjectURL(objectURL), useToast1.success("下载成功");
            } else useToast1.error(musicUrlResponse.data.message || "获取下载链接失败");
          } catch {
            useToast1.error("下载失败，请稍后重试");
          } finally {
            disabledFilter.value = !1, refVal13.value = "";
          }
        }
      }
      function checkCondition(input_3) {
        const localValue_10 = input_3.match(/\.(\w+)(?:\?|$)/);
        if (localValue_10 && localValue_10[1]) {
          const normalizedText = localValue_10[1].toLowerCase();
          if (["mp3", "flac", "m4a", "ogg", "ape", "mp4", "wav"].includes(normalizedText)) return normalizedText;
        }
        return null;
      }
      function checkCondition_2(input_4) {
        return {
          "audio/mpeg": "mp3",
          "audio/mp3": "mp3",
          "audio/flac": "flac",
          "audio/ogg": "ogg",
          "audio/mp4": "m4a",
          "audio/x-m4a": "m4a",
          "audio/ape": "ape"
        }[input_4] || null;
      }
      async function loadData_3() {
        try {
          const getResponse = await http.get("/qqmusic/qualities");
          getResponse.data.code === 200 && (refVal10.value = getResponse.data.data);
        } catch {
          refVal10.value = [{
            id: 0,
            name: "试听",
            description: "音乐试听"
          }, {
            id: 7,
            name: "128mp3",
            description: "标准音质"
          }, {
            id: 8,
            name: "320mp3",
            description: "HQ高音质"
          }, {
            id: 10,
            name: "无损",
            description: "SQ无损音质"
          }];
        }
      }
      return onMounted(async () => {
        if (!useUserStore1.isLoggedIn || !useUserStore1.canManageCampaigns) {
          useToast1.error("无权访问此页面"), useRouter1.push("/");
          return;
        }
        await loadData_3();
      }), /* 渲染函数：构建组件模板 DOM 结构 */(item_3, renderCache) => (openBlock(), createElementBlock("div", pageProps, [createVNode(PageHeader), createVNode(PageBreadcrumb), createElementVNode("main", pageContentProps, [createElementVNode("div", containerProps, [renderCache[21] || (renderCache[21] = createElementVNode("h1", {
        class: "page-title"
      }, "歌曲下载", -1)), renderCache[22] || (renderCache[22] = createElementVNode("p", {
        class: "page-desc"
      }, "搜索并下载歌曲，支持多种音质选择", -1)), createElementVNode("div", searchSectionProps, [createElementVNode("div", searchBoxProps, [renderCache[5] || (renderCache[5] = createElementVNode("svg", {
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        "stroke-width": "2"
      }, [createElementVNode("circle", {
        cx: "11",
        cy: "11",
        r: "8"
      }), createElementVNode("line", {
        x1: "21",
        y1: "21",
        x2: "16.65",
        y2: "16.65"
      })], -1)), withDirectives(createElementVNode("input", {
        "onUpdate:modelValue": renderCache[0] || (renderCache[0] = input_5 => refVal.value = input_5),
        type: "text",
        placeholder: "搜索歌曲名或歌手",
        onInput: onInput_2
      }, null, 544), [[vModelText, refVal.value]]), refVal.value ? (openBlock(), createElementBlock("button", {
        key: 0,
        class: "clear-btn",
        onClick: renderCache[1] || (renderCache[1] = input_6 => {
          refVal.value = "", refVal4.value = [], isNumValue_2.value = !1;
        })
      }, [...(renderCache[4] || (renderCache[4] = [createElementVNode("svg", {
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        "stroke-width": "2"
      }, [createElementVNode("line", {
        x1: "18",
        y1: "6",
        x2: "6",
        y2: "18"
      }), createElementVNode("line", {
        x1: "6",
        y1: "6",
        x2: "18",
        y2: "18"
      })], -1)]))])) : createCommentVNode("", !0)])]), createVNode(Transition, {
        name: "fade",
        mode: "out-in"
      }, {
        default: withCtx(() => [refVal6.value ? (openBlock(), createElementBlock("div", detailSectionProps, [createElementVNode("button", {
          class: "back-btn",
          onClick: onClick_2
        }, [...(renderCache[6] || (renderCache[6] = [createElementVNode("svg", {
          viewBox: "0 0 24 24",
          fill: "none",
          stroke: "currentColor",
          "stroke-width": "2"
        }, [createElementVNode("polyline", {
          points: "15 18 9 12 15 6"
        })], -1), createTextVNode(" 返回搜索 ", -1)]))]), isNumValue_3.value ? (openBlock(), createElementBlock("div", detailLoadingProps, [...(renderCache[7] || (renderCache[7] = [createElementVNode("div", {
          class: "loading-spinner-sm"
        }, null, -1), createElementVNode("span", null, "加载中...", -1)]))])) : entry.value ? (openBlock(), createElementBlock("div", selectedDetailProps, [createElementVNode("div", musicDetailCardProps, [createElementVNode("img", {
          src: entry.value.cover,
          alt: entry.value.title,
          class: "detail-cover"
        }, null, 8, srcaltProps), createElementVNode("div", detailInfoProps, [createElementVNode("h3", detailTitleProps, toDisplayString(entry.value.title), 1), createElementVNode("p", detailSingerProps, toDisplayString(entry.value.singer), 1), createElementVNode("div", detailMetaProps, [createElementVNode("span", null, toDisplayString(entry.value.album), 1), renderCache[8] || (renderCache[8] = createElementVNode("span", null, "·", -1)), createElementVNode("span", null, toDisplayString(entry.value.interval), 1)])]), createElementVNode("button", {
          class: "play-btn",
          onClick: onClick_3,
          title: "播放试听"
        }, [...(renderCache[9] || (renderCache[9] = [createElementVNode("svg", {
          viewBox: "0 0 24 24",
          fill: "currentColor"
        }, [createElementVNode("polygon", {
          points: "5 3 19 12 5 21 5 3"
        })], -1)]))])]), createElementVNode("div", qualitySectionProps, [renderCache[12] || (renderCache[12] = createElementVNode("h4", {
          class: "section-label"
        }, "选择音质", -1)), createElementVNode("div", qualitySelectWrapperProps, [withDirectives(createElementVNode("select", {
          "onUpdate:modelValue": renderCache[2] || (renderCache[2] = input_7 => refVal11.value = input_7),
          class: "quality-select"
        }, [(openBlock(!0), createElementBlock(Fragment, null, renderList(refVal10.value, description_2 => (openBlock(), createElementBlock("option", {
          key: description_2.id,
          value: description_2.id
        }, toDisplayString(description_2.description) + " (" + toDisplayString(description_2.name) + ") ", 9, valueProps))), 128))], 512), [[deepDirectiveOptions, refVal11.value]]), renderCache[10] || (renderCache[10] = createElementVNode("svg", {
          class: "quality-select-arrow",
          viewBox: "0 0 24 24",
          fill: "none",
          stroke: "currentColor",
          "stroke-width": "2"
        }, [createElementVNode("polyline", {
          points: "6 9 12 15 18 9"
        })], -1))]), createElementVNode("div", qualityGridProps, [(openBlock(!0), createElementBlock(Fragment, null, renderList(refVal10.value, description_3 => (openBlock(), createElementBlock("label", {
          key: description_3.id,
          class: normalizeClass(["quality-item", {
            selected: refVal11.value === description_3.id
          }])
        }, [withDirectives(createElementVNode("input", {
          type: "radio",
          value: description_3.id,
          "onUpdate:modelValue": renderCache[3] || (renderCache[3] = input_8 => refVal11.value = input_8)
        }, null, 8, valueProps_2), [[directiveCreated, refVal11.value]]), createElementVNode("div", qualityContentProps, [createElementVNode("span", qualityNameProps, toDisplayString(description_3.description), 1), createElementVNode("span", qualityTagProps, toDisplayString(description_3.name), 1)]), renderCache[11] || (renderCache[11] = createElementVNode("div", {
          class: "quality-check"
        }, [createElementVNode("svg", {
          viewBox: "0 0 24 24",
          fill: "none",
          stroke: "currentColor",
          "stroke-width": "3"
        }, [createElementVNode("polyline", {
          points: "20 6 9 17 4 12"
        })])], -1))], 2))), 128))])]), createElementVNode("button", {
          class: "download-btn",
          disabled: disabledFilter.value,
          onClick: onClick_4
        }, [...(renderCache[13] || (renderCache[13] = [createElementVNode("svg", {
          viewBox: "0 0 24 24",
          fill: "none",
          stroke: "currentColor",
          "stroke-width": "2"
        }, [createElementVNode("path", {
          d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"
        }), createElementVNode("polyline", {
          points: "7 10 12 15 17 10"
        }), createElementVNode("line", {
          x1: "12",
          y1: "15",
          x2: "12",
          y2: "3"
        })], -1), createTextVNode(" 下载歌曲 ", -1)]))], 8, disabledProps), createVNode(Transition, {
          name: "fade"
        }, {
          default: withCtx(() => [disabledFilter.value ? (openBlock(), createElementBlock("div", downloadOverlayProps, [createElementVNode("div", downloadOverlayContentProps, [renderCache[14] || (renderCache[14] = createElementVNode("div", {
            class: "download-spinner"
          }, null, -1)), createElementVNode("p", downloadStatusTextProps, toDisplayString(refVal13.value), 1), renderCache[15] || (renderCache[15] = createElementVNode("p", {
            class: "download-status-hint"
          }, "请勿离开页面", -1))])])) : createCommentVNode("", !0)]),
          _: 1
        })])) : createCommentVNode("", !0)])) : (openBlock(), createElementBlock("div", searchResultsProps, [isNumValue.value ? (openBlock(), createElementBlock("div", searchLoadingProps, [...(renderCache[16] || (renderCache[16] = [createElementVNode("div", {
          class: "loading-spinner-sm"
        }, null, -1), createElementVNode("span", null, "搜索中...", -1)]))])) : refVal.value ? isNumValue_2.value && refVal4.value.length === 0 ? (openBlock(), createElementBlock("div", searchEmptyProps, [...(renderCache[18] || (renderCache[18] = [createElementVNode("p", null, "未找到相关歌曲", -1), createElementVNode("span", null, "换个关键词试试", -1)]))])) : refVal4.value.length > 0 ? (openBlock(), createElementBlock("div", resultsListProps, [(openBlock(!0), createElementBlock(Fragment, null, renderList(refVal4.value, entry_2 => (openBlock(), createElementBlock("div", {
          key: entry_2.mid || entry_2.id,
          class: "music-item",
          onClick: input_9 => loadData_2(entry_2)
        }, [renderCache[19] || (renderCache[19] = createElementVNode("div", {
          class: "music-icon"
        }, [createElementVNode("svg", {
          viewBox: "0 0 24 24",
          fill: "none",
          stroke: "currentColor",
          "stroke-width": "1.5"
        }, [createElementVNode("path", {
          d: "M9 18V5l12-2v13"
        }), createElementVNode("circle", {
          cx: "6",
          cy: "18",
          r: "3"
        }), createElementVNode("circle", {
          cx: "18",
          cy: "16",
          r: "3"
        })])], -1)), createElementVNode("div", musicDetailsProps, [createElementVNode("h4", musicTitleProps, [createTextVNode(toDisplayString(entry_2.title) + " ", 1), entry_2.subtitle ? (openBlock(), createElementBlock("span", musicSubtitleProps, toDisplayString(entry_2.subtitle), 1)) : createCommentVNode("", !0)]), createElementVNode("p", musicArtistProps, toDisplayString(entry_2.singer) + " · " + toDisplayString(entry_2.album), 1)]), renderCache[20] || (renderCache[20] = createElementVNode("svg", {
          class: "select-arrow",
          viewBox: "0 0 24 24",
          fill: "none",
          stroke: "currentColor",
          "stroke-width": "2"
        }, [createElementVNode("polyline", {
          points: "9 18 15 12 9 6"
        })], -1))], 8, clickProps))), 128))])) : createCommentVNode("", !0) : (openBlock(), createElementBlock("div", searchHintProps, [...(renderCache[17] || (renderCache[17] = [createElementVNode("svg", {
          viewBox: "0 0 24 24",
          fill: "none",
          stroke: "currentColor",
          "stroke-width": "1.5"
        }, [createElementVNode("circle", {
          cx: "11",
          cy: "11",
          r: "8"
        }), createElementVNode("line", {
          x1: "21",
          y1: "21",
          x2: "16.65",
          y2: "16.65"
        })], -1), createElementVNode("p", null, "输入歌曲名或歌手开始搜索", -1)]))]))]))]),
        _: 1
      })])]), createVNode(PageFooter), createVNode(mathHelper_zb1, {
        music: musicFilter.value,
        onClose: onClose_2
      }, null, 8, ["music"])]));
    }
  }),
  at = applyScopeId(Je, [["__scopeId", "data-v-9562a6d5"]]);

export { at }
export default at
</script>
