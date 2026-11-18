<script>
/**
 * RatingDetailPage —— 逆向还原组件
 * 来源 chunk: RatingDetailPage-zkU8rz6t.js
 * 路由: /community/item/:itemId   name=community-item   层级=4   需登录=否
 * 职责: 评分详情
 * 说明: 保留原编译后的 render 函数（真实 Vue3 运行时 API 调用）。
 *       转写为 template 风险极高且无法保证与原始 DOM/动画 100% 一致，
 *       故按还原规范保留 render 并标注；setup 业务逻辑为原产物逐句还原。
 */
/*!
 * 页面模块：评分详情（RatingDetailPage）
 * 路由：/community/item/:itemId   name=community-item   层级=4   需登录=否
 * 功能：公开的「评分详情」页面，承载该业务模块的视图与交互逻辑。
 * 来源：assets/RatingDetailPage-zkU8rz6t.js    站点：https://xmyzstudent.com/    日期：2026-07-21
 */
/* 导入：应用入口模块 —— Vue 运行时渲染辅助 / 全局状态(useUserStore) / 路由(useRouter) / Toast(useToast) 等 */
import { defineComponent, ref, watch, onMounted, onUnmounted, createBlock, Teleport, createVNode, withCtx, Transition, createElementVNode, createElementBlock, createCommentVNode, resolveComponentLoose, normalizeClass, Fragment, createTextVNode, toDisplayString, withModifiers, openBlock, nextTick, getUserProfile, applyScopeId, useUserStore, useRoute, computed, useAppProvider, useRouter, createStaticVNode, renderList, withDirectives, vModelText, withKeys, unref, useToast, getUserAvatar, resolveComponent } from "@/shared/runtime";
/* 导入：通用组件 —— 评分控件组件（星级/评分） */
import { getRatingCommunityContributionsHistory as getRatingCommunityContributionsHistory, uploadFiles as uploadFiles, createRatingCommunityComments as createRatingCommunityComments, getRatingCommunityRatingItemsById as getRatingCommunityRatingItemsById, createRatingCommunityRatings as createRatingCommunityRatings, createRatingCommunityLikes as createRatingCommunityLikes, deleteRatingCommunityComments as deleteRatingCommunityComments } from "@/api/rating";
/* 导入：通用组件 —— 页面公共头部组件 */
import { PageHeader } from "@/components/PageHeader.vue";
/* 导入：本地模块 FeedbackDrawer（站点内功能模块） */
import { scopedStyle_zb0 as scopedStyle_zb0 } from "@/components/FeedbackDrawer.vue";
const popoverLoadingProps = {
    key: 0,
    class: "popover-loading"
  },
  popoverErrorProps = {
    key: 1,
    class: "popover-error"
  },
  popoverHeaderProps = {
    class: "popover-header"
  },
  srcProps = ["src"],
  popoverUserInfoProps = {
    class: "popover-user-info"
  },
  popoverNicknameProps = {
    class: "popover-nickname"
  },
  popoverMetaProps = {
    class: "popover-meta"
  },
  popoverGenderProps = {
    class: "popover-gender"
  },
  popoverJoinProps = {
    class: "popover-join"
  },
  popoverSignatureProps = {
    key: 0,
    class: "popover-signature"
  },
  popoverSectionProps = {
    key: 1,
    class: "popover-section"
  },
  popoverSectionContentProps = {
    class: "popover-section-content"
  },
  popoverSectionLabelProps = {
    class: "popover-section-label"
  },
  popoverSectionValueProps = {
    class: "popover-section-value"
  },
  popoverStatsProps = {
    key: 2,
    class: "popover-stats"
  },
  statItemProps = {
    class: "stat-item"
  },
  as = {
    class: "stat-value"
  },
  statItemProps_2 = {
    class: "stat-item"
  },
  statValueProps = {
    class: "stat-value"
  },
  statItemProps_3 = {
    class: "stat-item"
  },
  statValueProps_2 = {
    class: "stat-value"
  },
  popoverContributionProps = {
    key: 3,
    class: "popover-contribution"
  },
  ds = defineComponent({
    __name: "UserProfilePopover",
    props: {
      userId: {},
      triggerElement: {}
    },
    emits: ["close"],
    setup(event, {
      emit: event_2
    }) {
      const localValue = event,
        localValue_2 = event_2,
        loading = ref(!0),
        userProfile = ref(null),
        loadError = ref(!1),
        popoverEl = ref(null),
        placementTop = ref(!1),
        arrowOffset = ref(0),
        popoverStyle = ref({
          top: "0px",
          left: "0px",
          transformOrigin: "top left"
        });
      function formatGender(input_3) {
        switch (input_3) {
          case 1:
            return "男";
          case 2:
            return "女";
          default:
            return "保密";
        }
      }
      async function loadData() {
        loading.value = !0, loadError.value = !1;
        try {
          const userProfileResponse = await getUserProfile(localValue.userId);
          userProfileResponse.data.code === 200 ? userProfileResponse.value = userProfileResponse.data.data : loadError.value = !0;
        } catch {
          loadError.value = !0;
        } finally {
          loading.value = !1;
        }
      }
      function updatePopoverPosition() {
        if (!localValue.triggerElement || !popoverEl.value) return;
        const refVal4Value = popoverEl.value,
          boundingClientRect = localValue.triggerElement.getBoundingClientRect(),
          windowInnerWidth = window.innerWidth,
          windowInnerHeight = window.innerHeight,
          popoverWidth = windowInnerWidth < 768 ? 240 : 280,
          popoverHeight = refVal4Value.offsetHeight || 300,
          num = 12;
        let popoverTop = boundingClientRect.bottom + num,
          popoverLeft = boundingClientRect.left + boundingClientRect.width / 2 - popoverWidth / 2,
          text = "top center";
        placementTop.value = !1, popoverLeft + popoverWidth > windowInnerWidth - 16 && (popoverLeft = windowInnerWidth - popoverWidth - 16, text = "top right"), popoverLeft < 16 && (popoverLeft = 16, text = "top left"), popoverTop + popoverHeight > windowInnerHeight - 16 && (popoverTop = boundingClientRect.top - popoverHeight - num, text = text.replace("top", "bottom"), placementTop.value = !0);
        const anchorCenterX = boundingClientRect.left + boundingClientRect.width / 2;
        arrowOffset.value = Math.max(16, Math.min(anchorCenterX - popoverLeft, popoverWidth - 16)), popoverStyle.value = {
          top: `${popoverTop}px`,
          left: `${popoverLeft}px`,
          transformOrigin: text
        };
      }
      function handleClick(target_2) {
        popoverEl.value && !popoverEl.value.contains(target_2.target) && localValue_2("close");
      }
      return watch(() => localValue.userId, () => {
        loadData();
      }, {
        immediate: !0
      }), watch(() => localValue.triggerElement, () => {
        nextTick(updatePopoverPosition);
      }, {
        immediate: !0
      }), onMounted(() => {
        document.addEventListener("click", handleClick, !0), window.addEventListener("resize", updatePopoverPosition), window.addEventListener("scroll", updatePopoverPosition, !0);
      }), onUnmounted(() => {
        document.removeEventListener("click", handleClick, !0), window.removeEventListener("resize", updatePopoverPosition), window.removeEventListener("scroll", updatePopoverPosition, !0);
      }), /* 渲染函数：构建组件模板 DOM 结构 */(renderContext, renderCache) => (openBlock(), createBlock(Teleport, {
        to: "body"
      }, [createVNode(Transition, {
        name: "popover"
      }, {
        default: withCtx(() => [createElementVNode("div", {
          ref_key: "popoverRef",
          ref: popoverEl,
          class: normalizeClass(["user-popover", {
            "is-above": placementTop.value
          }]),
          style: resolveComponentLoose(popoverStyle.value),
          onClick: renderCache[0] || (renderCache[0] = withModifiers(() => {}, ["stop"]))
        }, [createElementVNode("div", {
          class: "popover-arrow",
          style: resolveComponentLoose({
            left: `${arrowOffset.value}px`
          })
        }, null, 4), loading.value ? (openBlock(), createElementBlock("div", popoverLoadingProps, [...(renderCache[1] || (renderCache[1] = [createElementVNode("div", {
          class: "loading-spinner"
        }, null, -1), createElementVNode("span", null, "加载中...", -1)]))])) : loadError.value ? (openBlock(), createElementBlock("div", popoverErrorProps, [...(renderCache[2] || (renderCache[2] = [createElementVNode("span", null, "加载失败", -1)]))])) : userProfile.value ? (openBlock(), createElementBlock(Fragment, {
          key: 2
        }, [createElementVNode("div", popoverHeaderProps, [createElementVNode("div", {
          class: normalizeClass(["popover-avatar", {
            "has-avatar": userProfile.value.hasAvatar
          }])
        }, [userProfile.value.hasAvatar && userProfile.value.avatarUrl ? (openBlock(), createElementBlock("img", {
          key: 0,
          src: userProfile.value.avatarUrl,
          alt: ""
        }, null, 8, srcProps)) : (openBlock(), createElementBlock(Fragment, {
          key: 1
        }, [createTextVNode(toDisplayString(userProfile.value.nickname.charAt(0)), 1)], 64))], 2), createElementVNode("div", popoverUserInfoProps, [createElementVNode("div", popoverNicknameProps, toDisplayString(userProfile.value.nickname), 1), createElementVNode("div", popoverMetaProps, [createElementVNode("span", popoverGenderProps, toDisplayString(formatGender(userProfile.value.gender)), 1), createElementVNode("span", popoverJoinProps, toDisplayString(userProfile.value.joinDate) + " 加入", 1)])])]), userProfile.value.signature ? (openBlock(), createElementBlock("div", popoverSignatureProps, toDisplayString(userProfile.value.signature), 1)) : createCommentVNode("", !0), userProfile.value.showCampusBinding && userProfile.value.hasCampusBinding ? (openBlock(), createElementBlock("div", popoverSectionProps, [renderCache[3] || (renderCache[3] = createElementVNode("div", {
          class: "popover-section-icon campus"
        }, [createElementVNode("svg", {
          viewBox: "0 0 24 24",
          fill: "none",
          stroke: "currentColor",
          "stroke-width": "2"
        }, [createElementVNode("path", {
          d: "M22 10v6M2 10l10-5 10 5-10 5z"
        }), createElementVNode("path", {
          d: "M6 12v5c3 3 9 3 12 0v-5"
        })])], -1)), createElementVNode("div", popoverSectionContentProps, [createElementVNode("span", popoverSectionLabelProps, toDisplayString(userProfile.value.campusName), 1), createElementVNode("span", popoverSectionValueProps, toDisplayString(userProfile.value.classAlias), 1)])])) : createCommentVNode("", !0), userProfile.value.showStatistics ? (openBlock(), createElementBlock("div", popoverStatsProps, [createElementVNode("div", statItemProps, [createElementVNode("span", as, toDisplayString(userProfile.value.ratingCount ?? 0), 1), renderCache[4] || (renderCache[4] = createElementVNode("span", {
          class: "stat-label"
        }, "评分", -1))]), createElementVNode("div", statItemProps_2, [createElementVNode("span", statValueProps, toDisplayString(userProfile.value.commentCount ?? 0), 1), renderCache[5] || (renderCache[5] = createElementVNode("span", {
          class: "stat-label"
        }, "评论", -1))]), createElementVNode("div", statItemProps_3, [createElementVNode("span", statValueProps_2, toDisplayString(userProfile.value.likeCount ?? 0), 1), renderCache[6] || (renderCache[6] = createElementVNode("span", {
          class: "stat-label"
        }, "获赞", -1))])])) : createCommentVNode("", !0), userProfile.value.showContributions ? (openBlock(), createElementBlock("div", popoverContributionProps, [renderCache[7] || (renderCache[7] = createElementVNode("svg", {
          viewBox: "0 0 24 24",
          fill: "none",
          stroke: "currentColor",
          "stroke-width": "2"
        }, [createElementVNode("polygon", {
          points: "12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"
        })], -1)), createElementVNode("span", null, "贡献 " + toDisplayString(userProfile.value.contributionCount ?? 0) + " 条内容", 1)])) : createCommentVNode("", !0)], 64)) : createCommentVNode("", !0)], 6)]),
        _: 1
      })]));
    }
  }),
  vs = applyScopeId(ds, [["__scopeId", "data-v-964eeeaa"]]),
  pageContainerProps = {
    class: "page-container"
  },
  pageContentProps = {
    class: "page-content"
  },
  skeletonCommentsProps = {
    class: "skeleton-comments"
  },
  itemHeaderCardProps = {
    class: "item-header-card"
  },
  itemHeaderProps = {
    class: "item-header"
  },
  itemImageWrapperProps = {
    class: "item-image-wrapper"
  },
  srcaltProps = ["src", "alt"],
  itemImagePlaceholderProps = {
    key: 1,
    class: "item-image-placeholder"
  },
  itemInfoProps = {
    class: "item-info"
  },
  itemNameProps = {
    class: "item-name"
  },
  itemBreadcrumbProps = {
    key: 0,
    class: "item-breadcrumb"
  },
  breadcrumbSepProps = {
    key: 0,
    class: "breadcrumb-sep"
  },
  itemDescProps = {
    key: 1,
    class: "item-desc"
  },
  scoreCardProps = {
    class: "score-card"
  },
  scoreContentProps = {
    class: "score-content"
  },
  scoreMainProps = {
    class: "score-main"
  },
  scoreValueProps = {
    class: "score-value"
  },
  ratingCountProps = {
    class: "rating-count"
  },
  scoreDistributionProps = {
    key: 0,
    class: "score-distribution"
  },
  distStarsProps = {
    class: "dist-stars"
  },
  distBarWrapperProps = {
    class: "dist-bar-wrapper"
  },
  userRatingRowProps = {
    class: "user-rating-row"
  },
  userRatingLabelProps = {
    class: "user-rating-label"
  },
  userRatingStarsProps = {
    class: "user-rating-stars"
  },
  clickmouseenterProps = ["onClick", "onMouseenter"],
  fillProps = ["fill"],
  commentsSectionProps = {
    class: "comments-section"
  },
  commentsHeaderProps = {
    class: "comments-header"
  },
  commentsCountProps = {
    class: "comments-count"
  },
  sortTabsProps = {
    class: "sort-tabs"
  },
  emptyCommentsProps = {
    key: 0,
    class: "empty-comments"
  },
  commentListProps = {
    key: 1,
    class: "comment-list"
  },
  commentMainProps = {
    class: "comment-main"
  },
  clickProps = ["onClick"],
  srcProps_2 = ["src"],
  commentBodyProps = {
    class: "comment-body"
  },
  commentHeaderProps = {
    class: "comment-header"
  },
  commentNicknameProps = {
    class: "comment-nickname"
  },
  commenterStarsProps = {
    key: 0,
    class: "commenter-stars"
  },
  commentTextProps = {
    class: "comment-text"
  },
  commentImagesProps = {
    key: 0,
    class: "comment-images"
  },
  clickProps_2 = ["onClick"],
  srcProps_3 = ["src"],
  commentFooterProps = {
    class: "comment-footer"
  },
  commentTimeProps = {
    class: "comment-time"
  },
  commentActionsProps = {
    class: "comment-actions"
  },
  clickProps_3 = ["onClick"],
  fillProps_2 = ["fill"],
  staticProps0 = {
    key: 0
  },
  clickProps_4 = ["onClick"],
  clickProps_5 = ["onClick"],
  repliesPreviewProps = {
    key: 0,
    class: "replies-preview"
  },
  replyAuthorProps = {
    class: "reply-author"
  },
  replyTextProps = {
    class: "reply-text"
  },
  clickProps_6 = ["onClick"],
  replyInputWrapperProps = {
    key: 1,
    class: "reply-input-wrapper"
  },
  fn = ["placeholder"],
  replyActionsProps = {
    class: "reply-actions"
  },
  disabledProps = ["disabled"],
  bottomInputBarProps = {
    class: "bottom-input-bar"
  },
  pendingImagesBarProps = {
    key: 0,
    class: "pending-images-bar"
  },
  srcProps_4 = ["src"],
  pendingImageOverlayProps = {
    key: 0,
    class: "pending-image-overlay"
  },
  clickProps_7 = ["onClick"],
  clickProps_8 = ["onClick"],
  bottomInputRowProps = {
    class: "bottom-input-row"
  },
  inputWrapperProps = {
    class: "input-wrapper"
  },
  disabledProps_2 = ["disabled"],
  disabledProps_3 = ["disabled"],
  drawerContentProps = {
    class: "drawer-content"
  },
  drawerOriginalCommentProps = {
    key: 0,
    class: "drawer-original-comment"
  },
  srcProps_5 = ["src"],
  commentBodyProps_2 = {
    class: "comment-body"
  },
  commentHeaderProps_2 = {
    class: "comment-header"
  },
  commentNicknameProps_2 = {
    class: "comment-nickname"
  },
  commenterStarsProps_2 = {
    key: 0,
    class: "commenter-stars"
  },
  commentTextProps_2 = {
    class: "comment-text"
  },
  commentImagesProps_2 = {
    key: 0,
    class: "comment-images"
  },
  clickProps_9 = ["onClick"],
  srcProps_6 = ["src"],
  commentFooterProps_2 = {
    class: "comment-footer"
  },
  commentTimeProps_2 = {
    class: "comment-time"
  },
  commentActionsProps_2 = {
    class: "comment-actions"
  },
  fillProps_3 = ["fill"],
  staticProps0_2 = {
    key: 0
  },
  drawerRepliesHeaderProps = {
    class: "drawer-replies-header"
  },
  drawerRepliesCountProps = {
    class: "drawer-replies-count"
  },
  sortTabsProps_2 = {
    class: "sort-tabs"
  },
  drawerRepliesProps = {
    class: "drawer-replies"
  },
  clickProps_10 = ["onClick"],
  srcProps_7 = ["src"],
  commentBodyProps_3 = {
    class: "comment-body"
  },
  commentHeaderProps_3 = {
    class: "comment-header"
  },
  commentNicknameProps_3 = {
    class: "comment-nickname"
  },
  commenterStarsProps_3 = {
    key: 0,
    class: "commenter-stars"
  },
  commentTextProps_3 = {
    class: "comment-text"
  },
  replyToProps = {
    key: 0,
    class: "reply-to"
  },
  commentFooterProps_3 = {
    class: "comment-footer"
  },
  commentTimeProps_3 = {
    class: "comment-time"
  },
  commentActionsProps_3 = {
    class: "comment-actions"
  },
  clickProps_11 = ["onClick"],
  fillProps_4 = ["fill"],
  staticProps0_3 = {
    key: 0
  },
  clickProps_12 = ["onClick"],
  clickProps_13 = ["onClick"],
  drawerInputBarProps = {
    class: "drawer-input-bar"
  },
  placeholderProps = ["placeholder"],
  disabledProps_4 = ["disabled"],
  modalContentProps = {
    class: "modal-content"
  },
  modalActionsProps = {
    class: "modal-actions"
  },
  disabledProps_5 = ["disabled"],
  disabledProps_6 = ["disabled"],
  srcProps_8 = ["src"],
  imagePreviewCounterProps = {
    key: 2,
    class: "image-preview-counter"
  },
  historyModalProps = {
    class: "history-modal"
  },
  historyContentProps = {
    class: "history-content"
  },
  historyLoadingProps = {
    key: 0,
    class: "history-loading"
  },
  historyEmptyProps = {
    key: 1,
    class: "history-empty"
  },
  historyListProps = {
    key: 2,
    class: "history-list"
  },
  historyItemHeaderProps = {
    class: "history-item-header"
  },
  historyUserProps = {
    class: "history-user"
  },
  historyTimeProps = {
    class: "history-time"
  },
  historyDetailsProps = {
    class: "history-details"
  },
  detailFieldProps = {
    class: "detail-field"
  },
  detailImagesProps = {
    key: 0,
    class: "detail-images"
  },
  srcProps_9 = ["src"],
  noImageProps = {
    key: 1,
    class: "no-image"
  },
  srcProps_10 = ["src"],
  noImageProps_2 = {
    key: 3,
    class: "no-image"
  },
  srcProps_11 = ["src"],
  noImageProps_3 = {
    key: 1,
    class: "no-image"
  },
  detailTextProps = {
    key: 1,
    class: "detail-text"
  },
  oldTextProps = {
    class: "old-text"
  },
  newTextProps = {
    class: "new-text"
  },
  newTextProps_2 = {
    key: 1,
    class: "new-text"
  },
  errorContainerProps = {
    key: 2,
    class: "error-container"
  },
  ce = 9,
  Vo = 20 * 1024 * 1024,
  Fo = defineComponent({
    __name: "RatingDetailPage",
    setup(event_3) {
      const route = useRoute(),
        useRouter1 = useRouter(),
        useToast1 = useToast(),
        useUserStore1 = useUserStore(),
        {
          shouldStartTour: shouldStartTour,
          getCurrentStep: getCurrentStep,
          TourStep: tourStep,
          saveStep: saveStep,
          highlightElement: highlightElement,
          destroyDriver: destroyDriver
        } = useAppProvider(),
        itemId = Number(route.params.itemId),
        loading = ref(!0),
        ratingItem = ref(null),
        myStars = ref(0),
        hoverStars = ref(0),
        submittingRating = ref(!1),
        replyTarget = ref(null),
        replyText = ref(""),
        submittingReply = ref(!1),
        commentText = ref(""),
        submittingComment = ref(!1),
        uploadImages = ref([]),
        fileInputEl = ref(null),
        list = ["image/jpeg", "image/png", "image/gif", "image/webp", "image/bmp"],
        previewImage = ref(null),
        previewIndex = ref(0),
        previewList = ref([]),
        commentSort = ref("hot"),
        replySort = ref("time"),
        activeComment = ref(null),
        commentPanelOpen = ref(!1),
        quoteTarget = ref(null),
        quoteText = ref(""),
        submittingQuote = ref(!1),
        deleteConfirmOpen = ref(!1),
        deleteTargetId = ref(null),
        deleting = ref(!1),
        feedbackModalOpen = ref(!1),
        avatarCache = ref(new Map()),
        me = ref(!1),
        popoverUserId = ref(null),
        popoverTriggerEl = ref(null);
      function onClick_2() {
        if (!useUserStore1.isLoggedIn) {
          useUserStore1.openLoginModal();
          return;
        }
        feedbackModalOpen.value = !0;
      }
      function onClose_2() {
        feedbackModalOpen.value = !1;
      }
      function onSuccess_2() {}
      const historyModalOpen = ref(!1),
        contributionHistory = ref([]),
        historyLoading = ref(!1);
      async function onClick_3() {
        historyModalOpen.value = !0, historyLoading.value = !0;
        try {
          const ratingCommunityContributionsHistoryResponse = await getRatingCommunityContributionsHistory(3, itemId);
          ratingCommunityContributionsHistoryResponse.data.code === 200 ? contributionHistory.value = ratingCommunityContributionsHistoryResponse.data.data || [] : useToast1.error(ratingCommunityContributionsHistoryResponse.data.message || "获取历史失败");
        } catch {
          useToast1.error("获取历史失败");
        } finally {
          historyLoading.value = !1;
        }
      }
      function onClick_4() {
        historyModalOpen.value = !1;
      }
      function formatTime(input_6) {
        const date = new Date(input_6);
        return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")} ${String(date.getHours()).padStart(2, "0")}:${String(date.getMinutes()).padStart(2, "0")}`;
      }
      function helperFn12(input_7) {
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
      const sortedComments = computed(() => {
        if (!ratingItem.value?.comments) return [];
        const list1 = [...ratingItem.value.comments];
        return commentSort.value === "hot" ? list1.sort((a, b) => b.likeCount - a.likeCount) : list1.sort((a_2, b_2) => new Date(b_2.createdAt).getTime() - new Date(a_2.createdAt).getTime());
      });
      function checkCondition(input_8, extra = null) {
        if (!input_8 || input_8.length === 0) return [];
        const list1 = [];
        for (const user_2 of input_8) {
          const localValue_6 = user_2;
          localValue_6.replyToNickname === void 0 && (localValue_6.replyToNickname = extra), list1.push(localValue_6), user_2.replies && user_2.replies.length > 0 && list1.push(...checkCondition(user_2.replies, user_2.nickname));
        }
        return list1;
      }
      const commentReplies = computed(() => {
        if (!activeComment.value?.replies) return [];
        const checkConditionResult = checkCondition(activeComment.value.replies);
        return replySort.value === "hot" ? checkConditionResult.sort((a_3, b_3) => b_3.likeCount - a_3.likeCount) : checkConditionResult.sort((a_4, b_4) => new Date(a_4.createdAt).getTime() - new Date(b_4.createdAt).getTime());
      });
      function checkCondition_2(input_9) {
        return !input_9 || input_9.length === 0 ? [] : [...input_9].sort((a_5, b_5) => b_5.likeCount - a_5.likeCount).slice(0, 2);
      }
      function checkCondition_3(input_10) {
        if (!input_10 || input_10.length === 0) return 0;
        let localValue_8 = input_10.length;
        for (const replies_2 of input_10) localValue_8 += checkCondition_3(replies_2.replies);
        return localValue_8;
      }
      function applyStyle(input_11) {
        activeComment.value = input_11, commentPanelOpen.value = !0, quoteTarget.value = null, quoteText.value = "", document.body.style.overflow = "hidden";
      }
      function onClick_5() {
        commentPanelOpen.value = !1, document.body.style.overflow = "", quoteTarget.value = null, quoteText.value = "", setTimeout(() => {
          activeComment.value = null;
        }, 300);
      }
      function onClick_6() {
        if (!useUserStore1.isLoggedIn) {
          useUserStore1.openLoginModal();
          return;
        }
        fileInputEl.value?.click();
      }
      async function onChange_2(target_3) {
        const target = target_3.target,
          files = target.files;
        if (!files || files.length === 0) return;
        const diffValue = ce - uploadImages.value.length;
        if (diffValue <= 0) {
          useToast1.error(`最多只能上传${ce}张图片`), target.value = "";
          return;
        }
        const segments = Array.from(files).slice(0, diffValue);
        for (const size_2 of segments) {
          if (!list.includes(size_2.type)) {
            useToast1.error(`不支持的图片格式: ${size_2.name}`);
            continue;
          }
          if (size_2.size > Vo) {
            useToast1.error(`图片 ${size_2.name} 超过20MB限制`);
            continue;
          }
          const objectURL = URL.createObjectURL(size_2),
            obj = {
              id: null,
              file: size_2,
              previewUrl: objectURL,
              status: "uploading"
            };
          uploadImages.value.push(obj), loadData_2(objectURL);
        }
        target.value = "";
      }
      async function loadData_2(item_28) {
        const matchedIndex = uploadImages.value.findIndex(item => item.previewUrl === item_28);
        if (matchedIndex === -1) return;
        const localValue_16 = uploadImages.value[matchedIndex];
        if (localValue_16) try {
          const filesResponse = await uploadFiles(localValue_16.file),
            matchedIndex_2 = uploadImages.value.findIndex(item_2 => item_2.previewUrl === item_28);
          if (matchedIndex_2 === -1) return;
          const localValue_19 = uploadImages.value[matchedIndex_2];
          if (!localValue_19) return;
          filesResponse.data.code === 200 && filesResponse.data.data ? uploadImages.value[matchedIndex_2] = {
            ...localValue_19,
            id: filesResponse.data.data.id,
            status: "success"
          } : uploadImages.value[matchedIndex_2] = {
            ...localValue_19,
            status: "error",
            errorMessage: filesResponse.data.message || "上传失败"
          };
        } catch {
          const matchedIndex_3 = uploadImages.value.findIndex(item_3 => item_3.previewUrl === item_28);
          if (matchedIndex_3 === -1) return;
          const localValue_21 = uploadImages.value[matchedIndex_3];
          if (!localValue_21) return;
          uploadImages.value[matchedIndex_3] = {
            ...localValue_21,
            status: "error",
            errorMessage: "上传失败"
          };
        }
      }
      function helperFn25(input_14) {
        const localValue_22 = uploadImages.value[input_14];
        localValue_22 && (URL.revokeObjectURL(localValue_22.previewUrl), uploadImages.value.splice(input_14, 1));
      }
      function helperFn26(input_15) {
        const localValue_23 = uploadImages.value[input_15];
        localValue_23 && localValue_23.status === "error" && (uploadImages.value[input_15] = {
          ...localValue_23,
          status: "uploading",
          errorMessage: void 0
        }, loadData_2(localValue_23.previewUrl));
      }
      function applyStyle_2(input_16, extra_2) {
        previewList.value = input_16, previewIndex.value = extra_2, previewImage.value = input_16[extra_2] ?? null, document.body.style.overflow = "hidden";
      }
      function onClick_7() {
        previewImage.value = null, previewList.value = [], document.body.style.overflow = "";
      }
      function helperFn29(input_17) {
        const localValue_24 = previewList.value.length;
        localValue_24 <= 1 || (input_17 === "prev" ? previewIndex.value = (previewIndex.value - 1 + localValue_24) % localValue_24 : previewIndex.value = (previewIndex.value + 1) % localValue_24, previewImage.value = previewList.value[previewIndex.value] ?? null);
      }
      const hasUploadingImages = computed(() => uploadImages.value.some(item_4 => item_4.status === "uploading")),
        uploadedImageIds = computed(() => uploadImages.value.filter(item_5 => item_5.status === "success" && item_5.id !== null).map(item_6 => item_6.id));
      async function onClick_8() {
        if (!useUserStore1.isLoggedIn) {
          useUserStore1.openLoginModal();
          return;
        }
        if (!commentText.value.trim() || submittingComment.value) return;
        if (hasUploadingImages.value) {
          useToast1.error("请等待图片上传完成");
          return;
        }
        if (uploadImages.value.some(item_7 => item_7.status === "error")) {
          useToast1.error("有图片上传失败，请重试或移除");
          return;
        }
        const trimmedText = commentText.value.trim(),
          localValue_26 = uploadedImageIds.value,
          previewUrlList = uploadImages.value.map(item_8 => item_8.previewUrl),
          list1 = [...previewUrlList],
          obj = {
            id: Date.now(),
            userId: useUserStore1.user?.id || 0,
            commentText: trimmedText,
            username: useUserStore1.user?.username || "",
            nickname: useUserStore1.user?.nickname || "我",
            createdAt: new Date().toISOString(),
            likeCount: 0,
            isLiked: !1,
            isMyComment: !0,
            commenterScore: null,
            commenterStars: null,
            imageUrls: list1.length > 0 ? list1 : null,
            replies: null
          };
        ratingItem.value && (ratingItem.value.comments || (ratingItem.value.comments = []), ratingItem.value.comments.unshift(obj)), commentText.value = "", uploadImages.value = [], window.scrollTo({
          top: 0,
          behavior: "smooth"
        }), submittingComment.value = !0;
        try {
          const ratingCommunityCommentsResponse = await createRatingCommunityComments({
            ratingItemId: itemId,
            commentText: trimmedText,
            imageIds: localValue_26.length > 0 ? localValue_26 : void 0
          });
          if (ratingCommunityCommentsResponse.data.code === 200) {
            const data = ratingCommunityCommentsResponse.data.data;
            data && (obj.id = data.id), await loadData_3(!0), previewUrlList.forEach(item_9 => URL.revokeObjectURL(item_9));
          } else ratingItem.value?.comments && (ratingItem.value.comments = ratingItem.value.comments.filter(item_10 => item_10.id !== obj.id)), previewUrlList.forEach(item_11 => URL.revokeObjectURL(item_11)), useToast1.error(ratingCommunityCommentsResponse.data.message || "评论失败");
        } catch {
          ratingItem.value?.comments && (ratingItem.value.comments = ratingItem.value.comments.filter(item_12 => item_12.id !== obj.id)), previewUrlList.forEach(item_13 => URL.revokeObjectURL(item_13)), useToast1.error("评论失败");
        } finally {
          submittingComment.value = !1;
        }
      }
      function helperFn31(commentId_2, extra_3) {
        if (!useUserStore1.isLoggedIn) {
          useUserStore1.openLoginModal();
          return;
        }
        quoteTarget.value = {
          commentId: commentId_2,
          nickname: extra_3
        };
      }
      function onClick_9() {
        quoteTarget.value = null, quoteText.value = "";
      }
      async function onClick_10() {
        if (!activeComment.value || !quoteText.value.trim() || submittingQuote.value) return;
        const trimmedText_2 = quoteText.value.trim(),
          id_2 = quoteTarget.value?.commentId ?? activeComment.value.id,
          localValue_32 = quoteTarget.value?.nickname,
          obj = {
            id: Date.now(),
            userId: useUserStore1.user?.id || 0,
            commentText: trimmedText_2,
            username: useUserStore1.user?.username || "",
            nickname: useUserStore1.user?.nickname || "我",
            createdAt: new Date().toISOString(),
            likeCount: 0,
            isLiked: !1,
            isMyComment: !0,
            commenterScore: null,
            commenterStars: null,
            imageUrls: null,
            replies: null,
            replyToNickname: localValue_32 ?? null
          };
        if (activeComment.value.replies || (activeComment.value.replies = []), activeComment.value.replies.unshift(obj), ratingItem.value?.comments) {
          const matchedItem = ratingItem.value.comments.find(item_14 => item_14.id === id_2);
          matchedItem && (matchedItem.replies || (matchedItem.replies = []), matchedItem.replies.unshift(obj));
        }
        quoteTarget.value = null, quoteText.value = "", submittingQuote.value = !0;
        try {
          const ratingCommunityCommentsResponse_2 = await createRatingCommunityComments({
            ratingItemId: itemId,
            commentText: trimmedText_2,
            parentId: id_2
          });
          if (ratingCommunityCommentsResponse_2.data.code === 200) {
            const data_2 = ratingCommunityCommentsResponse_2.data.data;
            data_2 && (obj.id = data_2.id);
          } else {
            if (activeComment.value?.replies && (activeComment.value.replies = activeComment.value.replies.filter(item_15 => item_15.id !== obj.id)), ratingItem.value?.comments) {
              const matchedItem_2 = ratingItem.value.comments.find(item_16 => item_16.id === activeComment.value?.id);
              matchedItem_2?.replies && (matchedItem_2.replies = matchedItem_2.replies.filter(item_17 => item_17.id !== obj.id));
            }
            useToast1.error(ratingCommunityCommentsResponse_2.data.message || "回复失败");
          }
        } catch {
          if (activeComment.value?.replies && (activeComment.value.replies = activeComment.value.replies.filter(item_18 => item_18.id !== obj.id)), ratingItem.value?.comments) {
            const matchedItem_3 = ratingItem.value.comments.find(item_19 => item_19.id === activeComment.value?.id);
            matchedItem_3?.replies && (matchedItem_3.replies = matchedItem_3.replies.filter(item_20 => item_20.id !== obj.id));
          }
          useToast1.error("回复失败");
        } finally {
          submittingQuote.value = !1;
        }
      }
      async function loadData_3(item_29 = !1) {
        item_29 || (loading.value = !0);
        try {
          const ratingCommunityRatingItemsByIdResponse = await getRatingCommunityRatingItemsById(itemId);
          if (ratingCommunityRatingItemsByIdResponse.data.code === 200) {
            if (ratingItem.value = ratingCommunityRatingItemsByIdResponse.data.data, ratingItem.value?.myRating !== null && ratingItem.value?.myRating !== void 0 && (myStars.value = Math.round(ratingItem.value.myRating / 2)), commentPanelOpen.value && activeComment.value && ratingItem.value?.comments) {
              const matchedItem_4 = ratingItem.value.comments.find(item_21 => item_21.id === activeComment.value.id);
              matchedItem_4 && (activeComment.value = matchedItem_4);
            }
            loadData_6();
          } else item_29 || useToast1.error(ratingCommunityRatingItemsByIdResponse.data.message || "获取详情失败");
        } catch {
          item_29 || useToast1.error("获取详情失败");
        } finally {
          item_29 || (loading.value = !1);
        }
      }
      const breadcrumb = computed(() => {
          if (!ratingItem.value?.breadcrumb) return [];
          const breadcrumb = ratingItem.value.breadcrumb,
            list1 = [];
          return "ancestors" in breadcrumb && "current" in breadcrumb ? (breadcrumb.ancestors.forEach(item_22 => {
            list1.push({
              id: item_22.id,
              name: item_22.name,
              path: `/community/category/${item_22.id}`,
              isCurrent: !1
            });
          }), list1.push({
            id: breadcrumb.current.id,
            name: breadcrumb.current.name,
            path: `/community/category/${breadcrumb.current.id}`,
            isCurrent: !0
          })) : (list1.push({
            id: breadcrumb.majorSection.id,
            name: breadcrumb.majorSection.name,
            path: `/community/major-section/${breadcrumb.majorSection.id}`,
            isCurrent: !1
          }), list1.push({
            id: breadcrumb.minorSection.id,
            name: breadcrumb.minorSection.name,
            path: `/community/minor-section/${breadcrumb.minorSection.id}`,
            isCurrent: !0
          })), list1;
        }),
        starDistribution = computed(() => {
          if (!ratingItem.value?.scoreDistribution) return [];
          const scoreDistribution = ratingItem.value.scoreDistribution;
          return [{
            star: 5,
            count: scoreDistribution.fiveStar,
            percent: scoreDistribution.fiveStarPercent
          }, {
            star: 4,
            count: scoreDistribution.fourStar,
            percent: scoreDistribution.fourStarPercent
          }, {
            star: 3,
            count: scoreDistribution.threeStar,
            percent: scoreDistribution.threeStarPercent
          }, {
            star: 2,
            count: scoreDistribution.twoStar,
            percent: scoreDistribution.twoStarPercent
          }, {
            star: 1,
            count: scoreDistribution.oneStar,
            percent: scoreDistribution.oneStarPercent
          }];
        }),
        displayStars = computed(() => hoverStars.value || myStars.value);
      async function loadData_4(stars_2) {
        if (!useUserStore1.isLoggedIn) {
          useUserStore1.openLoginModal();
          return;
        }
        if (submittingRating.value) return;
        const roundedValue_4 = ratingItem.value?.myRating !== null && ratingItem.value?.myRating !== void 0 ? Math.round(ratingItem.value.myRating / 2) : 0;
        myStars.value = stars_2, submittingRating.value = !0;
        try {
          const ratingCommunityRatingsResponse = await createRatingCommunityRatings({
            ratingItemId: itemId,
            stars: stars_2
          });
          ratingCommunityRatingsResponse.data.code === 200 ? await loadData_3(!0) : (myStars.value = roundedValue_4, useToast1.error(ratingCommunityRatingsResponse.data.message || "评分失败"));
        } catch {
          myStars.value = roundedValue_4, useToast1.error("评分失败");
        } finally {
          submittingRating.value = !1;
        }
      }
      function helperFn37(input_21) {
        hoverStars.value = input_21;
      }
      function onMouseleave_2() {
        hoverStars.value = 0;
      }
      async function loadData_5(isLiked_2) {
        if (!useUserStore1.isLoggedIn) {
          useUserStore1.openLoginModal();
          return;
        }
        const isLiked = isLiked_2.isLiked,
          likeCount = isLiked_2.likeCount;
        isLiked_2.isLiked = !isLiked, isLiked_2.likeCount = isLiked ? likeCount - 1 : likeCount + 1;
        try {
          const ratingCommunityLikesResponse = await createRatingCommunityLikes(isLiked_2.id);
          ratingCommunityLikesResponse.data.code !== 200 && (isLiked_2.isLiked = isLiked, isLiked_2.likeCount = likeCount, useToast1.error(ratingCommunityLikesResponse.data.message || "操作失败"));
        } catch {
          isLiked_2.isLiked = isLiked, isLiked_2.likeCount = likeCount, useToast1.error("操作失败");
        }
      }
      function helperFn40(commentId_3, extra_4) {
        if (!useUserStore1.isLoggedIn) {
          useUserStore1.openLoginModal();
          return;
        }
        replyTarget.value = {
          commentId: commentId_3,
          nickname: extra_4
        }, replyText.value = "";
      }
      function onClick_11() {
        replyTarget.value = null, replyText.value = "";
      }
      async function onClick_12() {
        if (!replyTarget.value || !replyText.value.trim()) return;
        const trimmedText_3 = replyText.value.trim(),
          commentId = replyTarget.value.commentId,
          obj = {
            id: Date.now(),
            userId: useUserStore1.user?.id || 0,
            commentText: trimmedText_3,
            username: useUserStore1.user?.username || "",
            nickname: useUserStore1.user?.nickname || "我",
            createdAt: new Date().toISOString(),
            likeCount: 0,
            isLiked: !1,
            isMyComment: !0,
            commenterScore: null,
            commenterStars: null,
            imageUrls: null,
            replies: null
          };
        if (ratingItem.value?.comments) {
          const matchedItem_5 = ratingItem.value.comments.find(item_23 => item_23.id === commentId);
          matchedItem_5 && (matchedItem_5.replies || (matchedItem_5.replies = []), matchedItem_5.replies.unshift(obj));
        }
        onClick_11(), submittingReply.value = !0;
        try {
          const ratingCommunityCommentsResponse_3 = await createRatingCommunityComments({
            ratingItemId: itemId,
            commentText: trimmedText_3,
            parentId: commentId
          });
          if (ratingCommunityCommentsResponse_3.data.code === 200) {
            const data_3 = ratingCommunityCommentsResponse_3.data.data;
            data_3 && (obj.id = data_3.id), await loadData_3(!0);
          } else {
            if (ratingItem.value?.comments) {
              const matchedItem_6 = ratingItem.value.comments.find(item_24 => item_24.id === commentId);
              matchedItem_6?.replies && (matchedItem_6.replies = matchedItem_6.replies.filter(item_25 => item_25.id !== obj.id));
            }
            useToast1.error(ratingCommunityCommentsResponse_3.data.message || "回复失败");
          }
        } catch {
          if (ratingItem.value?.comments) {
            const matchedItem_7 = ratingItem.value.comments.find(item_26 => item_26.id === commentId);
            matchedItem_7?.replies && (matchedItem_7.replies = matchedItem_7.replies.filter(item_27 => item_27.id !== obj.id));
          }
          useToast1.error("回复失败");
        } finally {
          submittingReply.value = !1;
        }
      }
      function helperFn43(input_24) {
        deleteTargetId.value = input_24, deleteConfirmOpen.value = !0;
      }
      function onClick_13() {
        deleteConfirmOpen.value = !1, deleteTargetId.value = null;
      }
      async function onClick_14() {
        if (deleteTargetId.value) {
          deleting.value = !0;
          try {
            const ratingCommunityCommentsResponse_4 = await deleteRatingCommunityComments(deleteTargetId.value);
            ratingCommunityCommentsResponse_4.data.code === 200 ? (useToast1.success("删除成功"), deleteConfirmOpen.value = !1, deleteTargetId.value = null, await loadData_3(!0)) : useToast1.error(ratingCommunityCommentsResponse_4.data.message || "删除失败");
          } catch {
            useToast1.error("删除失败");
          } finally {
            deleting.value = !1;
          }
        }
      }
      function calcValue(input_25) {
        const date = new Date(input_25),
          diffValue_2 = new Date().getTime() - date.getTime(),
          roundedValue = Math.floor(diffValue_2 / 6e4),
          roundedValue_2 = Math.floor(diffValue_2 / 36e5),
          roundedValue_3 = Math.floor(diffValue_2 / 864e5);
        return roundedValue < 1 ? "刚刚" : roundedValue < 60 ? `${roundedValue}分钟前` : roundedValue_2 < 24 ? `${roundedValue_2}小时前` : roundedValue_3 < 30 ? `${roundedValue_3}天前` : date.toLocaleDateString("zh-CN");
      }
      function helperFn47(input_26) {
        return avatarCache.value.get(input_26);
      }
      function helperFn48(event_4, extra_5) {
        extra_5.stopPropagation();
        const currentTarget = extra_5.currentTarget;
        popoverUserId.value = event_4, popoverTriggerEl.value = currentTarget, me.value = !0;
      }
      function onClose_3() {
        me.value = !1, popoverUserId.value = null, popoverTriggerEl.value = null;
      }
      async function loadData_6() {
        if (!ratingItem.value?.comments) return;
        const set = new Set();
        function helperFn51(input_28) {
          if (input_28) for (const userId_2 of input_28) userId_2.userId && !avatarCache.value.has(userId_2.userId) && set.add(userId_2.userId), userId_2.replies && helperFn51(userId_2.replies);
        }
        helperFn51(ratingItem.value.comments);
        for (const localValue_61 of set) avatarCache.value.set(localValue_61, null), getUserAvatar(localValue_61).then(response => {
          response.data.code === 200 && response.data.data?.hasAvatar && response.data.data?.avatarUrl && avatarCache.value.set(localValue_61, response.data.data.avatarUrl);
        }).catch(() => {});
      }
      function calcValue_2(input_29) {
        return `${Math.max(input_29, 2)}%`;
      }
      onMounted(() => {
        loadData_3(), shouldStartTour() && getCurrentStep() === tourStep.RATING_DETAIL_FEEDBACK && stopTimer();
      }), onUnmounted(() => {
        destroyDriver();
      });
      function stopTimer() {
        const interval = setInterval(() => {
          !loading.value && ratingItem.value && (clearInterval(interval), setTimeout(() => {
            navigateTo();
          }, 300));
        }, 100);
        setTimeout(() => clearInterval(interval), 5e3);
      }
      function navigateTo() {
        highlightElement("#tour-detail-feedback", "提交反馈", "如果评分项目有更新（如描述已经过时，或已不存在），可以通过这里进行反馈。", {
          side: "bottom",
          nextBtnText: "继续引导",
          onNextClick: () => {
            saveStep(tourStep.COMMUNITY_HOT), destroyDriver(), useRouter1.push("/community");
          }
        });
      }
      return /* 渲染函数：构建组件模板 DOM 结构 */(item_30, renderCache_2) => {
        const routerLinkComponent = resolveComponent("router-link");
        return openBlock(), createElementBlock("div", pageContainerProps, [createVNode(PageHeader), createElementVNode("main", pageContentProps, [loading.value ? (openBlock(), createElementBlock(Fragment, {
          key: 0
        }, [renderCache_2[15] || (renderCache_2[15] = createStaticVNode('<div class="skeleton-header" data-v-c2808096><div class="skeleton-image" data-v-c2808096></div><div class="skeleton-info" data-v-c2808096><div class="skeleton-title" data-v-c2808096></div><div class="skeleton-breadcrumb" data-v-c2808096></div></div></div><div class="skeleton-score-card" data-v-c2808096></div>', 2)), createElementVNode("div", skeletonCommentsProps, [(openBlock(), createElementBlock(Fragment, null, renderList(3, listItem => createElementVNode("div", {
          key: listItem,
          class: "skeleton-comment"
        })), 64))])], 64)) : ratingItem.value ? (openBlock(), createElementBlock(Fragment, {
          key: 1
        }, [createElementVNode("div", itemHeaderCardProps, [createElementVNode("div", itemHeaderProps, [createElementVNode("div", itemImageWrapperProps, [ratingItem.value.url ? (openBlock(), createElementBlock("img", {
          key: 0,
          src: ratingItem.value.url,
          alt: ratingItem.value.name,
          class: "item-image"
        }, null, 8, srcaltProps)) : (openBlock(), createElementBlock("div", itemImagePlaceholderProps, [...(renderCache_2[16] || (renderCache_2[16] = [createElementVNode("svg", {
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
        })], -1)]))]))]), createElementVNode("div", itemInfoProps, [createElementVNode("h1", itemNameProps, toDisplayString(ratingItem.value.name), 1), breadcrumb.value.length > 0 ? (openBlock(), createElementBlock("div", itemBreadcrumbProps, [(openBlock(!0), createElementBlock(Fragment, null, renderList(breadcrumb.value, (path_2, renderCache_3) => (openBlock(), createElementBlock(Fragment, {
          key: path_2.id
        }, [renderCache_3 > 0 ? (openBlock(), createElementBlock("span", breadcrumbSepProps, "/")) : createCommentVNode("", !0), createVNode(routerLinkComponent, {
          to: path_2.path,
          class: "breadcrumb-link"
        }, {
          default: withCtx(() => [createTextVNode(toDisplayString(path_2.name), 1)]),
          _: 2
        }, 1032, ["to"])], 64))), 128))])) : createCommentVNode("", !0), ratingItem.value.description ? (openBlock(), createElementBlock("p", itemDescProps, toDisplayString(ratingItem.value.description), 1)) : createCommentVNode("", !0)])]), createElementVNode("div", {
          class: "item-actions"
        }, [createElementVNode("button", {
          id: "tour-detail-feedback",
          class: "feedback-btn",
          onClick: onClick_2
        }, [...(renderCache_2[17] || (renderCache_2[17] = [createElementVNode("svg", {
          viewBox: "0 0 24 24",
          fill: "none",
          stroke: "currentColor",
          "stroke-width": "2"
        }, [createElementVNode("path", {
          d: "M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"
        }), createElementVNode("path", {
          d: "M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"
        })], -1), createTextVNode(" 信息有误？提交反馈 ", -1)]))]), createElementVNode("button", {
          class: "history-btn",
          onClick: onClick_3
        }, [...(renderCache_2[18] || (renderCache_2[18] = [createElementVNode("svg", {
          viewBox: "0 0 24 24",
          fill: "none",
          stroke: "currentColor",
          "stroke-width": "2"
        }, [createElementVNode("circle", {
          cx: "12",
          cy: "12",
          r: "10"
        }), createElementVNode("polyline", {
          points: "12 6 12 12 16 14"
        })], -1), createTextVNode(" 更改历史 ", -1)]))])])]), createElementVNode("div", scoreCardProps, [createElementVNode("div", scoreContentProps, [createElementVNode("div", scoreMainProps, [createElementVNode("div", scoreValueProps, toDisplayString(ratingItem.value.averageScore.toFixed(1)), 1), createElementVNode("div", ratingCountProps, toDisplayString(ratingItem.value.ratingCount) + "人评分", 1)]), renderCache_2[20] || (renderCache_2[20] = createElementVNode("div", {
          class: "score-divider-vertical"
        }, null, -1)), starDistribution.value.length > 0 ? (openBlock(), createElementBlock("div", scoreDistributionProps, [(openBlock(!0), createElementBlock(Fragment, null, renderList(starDistribution.value, star_2 => (openBlock(), createElementBlock("div", {
          key: star_2.star,
          class: "dist-row"
        }, [createElementVNode("div", distStarsProps, [(openBlock(), createElementBlock(Fragment, null, renderList(5, listItem_2 => createElementVNode("svg", {
          key: listItem_2,
          class: normalizeClass(["dist-star-icon", {
            inactive: listItem_2 > star_2.star
          }]),
          viewBox: "0 0 24 24",
          fill: "currentColor",
          stroke: "currentColor",
          "stroke-width": "1"
        }, [...(renderCache_2[19] || (renderCache_2[19] = [createElementVNode("polygon", {
          points: "12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"
        }, null, -1)]))], 2)), 64))]), createElementVNode("div", distBarWrapperProps, [createElementVNode("div", {
          class: "dist-bar",
          style: resolveComponentLoose({
            width: calcValue_2(star_2.percent)
          })
        }, null, 4)])]))), 128))])) : createCommentVNode("", !0)]), renderCache_2[22] || (renderCache_2[22] = createElementVNode("div", {
          class: "score-divider"
        }, null, -1)), createElementVNode("div", userRatingRowProps, [createElementVNode("span", userRatingLabelProps, toDisplayString(ratingItem.value.myRating !== null ? "已评分" : "未评分"), 1), createElementVNode("div", userRatingStarsProps, [(openBlock(), createElementBlock(Fragment, null, renderList(5, listItem_3 => createElementVNode("button", {
          key: listItem_3,
          class: normalizeClass(["star-btn", {
            active: listItem_3 <= displayStars.value,
            submitting: submittingRating.value
          }]),
          onClick: input_30 => loadData_4(listItem_3),
          onMouseenter: input_31 => helperFn37(listItem_3),
          onMouseleave: onMouseleave_2
        }, [(openBlock(), createElementBlock("svg", {
          viewBox: "0 0 24 24",
          fill: listItem_3 <= displayStars.value ? "currentColor" : "none",
          stroke: "currentColor",
          "stroke-width": "1.5"
        }, [...(renderCache_2[21] || (renderCache_2[21] = [createElementVNode("polygon", {
          points: "12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"
        }, null, -1)]))], 8, fillProps))], 42, clickmouseenterProps)), 64))])])]), createElementVNode("div", commentsSectionProps, [createElementVNode("div", commentsHeaderProps, [createElementVNode("span", commentsCountProps, "全部评论 (" + toDisplayString(ratingItem.value.comments?.length || 0) + ")", 1), createElementVNode("div", sortTabsProps, [createElementVNode("button", {
          class: normalizeClass(["sort-tab", {
            active: commentSort.value === "time"
          }]),
          onClick: renderCache_2[0] || (renderCache_2[0] = input_32 => commentSort.value = "time")
        }, " 按时间 ", 2), createElementVNode("button", {
          class: normalizeClass(["sort-tab", {
            active: commentSort.value === "hot"
          }]),
          onClick: renderCache_2[1] || (renderCache_2[1] = input_33 => commentSort.value = "hot")
        }, " 按热度 ", 2)])]), !ratingItem.value.comments || ratingItem.value.comments.length === 0 ? (openBlock(), createElementBlock("div", emptyCommentsProps, [...(renderCache_2[23] || (renderCache_2[23] = [createElementVNode("p", null, "暂无评论，快来发表第一条评论吧~", -1)]))])) : ratingItem.value.comments ? (openBlock(), createElementBlock("div", commentListProps, [(openBlock(!0), createElementBlock(Fragment, null, renderList(sortedComments.value, user_3 => (openBlock(), createElementBlock("div", {
          key: user_3.id,
          class: "comment-card"
        }, [createElementVNode("div", commentMainProps, [createElementVNode("div", {
          class: normalizeClass(["comment-avatar clickable", {
            "has-avatar": helperFn47(user_3.userId)
          }]),
          onClick: input_34 => helperFn48(user_3.userId, input_34)
        }, [helperFn47(user_3.userId) ? (openBlock(), createElementBlock("img", {
          key: 0,
          src: helperFn47(user_3.userId),
          alt: "",
          class: "avatar-img"
        }, null, 8, srcProps_2)) : (openBlock(), createElementBlock(Fragment, {
          key: 1
        }, [createTextVNode(toDisplayString(user_3.nickname.charAt(0)), 1)], 64))], 10, clickProps), createElementVNode("div", commentBodyProps, [createElementVNode("div", commentHeaderProps, [createElementVNode("span", commentNicknameProps, toDisplayString(user_3.nickname), 1), user_3.commenterStars !== null ? (openBlock(), createElementBlock("span", commenterStarsProps, [(openBlock(), createElementBlock(Fragment, null, renderList(5, listItem_4 => createElementVNode("svg", {
          key: listItem_4,
          class: normalizeClass(["star-icon", {
            filled: listItem_4 <= user_3.commenterStars
          }]),
          viewBox: "0 0 24 24"
        }, [...(renderCache_2[24] || (renderCache_2[24] = [createElementVNode("path", {
          d: "M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"
        }, null, -1)]))], 2)), 64))])) : createCommentVNode("", !0)]), createElementVNode("p", commentTextProps, toDisplayString(user_3.commentText), 1), user_3.imageUrls && user_3.imageUrls.length > 0 ? (openBlock(), createElementBlock("div", commentImagesProps, [(openBlock(!0), createElementBlock(Fragment, null, renderList(user_3.imageUrls, (listItem_5, renderCache_4) => (openBlock(), createElementBlock("div", {
          key: renderCache_4,
          class: normalizeClass(["comment-image-item", {
            single: user_3.imageUrls.length === 1,
            double: user_3.imageUrls.length === 2
          }]),
          onClick: input_35 => applyStyle_2(user_3.imageUrls, renderCache_4)
        }, [createElementVNode("img", {
          src: listItem_5,
          alt: "",
          class: "comment-image-thumb",
          loading: "lazy"
        }, null, 8, srcProps_3)], 10, clickProps_2))), 128))])) : createCommentVNode("", !0), createElementVNode("div", commentFooterProps, [createElementVNode("span", commentTimeProps, toDisplayString(calcValue(user_3.createdAt)), 1), createElementVNode("div", commentActionsProps, [createElementVNode("button", {
          class: normalizeClass(["action-btn", {
            liked: user_3.isLiked
          }]),
          onClick: input_36 => loadData_5(user_3)
        }, [(openBlock(), createElementBlock("svg", {
          viewBox: "0 0 24 24",
          fill: user_3.isLiked ? "currentColor" : "none",
          stroke: "currentColor",
          "stroke-width": "2"
        }, [...(renderCache_2[25] || (renderCache_2[25] = [createElementVNode("path", {
          d: "M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3zM7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3"
        }, null, -1)]))], 8, fillProps_2)), user_3.likeCount > 0 ? (openBlock(), createElementBlock("span", staticProps0, toDisplayString(user_3.likeCount), 1)) : createCommentVNode("", !0)], 10, clickProps_3), createElementVNode("button", {
          class: "action-btn",
          onClick: item_31 => helperFn40(user_3.id, user_3.nickname)
        }, [...(renderCache_2[26] || (renderCache_2[26] = [createElementVNode("svg", {
          viewBox: "0 0 24 24",
          fill: "none",
          stroke: "currentColor",
          "stroke-width": "2"
        }, [createElementVNode("path", {
          d: "M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"
        })], -1), createTextVNode(" 回复 ", -1)]))], 8, clickProps_4), user_3.isMyComment ? (openBlock(), createElementBlock("button", {
          key: 0,
          class: "action-btn delete",
          onClick: item_32 => helperFn43(user_3.id)
        }, " 删除 ", 8, clickProps_5)) : createCommentVNode("", !0)])])])]), user_3.replies && user_3.replies.length > 0 ? (openBlock(), createElementBlock("div", repliesPreviewProps, [(openBlock(!0), createElementBlock(Fragment, null, renderList(checkCondition_2(user_3.replies), user_4 => (openBlock(), createElementBlock("div", {
          key: user_4.id,
          class: "reply-preview-item"
        }, [createElementVNode("span", replyAuthorProps, toDisplayString(user_4.nickname) + "：", 1), createElementVNode("span", replyTextProps, toDisplayString(user_4.commentText), 1)]))), 128)), user_3.replies.length > 0 ? (openBlock(), createElementBlock("button", {
          key: 0,
          class: "view-replies-btn",
          onClick: input_39 => applyStyle(user_3)
        }, [createTextVNode(" 查看全部 " + toDisplayString(checkCondition_3(user_3.replies)) + " 条回复 ", 1), renderCache_2[27] || (renderCache_2[27] = createElementVNode("svg", {
          viewBox: "0 0 24 24",
          fill: "none",
          stroke: "currentColor",
          "stroke-width": "2"
        }, [createElementVNode("polyline", {
          points: "9 18 15 12 9 6"
        })], -1))], 8, clickProps_6)) : createCommentVNode("", !0)])) : createCommentVNode("", !0), replyTarget.value?.commentId === user_3.id ? (openBlock(), createElementBlock("div", replyInputWrapperProps, [withDirectives(createElementVNode("textarea", {
          "onUpdate:modelValue": renderCache_2[2] || (renderCache_2[2] = input_40 => replyText.value = input_40),
          class: "reply-input",
          placeholder: `回复 @${replyTarget.value.nickname}...`,
          rows: "2"
        }, null, 8, fn), [[vModelText, replyText.value]]), createElementVNode("div", replyActionsProps, [createElementVNode("button", {
          class: "cancel-btn",
          onClick: onClick_11
        }, "取消"), createElementVNode("button", {
          class: "submit-btn small",
          disabled: submittingReply.value || !replyText.value.trim(),
          onClick: onClick_12
        }, toDisplayString(submittingReply.value ? "发送中..." : "发送"), 9, disabledProps)])])) : createCommentVNode("", !0)]))), 128))])) : createCommentVNode("", !0)]), createElementVNode("div", bottomInputBarProps, [createVNode(Transition, {
          name: "images-slide"
        }, {
          default: withCtx(() => [uploadImages.value.length > 0 ? (openBlock(), createElementBlock("div", pendingImagesBarProps, [(openBlock(!0), createElementBlock(Fragment, null, renderList(uploadImages.value, (previewUrl_2, renderCache_5) => (openBlock(), createElementBlock("div", {
            key: previewUrl_2.previewUrl,
            class: normalizeClass(["pending-image-item", {
              "is-uploading": previewUrl_2.status === "uploading",
              "is-error": previewUrl_2.status === "error"
            }])
          }, [createElementVNode("img", {
            src: previewUrl_2.previewUrl,
            alt: "",
            class: "pending-image-thumb"
          }, null, 8, srcProps_4), previewUrl_2.status === "uploading" ? (openBlock(), createElementBlock("div", pendingImageOverlayProps, [...(renderCache_2[28] || (renderCache_2[28] = [createElementVNode("div", {
            class: "upload-spinner"
          }, null, -1)]))])) : createCommentVNode("", !0), previewUrl_2.status === "error" ? (openBlock(), createElementBlock("div", {
            key: 1,
            class: "pending-image-overlay error",
            onClick: input_41 => helperFn26(renderCache_5)
          }, [...(renderCache_2[29] || (renderCache_2[29] = [createElementVNode("svg", {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            "stroke-width": "2"
          }, [createElementVNode("path", {
            d: "M23 4v6h-6M1 20v-6h6"
          }), createElementVNode("path", {
            d: "M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"
          })], -1)]))], 8, clickProps_7)) : createCommentVNode("", !0), createElementVNode("button", {
            class: "pending-image-remove",
            onClick: input_42 => helperFn25(renderCache_5)
          }, [...(renderCache_2[30] || (renderCache_2[30] = [createElementVNode("svg", {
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
          })], -1)]))], 8, clickProps_8)], 2))), 128)), uploadImages.value.length < ce ? (openBlock(), createElementBlock("button", {
            key: 0,
            class: "add-more-image-btn",
            onClick: onClick_6
          }, [...(renderCache_2[31] || (renderCache_2[31] = [createElementVNode("svg", {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            "stroke-width": "2"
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
          })], -1)]))])) : createCommentVNode("", !0)])) : createCommentVNode("", !0)]),
          _: 1
        }), createElementVNode("div", bottomInputRowProps, [createElementVNode("input", {
          ref_key: "imageInputRef",
          ref: fileInputEl,
          type: "file",
          accept: "image/jpeg,image/png,image/gif,image/webp,image/bmp",
          multiple: "",
          class: "hidden-file-input",
          onChange: onChange_2
        }, null, 544), createElementVNode("div", inputWrapperProps, [createElementVNode("button", {
          class: normalizeClass(["image-select-btn", {
            "has-images": uploadImages.value.length > 0
          }]),
          onClick: onClick_6,
          disabled: uploadImages.value.length >= ce
        }, [...(renderCache_2[32] || (renderCache_2[32] = [createElementVNode("svg", {
          viewBox: "0 0 24 24",
          fill: "none",
          stroke: "currentColor",
          "stroke-width": "2"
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
        })], -1)]))], 10, disabledProps_2), withDirectives(createElementVNode("input", {
          "onUpdate:modelValue": renderCache_2[3] || (renderCache_2[3] = input_43 => commentText.value = input_43),
          type: "text",
          class: "bottom-input",
          placeholder: "写评论...",
          onKeyup: withKeys(onClick_8, ["enter"])
        }, null, 544), [[vModelText, commentText.value]])]), createElementVNode("button", {
          class: "bottom-send-btn",
          disabled: submittingComment.value || !commentText.value.trim() || hasUploadingImages.value,
          onClick: onClick_8
        }, toDisplayString(submittingComment.value ? "..." : "发送"), 9, disabledProps_3)])]), (openBlock(), createBlock(Teleport, {
          to: "body"
        }, [createVNode(Transition, {
          name: "drawer"
        }, {
          default: withCtx(() => [commentPanelOpen.value ? (openBlock(), createElementBlock("div", {
            key: 0,
            class: "drawer-overlay",
            onClick: onClick_5
          }, [createElementVNode("div", {
            class: "drawer-container",
            onClick: renderCache_2[10] || (renderCache_2[10] = withModifiers(() => {}, ["stop"]))
          }, [createElementVNode("div", {
            class: "drawer-header"
          }, [renderCache_2[34] || (renderCache_2[34] = createElementVNode("h3", null, "回复详情", -1)), createElementVNode("button", {
            class: "drawer-close",
            onClick: onClick_5
          }, [...(renderCache_2[33] || (renderCache_2[33] = [createElementVNode("svg", {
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
          })], -1)]))])]), createElementVNode("div", drawerContentProps, [activeComment.value ? (openBlock(), createElementBlock("div", drawerOriginalCommentProps, [createElementVNode("div", {
            class: normalizeClass(["comment-avatar clickable", {
              "has-avatar": helperFn47(activeComment.value.userId)
            }]),
            onClick: renderCache_2[4] || (renderCache_2[4] = input_44 => helperFn48(activeComment.value.userId, input_44))
          }, [helperFn47(activeComment.value.userId) ? (openBlock(), createElementBlock("img", {
            key: 0,
            src: helperFn47(activeComment.value.userId),
            alt: "",
            class: "avatar-img"
          }, null, 8, srcProps_5)) : (openBlock(), createElementBlock(Fragment, {
            key: 1
          }, [createTextVNode(toDisplayString(activeComment.value.nickname.charAt(0)), 1)], 64))], 2), createElementVNode("div", commentBodyProps_2, [createElementVNode("div", commentHeaderProps_2, [createElementVNode("span", commentNicknameProps_2, toDisplayString(activeComment.value.nickname), 1), activeComment.value.commenterStars !== null ? (openBlock(), createElementBlock("span", commenterStarsProps_2, [(openBlock(), createElementBlock(Fragment, null, renderList(5, listItem_6 => createElementVNode("svg", {
            key: listItem_6,
            class: normalizeClass(["star-icon", {
              filled: listItem_6 <= activeComment.value.commenterStars
            }]),
            viewBox: "0 0 24 24"
          }, [...(renderCache_2[35] || (renderCache_2[35] = [createElementVNode("path", {
            d: "M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"
          }, null, -1)]))], 2)), 64))])) : createCommentVNode("", !0)]), createElementVNode("p", commentTextProps_2, toDisplayString(activeComment.value.commentText), 1), activeComment.value.imageUrls && activeComment.value.imageUrls.length > 0 ? (openBlock(), createElementBlock("div", commentImagesProps_2, [(openBlock(!0), createElementBlock(Fragment, null, renderList(activeComment.value.imageUrls, (listItem_7, renderCache_6) => (openBlock(), createElementBlock("div", {
            key: renderCache_6,
            class: normalizeClass(["comment-image-item", {
              single: activeComment.value.imageUrls.length === 1,
              double: activeComment.value.imageUrls.length === 2
            }]),
            onClick: input_45 => applyStyle_2(activeComment.value.imageUrls, renderCache_6)
          }, [createElementVNode("img", {
            src: listItem_7,
            alt: "",
            class: "comment-image-thumb",
            loading: "lazy"
          }, null, 8, srcProps_6)], 10, clickProps_9))), 128))])) : createCommentVNode("", !0), createElementVNode("div", commentFooterProps_2, [createElementVNode("span", commentTimeProps_2, toDisplayString(calcValue(activeComment.value.createdAt)), 1), createElementVNode("div", commentActionsProps_2, [createElementVNode("button", {
            class: normalizeClass(["action-btn", {
              liked: activeComment.value.isLiked
            }]),
            onClick: renderCache_2[5] || (renderCache_2[5] = input_46 => loadData_5(activeComment.value))
          }, [(openBlock(), createElementBlock("svg", {
            viewBox: "0 0 24 24",
            fill: activeComment.value.isLiked ? "currentColor" : "none",
            stroke: "currentColor",
            "stroke-width": "2"
          }, [...(renderCache_2[36] || (renderCache_2[36] = [createElementVNode("path", {
            d: "M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3zM7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3"
          }, null, -1)]))], 8, fillProps_3)), activeComment.value.likeCount > 0 ? (openBlock(), createElementBlock("span", staticProps0_2, toDisplayString(activeComment.value.likeCount), 1)) : createCommentVNode("", !0)], 2), createElementVNode("button", {
            class: "action-btn",
            onClick: renderCache_2[6] || (renderCache_2[6] = item_33 => helperFn31(activeComment.value.id, activeComment.value.nickname))
          }, [...(renderCache_2[37] || (renderCache_2[37] = [createElementVNode("svg", {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            "stroke-width": "2"
          }, [createElementVNode("path", {
            d: "M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"
          })], -1), createTextVNode(" 回复 ", -1)]))])])])])])) : createCommentVNode("", !0), createElementVNode("div", drawerRepliesHeaderProps, [createElementVNode("span", drawerRepliesCountProps, "相关回复共 " + toDisplayString(checkCondition_3(activeComment.value?.replies ?? null)) + " 条", 1), createElementVNode("div", sortTabsProps_2, [createElementVNode("button", {
            class: normalizeClass(["sort-tab", {
              active: replySort.value === "time"
            }]),
            onClick: renderCache_2[7] || (renderCache_2[7] = input_48 => replySort.value = "time")
          }, " 按时间 ", 2), createElementVNode("button", {
            class: normalizeClass(["sort-tab", {
              active: replySort.value === "hot"
            }]),
            onClick: renderCache_2[8] || (renderCache_2[8] = input_49 => replySort.value = "hot")
          }, " 按热度 ", 2)])]), createElementVNode("div", drawerRepliesProps, [(openBlock(!0), createElementBlock(Fragment, null, renderList(commentReplies.value, user_5 => (openBlock(), createElementBlock("div", {
            key: user_5.id,
            class: "drawer-reply-item"
          }, [createElementVNode("div", {
            class: normalizeClass(["comment-avatar small clickable", {
              "has-avatar": helperFn47(user_5.userId)
            }]),
            onClick: input_50 => helperFn48(user_5.userId, input_50)
          }, [helperFn47(user_5.userId) ? (openBlock(), createElementBlock("img", {
            key: 0,
            src: helperFn47(user_5.userId),
            alt: "",
            class: "avatar-img"
          }, null, 8, srcProps_7)) : (openBlock(), createElementBlock(Fragment, {
            key: 1
          }, [createTextVNode(toDisplayString(user_5.nickname.charAt(0)), 1)], 64))], 10, clickProps_10), createElementVNode("div", commentBodyProps_3, [createElementVNode("div", commentHeaderProps_3, [createElementVNode("span", commentNicknameProps_3, toDisplayString(user_5.nickname), 1), user_5.commenterStars !== null ? (openBlock(), createElementBlock("span", commenterStarsProps_3, [(openBlock(), createElementBlock(Fragment, null, renderList(5, listItem_8 => createElementVNode("svg", {
            key: listItem_8,
            class: normalizeClass(["star-icon", {
              filled: listItem_8 <= user_5.commenterStars
            }]),
            viewBox: "0 0 24 24"
          }, [...(renderCache_2[38] || (renderCache_2[38] = [createElementVNode("path", {
            d: "M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"
          }, null, -1)]))], 2)), 64))])) : createCommentVNode("", !0)]), createElementVNode("p", commentTextProps_3, [user_5.replyToNickname ? (openBlock(), createElementBlock("span", replyToProps, "回复 @" + toDisplayString(user_5.replyToNickname) + "：", 1)) : createCommentVNode("", !0), createTextVNode(toDisplayString(user_5.commentText), 1)]), createElementVNode("div", commentFooterProps_3, [createElementVNode("span", commentTimeProps_3, toDisplayString(calcValue(user_5.createdAt)), 1), createElementVNode("div", commentActionsProps_3, [createElementVNode("button", {
            class: normalizeClass(["action-btn", {
              liked: user_5.isLiked
            }]),
            onClick: input_51 => loadData_5(user_5)
          }, [(openBlock(), createElementBlock("svg", {
            viewBox: "0 0 24 24",
            fill: user_5.isLiked ? "currentColor" : "none",
            stroke: "currentColor",
            "stroke-width": "2"
          }, [...(renderCache_2[39] || (renderCache_2[39] = [createElementVNode("path", {
            d: "M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3zM7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3"
          }, null, -1)]))], 8, fillProps_4)), user_5.likeCount > 0 ? (openBlock(), createElementBlock("span", staticProps0_3, toDisplayString(user_5.likeCount), 1)) : createCommentVNode("", !0)], 10, clickProps_11), createElementVNode("button", {
            class: "action-btn",
            onClick: item_34 => helperFn31(user_5.id, user_5.nickname)
          }, [...(renderCache_2[40] || (renderCache_2[40] = [createElementVNode("svg", {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            "stroke-width": "2"
          }, [createElementVNode("path", {
            d: "M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"
          })], -1), createTextVNode(" 回复 ", -1)]))], 8, clickProps_12), user_5.isMyComment ? (openBlock(), createElementBlock("button", {
            key: 0,
            class: "action-btn delete",
            onClick: item_35 => helperFn43(user_5.id)
          }, " 删除 ", 8, clickProps_13)) : createCommentVNode("", !0)])])])]))), 128))])]), createElementVNode("div", drawerInputBarProps, [withDirectives(createElementVNode("input", {
            "onUpdate:modelValue": renderCache_2[9] || (renderCache_2[9] = input_54 => quoteText.value = input_54),
            type: "text",
            class: "bottom-input",
            placeholder: quoteTarget.value ? `回复 @${quoteTarget.value.nickname}...` : "写回复...",
            onKeyup: withKeys(onClick_10, ["enter"])
          }, null, 40, placeholderProps), [[vModelText, quoteText.value]]), quoteTarget.value ? (openBlock(), createElementBlock("button", {
            key: 0,
            class: "cancel-reply-btn",
            onClick: onClick_9
          }, " 取消 ")) : createCommentVNode("", !0), createElementVNode("button", {
            class: "bottom-send-btn",
            disabled: submittingQuote.value || !quoteText.value.trim(),
            onClick: onClick_10
          }, toDisplayString(submittingQuote.value ? "..." : "发送"), 9, disabledProps_4)])])])) : createCommentVNode("", !0)]),
          _: 1
        })])), (openBlock(), createBlock(Teleport, {
          to: "body"
        }, [createVNode(Transition, {
          name: "modal"
        }, {
          default: withCtx(() => [deleteConfirmOpen.value ? (openBlock(), createElementBlock("div", {
            key: 0,
            class: "modal-overlay",
            onClick: withModifiers(onClick_13, ["self"])
          }, [createElementVNode("div", modalContentProps, [renderCache_2[41] || (renderCache_2[41] = createElementVNode("h3", {
            class: "modal-title"
          }, "确认删除", -1)), renderCache_2[42] || (renderCache_2[42] = createElementVNode("p", {
            class: "modal-desc"
          }, "确定要删除这条评论吗？此操作不可撤销。", -1)), createElementVNode("div", modalActionsProps, [createElementVNode("button", {
            class: "modal-btn cancel",
            onClick: onClick_13,
            disabled: deleting.value
          }, " 取消 ", 8, disabledProps_5), createElementVNode("button", {
            class: "modal-btn confirm",
            onClick: onClick_14,
            disabled: deleting.value
          }, toDisplayString(deleting.value ? "删除中..." : "确认删除"), 9, disabledProps_6)])])])) : createCommentVNode("", !0)]),
          _: 1
        })])), (openBlock(), createBlock(Teleport, {
          to: "body"
        }, [createVNode(Transition, {
          name: "image-preview"
        }, {
          default: withCtx(() => [previewImage.value ? (openBlock(), createElementBlock("div", {
            key: 0,
            class: "image-preview-overlay",
            onClick: onClick_7
          }, [createElementVNode("div", {
            class: "image-preview-container",
            onClick: renderCache_2[13] || (renderCache_2[13] = withModifiers(() => {}, ["stop"]))
          }, [createElementVNode("button", {
            class: "image-preview-close",
            onClick: onClick_7
          }, [...(renderCache_2[43] || (renderCache_2[43] = [createElementVNode("svg", {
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
          })], -1)]))]), createElementVNode("img", {
            src: previewImage.value,
            alt: "",
            class: "image-preview-img"
          }, null, 8, srcProps_8), previewList.value.length > 1 ? (openBlock(), createElementBlock("button", {
            key: 0,
            class: "image-preview-nav prev",
            onClick: renderCache_2[11] || (renderCache_2[11] = withModifiers(input_55 => helperFn29("prev"), ["stop"]))
          }, [...(renderCache_2[44] || (renderCache_2[44] = [createElementVNode("svg", {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            "stroke-width": "2"
          }, [createElementVNode("polyline", {
            points: "15 18 9 12 15 6"
          })], -1)]))])) : createCommentVNode("", !0), previewList.value.length > 1 ? (openBlock(), createElementBlock("button", {
            key: 1,
            class: "image-preview-nav next",
            onClick: renderCache_2[12] || (renderCache_2[12] = withModifiers(input_56 => helperFn29("next"), ["stop"]))
          }, [...(renderCache_2[45] || (renderCache_2[45] = [createElementVNode("svg", {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            "stroke-width": "2"
          }, [createElementVNode("polyline", {
            points: "9 18 15 12 9 6"
          })], -1)]))])) : createCommentVNode("", !0), previewList.value.length > 1 ? (openBlock(), createElementBlock("div", imagePreviewCounterProps, toDisplayString(previewIndex.value + 1) + " / " + toDisplayString(previewList.value.length), 1)) : createCommentVNode("", !0)])])) : createCommentVNode("", !0)]),
          _: 1
        })])), createVNode(scopedStyle_zb0, {
          "is-open": feedbackModalOpen.value,
          "contribution-type": 1,
          "target-type": 2,
          "target-id": unref(itemId),
          "current-name": ratingItem.value.name,
          "current-description": ratingItem.value.description,
          onClose: onClose_2,
          onSuccess: onSuccess_2
        }, null, 8, ["is-open", "target-id", "current-name", "current-description"]), me.value && popoverUserId.value ? (openBlock(), createBlock(vs, {
          key: 0,
          "user-id": popoverUserId.value,
          "trigger-element": popoverTriggerEl.value,
          onClose: onClose_3
        }, null, 8, ["user-id", "trigger-element"])) : createCommentVNode("", !0), (openBlock(), createBlock(Teleport, {
          to: "body"
        }, [createVNode(Transition, {
          name: "modal"
        }, {
          default: withCtx(() => [historyModalOpen.value ? (openBlock(), createElementBlock("div", {
            key: 0,
            class: "modal-overlay",
            onClick: withModifiers(onClick_4, ["self"])
          }, [createElementVNode("div", historyModalProps, [createElementVNode("div", {
            class: "history-header"
          }, [renderCache_2[47] || (renderCache_2[47] = createElementVNode("h3", null, "更改历史", -1)), createElementVNode("button", {
            class: "history-close",
            onClick: onClick_4
          }, [...(renderCache_2[46] || (renderCache_2[46] = [createElementVNode("svg", {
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
          })], -1)]))])]), createElementVNode("div", historyContentProps, [historyLoading.value ? (openBlock(), createElementBlock("div", historyLoadingProps, [...(renderCache_2[48] || (renderCache_2[48] = [createElementVNode("div", {
            class: "loading-spinner"
          }, null, -1), createElementVNode("span", null, "加载中...", -1)]))])) : contributionHistory.value.length === 0 ? (openBlock(), createElementBlock("div", historyEmptyProps, [...(renderCache_2[49] || (renderCache_2[49] = [createElementVNode("svg", {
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
          })], -1), createElementVNode("p", null, "暂无更改历史", -1)]))])) : (openBlock(), createElementBlock("div", historyListProps, [(openBlock(!0), createElementBlock(Fragment, null, renderList(contributionHistory.value, user_6 => (openBlock(), createElementBlock("div", {
            key: user_6.contributionId,
            class: "history-item"
          }, [createElementVNode("div", historyItemHeaderProps, [createElementVNode("span", {
            class: normalizeClass(["history-type", user_6.contributionType === 1 ? "modify" : "create"])
          }, toDisplayString(user_6.contributionTypeDisplay), 3), createElementVNode("span", historyUserProps, toDisplayString(user_6.nickname), 1), createElementVNode("span", historyTimeProps, toDisplayString(formatTime(user_6.reviewedAt)), 1)]), createElementVNode("div", historyDetailsProps, [(openBlock(!0), createElementBlock(Fragment, null, renderList(user_6.details, (fieldNameDisplay_2, renderCache_7) => (openBlock(), createElementBlock("div", {
            key: renderCache_7,
            class: "history-detail"
          }, [createElementVNode("span", detailFieldProps, toDisplayString(fieldNameDisplay_2.fieldNameDisplay || helperFn12(fieldNameDisplay_2.fieldName)), 1), fieldNameDisplay_2.fieldName === "image" ? (openBlock(), createElementBlock("div", detailImagesProps, [user_6.contributionType === 1 ? (openBlock(), createElementBlock(Fragment, {
            key: 0
          }, [fieldNameDisplay_2.oldImageUrl ? (openBlock(), createElementBlock("img", {
            key: 0,
            src: fieldNameDisplay_2.oldImageUrl,
            class: "detail-thumb",
            alt: "旧图"
          }, null, 8, srcProps_9)) : (openBlock(), createElementBlock("span", noImageProps, "无")), renderCache_2[50] || (renderCache_2[50] = createElementVNode("span", {
            class: "arrow"
          }, "→", -1)), fieldNameDisplay_2.newImageUrl ? (openBlock(), createElementBlock("img", {
            key: 2,
            src: fieldNameDisplay_2.newImageUrl,
            class: "detail-thumb",
            alt: "新图"
          }, null, 8, srcProps_10)) : (openBlock(), createElementBlock("span", noImageProps_2, "无"))], 64)) : (openBlock(), createElementBlock(Fragment, {
            key: 1
          }, [fieldNameDisplay_2.newImageUrl ? (openBlock(), createElementBlock("img", {
            key: 0,
            src: fieldNameDisplay_2.newImageUrl,
            class: "detail-thumb",
            alt: "新图"
          }, null, 8, srcProps_11)) : (openBlock(), createElementBlock("span", noImageProps_3, "无"))], 64))])) : (openBlock(), createElementBlock("div", detailTextProps, [user_6.contributionType === 1 && fieldNameDisplay_2.oldValue !== void 0 ? (openBlock(), createElementBlock(Fragment, {
            key: 0
          }, [createElementVNode("span", oldTextProps, toDisplayString(fieldNameDisplay_2.oldValue || "（空）"), 1), renderCache_2[51] || (renderCache_2[51] = createElementVNode("span", {
            class: "arrow"
          }, "→", -1)), createElementVNode("span", newTextProps, toDisplayString(fieldNameDisplay_2.newValue), 1)], 64)) : (openBlock(), createElementBlock("span", newTextProps_2, toDisplayString(fieldNameDisplay_2.newValue), 1))]))]))), 128))])]))), 128))]))])])])) : createCommentVNode("", !0)]),
          _: 1
        })]))], 64)) : (openBlock(), createElementBlock("div", errorContainerProps, [renderCache_2[52] || (renderCache_2[52] = createElementVNode("h2", null, "加载失败", -1)), renderCache_2[53] || (renderCache_2[53] = createElementVNode("p", null, "无法获取评分项目详情", -1)), createElementVNode("button", {
          class: "retry-btn",
          onClick: renderCache_2[14] || (renderCache_2[14] = () => loadData_3())
        }, "重试")]))])]);
      };
    }
  }),
  Yo = applyScopeId(Fo, [["__scopeId", "data-v-c2808096"]]);

export { Yo }
export default Yo
</script>
