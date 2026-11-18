<script>
/**
 * MomentManagePage —— 逆向还原组件
 * 来源 chunk: MomentManagePage-ijWH0SJq.js
 * 路由: /admin/museum/moments   name=admin-museum-moments   层级=3   需登录=是
 * 职责: 瞬间管理
 * 说明: 保留原编译后的 render 函数（真实 Vue3 运行时 API 调用）。
 *       转写为 template 风险极高且无法保证与原始 DOM/动画 100% 一致，
 *       故按还原规范保留 render 并标注；setup 业务逻辑为原产物逐句还原。
 */
/*!
 * 页面模块：瞬间管理（MomentManagePage）
 * 路由：/admin/museum/moments   name=admin-museum-moments   层级=3   需登录=是
 * 功能：登录后的「瞬间管理」页面，承载该业务模块的视图与交互逻辑。
 * 来源：assets/MomentManagePage-ijWH0SJq.js    站点：https://xmyzstudent.com/    日期：2026-07-21
 */
/* 导入：应用入口模块 —— Vue 运行时渲染辅助 / 全局状态(useUserStore) / 路由(useRouter) / Toast(useToast) 等 */
import { defineComponent, useUserStore, ref, watch, computed, onMounted, useToast, useRouter, createElementBlock, createVNode, createElementVNode, createCommentVNode, createStaticVNode, withDirectives, vModelText, withKeys, normalizeClass, toDisplayString, Fragment, renderList, withModifiers, createTextVNode, unref, openBlock, nextTick, applyScopeId } from "@/shared/runtime";
/* 导入：本地模块 museum-BDeGDA-n（站点内功能模块） */
import { getAdminMuseumMoments as getAdminMuseumMoments, approveAdminMuseumMoments as approveAdminMuseumMoments, rejectAdminMuseumMoments as rejectAdminMuseumMoments, takedownAdminMuseumMoments as takedownAdminMuseumMoments, deleteAdminMuseumMoments as deleteAdminMuseumMoments, batchAdminMuseumMoments as batchAdminMuseumMoments } from "@/api/museum";
/* 导入：本地模块 museum（站点内功能模块） */
import { museumStatusLabel } from "@/api/const/museum";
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
  searchBarProps = {
    class: "search-bar"
  },
  searchInputWrapperProps = {
    class: "search-input-wrapper"
  },
  statusTabsProps = {
    class: "status-tabs"
  },
  batchActionsProps = {
    key: 0,
    class: "batch-actions"
  },
  selectAllProps = {
    class: "select-all"
  },
  checkedProps = ["checked"],
  batchBtnsProps = {
    class: "batch-btns"
  },
  disabledProps = ["disabled"],
  disabledProps_2 = ["disabled"],
  disabledProps_3 = ["disabled"],
  disabledProps_4 = ["disabled"],
  loadingContainerProps = {
    key: 1,
    class: "loading-container"
  },
  emptyContainerProps = {
    key: 0,
    class: "empty-container"
  },
  momentsListProps = {
    key: 1,
    class: "moments-list"
  },
  clickProps = ["onClick"],
  checkedchangeProps = ["checked", "onChange"],
  momentUserProps = {
    class: "moment-user"
  },
  userAvatarProps = {
    class: "user-avatar"
  },
  userInfoProps = {
    class: "user-info"
  },
  userNameProps = {
    class: "user-name"
  },
  anonymousBadgeProps = {
    key: 0,
    class: "anonymous-badge"
  },
  momentContentProps = {
    class: "moment-content"
  },
  contentTextProps = {
    class: "content-text"
  },
  contentImagesProps = {
    key: 0,
    class: "content-images"
  },
  srcProps = ["src"],
  moreImagesProps = {
    key: 0,
    class: "more-images"
  },
  momentMetaProps = {
    class: "moment-meta"
  },
  eventTagProps = {
    key: 0,
    class: "event-tag"
  },
  metaItemProps = {
    class: "meta-item"
  },
  metaItemProps_2 = {
    class: "meta-item"
  },
  metaTimeProps = {
    class: "meta-time"
  },
  momentActionsProps = {
    class: "moment-actions"
  },
  clickProps_2 = ["onClick"],
  clickProps_3 = ["onClick"],
  clickProps_4 = ["onClick"],
  clickProps_5 = ["onClick"],
  paginationProps = {
    key: 2,
    class: "pagination"
  },
  disabledProps_5 = ["disabled"],
  pageInfoProps = {
    class: "page-info"
  },
  disabledProps_6 = ["disabled"],
  modalContentProps = {
    class: "modal-content"
  },
  modalTitleProps = {
    class: "modal-title"
  },
  formGroupProps = {
    class: "form-group"
  },
  formLabelProps = {
    class: "form-label"
  },
  placeholderProps = ["placeholder"],
  modalActionsProps = {
    class: "modal-actions"
  },
  disabledProps_7 = ["disabled"],
  disabledProps_8 = ["disabled"],
  modalContentProps_2 = {
    class: "modal-content"
  },
  modalActionsProps_2 = {
    class: "modal-actions"
  },
  disabledProps_9 = ["disabled"],
  disabledProps_10 = ["disabled"],
  modalContentProps_3 = {
    class: "modal-content modal-lg"
  },
  detailUserProps = {
    class: "detail-user"
  },
  userAvatarProps_2 = {
    class: "user-avatar large"
  },
  userInfoProps_2 = {
    class: "user-info"
  },
  userNameProps_2 = {
    class: "user-name"
  },
  userUsernameProps = {
    key: 0,
    class: "user-username"
  },
  anonymousBadgeProps_2 = {
    key: 1,
    class: "anonymous-badge"
  },
  detailContentProps = {
    class: "detail-content"
  },
  detailImagesProps = {
    key: 0,
    class: "detail-images"
  },
  srcProps_2 = ["src"],
  detailMetaProps = {
    class: "detail-meta"
  },
  metaRowProps = {
    class: "meta-row"
  },
  metaValueProps = {
    class: "meta-value"
  },
  metaRowProps_2 = {
    class: "meta-row"
  },
  metaValueProps_2 = {
    class: "meta-value"
  },
  metaRowProps_3 = {
    key: 0,
    class: "meta-row"
  },
  metaValueProps_3 = {
    class: "meta-value"
  },
  metaRowProps_4 = {
    class: "meta-row"
  },
  metaValueProps_4 = {
    class: "meta-value"
  },
  metaRowProps_5 = {
    class: "meta-row"
  },
  metaValueProps_5 = {
    class: "meta-value"
  },
  detailActionsProps = {
    class: "detail-actions"
  },
  es = defineComponent({
    __name: "MomentManagePage",
    setup(event) {
      const useRouter1 = useRouter(),
        useUserStore1 = useUserStore(),
        useToast1 = useToast(),
        isNumValue = ref(!0),
        list_2 = ref([]),
        total_2 = ref(0),
        page_2 = ref(1),
        pageSize = ref(20),
        refVal6 = ref("all"),
        refVal7 = ref(""),
        list = ["all", 0, 1, 2, 3],
        refVal8 = ref(""),
        isNumValue_2 = ref(!1);
      watch(refVal6, (watchSource, extra) => {
        if (extra === void 0) return;
        const matchedIndex = list.indexOf(extra),
          matchedIndex_2 = list.indexOf(watchSource);
        refVal8.value = matchedIndex_2 > matchedIndex ? "left" : "right", isNumValue_2.value = !0, page_2.value = 1, helperFn0(), nextTick(() => {
          setTimeout(() => {
            isNumValue_2.value = !1, refVal8.value = "";
          }, 300);
        });
      });
      const isNumValue_3 = ref(!1),
        refVal11 = ref(null),
        disabledFilter = ref(!1),
        isNumValue_5 = ref(!1),
        refVal14 = ref(null),
        refVal15 = ref(""),
        disabledFilter_2 = ref(!1),
        refVal17 = ref("reject"),
        isNumValue_7 = ref(!1),
        user = ref(null),
        idsFilter = ref([]),
        computedState = computed(() => list_2.value.length === 0 ? !1 : list_2.value.every(item => idsFilter.value.includes(item.id))),
        computedState_2 = computed(() => Math.ceil(total_2.value / pageSize.value));
      async function helperFn0() {
        isNumValue.value = !0;
        try {
          const obj = {
            page: page_2.value,
            size: pageSize.value
          };
          refVal6.value !== "all" && (obj.status = refVal6.value), refVal7.value.trim() && (obj.keyword = refVal7.value.trim());
          const adminMuseumMomentsResponse = await getAdminMuseumMoments(obj);
          list_2.value = adminMuseumMomentsResponse.list, total_2.value = adminMuseumMomentsResponse.total, idsFilter.value = [];
        } catch {
          useToast1.error("获取瞬间列表失败");
        } finally {
          isNumValue.value = !1;
        }
      }
      function onClick_2() {
        page_2.value = 1, helperFn0();
      }
      function helperFn2(input_3) {
        input_3 < 1 || input_3 > computedState_2.value || (page_2.value = input_3, helperFn0());
      }
      async function helperFn3(event_2, extra_2) {
        extra_2?.stopPropagation();
        try {
          await approveAdminMuseumMoments(event_2.id), useToast1.success("已通过审核"), helperFn0();
        } catch {
          useToast1.error("操作失败");
        }
      }
      function helperFn4(event_3, extra_3, param2) {
        param2?.stopPropagation(), refVal14.value = event_3, refVal17.value = extra_3, refVal15.value = "", isNumValue_5.value = !0;
      }
      async function onClick_3() {
        if (refVal14.value) {
          if (!refVal15.value.trim()) {
            useToast1.error("请输入原因");
            return;
          }
          disabledFilter_2.value = !0;
          try {
            refVal17.value === "reject" ? (await rejectAdminMuseumMoments(refVal14.value.id, {
              reason: refVal15.value.trim()
            }), useToast1.success("已拒绝")) : (await takedownAdminMuseumMoments(refVal14.value.id, {
              reason: refVal15.value.trim()
            }), useToast1.success("已下架")), isNumValue_5.value = !1, refVal14.value = null, helperFn0();
          } catch {
            useToast1.error("操作失败");
          } finally {
            disabledFilter_2.value = !1;
          }
        }
      }
      function onClick_4() {
        isNumValue_5.value = !1, refVal14.value = null, refVal15.value = "";
      }
      function helperFn7(event_4, extra_4) {
        extra_4?.stopPropagation(), refVal11.value = event_4, isNumValue_3.value = !0;
      }
      async function onClick_5() {
        if (refVal11.value) {
          disabledFilter.value = !0;
          try {
            await deleteAdminMuseumMoments(refVal11.value.id), useToast1.success("删除成功"), isNumValue_3.value = !1, refVal11.value = null, helperFn0();
          } catch {
            useToast1.error("删除失败");
          } finally {
            disabledFilter.value = !1;
          }
        }
      }
      function onClick_6() {
        isNumValue_3.value = !1, refVal11.value = null;
      }
      function helperFn10(input_7) {
        user.value = input_7, isNumValue_7.value = !0;
      }
      function onClick_7() {
        isNumValue_7.value = !1, user.value = null;
      }
      function helperFn12(input_8) {
        const matchedIndex_3 = idsFilter.value.indexOf(input_8);
        matchedIndex_3 === -1 ? idsFilter.value.push(input_8) : idsFilter.value.splice(matchedIndex_3, 1);
      }
      function onChange_2() {
        computedState.value ? idsFilter.value = [] : idsFilter.value = list_2.value.map(item_2 => item_2.id);
      }
      async function helperFn14(action_2) {
        if (idsFilter.value.length === 0) {
          useToast1.error("请先选择要操作的瞬间");
          return;
        }
        const obj = {
          approve: "通过",
          reject: "拒绝",
          takedown: "下架",
          delete: "删除"
        };
        try {
          await batchAdminMuseumMoments({
            ids: idsFilter.value,
            action: action_2
          }), useToast1.success(`批量${obj[action_2]}成功`), helperFn0();
        } catch {
          useToast1.error(`批量${obj[action_2]}失败`);
        }
      }
      function formatValue(input_10) {
        return new Date(input_10).toLocaleString("zh-CN", {
          year: "numeric",
          month: "2-digit",
          day: "2-digit",
          hour: "2-digit",
          minute: "2-digit"
        });
      }
      function helperFn16(input_11) {
        return new Date(input_11).toLocaleDateString("zh-CN", {
          year: "numeric",
          month: "2-digit",
          day: "2-digit"
        });
      }
      return onMounted(() => {
        if (!useUserStore1.isLoggedIn || !useUserStore1.canManageMuseum) {
          useToast1.error("无权访问此页面"), useRouter1.push("/");
          return;
        }
        helperFn0();
      }), /* 渲染函数：构建组件模板 DOM 结构 */(renderContext, renderCache) => (openBlock(), createElementBlock("div", pageContainerProps, [createVNode(PageHeader, {
        "back-to": "/admin/museum"
      }), createElementVNode("main", pageContentProps, [createElementVNode("div", contentContainerProps, [createElementVNode("div", breadcrumbWrapperProps, [createVNode(PageBreadcrumb)]), renderCache[25] || (renderCache[25] = createStaticVNode('<div class="page-header-section" data-v-00cb84c2><div class="header-main" data-v-00cb84c2><div class="header-text" data-v-00cb84c2><h1 class="page-title" data-v-00cb84c2>瞬间管理</h1><p class="page-subtitle" data-v-00cb84c2>审核和管理用户投稿的瞬间</p></div></div></div>', 1)), createElementVNode("div", searchBarProps, [createElementVNode("div", searchInputWrapperProps, [renderCache[18] || (renderCache[18] = createElementVNode("svg", {
        class: "search-icon",
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        "stroke-width": "2"
      }, [createElementVNode("circle", {
        cx: "11",
        cy: "11",
        r: "8"
      }), createElementVNode("path", {
        d: "M21 21l-4.35-4.35"
      })], -1)), withDirectives(createElementVNode("input", {
        "onUpdate:modelValue": renderCache[0] || (renderCache[0] = input_12 => refVal7.value = input_12),
        type: "text",
        class: "search-input",
        placeholder: "搜索瞬间内容...",
        onKeyup: withKeys(onClick_2, ["enter"])
      }, null, 544), [[vModelText, refVal7.value]])]), createElementVNode("button", {
        class: "search-btn",
        onClick: onClick_2
      }, "搜索")]), createElementVNode("div", statusTabsProps, [createElementVNode("button", {
        class: normalizeClass(["status-tab", {
          active: refVal6.value === "all"
        }]),
        onClick: renderCache[1] || (renderCache[1] = input_13 => refVal6.value = "all")
      }, " 全部 ", 2), createElementVNode("button", {
        class: normalizeClass(["status-tab", {
          active: refVal6.value === 0
        }]),
        onClick: renderCache[2] || (renderCache[2] = input_14 => refVal6.value = 0)
      }, " 待审核 ", 2), createElementVNode("button", {
        class: normalizeClass(["status-tab", {
          active: refVal6.value === 1
        }]),
        onClick: renderCache[3] || (renderCache[3] = input_15 => refVal6.value = 1)
      }, " 已发布 ", 2), createElementVNode("button", {
        class: normalizeClass(["status-tab", {
          active: refVal6.value === 2
        }]),
        onClick: renderCache[4] || (renderCache[4] = input_16 => refVal6.value = 2)
      }, " 已拒绝 ", 2), createElementVNode("button", {
        class: normalizeClass(["status-tab", {
          active: refVal6.value === 3
        }]),
        onClick: renderCache[5] || (renderCache[5] = input_17 => refVal6.value = 3)
      }, " 已下架 ", 2)]), list_2.value.length > 0 ? (openBlock(), createElementBlock("div", batchActionsProps, [createElementVNode("label", selectAllProps, [createElementVNode("input", {
        type: "checkbox",
        checked: computedState.value,
        onChange: onChange_2
      }, null, 40, checkedProps), renderCache[19] || (renderCache[19] = createElementVNode("span", null, "全选", -1))]), createElementVNode("div", batchBtnsProps, [refVal6.value === 0 || refVal6.value === "all" ? (openBlock(), createElementBlock("button", {
        key: 0,
        class: "batch-btn approve",
        disabled: idsFilter.value.length === 0,
        onClick: renderCache[6] || (renderCache[6] = input_18 => helperFn14("approve"))
      }, " 批量通过 ", 8, disabledProps)) : createCommentVNode("", !0), refVal6.value === 0 || refVal6.value === "all" ? (openBlock(), createElementBlock("button", {
        key: 1,
        class: "batch-btn reject",
        disabled: idsFilter.value.length === 0,
        onClick: renderCache[7] || (renderCache[7] = input_19 => helperFn14("reject"))
      }, " 批量拒绝 ", 8, disabledProps_2)) : createCommentVNode("", !0), refVal6.value === 1 || refVal6.value === "all" ? (openBlock(), createElementBlock("button", {
        key: 2,
        class: "batch-btn takedown",
        disabled: idsFilter.value.length === 0,
        onClick: renderCache[8] || (renderCache[8] = input_20 => helperFn14("takedown"))
      }, " 批量下架 ", 8, disabledProps_3)) : createCommentVNode("", !0), createElementVNode("button", {
        class: "batch-btn delete",
        disabled: idsFilter.value.length === 0,
        onClick: renderCache[9] || (renderCache[9] = input_21 => helperFn14("delete"))
      }, " 批量删除 ", 8, disabledProps_4)])])) : createCommentVNode("", !0), isNumValue.value ? (openBlock(), createElementBlock("div", loadingContainerProps, [...(renderCache[20] || (renderCache[20] = [createElementVNode("div", {
        class: "loading-spinner"
      }, null, -1), createElementVNode("p", null, "加载中...", -1)]))])) : (openBlock(), createElementBlock("div", {
        key: 2,
        class: normalizeClass(["content-slide-wrapper", {
          "slide-left": isNumValue_2.value && refVal8.value === "left",
          "slide-right": isNumValue_2.value && refVal8.value === "right"
        }])
      }, [list_2.value.length === 0 ? (openBlock(), createElementBlock("div", emptyContainerProps, [renderCache[21] || (renderCache[21] = createElementVNode("div", {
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
      }), createElementVNode("polyline", {
        points: "12 6 12 12 16 14"
      })])], -1)), createElementVNode("h2", null, toDisplayString(refVal6.value === "all" ? "暂无瞬间" : "暂无相关瞬间"), 1), createElementVNode("p", null, toDisplayString(refVal6.value === "all" ? "还没有用户投稿瞬间" : "没有找到该状态的瞬间"), 1)])) : (openBlock(), createElementBlock("div", momentsListProps, [(openBlock(!0), createElementBlock(Fragment, null, renderList(list_2.value, user_2 => (openBlock(), createElementBlock("div", {
        key: user_2.id,
        class: "moment-card",
        onClick: input_22 => helperFn10(user_2)
      }, [createElementVNode("div", {
        class: "moment-checkbox",
        onClick: renderCache[10] || (renderCache[10] = withModifiers(() => {}, ["stop"]))
      }, [createElementVNode("input", {
        type: "checkbox",
        checked: idsFilter.value.includes(user_2.id),
        onChange: item_3 => helperFn12(user_2.id)
      }, null, 40, checkedchangeProps)]), createElementVNode("div", momentUserProps, [createElementVNode("div", userAvatarProps, toDisplayString(user_2.isAnonymous ? "匿" : user_2.nickname?.charAt(0) || user_2.username.charAt(0)), 1), createElementVNode("div", userInfoProps, [createElementVNode("span", userNameProps, toDisplayString(user_2.isAnonymous ? "匿名用户" : user_2.nickname || user_2.username), 1), user_2.isAnonymous ? (openBlock(), createElementBlock("span", anonymousBadgeProps, "匿名")) : createCommentVNode("", !0)])]), createElementVNode("div", momentContentProps, [createElementVNode("p", contentTextProps, toDisplayString(user_2.content), 1), user_2.images && user_2.images.length > 0 ? (openBlock(), createElementBlock("div", contentImagesProps, [(openBlock(!0), createElementBlock(Fragment, null, renderList(user_2.images.slice(0, 3), (listItem, renderCache_2) => (openBlock(), createElementBlock("img", {
        key: renderCache_2,
        src: listItem,
        class: "content-image"
      }, null, 8, srcProps))), 128)), user_2.images.length > 3 ? (openBlock(), createElementBlock("div", moreImagesProps, " +" + toDisplayString(user_2.images.length - 3), 1)) : createCommentVNode("", !0)])) : createCommentVNode("", !0)]), createElementVNode("div", momentMetaProps, [createElementVNode("span", {
        class: normalizeClass(["status-badge", unref(museumStatusLabel)(user_2.status).class])
      }, toDisplayString(unref(museumStatusLabel)(user_2.status).label), 3), user_2.eventTitle ? (openBlock(), createElementBlock("span", eventTagProps, toDisplayString(user_2.eventTitle), 1)) : createCommentVNode("", !0), createElementVNode("span", metaItemProps, [renderCache[22] || (renderCache[22] = createElementVNode("svg", {
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        "stroke-width": "2"
      }, [createElementVNode("path", {
        d: "M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"
      })], -1)), createTextVNode(" " + toDisplayString(user_2.likeCount), 1)]), createElementVNode("span", metaItemProps_2, [renderCache[23] || (renderCache[23] = createElementVNode("svg", {
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        "stroke-width": "2"
      }, [createElementVNode("path", {
        d: "M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"
      })], -1)), createTextVNode(" " + toDisplayString(user_2.commentCount), 1)]), createElementVNode("span", metaTimeProps, toDisplayString(helperFn16(user_2.createdAt)), 1)]), createElementVNode("div", momentActionsProps, [user_2.status === 0 ? (openBlock(), createElementBlock("button", {
        key: 0,
        class: "action-btn approve",
        onClick: input_24 => helperFn3(user_2, input_24)
      }, " 通过 ", 8, clickProps_2)) : createCommentVNode("", !0), user_2.status === 0 ? (openBlock(), createElementBlock("button", {
        key: 1,
        class: "action-btn reject",
        onClick: input_25 => helperFn4(user_2, "reject", input_25)
      }, " 拒绝 ", 8, clickProps_3)) : createCommentVNode("", !0), user_2.status === 1 ? (openBlock(), createElementBlock("button", {
        key: 2,
        class: "action-btn takedown",
        onClick: input_26 => helperFn4(user_2, "takedown", input_26)
      }, " 下架 ", 8, clickProps_4)) : createCommentVNode("", !0), createElementVNode("button", {
        class: "action-btn delete",
        onClick: input_27 => helperFn7(user_2, input_27)
      }, " 删除 ", 8, clickProps_5), renderCache[24] || (renderCache[24] = createElementVNode("div", {
        class: "arrow-icon"
      }, [createElementVNode("svg", {
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        "stroke-width": "2"
      }, [createElementVNode("polyline", {
        points: "9 18 15 12 9 6"
      })])], -1))])], 8, clickProps))), 128))])), computedState_2.value > 1 ? (openBlock(), createElementBlock("div", paginationProps, [createElementVNode("button", {
        class: "page-btn",
        disabled: page_2.value === 1,
        onClick: renderCache[11] || (renderCache[11] = input_28 => helperFn2(page_2.value - 1))
      }, " 上一页 ", 8, disabledProps_5), createElementVNode("span", pageInfoProps, toDisplayString(page_2.value) + " / " + toDisplayString(computedState_2.value), 1), createElementVNode("button", {
        class: "page-btn",
        disabled: page_2.value === computedState_2.value,
        onClick: renderCache[12] || (renderCache[12] = input_29 => helperFn2(page_2.value + 1))
      }, " 下一页 ", 8, disabledProps_6)])) : createCommentVNode("", !0)], 2))])]), createVNode(PageFooter), isNumValue_5.value ? (openBlock(), createElementBlock("div", {
        key: 0,
        class: "modal-overlay",
        onClick: withModifiers(onClick_4, ["self"])
      }, [createElementVNode("div", modalContentProps, [createElementVNode("h3", modalTitleProps, toDisplayString(refVal17.value === "reject" ? "拒绝审核" : "下架瞬间"), 1), createElementVNode("div", formGroupProps, [createElementVNode("label", formLabelProps, [createTextVNode(toDisplayString(refVal17.value === "reject" ? "拒绝原因" : "下架原因") + " ", 1), renderCache[26] || (renderCache[26] = createElementVNode("span", {
        class: "required"
      }, "*", -1))]), withDirectives(createElementVNode("textarea", {
        "onUpdate:modelValue": renderCache[13] || (renderCache[13] = input_30 => refVal15.value = input_30),
        class: "form-textarea",
        placeholder: refVal17.value === "reject" ? "请输入拒绝原因" : "请输入下架原因",
        rows: "3"
      }, null, 8, placeholderProps), [[vModelText, refVal15.value]])]), createElementVNode("div", modalActionsProps, [createElementVNode("button", {
        class: "modal-btn cancel",
        onClick: onClick_4,
        disabled: disabledFilter_2.value
      }, " 取消 ", 8, disabledProps_7), createElementVNode("button", {
        class: "modal-btn confirm danger",
        onClick: onClick_3,
        disabled: disabledFilter_2.value
      }, toDisplayString(disabledFilter_2.value ? "处理中..." : "确认"), 9, disabledProps_8)])])])) : createCommentVNode("", !0), isNumValue_3.value ? (openBlock(), createElementBlock("div", {
        key: 1,
        class: "modal-overlay",
        onClick: withModifiers(onClick_6, ["self"])
      }, [createElementVNode("div", modalContentProps_2, [renderCache[27] || (renderCache[27] = createElementVNode("h3", {
        class: "modal-title"
      }, "确认删除", -1)), renderCache[28] || (renderCache[28] = createElementVNode("p", {
        class: "modal-desc"
      }, " 确定要删除这条瞬间吗？此操作不可撤销。 ", -1)), createElementVNode("div", modalActionsProps_2, [createElementVNode("button", {
        class: "modal-btn cancel",
        onClick: onClick_6,
        disabled: disabledFilter.value
      }, " 取消 ", 8, disabledProps_9), createElementVNode("button", {
        class: "modal-btn confirm danger",
        onClick: onClick_5,
        disabled: disabledFilter.value
      }, toDisplayString(disabledFilter.value ? "删除中..." : "确认删除"), 9, disabledProps_10)])])])) : createCommentVNode("", !0), isNumValue_7.value && user.value ? (openBlock(), createElementBlock("div", {
        key: 2,
        class: "modal-overlay",
        onClick: withModifiers(onClick_7, ["self"])
      }, [createElementVNode("div", modalContentProps_3, [renderCache[34] || (renderCache[34] = createElementVNode("h3", {
        class: "modal-title"
      }, "瞬间详情", -1)), createElementVNode("div", detailUserProps, [createElementVNode("div", userAvatarProps_2, toDisplayString(user.value.isAnonymous ? "匿" : user.value.nickname?.charAt(0) || user.value.username.charAt(0)), 1), createElementVNode("div", userInfoProps_2, [createElementVNode("span", userNameProps_2, toDisplayString(user.value.isAnonymous ? "匿名用户" : user.value.nickname || user.value.username), 1), user.value.isAnonymous ? createCommentVNode("", !0) : (openBlock(), createElementBlock("span", userUsernameProps, "@" + toDisplayString(user.value.username), 1)), user.value.isAnonymous ? (openBlock(), createElementBlock("span", anonymousBadgeProps_2, "匿名投稿")) : createCommentVNode("", !0)]), createElementVNode("span", {
        class: normalizeClass(["status-badge", unref(museumStatusLabel)(user.value.status).class])
      }, toDisplayString(unref(museumStatusLabel)(user.value.status).label), 3)]), createElementVNode("div", detailContentProps, [createElementVNode("p", null, toDisplayString(user.value.content), 1)]), user.value.images && user.value.images.length > 0 ? (openBlock(), createElementBlock("div", detailImagesProps, [(openBlock(!0), createElementBlock(Fragment, null, renderList(user.value.images, (listItem_2, renderCache_3) => (openBlock(), createElementBlock("img", {
        key: renderCache_3,
        src: listItem_2,
        class: "detail-image"
      }, null, 8, srcProps_2))), 128))])) : createCommentVNode("", !0), createElementVNode("div", detailMetaProps, [createElementVNode("div", metaRowProps, [renderCache[29] || (renderCache[29] = createElementVNode("span", {
        class: "meta-label"
      }, "瞬间时间：", -1)), createElementVNode("span", metaValueProps, toDisplayString(formatValue(user.value.momentTime)), 1)]), createElementVNode("div", metaRowProps_2, [renderCache[30] || (renderCache[30] = createElementVNode("span", {
        class: "meta-label"
      }, "投稿时间：", -1)), createElementVNode("span", metaValueProps_2, toDisplayString(formatValue(user.value.createdAt)), 1)]), user.value.eventTitle ? (openBlock(), createElementBlock("div", metaRowProps_3, [renderCache[31] || (renderCache[31] = createElementVNode("span", {
        class: "meta-label"
      }, "关联活动：", -1)), createElementVNode("span", metaValueProps_3, toDisplayString(user.value.eventTitle), 1)])) : createCommentVNode("", !0), createElementVNode("div", metaRowProps_4, [renderCache[32] || (renderCache[32] = createElementVNode("span", {
        class: "meta-label"
      }, "点赞数：", -1)), createElementVNode("span", metaValueProps_4, toDisplayString(user.value.likeCount), 1)]), createElementVNode("div", metaRowProps_5, [renderCache[33] || (renderCache[33] = createElementVNode("span", {
        class: "meta-label"
      }, "评论数：", -1)), createElementVNode("span", metaValueProps_5, toDisplayString(user.value.commentCount), 1)])]), createElementVNode("div", detailActionsProps, [user.value.status === 0 ? (openBlock(), createElementBlock("button", {
        key: 0,
        class: "action-btn approve",
        onClick: renderCache[14] || (renderCache[14] = input_31 => {
          helperFn3(user.value), onClick_7();
        })
      }, " 通过审核 ")) : createCommentVNode("", !0), user.value.status === 0 ? (openBlock(), createElementBlock("button", {
        key: 1,
        class: "action-btn reject",
        onClick: renderCache[15] || (renderCache[15] = input_32 => {
          onClick_7(), helperFn4(user.value, "reject");
        })
      }, " 拒绝 ")) : createCommentVNode("", !0), user.value.status === 1 ? (openBlock(), createElementBlock("button", {
        key: 2,
        class: "action-btn takedown",
        onClick: renderCache[16] || (renderCache[16] = input_33 => {
          onClick_7(), helperFn4(user.value, "takedown");
        })
      }, " 下架 ")) : createCommentVNode("", !0), createElementVNode("button", {
        class: "action-btn delete",
        onClick: renderCache[17] || (renderCache[17] = input_34 => {
          onClick_7(), helperFn7(user.value);
        })
      }, " 删除 "), createElementVNode("button", {
        class: "modal-btn cancel",
        onClick: onClick_7
      }, " 关闭 ")])])])) : createCommentVNode("", !0)]));
    }
  }),
  us = applyScopeId(es, [["__scopeId", "data-v-00cb84c2"]]);

export { us }
export default us
</script>
