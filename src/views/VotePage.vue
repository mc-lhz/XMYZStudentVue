<script>
/**
 * VotePage —— 逆向还原组件
 * 来源 chunk: VotePage-CPzz36Ky.js
 * 路由: /vote   name=debate-vote   层级=1   需登录=否
 * 职责: 辩论赛投票
 * 说明: 保留原编译后的 render 函数（真实 Vue3 运行时 API 调用）。
 *       转写为 template 风险极高且无法保证与原始 DOM/动画 100% 一致，
 *       故按还原规范保留 render 并标注；setup 业务逻辑为原产物逐句还原。
 */
/*!
 * 页面模块：辩论赛投票（VotePage）
 * 路由：/vote   name=debate-vote   层级=1   需登录=否
 * 功能：公开的「辩论赛投票」页面，承载该业务模块的视图与交互逻辑。
 * 来源：assets/VotePage-CPzz36Ky.js    站点：https://xmyzstudent.com/    日期：2026-07-21
 */
/* 导入：应用入口模块 —— Vue 运行时渲染辅助 / 全局状态(useUserStore) / 路由(useRouter) / Toast(useToast) 等 */
import { defineComponent, ref, computed, onMounted, onBeforeUnmount, createElementBlock, createElementVNode, createTextVNode, toDisplayString, withModifiers, createCommentVNode, normalizeClass, withDirectives, directiveCreated, Fragment, renderList, useRoute, openBlock, applyScopeId } from "@/shared/runtime";
/* 导入：本地模块 debate（站点内功能模块） */
import { getDebateMe, getAdminDebateRounds_2, getDebateRound, getDebateActive, helper_zb17 } from "@/api/debate";
/* 模板属性配置：vote-container */
/* 模板属性配置：loading-wrap */
/* 模板属性配置：state warn */
/* 模板属性配置：state error */
/* 模板属性配置：state */
const VotePageConfig = {
    class: "vote-container"
  },
  VotePageConfig_2 = {
    key: 0,
    class: "loading-wrap"
  },
  VotePageConfig_3 = {
    key: 1,
    class: "state warn"
  },
  VotePageConfig_4 = {
    key: 2,
    class: "state error"
  },
  VotePageConfig_5 = {
    key: 3,
    class: "state"
  },
  stateProps = {
    key: 4,
    class: "state"
  },
  subProps = {
    class: "sub"
  },
  stateProps_2 = {
    key: 5,
    class: "state success"
  },
  subProps_2 = {
    class: "sub"
  },
  stateProps_3 = {
    key: 6,
    class: "state"
  },
  subProps_3 = {
    class: "sub"
  },
  headerProps = {
    class: "header"
  },
  topicProps = {
    class: "topic"
  },
  sectionProps = {
    class: "section"
  },
  sidePickProps = {
    class: "side-pick"
  },
  sideNameProps = {
    class: "side-name"
  },
  sideNameProps_2 = {
    class: "side-name"
  },
  sectionProps_2 = {
    class: "section"
  },
  debaterListProps = {
    class: "debater-list"
  },
  valueProps = ["value"],
  positionProps = {
    class: "position"
  },
  nameProps = {
    class: "name"
  },
  sectionProps_3 = {
    class: "section"
  },
  debaterListProps_2 = {
    class: "debater-list"
  },
  valueProps_2 = ["value"],
  positionProps_2 = {
    class: "position"
  },
  nameProps_2 = {
    class: "name"
  },
  disabledProps = ["disabled"],
  formErrorProps = {
    key: 1,
    class: "form-error"
  },
  Se = defineComponent({
    __name: "VotePage",
    setup(seconds) {
      const route = useRoute(),
        isNumValue = ref(!0),
        roundItem = ref(null),
        message_2 = ref(""),
        votedActive_2 = ref(!1),
        isNumValue_3 = ref(!1),
        message_3 = ref(""),
        secondsLeft_2 = ref(null);
      let setIntervalResult = null;
      const supportSideOptions = ref({
          supportSide: "",
          bestAId: null,
          bestBId: null
        }),
        computedState = computed(() => /MicroMessenger/i.test(navigator.userAgent)),
        computedState_2 = computed(() => !!roundItem.value && (roundItem.value.debatersA?.length ?? 0) <= 1 && (roundItem.value.debatersB?.length ?? 0) <= 1),
        computedState_3 = computed(() => !!supportSideOptions.value.supportSide && !!supportSideOptions.value.bestAId && !!supportSideOptions.value.bestBId);
      async function loadData() {
        if (isNumValue.value = !0, message_2.value = "", route.query.err) {
          message_2.value = String(route.query.err) === "oauth_failed" ? "微信登录失败，请重新扫码" : "会话已失效，请重新扫码", isNumValue.value = !1;
          return;
        }
        let invertedFlag = !1;
        try {
          const debateMeResponse = await getDebateMe();
          if (debateMeResponse.data.code !== 200) {
            message_2.value = debateMeResponse.data.message || "请求失败";
            return;
          }
          const data = debateMeResponse.data.data;
          if (!data.openid) {
            if (computedState.value) {
              const pathnameSum = window.location.pathname + window.location.search;
              invertedFlag = !0, window.location.replace(getAdminDebateRounds_2(pathnameSum));
              return;
            }
            return;
          }
          const round = route.query.round;
          let debateRoundDataData;
          if (round ? debateRoundDataData = (await getDebateRound(Number(round))).data.data : debateRoundDataData = (await getDebateActive()).data.data, roundItem.value = debateRoundDataData, roundItem.value && (secondsLeft_2.value = roundItem.value.secondsLeft, roundItem.value.startedAt && !roundItem.value.locked && stopTimer(), votedActive_2.value = data.votedActive && data.activeRoundId === roundItem.value.id, computedState_2.value)) {
            const localValue_9 = roundItem.value.debatersA?.[0],
              localValue_10 = roundItem.value.debatersB?.[0];
            localValue_9 && (supportSideOptions.value.bestAId = localValue_9.id), localValue_10 && (supportSideOptions.value.bestBId = localValue_10.id);
          }
        } catch (value) {
          message_2.value = value?.message || "加载失败";
        } finally {
          invertedFlag || (isNumValue.value = !1);
        }
      }
      function stopTimer() {
        setIntervalResult && clearInterval(setIntervalResult), setIntervalResult = setInterval(() => {
          secondsLeft_2.value !== null && (secondsLeft_2.value = Math.max(0, secondsLeft_2.value - 1), secondsLeft_2.value === 0 && roundItem.value && (roundItem.value.locked = !0, setIntervalResult && clearInterval(setIntervalResult)));
        }, 1e3);
      }
      function formatTime(seconds_2) {
        if (seconds_2 === null) return "--:--";
        const roundedValue = Math.floor(seconds_2 / 60),
          localValue_12 = seconds_2 % 60;
        return `${String(roundedValue).padStart(2, "0")}:${String(localValue_12).padStart(2, "0")}`;
      }
      async function loadData_2() {
        if (!(!roundItem.value || !computedState_3.value)) {
          isNumValue_3.value = !0, message_3.value = "";
          try {
            const localValue_13 = await helper_zb17({
              roundId: roundItem.value.id,
              supportSide: supportSideOptions.value.supportSide,
              bestAId: supportSideOptions.value.bestAId,
              bestBId: supportSideOptions.value.bestBId
            });
            localValue_13.data.code === 200 ? votedActive_2.value = !0 : message_3.value = localValue_13.data.message || "投票失败";
          } catch (value_2) {
            message_3.value = value_2?.message || "网络异常，请重试";
          } finally {
            isNumValue_3.value = !1;
          }
        }
      }
      function onClick_2() {
        window.location.href = "/vote";
      }
      return onMounted(loadData), onBeforeUnmount(() => {
        setIntervalResult && clearInterval(setIntervalResult);
      }), /* 渲染函数：构建组件模板 DOM 结构 */(item, renderCache) => (openBlock(), createElementBlock("div", VotePageConfig, [isNumValue.value ? (openBlock(), createElementBlock("div", VotePageConfig_2, [...(renderCache[4] || (renderCache[4] = [createElementVNode("div", {
        class: "spinner"
      }, null, -1), createElementVNode("div", {
        class: "loading-text"
      }, "正在进入投票系统，若长时间未响应请重新扫描二维码", -1)]))])) : computedState.value ? message_2.value ? (openBlock(), createElementBlock("div", VotePageConfig_4, [createTextVNode(toDisplayString(message_2.value) + " ", 1), createElementVNode("button", {
        class: "btn",
        onClick: onClick_2
      }, "刷新重试")])) : roundItem.value ? !roundItem.value.isActive && !roundItem.value.startedAt ? (openBlock(), createElementBlock("div", stateProps, [renderCache[7] || (renderCache[7] = createElementVNode("h2", null, "本场投票尚未开始", -1)), createElementVNode("p", subProps, toDisplayString(roundItem.value.topic), 1), renderCache[8] || (renderCache[8] = createElementVNode("p", {
        class: "hint"
      }, "请等待主持人开启此场。", -1))])) : votedActive_2.value ? (openBlock(), createElementBlock("div", stateProps_2, [renderCache[9] || (renderCache[9] = createElementVNode("h2", null, "✓ 你已为本场投票", -1)), createElementVNode("p", subProps_2, toDisplayString(roundItem.value.topic), 1), renderCache[10] || (renderCache[10] = createElementVNode("p", {
        class: "hint"
      }, "感谢参与，等待主持人公布结果。", -1))])) : !roundItem.value.isActive || roundItem.value.locked ? (openBlock(), createElementBlock("div", stateProps_3, [renderCache[11] || (renderCache[11] = createElementVNode("h2", null, "本场投票已结束", -1)), createElementVNode("p", subProps_3, toDisplayString(roundItem.value.topic), 1)])) : (openBlock(), createElementBlock("form", {
        key: 7,
        class: "vote-form",
        onSubmit: withModifiers(loadData_2, ["prevent"])
      }, [createElementVNode("div", headerProps, [createElementVNode("div", topicProps, toDisplayString(roundItem.value.topic), 1), createElementVNode("div", {
        class: normalizeClass(["timer", {
          urgent: secondsLeft_2.value !== null && secondsLeft_2.value < 60
        }])
      }, " 距离投票结束还有 " + toDisplayString(formatTime(secondsLeft_2.value)), 3)]), createElementVNode("div", sectionProps, [renderCache[14] || (renderCache[14] = createElementVNode("h3", null, "你支持哪一方？", -1)), createElementVNode("div", sidePickProps, [createElementVNode("label", {
        class: normalizeClass(["side-card", {
          active: supportSideOptions.value.supportSide === "A"
        }])
      }, [withDirectives(createElementVNode("input", {
        "onUpdate:modelValue": renderCache[0] || (renderCache[0] = input_3 => supportSideOptions.value.supportSide = input_3),
        type: "radio",
        value: "A"
      }, null, 512), [[directiveCreated, supportSideOptions.value.supportSide]]), renderCache[12] || (renderCache[12] = createElementVNode("span", {
        class: "side-tag"
      }, "正方", -1)), createElementVNode("span", sideNameProps, toDisplayString(roundItem.value.sideAName), 1)], 2), createElementVNode("label", {
        class: normalizeClass(["side-card", {
          active: supportSideOptions.value.supportSide === "B"
        }])
      }, [withDirectives(createElementVNode("input", {
        "onUpdate:modelValue": renderCache[1] || (renderCache[1] = input_4 => supportSideOptions.value.supportSide = input_4),
        type: "radio",
        value: "B"
      }, null, 512), [[directiveCreated, supportSideOptions.value.supportSide]]), renderCache[13] || (renderCache[13] = createElementVNode("span", {
        class: "side-tag"
      }, "反方", -1)), createElementVNode("span", sideNameProps_2, toDisplayString(roundItem.value.sideBName), 1)], 2)])]), computedState_2.value ? createCommentVNode("", !0) : (openBlock(), createElementBlock(Fragment, {
        key: 0
      }, [createElementVNode("div", sectionProps_2, [createElementVNode("h3", null, toDisplayString(roundItem.value.sideAName) + "（正方）佳辩", 1), createElementVNode("div", debaterListProps, [(openBlock(!0), createElementBlock(Fragment, null, renderList(roundItem.value.debatersA, position_2 => (openBlock(), createElementBlock("label", {
        key: position_2.id,
        class: normalizeClass(["debater-card", {
          active: supportSideOptions.value.bestAId === position_2.id
        }])
      }, [withDirectives(createElementVNode("input", {
        "onUpdate:modelValue": renderCache[2] || (renderCache[2] = input_5 => supportSideOptions.value.bestAId = input_5),
        type: "radio",
        value: position_2.id
      }, null, 8, valueProps), [[directiveCreated, supportSideOptions.value.bestAId]]), createElementVNode("span", positionProps, toDisplayString(position_2.position || "辩手"), 1), createElementVNode("span", nameProps, toDisplayString(position_2.name), 1)], 2))), 128))])]), createElementVNode("div", sectionProps_3, [createElementVNode("h3", null, toDisplayString(roundItem.value.sideBName) + "（反方）佳辩", 1), createElementVNode("div", debaterListProps_2, [(openBlock(!0), createElementBlock(Fragment, null, renderList(roundItem.value.debatersB, position_3 => (openBlock(), createElementBlock("label", {
        key: position_3.id,
        class: normalizeClass(["debater-card", {
          active: supportSideOptions.value.bestBId === position_3.id
        }])
      }, [withDirectives(createElementVNode("input", {
        "onUpdate:modelValue": renderCache[3] || (renderCache[3] = input_6 => supportSideOptions.value.bestBId = input_6),
        type: "radio",
        value: position_3.id
      }, null, 8, valueProps_2), [[directiveCreated, supportSideOptions.value.bestBId]]), createElementVNode("span", positionProps_2, toDisplayString(position_3.position || "辩手"), 1), createElementVNode("span", nameProps_2, toDisplayString(position_3.name), 1)], 2))), 128))])])], 64)), createElementVNode("button", {
        class: "btn primary",
        disabled: !computedState_3.value || isNumValue_3.value,
        type: "submit"
      }, toDisplayString(isNumValue_3.value ? "提交中…" : "提交投票"), 9, disabledProps), message_3.value ? (openBlock(), createElementBlock("p", formErrorProps, toDisplayString(message_3.value), 1)) : createCommentVNode("", !0)], 32)) : (openBlock(), createElementBlock("div", VotePageConfig_5, [...(renderCache[6] || (renderCache[6] = [createElementVNode("h2", null, "暂无进行中的投票", -1), createElementVNode("p", null, "请等待主持人开启下一场。", -1)]))])) : (openBlock(), createElementBlock("div", VotePageConfig_3, [...(renderCache[5] || (renderCache[5] = [createElementVNode("h2", null, "请在微信中扫码进入", -1), createElementVNode("p", null, "本投票需要使用微信进行身份识别（防止重复投票）。请回到大屏前用微信扫一扫。", -1)]))]))]));
    }
  }),
  Me = applyScopeId(Se, [["__scopeId", "data-v-e99d93ad"]]);

export { Me }
export default Me
</script>
