<script>
/**
 * CampusManagePage —— 逆向还原组件
 * 来源 chunk: CampusManagePage-CCFD6xvZ.js
 * 路由: /admin/campus   name=admin-campus   层级=2   需登录=是
 * 职责: 校园网管理
 * 说明: 保留原编译后的 render 函数（真实 Vue3 运行时 API 调用）。
 *       转写为 template 风险极高且无法保证与原始 DOM/动画 100% 一致，
 *       故按还原规范保留 render 并标注；setup 业务逻辑为原产物逐句还原。
 */
/*!
 * 页面模块：校园网管理（CampusManagePage）
 * 路由：/admin/campus   name=admin-campus   层级=2   需登录=是
 * 功能：登录后的「校园网管理」页面，承载该业务模块的视图与交互逻辑。
 * 来源：assets/CampusManagePage-CCFD6xvZ.js    站点：https://xmyzstudent.com/    日期：2026-07-21
 */
/* 导入：应用入口模块 —— Vue 运行时渲染辅助 / 全局状态(useUserStore) / 路由(useRouter) / Toast(useToast) 等 */
import { http, defineComponent, useUserStore, ref, computed, onMounted, useToast, useRouter, createElementBlock, createVNode, createElementVNode, resolveComponentLoose, Fragment, renderList, withCtx, Transition, createStaticVNode, toDisplayString, normalizeClass, withDirectives, vModelText, withKeys, createCommentVNode, withModifiers, createTextVNode, nextTick, openBlock, applyScopeId } from "@/shared/runtime";
/* 导入：通用组件 —— 页面公共头部组件 */
import { PageHeader } from "@/components/PageHeader.vue";
/* 导入：通用组件 —— 页面公共底部组件 */
import { PageFooter } from "@/components/PageFooter.vue";
/* 导入：通用组件 —— 面包屑导航组件 */
import { PageBreadcrumb } from "@/components/PageBreadcrumb.vue";
function getSearchByCampusName(name_2) {
  return http.get("/admin/users/search/by-campus-name", {
    params: {
      name: name_2
    }
  });
}
function getSearchByCampusAccount(campusAccount_2) {
  return http.get("/admin/users/search/by-campus-account", {
    params: {
      campusAccount: campusAccount_2
    }
  });
}
function getSearchByUser(params_2) {
  return http.get("/admin/users/search/by-user", {
    params: params_2
  });
}
const campusManagePageProps = {
    class: "campus-manage-page"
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
  searchSectionProps = {
    class: "search-section"
  },
  searchCardProps = {
    class: "search-card"
  },
  searchTypeTabsProps = {
    class: "search-type-tabs"
  },
  clickProps = ["onClick"],
  searchInputsWrapperProps = {
    class: "search-inputs-wrapper"
  },
  searchInputRowProps = {
    key: 0,
    class: "search-input-row"
  },
  placeholderProps = ["placeholder"],
  disabledProps = ["disabled"],
  staticProps0 = {
    key: 0,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    "stroke-width": "2"
  },
  btnSpinnerProps = {
    key: 1,
    class: "btn-spinner"
  },
  searchFieldsProps = {
    class: "search-fields"
  },
  searchFieldProps = {
    class: "search-field"
  },
  searchFieldProps_2 = {
    class: "search-field"
  },
  searchFieldProps_3 = {
    class: "search-field"
  },
  disabledProps_2 = ["disabled"],
  resultsSectionProps = {
    class: "results-section"
  },
  loadingContainerProps = {
    key: 0,
    class: "loading-container"
  },
  emptyContainerProps = {
    key: 1,
    class: "empty-container"
  },
  emptyContainerProps_2 = {
    key: 2,
    class: "empty-container"
  },
  resultsListProps = {
    key: 3,
    class: "results-list"
  },
  resultsHeaderProps = {
    class: "results-header"
  },
  resultsCountProps = {
    class: "results-count"
  },
  clickProps_2 = ["onClick"],
  userAvatarProps = {
    class: "user-avatar"
  },
  userContentProps = {
    class: "user-content"
  },
  userPrimaryProps = {
    class: "user-primary"
  },
  campusNameProps = {
    class: "campus-name"
  },
  campusClassProps = {
    class: "campus-class"
  },
  userSecondaryProps = {
    class: "user-secondary"
  },
  userNicknameProps = {
    class: "user-nickname"
  },
  userIdProps = {
    class: "user-id"
  },
  userPrimaryProps_2 = {
    class: "user-primary"
  },
  userNicknameMainProps = {
    class: "user-nickname-main"
  },
  userSecondaryProps_2 = {
    class: "user-secondary"
  },
  userIdProps_2 = {
    class: "user-id"
  },
  detailSectionProps = {
    class: "detail-section"
  },
  detailGridProps = {
    class: "detail-grid"
  },
  detailItemProps = {
    class: "detail-item"
  },
  detailValueProps = {
    class: "detail-value"
  },
  detailItemProps_2 = {
    class: "detail-item"
  },
  detailValueProps_2 = {
    class: "detail-value"
  },
  detailItemProps_3 = {
    class: "detail-item"
  },
  detailValueProps_3 = {
    class: "detail-value"
  },
  detailItemProps_4 = {
    class: "detail-item"
  },
  detailValueProps_4 = {
    class: "detail-value"
  },
  detailItemProps_5 = {
    class: "detail-item"
  },
  detailItemProps_6 = {
    class: "detail-item"
  },
  detailValueProps_5 = {
    class: "detail-value"
  },
  detailItemProps_7 = {
    key: 0,
    class: "detail-item full"
  },
  detailValueProps_6 = {
    class: "detail-value"
  },
  detailSectionProps_2 = {
    class: "detail-section"
  },
  sectionTitleProps = {
    class: "section-title"
  },
  detailGridProps_2 = {
    key: 0,
    class: "detail-grid"
  },
  detailItemProps_8 = {
    class: "detail-item"
  },
  detailValueProps_7 = {
    class: "detail-value"
  },
  detailItemProps_9 = {
    class: "detail-item"
  },
  detailValueProps_8 = {
    class: "detail-value"
  },
  detailItemProps_10 = {
    class: "detail-item"
  },
  detailValueProps_9 = {
    class: "detail-value highlight"
  },
  detailItemProps_11 = {
    class: "detail-item"
  },
  detailValueProps_10 = {
    class: "detail-value"
  },
  detailItemProps_12 = {
    class: "detail-item full"
  },
  detailValueProps_11 = {
    class: "detail-value"
  },
  detailItemProps_13 = {
    class: "detail-item"
  },
  detailValueProps_12 = {
    class: "detail-value"
  },
  detailItemProps_14 = {
    class: "detail-item"
  },
  detailValueProps_13 = {
    class: "detail-value"
  },
  detailItemProps_15 = {
    class: "detail-item"
  },
  detailValueProps_14 = {
    class: "detail-value"
  },
  detailItemProps_16 = {
    class: "detail-item"
  },
  detailValueProps_15 = {
    class: "detail-value"
  },
  unboundNoticeProps = {
    key: 1,
    class: "unbound-notice"
  },
  Pe = defineComponent({
    __name: "CampusManagePage",
    setup(input_4) {
      const useRouter1 = useRouter(),
        useUserStore1 = useUserStore(),
        useToast1 = useToast(),
        refVal = ref("campus-name"),
        refVal2 = ref(""),
        refVal3 = ref(""),
        refVal4 = ref(""),
        refVal5 = ref(""),
        refVal6 = ref("right"),
        isNumValue = ref(!1),
        refVal8 = ref([]),
        disabledFilter = ref(!1),
        isNumValue_3 = ref(!1),
        isNumValue_4 = ref(!1),
        user = ref(null),
        list = [{
          value: "campus-name",
          label: "校园网姓名",
          placeholder: "输入校园网真实姓名..."
        }, {
          value: "campus-account",
          label: "校园网账号",
          placeholder: "输入校园网账号..."
        }, {
          value: "user-info",
          label: "用户信息",
          placeholder: ""
        }],
        computedState = computed(() => list.findIndex(item => item.value === refVal.value));
      function checkCondition() {
        return list.find(item_2 => item_2.value === refVal.value)?.placeholder || "";
      }
      function helperFn4(input_5) {
        const matchedIndex = list.findIndex(item_3 => item_3.value === input_5),
          localValue_2 = computedState.value;
        refVal6.value = matchedIndex > localValue_2 ? "right" : "left", isNumValue.value = !0, refVal.value = input_5, refVal2.value = "", refVal3.value = "", refVal4.value = "", refVal5.value = "", refVal8.value = [], isNumValue_3.value = !1, nextTick(() => {
          setTimeout(() => {
            isNumValue.value = !1;
          }, 250);
        });
      }
      async function onClick_2() {
        if (refVal.value === "campus-name" || refVal.value === "campus-account") {
          if (!refVal2.value.trim()) {
            useToast1.warning("请输入搜索关键词");
            return;
          }
        } else if (refVal.value === "user-info" && !refVal3.value.trim() && !refVal4.value.trim() && !refVal5.value.trim()) {
          useToast1.warning("请至少输入一个搜索条件");
          return;
        }
        disabledFilter.value = !0, isNumValue_3.value = !0;
        try {
          let getSearchByCampusNameResult;
          if (refVal.value === "campus-name") getSearchByCampusNameResult = await getSearchByCampusName(refVal2.value.trim());else if (refVal.value === "campus-account") getSearchByCampusNameResult = await getSearchByCampusAccount(refVal2.value.trim());else {
            const obj = {};
            if (refVal3.value.trim()) {
              const int = parseInt(refVal3.value.trim());
              isNaN(int) || (obj.userId = int);
            }
            refVal4.value.trim() && (obj.username = refVal4.value.trim()), refVal5.value.trim() && (obj.nickname = refVal5.value.trim()), getSearchByCampusNameResult = await getSearchByUser(obj);
          }
          getSearchByCampusNameResult.data.code === 200 ? (refVal8.value = getSearchByCampusNameResult.data.data, refVal8.value.length === 0 && useToast1.info("未找到匹配的用户")) : (useToast1.error(getSearchByCampusNameResult.data.message || "搜索失败"), refVal8.value = []);
        } catch {
          useToast1.error("搜索失败"), refVal8.value = [];
        } finally {
          disabledFilter.value = !1;
        }
      }
      function helperFn6(input_6) {
        user.value = input_6, isNumValue_4.value = !0;
      }
      function onClick_3() {
        isNumValue_4.value = !1, user.value = null;
      }
      function formatValue(input_7) {
        return input_7 ? new Date(input_7).toLocaleString("zh-CN") : "-";
      }
      function formatGender(input_8) {
        switch (input_8) {
          case 1:
            return "男";
          case 2:
            return "女";
          default:
            return "未设置";
        }
      }
      function checkCondition_2(input_9) {
        return input_9 === 1 ? "正常" : "禁用";
      }
      return onMounted(() => {
        if (!useUserStore1.isLoggedIn || !useUserStore1.canManageUsers) {
          useToast1.error("无权访问此页面"), useRouter1.push("/");
          return;
        }
      }), /* 渲染函数：构建组件模板 DOM 结构 */(renderContext, renderCache) => (openBlock(), createElementBlock("div", campusManagePageProps, [createVNode(PageHeader, {
        "back-to": "/"
      }), createElementVNode("main", pageContentProps, [createElementVNode("div", contentContainerProps, [createElementVNode("div", breadcrumbWrapperProps, [createVNode(PageBreadcrumb)]), createElementVNode("div", searchSectionProps, [createElementVNode("div", searchCardProps, [createElementVNode("div", searchTypeTabsProps, [createElementVNode("div", {
        class: "tabs-indicator",
        style: resolveComponentLoose({
          transform: `translateX(${computedState.value * 100}%)`
        })
      }, null, 4), (openBlock(), createElementBlock(Fragment, null, renderList(list, listItem => createElementVNode("button", {
        key: listItem.value,
        class: normalizeClass(["search-type-tab", {
          active: refVal.value === listItem.value
        }]),
        onClick: input_10 => helperFn4(listItem.value)
      }, toDisplayString(listItem.label), 11, clickProps)), 64))]), createElementVNode("div", searchInputsWrapperProps, [createVNode(Transition, {
        name: refVal6.value === "right" ? "slide-right" : "slide-left",
        mode: "out-in"
      }, {
        default: withCtx(() => [(openBlock(), createElementBlock("div", {
          class: "search-inputs",
          key: refVal.value
        }, [refVal.value === "campus-name" || refVal.value === "campus-account" ? (openBlock(), createElementBlock("div", searchInputRowProps, [withDirectives(createElementVNode("input", {
          "onUpdate:modelValue": renderCache[0] || (renderCache[0] = input_11 => refVal2.value = input_11),
          type: "text",
          class: "search-input",
          placeholder: checkCondition(),
          onKeyup: withKeys(onClick_2, ["enter"])
        }, null, 40, placeholderProps), [[vModelText, refVal2.value]]), createElementVNode("button", {
          class: "search-btn",
          disabled: disabledFilter.value,
          onClick: onClick_2
        }, [disabledFilter.value ? (openBlock(), createElementBlock("span", btnSpinnerProps)) : (openBlock(), createElementBlock("svg", staticProps0, [...(renderCache[5] || (renderCache[5] = [createElementVNode("circle", {
          cx: "11",
          cy: "11",
          r: "8"
        }, null, -1), createElementVNode("line", {
          x1: "21",
          y1: "21",
          x2: "16.65",
          y2: "16.65"
        }, null, -1)]))]))], 8, disabledProps)])) : (openBlock(), createElementBlock(Fragment, {
          key: 1
        }, [createElementVNode("div", searchFieldsProps, [createElementVNode("div", searchFieldProps, [renderCache[6] || (renderCache[6] = createElementVNode("label", {
          class: "field-label"
        }, "用户ID", -1)), withDirectives(createElementVNode("input", {
          "onUpdate:modelValue": renderCache[1] || (renderCache[1] = input_12 => refVal3.value = input_12),
          type: "text",
          class: "field-input",
          placeholder: "精确匹配",
          onKeyup: withKeys(onClick_2, ["enter"])
        }, null, 544), [[vModelText, refVal3.value]])]), createElementVNode("div", searchFieldProps_2, [renderCache[7] || (renderCache[7] = createElementVNode("label", {
          class: "field-label"
        }, "用户名", -1)), withDirectives(createElementVNode("input", {
          "onUpdate:modelValue": renderCache[2] || (renderCache[2] = input_13 => refVal4.value = input_13),
          type: "text",
          class: "field-input",
          placeholder: "模糊搜索",
          onKeyup: withKeys(onClick_2, ["enter"])
        }, null, 544), [[vModelText, refVal4.value]])]), createElementVNode("div", searchFieldProps_3, [renderCache[8] || (renderCache[8] = createElementVNode("label", {
          class: "field-label"
        }, "昵称", -1)), withDirectives(createElementVNode("input", {
          "onUpdate:modelValue": renderCache[3] || (renderCache[3] = input_14 => refVal5.value = input_14),
          type: "text",
          class: "field-input",
          placeholder: "模糊搜索",
          onKeyup: withKeys(onClick_2, ["enter"])
        }, null, 544), [[vModelText, refVal5.value]])])]), createElementVNode("button", {
          class: "search-btn-full",
          disabled: disabledFilter.value,
          onClick: onClick_2
        }, toDisplayString(disabledFilter.value ? "搜索中..." : "搜索"), 9, disabledProps_2)], 64))]))]),
        _: 1
      }, 8, ["name"])])])]), createElementVNode("div", resultsSectionProps, [disabledFilter.value ? (openBlock(), createElementBlock("div", loadingContainerProps, [...(renderCache[9] || (renderCache[9] = [createElementVNode("div", {
        class: "loading-spinner"
      }, null, -1), createElementVNode("p", null, "搜索中...", -1)]))])) : isNumValue_3.value && refVal8.value.length === 0 ? (openBlock(), createElementBlock("div", emptyContainerProps, [...(renderCache[10] || (renderCache[10] = [createElementVNode("svg", {
        class: "empty-icon",
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        "stroke-width": "1.5"
      }, [createElementVNode("circle", {
        cx: "11",
        cy: "11",
        r: "8"
      }), createElementVNode("line", {
        x1: "21",
        y1: "21",
        x2: "16.65",
        y2: "16.65"
      })], -1), createElementVNode("p", null, "未找到匹配的用户", -1)]))])) : isNumValue_3.value ? (openBlock(), createElementBlock("div", resultsListProps, [createElementVNode("div", resultsHeaderProps, [createElementVNode("span", resultsCountProps, "找到 " + toDisplayString(refVal8.value.length) + " 个用户", 1)]), (openBlock(!0), createElementBlock(Fragment, null, renderList(refVal8.value, user_2 => (openBlock(), createElementBlock("div", {
        key: user_2.userId,
        class: "user-card",
        onClick: input_15 => helperFn6(user_2)
      }, [createElementVNode("div", userAvatarProps, toDisplayString(user_2.hasCampusBinding ? user_2.name?.charAt(0) : user_2.nickname?.charAt(0) || user_2.username?.charAt(0) || "?"), 1), createElementVNode("div", userContentProps, [user_2.hasCampusBinding ? (openBlock(), createElementBlock(Fragment, {
        key: 0
      }, [createElementVNode("div", userPrimaryProps, [createElementVNode("span", campusNameProps, toDisplayString(user_2.name), 1), renderCache[12] || (renderCache[12] = createElementVNode("span", {
        class: "campus-badge bound"
      }, "已绑定", -1))]), createElementVNode("div", campusClassProps, toDisplayString(user_2.classAlias), 1), createElementVNode("div", userSecondaryProps, [createElementVNode("span", userNicknameProps, toDisplayString(user_2.nickname), 1), renderCache[13] || (renderCache[13] = createElementVNode("span", {
        class: "user-divider"
      }, "·", -1)), createElementVNode("span", userIdProps, "ID: " + toDisplayString(user_2.userId), 1)])], 64)) : (openBlock(), createElementBlock(Fragment, {
        key: 1
      }, [createElementVNode("div", userPrimaryProps_2, [createElementVNode("span", userNicknameMainProps, toDisplayString(user_2.nickname || user_2.username), 1), renderCache[14] || (renderCache[14] = createElementVNode("span", {
        class: "campus-badge unbound"
      }, "未绑定", -1))]), createElementVNode("div", userSecondaryProps_2, [createElementVNode("span", userIdProps_2, "ID: " + toDisplayString(user_2.userId), 1), renderCache[15] || (renderCache[15] = createElementVNode("span", {
        class: "user-divider"
      }, "·", -1)), createElementVNode("span", {
        class: normalizeClass(["user-status", {
          disabled: user_2.status !== 1
        }])
      }, toDisplayString(checkCondition_2(user_2.status)), 3)])], 64))]), renderCache[16] || (renderCache[16] = createElementVNode("svg", {
        class: "user-arrow",
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        "stroke-width": "2"
      }, [createElementVNode("polyline", {
        points: "9 18 15 12 9 6"
      })], -1))], 8, clickProps_2))), 128))])) : (openBlock(), createElementBlock("div", emptyContainerProps_2, [...(renderCache[11] || (renderCache[11] = [createStaticVNode('<svg class="empty-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" data-v-65760fb5><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" data-v-65760fb5></path><circle cx="9" cy="7" r="4" data-v-65760fb5></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87" data-v-65760fb5></path><path d="M16 3.13a4 4 0 0 1 0 7.75" data-v-65760fb5></path></svg><p data-v-65760fb5>输入关键词搜索用户校园网绑定信息</p>', 2)]))]))])])]), createVNode(PageFooter), createVNode(Transition, {
        name: "drawer-fade"
      }, {
        default: withCtx(() => [isNumValue_4.value ? (openBlock(), createElementBlock("div", {
          key: 0,
          class: "drawer-overlay",
          onClick: onClick_3
        }, [createVNode(Transition, {
          name: "drawer-slide"
        }, {
          default: withCtx(() => [isNumValue_4.value && user.value ? (openBlock(), createElementBlock("div", {
            key: 0,
            class: "drawer-content",
            onClick: renderCache[4] || (renderCache[4] = withModifiers(() => {}, ["stop"]))
          }, [createElementVNode("div", {
            class: "drawer-header"
          }, [renderCache[18] || (renderCache[18] = createElementVNode("h3", {
            class: "drawer-title"
          }, "用户详情", -1)), createElementVNode("button", {
            class: "drawer-close",
            onClick: onClick_3
          }, [...(renderCache[17] || (renderCache[17] = [createElementVNode("svg", {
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
          })], -1)]))])]), createElementVNode("div", detailSectionProps, [renderCache[26] || (renderCache[26] = createElementVNode("h4", {
            class: "section-title"
          }, "账号信息", -1)), createElementVNode("div", detailGridProps, [createElementVNode("div", detailItemProps, [renderCache[19] || (renderCache[19] = createElementVNode("span", {
            class: "detail-label"
          }, "用户ID", -1)), createElementVNode("span", detailValueProps, toDisplayString(user.value.userId), 1)]), createElementVNode("div", detailItemProps_2, [renderCache[20] || (renderCache[20] = createElementVNode("span", {
            class: "detail-label"
          }, "用户名", -1)), createElementVNode("span", detailValueProps_2, toDisplayString(user.value.username), 1)]), createElementVNode("div", detailItemProps_3, [renderCache[21] || (renderCache[21] = createElementVNode("span", {
            class: "detail-label"
          }, "昵称", -1)), createElementVNode("span", detailValueProps_3, toDisplayString(user.value.nickname), 1)]), createElementVNode("div", detailItemProps_4, [renderCache[22] || (renderCache[22] = createElementVNode("span", {
            class: "detail-label"
          }, "性别", -1)), createElementVNode("span", detailValueProps_4, toDisplayString(formatGender(user.value.gender)), 1)]), createElementVNode("div", detailItemProps_5, [renderCache[23] || (renderCache[23] = createElementVNode("span", {
            class: "detail-label"
          }, "状态", -1)), createElementVNode("span", {
            class: normalizeClass(["detail-value", {
              "status-disabled": user.value.status !== 1
            }])
          }, toDisplayString(checkCondition_2(user.value.status)), 3)]), createElementVNode("div", detailItemProps_6, [renderCache[24] || (renderCache[24] = createElementVNode("span", {
            class: "detail-label"
          }, "注册时间", -1)), createElementVNode("span", detailValueProps_5, toDisplayString(formatValue(user.value.userCreatedAt)), 1)]), user.value.signature ? (openBlock(), createElementBlock("div", detailItemProps_7, [renderCache[25] || (renderCache[25] = createElementVNode("span", {
            class: "detail-label"
          }, "个性签名", -1)), createElementVNode("span", detailValueProps_6, toDisplayString(user.value.signature), 1)])) : createCommentVNode("", !0)])]), createElementVNode("div", detailSectionProps_2, [createElementVNode("h4", sectionTitleProps, [renderCache[27] || (renderCache[27] = createTextVNode(" 校园网绑定 ", -1)), createElementVNode("span", {
            class: normalizeClass(["binding-status", {
              bound: user.value.hasCampusBinding
            }])
          }, toDisplayString(user.value.hasCampusBinding ? "已绑定" : "未绑定"), 3)]), user.value.hasCampusBinding ? (openBlock(), createElementBlock("div", detailGridProps_2, [createElementVNode("div", detailItemProps_8, [renderCache[28] || (renderCache[28] = createElementVNode("span", {
            class: "detail-label"
          }, "绑定ID", -1)), createElementVNode("span", detailValueProps_7, toDisplayString(user.value.campusBindingId), 1)]), createElementVNode("div", detailItemProps_9, [renderCache[29] || (renderCache[29] = createElementVNode("span", {
            class: "detail-label"
          }, "校园网账号", -1)), createElementVNode("span", detailValueProps_8, toDisplayString(user.value.campusAccount), 1)]), createElementVNode("div", detailItemProps_10, [renderCache[30] || (renderCache[30] = createElementVNode("span", {
            class: "detail-label"
          }, "真实姓名", -1)), createElementVNode("span", detailValueProps_9, toDisplayString(user.value.name), 1)]), createElementVNode("div", detailItemProps_11, [renderCache[31] || (renderCache[31] = createElementVNode("span", {
            class: "detail-label"
          }, "学号", -1)), createElementVNode("span", detailValueProps_10, toDisplayString(user.value.studentId || "-"), 1)]), createElementVNode("div", detailItemProps_12, [renderCache[32] || (renderCache[32] = createElementVNode("span", {
            class: "detail-label"
          }, "班级", -1)), createElementVNode("span", detailValueProps_11, toDisplayString(user.value.classAlias || "-"), 1)]), createElementVNode("div", detailItemProps_13, [renderCache[33] || (renderCache[33] = createElementVNode("span", {
            class: "detail-label"
          }, "手机号", -1)), createElementVNode("span", detailValueProps_12, toDisplayString(user.value.mobilePhone || "-"), 1)]), createElementVNode("div", detailItemProps_14, [renderCache[34] || (renderCache[34] = createElementVNode("span", {
            class: "detail-label"
          }, "校区", -1)), createElementVNode("span", detailValueProps_13, toDisplayString(user.value.address || "-"), 1)]), createElementVNode("div", detailItemProps_15, [renderCache[35] || (renderCache[35] = createElementVNode("span", {
            class: "detail-label"
          }, "绑定时间", -1)), createElementVNode("span", detailValueProps_14, toDisplayString(formatValue(user.value.campusBindingCreatedAt)), 1)]), createElementVNode("div", detailItemProps_16, [renderCache[36] || (renderCache[36] = createElementVNode("span", {
            class: "detail-label"
          }, "更新时间", -1)), createElementVNode("span", detailValueProps_15, toDisplayString(formatValue(user.value.campusBindingUpdatedAt)), 1)])])) : (openBlock(), createElementBlock("div", unboundNoticeProps, [...(renderCache[37] || (renderCache[37] = [createElementVNode("svg", {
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
          })], -1), createElementVNode("span", null, "该用户尚未绑定校园网账号", -1)]))]))])])) : createCommentVNode("", !0)]),
          _: 1
        })])) : createCommentVNode("", !0)]),
        _: 1
      })]));
    }
  }),
  Le = applyScopeId(Pe, [["__scopeId", "data-v-65760fb5"]]);

export { Le }
export default Le
</script>
