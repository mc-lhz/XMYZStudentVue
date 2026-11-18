<script>
/**
 * VoteDisplayPage —— 逆向还原组件
 * 来源 chunk: VoteDisplayPage-CKs9gANE.js
 * 路由: /vote/display   name=debate-vote-display   层级=1   需登录=否
 * 职责: 辩论赛实时结果
 * 说明: 保留原编译后的 render 函数（真实 Vue3 运行时 API 调用）。
 *       转写为 template 风险极高且无法保证与原始 DOM/动画 100% 一致，
 *       故按还原规范保留 render 并标注；setup 业务逻辑为原产物逐句还原。
 */
/*!
 * 页面模块：辩论赛实时结果（VoteDisplayPage）
 * 路由：/vote/display   name=debate-vote-display   层级=1   需登录=否
 * 功能：公开的「辩论赛实时结果」页面，承载该业务模块的视图与交互逻辑。
 * 来源：assets/VoteDisplayPage-CKs9gANE.js    站点：https://xmyzstudent.com/    日期：2026-07-21
 */
/* 导入：应用入口模块 —— Vue 运行时渲染辅助 / 全局状态(useUserStore) / 路由(useRouter) / Toast(useToast) 等 */
import { defineComponent, ref, computed, watch, onMounted, useRoute, onBeforeUnmount, createElementBlock, createCommentVNode, createElementVNode, Fragment, toDisplayString, normalizeClass, createTextVNode, resolveComponentLoose, renderList, withModifiers, withDirectives, vModelText, withKeys, deepWatchOptions, useToast, openBlock, applyScopeId } from "@/shared/runtime";
/* 导入：本地模块 useDebateSocket（站点内功能模块） */
import { createDebateSocket as createDebateSocket } from "@/composables/useDebateSocket";
/* 导入：本地模块 debate（站点内功能模块） */
import { getDebateActive as getDebateActive, getDebateResults, helper_zb13, putDebateOperatorRoundsReset as putDebateOperatorRoundsReset, putDebateOperatorRoundsLock as putDebateOperatorRoundsLock, putDebateOperatorRoundsActive as putDebateOperatorRoundsActive, putDebateOperatorRounds as putDebateOperatorRounds } from "@/api/debate";
const displayRootProps = {
    class: "display-root"
  },
  placeholderProps = {
    key: 0,
    class: "placeholder"
  },
  headProps = {
    class: "head"
  },
  topicBlockProps = {
    class: "topic-block"
  },
  topicProps = {
    class: "topic"
  },
  sidesProps = {
    class: "sides"
  },
  sideProps = {
    class: "side a"
  },
  sideProps_2 = {
    class: "side b"
  },
  metaBlockProps = {
    class: "meta-block"
  },
  totalProps = {
    class: "total"
  },
  totalNumProps = {
    class: "total-num"
  },
  staticProps0 = {
    key: 0
  },
  staticProps1 = {
    key: 1
  },
  barsProps = {
    class: "bars"
  },
  barRowProps = {
    class: "bar-row"
  },
  barLabelProps = {
    class: "bar-label a"
  },
  barTrackProps = {
    class: "bar-track"
  },
  barNumProps = {
    class: "bar-num"
  },
  barRowProps_2 = {
    class: "bar-row"
  },
  barLabelProps_2 = {
    class: "bar-label b"
  },
  barTrackProps_2 = {
    class: "bar-track"
  },
  barNumProps_2 = {
    class: "bar-num"
  },
  debatersGridProps = {
    key: 0,
    class: "debaters-grid"
  },
  dcolProps = {
    class: "dcol"
  },
  rankProps = {
    class: "rank"
  },
  dnameProps = {
    class: "dname"
  },
  dvotesProps = {
    class: "dvotes"
  },
  dcolProps_2 = {
    class: "dcol"
  },
  rankProps_2 = {
    class: "rank"
  },
  dnameProps_2 = {
    class: "dname"
  },
  dvotesProps_2 = {
    class: "dvotes"
  },
  as = {
    key: 0,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    "stroke-width": "2"
  },
  staticProps1_2 = {
    key: 1,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    "stroke-width": "2"
  },
  opMenuProps = {
    key: 0,
    class: "op-menu"
  },
  modalCardProps = {
    class: "modal-card"
  },
  modalErrorProps = {
    key: 0,
    class: "modal-error"
  },
  modalFootProps = {
    class: "modal-foot"
  },
  disabledProps = ["disabled"],
  modalCardProps_2 = {
    class: "modal-card editor"
  },
  editorBodyProps = {
    class: "editor-body"
  },
  fieldProps = {
    class: "field"
  },
  fieldRowProps = {
    class: "field-row"
  },
  fieldProps_2 = {
    class: "field"
  },
  fieldProps_3 = {
    class: "field"
  },
  fieldRowProps_2 = {
    class: "field-row"
  },
  fieldProps_4 = {
    class: "field"
  },
  fieldProps_5 = {
    class: "field"
  },
  fieldProps_6 = {
    class: "field check"
  },
  debaterEditorProps = {
    class: "debater-editor"
  },
  decColProps = {
    class: "dec-col"
  },
  decHeadProps = {
    class: "dec-head"
  },
  updatemodelValueProps = ["onUpdate:modelValue"],
  updatemodelValueProps_2 = ["onUpdate:modelValue"],
  clickProps = ["onClick"],
  decColProps_2 = {
    class: "dec-col"
  },
  decHeadProps_2 = {
    class: "dec-head"
  },
  updatemodelValueProps_3 = ["onUpdate:modelValue"],
  updatemodelValueProps_4 = ["onUpdate:modelValue"],
  clickProps_2 = ["onClick"],
  modalFootProps_2 = {
    class: "modal-foot"
  },
  disabledProps_2 = ["disabled"],
  VoteDisplayPageConst0 = "debate_op_pwd",
  Os = defineComponent({
    __name: "VoteDisplayPage",
    setup(seconds) {
      const route = useRoute(),
        useToast1 = useToast(),
        id_2 = ref(null),
        {
          result: debateSocketResponse
        } = createDebateSocket(id_2),
        refVal2 = ref(null),
        computedState = computed(() => debateSocketResponse.value || refVal2.value),
        refVal3 = ref(null);
      let setIntervalResult = null;
      function stopTimer() {
        setIntervalResult && clearInterval(setIntervalResult), !(!computedState.value || computedState.value.locked) && (setIntervalResult = setInterval(() => {
          if (refVal3.value === null || refVal3.value <= 0) {
            setIntervalResult && clearInterval(setIntervalResult);
            return;
          }
          refVal3.value -= 1;
        }, 1e3));
      }
      watch(() => computedState.value?.secondsLeft, watchSource => {
        watchSource == null ? refVal3.value = null : refVal3.value = watchSource, stopTimer();
      }), watch(() => computedState.value?.locked, watchSource_2 => {
        watchSource_2 && setIntervalResult && (clearInterval(setIntervalResult), refVal3.value = 0);
      });
      const computedState_2 = computed(() => (computedState.value?.debaterVotes || []).filter(item => item.side === "A").sort((a, b) => b.votes - a.votes)),
        computedState_3 = computed(() => (computedState.value?.debaterVotes || []).filter(item_2 => item_2.side === "B").sort((a_2, b_2) => b_2.votes - a_2.votes)),
        computedState_4 = computed(() => computedState_2.value.length <= 1 && computedState_3.value.length <= 1);
      function checkCondition(input_4) {
        if (!computedState.value) return 0;
        const supportASum = computedState.value.supportA + computedState.value.supportB;
        return supportASum === 0 ? 0 : Math.round(input_4 / supportASum * 100);
      }
      function formatTime(seconds_2) {
        if (seconds_2 == null) return "--:--";
        const roundedValue = Math.floor(seconds_2 / 60),
          localValue_6 = seconds_2 % 60;
        return `${String(roundedValue).padStart(2, "0")}:${String(localValue_6).padStart(2, "0")}`;
      }
      const isNumValue = ref(!1),
        refVal5 = ref(""),
        disabledFilter = ref(!1),
        message_2 = ref(""),
        isNumValue_3 = ref(!1),
        roundItem = ref(null),
        openFilter = ref(!1);
      function syncStorage() {
        return id_2.value && sessionStorage.getItem(`${VoteDisplayPageConst0}:${id_2.value}`) || "";
      }
      function syncStorage_2(input_6) {
        id_2.value && sessionStorage.setItem(`${VoteDisplayPageConst0}:${id_2.value}`, input_6);
      }
      function syncStorage_3() {
        id_2.value && sessionStorage.removeItem(`${VoteDisplayPageConst0}:${id_2.value}`);
      }
      async function loadData() {
        if (!id_2.value) return;
        const syncStorageResult = syncStorage();
        if (syncStorageResult) try {
          const localValue_8 = await helper_zb13(id_2.value, syncStorageResult);
          localValue_8.data.code === 200 && localValue_8.data.data ? (roundItem.value = localValue_8.data.data, isNumValue_3.value = !0) : syncStorage_3();
        } catch {
          syncStorage_3();
        }
      }
      function onClick_2() {
        message_2.value = "", refVal5.value = "", isNumValue.value = !0;
      }
      async function onClick_3() {
        if (!id_2.value) return;
        const trimmedText = refVal5.value.trim();
        if (!trimmedText) {
          message_2.value = "请输入密码";
          return;
        }
        disabledFilter.value = !0, message_2.value = "";
        try {
          const localValue_10 = await helper_zb13(id_2.value, trimmedText);
          localValue_10.data.code === 200 && localValue_10.data.data ? (syncStorage_2(trimmedText), roundItem.value = localValue_10.data.data, isNumValue_3.value = !0, isNumValue.value = !1, openFilter.value = !0, useToast1.success("已进入操作员模式")) : message_2.value = localValue_10.data.message || "密码错误";
        } catch (value) {
          message_2.value = value?.message || "验证失败";
        } finally {
          disabledFilter.value = !1;
        }
      }
      function onClick_4() {
        syncStorage_3(), isNumValue_3.value = !1, roundItem.value = null, openFilter.value = !1;
      }
      async function onClick_5() {
        if (id_2.value && confirm("确认重置倒计时？时钟会回到满时长重新开始，已投票数保留。")) try {
          const putDebateOperatorRoundsResetResult = await putDebateOperatorRoundsReset(id_2.value, syncStorage());
          putDebateOperatorRoundsResetResult.data.code === 200 ? (useToast1.success("已重置倒计时"), await loadData_2()) : useToast1.error(putDebateOperatorRoundsResetResult.data.message || "操作失败");
        } catch (value_2) {
          useToast1.error(value_2?.message || "操作失败");
        }
      }
      async function onClick_6() {
        if (id_2.value && confirm("确认立即锁票？观众将无法再投票。")) try {
          const putDebateOperatorRoundsLockResult = await putDebateOperatorRoundsLock(id_2.value, syncStorage());
          putDebateOperatorRoundsLockResult.data.code === 200 ? (useToast1.success("已锁票"), await loadData_2()) : useToast1.error(putDebateOperatorRoundsLockResult.data.message || "操作失败");
        } catch (value_3) {
          useToast1.error(value_3?.message || "操作失败");
        }
      }
      async function onClick_7() {
        if (id_2.value && confirm(`确认激活此场并开始计时？
其他场次会被自动停用。`)) try {
          const putDebateOperatorRoundsActiveResult = await putDebateOperatorRoundsActive(id_2.value, syncStorage());
          putDebateOperatorRoundsActiveResult.data.code === 200 ? (useToast1.success("已激活"), await loadData_2()) : useToast1.error(putDebateOperatorRoundsActiveResult.data.message || "操作失败");
        } catch (value_4) {
          useToast1.error(value_4?.message || "操作失败");
        }
      }
      function onClick_8() {
        if (!id_2.value) return;
        const text = `${window.location.origin}/vote/screen?round=${id_2.value}`;
        navigator.clipboard.writeText(text).then(() => useToast1.success("投屏二维码链接已复制"), () => useToast1.error("复制失败：" + text));
      }
      async function loadData_2() {
        if (id_2.value) try {
          const localValue_14 = await helper_zb13(id_2.value, syncStorage());
          localValue_14.data.code === 200 && localValue_14.data.data && (roundItem.value = localValue_14.data.data);
          const debateResultsResponse = await getDebateResults(id_2.value);
          debateResultsResponse.data.code === 200 && (refVal2.value = debateResultsResponse.data.data);
        } catch {}
      }
      const isNumValue_5 = ref(!1),
        roundOptions = ref({
          topic: "",
          sideAName: "",
          sideBName: "",
          voteDurationSeconds: 600,
          displayOrder: 0,
          publicDisplay: !1,
          debaters: []
        }),
        sideList = ref([]),
        sideList_2 = ref([]),
        disabledFilter_2 = ref(!1);
      function onClick_9() {
        const refVal9Value = roundItem.value;
        refVal9Value && (roundOptions.value = {
          topic: refVal9Value.topic,
          sideAName: refVal9Value.sideAName,
          sideBName: refVal9Value.sideBName,
          voteDurationSeconds: refVal9Value.voteDurationSeconds,
          displayOrder: refVal9Value.displayOrder,
          publicDisplay: refVal9Value.publicDisplay === 1,
          debaters: []
        }, sideList.value = (refVal9Value.debaters || []).filter(item_3 => item_3.side === "A").map(item_4 => ({
          name: item_4.name,
          side: "A",
          position: item_4.position,
          displayOrder: item_4.displayOrder
        })), sideList_2.value = (refVal9Value.debaters || []).filter(item_5 => item_5.side === "B").map(item_6 => ({
          name: item_6.name,
          side: "B",
          position: item_6.position,
          displayOrder: item_6.displayOrder
        })), isNumValue_5.value = !0);
      }
      function helperFn16(side_2) {
        const branchValue = side_2 === "A" ? sideList : sideList_2;
        branchValue.value.push({
          name: "",
          side: side_2,
          position: "",
          displayOrder: branchValue.value.length + 1
        });
      }
      function buildList(input_8) {
        sideList.value = sideList.value.filter(item_7 => item_7 !== input_8), sideList_2.value = sideList_2.value.filter(item_8 => item_8 !== input_8);
      }
      async function onClick_10() {
        if (!id_2.value) return;
        const filteredItems = [...sideList.value, ...sideList_2.value].filter(item_9 => item_9.name.trim());
        if (!roundOptions.value.topic.trim()) {
          useToast1.error("辩题不能为空");
          return;
        }
        if (filteredItems.length === 0) {
          useToast1.error("至少需要一名辩手");
          return;
        }
        roundOptions.value.debaters = filteredItems, disabledFilter_2.value = !0;
        try {
          const putDebateOperatorRoundsResult = await putDebateOperatorRounds(id_2.value, syncStorage(), roundOptions.value);
          putDebateOperatorRoundsResult.data.code === 200 ? (roundItem.value = putDebateOperatorRoundsResult.data.data, useToast1.success("已保存"), isNumValue_5.value = !1) : useToast1.error(putDebateOperatorRoundsResult.data.message || "保存失败");
        } catch (value_5) {
          useToast1.error(value_5?.message || "保存失败");
        } finally {
          disabledFilter_2.value = !1;
        }
      }
      return onMounted(async () => {
        const round = route.query.round;
        if (round) id_2.value = Number(round);else try {
          const debateActiveResponse = await getDebateActive();
          debateActiveResponse.data.code === 200 && debateActiveResponse.data.data && (id_2.value = debateActiveResponse.data.data.id);
        } catch {}
        if (id_2.value) {
          try {
            const debateResultsResponse_2 = await getDebateResults(id_2.value);
            debateResultsResponse_2.data.code === 200 && (refVal2.value = debateResultsResponse_2.data.data);
          } catch {}
          await loadData();
        }
      }), onBeforeUnmount(() => {
        setIntervalResult && clearInterval(setIntervalResult);
      }), /* 渲染函数：构建组件模板 DOM 结构 */(item_10, renderCache) => (openBlock(), createElementBlock("div", displayRootProps, [computedState.value ? (openBlock(), createElementBlock(Fragment, {
        key: 1
      }, [createElementVNode("header", headProps, [createElementVNode("div", topicBlockProps, [createElementVNode("h1", topicProps, toDisplayString(computedState.value.topic), 1), createElementVNode("div", sidesProps, [createElementVNode("span", sideProps, toDisplayString(computedState.value.sideAName), 1), renderCache[15] || (renderCache[15] = createElementVNode("span", {
        class: "vs"
      }, "VS", -1)), createElementVNode("span", sideProps_2, toDisplayString(computedState.value.sideBName), 1)])]), createElementVNode("div", metaBlockProps, [createElementVNode("div", totalProps, [createElementVNode("span", totalNumProps, toDisplayString(computedState.value.totalVotes), 1), renderCache[16] || (renderCache[16] = createElementVNode("span", {
        class: "total-label"
      }, "总票数", -1))]), createElementVNode("div", {
        class: normalizeClass(["badge", computedState.value.locked ? "locked" : "live"])
      }, [computedState.value.locked ? (openBlock(), createElementBlock("span", staticProps0, "已锁票")) : (openBlock(), createElementBlock("span", staticProps1, [renderCache[17] || (renderCache[17] = createElementVNode("span", {
        class: "dot"
      }, null, -1)), createTextVNode(" 进行中 · " + toDisplayString(formatTime(refVal3.value)), 1)]))], 2)])]), createElementVNode("section", barsProps, [createElementVNode("div", barRowProps, [createElementVNode("div", barLabelProps, toDisplayString(computedState.value.sideAName) + "（正方）", 1), createElementVNode("div", barTrackProps, [createElementVNode("div", {
        class: "bar-fill a",
        style: resolveComponentLoose({
          width: checkCondition(computedState.value.supportA) + "%"
        })
      }, null, 4), createElementVNode("span", barNumProps, toDisplayString(computedState.value.supportA), 1)])]), createElementVNode("div", barRowProps_2, [createElementVNode("div", barLabelProps_2, toDisplayString(computedState.value.sideBName) + "（反方）", 1), createElementVNode("div", barTrackProps_2, [createElementVNode("div", {
        class: "bar-fill b",
        style: resolveComponentLoose({
          width: checkCondition(computedState.value.supportB) + "%"
        })
      }, null, 4), createElementVNode("span", barNumProps_2, toDisplayString(computedState.value.supportB), 1)])])]), computedState_4.value ? createCommentVNode("", !0) : (openBlock(), createElementBlock("section", debatersGridProps, [createElementVNode("div", dcolProps, [createElementVNode("h3", null, toDisplayString(computedState.value.sideAName) + " 佳辩排行", 1), createElementVNode("ol", null, [(openBlock(!0), createElementBlock(Fragment, null, renderList(computedState_2.value, position_2 => (openBlock(), createElementBlock("li", {
        key: position_2.id
      }, [createElementVNode("span", rankProps, toDisplayString(position_2.position || ""), 1), createElementVNode("span", dnameProps, toDisplayString(position_2.name), 1), createElementVNode("span", dvotesProps, toDisplayString(position_2.votes), 1)]))), 128))])]), createElementVNode("div", dcolProps_2, [createElementVNode("h3", null, toDisplayString(computedState.value.sideBName) + " 佳辩排行", 1), createElementVNode("ol", null, [(openBlock(!0), createElementBlock(Fragment, null, renderList(computedState_3.value, position_3 => (openBlock(), createElementBlock("li", {
        key: position_3.id
      }, [createElementVNode("span", rankProps_2, toDisplayString(position_3.position || ""), 1), createElementVNode("span", dnameProps_2, toDisplayString(position_3.name), 1), createElementVNode("span", dvotesProps_2, toDisplayString(position_3.votes), 1)]))), 128))])])]))], 64)) : (openBlock(), createElementBlock("div", placeholderProps, [...(renderCache[14] || (renderCache[14] = [createElementVNode("div", {
        class: "spinner"
      }, null, -1), createElementVNode("div", null, "加载中…", -1)]))])), isNumValue_3.value ? (openBlock(), createElementBlock("div", {
        key: 3,
        class: normalizeClass(["op-toolbar", {
          open: openFilter.value
        }])
      }, [createElementVNode("button", {
        class: "op-toggle",
        onClick: renderCache[0] || (renderCache[0] = input_9 => openFilter.value = !openFilter.value),
        title: "操作员面板"
      }, [openFilter.value ? (openBlock(), createElementBlock("svg", staticProps1_2, [...(renderCache[20] || (renderCache[20] = [createElementVNode("line", {
        x1: "18",
        y1: "6",
        x2: "6",
        y2: "18"
      }, null, -1), createElementVNode("line", {
        x1: "6",
        y1: "6",
        x2: "18",
        y2: "18"
      }, null, -1)]))])) : (openBlock(), createElementBlock("svg", as, [...(renderCache[19] || (renderCache[19] = [createElementVNode("circle", {
        cx: "12",
        cy: "12",
        r: "3"
      }, null, -1), createElementVNode("path", {
        d: "M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"
      }, null, -1)]))]))]), openFilter.value ? (openBlock(), createElementBlock("div", opMenuProps, [createElementVNode("div", {
        class: "op-header"
      }, [renderCache[21] || (renderCache[21] = createElementVNode("span", {
        class: "op-title"
      }, "操作员", -1)), createElementVNode("button", {
        class: "op-logout",
        onClick: onClick_4
      }, "登出")]), createElementVNode("button", {
        class: "op-btn",
        onClick: onClick_9
      }, [...(renderCache[22] || (renderCache[22] = [createElementVNode("span", {
        class: "op-icon"
      }, "✏️", -1), createElementVNode("span", null, "编辑场次信息", -1)]))]), createElementVNode("button", {
        class: "op-btn",
        onClick: onClick_5
      }, [...(renderCache[23] || (renderCache[23] = [createElementVNode("span", {
        class: "op-icon"
      }, "🔄", -1), createElementVNode("span", null, "重置倒计时", -1)]))]), roundItem.value && roundItem.value.isActive !== 1 ? (openBlock(), createElementBlock("button", {
        key: 0,
        class: "op-btn",
        onClick: onClick_7
      }, [...(renderCache[24] || (renderCache[24] = [createElementVNode("span", {
        class: "op-icon"
      }, "▶️", -1), createElementVNode("span", null, "激活并开始", -1)]))])) : createCommentVNode("", !0), roundItem.value && roundItem.value.isActive === 1 && roundItem.value.locked !== 1 ? (openBlock(), createElementBlock("button", {
        key: 1,
        class: "op-btn danger",
        onClick: onClick_6
      }, [...(renderCache[25] || (renderCache[25] = [createElementVNode("span", {
        class: "op-icon"
      }, "🔒", -1), createElementVNode("span", null, "立即锁票", -1)]))])) : createCommentVNode("", !0), createElementVNode("button", {
        class: "op-btn",
        onClick: onClick_8
      }, [...(renderCache[26] || (renderCache[26] = [createElementVNode("span", {
        class: "op-icon"
      }, "🔗", -1), createElementVNode("span", null, "复制二维码链接", -1)]))])])) : createCommentVNode("", !0)], 2)) : (openBlock(), createElementBlock("button", {
        key: 2,
        class: "op-trigger",
        onClick: onClick_2,
        title: "操作员登录"
      }, [...(renderCache[18] || (renderCache[18] = [createElementVNode("svg", {
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        "stroke-width": "2"
      }, [createElementVNode("rect", {
        x: "3",
        y: "11",
        width: "18",
        height: "11",
        rx: "2"
      }), createElementVNode("path", {
        d: "M7 11V7a5 5 0 0 1 10 0v4"
      })], -1)]))])), isNumValue.value ? (openBlock(), createElementBlock("div", {
        key: 4,
        class: "modal-mask",
        onClick: renderCache[3] || (renderCache[3] = withModifiers(input_10 => isNumValue.value = !1, ["self"]))
      }, [createElementVNode("div", modalCardProps, [renderCache[27] || (renderCache[27] = createElementVNode("h2", null, "操作员登录", -1)), renderCache[28] || (renderCache[28] = createElementVNode("p", {
        class: "modal-sub"
      }, "输入管理员提供的 6 位操作员密码", -1)), withDirectives(createElementVNode("input", {
        "onUpdate:modelValue": renderCache[1] || (renderCache[1] = input_11 => refVal5.value = input_11),
        class: "pwd-input",
        type: "tel",
        inputmode: "numeric",
        maxlength: "6",
        placeholder: "••••••",
        autofocus: "",
        onKeyup: withKeys(onClick_3, ["enter"])
      }, null, 544), [[vModelText, refVal5.value]]), message_2.value ? (openBlock(), createElementBlock("p", modalErrorProps, toDisplayString(message_2.value), 1)) : createCommentVNode("", !0), createElementVNode("div", modalFootProps, [createElementVNode("button", {
        class: "modal-btn ghost",
        onClick: renderCache[2] || (renderCache[2] = input_12 => isNumValue.value = !1)
      }, "取消"), createElementVNode("button", {
        class: "modal-btn primary",
        disabled: disabledFilter.value,
        onClick: onClick_3
      }, toDisplayString(disabledFilter.value ? "验证中…" : "进入"), 9, disabledProps)])])])) : createCommentVNode("", !0), isNumValue_5.value ? (openBlock(), createElementBlock("div", {
        key: 5,
        class: "modal-mask",
        onClick: renderCache[13] || (renderCache[13] = withModifiers(input_13 => isNumValue_5.value = !1, ["self"]))
      }, [createElementVNode("div", modalCardProps_2, [renderCache[37] || (renderCache[37] = createElementVNode("h2", null, "编辑场次", -1)), createElementVNode("div", editorBodyProps, [createElementVNode("label", fieldProps, [renderCache[29] || (renderCache[29] = createElementVNode("span", null, "辩题", -1)), withDirectives(createElementVNode("input", {
        "onUpdate:modelValue": renderCache[4] || (renderCache[4] = input_14 => roundOptions.value.topic = input_14),
        class: "form-input",
        type: "text"
      }, null, 512), [[vModelText, roundOptions.value.topic]])]), createElementVNode("div", fieldRowProps, [createElementVNode("label", fieldProps_2, [renderCache[30] || (renderCache[30] = createElementVNode("span", null, "正方名称", -1)), withDirectives(createElementVNode("input", {
        "onUpdate:modelValue": renderCache[5] || (renderCache[5] = input_15 => roundOptions.value.sideAName = input_15),
        class: "form-input",
        type: "text"
      }, null, 512), [[vModelText, roundOptions.value.sideAName]])]), createElementVNode("label", fieldProps_3, [renderCache[31] || (renderCache[31] = createElementVNode("span", null, "反方名称", -1)), withDirectives(createElementVNode("input", {
        "onUpdate:modelValue": renderCache[6] || (renderCache[6] = input_16 => roundOptions.value.sideBName = input_16),
        class: "form-input",
        type: "text"
      }, null, 512), [[vModelText, roundOptions.value.sideBName]])])]), createElementVNode("div", fieldRowProps_2, [createElementVNode("label", fieldProps_4, [renderCache[32] || (renderCache[32] = createElementVNode("span", null, "时长（秒）", -1)), withDirectives(createElementVNode("input", {
        "onUpdate:modelValue": renderCache[7] || (renderCache[7] = input_17 => roundOptions.value.voteDurationSeconds = input_17),
        class: "form-input",
        type: "number"
      }, null, 512), [[vModelText, roundOptions.value.voteDurationSeconds, void 0, {
        number: !0
      }]])]), createElementVNode("label", fieldProps_5, [renderCache[33] || (renderCache[33] = createElementVNode("span", null, "顺序", -1)), withDirectives(createElementVNode("input", {
        "onUpdate:modelValue": renderCache[8] || (renderCache[8] = input_18 => roundOptions.value.displayOrder = input_18),
        class: "form-input",
        type: "number"
      }, null, 512), [[vModelText, roundOptions.value.displayOrder, void 0, {
        number: !0
      }]])]), createElementVNode("label", fieldProps_6, [withDirectives(createElementVNode("input", {
        "onUpdate:modelValue": renderCache[9] || (renderCache[9] = input_19 => roundOptions.value.publicDisplay = input_19),
        type: "checkbox"
      }, null, 512), [[deepWatchOptions, roundOptions.value.publicDisplay]]), renderCache[34] || (renderCache[34] = createTextVNode(" 大屏公开 ", -1))])]), createElementVNode("div", debaterEditorProps, [createElementVNode("div", decColProps, [createElementVNode("div", decHeadProps, [renderCache[35] || (renderCache[35] = createElementVNode("h4", null, "正方辩手", -1)), createElementVNode("button", {
        type: "button",
        class: "add-btn",
        onClick: renderCache[10] || (renderCache[10] = input_20 => helperFn16("A"))
      }, "+ 添加")]), (openBlock(!0), createElementBlock(Fragment, null, renderList(sideList.value, (position_4, renderCache_2) => (openBlock(), createElementBlock("div", {
        key: `a-${renderCache_2}`,
        class: "d-row"
      }, [withDirectives(createElementVNode("input", {
        "onUpdate:modelValue": input_21 => position_4.position = input_21,
        class: "d-input pos",
        placeholder: "一辩"
      }, null, 8, updatemodelValueProps), [[vModelText, position_4.position]]), withDirectives(createElementVNode("input", {
        "onUpdate:modelValue": input_22 => position_4.name = input_22,
        class: "d-input name",
        placeholder: "姓名"
      }, null, 8, updatemodelValueProps_2), [[vModelText, position_4.name]]), createElementVNode("button", {
        class: "d-remove",
        onClick: input_23 => buildList(position_4),
        type: "button"
      }, "×", 8, clickProps)]))), 128))]), createElementVNode("div", decColProps_2, [createElementVNode("div", decHeadProps_2, [renderCache[36] || (renderCache[36] = createElementVNode("h4", null, "反方辩手", -1)), createElementVNode("button", {
        type: "button",
        class: "add-btn",
        onClick: renderCache[11] || (renderCache[11] = input_24 => helperFn16("B"))
      }, "+ 添加")]), (openBlock(!0), createElementBlock(Fragment, null, renderList(sideList_2.value, (position_5, renderCache_3) => (openBlock(), createElementBlock("div", {
        key: `b-${renderCache_3}`,
        class: "d-row"
      }, [withDirectives(createElementVNode("input", {
        "onUpdate:modelValue": input_25 => position_5.position = input_25,
        class: "d-input pos",
        placeholder: "一辩"
      }, null, 8, updatemodelValueProps_3), [[vModelText, position_5.position]]), withDirectives(createElementVNode("input", {
        "onUpdate:modelValue": input_26 => position_5.name = input_26,
        class: "d-input name",
        placeholder: "姓名"
      }, null, 8, updatemodelValueProps_4), [[vModelText, position_5.name]]), createElementVNode("button", {
        class: "d-remove",
        onClick: input_27 => buildList(position_5),
        type: "button"
      }, "×", 8, clickProps_2)]))), 128))])])]), createElementVNode("div", modalFootProps_2, [createElementVNode("button", {
        class: "modal-btn ghost",
        onClick: renderCache[12] || (renderCache[12] = input_28 => isNumValue_5.value = !1)
      }, "取消"), createElementVNode("button", {
        class: "modal-btn primary",
        disabled: disabledFilter_2.value,
        onClick: onClick_10
      }, toDisplayString(disabledFilter_2.value ? "保存中…" : "保存"), 9, disabledProps_2)])])])) : createCommentVNode("", !0)]));
    }
  }),
  Es = applyScopeId(Os, [["__scopeId", "data-v-931d8ad0"]]);

export { Es }
export default Es
</script>
