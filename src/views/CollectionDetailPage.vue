<script>
/**
 * CollectionDetailPage —— 逆向还原组件
 * 来源 chunk: CollectionDetailPage-B1MhHCDA.js
 * 路由: /community/collection/:collectionId   name=community-collection   层级=2   需登录=否
 * 职责: 合集详情
 * 说明: 保留原编译后的 render 函数（真实 Vue3 运行时 API 调用）。
 *       转写为 template 风险极高且无法保证与原始 DOM/动画 100% 一致，
 *       故按还原规范保留 render 并标注；setup 业务逻辑为原产物逐句还原。
 */
/*!
 * 页面模块：合集详情（CollectionDetailPage）
 * 路由：/community/collection/:collectionId   name=community-collection   层级=2   需登录=否
 * 功能：公开的「合集详情」页面，承载该业务模块的视图与交互逻辑。
 * 来源：assets/CollectionDetailPage-B1MhHCDA.js    站点：https://xmyzstudent.com/    日期：2026-07-21
 */
/* 导入：应用入口模块 —— Vue 运行时渲染辅助 / 全局状态(useUserStore) / 路由(useRouter) / Toast(useToast) 等 */
import { defineComponent, useUserStore, useRoute, ref, computed, onMounted, createElementBlock, createVNode, createElementVNode, Fragment, createStaticVNode, renderList, createCommentVNode, toDisplayString, useToast, normalizeClass, unref, useRouter, openBlock, applyScopeId } from "@/shared/runtime";
/* 导入：通用组件 —— 评分控件组件（星级/评分） */
import { getRatingCommunityCollectionsById, createRatingCommunityRatings } from "@/api/rating";
/* 导入：通用组件 —— 评分控件组件（星级/评分） */
import { getRatingSectionName } from "@/api/const/rating";
/* 导入：通用组件 —— 页面公共头部组件 */
import { PageHeader } from "@/components/PageHeader.vue";
/* 导入：通用组件 —— 页面公共底部组件 */
import { PageFooter } from "@/components/PageFooter.vue";
/* 模板属性配置：page-container */
/* 模板属性配置：page-content */
/* 模板属性配置：skeleton-list */
/* 模板属性配置：empty-container */
/* 模板属性配置：collection-header */
const CollectionDetailPageConfig = {
    class: "page-container"
  },
  CollectionDetailPageConfig_2 = {
    class: "page-content"
  },
  local_zb60 = {
    class: "skeleton-list"
  },
  local_zb61 = {
    key: 1,
    class: "empty-container"
  },
  local_zb62 = {
    class: "collection-header"
  },
  collectionCoverWrapperProps = {
    class: "collection-cover-wrapper"
  },
  srcaltProps = ["src", "alt"],
  collectionCoverPlaceholderProps = {
    key: 1,
    class: "collection-cover-placeholder"
  },
  collectionInfoProps = {
    class: "collection-info"
  },
  collectionTitleProps = {
    class: "collection-title"
  },
  collectionDescProps = {
    key: 0,
    class: "collection-desc"
  },
  collectionCountProps = {
    class: "collection-count"
  },
  emptyContainerProps = {
    key: 0,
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
    class: "rating-list"
  },
  clickProps_2 = ["onClick"],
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
  mouseleaveProps = ["onMouseleave"],
  clickmouseenterProps = ["onClick", "onMouseenter"],
  itemMetaProps = {
    class: "item-meta"
  },
  ratingCountProps = {
    class: "rating-count"
  },
  itemBreadcrumbTextProps = {
    class: "item-breadcrumb-text"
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
  Fe = defineComponent({
    __name: "CollectionDetailPage",
    setup(event) {
      const route = useRoute(),
        useRouter1 = useRouter(),
        useToast1 = useToast(),
        useUserStore1 = useUserStore(),
        numValue = Number(route.params.collectionId),
        isNumValue = ref(!0),
        entry = ref(null),
        refVal3 = ref("hot"),
        refVal4 = ref({}),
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
          const ratingCommunityCollectionsByIdResponse = await getRatingCommunityCollectionsById(numValue);
          ratingCommunityCollectionsByIdResponse.data.code === 200 ? entry.value = ratingCommunityCollectionsByIdResponse.data.data : useToast1.error(ratingCommunityCollectionsByIdResponse.data.message || "获取合集详情失败");
        } catch {
          useToast1.error("获取合集详情失败");
        } finally {
          isNumValue.value = !1;
        }
      }
      const computedState = computed(() => {
        if (!entry.value?.items) return [];
        const list1 = [...entry.value.items];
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
      function helperFn1(input_2) {
        refVal3.value = input_2;
      }
      function navigateTo(targetId) {
        useRouter1.push(`/community/item/${targetId}`);
      }
      function helperFn3(input_4, extra) {
        refVal4.value[input_4] = extra;
      }
      function helperFn4(input_5) {
        refVal4.value[input_5] = 0;
      }
      function checkCondition(myStars_2) {
        return refVal4.value[myStars_2.id] ? refVal4.value[myStars_2.id] ?? 0 : myStars_2.myStars || 0;
      }
      async function loadData_2(myStars_3, extra_2, param2) {
        if (param2.stopPropagation(), !useUserStore1.isLoggedIn) {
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
      return onMounted(() => {
        loadData();
      }), /* 渲染函数：构建组件模板 DOM 结构 */(seconds, renderCache) => (openBlock(), createElementBlock("div", CollectionDetailPageConfig, [createVNode(PageHeader), createElementVNode("main", CollectionDetailPageConfig_2, [isNumValue.value ? (openBlock(), createElementBlock(Fragment, {
        key: 0
      }, [renderCache[1] || (renderCache[1] = createStaticVNode('<div class="collection-header-skeleton" data-v-547bebe4><div class="skeleton-cover" data-v-547bebe4></div><div class="skeleton-info" data-v-547bebe4><div class="skeleton-title" data-v-547bebe4></div><div class="skeleton-desc" data-v-547bebe4></div></div></div><div class="skeleton-filter" data-v-547bebe4><div class="skeleton-total" data-v-547bebe4></div><div class="skeleton-buttons" data-v-547bebe4></div></div>', 2)), createElementVNode("div", local_zb60, [(openBlock(), createElementBlock(Fragment, null, renderList(4, listItem => createElementVNode("div", {
        key: listItem,
        class: "skeleton-item"
      }, [...(renderCache[0] || (renderCache[0] = [createStaticVNode('<div class="skeleton-image" data-v-547bebe4></div><div class="skeleton-content" data-v-547bebe4><div class="skeleton-title" data-v-547bebe4></div><div class="skeleton-rating" data-v-547bebe4></div><div class="skeleton-comment" data-v-547bebe4></div></div>', 2)]))])), 64))])], 64)) : entry.value ? (openBlock(), createElementBlock(Fragment, {
        key: 2
      }, [createElementVNode("div", local_zb62, [createElementVNode("div", collectionCoverWrapperProps, [entry.value.coverUrl ? (openBlock(), createElementBlock("img", {
        key: 0,
        src: entry.value.coverUrl,
        alt: entry.value.name,
        class: "collection-cover"
      }, null, 8, srcaltProps)) : (openBlock(), createElementBlock("div", collectionCoverPlaceholderProps, [...(renderCache[3] || (renderCache[3] = [createElementVNode("svg", {
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        "stroke-width": "1.5"
      }, [createElementVNode("path", {
        d: "M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"
      })], -1)]))]))]), createElementVNode("div", collectionInfoProps, [createElementVNode("h1", collectionTitleProps, toDisplayString(entry.value.name), 1), entry.value.description ? (openBlock(), createElementBlock("p", collectionDescProps, toDisplayString(entry.value.description), 1)) : createCommentVNode("", !0), createElementVNode("span", collectionCountProps, toDisplayString(entry.value.itemCount) + " 个评分项目", 1)])]), entry.value.items.length === 0 ? (openBlock(), createElementBlock("div", emptyContainerProps, [...(renderCache[4] || (renderCache[4] = [createElementVNode("div", {
        class: "empty-icon"
      }, [createElementVNode("svg", {
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        "stroke-width": "1.5"
      }, [createElementVNode("polygon", {
        points: "12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"
      })])], -1), createElementVNode("h2", null, "暂无评分项目", -1), createElementVNode("p", null, "该合集暂无可评分的项目", -1)]))])) : (openBlock(), createElementBlock(Fragment, {
        key: 1
      }, [createElementVNode("div", filterSectionProps, [createElementVNode("span", totalCountProps, "全部评分 / " + toDisplayString(entry.value.items.length), 1), createElementVNode("div", filterButtonsProps, [(openBlock(), createElementBlock(Fragment, null, renderList(list, listItem_2 => createElementVNode("button", {
        key: listItem_2.value,
        class: normalizeClass(["filter-btn", {
          active: refVal3.value === listItem_2.value
        }]),
        onClick: input_8 => helperFn1(listItem_2.value)
      }, toDisplayString(listItem_2.label), 11, clickProps)), 64))])]), createElementVNode("div", ratingListProps, [(openBlock(!0), createElementBlock(Fragment, null, renderList(computedState.value, url_2 => (openBlock(), createElementBlock("div", {
        key: url_2.id,
        class: "rating-item",
        onClick: item => navigateTo(url_2.id)
      }, [createElementVNode("div", itemImageWrapperProps, [url_2.url ? (openBlock(), createElementBlock("img", {
        key: 0,
        src: url_2.url,
        alt: url_2.name,
        class: "item-image",
        loading: "lazy"
      }, null, 8, srcaltProps_2)) : (openBlock(), createElementBlock("div", itemImagePlaceholderProps, [...(renderCache[5] || (renderCache[5] = [createElementVNode("svg", {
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
        class: "star-rating",
        onMouseleave: item_2 => helperFn4(url_2.id)
      }, [(openBlock(), createElementBlock(Fragment, null, renderList(5, listItem_3 => createElementVNode("button", {
        key: listItem_3,
        class: normalizeClass(["star-btn", {
          filled: listItem_3 <= checkCondition(url_2)
        }]),
        onClick: input_11 => loadData_2(url_2, listItem_3, input_11),
        onMouseenter: item_3 => helperFn3(url_2.id, listItem_3)
      }, [...(renderCache[6] || (renderCache[6] = [createElementVNode("svg", {
        viewBox: "0 0 24 24",
        "stroke-width": "1.5"
      }, [createElementVNode("polygon", {
        points: "12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"
      })], -1)]))], 42, clickmouseenterProps)), 64))], 40, mouseleaveProps)])]), createElementVNode("div", itemMetaProps, [createElementVNode("span", ratingCountProps, toDisplayString(url_2.ratingCount) + " 人评分", 1), createElementVNode("span", itemBreadcrumbTextProps, toDisplayString(unref(getRatingSectionName)(url_2.breadcrumb)), 1)]), url_2.topComment ? (openBlock(), createElementBlock("div", hotCommentProps, [createElementVNode("span", commentTextProps, '"' + toDisplayString(url_2.topComment.commentText) + '"', 1), createElementVNode("span", commentAuthorProps, "—— " + toDisplayString(url_2.topComment.nickname), 1)])) : (openBlock(), createElementBlock("div", hotCommentProps_2, [...(renderCache[7] || (renderCache[7] = [createElementVNode("span", {
        class: "comment-text"
      }, '"TA还在等着你评论呢！"', -1)]))]))])], 8, clickProps_2))), 128))])], 64))], 64)) : (openBlock(), createElementBlock("div", local_zb61, [...(renderCache[2] || (renderCache[2] = [createElementVNode("div", {
        class: "empty-icon"
      }, [createElementVNode("svg", {
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        "stroke-width": "1.5"
      }, [createElementVNode("path", {
        d: "M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"
      })])], -1), createElementVNode("h2", null, "合集不存在", -1), createElementVNode("p", null, "该合集可能已被删除或不可用", -1)]))]))]), createVNode(PageFooter)]));
    }
  }),
  Re = applyScopeId(Fe, [["__scopeId", "data-v-547bebe4"]]);

export { Re }
export default Re
</script>
