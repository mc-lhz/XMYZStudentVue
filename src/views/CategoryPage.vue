<script>
/**
 * CategoryPage —— 逆向还原组件
 * 来源 chunk: CategoryPage-BU35xpIp.js
 * 路由: /community/category/:categoryId   name=community-category   层级=2   需登录=否
 * 职责: 分类详情
 * 说明: 保留原编译后的 render 函数（真实 Vue3 运行时 API 调用）。
 *       转写为 template 风险极高且无法保证与原始 DOM/动画 100% 一致，
 *       故按还原规范保留 render 并标注；setup 业务逻辑为原产物逐句还原。
 */
/*!
 * 页面模块：分类详情（CategoryPage）
 * 路由：/community/category/:categoryId   name=community-category   层级=2   需登录=否
 * 功能：公开的「分类详情」页面，承载该业务模块的视图与交互逻辑。
 * 来源：assets/CategoryPage-BU35xpIp.js    站点：https://xmyzstudent.com/    日期：2026-07-21
 */
/* 导入：应用入口模块 —— Vue 运行时渲染辅助 / 全局状态(useUserStore) / 路由(useRouter) / Toast(useToast) 等 */
import { defineComponent, useUserStore, computed, useRoute, ref, watch, onMounted, useAppProvider, onUnmounted, nextTick, createElementBlock, createVNode, createElementVNode, createCommentVNode, Fragment, renderList, toDisplayString, createStaticVNode, normalizeClass, withCtx, Transition, useToast, useRouter, createBlock, createTextVNode, resolveComponent, resolveComponentLoose, TransitionGroup, openBlock, applyScopeId } from "@/shared/runtime";
/* 导入：通用组件 —— 评分控件组件（星级/评分） */
import { getRatingCommunityCategoriesById as getRatingCommunityCategoriesById, createRatingCommunityRatings as createRatingCommunityRatings } from "@/api/rating";
/* 导入：通用组件 —— 页面公共头部组件 */
import { PageHeader } from "@/components/PageHeader.vue";
/* 导入：通用组件 —— 页面公共底部组件 */
import { PageFooter } from "@/components/PageFooter.vue";
/* 导入：本地模块 FeedbackDrawer（站点内功能模块） */
import { scopedStyle_zb0 as scopedStyle_zb0 } from "@/components/FeedbackDrawer.vue";
const pageContainerProps = {
    class: "page-container"
  },
  pageContentProps = {
    class: "page-content"
  },
  breadcrumbNavProps = {
    key: 0,
    class: "breadcrumb-nav"
  },
  breadcrumbIconProps = {
    key: 0,
    class: "breadcrumb-icon",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    "stroke-width": "2"
  },
  breadcrumbItemProps = {
    key: 1,
    class: "breadcrumb-item current"
  },
  breadcrumbChevronProps = {
    key: 2,
    class: "breadcrumb-chevron",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    "stroke-width": "2"
  },
  loadingContainerProps = {
    key: 1,
    class: "loading-container"
  },
  emptyContainerProps = {
    key: 2,
    class: "empty-container"
  },
  contentContainerProps = {
    key: 3,
    class: "content-container"
  },
  pageTitleProps = {
    class: "page-title desktop-only"
  },
  emptyStateEnhancedProps = {
    key: 0,
    class: "empty-state-enhanced"
  },
  actionCardsProps = {
    class: "action-cards"
  },
  sectionGridProps = {
    key: 1,
    id: "tour-category-grid",
    class: "section-grid"
  },
  idclickProps = ["id", "onClick"],
  sectionCoverProps = {
    class: "section-cover"
  },
  srcaltProps = ["src", "alt"],
  countBadgeProps = {
    key: 2,
    class: "count-badge"
  },
  countBadgeProps_2 = {
    key: 3,
    class: "count-badge"
  },
  sectionInfoProps = {
    class: "section-info"
  },
  sectionNameProps = {
    class: "section-name"
  },
  sectionDescProps = {
    key: 0,
    class: "section-desc"
  },
  filterBarProps = {
    key: 0,
    class: "filter-bar"
  },
  filterNavProps = {
    class: "filter-nav"
  },
  filterCountProps = {
    class: "filter-count"
  },
  filterButtonsProps = {
    class: "filter-buttons"
  },
  clickProps = ["onClick"],
  viewToggleProps = {
    class: "view-toggle"
  },
  emptyStateEnhancedProps_2 = {
    key: 1,
    class: "empty-state-enhanced"
  },
  actionCardsProps_2 = {
    class: "action-cards"
  },
  viewContainerProps = {
    key: "list-view",
    class: "view-container"
  },
  idclickProps_2 = ["id", "onClick"],
  itemImageWrapperProps = {
    class: "item-image-wrapper"
  },
  srcaltProps_2 = ["src", "alt"],
  itemImagePlaceholderProps = {
    key: 1,
    class: "item-image-placeholder"
  },
  itemDetailsProps = {
    class: "item-details"
  },
  itemHeaderProps = {
    class: "item-header"
  },
  itemNameProps = {
    class: "item-name"
  },
  itemRatingProps = {
    class: "item-rating"
  },
  itemScoreProps = {
    class: "item-score"
  },
  idmouseleaveProps = ["id", "onMouseleave"],
  clickmouseenterProps = ["onClick", "onMouseenter"],
  itemMetaProps = {
    class: "item-meta"
  },
  ratingCountProps = {
    class: "rating-count"
  },
  hotCommentProps = {
    key: 0,
    class: "hot-comment"
  },
  commentTextProps = {
    class: "comment-text"
  },
  commentAuthorProps = {
    class: "comment-author"
  },
  hotCommentProps_2 = {
    key: 1,
    class: "hot-comment empty"
  },
  viewContainerProps_2 = {
    key: "grid-view",
    class: "view-container"
  },
  clickProps_2 = ["onClick"],
  gridItemCoverProps = {
    class: "grid-item-cover"
  },
  srcaltProps_3 = ["src", "alt"],
  gridItemScoreProps = {
    class: "grid-item-score"
  },
  gridItemInfoProps = {
    class: "grid-item-info"
  },
  gridItemNameProps = {
    class: "grid-item-name"
  },
  gridItemCountProps = {
    class: "grid-item-count"
  },
  fabContainerProps = {
    key: 0,
    id: "tour-rating-feedback",
    class: "fab-container"
  },
  fabMenuProps = {
    key: 0,
    class: "fab-menu"
  },
  Vt = defineComponent({
    __name: "CategoryPage",
    setup(event) {
      const useRouter1 = useRouter(),
        route = useRoute(),
        useToast1 = useToast(),
        useUserStore1 = useUserStore(),
        {
          shouldStartTour: appProviderContext,
          getCurrentStep: appProviderContext_2,
          TourStep: appProviderContext_3,
          saveStep: appProviderContext_4,
          highlightElement: appProviderContext_5,
          destroyDriver: appProviderContext_6,
          isInStarRatingTour: appProviderContext_7
        } = useAppProvider(),
        computedState = computed(() => Number(route.params.categoryId)),
        isNumValue = ref(!0),
        breadcrumb_3 = ref(null),
        isNumValue_2 = ref(!1),
        refVal4 = ref(1),
        expandedFilter = ref(!1),
        refVal6 = ref("hot"),
        list = [{
          label: "热门",
          value: "hot"
        }, {
          label: "高分",
          value: "high"
        }, {
          label: "低分",
          value: "low"
        }],
        refVal7 = ref("list"),
        refVal8 = ref({}),
        computedState_2 = computed(() => breadcrumb_3.value?.hasChildren ?? !1),
        computedState_3 = computed(() => breadcrumb_3.value?.children ?? []),
        computedState_4 = computed(() => {
          const list1 = [...(breadcrumb_3.value?.ratingItems ?? [])];
          switch (refVal6.value) {
            case "hot":
              return list1.sort((a, b) => b.ratingCount - a.ratingCount);
            case "high":
              return list1.sort((a_2, b_2) => b_2.averageScore - a_2.averageScore);
            case "low":
              return list1.sort((a_3, b_3) => a_3.averageScore - b_3.averageScore);
            default:
              return list1;
          }
        }),
        computedState_5 = computed(() => {
          if (!breadcrumb_3.value?.breadcrumb) return [];
          const breadcrumb = breadcrumb_3.value.breadcrumb;
          return [{
            id: 0,
            name: breadcrumb.school.name,
            path: "/community"
          }, ...breadcrumb.ancestors.map(item => ({
            id: item.id,
            name: item.name,
            path: `/community/category/${item.id}`
          })), {
            id: breadcrumb.current.id,
            name: breadcrumb.current.name,
            path: ""
          }];
        }),
        computedState_6 = computed(() => breadcrumb_3.value?.breadcrumb?.school?.id ?? null),
        computedState_7 = computed(() => {
          if (!breadcrumb_3.value?.breadcrumb) return "";
          const breadcrumb_2 = breadcrumb_3.value.breadcrumb;
          return [breadcrumb_2.school.name, ...breadcrumb_2.ancestors.map(item_2 => item_2.name), breadcrumb_2.current.name].join(" > ");
        });
      function helperFn0(input_2) {
        if (!useUserStore1.isLoggedIn) {
          useUserStore1.openLoginModal();
          return;
        }
        refVal4.value = input_2, expandedFilter.value = !1, isNumValue_2.value = !0;
      }
      function onClose_2() {
        isNumValue_2.value = !1;
      }
      function onClick_2() {
        expandedFilter.value = !expandedFilter.value;
      }
      function onClick_3() {
        expandedFilter.value = !1;
      }
      function onSuccess_2() {}
      async function loadData() {
        isNumValue.value = !0;
        try {
          const ratingCommunityCategoriesByIdResponse = await getRatingCommunityCategoriesById(computedState.value);
          ratingCommunityCategoriesByIdResponse.data.code === 200 ? breadcrumb_3.value = ratingCommunityCategoriesByIdResponse.data.data : useToast1.error(ratingCommunityCategoriesByIdResponse.data.message || "获取分类详情失败");
        } catch {
          useToast1.error("获取分类详情失败");
        } finally {
          isNumValue.value = !1;
        }
      }
      function navigateTo(item_3) {
        useRouter1.push(`/community/category/${item_3.id}`);
      }
      function navigateTo_2(targetId) {
        useRouter1.push(`/community/item/${targetId}`);
      }
      function helperFn8(input_5) {
        refVal6.value = input_5;
      }
      function helperFn9(input_6, extra) {
        refVal8.value[input_6] = extra;
      }
      function helperFn10(input_7) {
        refVal8.value[input_7] = 0;
      }
      function checkCondition(myStars_2) {
        return refVal8.value[myStars_2.id] ? refVal8.value[myStars_2.id] ?? 0 : myStars_2.myStars || 0;
      }
      async function loadData_2(myStars_3, extra_2, param2) {
        if (param2.stopPropagation(), appProviderContext_7()) {
          myStars_3.myStars = extra_2, myStars_3.myScore = extra_2 * 2;
          return;
        }
        if (!useUserStore1.isLoggedIn) {
          useUserStore1.openLoginModal();
          return;
        }
        const myStars = myStars_3.myStars,
          myScore = myStars_3.myScore;
        myStars_3.myStars = extra_2, myStars_3.myScore = extra_2 * 2;
        try {
          const ratingCommunityRatingsResponse = await createRatingCommunityRatings({
            ratingItemId: myStars_3.id,
            stars: extra_2
          });
          ratingCommunityRatingsResponse.data.code === 200 ? useToast1.success("评分成功") : (myStars_3.myStars = myStars, myStars_3.myScore = myScore, useToast1.error(ratingCommunityRatingsResponse.data.message || "评分失败"));
        } catch {
          myStars_3.myStars = myStars, myStars_3.myScore = myScore, useToast1.error("评分失败");
        }
      }
      const list2 = ["linear-gradient(135deg, #667eea, #764ba2)", "linear-gradient(135deg, #f093fb, #f5576c)", "linear-gradient(135deg, #4facfe, #00f2fe)", "linear-gradient(135deg, #43e97b, #38f9d7)", "linear-gradient(135deg, #fa709a, #fee140)", "linear-gradient(135deg, #a8edea, #fed6e3)"];
      function checkCondition_2(input_10) {
        return list2[input_10 % list2.length] || "linear-gradient(135deg, #667eea, #764ba2)";
      }
      watch(() => route.params.categoryId, watchSource => {
        watchSource && loadData();
      }), onMounted(() => {
        if (loadData(), appProviderContext()) {
          const localValue_15 = appProviderContext_2();
          localValue_15 >= appProviderContext_3.MINOR_SECTION_INTRO && localValue_15 <= appProviderContext_3.MINOR_SECTION_CLICK ? stopTimer(localValue_15) : localValue_15 >= appProviderContext_3.RATING_LIST_INTRO && localValue_15 <= appProviderContext_3.RATING_ITEM_STARS && stopTimer_2(localValue_15);
        }
      }), onUnmounted(() => {
        appProviderContext_6();
      });
      function stopTimer(input_12) {
        const interval = setInterval(() => {
          !isNumValue.value && breadcrumb_3.value && computedState_2.value && computedState_3.value.length > 0 && (clearInterval(interval), setTimeout(() => {
            helperFn16(input_12);
          }, 300));
        }, 100);
        setTimeout(() => clearInterval(interval), 5e3);
      }
      function stopTimer_2(input_13) {
        const interval = setInterval(() => {
          !isNumValue.value && breadcrumb_3.value && !computedState_2.value && computedState_4.value.length > 0 && (clearInterval(interval), setTimeout(() => {
            scrollToTarget_3(input_13);
          }, 300));
        }, 100);
        setTimeout(() => clearInterval(interval), 5e3);
      }
      function helperFn16(input_14) {
        switch (input_14) {
          case appProviderContext_3.MINOR_SECTION_INTRO:
            helperFn17();
            break;
          case appProviderContext_3.MINOR_SECTION_FEEDBACK:
            helperFn18();
            break;
          case appProviderContext_3.MINOR_SECTION_CLICK:
            helperFn19();
            break;
        }
      }
      function helperFn17() {
        appProviderContext_5("#tour-category-grid", "选择子分类", "这里将显示该分类下的所有子分类，点击可以查看该分类内的评分项目。", {
          side: "bottom",
          nextBtnText: "我知道了",
          onNextClick: () => {
            appProviderContext_4(appProviderContext_3.MINOR_SECTION_FEEDBACK), appProviderContext_6(), nextTick(() => helperFn18());
          }
        });
      }
      function helperFn18() {
        appProviderContext_5("#tour-category-feedback", "添加内容", "点击这个按钮可以创建新的分类或评分项目。", {
          side: "left",
          nextBtnText: "我知道了",
          onNextClick: () => {
            appProviderContext_4(appProviderContext_3.MINOR_SECTION_CLICK), appProviderContext_6(), nextTick(() => helperFn19());
          }
        });
      }
      function helperFn19() {
        appProviderContext_5("#tour-first-category", "查看评分项目", "点击选择子分类查看评分项目列表。", {
          side: "bottom",
          nextBtnText: "查看项目",
          onNextClick: () => {
            appProviderContext_4(appProviderContext_3.RATING_LIST_INTRO), appProviderContext_6(), computedState_3.value.length > 0 && navigateTo(computedState_3.value[0]);
          }
        });
      }
      function scrollToTarget_3(input_15) {
        switch (input_15) {
          case appProviderContext_3.RATING_LIST_INTRO:
            scrollToTarget();
            break;
          case appProviderContext_3.RATING_LIST_FEEDBACK:
            scrollToTarget_2();
            break;
          case appProviderContext_3.RATING_ITEM_CARD:
            helperFn23();
            break;
          case appProviderContext_3.RATING_ITEM_STARS:
            helperFn24();
            break;
        }
      }
      function scrollToTarget() {
        appProviderContext_5("#tour-rating-list", "评分项目列表", "这里将显示该分类内的所有评分项目，你可以查看评分、热门评论，并对它们进行评分。", {
          side: "top",
          nextBtnText: "我知道了",
          onNextClick: () => {
            appProviderContext_4(appProviderContext_3.RATING_LIST_FEEDBACK), appProviderContext_6(), window.scrollTo({
              top: document.body.scrollHeight,
              behavior: "smooth"
            }), setTimeout(() => scrollToTarget_2(), 500);
          }
        });
      }
      function scrollToTarget_2() {
        appProviderContext_5("#tour-rating-feedback", "添加内容", "点击这个按钮可以创建新的分类或评分项目。", {
          side: "left",
          nextBtnText: "我知道了",
          onNextClick: () => {
            appProviderContext_4(appProviderContext_3.RATING_ITEM_CARD), appProviderContext_6(), window.scrollTo({
              top: 0,
              behavior: "smooth"
            }), setTimeout(() => helperFn23(), 500);
          }
        });
      }
      function helperFn23() {
        appProviderContext_5("#tour-first-rating-item", "评分项目", "这是一个单独的评分项目，你可以直接在这里查看总分、热门评论以及对它进行评分。", {
          side: "bottom",
          nextBtnText: "我知道了",
          onNextClick: () => {
            appProviderContext_4(appProviderContext_3.RATING_ITEM_STARS), appProviderContext_6(), nextTick(() => helperFn24());
          }
        });
      }
      function helperFn24() {
        const staticText = useUserStore1.isLoggedIn ? "点击星星可以直接对该项目进行评分。现在试试给它打个分吧！" : "点击星星可以直接对该项目进行评分。现在试试点击星星体验一下吧！（登录后即可真正评分）";
        appProviderContext_5("#tour-star-rating", "快速评分", staticText, {
          side: "left",
          nextBtnText: "进入详情",
          allowInteraction: !0,
          onNextClick: () => {
            appProviderContext_4(appProviderContext_3.RATING_DETAIL_FEEDBACK), appProviderContext_6(), computedState_4.value.length > 0 && navigateTo_2(computedState_4.value[0].id);
          }
        });
      }
      return /* 渲染函数：构建组件模板 DOM 结构 */(item_4, renderCache) => {
        const routerLinkComponent = resolveComponent("router-link");
        return openBlock(), createElementBlock("div", pageContainerProps, [createVNode(PageHeader), createElementVNode("main", pageContentProps, [!isNumValue.value && breadcrumb_3.value ? (openBlock(), createElementBlock("nav", breadcrumbNavProps, [(openBlock(!0), createElementBlock(Fragment, null, renderList(computedState_5.value, (path_2, renderCache_2) => (openBlock(), createElementBlock(Fragment, {
          key: path_2.id
        }, [path_2.path ? (openBlock(), createBlock(routerLinkComponent, {
          key: 0,
          to: path_2.path,
          class: "breadcrumb-item"
        }, {
          default: withCtx(() => [renderCache_2 === 0 ? (openBlock(), createElementBlock("svg", breadcrumbIconProps, [...(renderCache[8] || (renderCache[8] = [createElementVNode("path", {
            d: "M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"
          }, null, -1), createElementVNode("polyline", {
            points: "9 22 9 12 15 12 15 22"
          }, null, -1)]))])) : createCommentVNode("", !0), createTextVNode(" " + toDisplayString(path_2.name), 1)]),
          _: 2
        }, 1032, ["to"])) : (openBlock(), createElementBlock("span", breadcrumbItemProps, toDisplayString(path_2.name), 1)), renderCache_2 < computedState_5.value.length - 1 ? (openBlock(), createElementBlock("svg", breadcrumbChevronProps, [...(renderCache[9] || (renderCache[9] = [createElementVNode("polyline", {
          points: "9 18 15 12 9 6"
        }, null, -1)]))])) : createCommentVNode("", !0)], 64))), 128))])) : createCommentVNode("", !0), isNumValue.value ? (openBlock(), createElementBlock("div", loadingContainerProps, [...(renderCache[10] || (renderCache[10] = [createElementVNode("div", {
          class: "loading-spinner"
        }, null, -1), createElementVNode("p", null, "加载中...", -1)]))])) : breadcrumb_3.value ? computedState_2.value ? (openBlock(), createElementBlock("div", contentContainerProps, [createElementVNode("h1", pageTitleProps, toDisplayString(breadcrumb_3.value.name), 1), computedState_3.value.length === 0 ? (openBlock(), createElementBlock("div", emptyStateEnhancedProps, [renderCache[14] || (renderCache[14] = createStaticVNode('<div class="empty-hero" data-v-dffedfa0><div class="empty-icon-large" data-v-dffedfa0><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" data-v-dffedfa0><rect x="3" y="3" width="18" height="18" rx="2" ry="2" data-v-dffedfa0></rect><line x1="3" y1="9" x2="21" y2="9" data-v-dffedfa0></line><line x1="9" y1="21" x2="9" y2="9" data-v-dffedfa0></line></svg></div><h2 data-v-dffedfa0>这里还是一片空白</h2><p data-v-dffedfa0>成为第一个贡献者，帮助完善这个分类</p></div>', 1)), createElementVNode("div", actionCardsProps, [createElementVNode("button", {
          class: "action-card",
          onClick: renderCache[0] || (renderCache[0] = input_16 => helperFn0(1))
        }, [...(renderCache[12] || (renderCache[12] = [createStaticVNode('<div class="action-card-icon category" data-v-dffedfa0><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" data-v-dffedfa0><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z" data-v-dffedfa0></path><line x1="12" y1="11" x2="12" y2="17" data-v-dffedfa0></line><line x1="9" y1="14" x2="15" y2="14" data-v-dffedfa0></line></svg></div><div class="action-card-content" data-v-dffedfa0><span class="action-card-title" data-v-dffedfa0>新建子分类</span><span class="action-card-desc" data-v-dffedfa0>添加一个新的分类层级</span></div>', 2)]))]), createElementVNode("button", {
          class: "action-card",
          onClick: renderCache[1] || (renderCache[1] = input_17 => helperFn0(2))
        }, [...(renderCache[13] || (renderCache[13] = [createStaticVNode('<div class="action-card-icon item" data-v-dffedfa0><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" data-v-dffedfa0><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" data-v-dffedfa0></polygon></svg></div><div class="action-card-content" data-v-dffedfa0><span class="action-card-title" data-v-dffedfa0>新建评分项目</span><span class="action-card-desc" data-v-dffedfa0>直接创建可评分的内容</span></div>', 2)]))])])])) : (openBlock(), createElementBlock("div", sectionGridProps, [(openBlock(!0), createElementBlock(Fragment, null, renderList(computedState_3.value, (imageUrl_2, renderCache_3) => (openBlock(), createElementBlock("div", {
          key: imageUrl_2.id,
          id: renderCache_3 === 0 ? "tour-first-category" : void 0,
          class: "section-card",
          onClick: input_18 => navigateTo(imageUrl_2)
        }, [createElementVNode("div", sectionCoverProps, [imageUrl_2.imageUrl ? (openBlock(), createElementBlock("img", {
          key: 0,
          src: imageUrl_2.imageUrl,
          alt: imageUrl_2.name,
          loading: "lazy"
        }, null, 8, srcaltProps)) : (openBlock(), createElementBlock("div", {
          key: 1,
          class: "section-placeholder",
          style: resolveComponentLoose({
            background: checkCondition_2(renderCache_3)
          })
        }, [...(renderCache[15] || (renderCache[15] = [createElementVNode("svg", {
          viewBox: "0 0 24 24",
          fill: "none",
          stroke: "currentColor",
          "stroke-width": "1.5"
        }, [createElementVNode("rect", {
          x: "3",
          y: "3",
          width: "18",
          height: "18",
          rx: "2",
          ry: "2"
        }), createElementVNode("line", {
          x1: "3",
          y1: "9",
          x2: "21",
          y2: "9"
        }), createElementVNode("line", {
          x1: "9",
          y1: "21",
          x2: "9",
          y2: "9"
        })], -1)]))], 4)), imageUrl_2.hasChildren ? (openBlock(), createElementBlock("div", countBadgeProps, toDisplayString(imageUrl_2.childrenCount) + " 个子分类 ", 1)) : imageUrl_2.itemCount > 0 ? (openBlock(), createElementBlock("div", countBadgeProps_2, toDisplayString(imageUrl_2.itemCount) + " 个项目 ", 1)) : createCommentVNode("", !0)]), createElementVNode("div", sectionInfoProps, [createElementVNode("h3", sectionNameProps, toDisplayString(imageUrl_2.name), 1), imageUrl_2.description ? (openBlock(), createElementBlock("p", sectionDescProps, toDisplayString(imageUrl_2.description), 1)) : createCommentVNode("", !0)])], 8, idclickProps))), 128))]))])) : (openBlock(), createElementBlock(Fragment, {
          key: 4
        }, [computedState_4.value.length > 0 ? (openBlock(), createElementBlock("div", filterBarProps, [createElementVNode("nav", filterNavProps, [createElementVNode("span", filterCountProps, toDisplayString(breadcrumb_3.value?.ratingItems?.length ?? 0) + " 个评分", 1), renderCache[16] || (renderCache[16] = createElementVNode("span", {
          class: "filter-separator"
        }, null, -1)), createElementVNode("div", filterButtonsProps, [(openBlock(), createElementBlock(Fragment, null, renderList(list, listItem => createElementVNode("button", {
          key: listItem.value,
          class: normalizeClass(["filter-btn", {
            active: refVal6.value === listItem.value
          }]),
          onClick: input_19 => helperFn8(listItem.value)
        }, toDisplayString(listItem.label), 11, clickProps)), 64))])]), createElementVNode("div", viewToggleProps, [createElementVNode("button", {
          class: normalizeClass(["view-btn", {
            active: refVal7.value === "list"
          }]),
          onClick: renderCache[2] || (renderCache[2] = input_20 => refVal7.value = "list"),
          title: "列表视图"
        }, [...(renderCache[17] || (renderCache[17] = [createStaticVNode('<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" data-v-dffedfa0><line x1="8" y1="6" x2="21" y2="6" data-v-dffedfa0></line><line x1="8" y1="12" x2="21" y2="12" data-v-dffedfa0></line><line x1="8" y1="18" x2="21" y2="18" data-v-dffedfa0></line><line x1="3" y1="6" x2="3.01" y2="6" data-v-dffedfa0></line><line x1="3" y1="12" x2="3.01" y2="12" data-v-dffedfa0></line><line x1="3" y1="18" x2="3.01" y2="18" data-v-dffedfa0></line></svg>', 1)]))], 2), createElementVNode("button", {
          class: normalizeClass(["view-btn", {
            active: refVal7.value === "grid"
          }]),
          onClick: renderCache[3] || (renderCache[3] = input_21 => refVal7.value = "grid"),
          title: "网格视图"
        }, [...(renderCache[18] || (renderCache[18] = [createStaticVNode('<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" data-v-dffedfa0><rect x="3" y="3" width="7" height="7" data-v-dffedfa0></rect><rect x="14" y="3" width="7" height="7" data-v-dffedfa0></rect><rect x="14" y="14" width="7" height="7" data-v-dffedfa0></rect><rect x="3" y="14" width="7" height="7" data-v-dffedfa0></rect></svg>', 1)]))], 2)])])) : createCommentVNode("", !0), computedState_4.value.length === 0 ? (openBlock(), createElementBlock("div", emptyStateEnhancedProps_2, [renderCache[21] || (renderCache[21] = createElementVNode("div", {
          class: "empty-hero"
        }, [createElementVNode("div", {
          class: "empty-icon-large"
        }, [createElementVNode("svg", {
          viewBox: "0 0 24 24",
          fill: "none",
          stroke: "currentColor",
          "stroke-width": "1.5"
        }, [createElementVNode("polygon", {
          points: "12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"
        })])]), createElementVNode("h2", null, "这里还是一片空白"), createElementVNode("p", null, "成为第一个贡献者，帮助完善这个分类")], -1)), createElementVNode("div", actionCardsProps_2, [createElementVNode("button", {
          class: "action-card",
          onClick: renderCache[4] || (renderCache[4] = input_22 => helperFn0(1))
        }, [...(renderCache[19] || (renderCache[19] = [createStaticVNode('<div class="action-card-icon category" data-v-dffedfa0><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" data-v-dffedfa0><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z" data-v-dffedfa0></path><line x1="12" y1="11" x2="12" y2="17" data-v-dffedfa0></line><line x1="9" y1="14" x2="15" y2="14" data-v-dffedfa0></line></svg></div><div class="action-card-content" data-v-dffedfa0><span class="action-card-title" data-v-dffedfa0>新建子分类</span><span class="action-card-desc" data-v-dffedfa0>添加一个新的分类层级</span></div>', 2)]))]), createElementVNode("button", {
          class: "action-card",
          onClick: renderCache[5] || (renderCache[5] = input_23 => helperFn0(2))
        }, [...(renderCache[20] || (renderCache[20] = [createStaticVNode('<div class="action-card-icon item" data-v-dffedfa0><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" data-v-dffedfa0><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" data-v-dffedfa0></polygon></svg></div><div class="action-card-content" data-v-dffedfa0><span class="action-card-title" data-v-dffedfa0>新建评分项目</span><span class="action-card-desc" data-v-dffedfa0>直接创建可评分的内容</span></div>', 2)]))])])])) : createCommentVNode("", !0), createVNode(Transition, {
          name: "view-switch",
          mode: "out-in"
        }, {
          default: withCtx(() => [refVal7.value === "list" ? (openBlock(), createElementBlock("div", viewContainerProps, [createVNode(TransitionGroup, {
            name: "list",
            tag: "div",
            id: "tour-rating-list",
            class: "rating-list"
          }, {
            default: withCtx(() => [(openBlock(!0), createElementBlock(Fragment, null, renderList(computedState_4.value, (url_2, renderCache_4) => (openBlock(), createElementBlock("div", {
              key: url_2.id,
              id: renderCache_4 === 0 ? "tour-first-rating-item" : void 0,
              class: "rating-item",
              onClick: item_5 => navigateTo_2(url_2.id)
            }, [createElementVNode("div", itemImageWrapperProps, [url_2.url ? (openBlock(), createElementBlock("img", {
              key: 0,
              src: url_2.url,
              alt: url_2.name,
              class: "item-image",
              loading: "lazy"
            }, null, 8, srcaltProps_2)) : (openBlock(), createElementBlock("div", itemImagePlaceholderProps, [...(renderCache[22] || (renderCache[22] = [createElementVNode("svg", {
              viewBox: "0 0 24 24",
              fill: "none",
              stroke: "currentColor",
              "stroke-width": "1.5"
            }, [createElementVNode("rect", {
              x: "3",
              y: "3",
              width: "18",
              height: "18",
              rx: "2",
              ry: "2"
            }), createElementVNode("circle", {
              cx: "8.5",
              cy: "8.5",
              r: "1.5"
            }), createElementVNode("polyline", {
              points: "21 15 16 10 5 21"
            })], -1)]))]))]), createElementVNode("div", itemDetailsProps, [createElementVNode("div", itemHeaderProps, [createElementVNode("h3", itemNameProps, toDisplayString(url_2.name), 1), createElementVNode("div", itemRatingProps, [createElementVNode("span", itemScoreProps, toDisplayString(url_2.averageScore.toFixed(1)) + "分", 1), createElementVNode("div", {
              id: renderCache_4 === 0 ? "tour-star-rating" : void 0,
              class: "star-rating",
              onMouseleave: item_6 => helperFn10(url_2.id)
            }, [(openBlock(), createElementBlock(Fragment, null, renderList(5, listItem_2 => createElementVNode("button", {
              key: listItem_2,
              class: normalizeClass(["star-btn", {
                filled: listItem_2 <= checkCondition(url_2)
              }]),
              onClick: input_26 => loadData_2(url_2, listItem_2, input_26),
              onMouseenter: item_7 => helperFn9(url_2.id, listItem_2)
            }, [...(renderCache[23] || (renderCache[23] = [createElementVNode("svg", {
              viewBox: "0 0 24 24",
              "stroke-width": "1.5"
            }, [createElementVNode("polygon", {
              points: "12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"
            })], -1)]))], 42, clickmouseenterProps)), 64))], 40, idmouseleaveProps)])]), createElementVNode("div", itemMetaProps, [createElementVNode("span", ratingCountProps, toDisplayString(url_2.ratingCount) + " 人评分", 1)]), url_2.topComment ? (openBlock(), createElementBlock("div", hotCommentProps, [createElementVNode("span", commentTextProps, '"' + toDisplayString(url_2.topComment.commentText) + '"', 1), createElementVNode("span", commentAuthorProps, "—— " + toDisplayString(url_2.topComment.nickname), 1)])) : (openBlock(), createElementBlock("div", hotCommentProps_2, [...(renderCache[24] || (renderCache[24] = [createElementVNode("span", {
              class: "comment-text"
            }, '"TA还在等着你评论呢！"', -1)]))]))])], 8, idclickProps_2))), 128))]),
            _: 1
          })])) : (openBlock(), createElementBlock("div", viewContainerProps_2, [createVNode(TransitionGroup, {
            name: "grid",
            tag: "div",
            class: "rating-grid"
          }, {
            default: withCtx(() => [(openBlock(!0), createElementBlock(Fragment, null, renderList(computedState_4.value, (url_3, renderCache_5) => (openBlock(), createElementBlock("div", {
              key: url_3.id,
              class: "grid-item",
              onClick: item_8 => navigateTo_2(url_3.id)
            }, [createElementVNode("div", gridItemCoverProps, [url_3.url ? (openBlock(), createElementBlock("img", {
              key: 0,
              src: url_3.url,
              alt: url_3.name,
              loading: "lazy"
            }, null, 8, srcaltProps_3)) : (openBlock(), createElementBlock("div", {
              key: 1,
              class: "grid-item-placeholder",
              style: resolveComponentLoose({
                background: checkCondition_2(renderCache_5)
              })
            }, [...(renderCache[25] || (renderCache[25] = [createElementVNode("svg", {
              viewBox: "0 0 24 24",
              fill: "none",
              stroke: "currentColor",
              "stroke-width": "1.5"
            }, [createElementVNode("polygon", {
              points: "12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"
            })], -1)]))], 4)), createElementVNode("div", gridItemScoreProps, toDisplayString(url_3.averageScore.toFixed(1)), 1)]), createElementVNode("div", gridItemInfoProps, [createElementVNode("h3", gridItemNameProps, toDisplayString(url_3.name), 1), createElementVNode("span", gridItemCountProps, toDisplayString(url_3.ratingCount) + " 人评分", 1)])], 8, clickProps_2))), 128))]),
            _: 1
          })]))]),
          _: 1
        })], 64)) : (openBlock(), createElementBlock("div", emptyContainerProps, [...(renderCache[11] || (renderCache[11] = [createElementVNode("div", {
          class: "empty-icon"
        }, [createElementVNode("svg", {
          viewBox: "0 0 24 24",
          fill: "none",
          stroke: "currentColor",
          "stroke-width": "1.5"
        }, [createElementVNode("circle", {
          cx: "12",
          cy: "12",
          r: "10"
        }), createElementVNode("path", {
          d: "M8 15h8M9 9h.01M15 9h.01"
        })])], -1), createElementVNode("h2", null, "分类不存在", -1), createElementVNode("p", null, "该分类可能已被删除或不存在", -1)]))]))]), createVNode(PageFooter), breadcrumb_3.value && !isNumValue.value ? (openBlock(), createElementBlock("div", fabContainerProps, [createVNode(Transition, {
          name: "fade"
        }, {
          default: withCtx(() => [expandedFilter.value ? (openBlock(), createElementBlock("div", {
            key: 0,
            class: "fab-overlay",
            onClick: onClick_3
          })) : createCommentVNode("", !0)]),
          _: 1
        }), createVNode(Transition, {
          name: "fab-menu"
        }, {
          default: withCtx(() => [expandedFilter.value ? (openBlock(), createElementBlock("div", fabMenuProps, [createElementVNode("button", {
            class: "fab-menu-item",
            onClick: renderCache[6] || (renderCache[6] = input_29 => helperFn0(1))
          }, [...(renderCache[26] || (renderCache[26] = [createElementVNode("svg", {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            "stroke-width": "1.5"
          }, [createElementVNode("path", {
            d: "M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"
          }), createElementVNode("line", {
            x1: "12",
            y1: "11",
            x2: "12",
            y2: "17"
          }), createElementVNode("line", {
            x1: "9",
            y1: "14",
            x2: "15",
            y2: "14"
          })], -1), createElementVNode("span", null, "新建分类", -1)]))]), createElementVNode("button", {
            class: "fab-menu-item",
            onClick: renderCache[7] || (renderCache[7] = input_30 => helperFn0(2))
          }, [...(renderCache[27] || (renderCache[27] = [createElementVNode("svg", {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            "stroke-width": "1.5"
          }, [createElementVNode("polygon", {
            points: "12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"
          })], -1), createElementVNode("span", null, "新建评分项目", -1)]))])])) : createCommentVNode("", !0)]),
          _: 1
        }), createElementVNode("button", {
          id: "tour-category-feedback",
          class: normalizeClass(["fab-button", {
            expanded: expandedFilter.value
          }]),
          onClick: onClick_2
        }, [...(renderCache[28] || (renderCache[28] = [createElementVNode("svg", {
          class: "fab-icon",
          viewBox: "0 0 24 24",
          fill: "none",
          stroke: "currentColor",
          "stroke-width": "1.5"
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
        })], -1)]))], 2)])) : createCommentVNode("", !0), createVNode(scopedStyle_zb0, {
          "is-open": isNumValue_2.value,
          "contribution-type": 2,
          "target-type": refVal4.value,
          "parent-id": computedState.value,
          "school-id": computedState_6.value,
          "parent-path": computedState_7.value,
          onClose: onClose_2,
          onSuccess: onSuccess_2
        }, null, 8, ["is-open", "target-type", "parent-id", "school-id", "parent-path"])]);
      };
    }
  }),
  Xt = applyScopeId(Vt, [["__scopeId", "data-v-dffedfa0"]]);

export { Xt }
export default Xt
</script>
