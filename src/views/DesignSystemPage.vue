<script>
/**
 * DesignSystemPage —— 逆向还原组件
 * 来源 chunk: DesignSystemPage-CaPC67ZG.js
 * 路由: /design-system   name=design-system   层级=1   需登录=否
 * 职责: 设计系统
 * 说明: 保留原编译后的 render 函数（真实 Vue3 运行时 API 调用）。
 *       转写为 template 风险极高且无法保证与原始 DOM/动画 100% 一致，
 *       故按还原规范保留 render 并标注；setup 业务逻辑为原产物逐句还原。
 */
/*!
 * 页面模块：设计系统（DesignSystemPage）
 * 路由：/design-system   name=design-system   层级=1   需登录=否
 * 功能：公开的「设计系统」页面，承载该业务模块的视图与交互逻辑。
 * 来源：assets/DesignSystemPage-CaPC67ZG.js    站点：https://xmyzstudent.com/    日期：2026-07-21
 */
/* 导入：应用入口模块 —— Vue 运行时渲染辅助 / 全局状态(useUserStore) / 路由(useRouter) / Toast(useToast) 等 */
import { defineComponent, ref, computed, onMounted, onUnmounted, createElementBlock, createElementVNode, createBlock, toDisplayString, createStaticVNode, Fragment, renderList, withDirectives, vModelText, withModifiers, createVNode, normalizeClass, withCtx, Transition, deepWatchOptions, directiveCreated, resolveComponentLoose, createCommentVNode, createTextVNode, TransitionGroup, Teleport, nextTick, openBlock, applyScopeId } from "@/shared/runtime";
const designSystemProps = {
    class: "design-system"
  },
  headerProps = {
    class: "header"
  },
  headerContentProps = {
    class: "header-content"
  },
  mainProps = {
    class: "main"
  },
  sectionProps = {
    class: "section"
  },
  colorGroupProps = {
    class: "color-group"
  },
  colorScrollProps = {
    class: "color-scroll"
  },
  colorInfoProps = {
    class: "color-info"
  },
  colorNameProps = {
    class: "color-name"
  },
  colorValueProps = {
    class: "color-value"
  },
  colorGroupProps_2 = {
    class: "color-group"
  },
  colorScrollProps_2 = {
    class: "color-scroll"
  },
  colorInfoProps_2 = {
    class: "color-info"
  },
  colorNameProps_2 = {
    class: "color-name"
  },
  colorValueProps_2 = {
    class: "color-value"
  },
  colorGroupProps_3 = {
    class: "color-group"
  },
  as = {
    class: "color-scroll"
  },
  colorInfoProps_3 = {
    class: "color-info"
  },
  colorNameProps_3 = {
    class: "color-name"
  },
  colorValueProps_3 = {
    class: "color-value"
  },
  colorGroupProps_4 = {
    class: "color-group"
  },
  colorScrollProps_3 = {
    class: "color-scroll"
  },
  colorInfoProps_4 = {
    class: "color-info"
  },
  colorNameProps_4 = {
    class: "color-name"
  },
  colorValueProps_4 = {
    class: "color-value"
  },
  sectionProps_2 = {
    class: "section"
  },
  cardProps = {
    class: "card"
  },
  formGroupProps = {
    class: "form-group"
  },
  cardProps_2 = {
    class: "card"
  },
  formGroupProps_2 = {
    class: "form-group"
  },
  customSelectValueProps = {
    class: "custom-select-value"
  },
  customSelectDropdownProps = {
    key: 0,
    class: "custom-select-dropdown"
  },
  clickProps = ["onClick"],
  customSelectCheckProps = {
    key: 0,
    class: "custom-select-check"
  },
  cardProps_3 = {
    class: "card"
  },
  toggleGroupProps = {
    class: "toggle-group"
  },
  toggleItemProps = {
    class: "toggle-item"
  },
  ariacheckedProps = ["aria-checked"],
  toggleItemProps_2 = {
    class: "toggle-item"
  },
  ariacheckedProps_2 = ["aria-checked"],
  cardProps_4 = {
    class: "card"
  },
  toggleGroupProps_2 = {
    class: "toggle-group"
  },
  toggleItemProps_3 = {
    class: "toggle-item"
  },
  ariacheckedProps_3 = ["aria-checked"],
  toggleItemProps_4 = {
    class: "toggle-item"
  },
  ariacheckedProps_4 = ["aria-checked"],
  cardProps_5 = {
    class: "card"
  },
  checkGroupProps = {
    class: "check-group"
  },
  checkboxLabelProps = {
    class: "checkbox-label"
  },
  cardProps_6 = {
    class: "card"
  },
  checkGroupProps_2 = {
    class: "check-group"
  },
  radioLabelProps = {
    class: "radio-label"
  },
  radioLabelProps_2 = {
    class: "radio-label"
  },
  radioLabelProps_3 = {
    class: "radio-label"
  },
  sectionProps_3 = {
    class: "section"
  },
  cardProps_7 = {
    class: "card"
  },
  clickProps_2 = ["onClick"],
  sectionProps_4 = {
    class: "section"
  },
  cardProps_8 = {
    class: "card"
  },
  buttonGroupProps = {
    class: "button-group"
  },
  sectionProps_5 = {
    class: "section"
  },
  cardProps_9 = {
    class: "card"
  },
  buttonGridProps = {
    class: "button-grid"
  },
  sectionProps_6 = {
    class: "section"
  },
  cardProps_10 = {
    class: "card"
  },
  buttonGridProps_2 = {
    class: "button-grid"
  },
  sectionProps_7 = {
    class: "section"
  },
  cardProps_11 = {
    class: "card"
  },
  buttonGroupProps_2 = {
    class: "button-group"
  },
  sectionProps_8 = {
    class: "section"
  },
  cardProps_12 = {
    class: "card"
  },
  sectionProps_9 = {
    class: "section"
  },
  cardProps_13 = {
    class: "card"
  },
  progressDemosProps = {
    class: "progress-demos"
  },
  progressItemProps = {
    class: "progress-item"
  },
  progressBarProps = {
    class: "progress-bar"
  },
  progressTextProps = {
    class: "progress-text"
  },
  progressControlsProps = {
    class: "progress-controls"
  },
  cardProps_14 = {
    class: "card"
  },
  progressCircleDemosProps = {
    class: "progress-circle-demos"
  },
  progressCircleTextProps = {
    class: "progress-circle-text"
  },
  sectionProps_10 = {
    class: "section"
  },
  cardProps_15 = {
    class: "card"
  },
  tabsProps = {
    class: "tabs"
  },
  tabsNavProps = {
    class: "tabs-nav"
  },
  clickProps_3 = ["onClick"],
  tabsContentProps = {
    class: "tabs-content"
  },
  tabsPaneProps = {
    key: 0,
    class: "tabs-pane"
  },
  tabsPaneProps_2 = {
    key: 1,
    class: "tabs-pane"
  },
  tabsPaneProps_3 = {
    key: 2,
    class: "tabs-pane"
  },
  sectionProps_11 = {
    class: "section"
  },
  collapseListProps = {
    class: "collapse-list"
  },
  sectionProps_12 = {
    class: "section"
  },
  cardProps_16 = {
    class: "card"
  },
  popoverWrapperProps = {
    class: "popover-wrapper"
  },
  popoverProps = {
    key: 0,
    class: "popover"
  },
  popoverFooterProps = {
    class: "popover-footer"
  },
  sectionProps_13 = {
    class: "section"
  },
  cardProps_17 = {
    class: "card table-card"
  },
  tableWrapperProps = {
    class: "table-wrapper"
  },
  tableProps = {
    class: "table"
  },
  sectionProps_14 = {
    class: "section"
  },
  cardProps_18 = {
    class: "card"
  },
  stepsProps = {
    class: "steps"
  },
  stepIconProps = {
    class: "step-icon"
  },
  stepIconProps_2 = {
    class: "step-icon"
  },
  stepsControlsProps = {
    class: "steps-controls"
  },
  disabledProps = ["disabled"],
  disabledProps_2 = ["disabled"],
  sectionProps_15 = {
    class: "section"
  },
  cardProps_19 = {
    class: "card"
  },
  dropdownMenuProps = {
    key: 0,
    class: "dropdown-menu"
  },
  sectionProps_16 = {
    class: "section"
  },
  cardProps_20 = {
    class: "card"
  },
  paginationProps = {
    class: "pagination"
  },
  disabledProps_3 = ["disabled"],
  clickProps_4 = ["onClick"],
  disabledProps_4 = ["disabled"],
  paginationInfoProps = {
    class: "pagination-info"
  },
  sectionProps_17 = {
    class: "section"
  },
  cardProps_21 = {
    class: "card"
  },
  sliderDemoProps = {
    class: "slider-demo"
  },
  sliderValueProps = {
    class: "slider-value"
  },
  sectionProps_18 = {
    class: "section"
  },
  cardProps_22 = {
    class: "card"
  },
  rateProps = {
    class: "rate"
  },
  clickmouseenterProps = ["onClick", "onMouseenter"],
  rateTextProps = {
    class: "rate-text"
  },
  sectionProps_19 = {
    class: "section"
  },
  cardProps_23 = {
    class: "card swiper-card"
  },
  swiperProps = {
    class: "swiper"
  },
  swiperDotsProps = {
    class: "swiper-dots"
  },
  clickProps_5 = ["onClick"],
  sectionProps_20 = {
    class: "section"
  },
  cardProps_24 = {
    class: "card"
  },
  imageGridProps = {
    class: "image-grid"
  },
  toastContainerProps = {
    class: "toast-container"
  },
  toastIconProps = {
    class: "toast-icon"
  },
  toastMessageProps = {
    class: "toast-message"
  },
  notificationContainerProps = {
    class: "notification-container"
  },
  notificationIconProps = {
    class: "notification-icon"
  },
  notificationContentProps = {
    class: "notification-content"
  },
  notificationTitleProps = {
    class: "notification-title"
  },
  notificationMessageProps = {
    class: "notification-message"
  },
  clickProps_6 = ["onClick"],
  modalProps = {
    class: "modal"
  },
  modalHeaderProps = {
    class: "modal-header"
  },
  modalFooterProps = {
    class: "modal-footer"
  },
  modalProps_2 = {
    class: "modal modal-confirm"
  },
  modalConfirmActionsProps = {
    class: "modal-confirm-actions"
  },
  drawerHeaderProps = {
    class: "drawer-header"
  },
  drawerTitleProps = {
    class: "drawer-title"
  },
  actionsheetProps = {
    key: 0,
    class: "actionsheet"
  },
  actionsheetContentProps = {
    class: "actionsheet-content"
  },
  loadingOverlayProps = {
    key: 0,
    class: "loading-overlay"
  },
  bottomNavProps = {
    class: "bottom-nav"
  },
  DesignSystemPageConst0 = 10,
  Dl = defineComponent({
    __name: "DesignSystemPage",
    setup(item_5) {
      const refVal = ref(document.documentElement.classList.contains("dark")),
        refVal2 = ref("home");
      function onClick_2() {
        refVal.value = !refVal.value, document.documentElement.classList.toggle("dark", refVal.value);
      }
      const list = [{
          name: "主色",
          var: "--color-primary",
          value: "#E74C3C"
        }, {
          name: "主色-浅",
          var: "--color-primary-light",
          value: "#FF6B6B"
        }, {
          name: "主色-深",
          var: "--color-primary-dark",
          value: "#C0392B"
        }, {
          name: "主色-背景",
          var: "--color-primary-bg",
          value: "rgba(231, 76, 60, 0.08)"
        }],
        list2 = [{
          name: "辅助色",
          var: "--color-secondary",
          value: "#06B6D4"
        }, {
          name: "辅助色-浅",
          var: "--color-secondary-light",
          value: "#22D3EE"
        }, {
          name: "强调色",
          var: "--color-accent",
          value: "#F59E0B"
        }],
        list3 = [{
          name: "背景色",
          var: "--color-bg",
          value: "#F9FAFB"
        }, {
          name: "卡片色",
          var: "--color-card",
          value: "#FFFFFF"
        }, {
          name: "边框色",
          var: "--color-border",
          value: "#E5E7EB"
        }, {
          name: "主文字",
          var: "--color-text",
          value: "#1F2937"
        }, {
          name: "次要文字",
          var: "--color-text-secondary",
          value: "#6B7280"
        }, {
          name: "占位符",
          var: "--color-text-placeholder",
          value: "#9CA3AF"
        }],
        list4 = [{
          name: "成功",
          var: "--color-success",
          value: "#10B981"
        }, {
          name: "警告",
          var: "--color-warning",
          value: "#F59E0B"
        }, {
          name: "错误",
          var: "--color-error",
          value: "#EF4444"
        }, {
          name: "信息",
          var: "--color-info",
          value: "#3B82F6"
        }],
        refVal3 = ref(""),
        isNumValue = ref(!1),
        refVal5 = ref("option1"),
        isNumValue_2 = ref(!0),
        isNumValue_3 = ref(!1),
        list5 = [{
          value: "",
          label: "请选择社团"
        }, {
          value: "1",
          label: "技术部"
        }, {
          value: "2",
          label: "宣传部"
        }, {
          value: "3",
          label: "文艺部"
        }, {
          value: "4",
          label: "体育部"
        }, {
          value: "5",
          label: "外联部"
        }],
        refVal8 = ref(""),
        isNumValue_4 = ref(!1),
        computedState = computed(() => list5.find(item => item.value === refVal8.value)?.label || "请选择社团");
      function helperFn1(input_2) {
        refVal8.value = input_2, isNumValue_4.value = !1;
      }
      function onClick_3() {
        isNumValue_4.value = !isNumValue_4.value;
      }
      const list6 = [{
          key: "home",
          label: "首页"
        }, {
          key: "activity",
          label: "活动"
        }, {
          key: "mine",
          label: "我的"
        }],
        refVal10 = ref(null),
        leftOptions = ref({
          left: "0px",
          width: "0px"
        });
      function handleResize() {
        nextTick(() => {
          if (!refVal10.value) return;
          const selector = refVal10.value.querySelector(".segment-btn.active");
          selector && (leftOptions.value = {
            left: `${selector.offsetLeft}px`,
            width: `${selector.offsetWidth}px`
          });
        });
      }
      function helperFn4(input_3) {
        refVal2.value = input_3, handleResize();
      }
      onMounted(() => {
        handleResize(), window.addEventListener("resize", handleResize);
      }), onUnmounted(() => {
        window.removeEventListener("resize", handleResize);
      });
      const isNumValue_5 = ref(!1),
        isNumValue_6 = ref(!1),
        message_2 = ref([]);
      let num = 0;
      function buildList(item_6, extra = "info") {
        const localValue = ++num;
        message_2.value.push({
          id: localValue,
          message: item_6,
          type: extra
        }), setTimeout(() => {
          message_2.value = message_2.value.filter(item_2 => item_2.id !== localValue);
        }, 3e3);
      }
      const isNumValue_7 = ref(!1),
        refVal16 = ref("right");
      function helperFn7(input_5) {
        refVal16.value = input_5, isNumValue_7.value = !0;
      }
      const isNumValue_8 = ref(!1);
      function onClick_4() {
        isNumValue_8.value = !0, setTimeout(() => {
          isNumValue_8.value = !1;
        }, 2e3);
      }
      const refVal18 = ref(65),
        key_2 = ref("tab1"),
        list7 = [{
          key: "tab1",
          label: "全部活动"
        }, {
          key: "tab2",
          label: "进行中"
        }, {
          key: "tab3",
          label: "已结束"
        }],
        refVal20 = ref(["panel1"]);
      function helperFn9(input_6) {
        const matchedIndex = refVal20.value.indexOf(input_6);
        matchedIndex > -1 ? refVal20.value.splice(matchedIndex, 1) : refVal20.value.push(input_6);
      }
      const isNumValue_9 = ref(!1),
        refVal22 = ref(1),
        openFilter = ref(!1),
        refVal24 = ref(1);
      function helperFn10(input_7) {
        input_7 >= 1 && input_7 <= DesignSystemPageConst0 && (refVal24.value = input_7);
      }
      const refVal25 = ref(50),
        refVal26 = ref(3),
        refVal27 = ref(0),
        isNumValue_11 = ref(!1),
        entry = ref([]);
      let num2 = 0;
      function buildList_2(item_7, extra_2, param2 = "info") {
        const localValue_3 = ++num2;
        entry.value.push({
          id: localValue_3,
          title: item_7,
          message: extra_2,
          type: param2
        }), setTimeout(() => {
          entry.value = entry.value.filter(item_3 => item_3.id !== localValue_3);
        }, 5e3);
      }
      function buildList_3(item_8) {
        entry.value = entry.value.filter(item_4 => item_4.id !== item_8);
      }
      const refVal30 = ref(0),
        list8 = ["轮播图 1", "轮播图 2", "轮播图 3"];
      function onClick_5() {
        refVal30.value = (refVal30.value + 1) % list8.length;
      }
      function onClick_6() {
        refVal30.value = (refVal30.value - 1 + list8.length) % list8.length;
      }
      const isNumValue_12 = ref(!1),
        list9 = [{
          id: 1,
          name: "张三",
          department: "技术部",
          status: "在线"
        }, {
          id: 2,
          name: "李四",
          department: "宣传部",
          status: "忙碌"
        }, {
          id: 3,
          name: "王五",
          department: "文艺部",
          status: "离线"
        }];
      return /* 渲染函数：构建组件模板 DOM 结构 */(renderContext, renderCache) => (openBlock(), createElementBlock("div", designSystemProps, [createElementVNode("header", headerProps, [createElementVNode("div", headerContentProps, [renderCache[64] || (renderCache[64] = createElementVNode("h1", {
        class: "title"
      }, "XMYZ Club", -1)), renderCache[65] || (renderCache[65] = createElementVNode("p", {
        class: "subtitle"
      }, "设计规范 v1.0", -1)), createElementVNode("button", {
        class: "btn btn-secondary btn-touch",
        onClick: onClick_2
      }, toDisplayString(refVal.value ? "亮色模式" : "暗色模式"), 1)])]), createElementVNode("main", mainProps, [createElementVNode("section", sectionProps, [renderCache[70] || (renderCache[70] = createElementVNode("h2", {
        class: "section-title"
      }, "颜色系统", -1)), createElementVNode("div", colorGroupProps, [renderCache[66] || (renderCache[66] = createElementVNode("h3", {
        class: "group-title"
      }, "主色系", -1)), createElementVNode("div", colorScrollProps, [(openBlock(), createElementBlock(Fragment, null, renderList(list, renderContext_2 => createElementVNode("div", {
        key: renderContext_2.var,
        class: "color-card"
      }, [createElementVNode("div", {
        class: "color-preview",
        style: resolveComponentLoose({
          backgroundColor: `var(${renderContext_2.var})`
        })
      }, null, 4), createElementVNode("div", colorInfoProps, [createElementVNode("span", colorNameProps, toDisplayString(renderContext_2.name), 1), createElementVNode("code", colorValueProps, toDisplayString(renderContext_2.value), 1)])])), 64))])]), createElementVNode("div", colorGroupProps_2, [renderCache[67] || (renderCache[67] = createElementVNode("h3", {
        class: "group-title"
      }, "辅助色系", -1)), createElementVNode("div", colorScrollProps_2, [(openBlock(), createElementBlock(Fragment, null, renderList(list2, renderContext_3 => createElementVNode("div", {
        key: renderContext_3.var,
        class: "color-card"
      }, [createElementVNode("div", {
        class: "color-preview",
        style: resolveComponentLoose({
          backgroundColor: `var(${renderContext_3.var})`
        })
      }, null, 4), createElementVNode("div", colorInfoProps_2, [createElementVNode("span", colorNameProps_2, toDisplayString(renderContext_3.name), 1), createElementVNode("code", colorValueProps_2, toDisplayString(renderContext_3.value), 1)])])), 64))])]), createElementVNode("div", colorGroupProps_3, [renderCache[68] || (renderCache[68] = createElementVNode("h3", {
        class: "group-title"
      }, "中性色", -1)), createElementVNode("div", as, [(openBlock(), createElementBlock(Fragment, null, renderList(list3, renderContext_4 => createElementVNode("div", {
        key: renderContext_4.var,
        class: "color-card"
      }, [createElementVNode("div", {
        class: "color-preview",
        style: resolveComponentLoose({
          backgroundColor: `var(${renderContext_4.var})`
        })
      }, null, 4), createElementVNode("div", colorInfoProps_3, [createElementVNode("span", colorNameProps_3, toDisplayString(renderContext_4.name), 1), createElementVNode("code", colorValueProps_3, toDisplayString(renderContext_4.value), 1)])])), 64))])]), createElementVNode("div", colorGroupProps_4, [renderCache[69] || (renderCache[69] = createElementVNode("h3", {
        class: "group-title"
      }, "状态色", -1)), createElementVNode("div", colorScrollProps_3, [(openBlock(), createElementBlock(Fragment, null, renderList(list4, renderContext_5 => createElementVNode("div", {
        key: renderContext_5.var,
        class: "color-card"
      }, [createElementVNode("div", {
        class: "color-preview",
        style: resolveComponentLoose({
          backgroundColor: `var(${renderContext_5.var})`
        })
      }, null, 4), createElementVNode("div", colorInfoProps_4, [createElementVNode("span", colorNameProps_4, toDisplayString(renderContext_5.name), 1), createElementVNode("code", colorValueProps_4, toDisplayString(renderContext_5.value), 1)])])), 64))])])]), renderCache[157] || (renderCache[157] = createStaticVNode('<section class="section" data-v-7ad470a9><h2 class="section-title" data-v-7ad470a9>排版系统</h2><div class="card" data-v-7ad470a9><div class="typography-demo" data-v-7ad470a9><h1 class="demo-h1" data-v-7ad470a9>H1 厦门一中</h1><h2 class="demo-h2" data-v-7ad470a9>H2 学生社区</h2><h3 class="demo-h3" data-v-7ad470a9>H3 社团活动公告</h3><h4 class="demo-h4" data-v-7ad470a9>H4 最新动态</h4><p class="demo-body" data-v-7ad470a9>正文 - 厦门一中学生社区是一个面向全校学生的综合性平台。</p><p class="demo-secondary" data-v-7ad470a9>次要文字 - 本平台由学生会技术部维护</p><p class="demo-small" data-v-7ad470a9>小字 - 更新于 2024年1月</p></div></div></section><section class="section" data-v-7ad470a9><h2 class="section-title" data-v-7ad470a9>按钮组件</h2><div class="card" data-v-7ad470a9><h3 class="card-title" data-v-7ad470a9>基础按钮</h3><div class="button-stack" data-v-7ad470a9><button class="btn btn-primary btn-block btn-touch" data-v-7ad470a9>主要按钮</button><button class="btn btn-secondary btn-block btn-touch" data-v-7ad470a9>次要按钮</button><button class="btn btn-outline btn-block btn-touch" data-v-7ad470a9>描边按钮</button></div><div class="button-group" data-v-7ad470a9><button class="btn btn-ghost btn-touch" data-v-7ad470a9>幽灵按钮</button><button class="btn btn-link btn-touch" data-v-7ad470a9>链接按钮</button></div></div><div class="card" data-v-7ad470a9><h3 class="card-title" data-v-7ad470a9>状态按钮</h3><div class="button-grid" data-v-7ad470a9><button class="btn btn-success btn-touch" data-v-7ad470a9>成功</button><button class="btn btn-warning btn-touch" data-v-7ad470a9>警告</button><button class="btn btn-error btn-touch" data-v-7ad470a9>错误</button><button class="btn btn-info btn-touch" data-v-7ad470a9>信息</button></div></div><div class="card" data-v-7ad470a9><h3 class="card-title" data-v-7ad470a9>按钮尺寸</h3><div class="button-stack" data-v-7ad470a9><button class="btn btn-primary btn-sm btn-block" data-v-7ad470a9>小按钮 (sm)</button><button class="btn btn-primary btn-block btn-touch" data-v-7ad470a9>默认按钮</button><button class="btn btn-primary btn-lg btn-block" data-v-7ad470a9>大按钮 (lg)</button></div></div><div class="card" data-v-7ad470a9><h3 class="card-title" data-v-7ad470a9>特殊按钮</h3><div class="button-group" data-v-7ad470a9><button class="btn btn-primary btn-rounded btn-touch" data-v-7ad470a9>圆角按钮</button><button class="btn btn-primary btn-icon btn-touch" data-v-7ad470a9>+</button><button class="btn btn-secondary btn-icon btn-touch" data-v-7ad470a9><span class="icon-heart" data-v-7ad470a9></span></button></div></div></section>', 2)), createElementVNode("section", sectionProps_2, [renderCache[100] || (renderCache[100] = createElementVNode("h2", {
        class: "section-title"
      }, "表单组件", -1)), createElementVNode("div", cardProps, [renderCache[72] || (renderCache[72] = createElementVNode("h3", {
        class: "card-title"
      }, "输入框", -1)), createElementVNode("div", formGroupProps, [renderCache[71] || (renderCache[71] = createElementVNode("label", {
        class: "form-label"
      }, "用户名", -1)), withDirectives(createElementVNode("input", {
        type: "text",
        class: "form-input",
        placeholder: "请输入用户名...",
        "onUpdate:modelValue": renderCache[0] || (renderCache[0] = input_10 => refVal3.value = input_10)
      }, null, 512), [[vModelText, refVal3.value]])]), renderCache[73] || (renderCache[73] = createStaticVNode('<div class="form-group" data-v-7ad470a9><label class="form-label" data-v-7ad470a9>密码</label><input type="password" class="form-input" placeholder="请输入密码..." data-v-7ad470a9></div><div class="form-group" data-v-7ad470a9><label class="form-label" data-v-7ad470a9>错误状态</label><input type="text" class="form-input form-input-error" placeholder="请输入正确的内容" data-v-7ad470a9><span class="form-error" data-v-7ad470a9>请输入有效的邮箱地址</span></div>', 2))]), renderCache[101] || (renderCache[101] = createStaticVNode('<div class="card" data-v-7ad470a9><h3 class="card-title" data-v-7ad470a9>文本域</h3><div class="form-group" data-v-7ad470a9><label class="form-label" data-v-7ad470a9>活动描述</label><textarea class="form-textarea" placeholder="请输入详细描述..." rows="4" data-v-7ad470a9></textarea></div></div>', 1)), createElementVNode("div", cardProps_2, [renderCache[76] || (renderCache[76] = createElementVNode("h3", {
        class: "card-title"
      }, "选择框", -1)), createElementVNode("div", formGroupProps_2, [renderCache[75] || (renderCache[75] = createElementVNode("label", {
        class: "form-label"
      }, "选择社团", -1)), createElementVNode("div", {
        class: "custom-select",
        onClick: renderCache[1] || (renderCache[1] = withModifiers(() => {}, ["stop"]))
      }, [createElementVNode("button", {
        class: normalizeClass(["custom-select-trigger", {
          "is-open": isNumValue_4.value,
          "has-value": refVal8.value
        }]),
        onClick: onClick_3
      }, [createElementVNode("span", customSelectValueProps, toDisplayString(computedState.value), 1), renderCache[74] || (renderCache[74] = createElementVNode("span", {
        class: "custom-select-arrow"
      }, null, -1))], 2), createVNode(Transition, {
        name: "dropdown"
      }, {
        default: withCtx(() => [isNumValue_4.value ? (openBlock(), createElementBlock("div", customSelectDropdownProps, [(openBlock(), createElementBlock(Fragment, null, renderList(list5, listItem => createElementVNode("div", {
          key: listItem.value,
          class: normalizeClass(["custom-select-option", {
            "is-selected": refVal8.value === listItem.value,
            "is-placeholder": !listItem.value
          }]),
          onClick: input_11 => helperFn1(listItem.value)
        }, [createElementVNode("span", null, toDisplayString(listItem.label), 1), refVal8.value === listItem.value ? (openBlock(), createElementBlock("span", customSelectCheckProps, "✓")) : createCommentVNode("", !0)], 10, clickProps)), 64))])) : createCommentVNode("", !0)]),
        _: 1
      })])]), renderCache[77] || (renderCache[77] = createStaticVNode('<div class="form-group" data-v-7ad470a9><label class="form-label" data-v-7ad470a9>多选标签</label><div class="select-tags" data-v-7ad470a9><span class="select-tag" data-v-7ad470a9> 技术部 <button class="select-tag-remove" data-v-7ad470a9>×</button></span><span class="select-tag" data-v-7ad470a9> 宣传部 <button class="select-tag-remove" data-v-7ad470a9>×</button></span><input type="text" class="select-tags-input" placeholder="添加更多..." data-v-7ad470a9></div></div>', 1))]), createElementVNode("div", cardProps_3, [renderCache[83] || (renderCache[83] = createElementVNode("h3", {
        class: "card-title"
      }, "开关", -1)), createElementVNode("div", toggleGroupProps, [createElementVNode("div", toggleItemProps, [renderCache[79] || (renderCache[79] = createElementVNode("span", {
        class: "toggle-label"
      }, "接收通知", -1)), createElementVNode("button", {
        class: normalizeClass(["toggle", {
          "toggle-on": isNumValue_2.value
        }]),
        onClick: renderCache[2] || (renderCache[2] = input_12 => isNumValue_2.value = !isNumValue_2.value),
        role: "switch",
        "aria-checked": isNumValue_2.value
      }, [...(renderCache[78] || (renderCache[78] = [createElementVNode("span", {
        class: "toggle-track"
      }, [createElementVNode("span", {
        class: "toggle-text toggle-text-on"
      }, "开"), createElementVNode("span", {
        class: "toggle-text toggle-text-off"
      }, "关")], -1), createElementVNode("span", {
        class: "toggle-handle"
      }, null, -1)]))], 10, ariacheckedProps)]), createElementVNode("div", toggleItemProps_2, [renderCache[81] || (renderCache[81] = createElementVNode("span", {
        class: "toggle-label"
      }, "暗色模式", -1)), createElementVNode("button", {
        class: normalizeClass(["toggle", {
          "toggle-on": refVal.value
        }]),
        onClick: onClick_2,
        role: "switch",
        "aria-checked": refVal.value
      }, [...(renderCache[80] || (renderCache[80] = [createElementVNode("span", {
        class: "toggle-track"
      }, [createElementVNode("span", {
        class: "toggle-text toggle-text-on"
      }, "开"), createElementVNode("span", {
        class: "toggle-text toggle-text-off"
      }, "关")], -1), createElementVNode("span", {
        class: "toggle-handle"
      }, null, -1)]))], 10, ariacheckedProps_2)]), renderCache[82] || (renderCache[82] = createElementVNode("div", {
        class: "toggle-item"
      }, [createElementVNode("span", {
        class: "toggle-label"
      }, "自动更新（禁用）"), createElementVNode("button", {
        class: "toggle toggle-disabled",
        disabled: "",
        role: "switch",
        "aria-checked": "false"
      }, [createElementVNode("span", {
        class: "toggle-track"
      }, [createElementVNode("span", {
        class: "toggle-text toggle-text-on"
      }, "开"), createElementVNode("span", {
        class: "toggle-text toggle-text-off"
      }, "关")]), createElementVNode("span", {
        class: "toggle-handle"
      })])], -1))])]), createElementVNode("div", cardProps_4, [renderCache[88] || (renderCache[88] = createElementVNode("h3", {
        class: "card-title"
      }, "开关变体", -1)), createElementVNode("div", toggleGroupProps_2, [createElementVNode("div", toggleItemProps_3, [renderCache[85] || (renderCache[85] = createElementVNode("span", {
        class: "toggle-label"
      }, "小尺寸开关", -1)), createElementVNode("button", {
        class: normalizeClass(["toggle toggle-sm", {
          "toggle-on": isNumValue_3.value
        }]),
        onClick: renderCache[3] || (renderCache[3] = input_13 => isNumValue_3.value = !isNumValue_3.value),
        role: "switch",
        "aria-checked": isNumValue_3.value
      }, [...(renderCache[84] || (renderCache[84] = [createElementVNode("span", {
        class: "toggle-handle"
      }, null, -1)]))], 10, ariacheckedProps_3)]), createElementVNode("div", toggleItemProps_4, [renderCache[87] || (renderCache[87] = createElementVNode("span", {
        class: "toggle-label"
      }, "带状态色的开关", -1)), createElementVNode("button", {
        class: normalizeClass(["toggle toggle-success", {
          "toggle-on": isNumValue_2.value
        }]),
        onClick: renderCache[4] || (renderCache[4] = input_14 => isNumValue_2.value = !isNumValue_2.value),
        role: "switch",
        "aria-checked": isNumValue_2.value
      }, [...(renderCache[86] || (renderCache[86] = [createElementVNode("span", {
        class: "toggle-track"
      }, [createElementVNode("span", {
        class: "toggle-text toggle-text-on"
      }, "✓"), createElementVNode("span", {
        class: "toggle-text toggle-text-off"
      }, "✕")], -1), createElementVNode("span", {
        class: "toggle-handle"
      }, null, -1)]))], 10, ariacheckedProps_4)])])]), createElementVNode("div", cardProps_5, [renderCache[92] || (renderCache[92] = createElementVNode("h3", {
        class: "card-title"
      }, "复选框", -1)), createElementVNode("div", checkGroupProps, [createElementVNode("label", checkboxLabelProps, [withDirectives(createElementVNode("input", {
        type: "checkbox",
        class: "form-checkbox",
        "onUpdate:modelValue": renderCache[5] || (renderCache[5] = input_15 => isNumValue.value = input_15)
      }, null, 512), [[deepWatchOptions, isNumValue.value]]), renderCache[89] || (renderCache[89] = createElementVNode("span", {
        class: "checkbox-custom"
      }, null, -1)), renderCache[90] || (renderCache[90] = createElementVNode("span", {
        class: "checkbox-text"
      }, "同意用户协议", -1))]), renderCache[91] || (renderCache[91] = createStaticVNode('<label class="checkbox-label" data-v-7ad470a9><input type="checkbox" class="form-checkbox" checked data-v-7ad470a9><span class="checkbox-custom" data-v-7ad470a9></span><span class="checkbox-text" data-v-7ad470a9>接收推送消息</span></label><label class="checkbox-label checkbox-disabled" data-v-7ad470a9><input type="checkbox" class="form-checkbox" disabled data-v-7ad470a9><span class="checkbox-custom" data-v-7ad470a9></span><span class="checkbox-text" data-v-7ad470a9>禁用选项</span></label>', 2))])]), createElementVNode("div", cardProps_6, [renderCache[99] || (renderCache[99] = createElementVNode("h3", {
        class: "card-title"
      }, "单选框", -1)), createElementVNode("div", checkGroupProps_2, [createElementVNode("label", radioLabelProps, [withDirectives(createElementVNode("input", {
        type: "radio",
        name: "demo",
        class: "form-radio",
        "onUpdate:modelValue": renderCache[6] || (renderCache[6] = input_16 => refVal5.value = input_16),
        value: "option1"
      }, null, 512), [[directiveCreated, refVal5.value]]), renderCache[93] || (renderCache[93] = createElementVNode("span", {
        class: "radio-custom"
      }, null, -1)), renderCache[94] || (renderCache[94] = createElementVNode("span", {
        class: "radio-text"
      }, "选项一", -1))]), createElementVNode("label", radioLabelProps_2, [withDirectives(createElementVNode("input", {
        type: "radio",
        name: "demo",
        class: "form-radio",
        "onUpdate:modelValue": renderCache[7] || (renderCache[7] = input_17 => refVal5.value = input_17),
        value: "option2"
      }, null, 512), [[directiveCreated, refVal5.value]]), renderCache[95] || (renderCache[95] = createElementVNode("span", {
        class: "radio-custom"
      }, null, -1)), renderCache[96] || (renderCache[96] = createElementVNode("span", {
        class: "radio-text"
      }, "选项二", -1))]), createElementVNode("label", radioLabelProps_3, [withDirectives(createElementVNode("input", {
        type: "radio",
        name: "demo",
        class: "form-radio",
        "onUpdate:modelValue": renderCache[8] || (renderCache[8] = input_18 => refVal5.value = input_18),
        value: "option3"
      }, null, 512), [[directiveCreated, refVal5.value]]), renderCache[97] || (renderCache[97] = createElementVNode("span", {
        class: "radio-custom"
      }, null, -1)), renderCache[98] || (renderCache[98] = createElementVNode("span", {
        class: "radio-text"
      }, "选项三", -1))])])])]), renderCache[158] || (renderCache[158] = createStaticVNode('<section class="section" data-v-7ad470a9><h2 class="section-title" data-v-7ad470a9>卡片组件</h2><div class="card-stack" data-v-7ad470a9><div class="card card-interactive" data-v-7ad470a9><h3 class="card-title" data-v-7ad470a9>基础卡片</h3><p class="card-content" data-v-7ad470a9>这是一个基础卡片组件，点击有反馈效果。可以用于展示社团信息、活动详情等内容。</p><div class="card-footer" data-v-7ad470a9><button class="btn btn-primary btn-touch btn-block" data-v-7ad470a9>了解更多</button></div></div><div class="card card-interactive" data-v-7ad470a9><div class="card-badge" data-v-7ad470a9>新</div><h3 class="card-title" data-v-7ad470a9>带徽章卡片</h3><p class="card-content" data-v-7ad470a9>卡片可以包含徽章，用于标记新内容、热门活动等。</p><div class="card-footer" data-v-7ad470a9><button class="btn btn-outline btn-touch btn-block" data-v-7ad470a9>查看详情</button></div></div><div class="card card-interactive card-featured" data-v-7ad470a9><h3 class="card-title" data-v-7ad470a9>特色卡片</h3><p class="card-content" data-v-7ad470a9>带有主色边框的特色卡片，用于突出重要内容。</p><div class="card-footer card-footer-split" data-v-7ad470a9><button class="btn btn-ghost btn-touch" data-v-7ad470a9>取消</button><button class="btn btn-primary btn-touch" data-v-7ad470a9>立即参与</button></div></div></div></section><section class="section" data-v-7ad470a9><h2 class="section-title" data-v-7ad470a9>列表项</h2><div class="list-card" data-v-7ad470a9><div class="list-item list-item-interactive" data-v-7ad470a9><div class="list-item-content" data-v-7ad470a9><div class="list-item-title" data-v-7ad470a9>社团活动通知</div><div class="list-item-desc" data-v-7ad470a9>技术部本周六举办编程马拉松</div></div><div class="list-item-arrow" data-v-7ad470a9></div></div><div class="list-item list-item-interactive" data-v-7ad470a9><div class="list-item-avatar" data-v-7ad470a9><span data-v-7ad470a9>李</span></div><div class="list-item-content" data-v-7ad470a9><div class="list-item-title" data-v-7ad470a9>李同学</div><div class="list-item-desc" data-v-7ad470a9>技术部 · 部长</div></div><div class="list-item-action" data-v-7ad470a9><button class="btn btn-primary btn-sm btn-touch" data-v-7ad470a9>关注</button></div></div><div class="list-item list-item-interactive" data-v-7ad470a9><div class="list-item-icon list-item-icon-primary" data-v-7ad470a9><span data-v-7ad470a9>!</span></div><div class="list-item-content" data-v-7ad470a9><div class="list-item-title" data-v-7ad470a9>系统消息</div><div class="list-item-desc" data-v-7ad470a9>您有3条未读消息</div></div><div class="list-item-badge" data-v-7ad470a9>3</div></div></div></section><section class="section" data-v-7ad470a9><h2 class="section-title" data-v-7ad470a9>徽章 &amp; 标签</h2><div class="card" data-v-7ad470a9><h3 class="card-title" data-v-7ad470a9>徽章</h3><div class="badge-group" data-v-7ad470a9><span class="badge badge-primary" data-v-7ad470a9>主要</span><span class="badge badge-secondary" data-v-7ad470a9>次要</span><span class="badge badge-accent" data-v-7ad470a9>强调</span><span class="badge badge-success" data-v-7ad470a9>成功</span><span class="badge badge-warning" data-v-7ad470a9>警告</span><span class="badge badge-error" data-v-7ad470a9>错误</span><span class="badge badge-info" data-v-7ad470a9>信息</span></div></div><div class="card" data-v-7ad470a9><h3 class="card-title" data-v-7ad470a9>标签</h3><div class="tag-group" data-v-7ad470a9><span class="tag tag-touch" data-v-7ad470a9>技术部</span><span class="tag tag-touch" data-v-7ad470a9>宣传部</span><span class="tag tag-touch" data-v-7ad470a9>文艺部</span><span class="tag tag-closable tag-touch" data-v-7ad470a9> 可关闭 <button class="tag-close" data-v-7ad470a9>×</button></span></div></div><div class="card" data-v-7ad470a9><h3 class="card-title" data-v-7ad470a9>状态指示</h3><div class="status-group" data-v-7ad470a9><span class="status status-online" data-v-7ad470a9><span class="status-dot" data-v-7ad470a9></span> 在线 </span><span class="status status-busy" data-v-7ad470a9><span class="status-dot" data-v-7ad470a9></span> 忙碌 </span><span class="status status-offline" data-v-7ad470a9><span class="status-dot" data-v-7ad470a9></span> 离线 </span></div></div></section><section class="section" data-v-7ad470a9><h2 class="section-title" data-v-7ad470a9>提示框</h2><div class="alert-stack" data-v-7ad470a9><div class="alert alert-success" data-v-7ad470a9><div class="alert-icon" data-v-7ad470a9>✓</div><div class="alert-content" data-v-7ad470a9><strong data-v-7ad470a9>成功！</strong> 您的操作已完成。 </div></div><div class="alert alert-warning" data-v-7ad470a9><div class="alert-icon" data-v-7ad470a9>!</div><div class="alert-content" data-v-7ad470a9><strong data-v-7ad470a9>警告！</strong> 请检查输入内容。 </div></div><div class="alert alert-error" data-v-7ad470a9><div class="alert-icon" data-v-7ad470a9>×</div><div class="alert-content" data-v-7ad470a9><strong data-v-7ad470a9>错误！</strong> 操作失败，请重试。 </div></div><div class="alert alert-info" data-v-7ad470a9><div class="alert-icon" data-v-7ad470a9>i</div><div class="alert-content" data-v-7ad470a9><strong data-v-7ad470a9>提示：</strong> 可在个人中心修改设置。 </div></div></div></section>', 4)), createElementVNode("section", sectionProps_3, [renderCache[103] || (renderCache[103] = createStaticVNode('<h2 class="section-title" data-v-7ad470a9>移动端组件</h2><div class="card" data-v-7ad470a9><h3 class="card-title" data-v-7ad470a9>操作栏示例</h3><div class="action-bar-demo" data-v-7ad470a9><div class="action-bar" data-v-7ad470a9><button class="action-bar-btn" data-v-7ad470a9><span class="action-icon" data-v-7ad470a9>♡</span><span data-v-7ad470a9>收藏</span></button><button class="action-bar-btn" data-v-7ad470a9><span class="action-icon" data-v-7ad470a9>↻</span><span data-v-7ad470a9>分享</span></button><button class="action-bar-btn action-bar-btn-primary" data-v-7ad470a9><span class="action-icon" data-v-7ad470a9>+</span><span data-v-7ad470a9>报名</span></button></div></div></div>', 2)), createElementVNode("div", cardProps_7, [renderCache[102] || (renderCache[102] = createElementVNode("h3", {
        class: "card-title"
      }, "分段控制器（带滑动动画）", -1)), createElementVNode("div", {
        class: "segment-control",
        ref_key: "segmentRef",
        ref: refVal10
      }, [createElementVNode("div", {
        class: "segment-slider",
        style: resolveComponentLoose(leftOptions.value)
      }, null, 4), (openBlock(), createElementBlock(Fragment, null, renderList(list6, listItem_2 => createElementVNode("button", {
        key: listItem_2.key,
        class: normalizeClass(["segment-btn", {
          active: refVal2.value === listItem_2.key
        }]),
        onClick: event => helperFn4(listItem_2.key)
      }, toDisplayString(listItem_2.label), 11, clickProps_2)), 64))], 512)]), renderCache[104] || (renderCache[104] = createElementVNode("div", {
        class: "card"
      }, [createElementVNode("h3", {
        class: "card-title"
      }, "底部安全区域"), createElementVNode("p", {
        class: "card-content"
      }, "在有底部导航的页面，需要考虑 iPhone 等设备的安全区域。"), createElementVNode("code", {
        class: "code-block"
      }, "padding-bottom: env(safe-area-inset-bottom);")], -1))]), renderCache[159] || (renderCache[159] = createStaticVNode('<section class="section" data-v-7ad470a9><h2 class="section-title" data-v-7ad470a9>阴影系统</h2><div class="shadow-scroll" data-v-7ad470a9><div class="shadow-demo shadow-sm" data-v-7ad470a9><span data-v-7ad470a9>sm</span></div><div class="shadow-demo shadow-md" data-v-7ad470a9><span data-v-7ad470a9>md</span></div><div class="shadow-demo shadow-lg" data-v-7ad470a9><span data-v-7ad470a9>lg</span></div><div class="shadow-demo shadow-xl" data-v-7ad470a9><span data-v-7ad470a9>xl</span></div></div></section><section class="section" data-v-7ad470a9><h2 class="section-title" data-v-7ad470a9>圆角系统</h2><div class="radius-scroll" data-v-7ad470a9><div class="radius-demo" style="border-radius:var(--radius-sm);" data-v-7ad470a9><span data-v-7ad470a9>sm</span></div><div class="radius-demo" style="border-radius:var(--radius-md);" data-v-7ad470a9><span data-v-7ad470a9>md</span></div><div class="radius-demo" style="border-radius:var(--radius-lg);" data-v-7ad470a9><span data-v-7ad470a9>lg</span></div><div class="radius-demo" style="border-radius:var(--radius-xl);" data-v-7ad470a9><span data-v-7ad470a9>xl</span></div><div class="radius-demo radius-demo-circle" style="border-radius:var(--radius-full);" data-v-7ad470a9><span data-v-7ad470a9>full</span></div></div></section>', 2)), createElementVNode("section", sectionProps_4, [renderCache[106] || (renderCache[106] = createElementVNode("h2", {
        class: "section-title"
      }, "模态框 Modal", -1)), createElementVNode("div", cardProps_8, [renderCache[105] || (renderCache[105] = createElementVNode("h3", {
        class: "card-title"
      }, "基础模态框", -1)), createElementVNode("div", buttonGroupProps, [createElementVNode("button", {
        class: "btn btn-primary btn-touch",
        onClick: renderCache[9] || (renderCache[9] = input_20 => isNumValue_5.value = !0)
      }, "打开模态框"), createElementVNode("button", {
        class: "btn btn-secondary btn-touch",
        onClick: renderCache[10] || (renderCache[10] = input_21 => isNumValue_6.value = !0)
      }, "确认对话框")])])]), createElementVNode("section", sectionProps_5, [renderCache[108] || (renderCache[108] = createElementVNode("h2", {
        class: "section-title"
      }, "消息提示 Toast", -1)), createElementVNode("div", cardProps_9, [renderCache[107] || (renderCache[107] = createElementVNode("h3", {
        class: "card-title"
      }, "不同类型的消息", -1)), createElementVNode("div", buttonGridProps, [createElementVNode("button", {
        class: "btn btn-success btn-touch",
        onClick: renderCache[11] || (renderCache[11] = input_22 => buildList("操作成功！", "success"))
      }, "成功"), createElementVNode("button", {
        class: "btn btn-warning btn-touch",
        onClick: renderCache[12] || (renderCache[12] = input_23 => buildList("请注意检查", "warning"))
      }, "警告"), createElementVNode("button", {
        class: "btn btn-error btn-touch",
        onClick: renderCache[13] || (renderCache[13] = input_24 => buildList("操作失败", "error"))
      }, "错误"), createElementVNode("button", {
        class: "btn btn-info btn-touch",
        onClick: renderCache[14] || (renderCache[14] = input_25 => buildList("这是一条提示信息", "info"))
      }, "信息")])])]), createElementVNode("section", sectionProps_6, [renderCache[110] || (renderCache[110] = createElementVNode("h2", {
        class: "section-title"
      }, "通知 Notification", -1)), createElementVNode("div", cardProps_10, [renderCache[109] || (renderCache[109] = createElementVNode("h3", {
        class: "card-title"
      }, "带标题的通知", -1)), createElementVNode("div", buttonGridProps_2, [createElementVNode("button", {
        class: "btn btn-success btn-touch",
        onClick: renderCache[15] || (renderCache[15] = input_26 => buildList_2("成功", "您的操作已完成", "success"))
      }, "成功通知"), createElementVNode("button", {
        class: "btn btn-error btn-touch",
        onClick: renderCache[16] || (renderCache[16] = input_27 => buildList_2("错误", "网络连接失败", "error"))
      }, "错误通知")])])]), createElementVNode("section", {
        class: "section"
      }, [renderCache[112] || (renderCache[112] = createElementVNode("h2", {
        class: "section-title"
      }, "加载 Loading", -1)), createElementVNode("div", {
        class: "card"
      }, [renderCache[111] || (renderCache[111] = createStaticVNode('<h3 class="card-title" data-v-7ad470a9>加载状态</h3><div class="loading-demos" data-v-7ad470a9><div class="loading-demo-item" data-v-7ad470a9><div class="loading-spinner" data-v-7ad470a9></div><span data-v-7ad470a9>加载中</span></div><div class="loading-demo-item" data-v-7ad470a9><div class="loading-dots" data-v-7ad470a9><span data-v-7ad470a9></span><span data-v-7ad470a9></span><span data-v-7ad470a9></span></div><span data-v-7ad470a9>加载中</span></div></div>', 2)), createElementVNode("button", {
        class: "btn btn-primary btn-touch btn-block",
        onClick: onClick_4
      }, "模拟全屏加载")])]), createElementVNode("section", sectionProps_7, [renderCache[114] || (renderCache[114] = createElementVNode("h2", {
        class: "section-title"
      }, "抽屉 Drawer", -1)), createElementVNode("div", cardProps_11, [renderCache[113] || (renderCache[113] = createElementVNode("h3", {
        class: "card-title"
      }, "不同方向的抽屉", -1)), createElementVNode("div", buttonGroupProps_2, [createElementVNode("button", {
        class: "btn btn-outline btn-touch",
        onClick: renderCache[17] || (renderCache[17] = input_28 => helperFn7("left"))
      }, "左侧抽屉"), createElementVNode("button", {
        class: "btn btn-outline btn-touch",
        onClick: renderCache[18] || (renderCache[18] = input_29 => helperFn7("right"))
      }, "右侧抽屉"), createElementVNode("button", {
        class: "btn btn-outline btn-touch",
        onClick: renderCache[19] || (renderCache[19] = input_30 => helperFn7("bottom"))
      }, "底部抽屉")])])]), createElementVNode("section", sectionProps_8, [renderCache[115] || (renderCache[115] = createElementVNode("h2", {
        class: "section-title"
      }, "操作菜单 ActionSheet", -1)), createElementVNode("div", cardProps_12, [createElementVNode("button", {
        class: "btn btn-primary btn-touch btn-block",
        onClick: renderCache[20] || (renderCache[20] = input_31 => isNumValue_11.value = !0)
      }, "打开操作菜单")])]), createElementVNode("section", sectionProps_9, [renderCache[121] || (renderCache[121] = createElementVNode("h2", {
        class: "section-title"
      }, "进度条 Progress", -1)), createElementVNode("div", cardProps_13, [renderCache[117] || (renderCache[117] = createElementVNode("h3", {
        class: "card-title"
      }, "线形进度条", -1)), createElementVNode("div", progressDemosProps, [createElementVNode("div", progressItemProps, [createElementVNode("div", progressBarProps, [createElementVNode("div", {
        class: "progress-bar-inner",
        style: resolveComponentLoose({
          width: refVal18.value + "%"
        })
      }, null, 4)]), createElementVNode("span", progressTextProps, toDisplayString(refVal18.value) + "%", 1)]), renderCache[116] || (renderCache[116] = createStaticVNode('<div class="progress-item" data-v-7ad470a9><div class="progress-bar progress-bar-success" data-v-7ad470a9><div class="progress-bar-inner" style="width:100%;" data-v-7ad470a9></div></div><span class="progress-text" data-v-7ad470a9>完成</span></div><div class="progress-item" data-v-7ad470a9><div class="progress-bar progress-bar-striped" data-v-7ad470a9><div class="progress-bar-inner" style="width:45%;" data-v-7ad470a9></div></div><span class="progress-text" data-v-7ad470a9>45%</span></div>', 2))]), createElementVNode("div", progressControlsProps, [createElementVNode("button", {
        class: "btn btn-sm btn-outline",
        onClick: renderCache[21] || (renderCache[21] = input_32 => refVal18.value = Math.max(0, refVal18.value - 10))
      }, "-10%"), createElementVNode("button", {
        class: "btn btn-sm btn-outline",
        onClick: renderCache[22] || (renderCache[22] = input_33 => refVal18.value = Math.min(100, refVal18.value + 10))
      }, "+10%")])]), createElementVNode("div", cardProps_14, [renderCache[120] || (renderCache[120] = createElementVNode("h3", {
        class: "card-title"
      }, "环形进度条", -1)), createElementVNode("div", progressCircleDemosProps, [createElementVNode("div", {
        class: "progress-circle",
        style: resolveComponentLoose({
          "--progress": refVal18.value
        })
      }, [renderCache[118] || (renderCache[118] = createElementVNode("svg", {
        viewBox: "0 0 100 100"
      }, [createElementVNode("circle", {
        class: "progress-circle-bg",
        cx: "50",
        cy: "50",
        r: "45"
      }), createElementVNode("circle", {
        class: "progress-circle-bar",
        cx: "50",
        cy: "50",
        r: "45"
      })], -1)), createElementVNode("span", progressCircleTextProps, toDisplayString(refVal18.value) + "%", 1)], 4), renderCache[119] || (renderCache[119] = createStaticVNode('<div class="progress-circle progress-circle-success" style="--progress:100;" data-v-7ad470a9><svg viewBox="0 0 100 100" data-v-7ad470a9><circle class="progress-circle-bg" cx="50" cy="50" r="45" data-v-7ad470a9></circle><circle class="progress-circle-bar" cx="50" cy="50" r="45" data-v-7ad470a9></circle></svg><span class="progress-circle-text" data-v-7ad470a9>✓</span></div>', 1))])])]), renderCache[160] || (renderCache[160] = createStaticVNode('<section class="section" data-v-7ad470a9><h2 class="section-title" data-v-7ad470a9>骨架屏 Skeleton</h2><div class="card" data-v-7ad470a9><div class="skeleton-demo" data-v-7ad470a9><div class="skeleton-avatar" data-v-7ad470a9></div><div class="skeleton-content" data-v-7ad470a9><div class="skeleton-title" data-v-7ad470a9></div><div class="skeleton-text" data-v-7ad470a9></div><div class="skeleton-text skeleton-text-short" data-v-7ad470a9></div></div></div><div class="skeleton-demo" data-v-7ad470a9><div class="skeleton-image" data-v-7ad470a9></div></div><div class="skeleton-demo" data-v-7ad470a9><div class="skeleton-paragraph" data-v-7ad470a9><div class="skeleton-line" data-v-7ad470a9></div><div class="skeleton-line" data-v-7ad470a9></div><div class="skeleton-line skeleton-line-short" data-v-7ad470a9></div></div></div></div></section>', 1)), createElementVNode("section", sectionProps_10, [renderCache[125] || (renderCache[125] = createElementVNode("h2", {
        class: "section-title"
      }, "标签页 Tabs", -1)), createElementVNode("div", cardProps_15, [createElementVNode("div", tabsProps, [createElementVNode("div", tabsNavProps, [(openBlock(), createElementBlock(Fragment, null, renderList(list7, listItem_3 => createElementVNode("button", {
        key: listItem_3.key,
        class: normalizeClass(["tabs-nav-item", {
          active: key_2.value === listItem_3.key
        }]),
        onClick: event_2 => key_2.value = listItem_3.key
      }, toDisplayString(listItem_3.label), 11, clickProps_3)), 64))]), createElementVNode("div", tabsContentProps, [key_2.value === "tab1" ? (openBlock(), createElementBlock("div", tabsPaneProps, [...(renderCache[122] || (renderCache[122] = [createElementVNode("p", null, "这里显示全部活动的内容。包括进行中和已结束的所有活动列表。", -1)]))])) : createCommentVNode("", !0), key_2.value === "tab2" ? (openBlock(), createElementBlock("div", tabsPaneProps_2, [...(renderCache[123] || (renderCache[123] = [createElementVNode("p", null, "这里显示正在进行中的活动，可以立即报名参与。", -1)]))])) : createCommentVNode("", !0), key_2.value === "tab3" ? (openBlock(), createElementBlock("div", tabsPaneProps_3, [...(renderCache[124] || (renderCache[124] = [createElementVNode("p", null, "这里显示已经结束的活动，可以查看活动回顾。", -1)]))])) : createCommentVNode("", !0)])])])]), createElementVNode("section", sectionProps_11, [renderCache[132] || (renderCache[132] = createElementVNode("h2", {
        class: "section-title"
      }, "折叠面板 Collapse", -1)), createElementVNode("div", collapseListProps, [createElementVNode("div", {
        class: normalizeClass(["collapse-item", {
          expanded: refVal20.value.includes("panel1")
        }])
      }, [createElementVNode("div", {
        class: "collapse-header",
        onClick: renderCache[23] || (renderCache[23] = input_35 => helperFn9("panel1"))
      }, [...(renderCache[126] || (renderCache[126] = [createElementVNode("span", null, "什么是学生社区？", -1), createElementVNode("span", {
        class: "collapse-arrow"
      }, null, -1)]))]), renderCache[127] || (renderCache[127] = createElementVNode("div", {
        class: "collapse-content"
      }, [createElementVNode("div", {
        class: "collapse-body"
      }, " 学生社区是厦门一中为全校学生打造的综合性在线平台，提供社团管理、活动报名、信息发布等功能。 ")], -1))], 2), createElementVNode("div", {
        class: normalizeClass(["collapse-item", {
          expanded: refVal20.value.includes("panel2")
        }])
      }, [createElementVNode("div", {
        class: "collapse-header",
        onClick: renderCache[24] || (renderCache[24] = input_36 => helperFn9("panel2"))
      }, [...(renderCache[128] || (renderCache[128] = [createElementVNode("span", null, "如何加入社团？", -1), createElementVNode("span", {
        class: "collapse-arrow"
      }, null, -1)]))]), renderCache[129] || (renderCache[129] = createElementVNode("div", {
        class: "collapse-content"
      }, [createElementVNode("div", {
        class: "collapse-body"
      }, ' 在社团列表页面找到感兴趣的社团，点击"申请加入"按钮，填写申请表后等待社团负责人审核即可。 ')], -1))], 2), createElementVNode("div", {
        class: normalizeClass(["collapse-item", {
          expanded: refVal20.value.includes("panel3")
        }])
      }, [createElementVNode("div", {
        class: "collapse-header",
        onClick: renderCache[25] || (renderCache[25] = input_37 => helperFn9("panel3"))
      }, [...(renderCache[130] || (renderCache[130] = [createElementVNode("span", null, "如何发起活动？", -1), createElementVNode("span", {
        class: "collapse-arrow"
      }, null, -1)]))]), renderCache[131] || (renderCache[131] = createElementVNode("div", {
        class: "collapse-content"
      }, [createElementVNode("div", {
        class: "collapse-body"
      }, " 社团管理员可以在社团管理页面创建新活动，填写活动详情后提交审核，通过后即可发布。 ")], -1))], 2)])]), renderCache[161] || (renderCache[161] = createStaticVNode('<section class="section" data-v-7ad470a9><h2 class="section-title" data-v-7ad470a9>空状态 Empty</h2><div class="card" data-v-7ad470a9><div class="empty" data-v-7ad470a9><div class="empty-image" data-v-7ad470a9><svg viewBox="0 0 64 64" fill="none" data-v-7ad470a9><circle cx="32" cy="32" r="30" stroke="currentColor" stroke-width="2" opacity="0.2" data-v-7ad470a9></circle><path d="M20 28h24M20 36h16" stroke="currentColor" stroke-width="2" stroke-linecap="round" opacity="0.4" data-v-7ad470a9></path></svg></div><p class="empty-text" data-v-7ad470a9>暂无数据</p><p class="empty-desc" data-v-7ad470a9>当前没有任何内容可显示</p><button class="btn btn-primary btn-sm" data-v-7ad470a9>立即创建</button></div></div></section><section class="section" data-v-7ad470a9><h2 class="section-title" data-v-7ad470a9>头像 Avatar</h2><div class="card" data-v-7ad470a9><h3 class="card-title" data-v-7ad470a9>头像尺寸</h3><div class="avatar-group" data-v-7ad470a9><div class="avatar avatar-xs" data-v-7ad470a9>小</div><div class="avatar avatar-sm" data-v-7ad470a9>中</div><div class="avatar" data-v-7ad470a9>默</div><div class="avatar avatar-lg" data-v-7ad470a9>大</div><div class="avatar avatar-xl" data-v-7ad470a9>特</div></div></div><div class="card" data-v-7ad470a9><h3 class="card-title" data-v-7ad470a9>头像形状</h3><div class="avatar-group" data-v-7ad470a9><div class="avatar" data-v-7ad470a9>圆</div><div class="avatar avatar-square" data-v-7ad470a9>方</div></div></div><div class="card" data-v-7ad470a9><h3 class="card-title" data-v-7ad470a9>头像组</h3><div class="avatar-stack" data-v-7ad470a9><div class="avatar" data-v-7ad470a9>A</div><div class="avatar" data-v-7ad470a9>B</div><div class="avatar" data-v-7ad470a9>C</div><div class="avatar avatar-more" data-v-7ad470a9>+5</div></div></div></section><section class="section" data-v-7ad470a9><h2 class="section-title" data-v-7ad470a9>工具提示 Tooltip</h2><div class="card" data-v-7ad470a9><div class="tooltip-demos" data-v-7ad470a9><div class="tooltip-wrapper" data-v-7ad470a9><button class="btn btn-outline btn-touch" data-v-7ad470a9>上方提示</button><div class="tooltip tooltip-top" data-v-7ad470a9>这是提示内容</div></div><div class="tooltip-wrapper" data-v-7ad470a9><button class="btn btn-outline btn-touch" data-v-7ad470a9>下方提示</button><div class="tooltip tooltip-bottom" data-v-7ad470a9>这是提示内容</div></div></div></div></section>', 3)), createElementVNode("section", sectionProps_12, [renderCache[135] || (renderCache[135] = createElementVNode("h2", {
        class: "section-title"
      }, "气泡卡片 Popover", -1)), createElementVNode("div", cardProps_16, [createElementVNode("div", popoverWrapperProps, [createElementVNode("button", {
        class: "btn btn-primary btn-touch",
        onClick: renderCache[26] || (renderCache[26] = input_38 => isNumValue_9.value = !isNumValue_9.value)
      }, " 点击弹出 "), createVNode(Transition, {
        name: "popover"
      }, {
        default: withCtx(() => [isNumValue_9.value ? (openBlock(), createElementBlock("div", popoverProps, [renderCache[133] || (renderCache[133] = createElementVNode("div", {
          class: "popover-title"
        }, "这是标题", -1)), renderCache[134] || (renderCache[134] = createElementVNode("div", {
          class: "popover-content"
        }, "这是气泡卡片的内容，可以包含任何元素。", -1)), createElementVNode("div", popoverFooterProps, [createElementVNode("button", {
          class: "btn btn-sm btn-ghost",
          onClick: renderCache[27] || (renderCache[27] = input_39 => isNumValue_9.value = !1)
        }, "取消"), createElementVNode("button", {
          class: "btn btn-sm btn-primary",
          onClick: renderCache[28] || (renderCache[28] = input_40 => isNumValue_9.value = !1)
        }, "确定")])])) : createCommentVNode("", !0)]),
        _: 1
      })])])]), createElementVNode("section", sectionProps_13, [renderCache[138] || (renderCache[138] = createElementVNode("h2", {
        class: "section-title"
      }, "表格 Table", -1)), createElementVNode("div", cardProps_17, [createElementVNode("div", tableWrapperProps, [createElementVNode("table", tableProps, [renderCache[137] || (renderCache[137] = createElementVNode("thead", null, [createElementVNode("tr", null, [createElementVNode("th", null, "姓名"), createElementVNode("th", null, "部门"), createElementVNode("th", null, "状态")])], -1)), createElementVNode("tbody", null, [(openBlock(), createElementBlock(Fragment, null, renderList(list9, department_2 => createElementVNode("tr", {
        key: department_2.id
      }, [createElementVNode("td", null, toDisplayString(department_2.name), 1), createElementVNode("td", null, toDisplayString(department_2.department), 1), createElementVNode("td", null, [createElementVNode("span", {
        class: normalizeClass(["status", {
          "status-online": department_2.status === "在线",
          "status-busy": department_2.status === "忙碌",
          "status-offline": department_2.status === "离线"
        }])
      }, [renderCache[136] || (renderCache[136] = createElementVNode("span", {
        class: "status-dot"
      }, null, -1)), createTextVNode(" " + toDisplayString(department_2.status), 1)], 2)])])), 64))])])])])]), renderCache[162] || (renderCache[162] = createStaticVNode('<section class="section" data-v-7ad470a9><h2 class="section-title" data-v-7ad470a9>面包屑 Breadcrumb</h2><div class="card" data-v-7ad470a9><nav class="breadcrumb" data-v-7ad470a9><a href="#" class="breadcrumb-item" data-v-7ad470a9>首页</a><span class="breadcrumb-separator" data-v-7ad470a9>/</span><a href="#" class="breadcrumb-item" data-v-7ad470a9>社团列表</a><span class="breadcrumb-separator" data-v-7ad470a9>/</span><span class="breadcrumb-item breadcrumb-current" data-v-7ad470a9>技术部</span></nav></div></section>', 1)), createElementVNode("section", sectionProps_14, [renderCache[142] || (renderCache[142] = createElementVNode("h2", {
        class: "section-title"
      }, "步骤条 Steps", -1)), createElementVNode("div", cardProps_18, [createElementVNode("div", stepsProps, [createElementVNode("div", {
        class: normalizeClass(["step", {
          active: refVal22.value >= 1,
          completed: refVal22.value > 1
        }])
      }, [createElementVNode("div", stepIconProps, toDisplayString(refVal22.value > 1 ? "✓" : "1"), 1), renderCache[139] || (renderCache[139] = createElementVNode("div", {
        class: "step-content"
      }, [createElementVNode("div", {
        class: "step-title"
      }, "填写信息")], -1))], 2), createElementVNode("div", {
        class: normalizeClass(["step-line", {
          active: refVal22.value > 1
        }])
      }, null, 2), createElementVNode("div", {
        class: normalizeClass(["step", {
          active: refVal22.value >= 2,
          completed: refVal22.value > 2
        }])
      }, [createElementVNode("div", stepIconProps_2, toDisplayString(refVal22.value > 2 ? "✓" : "2"), 1), renderCache[140] || (renderCache[140] = createElementVNode("div", {
        class: "step-content"
      }, [createElementVNode("div", {
        class: "step-title"
      }, "审核中")], -1))], 2), createElementVNode("div", {
        class: normalizeClass(["step-line", {
          active: refVal22.value > 2
        }])
      }, null, 2), createElementVNode("div", {
        class: normalizeClass(["step", {
          active: refVal22.value >= 3
        }])
      }, [...(renderCache[141] || (renderCache[141] = [createElementVNode("div", {
        class: "step-icon"
      }, "3", -1), createElementVNode("div", {
        class: "step-content"
      }, [createElementVNode("div", {
        class: "step-title"
      }, "完成")], -1)]))], 2)]), createElementVNode("div", stepsControlsProps, [createElementVNode("button", {
        class: "btn btn-outline btn-sm",
        onClick: renderCache[29] || (renderCache[29] = input_41 => refVal22.value = Math.max(1, refVal22.value - 1)),
        disabled: refVal22.value <= 1
      }, "上一步", 8, disabledProps), createElementVNode("button", {
        class: "btn btn-primary btn-sm",
        onClick: renderCache[30] || (renderCache[30] = input_42 => refVal22.value = Math.min(3, refVal22.value + 1)),
        disabled: refVal22.value >= 3
      }, "下一步", 8, disabledProps_2)])])]), createElementVNode("section", sectionProps_15, [renderCache[145] || (renderCache[145] = createElementVNode("h2", {
        class: "section-title"
      }, "下拉菜单 Dropdown", -1)), createElementVNode("div", cardProps_19, [createElementVNode("div", {
        class: "dropdown",
        onClick: renderCache[36] || (renderCache[36] = withModifiers(() => {}, ["stop"]))
      }, [createElementVNode("button", {
        class: "btn btn-outline btn-touch",
        onClick: renderCache[31] || (renderCache[31] = input_43 => openFilter.value = !openFilter.value)
      }, [renderCache[143] || (renderCache[143] = createTextVNode(" 更多操作 ", -1)), createElementVNode("span", {
        class: normalizeClass(["dropdown-arrow", {
          open: openFilter.value
        }])
      }, null, 2)]), createVNode(Transition, {
        name: "dropdown"
      }, {
        default: withCtx(() => [openFilter.value ? (openBlock(), createElementBlock("div", dropdownMenuProps, [createElementVNode("button", {
          class: "dropdown-item",
          onClick: renderCache[32] || (renderCache[32] = input_44 => openFilter.value = !1)
        }, "编辑"), createElementVNode("button", {
          class: "dropdown-item",
          onClick: renderCache[33] || (renderCache[33] = input_45 => openFilter.value = !1)
        }, "复制"), createElementVNode("button", {
          class: "dropdown-item",
          onClick: renderCache[34] || (renderCache[34] = input_46 => openFilter.value = !1)
        }, "分享"), renderCache[144] || (renderCache[144] = createElementVNode("div", {
          class: "dropdown-divider"
        }, null, -1)), createElementVNode("button", {
          class: "dropdown-item dropdown-item-danger",
          onClick: renderCache[35] || (renderCache[35] = input_47 => openFilter.value = !1)
        }, "删除")])) : createCommentVNode("", !0)]),
        _: 1
      })])])]), createElementVNode("section", sectionProps_16, [renderCache[149] || (renderCache[149] = createElementVNode("h2", {
        class: "section-title"
      }, "分页 Pagination", -1)), createElementVNode("div", cardProps_20, [createElementVNode("div", paginationProps, [createElementVNode("button", {
        class: "pagination-btn",
        disabled: refVal24.value <= 1,
        onClick: renderCache[37] || (renderCache[37] = input_48 => helperFn10(refVal24.value - 1))
      }, [...(renderCache[146] || (renderCache[146] = [createElementVNode("span", {
        class: "pagination-arrow pagination-arrow-left"
      }, null, -1)]))], 8, disabledProps_3), (openBlock(), createElementBlock(Fragment, null, renderList(5, listItem_4 => createElementVNode("button", {
        key: listItem_4,
        class: normalizeClass(["pagination-btn", {
          active: refVal24.value === listItem_4
        }]),
        onClick: input_49 => helperFn10(listItem_4)
      }, toDisplayString(listItem_4), 11, clickProps_4)), 64)), renderCache[148] || (renderCache[148] = createElementVNode("span", {
        class: "pagination-ellipsis"
      }, "...", -1)), createElementVNode("button", {
        class: normalizeClass(["pagination-btn", {
          active: refVal24.value === DesignSystemPageConst0
        }]),
        onClick: renderCache[38] || (renderCache[38] = input_50 => helperFn10(DesignSystemPageConst0))
      }, toDisplayString(DesignSystemPageConst0), 2), createElementVNode("button", {
        class: "pagination-btn",
        disabled: refVal24.value >= DesignSystemPageConst0,
        onClick: renderCache[39] || (renderCache[39] = input_51 => helperFn10(refVal24.value + 1))
      }, [...(renderCache[147] || (renderCache[147] = [createElementVNode("span", {
        class: "pagination-arrow pagination-arrow-right"
      }, null, -1)]))], 8, disabledProps_4)]), createElementVNode("p", paginationInfoProps, "第 " + toDisplayString(refVal24.value) + " 页，共 " + toDisplayString(DesignSystemPageConst0) + " 页", 1)])]), createElementVNode("section", sectionProps_17, [renderCache[150] || (renderCache[150] = createElementVNode("h2", {
        class: "section-title"
      }, "滑块 Slider", -1)), createElementVNode("div", cardProps_21, [createElementVNode("div", sliderDemoProps, [withDirectives(createElementVNode("input", {
        type: "range",
        class: "slider",
        "onUpdate:modelValue": renderCache[40] || (renderCache[40] = input_52 => refVal25.value = input_52),
        min: "0",
        max: "100"
      }, null, 512), [[vModelText, refVal25.value, void 0, {
        number: !0
      }]]), createElementVNode("span", sliderValueProps, toDisplayString(refVal25.value), 1)])])]), createElementVNode("section", sectionProps_18, [renderCache[151] || (renderCache[151] = createElementVNode("h2", {
        class: "section-title"
      }, "评分 Rate", -1)), createElementVNode("div", cardProps_22, [createElementVNode("div", rateProps, [(openBlock(), createElementBlock(Fragment, null, renderList(5, listItem_5 => createElementVNode("button", {
        key: listItem_5,
        class: normalizeClass(["rate-star", {
          active: listItem_5 <= (refVal27.value || refVal26.value),
          hover: listItem_5 <= refVal27.value
        }]),
        onClick: input_53 => refVal26.value = listItem_5,
        onMouseenter: input_54 => refVal27.value = listItem_5,
        onMouseleave: renderCache[41] || (renderCache[41] = input_55 => refVal27.value = 0)
      }, "★", 42, clickmouseenterProps)), 64))]), createElementVNode("p", rateTextProps, "当前评分: " + toDisplayString(refVal26.value) + " 分", 1)])]), createElementVNode("section", sectionProps_19, [renderCache[152] || (renderCache[152] = createElementVNode("h2", {
        class: "section-title"
      }, "轮播 Swiper", -1)), createElementVNode("div", cardProps_23, [createElementVNode("div", swiperProps, [createElementVNode("div", {
        class: "swiper-track",
        style: resolveComponentLoose({
          transform: `translateX(-${refVal30.value * 100}%)`
        })
      }, [(openBlock(), createElementBlock(Fragment, null, renderList(list8, (listItem_6, renderCache_2) => createElementVNode("div", {
        key: renderCache_2,
        class: "swiper-slide"
      }, toDisplayString(listItem_6), 1)), 64))], 4), createElementVNode("button", {
        class: "swiper-btn swiper-btn-prev",
        onClick: onClick_6
      }, "‹"), createElementVNode("button", {
        class: "swiper-btn swiper-btn-next",
        onClick: onClick_5
      }, "›"), createElementVNode("div", swiperDotsProps, [(openBlock(), createElementBlock(Fragment, null, renderList(list8, (listItem_7, renderCache_3) => createElementVNode("button", {
        key: renderCache_3,
        class: normalizeClass(["swiper-dot", {
          active: refVal30.value === renderCache_3
        }]),
        onClick: input_56 => refVal30.value = renderCache_3
      }, null, 10, clickProps_5)), 64))])])])]), createElementVNode("section", sectionProps_20, [renderCache[156] || (renderCache[156] = createElementVNode("h2", {
        class: "section-title"
      }, "图片预览 ImagePreview", -1)), createElementVNode("div", cardProps_24, [createElementVNode("div", imageGridProps, [createElementVNode("div", {
        class: "image-item",
        onClick: renderCache[42] || (renderCache[42] = input_57 => isNumValue_12.value = !0)
      }, [...(renderCache[153] || (renderCache[153] = [createElementVNode("div", {
        class: "image-placeholder"
      }, "点击预览", -1)]))]), renderCache[154] || (renderCache[154] = createElementVNode("div", {
        class: "image-item"
      }, [createElementVNode("div", {
        class: "image-placeholder"
      }, "图片 2")], -1)), renderCache[155] || (renderCache[155] = createElementVNode("div", {
        class: "image-item"
      }, [createElementVNode("div", {
        class: "image-placeholder"
      }, "图片 3")], -1))])])])]), renderCache[175] || (renderCache[175] = createElementVNode("footer", {
        class: "footer"
      }, [createElementVNode("p", null, "XMYZ Club Design System"), createElementVNode("p", {
        class: "footer-sub"
      }, "© 2024 厦门一中学生社区")], -1)), (openBlock(), createBlock(Teleport, {
        to: "body"
      }, [createElementVNode("div", toastContainerProps, [createVNode(TransitionGroup, {
        name: "toast"
      }, {
        default: withCtx(() => [(openBlock(!0), createElementBlock(Fragment, null, renderList(message_2.value, message_3 => (openBlock(), createElementBlock("div", {
          key: message_3.id,
          class: normalizeClass(["toast", "toast-" + message_3.type])
        }, [createElementVNode("span", toastIconProps, toDisplayString(message_3.type === "success" ? "✓" : message_3.type === "error" ? "✕" : message_3.type === "warning" ? "!" : "i"), 1), createElementVNode("span", toastMessageProps, toDisplayString(message_3.message), 1)], 2))), 128))]),
        _: 1
      })])])), (openBlock(), createBlock(Teleport, {
        to: "body"
      }, [createElementVNode("div", notificationContainerProps, [createVNode(TransitionGroup, {
        name: "notification"
      }, {
        default: withCtx(() => [(openBlock(!0), createElementBlock(Fragment, null, renderList(entry.value, entry_2 => (openBlock(), createElementBlock("div", {
          key: entry_2.id,
          class: normalizeClass(["notification", "notification-" + entry_2.type])
        }, [createElementVNode("div", notificationIconProps, toDisplayString(entry_2.type === "success" ? "✓" : entry_2.type === "error" ? "✕" : entry_2.type === "warning" ? "!" : "i"), 1), createElementVNode("div", notificationContentProps, [createElementVNode("div", notificationTitleProps, toDisplayString(entry_2.title), 1), createElementVNode("div", notificationMessageProps, toDisplayString(entry_2.message), 1)]), createElementVNode("button", {
          class: "notification-close",
          onClick: item_9 => buildList_3(entry_2.id)
        }, "×", 8, clickProps_6)], 2))), 128))]),
        _: 1
      })])])), (openBlock(), createBlock(Teleport, {
        to: "body"
      }, [createVNode(Transition, {
        name: "modal"
      }, {
        default: withCtx(() => [isNumValue_5.value ? (openBlock(), createElementBlock("div", {
          key: 0,
          class: "modal-overlay",
          onClick: renderCache[46] || (renderCache[46] = withModifiers(input_59 => isNumValue_5.value = !1, ["self"]))
        }, [createElementVNode("div", modalProps, [createElementVNode("div", modalHeaderProps, [renderCache[163] || (renderCache[163] = createElementVNode("h3", {
          class: "modal-title"
        }, "模态框标题", -1)), createElementVNode("button", {
          class: "modal-close",
          onClick: renderCache[43] || (renderCache[43] = input_60 => isNumValue_5.value = !1)
        }, "×")]), renderCache[164] || (renderCache[164] = createElementVNode("div", {
          class: "modal-body"
        }, [createElementVNode("p", null, "这是一个基础的模态框组件，可以用于显示重要信息、表单或其他内容。"), createElementVNode("p", null, "点击遮罩层或关闭按钮可以关闭模态框。")], -1)), createElementVNode("div", modalFooterProps, [createElementVNode("button", {
          class: "btn btn-ghost btn-touch",
          onClick: renderCache[44] || (renderCache[44] = input_61 => isNumValue_5.value = !1)
        }, "取消"), createElementVNode("button", {
          class: "btn btn-primary btn-touch",
          onClick: renderCache[45] || (renderCache[45] = input_62 => isNumValue_5.value = !1)
        }, "确定")])])])) : createCommentVNode("", !0)]),
        _: 1
      })])), (openBlock(), createBlock(Teleport, {
        to: "body"
      }, [createVNode(Transition, {
        name: "modal"
      }, {
        default: withCtx(() => [isNumValue_6.value ? (openBlock(), createElementBlock("div", {
          key: 0,
          class: "modal-overlay",
          onClick: renderCache[49] || (renderCache[49] = withModifiers(input_63 => isNumValue_6.value = !1, ["self"]))
        }, [createElementVNode("div", modalProps_2, [renderCache[165] || (renderCache[165] = createElementVNode("div", {
          class: "modal-confirm-icon modal-confirm-warning"
        }, "!", -1)), renderCache[166] || (renderCache[166] = createElementVNode("h3", {
          class: "modal-confirm-title"
        }, "确认操作", -1)), renderCache[167] || (renderCache[167] = createElementVNode("p", {
          class: "modal-confirm-message"
        }, "您确定要执行此操作吗？此操作无法撤销。", -1)), createElementVNode("div", modalConfirmActionsProps, [createElementVNode("button", {
          class: "btn btn-ghost btn-touch btn-block",
          onClick: renderCache[47] || (renderCache[47] = input_64 => isNumValue_6.value = !1)
        }, "取消"), createElementVNode("button", {
          class: "btn btn-primary btn-touch btn-block",
          onClick: renderCache[48] || (renderCache[48] = input_65 => {
            isNumValue_6.value = !1, buildList("操作已确认", "success");
          })
        }, "确定")])])])) : createCommentVNode("", !0)]),
        _: 1
      })])), (openBlock(), createBlock(Teleport, {
        to: "body"
      }, [createVNode(Transition, {
        name: "drawer-overlay"
      }, {
        default: withCtx(() => [isNumValue_7.value ? (openBlock(), createElementBlock("div", {
          key: 0,
          class: "drawer-overlay",
          onClick: renderCache[50] || (renderCache[50] = input_66 => isNumValue_7.value = !1)
        })) : createCommentVNode("", !0)]),
        _: 1
      }), createVNode(Transition, {
        name: "drawer-" + refVal16.value
      }, {
        default: withCtx(() => [isNumValue_7.value ? (openBlock(), createElementBlock("div", {
          key: 0,
          class: normalizeClass(["drawer", "drawer-" + refVal16.value])
        }, [createElementVNode("div", drawerHeaderProps, [createElementVNode("h3", drawerTitleProps, toDisplayString(refVal16.value === "left" ? "左侧" : refVal16.value === "right" ? "右侧" : "底部") + "抽屉", 1), createElementVNode("button", {
          class: "drawer-close",
          onClick: renderCache[51] || (renderCache[51] = input_67 => isNumValue_7.value = !1)
        }, "×")]), renderCache[168] || (renderCache[168] = createElementVNode("div", {
          class: "drawer-body"
        }, [createElementVNode("p", null, "这是抽屉组件的内容区域。"), createElementVNode("p", null, "可以放置导航菜单、表单或其他内容。"), createElementVNode("div", {
          class: "drawer-menu"
        }, [createElementVNode("div", {
          class: "drawer-menu-item"
        }, "个人资料"), createElementVNode("div", {
          class: "drawer-menu-item"
        }, "我的社团"), createElementVNode("div", {
          class: "drawer-menu-item"
        }, "消息通知"), createElementVNode("div", {
          class: "drawer-menu-item"
        }, "设置")])], -1))], 2)) : createCommentVNode("", !0)]),
        _: 1
      }, 8, ["name"])])), (openBlock(), createBlock(Teleport, {
        to: "body"
      }, [createVNode(Transition, {
        name: "actionsheet-overlay"
      }, {
        default: withCtx(() => [isNumValue_11.value ? (openBlock(), createElementBlock("div", {
          key: 0,
          class: "actionsheet-overlay",
          onClick: renderCache[52] || (renderCache[52] = input_68 => isNumValue_11.value = !1)
        })) : createCommentVNode("", !0)]),
        _: 1
      }), createVNode(Transition, {
        name: "actionsheet"
      }, {
        default: withCtx(() => [isNumValue_11.value ? (openBlock(), createElementBlock("div", actionsheetProps, [createElementVNode("div", actionsheetContentProps, [createElementVNode("button", {
          class: "actionsheet-item",
          onClick: renderCache[53] || (renderCache[53] = input_69 => {
            isNumValue_11.value = !1, buildList("已保存到相册", "success");
          })
        }, "保存到相册"), createElementVNode("button", {
          class: "actionsheet-item",
          onClick: renderCache[54] || (renderCache[54] = input_70 => isNumValue_11.value = !1)
        }, "分享给朋友"), createElementVNode("button", {
          class: "actionsheet-item",
          onClick: renderCache[55] || (renderCache[55] = input_71 => isNumValue_11.value = !1)
        }, "复制链接"), createElementVNode("button", {
          class: "actionsheet-item actionsheet-item-danger",
          onClick: renderCache[56] || (renderCache[56] = input_72 => isNumValue_11.value = !1)
        }, "举报")]), createElementVNode("button", {
          class: "actionsheet-cancel",
          onClick: renderCache[57] || (renderCache[57] = input_73 => isNumValue_11.value = !1)
        }, "取消")])) : createCommentVNode("", !0)]),
        _: 1
      })])), (openBlock(), createBlock(Teleport, {
        to: "body"
      }, [createVNode(Transition, {
        name: "loading"
      }, {
        default: withCtx(() => [isNumValue_8.value ? (openBlock(), createElementBlock("div", loadingOverlayProps, [...(renderCache[169] || (renderCache[169] = [createElementVNode("div", {
          class: "loading-content"
        }, [createElementVNode("div", {
          class: "loading-spinner loading-spinner-lg"
        }), createElementVNode("p", {
          class: "loading-text"
        }, "加载中...")], -1)]))])) : createCommentVNode("", !0)]),
        _: 1
      })])), (openBlock(), createBlock(Teleport, {
        to: "body"
      }, [createVNode(Transition, {
        name: "imagepreview"
      }, {
        default: withCtx(() => [isNumValue_12.value ? (openBlock(), createElementBlock("div", {
          key: 0,
          class: "imagepreview-overlay",
          onClick: renderCache[59] || (renderCache[59] = input_74 => isNumValue_12.value = !1)
        }, [renderCache[170] || (renderCache[170] = createElementVNode("div", {
          class: "imagepreview-content"
        }, [createElementVNode("div", {
          class: "imagepreview-placeholder"
        }, [createElementVNode("span", null, "图片预览区域"), createElementVNode("span", null, "点击任意位置关闭")])], -1)), createElementVNode("button", {
          class: "imagepreview-close",
          onClick: renderCache[58] || (renderCache[58] = input_75 => isNumValue_12.value = !1)
        }, "×")])) : createCommentVNode("", !0)]),
        _: 1
      })])), renderCache[176] || (renderCache[176] = createElementVNode("button", {
        class: "fab",
        "aria-label": "添加"
      }, [createElementVNode("span", null, "+")], -1)), createElementVNode("nav", bottomNavProps, [createElementVNode("button", {
        class: normalizeClass(["bottom-nav-item", {
          active: refVal2.value === "home"
        }]),
        onClick: renderCache[60] || (renderCache[60] = input_76 => refVal2.value = "home")
      }, [...(renderCache[171] || (renderCache[171] = [createElementVNode("span", {
        class: "bottom-nav-icon"
      }, "⌂", -1), createElementVNode("span", {
        class: "bottom-nav-label"
      }, "首页", -1)]))], 2), createElementVNode("button", {
        class: normalizeClass(["bottom-nav-item", {
          active: refVal2.value === "activity"
        }]),
        onClick: renderCache[61] || (renderCache[61] = input_77 => refVal2.value = "activity")
      }, [...(renderCache[172] || (renderCache[172] = [createElementVNode("span", {
        class: "bottom-nav-icon"
      }, "★", -1), createElementVNode("span", {
        class: "bottom-nav-label"
      }, "活动", -1)]))], 2), createElementVNode("button", {
        class: normalizeClass(["bottom-nav-item", {
          active: refVal2.value === "message"
        }]),
        onClick: renderCache[62] || (renderCache[62] = input_78 => refVal2.value = "message")
      }, [...(renderCache[173] || (renderCache[173] = [createElementVNode("span", {
        class: "bottom-nav-icon"
      }, "✉", -1), createElementVNode("span", {
        class: "bottom-nav-label"
      }, "消息", -1)]))], 2), createElementVNode("button", {
        class: normalizeClass(["bottom-nav-item", {
          active: refVal2.value === "mine"
        }]),
        onClick: renderCache[63] || (renderCache[63] = input_79 => refVal2.value = "mine")
      }, [...(renderCache[174] || (renderCache[174] = [createElementVNode("span", {
        class: "bottom-nav-icon"
      }, "☺", -1), createElementVNode("span", {
        class: "bottom-nav-label"
      }, "我的", -1)]))], 2)])]));
    }
  }),
  Al = applyScopeId(Dl, [["__scopeId", "data-v-7ad470a9"]]);

export { Al }
export default Al
</script>
