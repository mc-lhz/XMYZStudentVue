<script>
/**
 * VoicesQuestionDetailPage —— 逆向还原组件
 * 来源 chunk: VoicesQuestionDetailPage-Dl5Lc0xe.js
 * 路由: /voices/question/:id   name=voices-question-detail   层级=3   需登录=否
 * 职责: 试题详情
 * 说明: 保留原编译后的 render 函数（真实 Vue3 运行时 API 调用）。
 *       转写为 template 风险极高且无法保证与原始 DOM/动画 100% 一致，
 *       故按还原规范保留 render 并标注；setup 业务逻辑为原产物逐句还原。
 */
/*!
 * 页面模块：试题详情（VoicesQuestionDetailPage）
 * 路由：/voices/question/:id   name=voices-question-detail   层级=3   需登录=否
 * 功能：公开的「试题详情」页面，承载该业务模块的视图与交互逻辑。
 * 来源：assets/VoicesQuestionDetailPage-Dl5Lc0xe.js    站点：https://xmyzstudent.com/    日期：2026-07-21
 */
/* 导入：应用入口模块 —— Vue 运行时渲染辅助 / 全局状态(useUserStore) / 路由(useRouter) / Toast(useToast) 等 */
import { defineComponent, useUserStore, useRoute, ref, watch, computed, onMounted, createElementBlock, createBlock, createElementVNode, createVNode, unref, createCommentVNode, toDisplayString, withCtx, resolveComponent, createTextVNode, normalizeClass, Fragment, renderList, withDirectives, modalShowDef, Transition, TransitionGroup, vModelText, withModifiers, openBlock, applyScopeId } from "@/shared/runtime";
/* 导入：本地模块 browser（站点内功能模块） */
import { mathHelper_zb5 as mathHelper_zb5 } from "@/utils/browser";
/* 导入：本地模块 voices-theme（站点内功能模块） */
import { showToast as showToast, VxBackButton as VxBackButton, VxNoticeHostScoped as VxNoticeHostScoped, useVxToast as useVxToast } from "@/composables/voicesTheme";
/* 导入：本地模块 voices（站点内功能模块） */
import { helper_zb59, helper_zb55 as helper_zb55, getVoicesQuestions2 as getVoicesQuestions2, favoriteVoicesQuestions as favoriteVoicesQuestions, createVoicesQuestionsAnswers as createVoicesQuestionsAnswers, likeVoicesAnswers as likeVoicesAnswers, reportVoices as reportVoices } from "@/api/voices";
/* 导入：本地模块 useVoiceIdentity（站点内功能模块） */
import { syncVoiceUserId as syncVoiceUserId, VxSealLine as VxSealLine, IdentityIcon, VxPenScoped as VxPenScoped, IdentityBindModalScoped as IdentityBindModalScoped } from "@/composables/useVoiceIdentity";
/* 导入：本地模块 VxFooter（站点内功能模块） */
import { scopedStyle_zb2 as scopedStyle_zb2 } from "@/components/VxFooter.vue";
/* 导入：本地模块 VxLoading（站点内功能模块） */
import { scopedStyle_zb3 as scopedStyle_zb3 } from "@/components/VxLoading.vue";
const vxPageProps = {
    class: "vx-page"
  },
  vxTopbarProps = {
    key: 0,
    class: "vx-topbar vx-topbar--center"
  },
  vxContainerProps = {
    class: "vx-container detail-container"
  },
  vxPaperCardProps = {
    key: 1,
    class: "vx-paper-card vx-paper-card--plain detail-error"
  },
  vxKaitiProps = {
    class: "vx-kaiti"
  },
  vxPaperCardProps_2 = {
    key: 2,
    class: "vx-paper-card detail-paper"
  },
  vxExamHeadProps = {
    class: "vx-exam-head"
  },
  vxQuestionTextProps = {
    class: "vx-question-text detail-q"
  },
  detailMetaProps = {
    class: "detail-meta"
  },
  detailByProps = {
    class: "detail-by"
  },
  detailTargetsProps = {
    class: "detail-targets"
  },
  detailSideProps = {
    class: "detail-side"
  },
  srcProps = ["src"],
  arialabelProps = ["aria-label"],
  favLabelProps = {
    class: "fav-label"
  },
  vxAnswerSheetProps = {
    class: "vx-answer-sheet"
  },
  sheetHeadProps = {
    class: "sheet-head"
  },
  sheetToolsProps = {
    key: 0,
    class: "sheet-tools"
  },
  detailWriteProps = {
    key: "form",
    class: "detail-write"
  },
  maxlengthProps = ["maxlength"],
  writeActionsProps = {
    class: "write-actions"
  },
  disabledProps = ["disabled"],
  vxNoticeProps = {
    key: 1,
    class: "vx-notice detail-reason"
  },
  answersInnerProps = {
    class: "answers-inner"
  },
  vxEmptyProps = {
    key: 0,
    class: "vx-empty detail-noanswer"
  },
  vxEmptyProps_2 = {
    key: 1,
    class: "vx-empty detail-noanswer"
  },
  arialabelclickProps = ["aria-label", "onClick"],
  likeCountProps = {
    key: 0,
    class: "like-count"
  },
  clickProps = ["onClick"],
  vxAnswerTextProps = {
    class: "vx-answer-text vx-ruled"
  },
  vxModalProps = {
    class: "vx-modal report-modal"
  },
  vxExamHeadProps_2 = {
    class: "vx-exam-head"
  },
  reportQuoteProps = {
    class: "report-quote vx-kaiti"
  },
  maxlengthProps_2 = ["maxlength"],
  reportActionsProps = {
    class: "report-actions"
  },
  disabledProps_2 = ["disabled"],
  vxModalProps_2 = {
    class: "vx-modal view-modal"
  },
  viewOptionsProps = {
    class: "view-options"
  },
  clickProps_2 = ["onClick"],
  VoicesQuestionDetailPageConst0 = 500,
  $t = 2,
  VoicesQuestionDetailPageConst1 = 200,
  At = defineComponent({
    __name: "VoicesQuestionDetailPage",
    setup(item_8) {
      const route = useRoute(),
        useUserStore1 = useUserStore(),
        toast = useVxToast(),
        {
          identity: syncVoiceUserIdResult,
          setIdentity: syncVoiceUserIdResult_2
        } = syncVoiceUserId(),
        showToastResult = showToast(),
        numValue = Number(route.params.id),
        favoritedByMe_2 = ref(null),
        isNumValue = ref(!0),
        message_2 = ref(null),
        srcFilter = ref("");
      mathHelper_zb5.toDataURL(`${window.location.origin}/voices/question/${numValue}`, {
        margin: 0,
        width: 128,
        color: {
          dark: "#1a1611",
          light: "#fdfbf4"
        }
      }).then(response => srcFilter.value = response).catch(() => {});
      const isNumValue_2 = ref(!1),
        refVal6 = ref(""),
        isNumValue_3 = ref(!1),
        text = `vx-draft-answer-${numValue}`;
      try {
        refVal6.value = localStorage.getItem(text) ?? "";
      } catch {}
      watch(refVal6, watchSource => {
        watchSource.trim() ? localStorage.setItem(text, watchSource) : localStorage.removeItem(text);
      });
      const computedState = computed(() => refVal6.value.trim().length),
        computedState_2 = computed(() => !isNumValue_3.value && computedState.value >= $t && computedState.value <= VoicesQuestionDetailPageConst0),
        refVal8 = ref(0),
        isNumValue_4 = ref(!1),
        refVal10 = ref("latest"),
        refVal11 = ref(new Map()),
        obj = {
          latest: "最新",
          hot: "最热",
          random: "随机"
        },
        computedState_3 = computed(() => refVal8.value === 0 ? "全部" : helper_zb59(refVal8.value));
      function onClick_2() {
        const list = ["latest", "hot", "random"],
          staticText = list[(list.indexOf(refVal10.value) + 1) % list.length] ?? "latest";
        refVal10.value = staticText, staticText === "random" && buildList();
      }
      function onClick_3() {
        refVal10.value !== "random" && (refVal10.value = "random"), buildList();
      }
      function buildList() {
        const mappedList = (favoritedByMe_2.value?.answers ?? []).map(item => item.id);
        for (let diffValue = mappedList.length - 1; diffValue > 0; diffValue--) {
          const roundedValue = Math.floor(Math.random() * (diffValue + 1)),
            localValue_11 = mappedList[diffValue];
          mappedList[diffValue] = mappedList[roundedValue], mappedList[roundedValue] = localValue_11;
        }
        refVal11.value = new Map(mappedList.map((item_2, itemIndex) => [item_2, itemIndex]));
      }
      const computedState_4 = computed(() => {
        let list = [...(favoritedByMe_2.value?.answers ?? [])];
        return refVal8.value !== 0 && (list = list.filter(item_3 => item_3.answererIdentity === refVal8.value)), refVal10.value === "latest" ? list.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()) : refVal10.value === "hot" ? list.sort((a_2, b_2) => b_2.likeCount - a_2.likeCount || a_2.id - b_2.id) : list.sort((a_3, b_3) => (refVal11.value.get(a_3.id) ?? -1) - (refVal11.value.get(b_3.id) ?? -1)), [...list.filter(item_4 => item_4.mine), ...list.filter(item_5 => !item_5.mine)];
      });
      async function loadData() {
        isNumValue.value = !0, message_2.value = null;
        try {
          const voicesQuestions2Response = await getVoicesQuestions2(numValue);
          voicesQuestions2Response.data.code === 200 ? (favoritedByMe_2.value = voicesQuestions2Response.data.data, map.clear(), obj2.serverFavorited = voicesQuestions2Response.data.data.favoritedByMe, obj2.initialized = !0) : message_2.value = voicesQuestions2Response.data.message || "加载失败";
        } catch (value) {
          const localValue_13 = value;
          message_2.value = localValue_13.response?.data?.message || "问题不存在或已下架";
        } finally {
          isNumValue.value = !1;
        }
      }
      onMounted(loadData);
      async function onClick_4() {
        if (!computedState_2.value || !favoritedByMe_2.value) return;
        const trimmedText = refVal6.value.trim(),
          refValValue = favoritedByMe_2.value,
          obj1 = {
            id: -Date.now(),
            content: trimmedText,
            answererIdentity: syncVoiceUserIdResult.value ?? 1,
            answererIdentityLabel: helper_zb59(syncVoiceUserIdResult.value),
            createdAt: new Date().toISOString(),
            mine: !0,
            likeCount: 0,
            likedByMe: !1
          },
          obj3 = {
            canAnswer: refValValue.canAnswer,
            reason: refValValue.cannotAnswerReason,
            answeredByMe: refValValue.answeredByMe
          };
        refValValue.answers.unshift(obj1), refValValue.answerCount += 1, refValValue.canAnswer = !1, refValValue.cannotAnswerReason = "你已经交过卷了", refValValue.answeredByMe = !0, isNumValue_2.value = !1, refVal6.value = "", localStorage.removeItem(text), refVal10.value = "latest", isNumValue_3.value = !0;
        try {
          const voicesQuestionsAnswersResponse = await createVoicesQuestionsAnswers(numValue, trimmedText);
          if (voicesQuestionsAnswersResponse.data.code === 200) {
            const matchedIndex = refValValue.answers.findIndex(item_6 => item_6.id === obj1.id);
            matchedIndex >= 0 && (refValValue.answers[matchedIndex] = voicesQuestionsAnswersResponse.data.data), toast.success("答卷已交");
          } else buildList_2(obj1, obj3, trimmedText), toast.error(voicesQuestionsAnswersResponse.data.message || "交卷失败");
        } catch (value_2) {
          const localValue_17 = value_2;
          buildList_2(obj1, obj3, trimmedText), toast.error(localValue_17.response?.data?.message || "网络错误，答卷已帮你留在草稿里");
        } finally {
          isNumValue_3.value = !1;
        }
      }
      function buildList_2(item_9, extra, param2) {
        const refValValue = favoritedByMe_2.value;
        refValValue && (refValValue.answers = refValValue.answers.filter(item_7 => item_7.id !== item_9.id), refValValue.answerCount = Math.max(0, refValValue.answerCount - 1), refValValue.canAnswer = extra.canAnswer, refValValue.cannotAnswerReason = extra.reason, refValValue.answeredByMe = extra.answeredByMe, refVal6.value = param2, isNumValue_2.value = !0);
      }
      const map = new Map();
      function checkCondition(likedByMe_2) {
        let localValue_18 = map.get(likedByMe_2.id);
        return localValue_18 || (localValue_18 = {
          inFlight: !1,
          serverLiked: likedByMe_2.likedByMe,
          serverCount: likedByMe_2.likeCount
        }, map.set(likedByMe_2.id, localValue_18)), localValue_18;
      }
      function helperFn8(likedByMe_3) {
        if (!useUserStore1.isLoggedIn) {
          useUserStore1.openLoginModal();
          return;
        }
        if (likedByMe_3.id < 0) return;
        const checkConditionResult = checkCondition(likedByMe_3);
        likedByMe_3.likedByMe = !likedByMe_3.likedByMe, likedByMe_3.likeCount = checkConditionResult.serverCount + (likedByMe_3.likedByMe === checkConditionResult.serverLiked ? 0 : likedByMe_3.likedByMe ? 1 : -1), loadData_2(likedByMe_3, checkConditionResult);
      }
      async function loadData_2(likedByMe_4, extra_2) {
        if (!extra_2.inFlight) {
          extra_2.inFlight = !0;
          try {
            for (; extra_2.serverLiked !== likedByMe_4.likedByMe;) {
              const likeVoicesAnswersResult = await likeVoicesAnswers(likedByMe_4.id);
              if (likeVoicesAnswersResult.data.code === 200) extra_2.serverLiked = likeVoicesAnswersResult.data.data.liked, extra_2.serverCount = likeVoicesAnswersResult.data.data.likeCount;else {
                likedByMe_4.likedByMe = extra_2.serverLiked, likedByMe_4.likeCount = extra_2.serverCount, toast.error(likeVoicesAnswersResult.data.message || "操作失败");
                return;
              }
            }
            likedByMe_4.likeCount = extra_2.serverCount;
          } catch {
            likedByMe_4.likedByMe = extra_2.serverLiked, likedByMe_4.likeCount = extra_2.serverCount, toast.error("网络错误，请稍后再试");
          } finally {
            extra_2.inFlight = !1, extra_2.serverLiked !== likedByMe_4.likedByMe && loadData_2(likedByMe_4, extra_2);
          }
        }
      }
      const obj2 = {
        inFlight: !1,
        serverFavorited: !1,
        initialized: !1
      };
      function onClick_5() {
        if (favoritedByMe_2.value) {
          if (!useUserStore1.isLoggedIn) {
            useUserStore1.openLoginModal();
            return;
          }
          obj2.initialized || (obj2.serverFavorited = favoritedByMe_2.value.favoritedByMe, obj2.initialized = !0), favoritedByMe_2.value.favoritedByMe = !favoritedByMe_2.value.favoritedByMe, loadData_3();
        }
      }
      async function loadData_3() {
        if (!(obj2.inFlight || !favoritedByMe_2.value)) {
          obj2.inFlight = !0;
          try {
            for (; favoritedByMe_2.value && obj2.serverFavorited !== favoritedByMe_2.value.favoritedByMe;) {
              const favoriteVoicesQuestionsResult = await favoriteVoicesQuestions(numValue);
              if (favoriteVoicesQuestionsResult.data.code === 200) obj2.serverFavorited = favoriteVoicesQuestionsResult.data.data.favorited;else {
                favoritedByMe_2.value.favoritedByMe = obj2.serverFavorited, toast.error(favoriteVoicesQuestionsResult.data.message || "操作失败");
                return;
              }
            }
          } catch {
            favoritedByMe_2.value && (favoritedByMe_2.value.favoritedByMe = obj2.serverFavorited), toast.error("网络错误，请稍后再试");
          } finally {
            obj2.inFlight = !1, favoritedByMe_2.value && obj2.serverFavorited !== favoritedByMe_2.value.favoritedByMe && loadData_3();
          }
        }
      }
      const entryOptions = ref(null),
        refVal13 = ref(""),
        disabledFilter = ref(!1);
      function helperFn12(type_2, extra_3, param2_2) {
        if (!useUserStore1.isLoggedIn) {
          useUserStore1.openLoginModal();
          return;
        }
        extra_3 < 0 || (refVal13.value = "", entryOptions.value = {
          type: type_2,
          id: extra_3,
          summary: param2_2
        });
      }
      async function onClick_6() {
        if (!(!entryOptions.value || disabledFilter.value)) {
          if (refVal13.value.trim().length > VoicesQuestionDetailPageConst1) {
            toast.error(`举报理由最多 ${VoicesQuestionDetailPageConst1} 字`);
            return;
          }
          disabledFilter.value = !0;
          try {
            const voicesResponse = await reportVoices(entryOptions.value.type, entryOptions.value.id, refVal13.value.trim() || void 0);
            voicesResponse.data.code === 200 ? (toast.success("已收到举报，我们会尽快处理"), entryOptions.value = null) : toast.error(voicesResponse.data.message || "举报失败");
          } catch (value_3) {
            const localValue_23 = value_3;
            toast.error(localValue_23.response?.data?.message || "网络错误，请稍后再试");
          } finally {
            disabledFilter.value = !1;
          }
        }
      }
      const isNumValue_6 = ref(!1);
      function onBound_2(input_8) {
        syncVoiceUserIdResult_2(input_8), isNumValue_6.value = !1, loadData();
      }
      return /* 渲染函数：构建组件模板 DOM 结构 */(item_10, renderCache) => {
        const routerLinkComponent = resolveComponent("router-link");
        return openBlock(), createElementBlock("div", vxPageProps, [unref(showToastResult) ? (openBlock(), createBlock(VxBackButton, {
          key: 1,
          class: "vx-desk-back"
        })) : (openBlock(), createElementBlock("header", vxTopbarProps, [createVNode(VxBackButton), renderCache[13] || (renderCache[13] = createElementVNode("span", {
          class: "vx-topbar-title"
        }, "试题详情", -1))])), createElementVNode("main", vxContainerProps, [isNumValue.value ? (openBlock(), createBlock(scopedStyle_zb3, {
          key: 0,
          text: "调卷中…"
        })) : message_2.value ? (openBlock(), createElementBlock("div", vxPaperCardProps, [createElementVNode("p", vxKaitiProps, toDisplayString(message_2.value), 1), createVNode(routerLinkComponent, {
          class: "vx-btn vx-btn--sm",
          to: "/voices/answer"
        }, {
          default: withCtx(() => [...(renderCache[14] || (renderCache[14] = [createTextVNode("回答题大厅", -1)]))]),
          _: 1
        })])) : favoritedByMe_2.value ? (openBlock(), createElementBlock("div", vxPaperCardProps_2, [createVNode(VxSealLine), createElementVNode("div", vxExamHeadProps, [createElementVNode("h3", null, [createVNode(IdentityIcon, {
          identity: favoritedByMe_2.value.askerIdentity,
          size: 17
        }, null, 8, ["identity"]), createTextVNode(toDisplayString(unref(helper_zb55)(favoritedByMe_2.value.askerIdentity)), 1)]), createElementVNode("button", {
          class: "report-stamp",
          type: "button",
          onClick: renderCache[0] || (renderCache[0] = item_11 => helperFn12(1, favoritedByMe_2.value.id, favoritedByMe_2.value.content))
        }, " 举报 ")]), createElementVNode("div", vxQuestionTextProps, toDisplayString(favoritedByMe_2.value.content), 1), createElementVNode("div", detailMetaProps, [createElementVNode("div", detailByProps, [createElementVNode("span", null, [renderCache[15] || (renderCache[15] = createTextVNode(" 出题人：", -1)), createElementVNode("b", {
          class: normalizeClass(`vx-id-${favoritedByMe_2.value.askerIdentity}`)
        }, [createVNode(IdentityIcon, {
          identity: favoritedByMe_2.value.askerIdentity,
          size: 16
        }, null, 8, ["identity"]), createTextVNode("一位匿名的" + toDisplayString(favoritedByMe_2.value.askerIdentityLabel), 1)], 2)]), createElementVNode("span", detailTargetsProps, [renderCache[16] || (renderCache[16] = createTextVNode(" 投放给：", -1)), (openBlock(!0), createElementBlock(Fragment, null, renderList(favoritedByMe_2.value.targetIdentities, listItem => (openBlock(), createElementBlock("span", {
          key: listItem,
          class: "vx-target-chip",
          style: {
            "margin-right": "4px"
          }
        }, toDisplayString(unref(helper_zb59)(listItem)) + "卷", 1))), 128))])]), createElementVNode("div", detailSideProps, [srcFilter.value ? (openBlock(), createElementBlock("img", {
          key: 0,
          src: srcFilter.value,
          class: "detail-qr",
          alt: "扫码打开这道题"
        }, null, 8, srcProps)) : createCommentVNode("", !0), renderCache[18] || (renderCache[18] = createElementVNode("span", {
          class: "detail-qr-tip"
        }, "扫码看题", -1)), createElementVNode("button", {
          class: normalizeClass(["fav-btn", {
            "fav-btn--on": favoritedByMe_2.value.favoritedByMe
          }]),
          type: "button",
          "aria-label": favoritedByMe_2.value.favoritedByMe ? "取消收藏" : "收藏",
          onClick: onClick_5
        }, [renderCache[17] || (renderCache[17] = createElementVNode("span", {
          class: "fav-seal"
        }, "藏", -1)), createElementVNode("span", favLabelProps, toDisplayString(favoritedByMe_2.value.favoritedByMe ? "已收藏" : "收藏"), 1)], 10, arialabelProps)])]), createElementVNode("div", vxAnswerSheetProps, [withDirectives(createElementVNode("div", sheetHeadProps, [renderCache[20] || (renderCache[20] = createElementVNode("div", {
          class: "vx-sheet-label",
          style: {
            margin: "0"
          }
        }, "答 题 区", -1)), favoritedByMe_2.value.answers.length > 0 ? (openBlock(), createElementBlock("div", sheetToolsProps, [createElementVNode("button", {
          class: "sheet-tool",
          type: "button",
          onClick: renderCache[1] || (renderCache[1] = input_10 => isNumValue_4.value = !0)
        }, " 只看：" + toDisplayString(computedState_3.value), 1), createElementVNode("button", {
          class: "sheet-tool",
          type: "button",
          onClick: onClick_2
        }, " 排序：" + toDisplayString(obj[refVal10.value]), 1), createElementVNode("button", {
          class: "sheet-tool sheet-tool--icon",
          type: "button",
          title: "换一换",
          "aria-label": "换一换",
          onClick: onClick_3
        }, [...(renderCache[19] || (renderCache[19] = [createElementVNode("svg", {
          width: "13",
          height: "13",
          viewBox: "0 0 24 24",
          fill: "none",
          stroke: "currentColor",
          "stroke-width": "2",
          "stroke-linecap": "round",
          "stroke-linejoin": "round",
          "aria-hidden": "true"
        }, [createElementVNode("path", {
          d: "M21 12 a9 9 0 1 1 -2.64 -6.36"
        }), createElementVNode("path", {
          d: "M21 3 v5 h-5"
        })], -1)]))])])) : createCommentVNode("", !0)], 512), [[modalShowDef, !isNumValue_2.value]]), favoritedByMe_2.value.canAnswer ? (openBlock(), createBlock(Transition, {
          key: 0,
          name: "write-swap",
          mode: "out-in"
        }, {
          default: withCtx(() => [isNumValue_2.value ? (openBlock(), createElementBlock("div", detailWriteProps, [renderCache[23] || (renderCache[23] = createElementVNode("div", {
            class: "vx-field-label",
            style: {
              "margin-top": "4px"
            }
          }, "我 来 作 答", -1)), withDirectives(createElementVNode("textarea", {
            "onUpdate:modelValue": renderCache[3] || (renderCache[3] = input_11 => refVal6.value = input_11),
            class: "vx-textarea",
            maxlength: VoicesQuestionDetailPageConst0 + 20,
            rows: "4",
            placeholder: "写下你的回答…"
          }, null, 8, maxlengthProps), [[vModelText, refVal6.value]]), createElementVNode("div", {
            class: normalizeClass(["vx-char-count", {
              "vx-char-count--over": computedState.value > VoicesQuestionDetailPageConst0
            }])
          }, toDisplayString(computedState.value) + " / " + toDisplayString(VoicesQuestionDetailPageConst0), 3), createElementVNode("div", writeActionsProps, [createElementVNode("button", {
            class: "vx-btn vx-btn--red",
            type: "button",
            disabled: !computedState_2.value,
            onClick: onClick_4
          }, [isNumValue_3.value ? (openBlock(), createElementBlock(Fragment, {
            key: 0
          }, [createVNode(VxPenScoped), renderCache[22] || (renderCache[22] = createTextVNode(" 交卷中…", -1))], 64)) : (openBlock(), createElementBlock(Fragment, {
            key: 1
          }, [createTextVNode("交 卷")], 64))], 8, disabledProps), createElementVNode("button", {
            class: "write-cancel",
            type: "button",
            onClick: renderCache[4] || (renderCache[4] = input_12 => isNumValue_2.value = !1)
          }, " 我不想回答了 ")])])) : (openBlock(), createElementBlock("button", {
            key: "cta",
            class: "answer-cta",
            type: "button",
            onClick: renderCache[2] || (renderCache[2] = input_13 => isNumValue_2.value = !0)
          }, [...(renderCache[21] || (renderCache[21] = [createElementVNode("svg", {
            width: "15",
            height: "15",
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            "stroke-width": "1.8",
            "stroke-linecap": "round",
            "stroke-linejoin": "round",
            "aria-hidden": "true"
          }, [createElementVNode("path", {
            d: "M4 20 l1.2 -4.2 L16.6 4.4 a2 2 0 0 1 2.8 0 l0.2 0.2 a2 2 0 0 1 0 2.8 L8.2 18.8 Z"
          }), createElementVNode("path", {
            d: "M14.5 6.5 l3 3"
          })], -1), createTextVNode(" 点我回答这个问题 ", -1)]))]))]),
          _: 1
        })) : favoritedByMe_2.value.cannotAnswerReason ? (openBlock(), createElementBlock("div", vxNoticeProps, [createTextVNode(toDisplayString(favoritedByMe_2.value.cannotAnswerReason) + " ", 1), unref(useUserStore1).isLoggedIn ? favoritedByMe_2.value.cannotAnswerReason.includes("绑定身份") ? (openBlock(), createElementBlock("button", {
          key: 1,
          class: "vx-btn vx-btn--sm",
          style: {
            "margin-left": "10px"
          },
          type: "button",
          onClick: renderCache[6] || (renderCache[6] = input_14 => isNumValue_6.value = !0)
        }, " 去登记身份 ")) : createCommentVNode("", !0) : (openBlock(), createElementBlock("button", {
          key: 0,
          class: "vx-btn vx-btn--sm",
          style: {
            "margin-left": "10px"
          },
          type: "button",
          onClick: renderCache[5] || (renderCache[5] = input_15 => unref(useUserStore1).openLoginModal())
        }, " 登录 "))])) : createCommentVNode("", !0), createElementVNode("div", {
          class: normalizeClass(["answers-collapse", {
            "answers-collapse--closed": isNumValue_2.value
          }])
        }, [createElementVNode("div", answersInnerProps, [favoritedByMe_2.value.answers.length === 0 ? (openBlock(), createElementBlock("div", vxEmptyProps, " 还没有人交卷，第一份答卷等你来写 ")) : computedState_4.value.length === 0 ? (openBlock(), createElementBlock("div", vxEmptyProps_2, " 没有「" + toDisplayString(computedState_3.value) + "」的答卷，换个身份看看 ", 1)) : createCommentVNode("", !0), createVNode(TransitionGroup, {
          name: "ans",
          tag: "div",
          class: "answers-list"
        }, {
          default: withCtx(() => [(openBlock(!0), createElementBlock(Fragment, null, renderList(computedState_4.value, answererIdentity_2 => (openBlock(), createElementBlock("div", {
            key: answererIdentity_2.id,
            class: "vx-answer-item"
          }, [createElementVNode("span", {
            class: normalizeClass(["vx-answer-who", `vx-id-${answererIdentity_2.answererIdentity}`])
          }, [createVNode(IdentityIcon, {
            identity: answererIdentity_2.answererIdentity,
            size: 15
          }, null, 8, ["identity"]), createTextVNode(toDisplayString(answererIdentity_2.answererIdentityLabel), 1), answererIdentity_2.mine ? (openBlock(), createElementBlock(Fragment, {
            key: 0
          }, [createTextVNode("（我）")], 64)) : createCommentVNode("", !0), renderCache[24] || (renderCache[24] = createTextVNode(" 答： ", -1))], 2), createElementVNode("button", {
            class: normalizeClass(["like-btn", {
              "like-btn--on": answererIdentity_2.likedByMe
            }]),
            type: "button",
            "aria-label": answererIdentity_2.likedByMe ? "取消点赞" : "点赞",
            onClick: input_16 => helperFn8(answererIdentity_2)
          }, [renderCache[25] || (renderCache[25] = createElementVNode("span", {
            class: "like-seal"
          }, "赞", -1)), answererIdentity_2.likeCount > 0 ? (openBlock(), createElementBlock("span", likeCountProps, toDisplayString(answererIdentity_2.likeCount), 1)) : createCommentVNode("", !0)], 10, arialabelclickProps), answererIdentity_2.mine ? createCommentVNode("", !0) : (openBlock(), createElementBlock("button", {
            key: 0,
            class: "report-btn report-btn--inline",
            type: "button",
            onClick: item_12 => helperFn12(2, answererIdentity_2.id, answererIdentity_2.content)
          }, " 举报 ", 8, clickProps)), createElementVNode("div", vxAnswerTextProps, toDisplayString(answererIdentity_2.content), 1)]))), 128))]),
          _: 1
        })])], 2)])])) : createCommentVNode("", !0), createVNode(scopedStyle_zb2)]), createVNode(Transition, {
          name: "vx-modal"
        }, {
          default: withCtx(() => [isNumValue_6.value ? (openBlock(), createBlock(IdentityBindModalScoped, {
            key: 0,
            onBound: onBound_2,
            onClose: renderCache[7] || (renderCache[7] = input_18 => isNumValue_6.value = !1)
          })) : createCommentVNode("", !0)]),
          _: 1
        }), createVNode(Transition, {
          name: "vx-modal"
        }, {
          default: withCtx(() => [entryOptions.value ? (openBlock(), createElementBlock("div", {
            key: 0,
            class: "vx-modal-mask",
            onClick: renderCache[10] || (renderCache[10] = withModifiers(input_19 => entryOptions.value = null, ["self"]))
          }, [createElementVNode("div", vxModalProps, [createElementVNode("div", vxExamHeadProps_2, [createElementVNode("h3", null, "举报" + toDisplayString(entryOptions.value.type === 1 ? "这道题" : "这份答卷"), 1)]), createElementVNode("p", reportQuoteProps, "「" + toDisplayString(entryOptions.value.summary.length > 60 ? entryOptions.value.summary.slice(0, 60) + "…" : entryOptions.value.summary) + "」", 1), renderCache[27] || (renderCache[27] = createElementVNode("div", {
            class: "vx-field-label"
          }, "理 由（选填）", -1)), withDirectives(createElementVNode("textarea", {
            "onUpdate:modelValue": renderCache[8] || (renderCache[8] = input_20 => refVal13.value = input_20),
            class: "vx-textarea",
            rows: "3",
            maxlength: VoicesQuestionDetailPageConst1 + 20,
            placeholder: "说说哪里不合适…"
          }, null, 8, maxlengthProps_2), [[vModelText, refVal13.value]]), createElementVNode("div", {
            class: normalizeClass(["vx-char-count", {
              "vx-char-count--over": refVal13.value.trim().length > VoicesQuestionDetailPageConst1
            }])
          }, toDisplayString(refVal13.value.trim().length) + " / " + toDisplayString(VoicesQuestionDetailPageConst1), 3), createElementVNode("div", reportActionsProps, [createElementVNode("button", {
            class: "vx-btn vx-btn--sm",
            type: "button",
            onClick: renderCache[9] || (renderCache[9] = input_21 => entryOptions.value = null)
          }, "取消"), createElementVNode("button", {
            class: "vx-btn vx-btn--red vx-btn--sm",
            type: "button",
            disabled: disabledFilter.value,
            onClick: onClick_6
          }, [disabledFilter.value ? (openBlock(), createElementBlock(Fragment, {
            key: 0
          }, [createVNode(VxPenScoped), renderCache[26] || (renderCache[26] = createTextVNode(" 提交中…", -1))], 64)) : (openBlock(), createElementBlock(Fragment, {
            key: 1
          }, [createTextVNode("提交举报")], 64))], 8, disabledProps_2)])])])) : createCommentVNode("", !0)]),
          _: 1
        }), createVNode(Transition, {
          name: "vx-modal"
        }, {
          default: withCtx(() => [isNumValue_4.value && favoritedByMe_2.value ? (openBlock(), createElementBlock("div", {
            key: 0,
            class: "vx-modal-mask",
            onClick: renderCache[12] || (renderCache[12] = withModifiers(input_22 => isNumValue_4.value = !1, ["self"]))
          }, [createElementVNode("div", vxModalProps_2, [renderCache[28] || (renderCache[28] = createElementVNode("div", {
            class: "vx-exam-head"
          }, [createElementVNode("h3", null, "只看谁的答卷")], -1)), createElementVNode("div", viewOptionsProps, [createElementVNode("button", {
            class: normalizeClass(["view-option", {
              "view-option--active": refVal8.value === 0
            }]),
            type: "button",
            onClick: renderCache[11] || (renderCache[11] = input_23 => {
              refVal8.value = 0, isNumValue_4.value = !1;
            })
          }, " 所有都看 ", 2), (openBlock(!0), createElementBlock(Fragment, null, renderList(favoritedByMe_2.value.targetIdentities, listItem_2 => (openBlock(), createElementBlock("button", {
            key: listItem_2,
            class: normalizeClass(["view-option", {
              "view-option--active": refVal8.value === listItem_2
            }]),
            type: "button",
            onClick: input_24 => {
              refVal8.value = listItem_2, isNumValue_4.value = !1;
            }
          }, [createVNode(IdentityIcon, {
            identity: listItem_2,
            size: 16
          }, null, 8, ["identity"]), createTextVNode(toDisplayString(unref(helper_zb59)(listItem_2)), 1)], 10, clickProps_2))), 128))])])])) : createCommentVNode("", !0)]),
          _: 1
        }), createVNode(VxNoticeHostScoped)]);
      };
    }
  }),
  Ot = applyScopeId(At, [["__scopeId", "data-v-eaeecdfb"]]);

export { Ot }
export default Ot
</script>
