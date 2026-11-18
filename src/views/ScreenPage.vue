<script>
/**
 * ScreenPage —— 逆向还原组件
 * 来源 chunk: ScreenPage-D-8ErF3w.js
 * 路由: /tally/screen/:id   name=tally-screen   层级=1   需登录=否
 * 职责: 实时唱票
 * 说明: 保留原编译后的 render 函数（真实 Vue3 运行时 API 调用）。
 *       转写为 template 风险极高且无法保证与原始 DOM/动画 100% 一致，
 *       故按还原规范保留 render 并标注；setup 业务逻辑为原产物逐句还原。
 */
/*!
 * 页面模块：实时唱票（ScreenPage-D）
 * 路由：/tally/screen/:id   name=tally-screen   层级=1   需登录=否
 * 功能：公开的「实时唱票」页面，承载该业务模块的视图与交互逻辑。
 * 来源：assets/ScreenPage-D-8ErF3w.js    站点：https://xmyzstudent.com/    日期：2026-07-21
 */
/* 导入：应用入口模块 —— Vue 运行时渲染辅助 / 全局状态(useUserStore) / 路由(useRouter) / Toast(useToast) 等 */
import { defineComponent, ref, useRoute, onMounted, onBeforeUnmount, computed, watch, createElementBlock, createElementVNode, createStaticVNode, unref, Fragment, toDisplayString, renderList, normalizeClass, resolveComponentLoose, openBlock, applyScopeId } from "@/shared/runtime";
/* 导入：本地模块 useTallySocket（站点内功能模块） */
import { createTallySocket } from "@/composables/useTallySocket";
/* 导入：本地模块 tally（站点内功能模块） */
// 原产物此处为 CSS 副作用导入，已迁移到组件 <style src> 引用
/* 模板属性配置：screen-header */
/* 模板属性配置：title */
/* 模板属性配置：chart-wrapper */
/* 模板属性配置：empty */
/* 模板属性配置：chart */
/* 模板属性配置：y-ticks */
/* 模板属性配置：y-label */
/* 模板属性配置：bars-area */
/* 模板属性配置：x-labels */
/* 模板属性配置：cand-name */
/* 模板属性配置：loading */
const ScreenPageConfig = {
    class: "screen-root"
  },
  ScreenPageConfig_2 = {
    class: "screen-header"
  },
  ScreenPageConfig_3 = {
    class: "title"
  },
  ScreenPageConfig_4 = {
    class: "chart-wrapper"
  },
  ScreenPageConfig_5 = {
    key: 0,
    class: "empty"
  },
  ScreenPageConfig_6 = {
    key: 1,
    class: "chart"
  },
  ScreenPageConfig_7 = {
    class: "y-ticks"
  },
  ScreenPageConfig_8 = {
    class: "y-label"
  },
  ScreenPageConfig_9 = {
    class: "bars-area"
  },
  ScreenPageConfig_10 = {
    class: "x-labels"
  },
  ScreenPageConfig_11 = {
    class: "cand-name"
  },
  local_zba0 = {
    key: 1,
    class: "loading"
  },
  titleProps = ["title"],
  staticProps0 = {
    key: 0,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    "stroke-width": "2",
    "stroke-linecap": "round",
    "stroke-linejoin": "round"
  },
  staticProps1 = {
    key: 1,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    "stroke-width": "2",
    "stroke-linecap": "round",
    "stroke-linejoin": "round"
  },
  connTextProps = {
    class: "conn-text"
  },
  local_zba1 = "tally-screen-mode",
  le = defineComponent({
    __name: "ScreenPage",
    setup(item_3) {
      const route = useRoute(),
        routeId = ref(Number(route.params.id) || null),
        isFullscreenElement = ref(!1);
      function handleFullscreenchange() {
        isFullscreenElement.value = !!document.fullscreenElement;
      }
      function onClick_2() {
        document.fullscreenElement ? document.exitFullscreen().catch(() => {}) : document.documentElement.requestFullscreen().catch(() => {});
      }
      onMounted(() => {
        document.body.classList.add(local_zba1), document.addEventListener("fullscreenchange", handleFullscreenchange);
      }), onBeforeUnmount(() => {
        document.body.classList.remove(local_zba1), document.removeEventListener("fullscreenchange", handleFullscreenchange), document.fullscreenElement && document.exitFullscreen().catch(() => {});
      });
      const {
          snapshot: tallySocketResponse,
          connected: tallySocketResponse_2
        } = createTallySocket(routeId),
        computedState = computed(() => [...(tallySocketResponse.value?.candidates || [])].sort((a, b) => a.displayOrder - b.displayOrder)),
        computedState_2 = computed(() => {
          const reducedTotal = computedState.value.reduce((acc, cur) => Math.max(acc, cur.voteCount), 0),
            maxValue = Math.max(reducedTotal * 1.2, 10);
          return roundToStep(maxValue);
        }),
        computedState_3 = computed(() => {
          const list = [];
          for (let num = 5; num >= 0; num--) list.push(computedState_2.value * num / 5);
          return list;
        });
      function roundToStep(input_2) {
        if (input_2 <= 0) return 10;
        let numValue;
        return input_2 < 25 ? numValue = 5 : input_2 < 60 ? numValue = 10 : input_2 < 150 ? numValue = 25 : input_2 < 300 ? numValue = 50 : input_2 < 600 ? numValue = 100 : input_2 < 1500 ? numValue = 250 : input_2 < 3e3 ? numValue = 500 : input_2 < 8e3 ? numValue = 1e3 : numValue = 2500, Math.max(numValue, Math.ceil(input_2 / numValue) * numValue);
      }
      const voteDelta = ref([]),
        candidateMap = ref({});
      watch(() => tallySocketResponse.value?.candidates, watchSource => {
        if (watchSource) for (const candidate of watchSource) {
          const prevVoteCount = candidateMap.value[candidate.id];
          if (prevVoteCount !== void 0 && prevVoteCount !== candidate.voteCount) {
            const voteDiff = candidate.voteCount - prevVoteCount,
              text = `${candidate.id}-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
            voteDelta.value.push({
              id: text,
              candidateId: candidate.id,
              delta: voteDiff
            }), window.setTimeout(() => {
              voteDelta.value = voteDelta.value.filter(item => item.id !== text);
            }, 1400);
          }
          candidateMap.value[candidate.id] = candidate.voteCount;
        }
      }, {
        deep: !0,
        immediate: !0
      });
      function buildList(input_4) {
        return voteDelta.value.filter(item_2 => item_2.candidateId === input_4);
      }
      function helperFn5(targetId) {
        return targetId > 0 ? `+${targetId}` : `${targetId}`;
      }
      function checkCondition(candidate_2) {
        return computedState_2.value <= 0 ? 0 : Math.min(100, candidate_2.voteCount / computedState_2.value * 100);
      }
      return /* 渲染函数：构建组件模板 DOM 结构 */(item_4, renderCache) => (openBlock(), createElementBlock("div", ScreenPageConfig, [unref(tallySocketResponse) ? (openBlock(), createElementBlock(Fragment, {
        key: 0
      }, [createElementVNode("header", ScreenPageConfig_2, [createElementVNode("h1", ScreenPageConfig_3, toDisplayString(unref(tallySocketResponse).title), 1)]), createElementVNode("main", ScreenPageConfig_4, [computedState.value.length === 0 ? (openBlock(), createElementBlock("p", ScreenPageConfig_5, "暂无候选人")) : (openBlock(), createElementBlock("div", ScreenPageConfig_6, [createElementVNode("div", ScreenPageConfig_7, [(openBlock(!0), createElementBlock(Fragment, null, renderList(computedState_3.value, (listItem, renderCache_2) => (openBlock(), createElementBlock("div", {
        key: renderCache_2,
        class: "y-tick",
        style: resolveComponentLoose({
          top: `${renderCache_2 / (computedState_3.value.length - 1) * 100}%`
        })
      }, [createElementVNode("span", ScreenPageConfig_8, toDisplayString(Math.round(listItem)), 1)], 4))), 128))]), createElementVNode("div", ScreenPageConfig_9, [(openBlock(!0), createElementBlock(Fragment, null, renderList(computedState_3.value, (listItem_2, renderCache_3) => (openBlock(), createElementBlock("div", {
        key: `g-${renderCache_3}`,
        class: "gridline",
        style: resolveComponentLoose({
          top: `${renderCache_3 / (computedState_3.value.length - 1) * 100}%`
        })
      }, null, 4))), 128)), (openBlock(!0), createElementBlock(Fragment, null, renderList(computedState.value, candidate_3 => (openBlock(), createElementBlock("div", {
        key: candidate_3.id,
        class: "bar-cell"
      }, [createElementVNode("div", {
        class: "vote-label",
        style: resolveComponentLoose({
          bottom: `${checkCondition(candidate_3)}%`
        })
      }, toDisplayString(candidate_3.voteCount), 5), createElementVNode("div", {
        class: "popups",
        style: resolveComponentLoose({
          bottom: `${checkCondition(candidate_3)}%`
        })
      }, [(openBlock(!0), createElementBlock(Fragment, null, renderList(buildList(candidate_3.id), voteDelta_2 => (openBlock(), createElementBlock("span", {
        key: voteDelta_2.id,
        class: normalizeClass(["popup", voteDelta_2.delta > 0 ? "positive" : "negative"])
      }, toDisplayString(helperFn5(voteDelta_2.delta)), 3))), 128))], 4), createElementVNode("div", {
        class: "bar",
        style: resolveComponentLoose({
          height: `${checkCondition(candidate_3)}%`
        })
      }, null, 4)]))), 128))]), renderCache[0] || (renderCache[0] = createElementVNode("div", {
        class: "axis-spacer"
      }, null, -1)), createElementVNode("div", ScreenPageConfig_10, [(openBlock(!0), createElementBlock(Fragment, null, renderList(computedState.value, listItem_3 => (openBlock(), createElementBlock("div", {
        key: `xl-${listItem_3.id}`,
        class: "x-label"
      }, [createElementVNode("span", ScreenPageConfig_11, toDisplayString(listItem_3.name), 1)]))), 128))])]))])], 64)) : (openBlock(), createElementBlock("div", local_zba0, "加载中...")), createElementVNode("button", {
        class: "fullscreen-btn",
        title: isFullscreenElement.value ? "退出全屏" : "进入全屏",
        onClick: onClick_2
      }, [isFullscreenElement.value ? (openBlock(), createElementBlock("svg", staticProps1, [...(renderCache[2] || (renderCache[2] = [createElementVNode("path", {
        d: "M8 3v5H3"
      }, null, -1), createElementVNode("path", {
        d: "M16 3v5h5"
      }, null, -1), createElementVNode("path", {
        d: "M8 21v-5H3"
      }, null, -1), createElementVNode("path", {
        d: "M16 21v-5h5"
      }, null, -1)]))])) : (openBlock(), createElementBlock("svg", staticProps0, [...(renderCache[1] || (renderCache[1] = [createElementVNode("path", {
        d: "M3 8V3h5"
      }, null, -1), createElementVNode("path", {
        d: "M21 8V3h-5"
      }, null, -1), createElementVNode("path", {
        d: "M3 16v5h5"
      }, null, -1), createElementVNode("path", {
        d: "M21 16v5h-5"
      }, null, -1)]))]))], 8, titleProps), createElementVNode("div", {
        class: normalizeClass(["conn-indicator", {
          ok: unref(tallySocketResponse_2)
        }])
      }, [renderCache[3] || (renderCache[3] = createElementVNode("span", {
        class: "dot"
      }, null, -1)), createElementVNode("span", connTextProps, toDisplayString(unref(tallySocketResponse_2) ? "已连接" : "重连中…"), 1)], 2), renderCache[4] || (renderCache[4] = createStaticVNode('<div class="bg-aurora" aria-hidden="true" data-v-8dd12e5f><div class="blob blob-1" data-v-8dd12e5f></div><div class="blob blob-2" data-v-8dd12e5f></div><div class="blob blob-3" data-v-8dd12e5f></div><div class="blob blob-4" data-v-8dd12e5f></div></div>', 1))]));
    }
  }),
  re = applyScopeId(le, [["__scopeId", "data-v-8dd12e5f"]]);

export { re }
export default re
</script>
