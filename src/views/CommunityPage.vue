<script>
/**
 * CommunityPage —— 逆向还原组件
 * 来源 chunk: CommunityPage-AcOc2hqy.js
 * 路由: /community   name=community   层级=1   需登录=否
 * 职责: 评分社区
 * 说明: 保留原编译后的 render 函数（真实 Vue3 运行时 API 调用）。
 *       转写为 template 风险极高且无法保证与原始 DOM/动画 100% 一致，
 *       故按还原规范保留 render 并标注；setup 业务逻辑为原产物逐句还原。
 */
/*!
 * 页面模块：评分社区（CommunityPage）
 * 路由：/community   name=community   层级=1   需登录=否
 * 功能：公开的「评分社区」页面，承载该业务模块的视图与交互逻辑。
 * 来源：assets/CommunityPage-AcOc2hqy.js    站点：https://xmyzstudent.com/    日期：2026-07-21
 */
/* 导入：应用入口模块 —— Vue 运行时渲染辅助 / 全局状态(useUserStore) / 路由(useRouter) / Toast(useToast) 等 */
import { defineComponent, useUserStore, ref, onMounted, useAppProvider, onUnmounted, nextTick, createElementBlock, createVNode, createElementVNode, createCommentVNode, normalizeClass, Fragment, renderList, createTextVNode, toDisplayString, createStaticVNode, useRouter, useToast, unref, openBlock, applyScopeId } from "@/shared/runtime";
/* 导入：通用组件 —— 评分控件组件（星级/评分） */
import { getRatingCommunitySchoolsCategoriesById as getRatingCommunitySchoolsCategoriesById, getRatingCommunityHotItems as getRatingCommunityHotItems, getRatingCommunityRandomItems as getRatingCommunityRandomItems, getRatingCommunityCollections as getRatingCommunityCollections } from "@/api/rating";
/* 导入：通用组件 —— 评分控件组件（星级/评分） */
import { getRatingSectionName as getRatingSectionName } from "@/api/const/rating";
/* 导入：通用组件 —— 页面公共头部组件 */
import { PageHeader } from "@/components/PageHeader.vue";
/* 导入：通用组件 —— 页面公共底部组件 */
import { PageFooter } from "@/components/PageFooter.vue";
const pageContainerProps = {
    class: "page-container"
  },
  pageContentProps = {
    class: "page-content"
  },
  topSectionProps = {
    class: "top-section"
  },
  categoryPillsWrapperProps = {
    id: "tour-explore-section",
    class: "category-pills-wrapper"
  },
  idclickProps = ["id", "onClick"],
  staticProps0 = {
    key: 0,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    "stroke-width": "1.5"
  },
  staticProps1 = {
    key: 1,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    "stroke-width": "1.5"
  },
  staticProps2 = {
    key: 2,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    "stroke-width": "1.5"
  },
  staticProps3 = {
    key: 3,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    "stroke-width": "1.5"
  },
  staticProps4 = {
    key: 4,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    "stroke-width": "1.5"
  },
  contentCardProps = {
    id: "tour-hot-section",
    class: "content-card hot-section"
  },
  cardHeaderProps = {
    class: "card-header"
  },
  headerStatProps = {
    key: 0,
    class: "header-stat"
  },
  hotTopSkeletonProps = {
    key: 0,
    class: "hot-top-skeleton"
  },
  hotTopListProps = {
    class: "hot-top-list"
  },
  clickProps = ["onClick"],
  hotCardCountProps = {
    class: "hot-card-count"
  },
  hotCardCoverProps = {
    class: "hot-card-cover"
  },
  srcaltProps = ["src", "alt"],
  coverPlaceholderMiniProps = {
    key: 1,
    class: "cover-placeholder-mini"
  },
  hotCardInfoProps = {
    class: "hot-card-info"
  },
  hotCardNameProps = {
    class: "hot-card-name"
  },
  hotCardRatingProps = {
    class: "hot-card-rating"
  },
  starsDisplayProps = {
    class: "stars-display"
  },
  scoreTextProps = {
    class: "score-text"
  },
  hotCardCommentProps = {
    key: 0,
    class: "hot-card-comment"
  },
  commentTextProps = {
    class: "comment-text"
  },
  hotCardCommentProps_2 = {
    key: 1,
    class: "hot-card-comment empty"
  },
  hotMoreProps = {
    key: 0,
    class: "hot-more"
  },
  hotScrollProps = {
    class: "hot-scroll"
  },
  clickProps_2 = ["onClick"],
  hotScrollCoverProps = {
    class: "hot-scroll-cover"
  },
  srcaltProps_2 = ["src", "alt"],
  coverPlaceholderMiniProps_2 = {
    key: 1,
    class: "cover-placeholder-mini"
  },
  scrollScoreBadgeProps = {
    class: "scroll-score-badge"
  },
  hotScrollInfoProps = {
    class: "hot-scroll-info"
  },
  hotScrollNameProps = {
    class: "hot-scroll-name"
  },
  hotScrollCountProps = {
    class: "hot-scroll-count"
  },
  emptyStateProps = {
    key: 2,
    class: "empty-state small"
  },
  contentCardProps_2 = {
    id: "tour-random-section",
    class: "content-card"
  },
  cardHeaderProps_2 = {
    class: "card-header"
  },
  disabledProps = ["disabled"],
  itemScrollProps = {
    key: 0,
    class: "item-scroll"
  },
  itemScrollProps_2 = {
    key: 1,
    class: "item-scroll"
  },
  clickProps_3 = ["onClick"],
  itemCoverProps = {
    class: "item-cover"
  },
  srcaltProps_3 = ["src", "alt"],
  coverPlaceholderProps = {
    key: 1,
    class: "cover-placeholder"
  },
  scoreBadgeProps = {
    class: "score-badge"
  },
  itemInfoProps = {
    class: "item-info"
  },
  itemNameProps = {
    class: "item-name"
  },
  itemBreadcrumbProps = {
    class: "item-breadcrumb"
  },
  itemStatsProps = {
    class: "item-stats"
  },
  statItemProps = {
    class: "stat-item"
  },
  emptyStateProps_2 = {
    key: 2,
    class: "empty-state small"
  },
  contentCardProps_3 = {
    key: 0,
    id: "tour-collection-section",
    class: "content-card"
  },
  itemScrollProps_3 = {
    key: 0,
    class: "item-scroll"
  },
  itemScrollProps_4 = {
    key: 1,
    class: "item-scroll"
  },
  clickProps_4 = ["onClick"],
  collectionCoverProps = {
    class: "collection-cover"
  },
  srcaltProps_4 = ["src", "alt"],
  coverPlaceholderProps_2 = {
    key: 1,
    class: "cover-placeholder collection-placeholder"
  },
  countBadgeProps = {
    class: "count-badge"
  },
  itemInfoProps_2 = {
    class: "item-info"
  },
  itemNameProps_2 = {
    class: "item-name"
  },
  itemBreadcrumbProps_2 = {
    key: 0,
    class: "item-breadcrumb"
  },
  local_zb63 = 1,
  Eo = defineComponent({
    __name: "CommunityPage",
    setup(item) {
      const useRouter1 = useRouter(),
        useToast1 = useToast(),
        useUserStore1 = useUserStore(),
        {
          shouldStartTour: appProviderContext,
          getCurrentStep: appProviderContext_2,
          TourStep: appProviderContext_3,
          saveStep: appProviderContext_4,
          highlightElement: appProviderContext_5,
          showCenteredPopover: appProviderContext_6,
          destroyDriver: appProviderContext_7,
          completeTour: appProviderContext_8,
          forceStartTour: appProviderContext_9
        } = useAppProvider();
      function onClick_2() {
        if (!useUserStore1.isLoggedIn) {
          useUserStore1.openLoginModal();
          return;
        }
        useRouter1.push("/community/contributions");
      }
      function onClick_3() {
        appProviderContext_9(appProviderContext_3.COMMUNITY_EXPLORE), stopTimer();
      }
      const isNumValue = ref(!0),
        refVal2 = ref([]),
        refVal3 = ref([]),
        refVal4 = ref([]),
        refVal5 = ref([]),
        isNumValue_2 = ref(!0),
        disabledFilter = ref(!1),
        isNumValue_4 = ref(!0);
      async function loadData() {
        isNumValue.value = !0;
        try {
          const ratingCommunitySchoolsCategoriesByIdResponse = await getRatingCommunitySchoolsCategoriesById(local_zb63);
          ratingCommunitySchoolsCategoriesByIdResponse.data.code === 200 ? refVal2.value = ratingCommunitySchoolsCategoriesByIdResponse.data.data : useToast1.error(ratingCommunitySchoolsCategoriesByIdResponse.data.message || "获取分类列表失败");
        } catch {
          useToast1.error("获取分类列表失败");
        } finally {
          isNumValue.value = !1;
        }
      }
      async function loadData_2() {
        isNumValue_2.value = !0;
        try {
          const ratingCommunityHotItemsResponse = await getRatingCommunityHotItems(8);
          ratingCommunityHotItemsResponse.data.code === 200 && (refVal3.value = ratingCommunityHotItemsResponse.data.data);
        } catch {} finally {
          isNumValue_2.value = !1;
        }
      }
      async function loadData_3() {
        disabledFilter.value = !0;
        try {
          const ratingCommunityRandomItemsResponse = await getRatingCommunityRandomItems(local_zb63, 8);
          ratingCommunityRandomItemsResponse.data.code === 200 && (refVal4.value = ratingCommunityRandomItemsResponse.data.data.sort((a, b) => a.url && !b.url ? -1 : !a.url && b.url ? 1 : 0));
        } catch {} finally {
          disabledFilter.value = !1;
        }
      }
      async function loadData_4() {
        isNumValue_4.value = !0;
        try {
          const ratingCommunityCollectionsResponse = await getRatingCommunityCollections();
          ratingCommunityCollectionsResponse.data.code === 200 && (refVal5.value = ratingCommunityCollectionsResponse.data.data);
        } catch {} finally {
          isNumValue_4.value = !1;
        }
      }
      async function onClick_4() {
        await loadData_3();
      }
      function navigateTo(item_2) {
        useRouter1.push(`/community/item/${item_2.id}`);
      }
      function navigateTo_2(item_3) {
        useRouter1.push(`/community/collection/${item_3.id}`);
      }
      function formatValue(input_4) {
        return input_4.toFixed(1);
      }
      function navigateTo_3(item_4) {
        useRouter1.push(`/community/category/${item_4.id}`);
      }
      function checkCondition(input_6) {
        return input_6.includes("食堂") || input_6.includes("档口") || input_6.includes("餐") ? "utensils" : input_6.includes("建筑") || input_6.includes("楼") || input_6.includes("馆") ? "building" : input_6.includes("考试") || input_6.includes("测验") || input_6.includes("课程") ? "clipboard" : input_6.includes("活动") || input_6.includes("社团") ? "users" : "star";
      }
      onMounted(() => {
        if (loadData(), loadData_2(), loadData_3(), loadData_4(), appProviderContext()) {
          const localValue_14 = appProviderContext_2();
          localValue_14 === appProviderContext_3.COMMUNITY_EXPLORE ? stopTimer() : localValue_14 >= appProviderContext_3.COMMUNITY_HOT && localValue_14 <= appProviderContext_3.COMMUNITY_FINAL && stopTimer_2(localValue_14);
        }
      }), onUnmounted(() => {
        appProviderContext_7();
      });
      function stopTimer() {
        const interval = setInterval(() => {
          !isNumValue.value && refVal2.value.length > 0 && (clearInterval(interval), setTimeout(() => {
            helperFn14();
          }, 300));
        }, 100);
        setTimeout(() => clearInterval(interval), 5e3);
      }
      function stopTimer_2(input_7) {
        const interval = setInterval(() => {
          !isNumValue.value && !isNumValue_2.value && !disabledFilter.value && (clearInterval(interval), setTimeout(() => {
            scrollToTarget_3(input_7);
          }, 300));
        }, 100);
        setTimeout(() => clearInterval(interval), 5e3);
      }
      function helperFn14() {
        appProviderContext_5("#tour-explore-section", "探索分区", "你可以在这里根据分类入口找到所有评分项目。", {
          side: "bottom",
          nextBtnText: "选择分区",
          onNextClick: () => {
            appProviderContext_4(appProviderContext_3.MINOR_SECTION_INTRO), appProviderContext_7(), refVal2.value.length > 0 && navigateTo_3(refVal2.value[0]);
          }
        });
      }
      function scrollToTarget_3(input_8) {
        switch (input_8) {
          case appProviderContext_3.COMMUNITY_HOT:
            scrollToTarget();
            break;
          case appProviderContext_3.COMMUNITY_RANDOM:
            helperFn17();
            break;
          case appProviderContext_3.COMMUNITY_REFRESH:
            scrollToTarget_5();
            break;
          case appProviderContext_3.COMMUNITY_COLLECTION:
            scrollToTarget_4();
            break;
          case appProviderContext_3.COMMUNITY_FINAL:
            scrollToTarget_2();
            break;
        }
      }
      function scrollToTarget() {
        window.scrollTo({
          top: document.body.scrollHeight,
          behavior: "smooth"
        }), setTimeout(() => {
          appProviderContext_5("#tour-hot-section", "热门评分", "这里可以看到评分人数最多的评分项目。", {
            side: "top",
            onNextClick: () => {
              appProviderContext_4(appProviderContext_3.COMMUNITY_RANDOM), appProviderContext_7(), nextTick(() => helperFn17());
            }
          });
        }, 500);
      }
      function helperFn17() {
        appProviderContext_5("#tour-random-section", "随机发现", "这里会随机刷新一些评分项目，帮助你发现更多有趣的内容。", {
          side: "top",
          onNextClick: () => {
            appProviderContext_4(appProviderContext_3.COMMUNITY_REFRESH), appProviderContext_7(), nextTick(() => scrollToTarget_5());
          }
        });
      }
      function scrollToTarget_5() {
        appProviderContext_5("#tour-refresh-btn", "换一批", "你也可以点击它来刷新随机推荐的内容。", {
          side: "left",
          onNextClick: () => {
            appProviderContext_4(appProviderContext_3.COMMUNITY_COLLECTION), appProviderContext_7(), nextTick(() => scrollToTarget_4());
          }
        });
      }
      function scrollToTarget_4() {
        if (refVal5.value.length === 0) {
          appProviderContext_4(appProviderContext_3.COMMUNITY_FINAL), scrollToTarget_2();
          return;
        }
        appProviderContext_5("#tour-collection-section", "精选合集", "这里有部分热门项目的合集，从这里进入能更快找到你想要的内容。", {
          side: "top",
          onNextClick: () => {
            appProviderContext_4(appProviderContext_3.COMMUNITY_FINAL), appProviderContext_7(), nextTick(() => scrollToTarget_2());
          }
        });
      }
      function scrollToTarget_2() {
        window.scrollTo({
          top: 0,
          behavior: "smooth"
        }), setTimeout(() => {
          appProviderContext_6("欢迎来到评分社区", `<p style="margin-bottom: 12px;">我们希望你能够尽可能真实客观地进行评分，共同维护评分社区的良好氛围！</p><p style="font-family: 'Georgia', serif; font-style: italic; color: var(--color-text-secondary); font-size: 0.9em;">—— 2023届玄学狗狗倾情设计</p>`, {
            doneBtnText: "开始探索",
            onNextClick: () => {
              appProviderContext_8(), appProviderContext_7();
            }
          });
        }, 500);
      }
      return /* 渲染函数：构建组件模板 DOM 结构 */($routerItem, renderCache) => (openBlock(), createElementBlock("div", pageContainerProps, [createVNode(PageHeader, {
        "back-to": "/"
      }), createElementVNode("main", pageContentProps, [createElementVNode("div", topSectionProps, [createElementVNode("div", {
        class: "search-box",
        onClick: renderCache[0] || (renderCache[0] = input_9 => $routerItem.$router.push("/community/search"))
      }, [...(renderCache[1] || (renderCache[1] = [createElementVNode("svg", {
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        "stroke-width": "1.5"
      }, [createElementVNode("circle", {
        cx: "11",
        cy: "11",
        r: "8"
      }), createElementVNode("path", {
        d: "m21 21-4.35-4.35"
      })], -1), createElementVNode("span", null, "搜索食堂、建筑、课程...", -1)]))]), createElementVNode("div", {
        class: "quick-actions"
      }, [createElementVNode("button", {
        class: "quick-action-btn",
        onClick: onClick_2
      }, [...(renderCache[2] || (renderCache[2] = [createElementVNode("svg", {
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        "stroke-width": "1.5"
      }, [createElementVNode("path", {
        d: "M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2"
      }), createElementVNode("rect", {
        x: "9",
        y: "3",
        width: "6",
        height: "4",
        rx: "1"
      })], -1)]))]), createElementVNode("button", {
        class: "quick-action-btn guide-btn",
        onClick: onClick_3
      }, [...(renderCache[3] || (renderCache[3] = [createElementVNode("svg", {
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        "stroke-width": "2"
      }, [createElementVNode("circle", {
        cx: "12",
        cy: "12",
        r: "10"
      }), createElementVNode("path", {
        d: "M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"
      }), createElementVNode("circle", {
        cx: "12",
        cy: "17",
        r: "0.5",
        fill: "currentColor"
      })], -1), createElementVNode("span", null, "引导", -1)]))])])]), createElementVNode("div", categoryPillsWrapperProps, [createElementVNode("div", {
        class: normalizeClass(["category-pills", {
          "first-load": !isNumValue.value
        }])
      }, [isNumValue.value ? (openBlock(), createElementBlock(Fragment, {
        key: 0
      }, renderList(4, listItem => createElementVNode("div", {
        key: listItem,
        class: "category-pill-skeleton"
      })), 64)) : (openBlock(!0), createElementBlock(Fragment, {
        key: 1
      }, renderList(refVal2.value, (listItem_2, renderCache_2) => (openBlock(), createElementBlock("button", {
        key: listItem_2.id,
        id: renderCache_2 === 0 ? "tour-first-category" : void 0,
        class: normalizeClass(["category-pill", `category-pill-${renderCache_2 % 4 + 1}`]),
        onClick: input_10 => navigateTo_3(listItem_2)
      }, [checkCondition(listItem_2.name) === "utensils" ? (openBlock(), createElementBlock("svg", staticProps0, [...(renderCache[4] || (renderCache[4] = [createElementVNode("path", {
        d: "M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"
      }, null, -1), createElementVNode("path", {
        d: "M7 2v20"
      }, null, -1), createElementVNode("path", {
        d: "M21 15V2v0a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3zm0 0v7"
      }, null, -1)]))])) : checkCondition(listItem_2.name) === "building" ? (openBlock(), createElementBlock("svg", staticProps1, [...(renderCache[5] || (renderCache[5] = [createElementVNode("rect", {
        x: "4",
        y: "2",
        width: "16",
        height: "20",
        rx: "2",
        ry: "2"
      }, null, -1), createElementVNode("path", {
        d: "M9 22v-4h6v4"
      }, null, -1), createElementVNode("path", {
        d: "M8 6h.01M16 6h.01M12 6h.01M8 10h.01M16 10h.01M12 10h.01M8 14h.01M16 14h.01M12 14h.01"
      }, null, -1)]))])) : checkCondition(listItem_2.name) === "clipboard" ? (openBlock(), createElementBlock("svg", staticProps2, [...(renderCache[6] || (renderCache[6] = [createElementVNode("path", {
        d: "M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"
      }, null, -1), createElementVNode("rect", {
        x: "8",
        y: "2",
        width: "8",
        height: "4",
        rx: "1",
        ry: "1"
      }, null, -1), createElementVNode("path", {
        d: "M9 12h6M9 16h6"
      }, null, -1)]))])) : checkCondition(listItem_2.name) === "users" ? (openBlock(), createElementBlock("svg", staticProps3, [...(renderCache[7] || (renderCache[7] = [createElementVNode("path", {
        d: "M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"
      }, null, -1), createElementVNode("circle", {
        cx: "9",
        cy: "7",
        r: "4"
      }, null, -1), createElementVNode("path", {
        d: "M23 21v-2a4 4 0 0 0-3-3.87"
      }, null, -1), createElementVNode("path", {
        d: "M16 3.13a4 4 0 0 1 0 7.75"
      }, null, -1)]))])) : (openBlock(), createElementBlock("svg", staticProps4, [...(renderCache[8] || (renderCache[8] = [createElementVNode("polygon", {
        points: "12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"
      }, null, -1)]))])), createElementVNode("span", null, toDisplayString(listItem_2.name), 1), renderCache[9] || (renderCache[9] = createElementVNode("svg", {
        class: "pill-arrow",
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        "stroke-width": "2"
      }, [createElementVNode("polyline", {
        points: "9 18 15 12 9 6"
      })], -1))], 10, idclickProps))), 128))], 2), renderCache[10] || (renderCache[10] = createElementVNode("div", {
        class: "category-pills-fade"
      }, null, -1))]), createElementVNode("div", contentCardProps, [createElementVNode("div", cardHeaderProps, [renderCache[11] || (renderCache[11] = createElementVNode("h2", {
        class: "card-header-title"
      }, [createElementVNode("svg", {
        class: "title-icon hot",
        viewBox: "0 0 24 24",
        fill: "currentColor"
      }, [createElementVNode("path", {
        d: "M12 23c-4.97 0-9-3.58-9-8 0-1.95.7-3.76 1.86-5.14A7.5 7.5 0 0 1 9 5c0 .91.2 1.76.56 2.53.49 1.03 1.24 1.91 2.19 2.55A6.18 6.18 0 0 0 12 5.5a5.87 5.87 0 0 1 5.14 3A9.03 9.03 0 0 1 21 15c0 4.42-4.03 8-9 8z"
      })]), createTextVNode(" 热门评分 ")], -1)), refVal3.value.length > 0 ? (openBlock(), createElementBlock("span", headerStatProps, toDisplayString(refVal3.value.reduce((acc, cur) => acc + cur.ratingCount, 0)) + "+ 评价", 1)) : createCommentVNode("", !0)]), isNumValue_2.value ? (openBlock(), createElementBlock("div", hotTopSkeletonProps, [(openBlock(), createElementBlock(Fragment, null, renderList(3, listItem_3 => createElementVNode("div", {
        key: listItem_3,
        class: "hot-card-skeleton"
      }, [...(renderCache[12] || (renderCache[12] = [createStaticVNode('<div class="skeleton-cover-sm" data-v-10d81e5d></div><div class="skeleton-content" data-v-10d81e5d><div class="skeleton-line w60" data-v-10d81e5d></div><div class="skeleton-line w40" data-v-10d81e5d></div><div class="skeleton-line w80" data-v-10d81e5d></div></div>', 2)]))])), 64))])) : refVal3.value.length > 0 ? (openBlock(), createElementBlock(Fragment, {
        key: 1
      }, [createElementVNode("div", hotTopListProps, [(openBlock(!0), createElementBlock(Fragment, null, renderList(refVal3.value.slice(0, 3), (ratingCount_2, renderCache_3) => (openBlock(), createElementBlock("div", {
        key: ratingCount_2.id,
        class: "hot-card",
        onClick: input_11 => navigateTo(ratingCount_2)
      }, [createElementVNode("div", {
        class: normalizeClass(["hot-card-rank", `rank-${renderCache_3 + 1}`])
      }, toDisplayString(renderCache_3 + 1), 3), createElementVNode("span", hotCardCountProps, toDisplayString(ratingCount_2.ratingCount) + "人评分", 1), createElementVNode("div", hotCardCoverProps, [ratingCount_2.url ? (openBlock(), createElementBlock("img", {
        key: 0,
        src: ratingCount_2.url,
        alt: ratingCount_2.name,
        loading: "lazy"
      }, null, 8, srcaltProps)) : (openBlock(), createElementBlock("div", coverPlaceholderMiniProps, [...(renderCache[13] || (renderCache[13] = [createElementVNode("svg", {
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        "stroke-width": "1.5"
      }, [createElementVNode("polygon", {
        points: "12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"
      })], -1)]))]))]), createElementVNode("div", hotCardInfoProps, [createElementVNode("h3", hotCardNameProps, toDisplayString(ratingCount_2.name), 1), createElementVNode("div", hotCardRatingProps, [createElementVNode("div", starsDisplayProps, [(openBlock(), createElementBlock(Fragment, null, renderList(5, listItem_4 => createElementVNode("svg", {
        key: listItem_4,
        viewBox: "0 0 24 24",
        class: normalizeClass({
          filled: listItem_4 <= Math.round(ratingCount_2.averageScore / 2)
        })
      }, [...(renderCache[14] || (renderCache[14] = [createElementVNode("polygon", {
        points: "12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"
      }, null, -1)]))], 2)), 64))]), createElementVNode("span", scoreTextProps, toDisplayString(formatValue(ratingCount_2.averageScore)), 1)]), ratingCount_2.topComment ? (openBlock(), createElementBlock("div", hotCardCommentProps, [createElementVNode("span", commentTextProps, '"' + toDisplayString(ratingCount_2.topComment.commentText) + '" —— ' + toDisplayString(ratingCount_2.topComment.nickname), 1)])) : (openBlock(), createElementBlock("div", hotCardCommentProps_2, [...(renderCache[15] || (renderCache[15] = [createElementVNode("span", {
        class: "comment-text"
      }, '"快来抢沙发吧！"', -1)]))]))])], 8, clickProps))), 128))]), refVal3.value.length > 3 ? (openBlock(), createElementBlock("div", hotMoreProps, [renderCache[17] || (renderCache[17] = createElementVNode("div", {
        class: "hot-more-header"
      }, [createElementVNode("span", {
        class: "hot-more-label"
      }, "更多热门")], -1)), createElementVNode("div", hotScrollProps, [(openBlock(!0), createElementBlock(Fragment, null, renderList(refVal3.value.slice(3), url_2 => (openBlock(), createElementBlock("div", {
        key: url_2.id,
        class: "hot-scroll-card",
        onClick: input_12 => navigateTo(url_2)
      }, [createElementVNode("div", hotScrollCoverProps, [url_2.url ? (openBlock(), createElementBlock("img", {
        key: 0,
        src: url_2.url,
        alt: url_2.name,
        loading: "lazy"
      }, null, 8, srcaltProps_2)) : (openBlock(), createElementBlock("div", coverPlaceholderMiniProps_2, [...(renderCache[16] || (renderCache[16] = [createElementVNode("svg", {
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        "stroke-width": "1.5"
      }, [createElementVNode("polygon", {
        points: "12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"
      })], -1)]))])), createElementVNode("div", scrollScoreBadgeProps, toDisplayString(formatValue(url_2.averageScore)), 1)]), createElementVNode("div", hotScrollInfoProps, [createElementVNode("h4", hotScrollNameProps, toDisplayString(url_2.name), 1), createElementVNode("span", hotScrollCountProps, toDisplayString(url_2.ratingCount) + "人评分", 1)])], 8, clickProps_2))), 128))])])) : createCommentVNode("", !0)], 64)) : (openBlock(), createElementBlock("div", emptyStateProps, [...(renderCache[18] || (renderCache[18] = [createElementVNode("p", null, "暂无热门评分", -1)]))]))]), createElementVNode("div", contentCardProps_2, [createElementVNode("div", cardHeaderProps_2, [renderCache[21] || (renderCache[21] = createStaticVNode('<h2 class="card-header-title" data-v-10d81e5d><svg class="title-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" data-v-10d81e5d><rect x="3" y="3" width="18" height="18" rx="2" ry="2" data-v-10d81e5d></rect><circle cx="8.5" cy="8.5" r="1.5" data-v-10d81e5d></circle><circle cx="15.5" cy="8.5" r="1.5" data-v-10d81e5d></circle><circle cx="15.5" cy="15.5" r="1.5" data-v-10d81e5d></circle><circle cx="8.5" cy="15.5" r="1.5" data-v-10d81e5d></circle></svg> 随机发现 </h2>', 1)), createElementVNode("button", {
        id: "tour-refresh-btn",
        class: "refresh-btn",
        disabled: disabledFilter.value,
        onClick: onClick_4
      }, [(openBlock(), createElementBlock("svg", {
        class: normalizeClass({
          spinning: disabledFilter.value
        }),
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        "stroke-width": "2"
      }, [...(renderCache[19] || (renderCache[19] = [createElementVNode("polyline", {
        points: "23 4 23 10 17 10"
      }, null, -1), createElementVNode("path", {
        d: "M20.49 15a9 9 0 1 1-2.12-9.36L23 10"
      }, null, -1)]))], 2)), renderCache[20] || (renderCache[20] = createElementVNode("span", null, "换一批", -1))], 8, disabledProps)]), disabledFilter.value && refVal4.value.length === 0 ? (openBlock(), createElementBlock("div", itemScrollProps, [(openBlock(), createElementBlock(Fragment, null, renderList(4, listItem_5 => createElementVNode("div", {
        key: listItem_5,
        class: "item-skeleton"
      }, [...(renderCache[22] || (renderCache[22] = [createElementVNode("div", {
        class: "skeleton-cover"
      }, null, -1), createElementVNode("div", {
        class: "skeleton-info"
      }, [createElementVNode("div", {
        class: "skeleton-title"
      }), createElementVNode("div", {
        class: "skeleton-meta"
      })], -1)]))])), 64))])) : refVal4.value.length > 0 ? (openBlock(), createElementBlock("div", itemScrollProps_2, [(openBlock(!0), createElementBlock(Fragment, null, renderList(refVal4.value, url_3 => (openBlock(), createElementBlock("div", {
        key: url_3.id,
        class: "item-card",
        onClick: input_13 => navigateTo(url_3)
      }, [createElementVNode("div", itemCoverProps, [url_3.url ? (openBlock(), createElementBlock("img", {
        key: 0,
        src: url_3.url,
        alt: url_3.name,
        loading: "lazy"
      }, null, 8, srcaltProps_3)) : (openBlock(), createElementBlock("div", coverPlaceholderProps, [...(renderCache[23] || (renderCache[23] = [createElementVNode("svg", {
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        "stroke-width": "1.5"
      }, [createElementVNode("polygon", {
        points: "12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"
      })], -1)]))])), createElementVNode("div", scoreBadgeProps, [renderCache[24] || (renderCache[24] = createElementVNode("svg", {
        viewBox: "0 0 24 24",
        fill: "currentColor"
      }, [createElementVNode("polygon", {
        points: "12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"
      })], -1)), createElementVNode("span", null, toDisplayString(formatValue(url_3.averageScore)), 1)])]), createElementVNode("div", itemInfoProps, [createElementVNode("h3", itemNameProps, toDisplayString(url_3.name), 1), createElementVNode("p", itemBreadcrumbProps, toDisplayString(unref(getRatingSectionName)(url_3.breadcrumb)), 1), createElementVNode("div", itemStatsProps, [createElementVNode("span", statItemProps, toDisplayString(url_3.ratingCount) + " 人评分", 1)])])], 8, clickProps_3))), 128))])) : (openBlock(), createElementBlock("div", emptyStateProps_2, [...(renderCache[25] || (renderCache[25] = [createElementVNode("p", null, "暂无推荐", -1)]))]))]), isNumValue_4.value || refVal5.value.length > 0 ? (openBlock(), createElementBlock("div", contentCardProps_3, [renderCache[28] || (renderCache[28] = createElementVNode("div", {
        class: "card-header"
      }, [createElementVNode("h2", {
        class: "card-header-title"
      }, [createElementVNode("svg", {
        class: "title-icon collection",
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        "stroke-width": "2"
      }, [createElementVNode("path", {
        d: "M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"
      })]), createTextVNode(" 精选合集 ")])], -1)), isNumValue_4.value ? (openBlock(), createElementBlock("div", itemScrollProps_3, [(openBlock(), createElementBlock(Fragment, null, renderList(4, listItem_6 => createElementVNode("div", {
        key: listItem_6,
        class: "collection-skeleton"
      }, [...(renderCache[26] || (renderCache[26] = [createElementVNode("div", {
        class: "skeleton-cover"
      }, null, -1), createElementVNode("div", {
        class: "skeleton-info"
      }, [createElementVNode("div", {
        class: "skeleton-title"
      }), createElementVNode("div", {
        class: "skeleton-meta"
      })], -1)]))])), 64))])) : refVal5.value.length > 0 ? (openBlock(), createElementBlock("div", itemScrollProps_4, [(openBlock(!0), createElementBlock(Fragment, null, renderList(refVal5.value, entry => (openBlock(), createElementBlock("div", {
        key: entry.id,
        class: "collection-card",
        onClick: input_14 => navigateTo_2(entry)
      }, [createElementVNode("div", collectionCoverProps, [entry.coverUrl ? (openBlock(), createElementBlock("img", {
        key: 0,
        src: entry.coverUrl,
        alt: entry.name,
        loading: "lazy"
      }, null, 8, srcaltProps_4)) : (openBlock(), createElementBlock("div", coverPlaceholderProps_2, [...(renderCache[27] || (renderCache[27] = [createElementVNode("svg", {
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        "stroke-width": "1.5"
      }, [createElementVNode("path", {
        d: "M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"
      })], -1)]))])), createElementVNode("div", countBadgeProps, [createElementVNode("span", null, toDisplayString(entry.itemCount) + " 项", 1)])]), createElementVNode("div", itemInfoProps_2, [createElementVNode("h3", itemNameProps_2, toDisplayString(entry.name), 1), entry.description ? (openBlock(), createElementBlock("p", itemBreadcrumbProps_2, toDisplayString(entry.description), 1)) : createCommentVNode("", !0)])], 8, clickProps_4))), 128))])) : createCommentVNode("", !0)])) : createCommentVNode("", !0)]), createVNode(PageFooter)]));
    }
  }),
  zo = applyScopeId(Eo, [["__scopeId", "data-v-10d81e5d"]]);

export { zo }
export default zo
</script>
