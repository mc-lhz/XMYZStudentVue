<script>
/**
 * MyContributionsPage —— 逆向还原组件
 * 来源 chunk: MyContributionsPage-DzgGggsY.js
 * 路由: /community/contributions   name=community-contributions   层级=2   需登录=是
 * 职责: 我的反馈
 * 说明: 保留原编译后的 render 函数（真实 Vue3 运行时 API 调用）。
 *       转写为 template 风险极高且无法保证与原始 DOM/动画 100% 一致，
 *       故按还原规范保留 render 并标注；setup 业务逻辑为原产物逐句还原。
 */
/*!
 * 页面模块：我的反馈（MyContributionsPage）
 * 路由：/community/contributions   name=community-contributions   层级=2   需登录=是
 * 功能：登录后的「我的反馈」页面，承载该业务模块的视图与交互逻辑。
 * 来源：assets/MyContributionsPage-DzgGggsY.js    站点：https://xmyzstudent.com/    日期：2026-07-21
 */
/* 导入：应用入口模块 —— Vue 运行时渲染辅助 / 全局状态(useUserStore) / 路由(useRouter) / Toast(useToast) 等 */
import { defineComponent, useUserStore, ref, computed, onMounted, createElementBlock, createVNode, createElementVNode, Fragment, renderList, createCommentVNode, toDisplayString, useToast, normalizeClass, createStaticVNode, createTextVNode, openBlock, applyScopeId } from "@/shared/runtime";
/* 导入：通用组件 —— 评分控件组件（星级/评分） */
import { getRatingCommunityContributionsMy } from "@/api/rating";
/* 导入：通用组件 —— 页面公共头部组件 */
import { PageHeader } from "@/components/PageHeader.vue";
/* 导入：通用组件 —— 页面公共底部组件 */
import { PageFooter } from "@/components/PageFooter.vue";
/* 模板属性配置：page-container */
/* 模板属性配置：page-content */
/* 模板属性配置：filter-tabs */
/* 模板属性配置：loading-container */
/* 模板属性配置：empty-container */
/* 模板属性配置：contributions-list */
/* 模板属性配置：card-header */
/* 模板属性配置：card-badges */
const local_zb79 = {
    class: "page-container"
  },
  MyContributionsPageConfig = {
    class: "page-content"
  },
  MyContributionsPageConfig_2 = {
    class: "filter-tabs"
  },
  MyContributionsPageList = ["onClick"],
  MyContributionsPageConfig_3 = {
    key: 0,
    class: "loading-container"
  },
  MyContributionsPageConfig_4 = {
    key: 1,
    class: "empty-container"
  },
  MyContributionsPageConfig_5 = {
    key: 2,
    class: "contributions-list"
  },
  MyContributionsPageConfig_6 = {
    class: "card-header"
  },
  MyContributionsPageConfig_7 = {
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
  targetBadgeProps = {
    class: "target-badge"
  },
  cardTimeProps = {
    class: "card-time"
  },
  cardBodyProps = {
    class: "card-body"
  },
  cardTitleProps = {
    class: "card-title"
  },
  cardReasonProps = {
    class: "card-reason"
  },
  cardDetailsProps = {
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
  imageBoxProps_2 = {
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
  reviewTimeProps = {
    key: 1,
    class: "review-time"
  },
  loadMoreProps = {
    key: 0,
    class: "load-more"
  },
  disabledProps = ["disabled"],
  noMoreProps = {
    key: 1,
    class: "no-more"
  },
  Be = defineComponent({
    __name: "MyContributionsPage",
    setup(item) {
      const useToast1 = useToast(),
        useUserStore1 = useUserStore(),
        disabledFilter = ref(!0),
        items_2 = ref([]),
        total_2 = ref(0),
        page_2 = ref(1),
        pageSize = ref(20),
        refVal6 = ref(null),
        list = [{
          label: "全部",
          value: null
        }, {
          label: "待审核",
          value: 0
        }, {
          label: "已通过",
          value: 1
        }, {
          label: "已拒绝",
          value: 2
        }],
        computedState = computed(() => items_2.value.length < total_2.value);
      async function loadData(input_2 = !1) {
        if (!useUserStore1.isLoggedIn) {
          useUserStore1.openLoginModal();
          return;
        }
        input_2 && (page_2.value = 1, items_2.value = []), disabledFilter.value = !0;
        try {
          const obj = {
            page: page_2.value,
            size: pageSize.value
          };
          refVal6.value !== null && (obj.status = refVal6.value);
          const ratingCommunityContributionsMyResponse = await getRatingCommunityContributionsMy(obj);
          ratingCommunityContributionsMyResponse.data.code === 200 ? (input_2 ? items_2.value = ratingCommunityContributionsMyResponse.data.data.items : items_2.value = [...items_2.value, ...ratingCommunityContributionsMyResponse.data.data.items], total_2.value = ratingCommunityContributionsMyResponse.data.data.total) : useToast1.error(ratingCommunityContributionsMyResponse.data.message || "获取反馈列表失败");
        } catch {
          useToast1.error("获取反馈列表失败");
        } finally {
          disabledFilter.value = !1;
        }
      }
      function helperFn2(input_3) {
        refVal6.value = input_3, loadData(!0);
      }
      function onClick_2() {
        !computedState.value || disabledFilter.value || (page_2.value++, loadData());
      }
      function helperFn4(input_4) {
        switch (input_4) {
          case 0:
            return "status-pending";
          case 1:
            return "status-approved";
          case 2:
            return "status-rejected";
          default:
            return "";
        }
      }
      function checkCondition(input_5) {
        return input_5 === 1 ? "edit" : "plus";
      }
      function checkCondition_2(input_6) {
        const date = new Date(input_6),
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
      function helperFn7(input_7) {
        switch (input_7) {
          case "name":
            return "名称";
          case "description":
            return "描述";
          case "image":
            return "图片";
          default:
            return input_7;
        }
      }
      return onMounted(() => {
        loadData(!0);
      }), /* 渲染函数：构建组件模板 DOM 结构 */(item_2, renderCache) => (openBlock(), createElementBlock("div", local_zb79, [createVNode(PageHeader, {
        "back-to": "/community"
      }), createElementVNode("main", MyContributionsPageConfig, [createElementVNode("div", MyContributionsPageConfig_2, [(openBlock(), createElementBlock(Fragment, null, renderList(list, listItem => createElementVNode("button", {
        key: listItem.value ?? "all",
        class: normalizeClass(["filter-tab", {
          active: refVal6.value === listItem.value
        }]),
        onClick: input_8 => helperFn2(listItem.value)
      }, toDisplayString(listItem.label), 11, MyContributionsPageList)), 64))]), disabledFilter.value && items_2.value.length === 0 ? (openBlock(), createElementBlock("div", MyContributionsPageConfig_3, [(openBlock(), createElementBlock(Fragment, null, renderList(3, listItem_2 => createElementVNode("div", {
        key: listItem_2,
        class: "skeleton-card"
      }, [...(renderCache[0] || (renderCache[0] = [createStaticVNode('<div class="skeleton-header" data-v-82f219f7><div class="skeleton-badge" data-v-82f219f7></div><div class="skeleton-time" data-v-82f219f7></div></div><div class="skeleton-title" data-v-82f219f7></div><div class="skeleton-desc" data-v-82f219f7></div>', 3)]))])), 64))])) : !disabledFilter.value && items_2.value.length === 0 ? (openBlock(), createElementBlock("div", MyContributionsPageConfig_4, [...(renderCache[1] || (renderCache[1] = [createElementVNode("svg", {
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
      }), createElementVNode("path", {
        d: "M9 12h6M9 16h6"
      })], -1), createElementVNode("h3", null, "暂无反馈记录", -1), createElementVNode("p", null, "在评分社区中发现问题或想贡献内容时，可以提交反馈", -1)]))])) : (openBlock(), createElementBlock("div", MyContributionsPageConfig_5, [(openBlock(!0), createElementBlock(Fragment, null, renderList(items_2.value, contributionType_2 => (openBlock(), createElementBlock("div", {
        key: contributionType_2.id,
        class: "contribution-card"
      }, [createElementVNode("div", MyContributionsPageConfig_6, [createElementVNode("div", MyContributionsPageConfig_7, [createElementVNode("span", {
        class: normalizeClass(["type-badge", checkCondition(contributionType_2.contributionType)])
      }, [contributionType_2.contributionType === 1 ? (openBlock(), createElementBlock("svg", staticProps0, [...(renderCache[2] || (renderCache[2] = [createElementVNode("path", {
        d: "M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"
      }, null, -1), createElementVNode("path", {
        d: "M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"
      }, null, -1)]))])) : (openBlock(), createElementBlock("svg", staticProps1, [...(renderCache[3] || (renderCache[3] = [createElementVNode("circle", {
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
      }, null, -1)]))])), createTextVNode(" " + toDisplayString(contributionType_2.contributionTypeDisplay), 1)], 2), createElementVNode("span", targetBadgeProps, toDisplayString(contributionType_2.targetTypeDisplay), 1), createElementVNode("span", {
        class: normalizeClass(["status-badge", helperFn4(contributionType_2.status)])
      }, toDisplayString(contributionType_2.statusDisplay), 3)]), createElementVNode("span", cardTimeProps, toDisplayString(checkCondition_2(contributionType_2.createdAt)), 1)]), createElementVNode("div", cardBodyProps, [createElementVNode("h3", cardTitleProps, [contributionType_2.contributionType === 1 ? (openBlock(), createElementBlock(Fragment, {
        key: 0
      }, [createTextVNode(" 修改「" + toDisplayString(contributionType_2.targetName || "未知目标") + "」 ", 1)], 64)) : (openBlock(), createElementBlock(Fragment, {
        key: 1
      }, [createTextVNode(" 新建" + toDisplayString(contributionType_2.targetTypeDisplay), 1)], 64))]), createElementVNode("p", cardReasonProps, "提交原因：" + toDisplayString(contributionType_2.reason), 1), createElementVNode("div", cardDetailsProps, [(openBlock(!0), createElementBlock(Fragment, null, renderList(contributionType_2.details, (fieldNameDisplay_2, renderCache_2) => (openBlock(), createElementBlock("div", {
        key: renderCache_2,
        class: "detail-item"
      }, [createElementVNode("span", detailLabelProps, toDisplayString(fieldNameDisplay_2.fieldNameDisplay || helperFn7(fieldNameDisplay_2.fieldName)), 1), fieldNameDisplay_2.fieldName === "image" ? (openBlock(), createElementBlock("div", detailImagesProps, [contributionType_2.contributionType === 1 ? (openBlock(), createElementBlock("div", imageCompareProps, [createElementVNode("div", imageBoxProps, [renderCache[4] || (renderCache[4] = createElementVNode("span", {
        class: "image-label"
      }, "修改前", -1)), fieldNameDisplay_2.oldImageUrl ? (openBlock(), createElementBlock("img", {
        key: 0,
        src: fieldNameDisplay_2.oldImageUrl,
        alt: "修改前图片",
        class: "detail-image"
      }, null, 8, srcProps)) : (openBlock(), createElementBlock("div", imagePlaceholderProps, "无图片"))]), renderCache[6] || (renderCache[6] = createElementVNode("svg", {
        class: "arrow-icon",
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        "stroke-width": "2"
      }, [createElementVNode("path", {
        d: "M5 12h14M12 5l7 7-7 7"
      })], -1)), createElementVNode("div", imageBoxProps_2, [renderCache[5] || (renderCache[5] = createElementVNode("span", {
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
      }, null, 8, srcProps_3)) : (openBlock(), createElementBlock("div", imagePlaceholderProps_3, "未上传图片"))], 64))])) : (openBlock(), createElementBlock("div", detailContentProps, [contributionType_2.contributionType === 1 && fieldNameDisplay_2.oldValue !== void 0 ? (openBlock(), createElementBlock("div", textCompareProps, [createElementVNode("span", oldValueProps, toDisplayString(fieldNameDisplay_2.oldValue || "（空）"), 1), renderCache[7] || (renderCache[7] = createElementVNode("svg", {
        class: "arrow-icon small",
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        "stroke-width": "2"
      }, [createElementVNode("path", {
        d: "M5 12h14M12 5l7 7-7 7"
      })], -1)), createElementVNode("span", newValueProps, toDisplayString(fieldNameDisplay_2.newValue), 1)])) : (openBlock(), createElementBlock("span", newValueProps_2, toDisplayString(fieldNameDisplay_2.newValue), 1))]))]))), 128))])]), contributionType_2.status === 2 && contributionType_2.rejectReason ? (openBlock(), createElementBlock("div", rejectReasonProps, [renderCache[8] || (renderCache[8] = createElementVNode("svg", {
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
      })], -1)), createElementVNode("span", null, "拒绝原因：" + toDisplayString(contributionType_2.rejectReason), 1)])) : createCommentVNode("", !0), contributionType_2.reviewedAt ? (openBlock(), createElementBlock("div", reviewTimeProps, " 审核于 " + toDisplayString(checkCondition_2(contributionType_2.reviewedAt)), 1)) : createCommentVNode("", !0)]))), 128)), computedState.value ? (openBlock(), createElementBlock("div", loadMoreProps, [createElementVNode("button", {
        class: "load-more-btn",
        disabled: disabledFilter.value,
        onClick: onClick_2
      }, toDisplayString(disabledFilter.value ? "加载中..." : "加载更多"), 9, disabledProps)])) : items_2.value.length > 0 ? (openBlock(), createElementBlock("div", noMoreProps, " 已加载全部 ")) : createCommentVNode("", !0)]))]), createVNode(PageFooter)]));
    }
  }),
  $e = applyScopeId(Be, [["__scopeId", "data-v-82f219f7"]]);

export { $e }
export default $e
</script>
