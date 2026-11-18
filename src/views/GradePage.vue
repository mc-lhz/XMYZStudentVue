<script>
/**
 * GradePage —— 逆向还原组件
 * 来源 chunk: GradePage-BbPP7xQB.js
 * 路由: /grade   name=grade   层级=1   需登录=是
 * 职责: 分数查询
 * 说明: 保留原编译后的 render 函数（真实 Vue3 运行时 API 调用）。
 *       转写为 template 风险极高且无法保证与原始 DOM/动画 100% 一致，
 *       故按还原规范保留 render 并标注；setup 业务逻辑为原产物逐句还原。
 */
/*!
 * 页面模块：分数查询（GradePage）
 * 路由：/grade   name=grade   层级=1   需登录=是
 * 功能：登录后的「分数查询」页面，承载该业务模块的视图与交互逻辑。
 * 来源：assets/GradePage-BbPP7xQB.js    站点：https://xmyzstudent.com/    日期：2026-07-21
 */
/* 导入：应用入口模块 —— Vue 运行时渲染辅助 / 全局状态(useUserStore) / 路由(useRouter) / Toast(useToast) 等 */
import { defineComponent, useUserStore, ref, watch, onMounted, useRouter, createElementBlock, createVNode, createElementVNode, Fragment, createStaticVNode, createCommentVNode, toDisplayString, withModifiers, withDirectives, vModelText, normalizeClass, renderList, withCtx, Transition, useToast, unref, resolveComponentLoose, openBlock, applyScopeId } from "@/shared/runtime";
/* 导入：本地模块 grade（站点内功能模块） */
import { getGradeStatus, getGradeExams, getGradeTypeName as getGradeTypeName, bindGrade as bindGrade, unbindGrade as unbindGrade } from "@/api/grade";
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
  loadingContainerProps = {
    key: 0,
    class: "loading-container"
  },
  bindSectionProps = {
    key: 0,
    class: "bind-section"
  },
  bindCardProps = {
    class: "bind-card"
  },
  bindErrorProps = {
    key: 0,
    class: "bind-error"
  },
  formGroupProps = {
    class: "form-group"
  },
  disabledProps = ["disabled"],
  formGroupProps_2 = {
    class: "form-group"
  },
  disabledProps_2 = ["disabled"],
  formGroupProps_3 = {
    class: "form-group"
  },
  roleOptionsProps = {
    class: "role-options"
  },
  disabledProps_3 = ["disabled"],
  disabledProps_4 = ["disabled"],
  disabledProps_5 = ["disabled"],
  bindingInfoSectionProps = {
    class: "binding-info-section"
  },
  bindingInfoCardProps = {
    class: "binding-info-card"
  },
  bindingInfoLeftProps = {
    class: "binding-info-left"
  },
  bindingTextProps = {
    class: "binding-text"
  },
  bindingAccountProps = {
    class: "binding-account"
  },
  examListSectionProps = {
    class: "exam-list-section"
  },
  emptyStateProps = {
    key: 0,
    class: "empty-state"
  },
  examListProps = {
    key: 1,
    class: "exam-list"
  },
  clickProps = ["onClick"],
  examMainProps = {
    class: "exam-main"
  },
  examHeaderProps = {
    class: "exam-header"
  },
  examNameProps = {
    class: "exam-name"
  },
  examTypeProps = {
    class: "exam-type"
  },
  examTimeProps = {
    class: "exam-time"
  },
  examStatsProps = {
    class: "exam-stats"
  },
  statItemProps = {
    class: "stat-item score"
  },
  statValueProps = {
    class: "stat-value"
  },
  statLabelProps = {
    class: "stat-label"
  },
  statItemProps_2 = {
    class: "stat-item"
  },
  statValueProps_2 = {
    class: "stat-value"
  },
  statItemProps_3 = {
    class: "stat-item"
  },
  statValueProps_3 = {
    class: "stat-value"
  },
  examProgressProps = {
    class: "exam-progress"
  },
  disabledProps_6 = ["disabled"],
  modalActionsProps = {
    class: "modal-actions"
  },
  disabledProps_7 = ["disabled"],
  disabledProps_8 = ["disabled"],
  Wa = 10,
  Xa = defineComponent({
    __name: "GradePage",
    setup(input) {
      const useRouter1 = useRouter(),
        useUserStore1 = useUserStore(),
        useToast1 = useToast(),
        isNumValue = ref(!0),
        boundOptions = ref(null),
        list_2 = ref([]),
        refVal4 = ref(1),
        totalCount_2 = ref(0),
        disabledFilter = ref(!1),
        accountOptions = ref({
          account: "",
          password: "",
          roleType: 1
        }),
        disabledFilter_2 = ref(!1),
        message_2 = ref(""),
        isNumValue_4 = ref(!1),
        disabledFilter_3 = ref(!1);
      async function loadData() {
        try {
          const gradeStatusResponse = await getGradeStatus();
          gradeStatusResponse.data.code === 200 ? (boundOptions.value = gradeStatusResponse.data.data, boundOptions.value?.bound && (await loadData_2())) : useToast1.error(gradeStatusResponse.data.message || "获取绑定状态失败");
        } catch {
          useToast1.error("网络错误，请稍后重试");
        } finally {
          isNumValue.value = !1;
        }
      }
      async function loadData_2(input_2 = !1) {
        input_2 && (disabledFilter.value = !0);
        try {
          const numValueSum = input_2 ? refVal4.value + 1 : 1,
            gradeExamsResponse = await getGradeExams(numValueSum, Wa);
          gradeExamsResponse.data.code === 200 ? (input_2 ? (list_2.value = [...list_2.value, ...gradeExamsResponse.data.data.list], refVal4.value = numValueSum) : (list_2.value = gradeExamsResponse.data.data.list, refVal4.value = 1), totalCount_2.value = gradeExamsResponse.data.data.totalCount) : useToast1.error(gradeExamsResponse.data.message || "获取考试列表失败");
        } catch {
          useToast1.error("网络错误，请稍后重试");
        } finally {
          disabledFilter.value = !1;
        }
      }
      async function loadData_3() {
        if (!accountOptions.value.account.trim()) {
          message_2.value = "请输入账号";
          return;
        }
        if (!accountOptions.value.password.trim()) {
          message_2.value = "请输入密码";
          return;
        }
        disabledFilter_2.value = !0, message_2.value = "";
        try {
          const gradeResponse = await bindGrade({
            account: accountOptions.value.account.trim(),
            password: accountOptions.value.password,
            roleType: accountOptions.value.roleType
          });
          gradeResponse.data.code === 200 ? (useToast1.success("绑定成功"), boundOptions.value = gradeResponse.data.data, await loadData_2()) : message_2.value = gradeResponse.data.message || "绑定失败";
        } catch {
          message_2.value = "网络错误，请稍后重试";
        } finally {
          disabledFilter_2.value = !1;
        }
      }
      function onClick_2() {
        isNumValue_4.value = !0;
      }
      async function onClick_3() {
        disabledFilter_3.value = !0;
        try {
          const unbindGradeResult = await unbindGrade();
          unbindGradeResult.data.code === 200 ? (useToast1.success("解绑成功"), boundOptions.value = {
            bound: !1,
            account: null,
            name: null,
            studentId: null,
            roleType: null,
            bindTime: null
          }, list_2.value = [], isNumValue_4.value = !1, accountOptions.value = {
            account: "",
            password: "",
            roleType: 1
          }) : useToast1.error(unbindGradeResult.data.message || "解绑失败");
        } catch {
          useToast1.error("网络错误，请稍后重试");
        } finally {
          disabledFilter_3.value = !1;
        }
      }
      function onClick_4() {
        isNumValue_4.value = !1;
      }
      function navigateTo(targetId) {
        useRouter1.push(`/grade/${targetId}`);
      }
      function helperFn8(input_4) {
        return new Date(input_4).toLocaleDateString("zh-CN", {
          year: "numeric",
          month: "long",
          day: "numeric"
        });
      }
      function calcValue(input_5, extra) {
        return Math.round(input_5 / extra * 100);
      }
      function helperFn10() {
        return list_2.value.length < totalCount_2.value;
      }
      return watch(() => useUserStore1.isLoggedIn, watchSource => {
        watchSource && loadData();
      }), onMounted(() => {
        if (!useUserStore1.isLoggedIn) {
          useUserStore1.openLoginModal("请先登录以查看成绩"), useRouter1.push("/");
          return;
        }
        loadData();
      }), /* 渲染函数：构建组件模板 DOM 结构 */(renderContext, renderCache) => (openBlock(), createElementBlock("div", pageContainerProps, [createVNode(PageHeader, {
        "back-to": "/"
      }), createElementVNode("main", pageContentProps, [createElementVNode("div", contentContainerProps, [createElementVNode("div", breadcrumbWrapperProps, [createVNode(PageBreadcrumb)]), isNumValue.value ? (openBlock(), createElementBlock("div", loadingContainerProps, [...(renderCache[6] || (renderCache[6] = [createElementVNode("div", {
        class: "loading-spinner"
      }, null, -1), createElementVNode("p", null, "加载中...", -1)]))])) : (openBlock(), createElementBlock(Fragment, {
        key: 1
      }, [renderCache[21] || (renderCache[21] = createElementVNode("div", {
        class: "page-header-section"
      }, [createElementVNode("h1", {
        class: "page-title"
      }, "分数查询"), createElementVNode("p", {
        class: "page-desc"
      }, "查看你的好分数考试成绩")], -1)), boundOptions.value?.bound ? (openBlock(), createElementBlock(Fragment, {
        key: 1
      }, [createElementVNode("section", bindingInfoSectionProps, [createElementVNode("div", bindingInfoCardProps, [createElementVNode("div", bindingInfoLeftProps, [renderCache[13] || (renderCache[13] = createElementVNode("div", {
        class: "binding-icon"
      }, [createElementVNode("svg", {
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        "stroke-width": "2"
      }, [createElementVNode("path", {
        d: "M22 11.08V12a10 10 0 1 1-5.93-9.14"
      }), createElementVNode("polyline", {
        points: "22 4 12 14.01 9 11.01"
      })])], -1)), createElementVNode("div", bindingTextProps, [renderCache[12] || (renderCache[12] = createElementVNode("span", {
        class: "binding-label"
      }, "已绑定账号", -1)), createElementVNode("span", bindingAccountProps, toDisplayString(boundOptions.value.account), 1)])]), createElementVNode("button", {
        class: "unbind-btn",
        onClick: onClick_2
      }, " 解绑 ")])]), createElementVNode("section", examListSectionProps, [renderCache[20] || (renderCache[20] = createElementVNode("h2", {
        class: "section-title"
      }, "考试记录", -1)), list_2.value.length === 0 ? (openBlock(), createElementBlock("div", emptyStateProps, [...(renderCache[14] || (renderCache[14] = [createStaticVNode('<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" data-v-40a4fe53><path d="M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2" data-v-40a4fe53></path><rect x="9" y="3" width="6" height="4" rx="1" data-v-40a4fe53></rect><line x1="9" y1="12" x2="15" y2="12" data-v-40a4fe53></line><line x1="9" y1="16" x2="13" y2="16" data-v-40a4fe53></line></svg><p data-v-40a4fe53>暂无考试记录</p>', 2)]))])) : (openBlock(), createElementBlock("div", examListProps, [(openBlock(!0), createElementBlock(Fragment, null, renderList(list_2.value, examId_2 => (openBlock(), createElementBlock("div", {
        key: examId_2.examId,
        class: "exam-card",
        onClick: input_7 => navigateTo(examId_2.examId)
      }, [createElementVNode("div", examMainProps, [createElementVNode("div", examHeaderProps, [createElementVNode("h3", examNameProps, toDisplayString(examId_2.name), 1), createElementVNode("span", examTypeProps, toDisplayString(unref(getGradeTypeName)(examId_2.type)), 1)]), createElementVNode("div", examTimeProps, toDisplayString(helperFn8(examId_2.time)), 1)]), createElementVNode("div", examStatsProps, [createElementVNode("div", statItemProps, [createElementVNode("span", statValueProps, toDisplayString(examId_2.score), 1), createElementVNode("span", statLabelProps, "/ " + toDisplayString(examId_2.manfen), 1)]), renderCache[17] || (renderCache[17] = createElementVNode("div", {
        class: "stat-divider"
      }, null, -1)), createElementVNode("div", statItemProps_2, [createElementVNode("span", statValueProps_2, toDisplayString(examId_2.classRank), 1), renderCache[15] || (renderCache[15] = createElementVNode("span", {
        class: "stat-label"
      }, "班级名次", -1))]), renderCache[18] || (renderCache[18] = createElementVNode("div", {
        class: "stat-divider"
      }, null, -1)), createElementVNode("div", statItemProps_3, [createElementVNode("span", statValueProps_3, toDisplayString(examId_2.gradeRank), 1), renderCache[16] || (renderCache[16] = createElementVNode("span", {
        class: "stat-label"
      }, "年级名次", -1))])]), createElementVNode("div", examProgressProps, [createElementVNode("div", {
        class: "progress-bar",
        style: resolveComponentLoose({
          width: calcValue(examId_2.score, examId_2.manfen) + "%"
        })
      }, null, 4)]), renderCache[19] || (renderCache[19] = createElementVNode("svg", {
        class: "exam-arrow",
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        "stroke-width": "2"
      }, [createElementVNode("polyline", {
        points: "9 18 15 12 9 6"
      })], -1))], 8, clickProps))), 128)), helperFn10() ? (openBlock(), createElementBlock("button", {
        key: 0,
        class: "load-more-btn",
        disabled: disabledFilter.value,
        onClick: renderCache[4] || (renderCache[4] = input_8 => loadData_2(!0))
      }, toDisplayString(disabledFilter.value ? "加载中..." : `加载更多 (${totalCount_2.value - list_2.value.length}条)`), 9, disabledProps_6)) : createCommentVNode("", !0)]))])], 64)) : (openBlock(), createElementBlock("section", bindSectionProps, [createElementVNode("div", bindCardProps, [renderCache[10] || (renderCache[10] = createStaticVNode('<div class="bind-icon" data-v-40a4fe53><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" data-v-40a4fe53><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" data-v-40a4fe53></path><circle cx="9" cy="7" r="4" data-v-40a4fe53></circle><line x1="19" y1="8" x2="19" y2="14" data-v-40a4fe53></line><line x1="22" y1="11" x2="16" y2="11" data-v-40a4fe53></line></svg></div><h2 class="bind-title" data-v-40a4fe53>绑定好分数账号</h2><p class="bind-desc" data-v-40a4fe53>绑定后可以查看你的考试成绩和排名</p>', 3)), message_2.value ? (openBlock(), createElementBlock("div", bindErrorProps, toDisplayString(message_2.value), 1)) : createCommentVNode("", !0), createElementVNode("form", {
        class: "bind-form",
        onSubmit: withModifiers(loadData_3, ["prevent"])
      }, [createElementVNode("div", formGroupProps, [renderCache[7] || (renderCache[7] = createElementVNode("label", {
        class: "form-label"
      }, "账号（手机号）", -1)), withDirectives(createElementVNode("input", {
        "onUpdate:modelValue": renderCache[0] || (renderCache[0] = input_9 => accountOptions.value.account = input_9),
        type: "text",
        class: "form-input",
        placeholder: "请输入好分数账号",
        disabled: disabledFilter_2.value
      }, null, 8, disabledProps), [[vModelText, accountOptions.value.account]])]), createElementVNode("div", formGroupProps_2, [renderCache[8] || (renderCache[8] = createElementVNode("label", {
        class: "form-label"
      }, "密码", -1)), withDirectives(createElementVNode("input", {
        "onUpdate:modelValue": renderCache[1] || (renderCache[1] = input_10 => accountOptions.value.password = input_10),
        type: "password",
        class: "form-input",
        placeholder: "请输入好分数密码",
        disabled: disabledFilter_2.value
      }, null, 8, disabledProps_2), [[vModelText, accountOptions.value.password]])]), createElementVNode("div", formGroupProps_3, [renderCache[9] || (renderCache[9] = createElementVNode("label", {
        class: "form-label"
      }, "角色", -1)), createElementVNode("div", roleOptionsProps, [createElementVNode("button", {
        type: "button",
        class: normalizeClass(["role-btn", {
          active: accountOptions.value.roleType === 1
        }]),
        disabled: disabledFilter_2.value,
        onClick: renderCache[2] || (renderCache[2] = input_11 => accountOptions.value.roleType = 1)
      }, " 学生 ", 10, disabledProps_3), createElementVNode("button", {
        type: "button",
        class: normalizeClass(["role-btn", {
          active: accountOptions.value.roleType === 2
        }]),
        disabled: disabledFilter_2.value,
        onClick: renderCache[3] || (renderCache[3] = input_12 => accountOptions.value.roleType = 2)
      }, " 家长 ", 10, disabledProps_4)])]), createElementVNode("button", {
        type: "submit",
        class: "bind-submit-btn",
        disabled: disabledFilter_2.value
      }, toDisplayString(disabledFilter_2.value ? "绑定中..." : "绑定账号"), 9, disabledProps_5)], 32), renderCache[11] || (renderCache[11] = createStaticVNode('<div class="bind-tips" data-v-40a4fe53><div class="tips-header" data-v-40a4fe53><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" data-v-40a4fe53><circle cx="12" cy="12" r="10" data-v-40a4fe53></circle><line x1="12" y1="16" x2="12" y2="12" data-v-40a4fe53></line><line x1="12" y1="8" x2="12.01" y2="8" data-v-40a4fe53></line></svg><span data-v-40a4fe53>温馨提示</span></div><ul class="tips-list" data-v-40a4fe53><li data-v-40a4fe53>好分数账号是厦门一中平时考试时使用的第三方平台，账号所有权均属于好分数。</li><li data-v-40a4fe53>你无法在这里修改好分数密码，如果遗忘了账号密码，请前往<strong data-v-40a4fe53>好分数官方 App</strong> 处理。</li><li data-v-40a4fe53>如果提示&quot;密码过于简单&quot;，也请前往好分数 App 进行更改。</li><li data-v-40a4fe53>好分数账号仅用于查分，只有拥有<strong data-v-40a4fe53>好分数会员</strong>的账号可以查看排名。</li><li data-v-40a4fe53>我们无法从好分数会员中获得任何收益，好分数与我们没有任何关系。</li></ul></div>', 1))])]))], 64))])]), createVNode(PageFooter), createVNode(Transition, {
        name: "modal-fade"
      }, {
        default: withCtx(() => [isNumValue_4.value ? (openBlock(), createElementBlock("div", {
          key: 0,
          class: "modal-overlay",
          onClick: onClick_4
        }, [createVNode(Transition, {
          name: "modal-scale"
        }, {
          default: withCtx(() => [isNumValue_4.value ? (openBlock(), createElementBlock("div", {
            key: 0,
            class: "modal-content",
            onClick: renderCache[5] || (renderCache[5] = withModifiers(() => {}, ["stop"]))
          }, [renderCache[22] || (renderCache[22] = createElementVNode("h3", {
            class: "modal-title"
          }, "确认解绑", -1)), renderCache[23] || (renderCache[23] = createElementVNode("p", {
            class: "modal-message"
          }, " 确定要解绑好分数账号吗？解绑后需要重新绑定才能查看成绩。 ", -1)), createElementVNode("div", modalActionsProps, [createElementVNode("button", {
            class: "modal-btn cancel",
            onClick: onClick_4,
            disabled: disabledFilter_3.value
          }, "取消", 8, disabledProps_7), createElementVNode("button", {
            class: "modal-btn confirm",
            onClick: onClick_3,
            disabled: disabledFilter_3.value
          }, toDisplayString(disabledFilter_3.value ? "解绑中..." : "确定"), 9, disabledProps_8)])])) : createCommentVNode("", !0)]),
          _: 1
        })])) : createCommentVNode("", !0)]),
        _: 1
      })]));
    }
  }),
  ns = applyScopeId(Xa, [["__scopeId", "data-v-40a4fe53"]]);

export { ns }
export default ns
</script>
