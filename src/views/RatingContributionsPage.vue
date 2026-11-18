<script>
/**
 * RatingContributionsPage —— 逆向还原组件
 * 来源 chunk: RatingContributionsPage-B2jOecRJ.js
 * 路由: /admin/rating/contributions   name=admin-rating-contributions   层级=3   需登录=是
 * 职责: 审核反馈
 * 说明: 保留原编译后的 render 函数（真实 Vue3 运行时 API 调用）。
 *       转写为 template 风险极高且无法保证与原始 DOM/动画 100% 一致，
 *       故按还原规范保留 render 并标注；setup 业务逻辑为原产物逐句还原。
 */
/*!
 * 页面模块：审核反馈（RatingContributionsPage）
 * 路由：/admin/rating/contributions   name=admin-rating-contributions   层级=3   需登录=是
 * 功能：登录后的「审核反馈」页面，承载该业务模块的视图与交互逻辑。
 * 来源：assets/RatingContributionsPage-B2jOecRJ.js    站点：https://xmyzstudent.com/    日期：2026-07-21
 */
/* 导入：应用入口模块 —— Vue 运行时渲染辅助 / 全局状态(useUserStore) / 路由(useRouter) / Toast(useToast) 等 */
import { defineComponent, useUserStore, ref, computed, watch, onMounted, useToast, useRouter, createElementBlock, createVNode, createElementVNode, createTextVNode, createCommentVNode, toDisplayString, normalizeClass, withDirectives, deepDirectiveOptions, createStaticVNode, Fragment, renderList, withCtx, Transition, unref, withModifiers, vModelText, openBlock, nextTick, applyScopeId } from "@/shared/runtime";
/* 导入：通用组件 —— 评分控件组件（星级/评分） */
import { getContributionsById as getContributionsById, getContributionsPendingCount as getContributionsPendingCount, reviewContributions as reviewContributions } from "@/api/rating";
/* 导入：通用组件 —— 评分控件组件（星级/评分） */
import { ratingTypeLabel as ratingTypeLabel, ratingTargetLabel as ratingTargetLabel, ratingStatusLabel as ratingStatusLabel } from "@/api/const/rating";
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
    class: "page-subtitle"
  },
  pendingBadgeProps = {
    key: 0,
    class: "pending-badge"
  },
  statusTabsProps = {
    class: "status-tabs"
  },
  tabCountProps = {
    key: 0,
    class: "tab-count"
  },
  filterRowProps = {
    class: "filter-row"
  },
  filterGroupProps = {
    class: "filter-group"
  },
  filterGroupProps_2 = {
    class: "filter-group"
  },
  loadingContainerProps = {
    key: 0,
    class: "loading-container"
  },
  emptyContainerProps = {
    key: 0,
    class: "empty-container"
  },
  contributionsListProps = {
    key: 1,
    class: "contributions-list"
  },
  clickProps = ["onClick"],
  cardBadgesProps = {
    class: "card-badges"
  },
  staticProps0 = {
    key: 0,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    "stroke-width": "2"
  },
  staticProps1 = {
    key: 1,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    "stroke-width": "2"
  },
  cardMetaProps = {
    class: "card-meta"
  },
  cardUserProps = {
    class: "card-user"
  },
  cardTimeProps = {
    class: "card-time"
  },
  cardSummaryProps = {
    class: "card-summary"
  },
  cardTitleProps = {
    class: "card-title"
  },
  cardReasonProps = {
    class: "card-reason"
  },
  cardDetailsProps = {
    key: 0,
    class: "card-details"
  },
  detailLabelProps = {
    class: "detail-label"
  },
  detailImagesProps = {
    key: 0,
    class: "detail-images"
  },
  imageCompareProps = {
    key: 0,
    class: "image-compare"
  },
  imageBoxProps = {
    class: "image-box"
  },
  srcProps = ["src"],
  imagePlaceholderProps = {
    key: 1,
    class: "image-placeholder"
  },
  as = {
    class: "image-box"
  },
  srcProps_2 = ["src"],
  imagePlaceholderProps_2 = {
    key: 1,
    class: "image-placeholder"
  },
  srcProps_3 = ["src"],
  imagePlaceholderProps_3 = {
    key: 1,
    class: "image-placeholder"
  },
  detailContentProps = {
    key: 1,
    class: "detail-content"
  },
  textCompareProps = {
    key: 0,
    class: "text-compare"
  },
  oldValueProps = {
    class: "old-value"
  },
  newValueProps = {
    class: "new-value"
  },
  newValueProps_2 = {
    key: 1,
    class: "new-value"
  },
  rejectReasonProps = {
    key: 0,
    class: "reject-reason"
  },
  reviewInfoProps = {
    key: 1,
    class: "review-info"
  },
  reviewActionsProps = {
    key: 2,
    class: "review-actions"
  },
  clickProps_2 = ["onClick"],
  clickProps_3 = ["onClick"],
  loadMoreProps = {
    key: 0,
    class: "load-more"
  },
  disabledProps = ["disabled"],
  noMoreProps = {
    key: 1,
    class: "no-more"
  },
  modalTitleProps = {
    class: "modal-title"
  },
  modalDescProps = {
    class: "modal-desc"
  },
  formGroupProps = {
    key: 0,
    class: "form-group"
  },
  charCountProps = {
    class: "char-count"
  },
  modalActionsProps = {
    class: "modal-actions"
  },
  disabledProps_2 = ["disabled"],
  disabledProps_3 = ["disabled"],
  Is = defineComponent({
    __name: "RatingContributionsPage",
    setup(item) {
      const useRouter1 = useRouter(),
        useUserStore1 = useUserStore(),
        useToast1 = useToast(),
        disabledFilter = ref(!0),
        items_2 = ref([]),
        total_2 = ref(0),
        page_2 = ref(1),
        pageSize = ref(20),
        refVal6 = ref(0),
        refVal7 = ref("all"),
        refVal8 = ref("all"),
        refVal9 = ref("all"),
        list = ["all", 0, 1, 2],
        refVal10 = ref(""),
        isNumValue_2 = ref(!1),
        isNumValue_3 = ref(!1),
        refVal13 = ref(null),
        refVal14 = ref("approve"),
        refVal15 = ref(""),
        disabledFilter_2 = ref(!1),
        refVal17 = ref(new Set()),
        computedState = computed(() => items_2.value.length < total_2.value);
      watch(refVal7, (watchSource, extra) => {
        if (extra === void 0) return;
        const matchedIndex = list.indexOf(extra),
          matchedIndex_2 = list.indexOf(watchSource);
        refVal10.value = matchedIndex_2 > matchedIndex ? "left" : "right", isNumValue_2.value = !0, loadData(!0), nextTick(() => {
          setTimeout(() => {
            isNumValue_2.value = !1, refVal10.value = "";
          }, 300);
        });
      }), watch([refVal8, refVal9], () => {
        loadData(!0);
      });
      async function loadData(input_3 = !1) {
        input_3 && (page_2.value = 1, items_2.value = []), disabledFilter.value = !0;
        try {
          const obj = {
            page: page_2.value,
            size: pageSize.value
          };
          refVal7.value !== "all" && (obj.status = refVal7.value), refVal8.value !== "all" && (obj.contributionType = refVal8.value), refVal9.value !== "all" && (obj.targetType = refVal9.value);
          const contributionsByIdResponse = await getContributionsById(obj);
          contributionsByIdResponse.data.code === 200 ? (input_3 ? items_2.value = contributionsByIdResponse.data.data.items : items_2.value = [...items_2.value, ...contributionsByIdResponse.data.data.items], total_2.value = contributionsByIdResponse.data.data.total) : useToast1.error(contributionsByIdResponse.data.message || "获取贡献列表失败");
        } catch {
          useToast1.error("获取贡献列表失败");
        } finally {
          disabledFilter.value = !1;
        }
      }
      async function loadData_2() {
        try {
          const contributionsPendingCountResponse = await getContributionsPendingCount();
          contributionsPendingCountResponse.data.code === 200 && (refVal6.value = contributionsPendingCountResponse.data.data);
        } catch {}
      }
      function onClick_2() {
        !computedState.value || disabledFilter.value || (page_2.value++, loadData());
      }
      function helperFn4(input_4) {
        refVal17.value.has(input_4) ? refVal17.value.delete(input_4) : refVal17.value.add(input_4);
      }
      function helperFn5(input_5) {
        return refVal17.value.has(input_5);
      }
      function helperFn6(input_6, extra_2) {
        refVal13.value = input_6, refVal14.value = extra_2, refVal15.value = "", isNumValue_3.value = !0;
      }
      function onClick_3() {
        isNumValue_3.value = !1, refVal13.value = null, refVal15.value = "";
      }
      async function onClick_4() {
        if (refVal13.value) {
          if (refVal14.value === "reject" && !refVal15.value.trim()) {
            useToast1.error("请填写拒绝原因");
            return;
          }
          disabledFilter_2.value = !0;
          try {
            const obj = {
                status: refVal14.value === "approve" ? 1 : 2,
                rejectReason: refVal14.value === "reject" ? refVal15.value.trim() : void 0
              },
              reviewContributionsResult = await reviewContributions(refVal13.value.id, obj);
            reviewContributionsResult.data.code === 200 ? (useToast1.success(refVal14.value === "approve" ? "已通过审核" : "已拒绝"), onClick_3(), await Promise.all([loadData(!0), loadData_2()])) : useToast1.error(reviewContributionsResult.data.message || "审核失败");
          } catch {
            useToast1.error("审核失败");
          } finally {
            disabledFilter_2.value = !1;
          }
        }
      }
      function checkCondition(input_7) {
        const date = new Date(input_7),
          diffValue = new Date().getTime() - date.getTime(),
          roundedValue = Math.floor(diffValue / (1e3 * 60 * 60 * 24));
        if (roundedValue === 0) {
          const roundedValue_2 = Math.floor(diffValue / 36e5);
          if (roundedValue_2 === 0) {
            const roundedValue_3 = Math.floor(diffValue / 6e4);
            return roundedValue_3 <= 0 ? "刚刚" : `${roundedValue_3}分钟前`;
          }
          return `${roundedValue_2}小时前`;
        } else return roundedValue === 1 ? "昨天" : roundedValue < 7 ? `${roundedValue}天前` : `${date.getMonth() + 1}月${date.getDate()}日`;
      }
      function helperFn10(input_8) {
        switch (input_8) {
          case "name":
            return "名称";
          case "description":
            return "描述";
          case "image":
            return "图片";
          default:
            return input_8;
        }
      }
      return onMounted(() => {
        if (!useUserStore1.isLoggedIn || !useUserStore1.canManageRating) {
          useToast1.error("无权访问此页面"), useRouter1.push("/");
          return;
        }
        loadData(!0), loadData_2();
      }), /* 渲染函数：构建组件模板 DOM 结构 */(item_2, renderCache) => (openBlock(), createElementBlock("div", pageContainerProps, [createVNode(PageHeader, {
        "back-to": "/admin/rating"
      }), createElementVNode("main", pageContentProps, [createElementVNode("div", contentContainerProps, [createElementVNode("div", breadcrumbWrapperProps, [createVNode(PageBreadcrumb)]), createElementVNode("div", pageHeaderSectionProps, [createElementVNode("div", headerMainProps, [createElementVNode("div", headerTextProps, [renderCache[9] || (renderCache[9] = createElementVNode("h1", {
        class: "page-title"
      }, "审核反馈", -1)), createElementVNode("p", pageSubtitleProps, [renderCache[8] || (renderCache[8] = createTextVNode(" 审核用户提交的内容修改和新增请求 ", -1)), refVal6.value > 0 ? (openBlock(), createElementBlock("span", pendingBadgeProps, toDisplayString(refVal6.value) + " 条待审核", 1)) : createCommentVNode("", !0)])])])]), createElementVNode("div", statusTabsProps, [createElementVNode("button", {
        class: normalizeClass(["status-tab", {
          active: refVal7.value === "all"
        }]),
        onClick: renderCache[0] || (renderCache[0] = input_9 => refVal7.value = "all")
      }, " 全部 ", 2), createElementVNode("button", {
        class: normalizeClass(["status-tab", {
          active: refVal7.value === 0
        }]),
        onClick: renderCache[1] || (renderCache[1] = input_10 => refVal7.value = 0)
      }, [renderCache[10] || (renderCache[10] = createTextVNode(" 待审核 ", -1)), refVal6.value > 0 && refVal7.value !== 0 ? (openBlock(), createElementBlock("span", tabCountProps, toDisplayString(refVal6.value), 1)) : createCommentVNode("", !0)], 2), createElementVNode("button", {
        class: normalizeClass(["status-tab", {
          active: refVal7.value === 1
        }]),
        onClick: renderCache[2] || (renderCache[2] = input_11 => refVal7.value = 1)
      }, " 已通过 ", 2), createElementVNode("button", {
        class: normalizeClass(["status-tab", {
          active: refVal7.value === 2
        }]),
        onClick: renderCache[3] || (renderCache[3] = input_12 => refVal7.value = 2)
      }, " 已拒绝 ", 2)]), createElementVNode("div", filterRowProps, [createElementVNode("div", filterGroupProps, [renderCache[12] || (renderCache[12] = createElementVNode("label", {
        class: "filter-label"
      }, "贡献类型", -1)), withDirectives(createElementVNode("select", {
        "onUpdate:modelValue": renderCache[4] || (renderCache[4] = input_13 => refVal8.value = input_13),
        class: "filter-select"
      }, [...(renderCache[11] || (renderCache[11] = [createElementVNode("option", {
        value: "all"
      }, "全部类型", -1), createElementVNode("option", {
        value: 1
      }, "修改现有", -1), createElementVNode("option", {
        value: 2
      }, "新增内容", -1)]))], 512), [[deepDirectiveOptions, refVal8.value]])]), createElementVNode("div", filterGroupProps_2, [renderCache[14] || (renderCache[14] = createElementVNode("label", {
        class: "filter-label"
      }, "目标类型", -1)), withDirectives(createElementVNode("select", {
        "onUpdate:modelValue": renderCache[5] || (renderCache[5] = input_14 => refVal9.value = input_14),
        class: "filter-select"
      }, [...(renderCache[13] || (renderCache[13] = [createElementVNode("option", {
        value: "all"
      }, "全部目标", -1), createElementVNode("option", {
        value: 1
      }, "分类", -1), createElementVNode("option", {
        value: 2
      }, "评分项目", -1), createElementVNode("option", {
        value: 3
      }, "合集", -1)]))], 512), [[deepDirectiveOptions, refVal9.value]])])]), disabledFilter.value && items_2.value.length === 0 ? (openBlock(), createElementBlock("div", loadingContainerProps, [...(renderCache[15] || (renderCache[15] = [createElementVNode("div", {
        class: "loading-spinner"
      }, null, -1), createElementVNode("p", null, "加载中...", -1)]))])) : (openBlock(), createElementBlock("div", {
        key: 1,
        class: normalizeClass(["content-slide-wrapper", {
          "slide-left": isNumValue_2.value && refVal10.value === "left",
          "slide-right": isNumValue_2.value && refVal10.value === "right"
        }])
      }, [items_2.value.length === 0 ? (openBlock(), createElementBlock("div", emptyContainerProps, [renderCache[16] || (renderCache[16] = createStaticVNode('<div class="empty-icon" data-v-a540bc2e><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" data-v-a540bc2e><path d="M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2" data-v-a540bc2e></path><rect x="9" y="3" width="6" height="4" rx="1" data-v-a540bc2e></rect><path d="M9 12h6M9 16h6" data-v-a540bc2e></path></svg></div><h2 data-v-a540bc2e>暂无反馈</h2>', 2)), createElementVNode("p", null, toDisplayString(refVal7.value === "all" ? "还没有用户提交任何反馈" : "没有找到符合条件的反馈"), 1)])) : (openBlock(), createElementBlock("div", contributionsListProps, [(openBlock(!0), createElementBlock(Fragment, null, renderList(items_2.value, user => (openBlock(), createElementBlock("div", {
        key: user.id,
        class: normalizeClass(["contribution-card", {
          expanded: helperFn5(user.id)
        }])
      }, [createElementVNode("div", {
        class: "card-header",
        onClick: item_3 => helperFn4(user.id)
      }, [createElementVNode("div", cardBadgesProps, [createElementVNode("span", {
        class: normalizeClass(["type-badge", unref(ratingTypeLabel)(user.contributionType).class])
      }, [user.contributionType === 1 ? (openBlock(), createElementBlock("svg", staticProps0, [...(renderCache[17] || (renderCache[17] = [createElementVNode("path", {
        d: "M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"
      }, null, -1), createElementVNode("path", {
        d: "M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"
      }, null, -1)]))])) : (openBlock(), createElementBlock("svg", staticProps1, [...(renderCache[18] || (renderCache[18] = [createElementVNode("circle", {
        cx: "12",
        cy: "12",
        r: "10"
      }, null, -1), createElementVNode("line", {
        x1: "12",
        y1: "8",
        x2: "12",
        y2: "16"
      }, null, -1), createElementVNode("line", {
        x1: "8",
        y1: "12",
        x2: "16",
        y2: "12"
      }, null, -1)]))])), createTextVNode(" " + toDisplayString(user.contributionTypeDisplay), 1)], 2), createElementVNode("span", {
        class: normalizeClass(["target-badge", unref(ratingTargetLabel)(user.targetType).class])
      }, toDisplayString(user.targetTypeDisplay), 3), createElementVNode("span", {
        class: normalizeClass(["status-badge", unref(ratingStatusLabel)(user.status).class])
      }, toDisplayString(user.statusDisplay), 3)]), createElementVNode("div", cardMetaProps, [createElementVNode("span", cardUserProps, toDisplayString(user.nickname || user.username), 1), createElementVNode("span", cardTimeProps, toDisplayString(checkCondition(user.createdAt)), 1), createElementVNode("div", {
        class: normalizeClass(["expand-icon", {
          expanded: helperFn5(user.id)
        }])
      }, [...(renderCache[19] || (renderCache[19] = [createElementVNode("svg", {
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        "stroke-width": "2"
      }, [createElementVNode("polyline", {
        points: "6 9 12 15 18 9"
      })], -1)]))], 2)])], 8, clickProps), createElementVNode("div", cardSummaryProps, [createElementVNode("h3", cardTitleProps, [user.contributionType === 1 ? (openBlock(), createElementBlock(Fragment, {
        key: 0
      }, [createTextVNode(" 修改「" + toDisplayString(user.targetName || "未知目标") + "」 ", 1)], 64)) : (openBlock(), createElementBlock(Fragment, {
        key: 1
      }, [createTextVNode(" 新建" + toDisplayString(user.targetTypeDisplay) + " ", 1), user.parentName ? (openBlock(), createElementBlock(Fragment, {
        key: 0
      }, [createTextVNode(" （位于「" + toDisplayString(user.parentName) + "」下） ", 1)], 64)) : createCommentVNode("", !0)], 64))]), createElementVNode("p", cardReasonProps, toDisplayString(user.reason), 1)]), createVNode(Transition, {
        name: "expand"
      }, {
        default: withCtx(() => [helperFn5(user.id) ? (openBlock(), createElementBlock("div", cardDetailsProps, [(openBlock(!0), createElementBlock(Fragment, null, renderList(user.details, (fieldNameDisplay_2, renderCache_2) => (openBlock(), createElementBlock("div", {
          key: renderCache_2,
          class: "detail-item"
        }, [createElementVNode("span", detailLabelProps, toDisplayString(fieldNameDisplay_2.fieldNameDisplay || helperFn10(fieldNameDisplay_2.fieldName)), 1), fieldNameDisplay_2.fieldName === "image" ? (openBlock(), createElementBlock("div", detailImagesProps, [user.contributionType === 1 ? (openBlock(), createElementBlock("div", imageCompareProps, [createElementVNode("div", imageBoxProps, [renderCache[20] || (renderCache[20] = createElementVNode("span", {
          class: "image-label"
        }, "修改前", -1)), fieldNameDisplay_2.oldImageUrl ? (openBlock(), createElementBlock("img", {
          key: 0,
          src: fieldNameDisplay_2.oldImageUrl,
          alt: "修改前图片",
          class: "detail-image"
        }, null, 8, srcProps)) : (openBlock(), createElementBlock("div", imagePlaceholderProps, "无图片"))]), renderCache[22] || (renderCache[22] = createElementVNode("svg", {
          class: "arrow-icon",
          viewBox: "0 0 24 24",
          fill: "none",
          stroke: "currentColor",
          "stroke-width": "2"
        }, [createElementVNode("path", {
          d: "M5 12h14M12 5l7 7-7 7"
        })], -1)), createElementVNode("div", as, [renderCache[21] || (renderCache[21] = createElementVNode("span", {
          class: "image-label"
        }, "修改后", -1)), fieldNameDisplay_2.newImageUrl ? (openBlock(), createElementBlock("img", {
          key: 0,
          src: fieldNameDisplay_2.newImageUrl,
          alt: "修改后图片",
          class: "detail-image"
        }, null, 8, srcProps_2)) : (openBlock(), createElementBlock("div", imagePlaceholderProps_2, "无图片"))])])) : (openBlock(), createElementBlock(Fragment, {
          key: 1
        }, [fieldNameDisplay_2.newImageUrl ? (openBlock(), createElementBlock("img", {
          key: 0,
          src: fieldNameDisplay_2.newImageUrl,
          alt: "新建图片",
          class: "detail-image single"
        }, null, 8, srcProps_3)) : (openBlock(), createElementBlock("div", imagePlaceholderProps_3, "未上传图片"))], 64))])) : (openBlock(), createElementBlock("div", detailContentProps, [user.contributionType === 1 && fieldNameDisplay_2.oldValue !== void 0 ? (openBlock(), createElementBlock("div", textCompareProps, [createElementVNode("span", oldValueProps, toDisplayString(fieldNameDisplay_2.oldValue || "（空）"), 1), renderCache[23] || (renderCache[23] = createElementVNode("svg", {
          class: "arrow-icon small",
          viewBox: "0 0 24 24",
          fill: "none",
          stroke: "currentColor",
          "stroke-width": "2"
        }, [createElementVNode("path", {
          d: "M5 12h14M12 5l7 7-7 7"
        })], -1)), createElementVNode("span", newValueProps, toDisplayString(fieldNameDisplay_2.newValue), 1)])) : (openBlock(), createElementBlock("span", newValueProps_2, toDisplayString(fieldNameDisplay_2.newValue), 1))]))]))), 128)), user.status === 2 && user.rejectReason ? (openBlock(), createElementBlock("div", rejectReasonProps, [renderCache[24] || (renderCache[24] = createElementVNode("svg", {
          viewBox: "0 0 24 24",
          fill: "none",
          stroke: "currentColor",
          "stroke-width": "2"
        }, [createElementVNode("circle", {
          cx: "12",
          cy: "12",
          r: "10"
        }), createElementVNode("line", {
          x1: "12",
          y1: "8",
          x2: "12",
          y2: "12"
        }), createElementVNode("line", {
          x1: "12",
          y1: "16",
          x2: "12.01",
          y2: "16"
        })], -1)), createElementVNode("span", null, "拒绝原因：" + toDisplayString(user.rejectReason), 1)])) : createCommentVNode("", !0), user.reviewedAt ? (openBlock(), createElementBlock("div", reviewInfoProps, [createElementVNode("span", null, "审核人：" + toDisplayString(user.reviewerUsername || "未知"), 1), createElementVNode("span", null, "审核于 " + toDisplayString(checkCondition(user.reviewedAt)), 1)])) : createCommentVNode("", !0), user.status === 0 ? (openBlock(), createElementBlock("div", reviewActionsProps, [createElementVNode("button", {
          class: "review-btn approve",
          onClick: withModifiers(input_16 => helperFn6(user, "approve"), ["stop"])
        }, [...(renderCache[25] || (renderCache[25] = [createElementVNode("svg", {
          viewBox: "0 0 24 24",
          fill: "none",
          stroke: "currentColor",
          "stroke-width": "2"
        }, [createElementVNode("polyline", {
          points: "20 6 9 17 4 12"
        })], -1), createTextVNode(" 通过 ", -1)]))], 8, clickProps_2), createElementVNode("button", {
          class: "review-btn reject",
          onClick: withModifiers(input_17 => helperFn6(user, "reject"), ["stop"])
        }, [...(renderCache[26] || (renderCache[26] = [createElementVNode("svg", {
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
        })], -1), createTextVNode(" 拒绝 ", -1)]))], 8, clickProps_3)])) : createCommentVNode("", !0)])) : createCommentVNode("", !0)]),
        _: 2
      }, 1024)], 2))), 128)), computedState.value ? (openBlock(), createElementBlock("div", loadMoreProps, [createElementVNode("button", {
        class: "load-more-btn",
        disabled: disabledFilter.value,
        onClick: onClick_2
      }, toDisplayString(disabledFilter.value ? "加载中..." : "加载更多"), 9, disabledProps)])) : items_2.value.length > 0 ? (openBlock(), createElementBlock("div", noMoreProps, " 已加载全部 ")) : createCommentVNode("", !0)]))], 2))])]), createVNode(PageFooter), createVNode(Transition, {
        name: "modal-fade"
      }, {
        default: withCtx(() => [isNumValue_3.value ? (openBlock(), createElementBlock("div", {
          key: 0,
          class: "modal-overlay",
          onClick: withModifiers(onClick_3, ["self"])
        }, [createVNode(Transition, {
          name: "modal-scale",
          appear: ""
        }, {
          default: withCtx(() => [isNumValue_3.value ? (openBlock(), createElementBlock("div", {
            key: 0,
            class: "modal-content",
            onClick: renderCache[7] || (renderCache[7] = withModifiers(() => {}, ["stop"]))
          }, [createElementVNode("h3", modalTitleProps, toDisplayString(refVal14.value === "approve" ? "确认通过" : "确认拒绝"), 1), createElementVNode("p", modalDescProps, toDisplayString(refVal14.value === "approve" ? "确定要通过这条反馈吗？审核通过后内容将被更新。" : "请填写拒绝原因，以便用户了解情况。"), 1), refVal14.value === "reject" ? (openBlock(), createElementBlock("div", formGroupProps, [renderCache[27] || (renderCache[27] = createElementVNode("label", {
            class: "form-label"
          }, [createTextVNode("拒绝原因 "), createElementVNode("span", {
            class: "required"
          }, "*")], -1)), withDirectives(createElementVNode("textarea", {
            "onUpdate:modelValue": renderCache[6] || (renderCache[6] = input_18 => refVal15.value = input_18),
            class: "form-textarea",
            placeholder: "请说明拒绝的原因，帮助用户改进...",
            rows: "3",
            maxlength: "200"
          }, null, 512), [[vModelText, refVal15.value]]), createElementVNode("div", charCountProps, toDisplayString(refVal15.value.length) + "/200", 1)])) : createCommentVNode("", !0), createElementVNode("div", modalActionsProps, [createElementVNode("button", {
            class: "modal-btn cancel",
            onClick: onClick_3,
            disabled: disabledFilter_2.value
          }, " 取消 ", 8, disabledProps_2), createElementVNode("button", {
            class: normalizeClass(["modal-btn confirm", refVal14.value === "approve" ? "primary" : "danger"]),
            onClick: onClick_4,
            disabled: disabledFilter_2.value
          }, toDisplayString(disabledFilter_2.value ? "处理中..." : refVal14.value === "approve" ? "确认通过" : "确认拒绝"), 11, disabledProps_3)])])) : createCommentVNode("", !0)]),
          _: 1
        })])) : createCommentVNode("", !0)]),
        _: 1
      })]));
    }
  }),
  Ps = applyScopeId(Is, [["__scopeId", "data-v-a540bc2e"]]);

export { Ps }
export default Ps
</script>
