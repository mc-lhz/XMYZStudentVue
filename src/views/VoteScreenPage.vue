<script>
/**
 * VoteScreenPage —— 逆向还原组件
 * 来源 chunk: VoteScreenPage-B-LWpR1x.js
 * 路由: /vote/screen   name=debate-vote-screen   层级=1   需登录=否
 * 职责: 辩论赛投屏二维码
 * 说明: 保留原编译后的 render 函数（真实 Vue3 运行时 API 调用）。
 *       转写为 template 风险极高且无法保证与原始 DOM/动画 100% 一致，
 *       故按还原规范保留 render 并标注；setup 业务逻辑为原产物逐句还原。
 */
/*!
 * 页面模块：辩论赛投屏二维码（VoteScreenPage-B）
 * 路由：/vote/screen   name=debate-vote-screen   层级=1   需登录=否
 * 功能：公开的「辩论赛投屏二维码」页面，承载该业务模块的视图与交互逻辑。
 * 来源：assets/VoteScreenPage-B-LWpR1x.js    站点：https://xmyzstudent.com/    日期：2026-07-21
 */
/* 导入：应用入口模块 —— Vue 运行时渲染辅助 / 全局状态(useUserStore) / 路由(useRouter) / Toast(useToast) 等 */
import { defineComponent, computed, useRoute, ref, watch, onMounted, onBeforeUnmount, createElementBlock, createCommentVNode, createElementVNode, toDisplayString, Fragment, normalizeClass, unref, createTextVNode, openBlock, applyScopeId } from "@/shared/runtime";
/* 导入：本地模块 browser（站点内功能模块） */
import { mathHelper_zb5 } from "@/utils/browser";
/* 导入：本地模块 debate（站点内功能模块） */
import { getDebateRound } from "@/api/debate";
/* 导入：本地模块 useDebateSocket（站点内功能模块） */
import { createDebateSocket } from "@/composables/useDebateSocket";
/* 模板属性配置：screen-root */
/* 模板属性配置：placeholder */
/* 模板属性配置：head */
/* 模板属性配置：sides */
/* 模板属性配置：side */
/* 模板属性配置：side */
/* 模板属性配置：qr-stage */
/* 模板属性配置：countdown-wrap */
/* 模板属性配置：countdown-label */
/* 模板属性配置：countdown-label pending */
/* 模板属性配置：countdown-big pending */
const VoteScreenPageConfig = {
    class: "screen-root"
  },
  local_zbb0 = {
    key: 0,
    class: "placeholder"
  },
  local_zbb1 = {
    key: 1,
    class: "placeholder error"
  },
  local_zbb2 = {
    class: "head"
  },
  local_zbb3 = {
    class: "topic"
  },
  local_zbb4 = {
    class: "sides"
  },
  local_zbb5 = {
    class: "side"
  },
  local_zbb6 = {
    class: "side"
  },
  local_zbb7 = {
    key: 0,
    class: "qr-stage"
  },
  local_zbb8 = {
    class: "countdown-wrap"
  },
  local_zbb9 = {
    key: 0,
    class: "countdown-label"
  },
  VoteScreenPageConfig_2 = {
    key: 1,
    class: "countdown-label pending"
  },
  VoteScreenPageConfig_3 = {
    key: 3,
    class: "countdown-big pending"
  },
  voteTallyProps = {
    key: 4,
    class: "vote-tally"
  },
  qrAreaProps = {
    class: "qr-area"
  },
  srcProps = ["src"],
  endedStageProps = {
    key: 1,
    class: "ended-stage"
  },
  le = defineComponent({
    __name: "VoteScreenPage",
    setup(seconds) {
      const route = useRoute(),
        computedState = computed(() => Number(route.query.round || 0)),
        roundItem = ref(null),
        isNumValue = ref(!0),
        message_2 = ref(""),
        srcFilter = ref(""),
        secondsLeft_2 = ref(null);
      let setIntervalResult = null,
        setIntervalResult_2 = null;
      const computedState_2 = computed(() => computedState.value ? `${window.location.origin}/vote?round=${computedState.value}` : ""),
        refVal6 = ref(null);
      watch(computedState, watchSource => refVal6.value = watchSource || null, {
        immediate: !0
      });
      const {
          result: debateSocketResponse
        } = createDebateSocket(refVal6),
        computedState_3 = computed(() => !roundItem.value || !roundItem.value.isActive && !roundItem.value.startedAt ? "pending" : !roundItem.value.isActive || roundItem.value.locked ? "ended" : "live");
      async function stopTimer() {
        if (!computedState.value) {
          message_2.value = "URL 缺少 round 参数", isNumValue.value = !1;
          return;
        }
        try {
          const debateRound = await getDebateRound(computedState.value);
          debateRound.data.code === 200 && debateRound.data.data ? (roundItem.value = debateRound.data.data, secondsLeft_2.value = roundItem.value.secondsLeft, roundItem.value.startedAt && roundItem.value.isActive && !roundItem.value.locked ? stopTimer_2() : setIntervalResult_2 && clearInterval(setIntervalResult_2)) : message_2.value = debateRound.data.message || "场次不存在";
        } catch (value) {
          message_2.value = value?.message || "加载失败";
        } finally {
          isNumValue.value = !1;
        }
      }
      function stopTimer_2() {
        setIntervalResult_2 && clearInterval(setIntervalResult_2), setIntervalResult_2 = setInterval(() => {
          secondsLeft_2.value !== null && (secondsLeft_2.value = Math.max(0, secondsLeft_2.value - 1), secondsLeft_2.value === 0 && roundItem.value && (roundItem.value.locked = !0, setIntervalResult_2 && clearInterval(setIntervalResult_2)));
        }, 1e3);
      }
      async function helperFn2() {
        if (computedState_2.value) try {
          srcFilter.value = await mathHelper_zb5.toDataURL(computedState_2.value, {
            width: 900,
            margin: 1,
            errorCorrectionLevel: "M",
            color: {
              dark: "#111827",
              light: "#ffffff"
            }
          });
        } catch (value_2) {
          console.error("QR generation failed", value_2);
        }
      }
      function formatTime(seconds_2) {
        if (seconds_2 === null) return "--:--";
        const roundedValue = Math.floor(seconds_2 / 60),
          localValue_6 = seconds_2 % 60;
        return `${String(roundedValue).padStart(2, "0")}:${String(localValue_6).padStart(2, "0")}`;
      }
      function onClick_2() {
        document.fullscreenElement ? document.exitFullscreen?.() : document.documentElement.requestFullscreen?.();
      }
      return onMounted(async () => {
        await stopTimer(), await helperFn2(), setIntervalResult = setInterval(stopTimer, 5e3);
      }), onBeforeUnmount(() => {
        setIntervalResult && clearInterval(setIntervalResult), setIntervalResult_2 && clearInterval(setIntervalResult_2);
      }), /* 渲染函数：构建组件模板 DOM 结构 */(renderContext, renderCache) => (openBlock(), createElementBlock("div", VoteScreenPageConfig, [isNumValue.value ? (openBlock(), createElementBlock("div", local_zbb0, [...(renderCache[0] || (renderCache[0] = [createElementVNode("div", {
        class: "spinner"
      }, null, -1), createElementVNode("div", null, "加载中…", -1)]))])) : message_2.value ? (openBlock(), createElementBlock("div", local_zbb1, toDisplayString(message_2.value), 1)) : roundItem.value ? (openBlock(), createElementBlock(Fragment, {
        key: 2
      }, [createElementVNode("header", local_zbb2, [createElementVNode("div", local_zbb3, toDisplayString(roundItem.value.topic), 1), createElementVNode("div", local_zbb4, [createElementVNode("span", local_zbb5, toDisplayString(roundItem.value.sideAName), 1), renderCache[1] || (renderCache[1] = createElementVNode("span", {
        class: "vs"
      }, "VS", -1)), createElementVNode("span", local_zbb6, toDisplayString(roundItem.value.sideBName), 1)]), createElementVNode("button", {
        class: "fs-btn",
        onClick: onClick_2,
        title: "全屏"
      }, [...(renderCache[2] || (renderCache[2] = [createElementVNode("svg", {
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        "stroke-width": "2"
      }, [createElementVNode("path", {
        d: "M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3"
      })], -1)]))])]), computedState_3.value !== "ended" ? (openBlock(), createElementBlock("main", local_zbb7, [createElementVNode("div", local_zbb8, [computedState_3.value === "live" ? (openBlock(), createElementBlock("div", local_zbb9, "距离投票结束还有")) : (openBlock(), createElementBlock("div", VoteScreenPageConfig_2, "等待主持人开启")), computedState_3.value === "live" ? (openBlock(), createElementBlock("div", {
        key: 2,
        class: normalizeClass(["countdown-big", {
          urgent: (secondsLeft_2.value ?? 0) < 60
        }])
      }, toDisplayString(formatTime(secondsLeft_2.value)), 3)) : (openBlock(), createElementBlock("div", VoteScreenPageConfig_3, "--:--")), unref(debateSocketResponse) && unref(debateSocketResponse).totalVotes > 0 ? (openBlock(), createElementBlock("div", voteTallyProps, [renderCache[3] || (renderCache[3] = createTextVNode(" 已投 ", -1)), createElementVNode("b", null, toDisplayString(unref(debateSocketResponse).totalVotes), 1), renderCache[4] || (renderCache[4] = createTextVNode(" 票 ", -1))])) : createCommentVNode("", !0)]), createElementVNode("div", qrAreaProps, [srcFilter.value ? (openBlock(), createElementBlock("img", {
        key: 0,
        src: srcFilter.value,
        alt: "投票二维码",
        class: "qr-img"
      }, null, 8, srcProps)) : createCommentVNode("", !0), renderCache[5] || (renderCache[5] = createElementVNode("div", {
        class: "scan-title"
      }, "微信扫一扫参与投票", -1))])])) : (openBlock(), createElementBlock("main", endedStageProps, [...(renderCache[6] || (renderCache[6] = [createElementVNode("div", {
        class: "ended-title"
      }, "本场投票已结束", -1), createElementVNode("div", {
        class: "ended-sub"
      }, "感谢参与", -1)]))]))], 64)) : createCommentVNode("", !0)]));
    }
  }),
  de = applyScopeId(le, [["__scopeId", "data-v-27dced3a"]]);

export { de }
export default de
</script>
