<script>
/**
 * CommunitySearchPage —— 逆向还原组件
 * 来源 chunk: CommunitySearchPage-Bt5X32By.js
 * 路由: /community/search   name=community-search   层级=2   需登录=否
 * 职责: 搜索
 * 说明: 保留原编译后的 render 函数（真实 Vue3 运行时 API 调用）。
 *       转写为 template 风险极高且无法保证与原始 DOM/动画 100% 一致，
 *       故按还原规范保留 render 并标注；setup 业务逻辑为原产物逐句还原。
 */
/*!
 * 页面模块：搜索（CommunitySearchPage）
 * 路由：/community/search   name=community-search   层级=2   需登录=否
 * 功能：公开的「搜索」页面，承载该业务模块的视图与交互逻辑。
 * 来源：assets/CommunitySearchPage-Bt5X32By.js    站点：https://xmyzstudent.com/    日期：2026-07-21
 */
/* 导入：应用入口模块 —— Vue 运行时渲染辅助 / 全局状态(useUserStore) / 路由(useRouter) / Toast(useToast) 等 */
import { defineComponent, useUserStore, ref, onMounted, nextTick, createElementBlock, createVNode, createElementVNode, withDirectives, vModelText, Fragment, renderList, createStaticVNode, toDisplayString, useToast, normalizeClass, createCommentVNode, useRouter, openBlock, applyScopeId } from "@/shared/runtime";
/* 导入：通用组件 —— 评分控件组件（星级/评分） */
import { searchRatingCommunity, createRatingCommunityRatings } from "@/api/rating";
/* 导入：通用组件 —— 页面公共头部组件 */
import { PageHeader } from "@/components/PageHeader.vue";
/* 模板属性配置：page-container */
/* 模板属性配置：page-content */
/* 模板属性配置：search-section */
/* 模板属性配置：search-box */
/* 模板属性配置：skeleton-list */
/* 模板属性配置：empty-container */
const local_zb64 = {
    class: "page-container"
  },
  local_zb65 = {
    class: "page-content"
  },
  local_zb66 = {
    class: "search-section"
  },
  local_zb67 = {
    class: "search-box"
  },
  local_zb68 = ["disabled"],
  local_zb69 = {
    key: 0,
    class: "skeleton-list"
  },
  CommunitySearchPageConfig = {
    key: 1,
    class: "empty-container"
  },
  emptyContainerProps = {
    key: 2,
    class: "empty-container"
  },
  filterSectionProps = {
    class: "filter-section"
  },
  totalCountProps = {
    class: "total-count"
  },
  ratingListProps = {
    class: "rating-list"
  },
  clickProps = ["onClick"],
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
  mouseleaveProps = ["onMouseleave"],
  clickmouseenterProps = ["onClick", "onMouseenter"],
  itemMetaProps = {
    class: "item-meta"
  },
  ratingCountProps = {
    class: "rating-count"
  },
  itemBreadcrumbProps = {
    key: 0,
    class: "item-breadcrumb"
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
  Se = defineComponent({
    __name: "CommunitySearchPage",
    setup(we) {
      const useRouter1 = useRouter(),
        useToast1 = useToast(),
        useUserStore1 = useUserStore(),
        refVal = ref(""),
        items_2 = ref([]),
        total_2 = ref(0),
        isNumValue = ref(!1),
        isNumValue_2 = ref(!1),
        refVal6 = ref(null),
        refVal7 = ref({});
      function checkCondition(ancestors_2) {
        if (!ancestors_2) return "";
        const list = [];
        return ancestors_2.ancestors && Array.isArray(ancestors_2.ancestors) && ancestors_2.ancestors.forEach(item => {
          item.name && list.push(item.name);
        }), ancestors_2.current && ancestors_2.current.name && list.push(ancestors_2.current.name), list.join(" / ");
      }
      async function onClick_2() {
        const trimmedText = refVal.value.trim();
        if (trimmedText) {
          isNumValue.value = !0, isNumValue_2.value = !0;
          try {
            const ratingCommunityResponse = await searchRatingCommunity(trimmedText);
            ratingCommunityResponse.data.code === 200 ? (items_2.value = ratingCommunityResponse.data.data.items, total_2.value = ratingCommunityResponse.data.data.total) : useToast1.error(ratingCommunityResponse.data.message || "搜索失败");
          } catch {
            useToast1.error("搜索失败");
          } finally {
            isNumValue.value = !1;
          }
        }
      }
      function navigateTo(targetId) {
        useRouter1.push(`/community/item/${targetId}`);
      }
      function helperFn3(input_3, extra) {
        refVal7.value[input_3] = extra;
      }
      function helperFn4(input_4) {
        refVal7.value[input_4] = 0;
      }
      function checkCondition_2(myStars_2) {
        return refVal7.value[myStars_2.id] ? refVal7.value[myStars_2.id] ?? 0 : myStars_2.myStars || 0;
      }
      async function loadData(myStars_3, extra_2, param2) {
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
      function onKeydown_2(event) {
        event.key === "Enter" && onClick_2();
      }
      return onMounted(() => {
        nextTick(() => {
          refVal6.value?.focus();
        });
      }), /* 渲染函数：构建组件模板 DOM 结构 */(item_2, renderCache) => (openBlock(), createElementBlock("div", local_zb64, [createVNode(PageHeader, {
        "back-to": "/community"
      }), createElementVNode("main", local_zb65, [createElementVNode("div", local_zb66, [createElementVNode("div", local_zb67, [renderCache[2] || (renderCache[2] = createElementVNode("svg", {
        class: "search-icon",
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
      })], -1)), withDirectives(createElementVNode("input", {
        ref_key: "searchInputRef",
        ref: refVal6,
        "onUpdate:modelValue": renderCache[0] || (renderCache[0] = input_8 => refVal.value = input_8),
        type: "text",
        enterkeyhint: "search",
        class: "search-input",
        placeholder: "搜索食堂、建筑、课程...",
        onKeydown: onKeydown_2
      }, null, 544), [[vModelText, refVal.value]]), createElementVNode("button", {
        class: "search-trigger-btn",
        onClick: onClick_2,
        disabled: !refVal.value.trim()
      }, [...(renderCache[1] || (renderCache[1] = [createElementVNode("svg", {
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        "stroke-width": "2"
      }, [createElementVNode("polyline", {
        points: "9 18 15 12 9 6"
      })], -1)]))], 8, local_zb68)])]), isNumValue.value ? (openBlock(), createElementBlock("div", local_zb69, [(openBlock(), createElementBlock(Fragment, null, renderList(4, listItem => createElementVNode("div", {
        key: listItem,
        class: "skeleton-item"
      }, [...(renderCache[3] || (renderCache[3] = [createStaticVNode('<div class="skeleton-image" data-v-0deb6a1a></div><div class="skeleton-content" data-v-0deb6a1a><div class="skeleton-title" data-v-0deb6a1a></div><div class="skeleton-rating" data-v-0deb6a1a></div><div class="skeleton-comment" data-v-0deb6a1a></div></div>', 2)]))])), 64))])) : isNumValue_2.value ? items_2.value.length === 0 ? (openBlock(), createElementBlock("div", emptyContainerProps, [...(renderCache[5] || (renderCache[5] = [createStaticVNode('<div class="empty-icon warning" data-v-0deb6a1a><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" data-v-0deb6a1a><circle cx="12" cy="12" r="10" data-v-0deb6a1a></circle><line x1="12" y1="8" x2="12" y2="12" data-v-0deb6a1a></line><line x1="12" y1="16" x2="12.01" y2="16" data-v-0deb6a1a></line></svg></div><h2 data-v-0deb6a1a>未找到相关结果</h2><p data-v-0deb6a1a>换个关键词试试吧</p>', 3)]))])) : (openBlock(), createElementBlock(Fragment, {
        key: 3
      }, [createElementVNode("div", filterSectionProps, [createElementVNode("span", totalCountProps, "搜索结果 / " + toDisplayString(total_2.value), 1)]), createElementVNode("div", ratingListProps, [(openBlock(!0), createElementBlock(Fragment, null, renderList(items_2.value, url_2 => (openBlock(), createElementBlock("div", {
        key: url_2.id,
        class: "rating-item",
        onClick: item_3 => navigateTo(url_2.id)
      }, [createElementVNode("div", itemImageWrapperProps, [url_2.url ? (openBlock(), createElementBlock("img", {
        key: 0,
        src: url_2.url,
        alt: url_2.name,
        class: "item-image",
        loading: "lazy"
      }, null, 8, srcaltProps)) : (openBlock(), createElementBlock("div", itemImagePlaceholderProps, [...(renderCache[6] || (renderCache[6] = [createElementVNode("svg", {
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
        onMouseleave: item_4 => helperFn4(url_2.id)
      }, [(openBlock(), createElementBlock(Fragment, null, renderList(5, listItem_2 => createElementVNode("button", {
        key: listItem_2,
        class: normalizeClass(["star-btn", {
          filled: listItem_2 <= checkCondition_2(url_2)
        }]),
        onClick: input_11 => loadData(url_2, listItem_2, input_11),
        onMouseenter: item_5 => helperFn3(url_2.id, listItem_2)
      }, [...(renderCache[7] || (renderCache[7] = [createElementVNode("svg", {
        viewBox: "0 0 24 24",
        "stroke-width": "1.5"
      }, [createElementVNode("polygon", {
        points: "12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"
      })], -1)]))], 42, clickmouseenterProps)), 64))], 40, mouseleaveProps)])]), createElementVNode("div", itemMetaProps, [createElementVNode("span", ratingCountProps, toDisplayString(url_2.ratingCount) + " 人评分", 1), "breadcrumb" in url_2 && checkCondition(url_2.breadcrumb) ? (openBlock(), createElementBlock("span", itemBreadcrumbProps, toDisplayString(checkCondition(url_2.breadcrumb)), 1)) : createCommentVNode("", !0)]), url_2.topComment ? (openBlock(), createElementBlock("div", hotCommentProps, [createElementVNode("span", commentTextProps, '"' + toDisplayString(url_2.topComment.commentText) + '"', 1), createElementVNode("span", commentAuthorProps, "—— " + toDisplayString(url_2.topComment.nickname), 1)])) : (openBlock(), createElementBlock("div", hotCommentProps_2, [...(renderCache[8] || (renderCache[8] = [createElementVNode("span", {
        class: "comment-text"
      }, '"TA还在等着你评论呢！"', -1)]))]))])], 8, clickProps))), 128))])], 64)) : (openBlock(), createElementBlock("div", CommunitySearchPageConfig, [...(renderCache[4] || (renderCache[4] = [createElementVNode("div", {
        class: "empty-icon"
      }, [createElementVNode("svg", {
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
      })])], -1), createElementVNode("h2", null, "搜索评分项目", -1), createElementVNode("p", null, "输入关键词，点击箭头或按回车搜索", -1)]))]))])]));
    }
  }),
  Me = applyScopeId(Se, [["__scopeId", "data-v-0deb6a1a"]]);

export { Me }
export default Me
</script>
