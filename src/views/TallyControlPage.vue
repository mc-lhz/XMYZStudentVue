<script>
/**
 * TallyControlPage —— 逆向还原组件
 * 来源 chunk: TallyControlPage-CBBTMqC8.js
 * 路由: /admin/tally/activities/:id/control   name=admin-tally-control   层级=3   需登录=是
 * 职责: 唱票控制台
 * 说明: 保留原编译后的 render 函数（真实 Vue3 运行时 API 调用）。
 *       转写为 template 风险极高且无法保证与原始 DOM/动画 100% 一致，
 *       故按还原规范保留 render 并标注；setup 业务逻辑为原产物逐句还原。
 */
/*!
 * 页面模块：唱票控制台（TallyControlPage）
 * 路由：/admin/tally/activities/:id/control   name=admin-tally-control   层级=3   需登录=是
 * 功能：登录后的「唱票控制台」页面，承载该业务模块的视图与交互逻辑。
 * 来源：assets/TallyControlPage-CBBTMqC8.js    站点：https://xmyzstudent.com/    日期：2026-07-21
 */
/* 导入：应用入口模块 —— Vue 运行时渲染辅助 / 全局状态(useUserStore) / 路由(useRouter) / Toast(useToast) 等 */
import { defineComponent, ref, useRoute, computed, onMounted, createElementBlock, createVNode, createElementVNode, createCommentVNode, toDisplayString, unref, normalizeClass, createTextVNode, withCtx, resolveComponent, Fragment, renderList, useToast, withDirectives, vModelText, withKeys, openBlock, applyScopeId } from "@/shared/runtime";
/* 导入：通用组件 —— 页面公共头部组件 */
import { PageHeader } from "@/components/PageHeader.vue";
/* 导入：本地模块 tally（站点内功能模块） */
import { getAdminTallyActivitiesRecords, undoAdminTallyActivities, voteAdminTallyCandidates as voteAdminTallyCandidates } from "@/api/tally";
/* 导入：本地模块 useTallySocket（站点内功能模块） */
import { createTallySocket as createTallySocket } from "@/composables/useTallySocket";
const pageContainerProps = {
    class: "page-container"
  },
  controlMainProps = {
    class: "control-main"
  },
  topbarProps = {
    class: "topbar"
  },
  topbarLeftProps = {
    class: "topbar-left"
  },
  controlTitleProps = {
    class: "control-title"
  },
  topbarMetaProps = {
    class: "topbar-meta"
  },
  topbarRightProps = {
    class: "topbar-right"
  },
  disabledProps = ["disabled"],
  bannerProps = {
    key: 0,
    class: "banner warn"
  },
  loadingBlockProps = {
    key: 1,
    class: "loading-block"
  },
  emptyBlockProps = {
    key: 2,
    class: "empty-block"
  },
  candidatesGridProps = {
    key: 3,
    class: "candidates-grid"
  },
  candHeadProps = {
    class: "cand-head"
  },
  candNumberProps = {
    class: "cand-number"
  },
  candNameProps = {
    class: "cand-name"
  },
  candVotesProps = {
    class: "cand-votes"
  },
  candActionsProps = {
    class: "cand-actions"
  },
  disabledclickProps = ["disabled", "onClick"],
  disabledclickProps_2 = ["disabled", "onClick"],
  disabledclickProps_3 = ["disabled", "onClick"],
  disabledclickProps_4 = ["disabled", "onClick"],
  customWrapProps = {
    class: "custom-wrap"
  },
  updatemodelValuedisabledkeydownProps = ["onUpdate:modelValue", "disabled", "onKeydown"],
  disabledclickProps_5 = ["disabled", "onClick"],
  logSectionProps = {
    class: "log-section"
  },
  logHeadProps = {
    class: "log-head"
  },
  disabledProps_2 = ["disabled"],
  logEmptyProps = {
    key: 0,
    class: "log-empty"
  },
  logListProps = {
    key: 1,
    class: "log-list"
  },
  logTimeProps = {
    class: "log-time"
  },
  logCandProps = {
    class: "log-cand"
  },
  Be = defineComponent({
    __name: "TallyControlPage",
    setup(item) {
      const route = useRoute(),
        useToast1 = useToast(),
        routeId = ref(Number(route.params.id) || null),
        {
          snapshot: tallySocketResponse,
          connected: tallySocketResponse_2
        } = createTallySocket(routeId),
        segments = ref([]),
        disabledFilter = ref(!1),
        isNumValue_2 = ref(!1),
        refVal5 = ref({}),
        id_2 = ref(null),
        computedState = computed(() => [...(tallySocketResponse.value?.candidates || [])].sort((a, b) => a.displayOrder - b.displayOrder)),
        computedState_2 = computed(() => tallySocketResponse.value?.status === 1);
      function helperFn0() {
        return routeId.value ? `${window.location.origin}/tally/screen/${routeId.value}` : null;
      }
      function onClick_2() {
        const localValue_4 = helperFn0();
        localValue_4 && navigator.clipboard.writeText(localValue_4).then(() => useToast1.success(`已复制大屏链接：${localValue_4}`), () => useToast1.error(`复制失败：${localValue_4}`));
      }
      function onClick_3() {
        const localValue_5 = helperFn0();
        localValue_5 && window.open(localValue_5, "_blank", "noopener,noreferrer");
      }
      const computedState_3 = computed(() => !computedState_2.value || !tallySocketResponse.value);
      function checkCondition(input_2) {
        return input_2 === void 0 ? "加载中" : input_2 === 0 ? "待开始" : input_2 === 1 ? "进行中" : "已结束";
      }
      function checkCondition_2(input_3) {
        return input_3 === void 0 || input_3 === 0 ? "pending" : input_3 === 1 ? "live" : "ended";
      }
      function formatTime(input_4) {
        if (!input_4) return "";
        const date = new Date(input_4),
          localValue_6 = String(date.getHours()).padStart(2, "0"),
          localValue_7 = String(date.getMinutes()).padStart(2, "0"),
          localValue_8 = String(date.getSeconds()).padStart(2, "0");
        return `${localValue_6}:${localValue_7}:${localValue_8}`;
      }
      async function onClick_4() {
        if (routeId.value) {
          disabledFilter.value = !0;
          try {
            const adminTallyActivitiesRecordsResponse = await getAdminTallyActivitiesRecords(routeId.value);
            adminTallyActivitiesRecordsResponse.data.code === 200 && (segments.value = (adminTallyActivitiesRecordsResponse.data.data || []).slice(0, 20));
          } catch {} finally {
            disabledFilter.value = !1;
          }
        }
      }
      async function loadData(item_2, extra) {
        if (!computedState_3.value) {
          if (!Number.isFinite(extra) || extra === 0) {
            useToast1.warning("票数变化不能为 0");
            return;
          }
          if (id_2.value !== item_2.id) {
            id_2.value = item_2.id;
            try {
              const adminTallyCandidatesResponse = await voteAdminTallyCandidates(item_2.id, extra);
              adminTallyCandidatesResponse.data.code === 200 ? await onClick_4() : useToast1.error(adminTallyCandidatesResponse.data.message || "录票失败");
            } catch (value) {
              useToast1.error(value?.message || "网络错误");
            } finally {
              id_2.value = null;
            }
          }
        }
      }
      async function calcValue(item_3) {
        const localValue_11 = refVal5.value[item_3.id],
          numValue = Number(localValue_11);
        if (!localValue_11 || !Number.isFinite(numValue) || numValue === 0) {
          useToast1.warning("请输入非 0 的整数");
          return;
        }
        await loadData(item_3, Math.trunc(numValue)), refVal5.value[item_3.id] = "";
      }
      async function onClick_5() {
        if (routeId.value && !isNumValue_2.value) {
          isNumValue_2.value = !0;
          try {
            const adminTallyActivitiesResponse = await undoAdminTallyActivities(routeId.value);
            adminTallyActivitiesResponse.data.code === 200 ? adminTallyActivitiesResponse.data.data ? (useToast1.success("已撤销最近一次操作"), await onClick_4()) : useToast1.info("无可撤销操作") : useToast1.error(adminTallyActivitiesResponse.data.message || "撤销失败");
          } catch (value_2) {
            useToast1.error(value_2?.message || "网络错误");
          } finally {
            isNumValue_2.value = !1;
          }
        }
      }
      return onMounted(() => {
        onClick_4();
      }), /* 渲染函数：构建组件模板 DOM 结构 */(item_4, renderCache) => {
        const routerLinkComponent = resolveComponent("router-link");
        return openBlock(), createElementBlock("div", pageContainerProps, [createVNode(PageHeader, {
          "back-to": "/admin/tally"
        }), createElementVNode("main", controlMainProps, [createElementVNode("div", topbarProps, [createElementVNode("div", topbarLeftProps, [createElementVNode("h1", controlTitleProps, toDisplayString(unref(tallySocketResponse)?.title || "加载中..."), 1), createElementVNode("div", topbarMetaProps, [createElementVNode("span", {
          class: normalizeClass(["badge", checkCondition_2(unref(tallySocketResponse)?.status)])
        }, toDisplayString(checkCondition(unref(tallySocketResponse)?.status)), 3), createElementVNode("span", {
          class: normalizeClass(["conn", {
            ok: unref(tallySocketResponse_2)
          }])
        }, [renderCache[0] || (renderCache[0] = createElementVNode("span", {
          class: "dot"
        }, null, -1)), createTextVNode(" " + toDisplayString(unref(tallySocketResponse_2) ? "已连接" : "断线重连中"), 1)], 2)])]), createElementVNode("div", topbarRightProps, [createVNode(routerLinkComponent, {
          to: "/admin/tally",
          class: "back-link"
        }, {
          default: withCtx(() => [...(renderCache[1] || (renderCache[1] = [createTextVNode("← 返回", -1)]))]),
          _: 1
        }), createElementVNode("button", {
          class: "screen-btn",
          onClick: onClick_3,
          title: "新窗口打开大屏"
        }, "打开大屏"), createElementVNode("button", {
          class: "screen-btn",
          onClick: onClick_2,
          title: "复制大屏链接"
        }, "复制链接"), createElementVNode("button", {
          class: "undo-btn",
          disabled: isNumValue_2.value || !unref(tallySocketResponse),
          onClick: onClick_5
        }, [renderCache[2] || (renderCache[2] = createElementVNode("svg", {
          viewBox: "0 0 24 24",
          fill: "none",
          stroke: "currentColor",
          "stroke-width": "2.5"
        }, [createElementVNode("path", {
          d: "M3 7v6h6"
        }), createElementVNode("path", {
          d: "M21 17a9 9 0 0 0-15-6.7L3 13"
        })], -1)), createTextVNode(" " + toDisplayString(isNumValue_2.value ? "撤销中..." : "撤销上一步"), 1)], 8, disabledProps)])]), unref(tallySocketResponse) && !computedState_2.value ? (openBlock(), createElementBlock("div", bannerProps, " 活动当前状态为「" + toDisplayString(checkCondition(unref(tallySocketResponse).status)) + "」，无法录票。请在活动配置页或活动列表将状态改为「进行中」。 ", 1)) : createCommentVNode("", !0), unref(tallySocketResponse) ? computedState.value.length === 0 ? (openBlock(), createElementBlock("div", emptyBlockProps, [...(renderCache[4] || (renderCache[4] = [createElementVNode("p", null, "此活动暂无候选人，请先到「配置候选人」页添加。", -1)]))])) : (openBlock(), createElementBlock("div", candidatesGridProps, [(openBlock(!0), createElementBlock(Fragment, null, renderList(computedState.value, candidate => (openBlock(), createElementBlock("article", {
          key: candidate.id,
          class: normalizeClass(["cand-card", {
            disabled: computedState_3.value,
            busy: id_2.value === candidate.id
          }])
        }, [createElementVNode("div", candHeadProps, [createElementVNode("div", candNumberProps, toDisplayString(candidate.number), 1), createElementVNode("div", candNameProps, toDisplayString(candidate.name), 1), createElementVNode("div", candVotesProps, toDisplayString(candidate.voteCount), 1)]), createElementVNode("div", candActionsProps, [createElementVNode("button", {
          class: "big-btn plus",
          disabled: computedState_3.value || id_2.value === candidate.id,
          onClick: input_7 => loadData(candidate, 1)
        }, "+1", 8, disabledclickProps), createElementVNode("button", {
          class: "big-btn plus",
          disabled: computedState_3.value || id_2.value === candidate.id,
          onClick: input_8 => loadData(candidate, 5)
        }, "+5", 8, disabledclickProps_2), createElementVNode("button", {
          class: "big-btn plus",
          disabled: computedState_3.value || id_2.value === candidate.id,
          onClick: input_9 => loadData(candidate, 10)
        }, "+10", 8, disabledclickProps_3), createElementVNode("button", {
          class: "big-btn minus",
          disabled: computedState_3.value || id_2.value === candidate.id,
          onClick: input_10 => loadData(candidate, -1)
        }, "-1", 8, disabledclickProps_4), createElementVNode("div", customWrapProps, [withDirectives(createElementVNode("input", {
          "onUpdate:modelValue": item_5 => refVal5.value[candidate.id] = item_5,
          type: "number",
          class: "custom-input",
          placeholder: "自定义",
          disabled: computedState_3.value,
          onKeydown: withKeys(input_12 => calcValue(candidate), ["enter"])
        }, null, 40, updatemodelValuedisabledkeydownProps), [[vModelText, refVal5.value[candidate.id]]]), createElementVNode("button", {
          class: "apply-btn",
          disabled: computedState_3.value || id_2.value === candidate.id,
          onClick: input_13 => calcValue(candidate)
        }, " 应用 ", 8, disabledclickProps_5)])])], 2))), 128))])) : (openBlock(), createElementBlock("div", loadingBlockProps, [...(renderCache[3] || (renderCache[3] = [createElementVNode("div", {
          class: "loading-spinner"
        }, null, -1), createElementVNode("p", null, "正在连接实时唱票通道...", -1)]))])), createElementVNode("section", logSectionProps, [createElementVNode("div", logHeadProps, [renderCache[5] || (renderCache[5] = createElementVNode("h2", {
          class: "log-title"
        }, "操作日志", -1)), createElementVNode("button", {
          class: "log-refresh",
          disabled: disabledFilter.value,
          onClick: onClick_4
        }, toDisplayString(disabledFilter.value ? "刷新中..." : "刷新"), 9, disabledProps_2)]), segments.value.length === 0 ? (openBlock(), createElementBlock("div", logEmptyProps, "暂无操作记录")) : (openBlock(), createElementBlock("ul", logListProps, [(openBlock(!0), createElementBlock(Fragment, null, renderList(segments.value, voteDelta => (openBlock(), createElementBlock("li", {
          key: voteDelta.id,
          class: "log-item"
        }, [createElementVNode("span", logTimeProps, toDisplayString(formatTime(voteDelta.createdAt)), 1), createElementVNode("span", logCandProps, toDisplayString(voteDelta.candidateNumber) + " · " + toDisplayString(voteDelta.candidateName), 1), createElementVNode("span", {
          class: normalizeClass(["log-delta", voteDelta.delta >= 0 ? "up" : "down"])
        }, toDisplayString(voteDelta.delta > 0 ? `+${voteDelta.delta}` : voteDelta.delta), 3), createElementVNode("span", {
          class: normalizeClass(["log-type", voteDelta.type === 1 ? "undo" : "normal"])
        }, toDisplayString(voteDelta.type === 1 ? "撤销" : "普通"), 3)]))), 128))]))])])]);
      };
    }
  }),
  Re = applyScopeId(Be, [["__scopeId", "data-v-cec9ba62"]]);

export { Re }
export default Re
</script>
