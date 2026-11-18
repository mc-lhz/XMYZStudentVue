<script>
/**
 * CampaignResultsPage —— 逆向还原组件
 * 来源 chunk: CampaignResultsPage-BC-uSo4Y.js
 * 路由: /admin/campaigns/:id/results   name=admin-campaigns-results   层级=3   需登录=是
 * 职责: 投票结果
 * 说明: 保留原编译后的 render 函数（真实 Vue3 运行时 API 调用）。
 *       转写为 template 风险极高且无法保证与原始 DOM/动画 100% 一致，
 *       故按还原规范保留 render 并标注；setup 业务逻辑为原产物逐句还原。
 */
/*!
 * 页面模块：投票结果（CampaignResultsPage-BC）
 * 路由：/admin/campaigns/:id/results   name=admin-campaigns-results   层级=3   需登录=是
 * 功能：登录后的「投票结果」页面，承载该业务模块的视图与交互逻辑。
 * 来源：assets/CampaignResultsPage-BC-uSo4Y.js    站点：https://xmyzstudent.com/    日期：2026-07-21
 */
/* 导入：应用入口模块 —— Vue 运行时渲染辅助 / 全局状态(useUserStore) / 路由(useRouter) / Toast(useToast) 等 */
import { defineComponent, useUserStore, computed, useRoute, ref, onMounted, useToast, useRouter, createElementBlock, createVNode, createElementVNode, createCommentVNode, toDisplayString, createTextVNode, Fragment, renderList, normalizeClass, withCtx, Transition, openBlock, applyScopeId } from "@/shared/runtime";
/* 导入：本地模块 campaign（站点内功能模块） */
import { getCampaignsById as getCampaignsById, getAdminVotingCampaignsResults as getAdminVotingCampaignsResults } from "@/api/campaign";
/* 导入：通用组件 —— 页面公共头部组件 */
import { PageHeader } from "@/components/PageHeader.vue";
/* 导入：通用组件 —— 页面公共底部组件 */
import { PageFooter } from "@/components/PageFooter.vue";
/* 导入：通用组件 —— 面包屑导航组件 */
import { PageBreadcrumb } from "@/components/PageBreadcrumb.vue";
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
  headerTextProps = {
    class: "header-text"
  },
  pageSubtitleProps = {
    key: 0,
    class: "page-subtitle"
  },
  disabledProps = ["disabled"],
  staticProps0 = {
    key: 0,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    "stroke-width": "2"
  },
  exportSpinnerProps = {
    key: 1,
    class: "export-spinner"
  },
  loadingContainerProps = {
    key: 0,
    class: "loading-container"
  },
  statsGridProps = {
    class: "stats-grid"
  },
  statCardProps = {
    class: "stat-card"
  },
  statValueProps = {
    class: "stat-value"
  },
  statCardProps_2 = {
    class: "stat-card"
  },
  statValueProps_2 = {
    class: "stat-value"
  },
  statCardProps_3 = {
    class: "stat-card"
  },
  statValueProps_3 = {
    class: "stat-value"
  },
  disabledProps_2 = ["disabled"],
  staticProps0_2 = {
    key: 0,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    "stroke-width": "2"
  },
  exportSpinnerProps_2 = {
    key: 1,
    class: "export-spinner"
  },
  emptyContainerProps = {
    key: 0,
    class: "empty-container"
  },
  periodGroupsProps = {
    key: 1,
    class: "period-groups"
  },
  clickProps = ["onClick"],
  periodInfoProps = {
    class: "period-info"
  },
  periodNameProps = {
    class: "period-name"
  },
  periodCountProps = {
    class: "period-count"
  },
  buildingsListProps = {
    key: 0,
    class: "buildings-list"
  },
  clickProps_2 = ["onClick"],
  buildingInfoProps = {
    class: "building-info"
  },
  buildingNameProps = {
    class: "building-name"
  },
  buildingVotesProps = {
    class: "building-votes"
  },
  optionsListProps = {
    key: 0,
    class: "options-list"
  },
  noOptionsProps = {
    key: 0,
    class: "no-options"
  },
  rankIconProps = {
    key: 0,
    class: "rank-icon"
  },
  rankNumberProps = {
    key: 1,
    class: "rank-number"
  },
  optionMusicProps = {
    class: "option-music"
  },
  musicCoverProps = {
    class: "music-cover"
  },
  srcaltProps = ["src", "alt"],
  coverPlaceholderProps = {
    key: 1,
    class: "cover-placeholder"
  },
  musicInfoProps = {
    class: "music-info"
  },
  musicNameProps = {
    class: "music-name"
  },
  musicArtistProps = {
    class: "music-artist"
  },
  musicMetaProps = {
    class: "music-meta"
  },
  metaItemProps = {
    class: "meta-item"
  },
  metaItemProps_2 = {
    class: "meta-item"
  },
  optionVotesProps = {
    class: "option-votes"
  },
  voteValueProps = {
    class: "vote-value"
  },
  es = defineComponent({
    __name: "CampaignResultsPage",
    setup(item_7) {
      const useRouter1 = useRouter(),
        route = useRoute(),
        useUserStore1 = useUserStore(),
        useToast1 = useToast(),
        computedState = computed(() => Number(route.params.id)),
        isNumValue = ref(!0),
        isNumValue_2 = ref(!1),
        entry = ref(null),
        refVal4 = ref([]),
        refVal5 = ref(new Set()),
        refVal6 = ref(new Set());
      function checkCondition(input_2) {
        return input_2 === 1 ? "rank-gold" : input_2 === 2 ? "rank-silver" : input_2 === 3 ? "rank-bronze" : "";
      }
      function checkCondition_2(input_3) {
        return input_3 === 1 ? "🥇" : input_3 === 2 ? "🥈" : input_3 === 3 ? "🥉" : String(input_3);
      }
      const computedState_2 = computed(() => {
          let num = 0;
          return refVal4.value.forEach(item => {
            item.buildingResults.forEach(item_2 => {
              num += item_2.totalVotes;
            });
          }), num;
        }),
        computedState_3 = computed(() => {
          const set = new Set();
          return refVal4.value.forEach(item_3 => {
            item_3.buildingResults.forEach(item_4 => {
              set.add(item_4.buildingCode);
            });
          }), set.size;
        }),
        computedState_4 = computed(() => {
          let num = 0;
          return refVal4.value.forEach(item_5 => {
            item_5.buildingResults.forEach(item_6 => {
              num += item_6.options.length;
            });
          }), num;
        });
      function helperFn2(input_4) {
        refVal5.value.has(input_4) ? refVal5.value.delete(input_4) : refVal5.value.add(input_4);
      }
      function helperFn3(input_5) {
        return refVal5.value.has(input_5);
      }
      function helperFn4(targetId, extra) {
        return `${targetId}-${extra}`;
      }
      function helperFn5(input_7, extra_2) {
        const localValue_2 = helperFn4(input_7, extra_2);
        refVal6.value.has(localValue_2) ? refVal6.value.delete(localValue_2) : refVal6.value.add(localValue_2);
      }
      function helperFn6(input_8, extra_3) {
        return refVal6.value.has(helperFn4(input_8, extra_3));
      }
      async function loadData() {
        isNumValue.value = !0;
        try {
          const [localValue_3, localValue_4] = await Promise.all([getCampaignsById(computedState.value), getAdminVotingCampaignsResults(computedState.value)]);
          if (localValue_3.data.code === 200) entry.value = localValue_3.data.data;else {
            useToast1.error(localValue_3.data.message || "获取活动详情失败");
            return;
          }
          if (localValue_4.data.code === 200) {
            refVal4.value = localValue_4.data.data;
            const localValue_5 = refVal4.value[0];
            if (localValue_5) {
              refVal5.value.add(localValue_5.timePeriod.id);
              const buildingResultsEntry = localValue_5.buildingResults[0];
              buildingResultsEntry && refVal6.value.add(helperFn4(localValue_5.timePeriod.id, buildingResultsEntry.buildingCode));
            }
          } else useToast1.error(localValue_4.data.message || "获取投票结果失败");
        } catch {
          useToast1.error("获取投票结果失败");
        } finally {
          isNumValue.value = !1;
        }
      }
      const text = "https://api.xmyzstudent.com/api/v2";
      async function onClick_2() {
        if (!isNumValue_2.value) {
          isNumValue_2.value = !0;
          try {
            const item = localStorage.getItem("token"),
              obj = {};
            item && (obj.Authorization = `Bearer ${item}`);
            const fetchResponse = await fetch(`${text}/admin/voting/campaigns/${computedState.value}/export`, {
              method: "GET",
              headers: obj
            });
            if (!fetchResponse.ok) throw new Error("导出失败");
            const localValue_8 = fetchResponse.headers.get("Content-Disposition");
            let text1 = `voting-results-${computedState.value}.xlsx`;
            if (localValue_8) {
              const localValue_10 = localValue_8.match(/filename\*?=['"]?(?:UTF-8'')?([^;\r\n"']*)['"]?/i);
              localValue_10 && localValue_10[1] && (text1 = decodeURIComponent(localValue_10[1]));
            }
            const localValue_9 = await fetchResponse.blob(),
              objectURL = window.URL.createObjectURL(localValue_9),
              element = document.createElement("a");
            element.href = objectURL, element.download = text1, document.body.appendChild(element), element.click(), document.body.removeChild(element), window.URL.revokeObjectURL(objectURL), useToast1.success("导出成功");
          } catch {
            useToast1.error("导出失败，请稍后重试");
          } finally {
            isNumValue_2.value = !1;
          }
        }
      }
      return onMounted(() => {
        if (!useUserStore1.isLoggedIn || !useUserStore1.canManageCampaigns) {
          useToast1.error("无权访问此页面"), useRouter1.push("/");
          return;
        }
        loadData();
      }), /* 渲染函数：构建组件模板 DOM 结构 */(item_8, renderCache) => (openBlock(), createElementBlock("div", pageContainerProps, [createVNode(PageHeader, {
        "back-to": "/admin/campaigns"
      }), createElementVNode("main", pageContentProps, [createElementVNode("div", contentContainerProps, [createElementVNode("div", breadcrumbWrapperProps, [createVNode(PageBreadcrumb)]), createElementVNode("div", pageHeaderSectionProps, [createElementVNode("div", headerMainProps, [createElementVNode("div", headerTextProps, [renderCache[0] || (renderCache[0] = createElementVNode("h1", {
        class: "page-title"
      }, "投票结果", -1)), entry.value ? (openBlock(), createElementBlock("p", pageSubtitleProps, toDisplayString(entry.value.title), 1)) : createCommentVNode("", !0)]), createElementVNode("button", {
        class: "export-btn desktop-only",
        disabled: isNumValue_2.value || isNumValue.value,
        onClick: onClick_2
      }, [isNumValue_2.value ? createCommentVNode("", !0) : (openBlock(), createElementBlock("svg", staticProps0, [...(renderCache[1] || (renderCache[1] = [createElementVNode("path", {
        d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"
      }, null, -1), createElementVNode("polyline", {
        points: "7 10 12 15 17 10"
      }, null, -1), createElementVNode("line", {
        x1: "12",
        y1: "15",
        x2: "12",
        y2: "3"
      }, null, -1)]))])), isNumValue_2.value ? (openBlock(), createElementBlock("span", exportSpinnerProps)) : createCommentVNode("", !0), createTextVNode(" " + toDisplayString(isNumValue_2.value ? "导出中..." : "导出表格"), 1)], 8, disabledProps)])]), isNumValue.value ? (openBlock(), createElementBlock("div", loadingContainerProps, [...(renderCache[2] || (renderCache[2] = [createElementVNode("div", {
        class: "loading-spinner"
      }, null, -1), createElementVNode("p", null, "加载中...", -1)]))])) : (openBlock(), createElementBlock(Fragment, {
        key: 1
      }, [createElementVNode("div", statsGridProps, [createElementVNode("div", statCardProps, [createElementVNode("div", statValueProps, toDisplayString(computedState_2.value), 1), renderCache[3] || (renderCache[3] = createElementVNode("div", {
        class: "stat-label"
      }, "总投票数", -1))]), createElementVNode("div", statCardProps_2, [createElementVNode("div", statValueProps_2, toDisplayString(computedState_3.value), 1), renderCache[4] || (renderCache[4] = createElementVNode("div", {
        class: "stat-label"
      }, "宿舍楼数", -1))]), createElementVNode("div", statCardProps_3, [createElementVNode("div", statValueProps_3, toDisplayString(computedState_4.value), 1), renderCache[5] || (renderCache[5] = createElementVNode("div", {
        class: "stat-label"
      }, "候选音乐", -1))])]), createElementVNode("button", {
        class: "export-btn mobile-only",
        disabled: isNumValue_2.value || isNumValue.value,
        onClick: onClick_2
      }, [isNumValue_2.value ? createCommentVNode("", !0) : (openBlock(), createElementBlock("svg", staticProps0_2, [...(renderCache[6] || (renderCache[6] = [createElementVNode("path", {
        d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"
      }, null, -1), createElementVNode("polyline", {
        points: "7 10 12 15 17 10"
      }, null, -1), createElementVNode("line", {
        x1: "12",
        y1: "15",
        x2: "12",
        y2: "3"
      }, null, -1)]))])), isNumValue_2.value ? (openBlock(), createElementBlock("span", exportSpinnerProps_2)) : createCommentVNode("", !0), createTextVNode(" " + toDisplayString(isNumValue_2.value ? "导出中..." : "导出表格"), 1)], 8, disabledProps_2), refVal4.value.length === 0 ? (openBlock(), createElementBlock("div", emptyContainerProps, [...(renderCache[7] || (renderCache[7] = [createElementVNode("div", {
        class: "empty-icon"
      }, [createElementVNode("svg", {
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        "stroke-width": "1.5"
      }, [createElementVNode("path", {
        d: "M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
      })])], -1), createElementVNode("h2", null, "暂无投票数据", -1), createElementVNode("p", null, "该活动还没有收到任何投票", -1)]))])) : (openBlock(), createElementBlock("div", periodGroupsProps, [(openBlock(!0), createElementBlock(Fragment, null, renderList(refVal4.value, timePeriod_2 => (openBlock(), createElementBlock("div", {
        key: timePeriod_2.timePeriod.id,
        class: "period-group"
      }, [createElementVNode("div", {
        class: "period-header",
        onClick: item_9 => helperFn2(timePeriod_2.timePeriod.id)
      }, [createElementVNode("div", periodInfoProps, [createElementVNode("h3", periodNameProps, toDisplayString(timePeriod_2.timePeriod.name), 1), createElementVNode("span", periodCountProps, toDisplayString(timePeriod_2.buildingResults.length) + " 栋宿舍楼", 1)]), createElementVNode("div", {
        class: normalizeClass(["expand-icon", {
          expanded: helperFn3(timePeriod_2.timePeriod.id)
        }])
      }, [...(renderCache[8] || (renderCache[8] = [createElementVNode("svg", {
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        "stroke-width": "2"
      }, [createElementVNode("polyline", {
        points: "6 9 12 15 18 9"
      })], -1)]))], 2)], 8, clickProps), createVNode(Transition, {
        name: "expand"
      }, {
        default: withCtx(() => [helperFn3(timePeriod_2.timePeriod.id) ? (openBlock(), createElementBlock("div", buildingsListProps, [(openBlock(!0), createElementBlock(Fragment, null, renderList(timePeriod_2.buildingResults, buildingCode_2 => (openBlock(), createElementBlock("div", {
          key: buildingCode_2.buildingCode,
          class: "building-group"
        }, [createElementVNode("div", {
          class: "building-header",
          onClick: item_10 => helperFn5(timePeriod_2.timePeriod.id, buildingCode_2.buildingCode)
        }, [createElementVNode("div", buildingInfoProps, [createElementVNode("span", buildingNameProps, toDisplayString(buildingCode_2.buildingName), 1), createElementVNode("span", buildingVotesProps, toDisplayString(buildingCode_2.totalVotes) + " 票", 1)]), createElementVNode("div", {
          class: normalizeClass(["building-expand-icon", {
            expanded: helperFn6(timePeriod_2.timePeriod.id, buildingCode_2.buildingCode)
          }])
        }, [...(renderCache[9] || (renderCache[9] = [createElementVNode("svg", {
          viewBox: "0 0 24 24",
          fill: "none",
          stroke: "currentColor",
          "stroke-width": "2"
        }, [createElementVNode("polyline", {
          points: "6 9 12 15 18 9"
        })], -1)]))], 2)], 8, clickProps_2), createVNode(Transition, {
          name: "expand"
        }, {
          default: withCtx(() => [helperFn6(timePeriod_2.timePeriod.id, buildingCode_2.buildingCode) ? (openBlock(), createElementBlock("div", optionsListProps, [buildingCode_2.options.length === 0 ? (openBlock(), createElementBlock("div", noOptionsProps, " 暂无投票数据 ")) : (openBlock(!0), createElementBlock(Fragment, {
            key: 1
          }, renderList(buildingCode_2.options, (candidate, renderCache_2) => (openBlock(), createElementBlock("div", {
            key: candidate.id,
            class: normalizeClass(["option-card", checkCondition(renderCache_2 + 1)])
          }, [createElementVNode("div", {
            class: normalizeClass(["option-rank", checkCondition(renderCache_2 + 1)])
          }, [renderCache_2 < 3 ? (openBlock(), createElementBlock("span", rankIconProps, toDisplayString(checkCondition_2(renderCache_2 + 1)), 1)) : (openBlock(), createElementBlock("span", rankNumberProps, toDisplayString(renderCache_2 + 1), 1))], 2), createElementVNode("div", optionMusicProps, [createElementVNode("div", musicCoverProps, [candidate.music.cover ? (openBlock(), createElementBlock("img", {
            key: 0,
            src: candidate.music.cover,
            alt: candidate.music.song
          }, null, 8, srcaltProps)) : (openBlock(), createElementBlock("div", coverPlaceholderProps, [...(renderCache[10] || (renderCache[10] = [createElementVNode("svg", {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            "stroke-width": "2"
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
          })], -1)]))]))]), createElementVNode("div", musicInfoProps, [createElementVNode("h4", musicNameProps, toDisplayString(candidate.music.song), 1), createElementVNode("p", musicArtistProps, toDisplayString(candidate.music.singer), 1), createElementVNode("div", musicMetaProps, [createElementVNode("span", metaItemProps, toDisplayString(candidate.music.album), 1), renderCache[11] || (renderCache[11] = createElementVNode("span", {
            class: "meta-divider"
          }, "|", -1)), createElementVNode("span", metaItemProps_2, toDisplayString(candidate.music.interval), 1)])])]), createElementVNode("div", optionVotesProps, [createElementVNode("span", voteValueProps, toDisplayString(candidate.voteCount), 1), renderCache[12] || (renderCache[12] = createElementVNode("span", {
            class: "vote-label"
          }, "票", -1))])], 2))), 128))])) : createCommentVNode("", !0)]),
          _: 2
        }, 1024)]))), 128))])) : createCommentVNode("", !0)]),
        _: 2
      }, 1024)]))), 128))]))], 64))])]), createVNode(PageFooter)]));
    }
  }),
  ls = applyScopeId(es, [["__scopeId", "data-v-55ed47f0"]]);

export { ls }
export default ls
</script>
