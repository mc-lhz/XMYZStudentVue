<script>
/**
 * RatingItemsPage —— 逆向还原组件
 * 来源 chunk: RatingItemsPage-wQzbgvsI.js
 * 路由: /community/minor/:minorId   name=community-minor   层级=3   需登录=否
 * 职责: 评分列表
 * 说明: 保留原编译后的 render 函数（真实 Vue3 运行时 API 调用）。
 *       转写为 template 风险极高且无法保证与原始 DOM/动画 100% 一致，
 *       故按还原规范保留 render 并标注；setup 业务逻辑为原产物逐句还原。
 */
/*!
 * 页面模块：评分列表（RatingItemsPage）
 * 路由：/community/minor/:minorId   name=community-minor   层级=3   需登录=否
 * 功能：公开的「评分列表」页面，承载该业务模块的视图与交互逻辑。
 * 来源：assets/RatingItemsPage-wQzbgvsI.js    站点：https://xmyzstudent.com/    日期：2026-07-21
 */
/* 导入：应用入口模块 —— Vue 运行时渲染辅助 / 全局状态(useUserStore) / 路由(useRouter) / Toast(useToast) 等 */
import { defineComponent, useUserStore, useRoute, ref, computed, onMounted, useAppProvider, onUnmounted, nextTick, createElementBlock, createVNode, createElementVNode, Fragment, renderList, toDisplayString, createTextVNode, unref, useToast, useRouter, createStaticVNode, normalizeClass, openBlock, applyScopeId } from "@/shared/runtime";
/* 导入：通用组件 —— 评分控件组件（星级/评分） */
import { getRatingCommunityMinorSectionsRatingItemsById as getRatingCommunityMinorSectionsRatingItemsById, createRatingCommunityRatings as createRatingCommunityRatings } from "@/api/rating";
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
  skeletonListProps = {
    class: "skeleton-list"
  },
  emptyContainerProps = {
    key: 1,
    class: "empty-container"
  },
  filterSectionProps = {
    class: "filter-section"
  },
  totalCountProps = {
    class: "total-count"
  },
  filterButtonsProps = {
    class: "filter-buttons"
  },
  clickProps = ["onClick"],
  ratingListProps = {
    id: "tour-rating-list",
    class: "rating-list"
  },
  idclickProps = ["id", "onClick"],
  itemImageWrapperProps = {
    class: "item-image-wrapper"
  },
  srcaltProps = ["src", "alt"],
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
  He = defineComponent({
    __name: "RatingItemsPage",
    setup(event) {
      const route = useRoute(),
        useRouter1 = useRouter(),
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
        numValue = Number(route.params.minorId),
        isNumValue = ref(!0),
        refVal2 = ref([]),
        refVal3 = ref("hot"),
        isNumValue_2 = ref(!1);
      function onClick_2() {
        if (!useUserStore1.isLoggedIn) {
          useUserStore1.openLoginModal();
          return;
        }
        isNumValue_2.value = !0;
      }
      function onClose_2() {
        isNumValue_2.value = !1;
      }
      function onSuccess_2() {}
      const refVal5 = ref({}),
        list = [{
          label: "热门",
          value: "hot"
        }, {
          label: "高分",
          value: "high"
        }, {
          label: "低分",
          value: "low"
        }];
      async function loadData() {
        isNumValue.value = !0;
        try {
          const ratingCommunityMinorSectionsRatingItemsByIdResponse = await getRatingCommunityMinorSectionsRatingItemsById(numValue);
          ratingCommunityMinorSectionsRatingItemsByIdResponse.data.code === 200 ? refVal2.value = ratingCommunityMinorSectionsRatingItemsByIdResponse.data.data : useToast1.error(ratingCommunityMinorSectionsRatingItemsByIdResponse.data.message || "获取评分列表失败");
        } catch {
          useToast1.error("获取评分列表失败");
        } finally {
          isNumValue.value = !1;
        }
      }
      const computedState = computed(() => {
        const list1 = [...refVal2.value];
        switch (refVal3.value) {
          case "hot":
            return list1.sort((a, b) => b.ratingCount - a.ratingCount);
          case "high":
            return list1.sort((a_2, b_2) => b_2.averageScore - a_2.averageScore);
          case "low":
            return list1.sort((a_3, b_3) => a_3.averageScore - b_3.averageScore);
          default:
            return list1;
        }
      });
      function helperFn4(input_2) {
        refVal3.value = input_2;
      }
      function navigateTo(targetId) {
        useRouter1.push(`/community/item/${targetId}`);
      }
      function helperFn6(input_4, extra) {
        refVal5.value[input_4] = extra;
      }
      function helperFn7(input_5) {
        refVal5.value[input_5] = 0;
      }
      function checkCondition(myStars_2) {
        return refVal5.value[myStars_2.id] ? refVal5.value[myStars_2.id] ?? 0 : myStars_2.myStars || 0;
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
      onMounted(() => {
        if (loadData(), appProviderContext()) {
          const localValue_14 = appProviderContext_2();
          localValue_14 >= appProviderContext_3.RATING_LIST_INTRO && localValue_14 <= appProviderContext_3.RATING_ITEM_STARS && stopTimer(localValue_14);
        }
      }), onUnmounted(() => {
        appProviderContext_6();
      });
      function stopTimer(input_8) {
        const interval = setInterval(() => {
          !isNumValue.value && refVal2.value.length > 0 && (clearInterval(interval), setTimeout(() => {
            scrollToTarget_3(input_8);
          }, 300));
        }, 100);
        setTimeout(() => clearInterval(interval), 5e3);
      }
      function scrollToTarget_3(input_9) {
        switch (input_9) {
          case appProviderContext_3.RATING_LIST_INTRO:
            scrollToTarget();
            break;
          case appProviderContext_3.RATING_LIST_FEEDBACK:
            scrollToTarget_2();
            break;
          case appProviderContext_3.RATING_ITEM_CARD:
            helperFn14();
            break;
          case appProviderContext_3.RATING_ITEM_STARS:
            helperFn15();
            break;
        }
      }
      function scrollToTarget() {
        appProviderContext_5("#tour-rating-list", "评分项目列表", "这里将显示该分区内的所有评分项目，你可以查看评分、热门评论，并对它们进行评分。", {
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
        appProviderContext_5("#tour-rating-feedback", "新建评分项目", "如果没找到想要的评分项目，可以点击这里发起添加请求。", {
          side: "top",
          nextBtnText: "我知道了",
          onNextClick: () => {
            appProviderContext_4(appProviderContext_3.RATING_ITEM_CARD), appProviderContext_6(), window.scrollTo({
              top: 0,
              behavior: "smooth"
            }), setTimeout(() => helperFn14(), 500);
          }
        });
      }
      function helperFn14() {
        appProviderContext_5("#tour-first-rating-item", "评分项目", "这是一个单独的评分项目，你可以直接在这里查看总分、热门评论以及对它进行评分。", {
          side: "bottom",
          nextBtnText: "我知道了",
          onNextClick: () => {
            appProviderContext_4(appProviderContext_3.RATING_ITEM_STARS), appProviderContext_6(), nextTick(() => helperFn15());
          }
        });
      }
      function helperFn15() {
        const staticText = useUserStore1.isLoggedIn ? "点击星星可以直接对该项目进行评分。现在试试给它打个分吧！" : "点击星星可以直接对该项目进行评分。现在试试点击星星体验一下吧！（登录后即可真正评分）";
        appProviderContext_5("#tour-star-rating", "快速评分", staticText, {
          side: "left",
          nextBtnText: "进入详情",
          allowInteraction: !0,
          onNextClick: () => {
            appProviderContext_4(appProviderContext_3.RATING_DETAIL_FEEDBACK), appProviderContext_6(), computedState.value.length > 0 && navigateTo(computedState.value[0].id);
          }
        });
      }
      return /* 渲染函数：构建组件模板 DOM 结构 */(item, renderCache) => (openBlock(), createElementBlock("div", pageContainerProps, [createVNode(PageHeader), createElementVNode("main", pageContentProps, [isNumValue.value ? (openBlock(), createElementBlock(Fragment, {
        key: 0
      }, [renderCache[1] || (renderCache[1] = createElementVNode("div", {
        class: "skeleton-filter"
      }, [createElementVNode("div", {
        class: "skeleton-total"
      }), createElementVNode("div", {
        class: "skeleton-buttons"
      })], -1)), createElementVNode("div", skeletonListProps, [(openBlock(), createElementBlock(Fragment, null, renderList(4, listItem => createElementVNode("div", {
        key: listItem,
        class: "skeleton-item"
      }, [...(renderCache[0] || (renderCache[0] = [createStaticVNode('<div class="skeleton-image" data-v-a97d258e></div><div class="skeleton-content" data-v-a97d258e><div class="skeleton-title" data-v-a97d258e></div><div class="skeleton-rating" data-v-a97d258e></div><div class="skeleton-comment" data-v-a97d258e></div></div>', 2)]))])), 64))])], 64)) : refVal2.value.length === 0 ? (openBlock(), createElementBlock("div", emptyContainerProps, [...(renderCache[2] || (renderCache[2] = [createElementVNode("div", {
        class: "empty-icon"
      }, [createElementVNode("svg", {
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        "stroke-width": "1.5"
      }, [createElementVNode("polygon", {
        points: "12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"
      })])], -1), createElementVNode("h2", null, "暂无评分项目", -1), createElementVNode("p", null, "该区域暂无可评分的项目", -1)]))])) : (openBlock(), createElementBlock(Fragment, {
        key: 2
      }, [createElementVNode("div", filterSectionProps, [createElementVNode("span", totalCountProps, "全部评分 / " + toDisplayString(refVal2.value.length), 1), createElementVNode("div", filterButtonsProps, [(openBlock(), createElementBlock(Fragment, null, renderList(list, listItem_2 => createElementVNode("button", {
        key: listItem_2.value,
        class: normalizeClass(["filter-btn", {
          active: refVal3.value === listItem_2.value
        }]),
        onClick: input_10 => helperFn4(listItem_2.value)
      }, toDisplayString(listItem_2.label), 11, clickProps)), 64))])]), createElementVNode("div", ratingListProps, [(openBlock(!0), createElementBlock(Fragment, null, renderList(computedState.value, (url_2, renderCache_2) => (openBlock(), createElementBlock("div", {
        key: url_2.id,
        id: renderCache_2 === 0 ? "tour-first-rating-item" : void 0,
        class: "rating-item",
        onClick: item_2 => navigateTo(url_2.id)
      }, [createElementVNode("div", itemImageWrapperProps, [url_2.url ? (openBlock(), createElementBlock("img", {
        key: 0,
        src: url_2.url,
        alt: url_2.name,
        class: "item-image",
        loading: "lazy"
      }, null, 8, srcaltProps)) : (openBlock(), createElementBlock("div", itemImagePlaceholderProps, [...(renderCache[3] || (renderCache[3] = [createElementVNode("svg", {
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
        id: renderCache_2 === 0 ? "tour-star-rating" : void 0,
        class: "star-rating",
        onMouseleave: item_3 => helperFn7(url_2.id)
      }, [(openBlock(), createElementBlock(Fragment, null, renderList(5, listItem_3 => createElementVNode("button", {
        key: listItem_3,
        class: normalizeClass(["star-btn", {
          filled: listItem_3 <= checkCondition(url_2)
        }]),
        onClick: input_13 => loadData_2(url_2, listItem_3, input_13),
        onMouseenter: item_4 => helperFn6(url_2.id, listItem_3)
      }, [...(renderCache[4] || (renderCache[4] = [createElementVNode("svg", {
        viewBox: "0 0 24 24",
        "stroke-width": "1.5"
      }, [createElementVNode("polygon", {
        points: "12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"
      })], -1)]))], 42, clickmouseenterProps)), 64))], 40, idmouseleaveProps)])]), createElementVNode("div", itemMetaProps, [createElementVNode("span", ratingCountProps, toDisplayString(url_2.ratingCount) + " 人评分", 1)]), url_2.topComment ? (openBlock(), createElementBlock("div", hotCommentProps, [createElementVNode("span", commentTextProps, '"' + toDisplayString(url_2.topComment.commentText) + '"', 1), createElementVNode("span", commentAuthorProps, "—— " + toDisplayString(url_2.topComment.nickname), 1)])) : (openBlock(), createElementBlock("div", hotCommentProps_2, [...(renderCache[5] || (renderCache[5] = [createElementVNode("span", {
        class: "comment-text"
      }, '"TA还在等着你评论呢！"', -1)]))]))])], 8, idclickProps))), 128))]), createElementVNode("div", {
        class: "feedback-prompt"
      }, [createElementVNode("button", {
        id: "tour-rating-feedback",
        class: "feedback-link",
        onClick: onClick_2
      }, [...(renderCache[6] || (renderCache[6] = [createElementVNode("svg", {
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
        y2: "16"
      }), createElementVNode("line", {
        x1: "8",
        y1: "12",
        x2: "16",
        y2: "12"
      })], -1), createTextVNode(" 没找到想要的评分项目？点我发起新建请求 ", -1)]))])])], 64))]), createVNode(PageFooter), createVNode(scopedStyle_zb0, {
        "is-open": isNumValue_2.value,
        "contribution-type": 2,
        "target-type": 2,
        "parent-id": unref(numValue),
        onClose: onClose_2,
        onSuccess: onSuccess_2
      }, null, 8, ["is-open", "parent-id"])]));
    }
  }),
  Je = applyScopeId(He, [["__scopeId", "data-v-a97d258e"]]);

export { Je }
export default Je
</script>
