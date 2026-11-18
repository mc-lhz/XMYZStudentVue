<script>
/**
 * CampaignReviewPage —— 逆向还原组件
 * 来源 chunk: CampaignReviewPage-DIC-1GaW.js
 * 路由: /admin/campaigns/:id/review   name=admin-campaigns-review   层级=3   需登录=是
 * 职责: 审核投稿
 * 说明: 保留原编译后的 render 函数（真实 Vue3 运行时 API 调用）。
 *       转写为 template 风险极高且无法保证与原始 DOM/动画 100% 一致，
 *       故按还原规范保留 render 并标注；setup 业务逻辑为原产物逐句还原。
 */
/*!
 * 页面模块：审核投稿（CampaignReviewPage-DIC-1GaW）
 * 路由：/admin/campaigns/:id/review   name=admin-campaigns-review   层级=3   需登录=是
 * 功能：登录后的「审核投稿」页面，承载该业务模块的视图与交互逻辑。
 * 来源：assets/CampaignReviewPage-DIC-1GaW.js    站点：https://xmyzstudent.com/    日期：2026-07-21
 */
/* 导入：应用入口模块 —— Vue 运行时渲染辅助 / 全局状态(useUserStore) / 路由(useRouter) / Toast(useToast) 等 */
import { defineComponent, useUserStore, computed, useRoute, ref, onMounted, useToast, useRouter, createElementBlock, createVNode, createElementVNode, createCommentVNode, toDisplayString, Fragment, renderList, withCtx, Transition, normalizeClass, withModifiers, openBlock, applyScopeId } from "@/shared/runtime";
/* 导入：本地模块 campaign（站点内功能模块） */
import { getCampaignsById, getAdminReviewCampaignsSubmissions, deleteAdminReviewSubmissions } from "@/api/campaign";
/* 导入：通用组件 —— 页面公共头部组件 */
import { PageHeader } from "@/components/PageHeader.vue";
/* 导入：通用组件 —— 页面公共底部组件 */
import { PageFooter } from "@/components/PageFooter.vue";
/* 导入：通用组件 —— 面包屑导航组件 */
import { PageBreadcrumb } from "@/components/PageBreadcrumb.vue";
const pageContainerProps = {
    class: "page-container"
  },
  as = {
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
  loadingContainerProps = {
    key: 0,
    class: "loading-container"
  },
  actionBarProps = {
    class: "action-bar"
  },
  selectionInfoProps = {
    class: "selection-info"
  },
  staticProps0 = {
    key: 0
  },
  staticProps1 = {
    key: 1
  },
  actionButtonsProps = {
    class: "action-buttons"
  },
  disabledProps = ["disabled"],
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
  submissionsListProps = {
    key: 0,
    class: "submissions-list"
  },
  submissionsHeaderProps = {
    class: "submissions-header"
  },
  clickProps_2 = ["onClick"],
  clickProps_3 = ["onClick"],
  clickProps_4 = ["onClick"],
  submissionCheckboxProps = {
    class: "submission-checkbox"
  },
  staticProps0_2 = {
    key: 0,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    "stroke-width": "3"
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
  submissionCountProps = {
    class: "submission-count"
  },
  countValueProps = {
    class: "count-value"
  },
  modalDescProps = {
    class: "modal-desc"
  },
  modalActionsProps = {
    class: "modal-actions"
  },
  disabledProps_2 = ["disabled"],
  disabledProps_3 = ["disabled"],
  Ks = defineComponent({
    __name: "CampaignReviewPage",
    setup(item_18) {
      const useRouter1 = useRouter(),
        route = useRoute(),
        useUserStore1 = useUserStore(),
        useToast1 = useToast(),
        computedState = computed(() => Number(route.params.id)),
        isNumValue = ref(!0),
        entry = ref(null),
        refVal3 = ref([]),
        size_2 = ref(new Set()),
        disabledFilter = ref(!1),
        refVal6 = ref(new Set()),
        isNumValue_3 = ref(!1);
      async function loadData() {
        isNumValue.value = !0;
        try {
          const [localValue_2, localValue_3] = await Promise.all([getCampaignsById(computedState.value), getAdminReviewCampaignsSubmissions(computedState.value)]);
          if (localValue_2.data.code === 200) entry.value = localValue_2.data.data;else {
            useToast1.error(localValue_2.data.message || "获取活动详情失败");
            return;
          }
          if (localValue_3.data.code === 200) {
            refVal3.value = localValue_3.data.data;
            const localValue_4 = refVal3.value[0];
            localValue_4 && refVal6.value.add(localValue_4.timePeriod.id);
          } else useToast1.error(localValue_3.data.message || "获取投稿列表失败");
        } catch {
          useToast1.error("加载数据失败");
        } finally {
          isNumValue.value = !1;
        }
      }
      function helperFn1(input_2) {
        refVal6.value.has(input_2) ? refVal6.value.delete(input_2) : refVal6.value.add(input_2);
      }
      function helperFn2(input_3) {
        return refVal6.value.has(input_3);
      }
      function helperFn3(input_4) {
        input_4.every(item => size_2.value.has(item)) ? input_4.forEach(item_2 => size_2.value.delete(item_2)) : input_4.forEach(item_3 => size_2.value.add(item_3));
      }
      function helperFn4(input_5) {
        return input_5.some(item_4 => size_2.value.has(item_4));
      }
      function helperFn5(submissions_2) {
        submissions_2.submissions.forEach(item_5 => {
          item_5.submissionIds.forEach(item_6 => size_2.value.add(item_6));
        });
      }
      function helperFn6(submissions_3) {
        submissions_3.submissions.forEach(item_7 => {
          item_7.submissionIds.forEach(item_8 => size_2.value.delete(item_8));
        });
      }
      function onClick_2() {
        refVal3.value.forEach(item_9 => {
          item_9.submissions.forEach(item_10 => {
            item_10.submissionIds.forEach(item_11 => size_2.value.add(item_11));
          });
        });
      }
      function onClick_3() {
        const set = new Set();
        refVal3.value.forEach(item_12 => {
          item_12.submissions.forEach(item_13 => {
            item_13.submissionIds.forEach(item_14 => set.add(item_14));
          });
        }), set.forEach(item_15 => {
          size_2.value.has(item_15) ? size_2.value.delete(item_15) : size_2.value.add(item_15);
        });
      }
      const computedState_2 = computed(() => size_2.value.size),
        computedState_3 = computed(() => {
          let num = 0;
          return refVal3.value.forEach(item_16 => {
            item_16.submissions.forEach(item_17 => {
              num += item_17.submissionIds.length;
            });
          }), num;
        });
      function onClick_4() {
        if (computedState_2.value === 0) {
          useToast1.warning("请先选择要删除的投稿");
          return;
        }
        isNumValue_3.value = !0;
      }
      async function onClick_5() {
        if (computedState_2.value !== 0) {
          disabledFilter.value = !0;
          try {
            const adminReviewSubmissionsResponse = await deleteAdminReviewSubmissions({
              submissionIds: Array.from(size_2.value)
            });
            adminReviewSubmissionsResponse.data.code === 200 ? (useToast1.success("已删除选中投稿"), isNumValue_3.value = !1, size_2.value.clear(), await loadData()) : useToast1.error(adminReviewSubmissionsResponse.data.message || "删除失败");
          } catch {
            useToast1.error("删除失败");
          } finally {
            disabledFilter.value = !1;
          }
        }
      }
      function onClick_6() {
        isNumValue_3.value = !1;
      }
      return onMounted(() => {
        if (!useUserStore1.isLoggedIn || !useUserStore1.canManageCampaigns) {
          useToast1.error("无权访问此页面"), useRouter1.push("/");
          return;
        }
        loadData();
      }), /* 渲染函数：构建组件模板 DOM 结构 */(item_19, renderCache) => (openBlock(), createElementBlock("div", pageContainerProps, [createVNode(PageHeader, {
        "back-to": "/admin/campaigns"
      }), createElementVNode("main", as, [createElementVNode("div", contentContainerProps, [createElementVNode("div", breadcrumbWrapperProps, [createVNode(PageBreadcrumb)]), createElementVNode("div", pageHeaderSectionProps, [createElementVNode("div", headerMainProps, [createElementVNode("div", headerTextProps, [renderCache[1] || (renderCache[1] = createElementVNode("h1", {
        class: "page-title"
      }, "审核投稿", -1)), entry.value ? (openBlock(), createElementBlock("p", pageSubtitleProps, toDisplayString(entry.value.title), 1)) : createCommentVNode("", !0)])])]), isNumValue.value ? (openBlock(), createElementBlock("div", loadingContainerProps, [...(renderCache[2] || (renderCache[2] = [createElementVNode("div", {
        class: "loading-spinner"
      }, null, -1), createElementVNode("p", null, "加载中...", -1)]))])) : (openBlock(), createElementBlock(Fragment, {
        key: 1
      }, [createElementVNode("div", actionBarProps, [createElementVNode("div", selectionInfoProps, [computedState_2.value > 0 ? (openBlock(), createElementBlock("span", staticProps0, "已选择 " + toDisplayString(computedState_2.value) + " / " + toDisplayString(computedState_3.value) + " 条", 1)) : (openBlock(), createElementBlock("span", staticProps1, "共 " + toDisplayString(computedState_3.value) + " 条投稿", 1))]), createElementVNode("div", actionButtonsProps, [createElementVNode("button", {
        class: "action-btn select",
        onClick: onClick_2
      }, " 全选 "), createElementVNode("button", {
        class: "action-btn select",
        onClick: onClick_3
      }, " 反选 "), createElementVNode("button", {
        class: "action-btn delete",
        disabled: computedState_2.value === 0 || disabledFilter.value,
        onClick: onClick_4
      }, " 批量删除 ", 8, disabledProps)])]), refVal3.value.length === 0 ? (openBlock(), createElementBlock("div", emptyContainerProps, [...(renderCache[3] || (renderCache[3] = [createElementVNode("div", {
        class: "empty-icon"
      }, [createElementVNode("svg", {
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        "stroke-width": "1.5"
      }, [createElementVNode("path", {
        d: "M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
      })])], -1), createElementVNode("h2", null, "暂无投稿", -1), createElementVNode("p", null, "该活动还没有收到任何投稿", -1)]))])) : (openBlock(), createElementBlock("div", periodGroupsProps, [(openBlock(!0), createElementBlock(Fragment, null, renderList(refVal3.value, timePeriod_2 => (openBlock(), createElementBlock("div", {
        key: timePeriod_2.timePeriod.id,
        class: "period-group"
      }, [createElementVNode("div", {
        class: "period-header",
        onClick: item_20 => helperFn1(timePeriod_2.timePeriod.id)
      }, [createElementVNode("div", periodInfoProps, [createElementVNode("h3", periodNameProps, toDisplayString(timePeriod_2.timePeriod.name), 1), createElementVNode("span", periodCountProps, toDisplayString(timePeriod_2.submissions.length) + " 首音乐", 1)]), createElementVNode("div", {
        class: normalizeClass(["expand-icon", {
          expanded: helperFn2(timePeriod_2.timePeriod.id)
        }])
      }, [...(renderCache[4] || (renderCache[4] = [createElementVNode("svg", {
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        "stroke-width": "2"
      }, [createElementVNode("polyline", {
        points: "6 9 12 15 18 9"
      })], -1)]))], 2)], 8, clickProps), createVNode(Transition, {
        name: "expand"
      }, {
        default: withCtx(() => [helperFn2(timePeriod_2.timePeriod.id) ? (openBlock(), createElementBlock("div", submissionsListProps, [createElementVNode("div", submissionsHeaderProps, [createElementVNode("button", {
          class: "text-btn-sm",
          onClick: withModifiers(input_9 => helperFn5(timePeriod_2), ["stop"])
        }, "全选本时段", 8, clickProps_2), createElementVNode("button", {
          class: "text-btn-sm",
          onClick: withModifiers(input_10 => helperFn6(timePeriod_2), ["stop"])
        }, "取消", 8, clickProps_3)]), (openBlock(!0), createElementBlock(Fragment, null, renderList(timePeriod_2.submissions, music_2 => (openBlock(), createElementBlock("div", {
          key: music_2.music.id,
          class: normalizeClass(["submission-item", {
            selected: helperFn4(music_2.submissionIds)
          }]),
          onClick: input_11 => helperFn3(music_2.submissionIds)
        }, [createElementVNode("div", submissionCheckboxProps, [createElementVNode("div", {
          class: normalizeClass(["checkbox", {
            checked: helperFn4(music_2.submissionIds)
          }])
        }, [helperFn4(music_2.submissionIds) ? (openBlock(), createElementBlock("svg", staticProps0_2, [...(renderCache[5] || (renderCache[5] = [createElementVNode("polyline", {
          points: "20 6 9 17 4 12"
        }, null, -1)]))])) : createCommentVNode("", !0)], 2)]), createElementVNode("div", musicCoverProps, [music_2.music.cover ? (openBlock(), createElementBlock("img", {
          key: 0,
          src: music_2.music.cover,
          alt: music_2.music.song
        }, null, 8, srcaltProps)) : (openBlock(), createElementBlock("div", coverPlaceholderProps, [...(renderCache[6] || (renderCache[6] = [createElementVNode("svg", {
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
        })], -1)]))]))]), createElementVNode("div", musicInfoProps, [createElementVNode("h4", musicNameProps, toDisplayString(music_2.music.song), 1), createElementVNode("p", musicArtistProps, toDisplayString(music_2.music.singer), 1), createElementVNode("div", musicMetaProps, [createElementVNode("span", metaItemProps, toDisplayString(music_2.music.album), 1), renderCache[7] || (renderCache[7] = createElementVNode("span", {
          class: "meta-divider"
        }, "|", -1)), createElementVNode("span", metaItemProps_2, toDisplayString(music_2.music.interval), 1)])]), createElementVNode("div", submissionCountProps, [createElementVNode("span", countValueProps, toDisplayString(music_2.submissionCount), 1), renderCache[8] || (renderCache[8] = createElementVNode("span", {
          class: "count-label"
        }, "人投稿", -1))])], 10, clickProps_4))), 128))])) : createCommentVNode("", !0)]),
        _: 2
      }, 1024)]))), 128))]))], 64))])]), createVNode(PageFooter), createVNode(Transition, {
        name: "modal-fade"
      }, {
        default: withCtx(() => [isNumValue_3.value ? (openBlock(), createElementBlock("div", {
          key: 0,
          class: "modal-overlay",
          onClick: withModifiers(onClick_6, ["self"])
        }, [createVNode(Transition, {
          name: "modal-scale",
          appear: ""
        }, {
          default: withCtx(() => [isNumValue_3.value ? (openBlock(), createElementBlock("div", {
            key: 0,
            class: "modal-content",
            onClick: renderCache[0] || (renderCache[0] = withModifiers(() => {}, ["stop"]))
          }, [renderCache[9] || (renderCache[9] = createElementVNode("h3", {
            class: "modal-title"
          }, "确认删除", -1)), createElementVNode("p", modalDescProps, " 确定要删除选中的 " + toDisplayString(computedState_2.value) + " 条投稿吗？此操作不可撤销。 ", 1), createElementVNode("div", modalActionsProps, [createElementVNode("button", {
            class: "modal-btn cancel",
            onClick: onClick_6,
            disabled: disabledFilter.value
          }, "取消", 8, disabledProps_2), createElementVNode("button", {
            class: "modal-btn confirm danger",
            onClick: onClick_5,
            disabled: disabledFilter.value
          }, toDisplayString(disabledFilter.value ? "删除中..." : "确认删除"), 9, disabledProps_3)])])) : createCommentVNode("", !0)]),
          _: 1
        })])) : createCommentVNode("", !0)]),
        _: 1
      })]));
    }
  }),
  se = applyScopeId(Ks, [["__scopeId", "data-v-0cf90f1b"]]);

export { se }
export default se
</script>
