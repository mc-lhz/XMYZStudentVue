<script>
/**
 * MusicPlayer —— 逆向还原组件
 * 来源 chunk: MusicPlayer-D-g6rRZK.js
 * 职责: MusicPlayer-D
 * 说明: 保留原编译后的 render 函数（真实 Vue3 运行时 API 调用）。
 *       转写为 template 风险极高且无法保证与原始 DOM/动画 100% 一致，
 *       故按还原规范保留 render 并标注；setup 业务逻辑为原产物逐句还原。
 */
/*!
 * 模块：MusicPlayer-D（MusicPlayer-D-g6rRZK.js）
 * 角色：站点内的功能模块，参与前端业务组装。
 * 来源：assets/MusicPlayer-D-g6rRZK.js    站点：https://xmyzstudent.com/    日期：2026-07-21
 */
/* 导入：应用入口模块 —— Vue 运行时渲染辅助 / 全局状态(useUserStore) / 路由(useRouter) / Toast(useToast) 等 */
import { defineComponent, ref, computed, watch, onUnmounted, createElementBlock, Fragment, createCommentVNode, createVNode, Transition, withCtx, normalizeClass, createElementVNode, withModifiers, toDisplayString, resolveComponentLoose, openBlock, nextTick, useToast, applyScopeId } from "@/shared/runtime";
/* 导入：本地模块 campaign（站点内功能模块） */
import { getMusicUrl } from "@/api/campaign";
/* 模板属性配置：disc-wrapper */
const local_zb76 = ["src"],
  local_zb77 = {
    class: "disc-wrapper"
  },
  local_zb78 = ["src", "alt"],
  loadingIconProps = {
    key: 0,
    class: "loading-icon",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    "stroke-width": "2"
  },
  staticProps1 = {
    key: 1,
    viewBox: "0 0 24 24",
    fill: "currentColor"
  },
  staticProps2 = {
    key: 2,
    viewBox: "0 0 24 24",
    fill: "currentColor"
  },
  playerModalProps = {
    key: 0,
    class: "player-modal"
  },
  albumDiscContainerProps = {
    class: "album-disc-container"
  },
  srcaltProps = ["src", "alt"],
  songInfoProps = {
    class: "song-info"
  },
  songTitleProps = {
    class: "song-title"
  },
  songArtistProps = {
    class: "song-artist"
  },
  songAlbumProps = {
    class: "song-album"
  },
  progressSectionProps = {
    class: "progress-section"
  },
  timeDisplayProps = {
    class: "time-display"
  },
  controlSectionProps = {
    class: "control-section"
  },
  disabledProps = ["disabled"],
  loadingSpinnerProps = {
    key: 0,
    class: "loading-spinner"
  },
  staticProps1_2 = {
    key: 1,
    viewBox: "0 0 24 24",
    fill: "currentColor"
  },
  staticProps2_2 = {
    key: 2,
    viewBox: "0 0 24 24",
    fill: "currentColor"
  },
  pe = defineComponent({
    __name: "MusicPlayer",
    props: {
      music: {}
    },
    emits: ["close"],
    setup(music_2, {
      emit: event
    }) {
      const localValue = music_2,
        localValue_2 = event,
        useToast1 = useToast(),
        isNumValue = ref(!1),
        playingFilter = ref(!1),
        loadingFilter = ref(!1),
        srcFilter = ref(""),
        currentTime_2 = ref(0),
        duration_2 = ref(0),
        currentTime_3 = ref(null),
        computedState = computed(() => duration_2.value === 0 ? 0 : currentTime_2.value / duration_2.value * 100);
      function formatTime(seconds) {
        const roundedValue = Math.floor(seconds / 60),
          roundedValue_2 = Math.floor(seconds % 60);
        return `${roundedValue}:${roundedValue_2.toString().padStart(2, "0")}`;
      }
      async function loadData() {
        if (localValue.music) {
          loadingFilter.value = !0;
          try {
            const musicUrlResponse = await getMusicUrl(localValue.music.mid);
            musicUrlResponse.data.code === 200 && musicUrlResponse.data.data.url ? (srcFilter.value = musicUrlResponse.data.data.url.replace(/^http:\/\//, "https://"), await nextTick(), currentTime_3.value && currentTime_3.value.play().catch(() => {})) : useToast1.error("获取播放链接失败");
          } catch {
            useToast1.error("获取播放链接失败");
          } finally {
            loadingFilter.value = !1;
          }
        }
      }
      function onClick_2() {
        currentTime_3.value && (playingFilter.value ? currentTime_3.value.pause() : currentTime_3.value.play());
      }
      function onPlay_2() {
        playingFilter.value = !0;
      }
      function onPause_2() {
        playingFilter.value = !1;
      }
      function onTimeupdate_2() {
        currentTime_3.value && (currentTime_2.value = currentTime_3.value.currentTime);
      }
      function onLoadedmetadata_2() {
        currentTime_3.value && (duration_2.value = currentTime_3.value.duration);
      }
      function onEnded_2() {
        playingFilter.value = !1, currentTime_2.value = 0;
      }
      function onCanplay_2() {
        currentTime_3.value && !playingFilter.value && currentTime_3.value.play().catch(() => {});
      }
      function updatePopoverPosition(currentTarget_2) {
        if (!currentTime_3.value || duration_2.value === 0) return;
        const boundingClientRect = currentTarget_2.currentTarget.getBoundingClientRect(),
          localValue_6 = (currentTarget_2.clientX - boundingClientRect.left) / boundingClientRect.width;
        currentTime_3.value.currentTime = localValue_6 * duration_2.value;
      }
      function onClick_3() {
        currentTime_3.value && currentTime_3.value.pause(), isNumValue.value = !1, localValue_2("close");
      }
      function onClick_4() {
        isNumValue.value = !0;
      }
      function helperFn13() {
        isNumValue.value = !1;
      }
      return watch(() => localValue.music, watchSource => {
        watchSource && (currentTime_2.value = 0, duration_2.value = 0, playingFilter.value = !1, srcFilter.value = "", loadData());
      }, {
        immediate: !0
      }), onUnmounted(() => {
        currentTime_3.value && currentTime_3.value.pause();
      }), /* 渲染函数：构建组件模板 DOM 结构 */(renderContext, renderCache) => (openBlock(), createElementBlock(Fragment, null, [music_2.music ? (openBlock(), createElementBlock("audio", {
        key: 0,
        ref_key: "audioRef",
        ref: currentTime_3,
        src: srcFilter.value,
        onPlay: onPlay_2,
        onPause: onPause_2,
        onTimeupdate: onTimeupdate_2,
        onLoadedmetadata: onLoadedmetadata_2,
        onEnded: onEnded_2,
        onCanplay: onCanplay_2
      }, null, 40, local_zb76)) : createCommentVNode("", !0), createVNode(Transition, {
        name: "disc-pop"
      }, {
        default: withCtx(() => [music_2.music ? (openBlock(), createElementBlock("div", {
          key: 0,
          class: normalizeClass(["floating-disc", {
            playing: playingFilter.value
          }]),
          onClick: onClick_4
        }, [createElementVNode("div", local_zb77, [createElementVNode("img", {
          src: music_2.music.cover,
          alt: music_2.music.title,
          class: "disc-cover"
        }, null, 8, local_zb78), renderCache[0] || (renderCache[0] = createElementVNode("div", {
          class: "disc-center"
        }, null, -1))]), createElementVNode("button", {
          class: "disc-control",
          onClick: withModifiers(onClick_2, ["stop"])
        }, [loadingFilter.value ? (openBlock(), createElementBlock("svg", loadingIconProps, [...(renderCache[1] || (renderCache[1] = [createElementVNode("circle", {
          cx: "12",
          cy: "12",
          r: "10",
          "stroke-dasharray": "60",
          "stroke-linecap": "round"
        }, null, -1)]))])) : playingFilter.value ? (openBlock(), createElementBlock("svg", staticProps1, [...(renderCache[2] || (renderCache[2] = [createElementVNode("rect", {
          x: "6",
          y: "4",
          width: "4",
          height: "16",
          rx: "1"
        }, null, -1), createElementVNode("rect", {
          x: "14",
          y: "4",
          width: "4",
          height: "16",
          rx: "1"
        }, null, -1)]))])) : (openBlock(), createElementBlock("svg", staticProps2, [...(renderCache[3] || (renderCache[3] = [createElementVNode("polygon", {
          points: "5 3 19 12 5 21 5 3"
        }, null, -1)]))]))])], 2)) : createCommentVNode("", !0)]),
        _: 1
      }), createVNode(Transition, {
        name: "modal-fade"
      }, {
        default: withCtx(() => [music_2.music && isNumValue.value ? (openBlock(), createElementBlock("div", {
          key: 0,
          class: "player-modal-overlay",
          onClick: withModifiers(helperFn13, ["self"])
        }, [createVNode(Transition, {
          name: "modal-slide",
          appear: ""
        }, {
          default: withCtx(() => [isNumValue.value ? (openBlock(), createElementBlock("div", playerModalProps, [renderCache[10] || (renderCache[10] = createElementVNode("div", {
            class: "modal-handle"
          }, null, -1)), createElementVNode("div", {
            class: "modal-header"
          }, [renderCache[5] || (renderCache[5] = createElementVNode("span", {
            class: "modal-title"
          }, "正在播放", -1)), createElementVNode("button", {
            class: "close-btn",
            onClick: onClick_3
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
          })], -1)]))])]), createElementVNode("div", albumDiscContainerProps, [createElementVNode("div", {
            class: normalizeClass(["album-disc", {
              playing: playingFilter.value
            }])
          }, [createElementVNode("img", {
            src: music_2.music.cover,
            alt: music_2.music.title,
            class: "album-cover"
          }, null, 8, srcaltProps), renderCache[6] || (renderCache[6] = createElementVNode("div", {
            class: "album-center"
          }, null, -1))], 2)]), createElementVNode("div", songInfoProps, [createElementVNode("h2", songTitleProps, toDisplayString(music_2.music.title), 1), createElementVNode("p", songArtistProps, toDisplayString(music_2.music.singer), 1), createElementVNode("p", songAlbumProps, toDisplayString(music_2.music.album), 1)]), createElementVNode("div", progressSectionProps, [createElementVNode("div", {
            class: "progress-bar",
            onClick: updatePopoverPosition
          }, [renderCache[7] || (renderCache[7] = createElementVNode("div", {
            class: "progress-bg"
          }, null, -1)), createElementVNode("div", {
            class: "progress-fill",
            style: resolveComponentLoose({
              width: `${computedState.value}%`
            })
          }, null, 4), createElementVNode("div", {
            class: "progress-thumb",
            style: resolveComponentLoose({
              left: `${computedState.value}%`
            })
          }, null, 4)]), createElementVNode("div", timeDisplayProps, [createElementVNode("span", null, toDisplayString(formatTime(currentTime_2.value)), 1), createElementVNode("span", null, toDisplayString(formatTime(duration_2.value)), 1)])]), createElementVNode("div", controlSectionProps, [createElementVNode("button", {
            class: normalizeClass(["main-play-btn", {
              loading: loadingFilter.value
            }]),
            disabled: loadingFilter.value || !srcFilter.value,
            onClick: onClick_2
          }, [loadingFilter.value ? (openBlock(), createElementBlock("div", loadingSpinnerProps)) : playingFilter.value ? (openBlock(), createElementBlock("svg", staticProps1_2, [...(renderCache[8] || (renderCache[8] = [createElementVNode("rect", {
            x: "6",
            y: "4",
            width: "4",
            height: "16",
            rx: "1"
          }, null, -1), createElementVNode("rect", {
            x: "14",
            y: "4",
            width: "4",
            height: "16",
            rx: "1"
          }, null, -1)]))])) : (openBlock(), createElementBlock("svg", staticProps2_2, [...(renderCache[9] || (renderCache[9] = [createElementVNode("polygon", {
            points: "5 3 19 12 5 21 5 3"
          }, null, -1)]))]))], 10, disabledProps)])])) : createCommentVNode("", !0)]),
          _: 1
        })])) : createCommentVNode("", !0)]),
        _: 1
      })], 64));
    }
  }),
  mathHelper_zb1 = applyScopeId(pe, [["__scopeId", "data-v-7172e2b6"]]);

export { mathHelper_zb1 }
export default mathHelper_zb1
</script>
