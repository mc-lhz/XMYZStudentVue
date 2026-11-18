<script>
/**
 * MinorSectionPage —— 逆向还原组件
 * 来源 chunk: MinorSectionPage-CaGZwHME.js
 * 路由: /community/major/:majorId   name=community-major   层级=2   需登录=否
 * 职责: 选择小分区
 * 说明: 保留原编译后的 render 函数（真实 Vue3 运行时 API 调用）。
 *       转写为 template 风险极高且无法保证与原始 DOM/动画 100% 一致，
 *       故按还原规范保留 render 并标注；setup 业务逻辑为原产物逐句还原。
 */
/*!
 * 页面模块：选择小分区（MinorSectionPage）
 * 路由：/community/major/:majorId   name=community-major   层级=2   需登录=否
 * 功能：公开的「选择小分区」页面，承载该业务模块的视图与交互逻辑。
 * 来源：assets/MinorSectionPage-CaGZwHME.js    站点：https://xmyzstudent.com/    日期：2026-07-21
 */
/* 导入：应用入口模块 —— Vue 运行时渲染辅助 / 全局状态(useUserStore) / 路由(useRouter) / Toast(useToast) 等 */
import { defineComponent, useUserStore, useRoute, ref, onMounted, useAppProvider, onUnmounted, nextTick, createElementBlock, createVNode, createElementVNode, createCommentVNode, createStaticVNode, Fragment, renderList, createTextVNode, unref, useToast, useRouter, resolveComponentLoose, toDisplayString, openBlock, applyScopeId } from "@/shared/runtime";
/* 导入：通用组件 —— 评分控件组件（星级/评分） */
import { getRatingCommunityMajorSectionsMinorSectionsById } from "@/api/rating";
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
  contentContainerProps = {
    class: "content-container"
  },
  loadingContainerProps = {
    key: 0,
    class: "loading-container"
  },
  emptyContainerProps = {
    key: 1,
    class: "empty-container"
  },
  sectionGridProps = {
    key: 2,
    id: "tour-minor-section-grid",
    class: "section-grid"
  },
  idclickProps = ["id", "onClick"],
  sectionCoverProps = {
    class: "section-cover"
  },
  srcaltProps = ["src", "alt"],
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
  feedbackPromptProps = {
    key: 3,
    class: "feedback-prompt"
  },
  pe = defineComponent({
    __name: "MinorSectionPage",
    setup(item) {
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
          destroyDriver: appProviderContext_6
        } = useAppProvider(),
        numValue = Number(route.params.majorId),
        isNumValue = ref(!0),
        refVal2 = ref([]),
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
      async function loadData() {
        isNumValue.value = !0;
        try {
          const ratingCommunityMajorSectionsMinorSectionsByIdResponse = await getRatingCommunityMajorSectionsMinorSectionsById(numValue);
          ratingCommunityMajorSectionsMinorSectionsByIdResponse.data.code === 200 ? refVal2.value = ratingCommunityMajorSectionsMinorSectionsByIdResponse.data.data : useToast1.error(ratingCommunityMajorSectionsMinorSectionsByIdResponse.data.message || "获取分区列表失败");
        } catch {
          useToast1.error("获取分区列表失败");
        } finally {
          isNumValue.value = !1;
        }
      }
      function navigateTo(item_2) {
        useRouter1.push(`/community/minor/${item_2.id}`);
      }
      const list = ["linear-gradient(135deg, #667eea, #764ba2)", "linear-gradient(135deg, #f093fb, #f5576c)", "linear-gradient(135deg, #4facfe, #00f2fe)", "linear-gradient(135deg, #43e97b, #38f9d7)", "linear-gradient(135deg, #fa709a, #fee140)", "linear-gradient(135deg, #a8edea, #fed6e3)"];
      function checkCondition(input_3) {
        return list[input_3 % list.length] || "linear-gradient(135deg, #667eea, #764ba2)";
      }
      onMounted(() => {
        if (loadData(), appProviderContext()) {
          const localValue_10 = appProviderContext_2();
          localValue_10 >= appProviderContext_3.MINOR_SECTION_INTRO && localValue_10 <= appProviderContext_3.MINOR_SECTION_CLICK && stopTimer(localValue_10);
        }
      }), onUnmounted(() => {
        appProviderContext_6();
      });
      function stopTimer(input_4) {
        const interval = setInterval(() => {
          !isNumValue.value && refVal2.value.length > 0 && (clearInterval(interval), setTimeout(() => {
            helperFn7(input_4);
          }, 300));
        }, 100);
        setTimeout(() => clearInterval(interval), 5e3);
      }
      function helperFn7(input_5) {
        switch (input_5) {
          case appProviderContext_3.MINOR_SECTION_INTRO:
            helperFn8();
            break;
          case appProviderContext_3.MINOR_SECTION_FEEDBACK:
            helperFn9();
            break;
          case appProviderContext_3.MINOR_SECTION_CLICK:
            helperFn10();
            break;
        }
      }
      function helperFn8() {
        appProviderContext_5("#tour-minor-section-grid", "选择小分区", "这里将显示该分类下的所有小分区，点击可以查看该分区内的评分项目。", {
          side: "bottom",
          nextBtnText: "我知道了",
          onNextClick: () => {
            appProviderContext_4(appProviderContext_3.MINOR_SECTION_FEEDBACK), appProviderContext_6(), nextTick(() => helperFn9());
          }
        });
      }
      function helperFn9() {
        appProviderContext_5("#tour-minor-feedback", "新建分区", "如果没找到想要的分区，可以点击这里发起添加请求。", {
          side: "top",
          nextBtnText: "我知道了",
          onNextClick: () => {
            appProviderContext_4(appProviderContext_3.MINOR_SECTION_CLICK), appProviderContext_6(), nextTick(() => helperFn10());
          }
        });
      }
      function helperFn10() {
        appProviderContext_5("#tour-first-minor-section", "查看评分项目", "点击选择小分区查看评分项目列表。", {
          side: "bottom",
          nextBtnText: "查看项目",
          onNextClick: () => {
            appProviderContext_4(appProviderContext_3.RATING_LIST_INTRO), appProviderContext_6(), refVal2.value.length > 0 && navigateTo(refVal2.value[0]);
          }
        });
      }
      return /* 渲染函数：构建组件模板 DOM 结构 */(item_3, renderCache) => (openBlock(), createElementBlock("div", pageContainerProps, [createVNode(PageHeader), createElementVNode("main", pageContentProps, [createElementVNode("div", contentContainerProps, [renderCache[4] || (renderCache[4] = createElementVNode("h1", {
        class: "page-title desktop-only"
      }, "选择小分区", -1)), isNumValue.value ? (openBlock(), createElementBlock("div", loadingContainerProps, [...(renderCache[0] || (renderCache[0] = [createElementVNode("div", {
        class: "loading-spinner"
      }, null, -1), createElementVNode("p", null, "加载中...", -1)]))])) : refVal2.value.length === 0 ? (openBlock(), createElementBlock("div", emptyContainerProps, [...(renderCache[1] || (renderCache[1] = [createStaticVNode('<div class="empty-icon" data-v-8d437b3e><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" data-v-8d437b3e><rect x="3" y="3" width="18" height="18" rx="2" ry="2" data-v-8d437b3e></rect><line x1="3" y1="9" x2="21" y2="9" data-v-8d437b3e></line><line x1="9" y1="21" x2="9" y2="9" data-v-8d437b3e></line></svg></div><h2 data-v-8d437b3e>暂无区域</h2><p data-v-8d437b3e>该分区暂无可用区域</p>', 3)]))])) : (openBlock(), createElementBlock("div", sectionGridProps, [(openBlock(!0), createElementBlock(Fragment, null, renderList(refVal2.value, (url_2, renderCache_2) => (openBlock(), createElementBlock("div", {
        key: url_2.id,
        id: renderCache_2 === 0 ? "tour-first-minor-section" : void 0,
        class: "section-card",
        onClick: input_6 => navigateTo(url_2)
      }, [createElementVNode("div", sectionCoverProps, [url_2.url ? (openBlock(), createElementBlock("img", {
        key: 0,
        src: url_2.url,
        alt: url_2.name,
        loading: "lazy"
      }, null, 8, srcaltProps)) : (openBlock(), createElementBlock("div", {
        key: 1,
        class: "section-placeholder",
        style: resolveComponentLoose({
          background: checkCondition(renderCache_2)
        })
      }, [...(renderCache[2] || (renderCache[2] = [createElementVNode("svg", {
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
      })], -1)]))], 4))]), createElementVNode("div", sectionInfoProps, [createElementVNode("h3", sectionNameProps, toDisplayString(url_2.name), 1), url_2.description ? (openBlock(), createElementBlock("p", sectionDescProps, toDisplayString(url_2.description), 1)) : createCommentVNode("", !0)])], 8, idclickProps))), 128))])), isNumValue.value ? createCommentVNode("", !0) : (openBlock(), createElementBlock("div", feedbackPromptProps, [createElementVNode("button", {
        id: "tour-minor-feedback",
        class: "feedback-link",
        onClick: onClick_2
      }, [...(renderCache[3] || (renderCache[3] = [createElementVNode("svg", {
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
      })], -1), createTextVNode(" 没找到想要的分区？点我发起新建请求 ", -1)]))])]))])]), createVNode(PageFooter), createVNode(scopedStyle_zb0, {
        "is-open": isNumValue_2.value,
        "contribution-type": 2,
        "target-type": 1,
        "parent-id": unref(numValue),
        "school-id": 1,
        onClose: onClose_2,
        onSuccess: onSuccess_2
      }, null, 8, ["is-open", "parent-id"])]));
    }
  }),
  Ce = applyScopeId(pe, [["__scopeId", "data-v-8d437b3e"]]);

export { Ce }
export default Ce
</script>
