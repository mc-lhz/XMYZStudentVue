<script>
/**
 * DebateAdminPage —— 逆向还原组件
 * 来源 chunk: DebateAdminPage-BvQxa_lk.js
 * 路由: /admin/debate   name=admin-debate   层级=2   需登录=是
 * 职责: 辩论赛管理
 * 说明: 保留原编译后的 render 函数（真实 Vue3 运行时 API 调用）。
 *       转写为 template 风险极高且无法保证与原始 DOM/动画 100% 一致，
 *       故按还原规范保留 render 并标注；setup 业务逻辑为原产物逐句还原。
 */
/*!
 * 页面模块：辩论赛管理（DebateAdminPage）
 * 路由：/admin/debate   name=admin-debate   层级=2   需登录=是
 * 功能：登录后的「辩论赛管理」页面，承载该业务模块的视图与交互逻辑。
 * 来源：assets/DebateAdminPage-BvQxa_lk.js    站点：https://xmyzstudent.com/    日期：2026-07-21
 */
/* 导入：应用入口模块 —— Vue 运行时渲染辅助 / 全局状态(useUserStore) / 路由(useRouter) / Toast(useToast) 等 */
import { defineComponent, ref, computed, watch, onMounted, createElementBlock, createVNode, createElementVNode, createCommentVNode, createTextVNode, Fragment, renderList, withModifiers, toDisplayString, withDirectives, vModelText, deepWatchOptions, useToast, normalizeClass, unref, resolveComponentLoose, openBlock, applyScopeId } from "@/shared/runtime";
/* 导入：通用组件 —— 页面公共头部组件 */
import { PageHeader } from "@/components/PageHeader.vue";
/* 导入：通用组件 —— 页面公共底部组件 */
import { PageFooter } from "@/components/PageFooter.vue";
/* 导入：通用组件 —— 面包屑导航组件 */
import { PageBreadcrumb } from "@/components/PageBreadcrumb.vue";
/* 导入：本地模块 debate（站点内功能模块） */
import { getAdminDebateRounds as getAdminDebateRounds, updateAdminDebateRounds as updateAdminDebateRounds, createAdminDebateRounds as createAdminDebateRounds, updateAdminDebateRoundsActive as updateAdminDebateRoundsActive, lockAdminDebateRounds as lockAdminDebateRounds, regeneratePasswordAdminDebateRounds as regeneratePasswordAdminDebateRounds, resetAdminDebateRounds as resetAdminDebateRounds, unlockAdminDebateRounds as unlockAdminDebateRounds, deleteAdminDebateRounds as deleteAdminDebateRounds } from "@/api/debate";
/* 导入：本地模块 useDebateSocket（站点内功能模块） */
import { createDebateSocket as createDebateSocket } from "@/composables/useDebateSocket";
const pageContainerProps = {
    class: "page-container"
  },
  pageContentProps = {
    class: "page-content"
  },
  contentContainerProps = {
    class: "content-container"
  },
  breadcrumbWrapperProps = {
    class: "breadcrumb-wrapper"
  },
  pageHeaderSectionProps = {
    class: "page-header-section"
  },
  headerMainProps = {
    class: "header-main"
  },
  headerActionsProps = {
    class: "header-actions"
  },
  loadingContainerProps = {
    key: 0,
    class: "loading-container"
  },
  emptyContainerProps = {
    key: 0,
    class: "empty-container"
  },
  roundsListProps = {
    key: 1,
    class: "rounds-list"
  },
  cardHeadProps = {
    class: "card-head"
  },
  badgesProps = {
    class: "badges"
  },
  badgeProps = {
    class: "badge order"
  },
  badgeProps_2 = {
    key: 0,
    class: "badge live"
  },
  badgeProps_3 = {
    key: 1,
    class: "badge locked"
  },
  badgeProps_4 = {
    key: 2,
    class: "badge success"
  },
  cardTopicProps = {
    class: "card-topic"
  },
  cardSidesProps = {
    class: "card-sides"
  },
  sideProps = {
    class: "side side-a"
  },
  sideProps_2 = {
    class: "side side-b"
  },
  debatersProps = {
    class: "debaters"
  },
  dcolProps = {
    class: "dcol"
  },
  dchipsProps = {
    class: "dchips"
  },
  dcolProps_2 = {
    class: "dcol"
  },
  dchipsProps_2 = {
    class: "dchips"
  },
  liveBlockProps = {
    key: 0,
    class: "live-block"
  },
  liveHeaderProps = {
    class: "live-header"
  },
  liveTotalProps = {
    class: "live-total"
  },
  liveBarsProps = {
    class: "live-bars"
  },
  lbRowProps = {
    class: "lb-row"
  },
  lbNameProps = {
    class: "lb-name"
  },
  lbTrackProps = {
    class: "lb-track"
  },
  lbNumProps = {
    class: "lb-num"
  },
  lbRowProps_2 = {
    class: "lb-row"
  },
  lbNameProps_2 = {
    class: "lb-name"
  },
  lbTrackProps_2 = {
    class: "lb-track"
  },
  lbNumProps_2 = {
    class: "lb-num"
  },
  liveDebatersProps = {
    class: "live-debaters"
  },
  ldNameProps = {
    class: "ld-name"
  },
  ldVotesProps = {
    class: "ld-votes"
  },
  urlsProps = {
    class: "urls"
  },
  urlRowProps = {
    class: "url-row"
  },
  urlCodeProps = {
    class: "url-code"
  },
  clickProps = ["onClick"],
  urlRowProps_2 = {
    class: "url-row"
  },
  urlCodeProps_2 = {
    class: "url-code"
  },
  clickProps_2 = ["onClick"],
  hrefProps = ["href"],
  urlRowProps_3 = {
    class: "url-row"
  },
  urlCodeProps_3 = {
    class: "url-code"
  },
  clickProps_3 = ["onClick"],
  hrefProps_2 = ["href"],
  urlRowProps_4 = {
    class: "url-row password-row"
  },
  urlCodeProps_4 = {
    class: "url-code password"
  },
  clickProps_4 = ["onClick"],
  clickProps_5 = ["onClick"],
  cardActionsProps = {
    class: "card-actions"
  },
  clickProps_6 = ["onClick"],
  clickProps_7 = ["onClick"],
  clickProps_8 = ["onClick"],
  clickProps_9 = ["onClick"],
  clickProps_10 = ["onClick"],
  clickProps_11 = ["onClick"],
  modalProps = {
    class: "modal"
  },
  modalHeadProps = {
    class: "modal-head"
  },
  modalBodyProps = {
    class: "modal-body"
  },
  formGroupProps = {
    class: "form-group"
  },
  formRowProps = {
    class: "form-row"
  },
  formGroupProps_2 = {
    class: "form-group"
  },
  formGroupProps_3 = {
    class: "form-group"
  },
  formRowProps_2 = {
    class: "form-row"
  },
  formGroupProps_4 = {
    class: "form-group"
  },
  formGroupProps_5 = {
    class: "form-group"
  },
  checkboxRowProps = {
    class: "checkbox-row"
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
  dRowListProps = {
    class: "d-row-list"
  },
  updatemodelValueProps = ["onUpdate:modelValue"],
  updatemodelValueProps_2 = ["onUpdate:modelValue"],
  clickProps_12 = ["onClick"],
  decColProps_2 = {
    class: "dec-col"
  },
  decHeadProps_2 = {
    class: "dec-head"
  },
  dRowListProps_2 = {
    class: "d-row-list"
  },
  updatemodelValueProps_3 = ["onUpdate:modelValue"],
  updatemodelValueProps_4 = ["onUpdate:modelValue"],
  clickProps_13 = ["onClick"],
  modalFootProps = {
    class: "modal-foot"
  },
  disabledProps = ["disabled"],
  Ze = defineComponent({
    __name: "DebateAdminPage",
    setup(seconds) {
      const useToast1 = useToast(),
        loading = ref(!0),
        rounds = ref([]),
        activeRoundId = computed(() => rounds.value.find(item => item.isActive === 1)?.id ?? null),
        activeRound = ref(null);
      watch(activeRoundId, watchSource => activeRound.value = watchSource, {
        immediate: !0
      });
      const {
        result: activeRoundData
      } = createDebateSocket(activeRound);
      function buildList(debaters_2, extra) {
        return (debaters_2.debaters || []).filter(item_2 => item_2.side === extra);
      }
      function checkCondition(input_4) {
        if (!activeRoundData.value) return 0;
        const supportASum = activeRoundData.value.supportA + activeRoundData.value.supportB;
        return supportASum === 0 ? 0 : Math.round(input_4 / supportASum * 100);
      }
      function formatTime(seconds_2) {
        if (seconds_2 === null) return "--:--";
        const roundedValue = Math.floor(seconds_2 / 60),
          localValue_3 = seconds_2 % 60;
        return `${String(roundedValue).padStart(2, "0")}:${String(localValue_3).padStart(2, "0")}`;
      }
      async function loadData() {
        loading.value = !0;
        try {
          const adminDebateRoundsResponse = await getAdminDebateRounds();
          adminDebateRoundsResponse.data.code === 200 ? rounds.value = adminDebateRoundsResponse.data.data || [] : useToast1.error(adminDebateRoundsResponse.data.message || "加载失败");
        } catch (value) {
          useToast1.error(value?.message || "网络错误");
        } finally {
          loading.value = !1;
        }
      }
      async function helperFn4(roundItem) {
        if (confirm(`确认激活「${roundItem.topic}」？
激活后投票计时立即开始，其他场次会被自动停用。`)) try {
          await updateAdminDebateRoundsActive(roundItem.id), useToast1.success("已激活"), await loadData();
        } catch (value_2) {
          useToast1.error(value_2?.message || "操作失败");
        }
      }
      async function helperFn5(item_10) {
        if (confirm("确认立即锁票？锁后观众无法再投票。")) try {
          await lockAdminDebateRounds(item_10.id), useToast1.success("已锁票"), await loadData();
        } catch (value_3) {
          useToast1.error(value_3?.message || "操作失败");
        }
      }
      async function loadData_2(roundItem_2) {
        if (confirm(`确认为「${roundItem_2.topic}」重新生成操作员密码？
旧密码会立即失效，已在操作员界面登录的人会被踢出。`)) try {
          const regeneratePasswordAdminDebateRoundsResult = await regeneratePasswordAdminDebateRounds(roundItem_2.id);
          regeneratePasswordAdminDebateRoundsResult.data.code === 200 ? (useToast1.success("新密码：" + regeneratePasswordAdminDebateRoundsResult.data.data), await loadData()) : useToast1.error(regeneratePasswordAdminDebateRoundsResult.data.message || "重置失败");
        } catch (value_4) {
          useToast1.error(value_4?.message || "操作失败");
        }
      }
      async function helperFn7(roundItem_3) {
        if (confirm(`确认重置「${roundItem_3.topic}」的倒计时？
倒计时将回到满 ${roundItem_3.voteDurationSeconds} 秒重新开始。已投的票数会保留。`)) try {
          await resetAdminDebateRounds(roundItem_3.id), useToast1.success("倒计时已重置"), await loadData();
        } catch (value_5) {
          useToast1.error(value_5?.message || "操作失败");
        }
      }
      async function helperFn8(item_11) {
        try {
          await unlockAdminDebateRounds(item_11.id, 300), useToast1.success("已解锁，再开 5 分钟"), await loadData();
        } catch (value_6) {
          useToast1.error(value_6?.message || "操作失败");
        }
      }
      async function helperFn9(roundItem_4) {
        if (confirm(`确认删除「${roundItem_4.topic}」？投票数据会保留但场次和辩手会删除。`)) try {
          await deleteAdminDebateRounds(roundItem_4.id), useToast1.success("已删除"), await loadData();
        } catch (value_7) {
          useToast1.error(value_7?.message || "操作失败");
        }
      }
      const editDialogOpen = ref(!1),
        editingRound = ref(null),
        savingDebaters = ref(!1),
        roundForm = ref({
          topic: "",
          sideAName: "正方",
          sideBName: "反方",
          voteDurationSeconds: 600,
          displayOrder: 0,
          publicDisplay: !1,
          debaters: []
        }),
        sideADebaters = ref([]),
        sideBDebaters = ref([]);
      function buildList_2(roundItem_5) {
        editingRound.value = roundItem_5 || null, roundItem_5 ? (roundForm.value = {
          topic: roundItem_5.topic,
          sideAName: roundItem_5.sideAName,
          sideBName: roundItem_5.sideBName,
          voteDurationSeconds: roundItem_5.voteDurationSeconds,
          displayOrder: roundItem_5.displayOrder,
          publicDisplay: roundItem_5.publicDisplay === 1,
          debaters: []
        }, sideADebaters.value = (roundItem_5.debaters || []).filter(item_3 => item_3.side === "A").map(item_4 => ({
          name: item_4.name,
          side: "A",
          position: item_4.position,
          displayOrder: item_4.displayOrder
        })), sideBDebaters.value = (roundItem_5.debaters || []).filter(item_5 => item_5.side === "B").map(item_6 => ({
          name: item_6.name,
          side: "B",
          position: item_6.position,
          displayOrder: item_6.displayOrder
        }))) : (roundForm.value = {
          topic: "",
          sideAName: "正方",
          sideBName: "反方",
          voteDurationSeconds: 600,
          displayOrder: rounds.value.length + 1,
          publicDisplay: !1,
          debaters: []
        }, sideADebaters.value = [{
          name: "",
          side: "A",
          position: "一辩",
          displayOrder: 1
        }], sideBDebaters.value = [{
          name: "",
          side: "B",
          position: "一辩",
          displayOrder: 1
        }]), editDialogOpen.value = !0;
      }
      function onClick_2() {
        editDialogOpen.value = !1;
      }
      function helperFn12(side_3) {
        const branchValue = side_3 === "A" ? sideADebaters : sideBDebaters;
        branchValue.value.push({
          name: "",
          side: side_3,
          position: "",
          displayOrder: branchValue.value.length + 1
        });
      }
      function buildList_3(input_14) {
        sideADebaters.value = sideADebaters.value.filter(item_7 => item_7 !== input_14), sideBDebaters.value = sideBDebaters.value.filter(item_8 => item_8 !== input_14);
      }
      async function onClick_3() {
        const filteredItems = [...sideADebaters.value, ...sideBDebaters.value].filter(item_9 => item_9.name.trim());
        if (!roundForm.value.topic.trim()) {
          useToast1.error("请填写辩题");
          return;
        }
        if (filteredItems.length === 0) {
          useToast1.error("至少添加一名辩手");
          return;
        }
        roundForm.value.debaters = filteredItems, savingDebaters.value = !0;
        try {
          editingRound.value?.id ? (await updateAdminDebateRounds(editingRound.value.id, roundForm.value), useToast1.success("已保存")) : (await createAdminDebateRounds(roundForm.value), useToast1.success("已创建")), onClick_2(), await loadData();
        } catch (value_8) {
          useToast1.error(value_8?.message || "保存失败");
        } finally {
          savingDebaters.value = !1;
        }
      }
      function helperFn15(targetId, extra_2) {
        navigator.clipboard.writeText(targetId).then(() => useToast1.success(`已复制${extra_2}`), () => useToast1.error(`复制失败：${targetId}`));
      }
      function helperFn16(targetId_2) {
        return `${window.location.origin}/vote?round=${targetId_2}`;
      }
      function helperFn17(targetId_3) {
        return `${window.location.origin}/vote/screen?round=${targetId_3}`;
      }
      function helperFn18(targetId_4) {
        return `${window.location.origin}/vote/display?round=${targetId_4}`;
      }
      return onMounted(loadData), /* 渲染函数：构建组件模板 DOM 结构 */(item_12, renderCache) => (openBlock(), createElementBlock("div", pageContainerProps, [createVNode(PageHeader, {
        "back-to": "/"
      }), createElementVNode("main", pageContentProps, [createElementVNode("div", contentContainerProps, [createElementVNode("div", breadcrumbWrapperProps, [createVNode(PageBreadcrumb)]), createElementVNode("div", pageHeaderSectionProps, [createElementVNode("div", headerMainProps, [renderCache[11] || (renderCache[11] = createElementVNode("div", {
        class: "header-text"
      }, [createElementVNode("h1", {
        class: "page-title"
      }, "辩论赛投票管理"), createElementVNode("p", {
        class: "page-subtitle"
      }, "录入场次与辩手、激活投票、实时查看结果")], -1)), createElementVNode("div", headerActionsProps, [createElementVNode("button", {
        class: "action-button primary",
        onClick: renderCache[0] || (renderCache[0] = input_19 => buildList_2())
      }, [...(renderCache[10] || (renderCache[10] = [createElementVNode("svg", {
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        "stroke-width": "2"
      }, [createElementVNode("line", {
        x1: "12",
        y1: "5",
        x2: "12",
        y2: "19"
      }), createElementVNode("line", {
        x1: "5",
        y1: "12",
        x2: "19",
        y2: "12"
      })], -1), createTextVNode(" 新建场次 ", -1)]))])])])]), loading.value ? (openBlock(), createElementBlock("div", loadingContainerProps, [...(renderCache[12] || (renderCache[12] = [createElementVNode("div", {
        class: "loading-spinner"
      }, null, -1), createElementVNode("p", null, "加载中...", -1)]))])) : (openBlock(), createElementBlock(Fragment, {
        key: 1
      }, [rounds.value.length === 0 ? (openBlock(), createElementBlock("div", emptyContainerProps, [renderCache[13] || (renderCache[13] = createElementVNode("div", {
        class: "empty-icon"
      }, [createElementVNode("svg", {
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        "stroke-width": "1.5"
      }, [createElementVNode("path", {
        d: "M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"
      })])], -1)), renderCache[14] || (renderCache[14] = createElementVNode("h2", null, "还没有任何辩论场次", -1)), renderCache[15] || (renderCache[15] = createElementVNode("p", null, "点击右上角「新建场次」开始录入", -1)), createElementVNode("button", {
        class: "empty-action-btn",
        onClick: renderCache[1] || (renderCache[1] = input_20 => buildList_2())
      }, "新建第一场")])) : (openBlock(), createElementBlock("div", roundsListProps, [(openBlock(!0), createElementBlock(Fragment, null, renderList(rounds.value, roundItem_6 => (openBlock(), createElementBlock("article", {
        key: roundItem_6.id,
        class: normalizeClass(["round-card", {
          active: roundItem_6.isActive === 1,
          locked: roundItem_6.locked === 1
        }])
      }, [createElementVNode("header", cardHeadProps, [createElementVNode("div", badgesProps, [createElementVNode("span", badgeProps, "第 " + toDisplayString(roundItem_6.displayOrder) + " 场", 1), roundItem_6.isActive === 1 ? (openBlock(), createElementBlock("span", badgeProps_2, "激活中")) : createCommentVNode("", !0), roundItem_6.locked === 1 ? (openBlock(), createElementBlock("span", badgeProps_3, "已锁票")) : createCommentVNode("", !0), roundItem_6.publicDisplay === 1 ? (openBlock(), createElementBlock("span", badgeProps_4, "大屏公开")) : createCommentVNode("", !0)]), createElementVNode("h3", cardTopicProps, toDisplayString(roundItem_6.topic), 1), createElementVNode("div", cardSidesProps, [createElementVNode("span", sideProps, toDisplayString(roundItem_6.sideAName), 1), renderCache[16] || (renderCache[16] = createElementVNode("span", {
        class: "vs"
      }, "vs", -1)), createElementVNode("span", sideProps_2, toDisplayString(roundItem_6.sideBName), 1)])]), createElementVNode("div", debatersProps, [createElementVNode("div", dcolProps, [renderCache[17] || (renderCache[17] = createElementVNode("h4", null, "正方", -1)), createElementVNode("div", dchipsProps, [(openBlock(!0), createElementBlock(Fragment, null, renderList(buildList(roundItem_6, "A"), position_2 => (openBlock(), createElementBlock("span", {
        key: position_2.id,
        class: "dchip"
      }, toDisplayString(position_2.position || "辩手") + "·" + toDisplayString(position_2.name), 1))), 128))])]), createElementVNode("div", dcolProps_2, [renderCache[18] || (renderCache[18] = createElementVNode("h4", null, "反方", -1)), createElementVNode("div", dchipsProps_2, [(openBlock(!0), createElementBlock(Fragment, null, renderList(buildList(roundItem_6, "B"), position_3 => (openBlock(), createElementBlock("span", {
        key: position_3.id,
        class: "dchip"
      }, toDisplayString(position_3.position || "辩手") + "·" + toDisplayString(position_3.name), 1))), 128))])])]), roundItem_6.isActive === 1 && unref(activeRoundData) && unref(activeRoundData).roundId === roundItem_6.id ? (openBlock(), createElementBlock("div", liveBlockProps, [createElementVNode("div", liveHeaderProps, [createElementVNode("span", liveTotalProps, [renderCache[19] || (renderCache[19] = createTextVNode(" 实时 ", -1)), createElementVNode("b", null, toDisplayString(unref(activeRoundData).totalVotes), 1), renderCache[20] || (renderCache[20] = createTextVNode(" 票 ", -1))]), createElementVNode("span", {
        class: normalizeClass(["live-timer", {
          urgent: (unref(activeRoundData).secondsLeft ?? 0) < 60 && !unref(activeRoundData).locked
        }])
      }, toDisplayString(unref(activeRoundData).locked ? "已锁票" : `剩余 ${formatTime(unref(activeRoundData).secondsLeft)}`), 3)]), createElementVNode("div", liveBarsProps, [createElementVNode("div", lbRowProps, [createElementVNode("span", lbNameProps, toDisplayString(unref(activeRoundData).sideAName), 1), createElementVNode("div", lbTrackProps, [createElementVNode("div", {
        class: "lb-fill a",
        style: resolveComponentLoose({
          width: checkCondition(unref(activeRoundData).supportA) + "%"
        })
      }, null, 4)]), createElementVNode("span", lbNumProps, toDisplayString(unref(activeRoundData).supportA), 1)]), createElementVNode("div", lbRowProps_2, [createElementVNode("span", lbNameProps_2, toDisplayString(unref(activeRoundData).sideBName), 1), createElementVNode("div", lbTrackProps_2, [createElementVNode("div", {
        class: "lb-fill b",
        style: resolveComponentLoose({
          width: checkCondition(unref(activeRoundData).supportB) + "%"
        })
      }, null, 4)]), createElementVNode("span", lbNumProps_2, toDisplayString(unref(activeRoundData).supportB), 1)])]), createElementVNode("div", liveDebatersProps, [(openBlock(!0), createElementBlock(Fragment, null, renderList(unref(activeRoundData).debaterVotes, side_2 => (openBlock(), createElementBlock("div", {
        key: side_2.id,
        class: normalizeClass(["ld-chip", side_2.side === "A" ? "a" : "b"])
      }, [createElementVNode("span", ldNameProps, toDisplayString(side_2.name), 1), createElementVNode("span", ldVotesProps, toDisplayString(side_2.votes), 1)], 2))), 128))])])) : createCommentVNode("", !0), createElementVNode("div", urlsProps, [createElementVNode("div", urlRowProps, [renderCache[21] || (renderCache[21] = createElementVNode("span", {
        class: "url-label"
      }, "观众投票", -1)), createElementVNode("code", urlCodeProps, toDisplayString(helperFn16(roundItem_6.id)), 1), createElementVNode("button", {
        class: "url-copy",
        onClick: item_13 => helperFn15(helperFn16(roundItem_6.id), "观众投票链接")
      }, "复制", 8, clickProps)]), createElementVNode("div", urlRowProps_2, [renderCache[22] || (renderCache[22] = createElementVNode("span", {
        class: "url-label"
      }, "投屏二维码", -1)), createElementVNode("code", urlCodeProps_2, toDisplayString(helperFn17(roundItem_6.id)), 1), createElementVNode("button", {
        class: "url-copy",
        onClick: item_14 => helperFn15(helperFn17(roundItem_6.id), "投屏二维码链接")
      }, "复制", 8, clickProps_2), createElementVNode("a", {
        class: "url-open",
        href: helperFn17(roundItem_6.id),
        target: "_blank"
      }, "打开", 8, hrefProps)]), createElementVNode("div", urlRowProps_3, [renderCache[23] || (renderCache[23] = createElementVNode("span", {
        class: "url-label"
      }, "实时结果", -1)), createElementVNode("code", urlCodeProps_3, toDisplayString(helperFn18(roundItem_6.id)), 1), createElementVNode("button", {
        class: "url-copy",
        onClick: item_15 => helperFn15(helperFn18(roundItem_6.id), "实时结果链接")
      }, "复制", 8, clickProps_3), createElementVNode("a", {
        class: "url-open",
        href: helperFn18(roundItem_6.id),
        target: "_blank"
      }, "打开", 8, hrefProps_2)]), createElementVNode("div", urlRowProps_4, [renderCache[24] || (renderCache[24] = createElementVNode("span", {
        class: "url-label"
      }, "操作员密码", -1)), createElementVNode("code", urlCodeProps_4, toDisplayString(roundItem_6.accessPassword || "—"), 1), createElementVNode("button", {
        class: "url-copy",
        onClick: input_24 => helperFn15(roundItem_6.accessPassword || "", "操作员密码")
      }, "复制", 8, clickProps_4), createElementVNode("button", {
        class: "url-copy warn",
        onClick: input_25 => loadData_2(roundItem_6)
      }, "重新生成", 8, clickProps_5)])]), createElementVNode("footer", cardActionsProps, [roundItem_6.isActive !== 1 ? (openBlock(), createElementBlock("button", {
        key: 0,
        class: "act-btn primary",
        onClick: input_26 => helperFn4(roundItem_6)
      }, " 激活并开始 ", 8, clickProps_6)) : createCommentVNode("", !0), roundItem_6.isActive === 1 ? (openBlock(), createElementBlock("button", {
        key: 1,
        class: "act-btn",
        onClick: input_27 => helperFn7(roundItem_6)
      }, " 重置倒计时 ", 8, clickProps_7)) : createCommentVNode("", !0), roundItem_6.isActive === 1 && roundItem_6.locked !== 1 ? (openBlock(), createElementBlock("button", {
        key: 2,
        class: "act-btn warn",
        onClick: input_28 => helperFn5(roundItem_6)
      }, " 立即锁票 ", 8, clickProps_8)) : createCommentVNode("", !0), roundItem_6.locked === 1 ? (openBlock(), createElementBlock("button", {
        key: 3,
        class: "act-btn",
        onClick: input_29 => helperFn8(roundItem_6)
      }, " 解锁再开 5 分钟 ", 8, clickProps_9)) : createCommentVNode("", !0), createElementVNode("button", {
        class: "act-btn",
        onClick: input_30 => buildList_2(roundItem_6)
      }, "编辑", 8, clickProps_10), createElementVNode("button", {
        class: "act-btn danger",
        onClick: input_31 => helperFn9(roundItem_6)
      }, "删除", 8, clickProps_11)])], 2))), 128))]))], 64))])]), createVNode(PageFooter), editDialogOpen.value ? (openBlock(), createElementBlock("div", {
        key: 0,
        class: "modal-mask",
        onClick: withModifiers(onClick_2, ["self"])
      }, [createElementVNode("div", modalProps, [createElementVNode("header", modalHeadProps, [createElementVNode("h2", null, toDisplayString(editingRound.value?.id ? "编辑场次" : "新建场次"), 1), createElementVNode("button", {
        class: "modal-close",
        onClick: onClick_2
      }, [...(renderCache[25] || (renderCache[25] = [createElementVNode("svg", {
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
      })], -1)]))])]), createElementVNode("div", modalBodyProps, [createElementVNode("div", formGroupProps, [renderCache[26] || (renderCache[26] = createElementVNode("label", {
        class: "form-label"
      }, "辩题", -1)), withDirectives(createElementVNode("input", {
        "onUpdate:modelValue": renderCache[2] || (renderCache[2] = input_32 => roundForm.value.topic = input_32),
        type: "text",
        class: "form-input",
        placeholder: "例：高中生应不应该谈恋爱"
      }, null, 512), [[vModelText, roundForm.value.topic]])]), createElementVNode("div", formRowProps, [createElementVNode("div", formGroupProps_2, [renderCache[27] || (renderCache[27] = createElementVNode("label", {
        class: "form-label"
      }, "正方名称", -1)), withDirectives(createElementVNode("input", {
        "onUpdate:modelValue": renderCache[3] || (renderCache[3] = input_33 => roundForm.value.sideAName = input_33),
        type: "text",
        class: "form-input"
      }, null, 512), [[vModelText, roundForm.value.sideAName]])]), createElementVNode("div", formGroupProps_3, [renderCache[28] || (renderCache[28] = createElementVNode("label", {
        class: "form-label"
      }, "反方名称", -1)), withDirectives(createElementVNode("input", {
        "onUpdate:modelValue": renderCache[4] || (renderCache[4] = input_34 => roundForm.value.sideBName = input_34),
        type: "text",
        class: "form-input"
      }, null, 512), [[vModelText, roundForm.value.sideBName]])])]), createElementVNode("div", formRowProps_2, [createElementVNode("div", formGroupProps_4, [renderCache[29] || (renderCache[29] = createElementVNode("label", {
        class: "form-label"
      }, "顺序", -1)), withDirectives(createElementVNode("input", {
        "onUpdate:modelValue": renderCache[5] || (renderCache[5] = input_35 => roundForm.value.displayOrder = input_35),
        type: "number",
        class: "form-input"
      }, null, 512), [[vModelText, roundForm.value.displayOrder, void 0, {
        number: !0
      }]])]), createElementVNode("div", formGroupProps_5, [renderCache[30] || (renderCache[30] = createElementVNode("label", {
        class: "form-label"
      }, "投票时长（秒）", -1)), withDirectives(createElementVNode("input", {
        "onUpdate:modelValue": renderCache[6] || (renderCache[6] = input_36 => roundForm.value.voteDurationSeconds = input_36),
        type: "number",
        class: "form-input"
      }, null, 512), [[vModelText, roundForm.value.voteDurationSeconds, void 0, {
        number: !0
      }]])])]), createElementVNode("label", checkboxRowProps, [withDirectives(createElementVNode("input", {
        "onUpdate:modelValue": renderCache[7] || (renderCache[7] = input_37 => roundForm.value.publicDisplay = input_37),
        type: "checkbox"
      }, null, 512), [[deepWatchOptions, roundForm.value.publicDisplay]]), renderCache[31] || (renderCache[31] = createElementVNode("span", null, "允许大屏公开展示（观众可访问 /vote/display）", -1))]), createElementVNode("div", debaterEditorProps, [createElementVNode("div", decColProps, [createElementVNode("div", decHeadProps, [renderCache[32] || (renderCache[32] = createElementVNode("h4", null, "正方辩手", -1)), createElementVNode("button", {
        type: "button",
        class: "add-btn",
        onClick: renderCache[8] || (renderCache[8] = input_38 => helperFn12("A"))
      }, "+ 添加")]), createElementVNode("div", dRowListProps, [(openBlock(!0), createElementBlock(Fragment, null, renderList(sideADebaters.value, (position_4, renderCache_2) => (openBlock(), createElementBlock("div", {
        key: `a-${renderCache_2}`,
        class: "d-row"
      }, [withDirectives(createElementVNode("input", {
        "onUpdate:modelValue": input_39 => position_4.position = input_39,
        class: "d-input d-position",
        placeholder: "一辩"
      }, null, 8, updatemodelValueProps), [[vModelText, position_4.position]]), withDirectives(createElementVNode("input", {
        "onUpdate:modelValue": input_40 => position_4.name = input_40,
        class: "d-input d-name",
        placeholder: "姓名"
      }, null, 8, updatemodelValueProps_2), [[vModelText, position_4.name]]), createElementVNode("button", {
        class: "d-remove",
        onClick: input_41 => buildList_3(position_4),
        type: "button"
      }, "×", 8, clickProps_12)]))), 128))])]), createElementVNode("div", decColProps_2, [createElementVNode("div", decHeadProps_2, [renderCache[33] || (renderCache[33] = createElementVNode("h4", null, "反方辩手", -1)), createElementVNode("button", {
        type: "button",
        class: "add-btn",
        onClick: renderCache[9] || (renderCache[9] = input_42 => helperFn12("B"))
      }, "+ 添加")]), createElementVNode("div", dRowListProps_2, [(openBlock(!0), createElementBlock(Fragment, null, renderList(sideBDebaters.value, (position_5, renderCache_3) => (openBlock(), createElementBlock("div", {
        key: `b-${renderCache_3}`,
        class: "d-row"
      }, [withDirectives(createElementVNode("input", {
        "onUpdate:modelValue": input_43 => position_5.position = input_43,
        class: "d-input d-position",
        placeholder: "一辩"
      }, null, 8, updatemodelValueProps_3), [[vModelText, position_5.position]]), withDirectives(createElementVNode("input", {
        "onUpdate:modelValue": input_44 => position_5.name = input_44,
        class: "d-input d-name",
        placeholder: "姓名"
      }, null, 8, updatemodelValueProps_4), [[vModelText, position_5.name]]), createElementVNode("button", {
        class: "d-remove",
        onClick: input_45 => buildList_3(position_5),
        type: "button"
      }, "×", 8, clickProps_13)]))), 128))])])])]), createElementVNode("footer", modalFootProps, [createElementVNode("button", {
        class: "modal-btn ghost",
        onClick: onClick_2
      }, "取消"), createElementVNode("button", {
        class: "modal-btn primary",
        disabled: savingDebaters.value,
        onClick: onClick_3
      }, toDisplayString(savingDebaters.value ? "保存中…" : "保存"), 9, disabledProps)])])])) : createCommentVNode("", !0)]));
    }
  }),
  it = applyScopeId(Ze, [["__scopeId", "data-v-57edda93"]]);

export { it }
export default it
</script>
