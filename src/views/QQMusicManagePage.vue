<script>
/**
 * QQMusicManagePage —— 逆向还原组件
 * 来源 chunk: QQMusicManagePage-BvEVvNXb.js
 * 路由: /admin/qqmusic   name=admin-qqmusic   层级=2   需登录=是
 * 职责: QQ音乐管理
 * 说明: 保留原编译后的 render 函数（真实 Vue3 运行时 API 调用）。
 *       转写为 template 风险极高且无法保证与原始 DOM/动画 100% 一致，
 *       故按还原规范保留 render 并标注；setup 业务逻辑为原产物逐句还原。
 */
/*!
 * 页面模块：QQ音乐管理（QQMusicManagePage）
 * 路由：/admin/qqmusic   name=admin-qqmusic   层级=2   需登录=是
 * 功能：登录后的「QQ音乐管理」页面，承载该业务模块的视图与交互逻辑。
 * 来源：assets/QQMusicManagePage-BvEVvNXb.js    站点：https://xmyzstudent.com/    日期：2026-07-21
 */
/* 导入：应用入口模块 —— Vue 运行时渲染辅助 / 全局状态(useUserStore) / 路由(useRouter) / Toast(useToast) 等 */
import { http, defineComponent, useUserStore, ref, computed, onMounted, useToast, useRouter, onUnmounted, createElementBlock, createVNode, createElementVNode, createStaticVNode, Fragment, createCommentVNode, normalizeClass, toDisplayString, createTextVNode, withCtx, Transition, withModifiers, openBlock, applyScopeId } from "@/shared/runtime";
/* 导入：通用组件 —— 页面公共头部组件 */
import { PageHeader } from "@/components/PageHeader.vue";
/* 导入：通用组件 —— 页面公共底部组件 */
import { PageFooter } from "@/components/PageFooter.vue";
/* 导入：通用组件 —— 面包屑导航组件 */
import { PageBreadcrumb } from "@/components/PageBreadcrumb.vue";
function getAuthQrcode() {
  return http.get("/qqmusic/auth/qrcode");
}
function getQrcodeStatus(qrKey_3) {
  return http.get("/qqmusic/auth/qrcode/status", {
    params: {
      qrKey: qrKey_3
    }
  });
}
function getAuthStatus() {
  return http.get("/qqmusic/auth/status");
}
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
  statusCardProps = {
    class: "status-card"
  },
  statusHeaderProps = {
    class: "status-header"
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
  staticProps2 = {
    key: 2,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    "stroke-width": "2"
  },
  statusTextProps = {
    class: "status-text"
  },
  statusDescProps = {
    class: "status-desc"
  },
  statusDetailsProps = {
    key: 0,
    class: "status-details"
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
  detailItemProps_3 = {
    class: "detail-item"
  },
  detailValueProps_2 = {
    class: "detail-value"
  },
  statusActionsProps = {
    class: "status-actions"
  },
  disabledProps = ["disabled"],
  qrcodeContainerProps = {
    class: "qrcode-container"
  },
  qrcodeLoadingProps = {
    key: 0,
    class: "qrcode-loading"
  },
  srcProps = ["src"],
  qrcodeOverlayProps = {
    key: 0,
    class: "qrcode-overlay"
  },
  qrcodeTimerProps = {
    key: 0,
    class: "qrcode-timer"
  },
  srcProps_2 = ["src"],
  modalActionsProps = {
    class: "modal-actions"
  },
  disabledProps_2 = ["disabled"],
  Te = defineComponent({
    __name: "QQMusicManagePage",
    setup(input_2) {
      const useRouter1 = useRouter(),
        useUserStore1 = useUserStore(),
        useToast1 = useToast(),
        disabledFilter = ref(!0),
        loggedIn_2 = ref(null),
        isNumValue_2 = ref(!1),
        qrKey_2 = ref(null),
        user = ref(null),
        disabledFilter_2 = ref(!1),
        refVal7 = ref(null),
        refVal8 = ref(null),
        expiresIn_2 = ref(0),
        computedState = computed(() => loggedIn_2.value ? loggedIn_2.value.loggedIn ? loggedIn_2.value.expired ? {
          status: "expired",
          label: "已过期",
          class: "status-error",
          desc: "凭证已过期，请重新登录"
        } : (loggedIn_2.value.remainingSeconds || 0) < 3600 ? {
          status: "expiring",
          label: "即将过期",
          class: "status-warning",
          desc: "凭证即将过期，建议重新登录"
        } : {
          status: "normal",
          label: "正常",
          class: "status-success",
          desc: "凭证有效"
        } : {
          status: "not-logged",
          label: "未登录",
          class: "status-error",
          desc: "尚未登录QQ音乐账号"
        } : {
          status: "unknown",
          label: "未知",
          class: "status-unknown",
          desc: "无法获取状态信息"
        }),
        computedState_2 = computed(() => {
          if (!user.value) return "等待扫描";
          switch (user.value.code) {
            case 0:
              return "登录成功";
            case 66:
              return "等待扫描二维码";
            case 67:
              return user.value.nickname ? `${user.value.nickname} 已扫码，请在手机上确认` : "已扫码，请在手机上确认";
            case 65:
              return "二维码已过期，请刷新";
            case 68:
              return "用户取消登录";
            default:
              return "未知状态";
          }
        }),
        computedState_3 = computed(() => {
          if (!user.value) return "";
          switch (user.value.code) {
            case 0:
              return "status-success";
            case 66:
              return "";
            case 67:
              return "status-info";
            case 65:
            case 68:
              return "status-error";
            default:
              return "";
          }
        });
      function checkCondition(input_3) {
        if (input_3 === null || input_3 <= 0) return "已过期";
        const localValue = Math.floor(input_3 / 86400),
          roundedValue = Math.floor(input_3 % 86400 / 3600),
          roundedValue_2 = Math.floor(input_3 % 3600 / 60);
        return localValue > 0 ? `${localValue}天${roundedValue}小时` : roundedValue > 0 ? `${roundedValue}小时${roundedValue_2}分钟` : `${roundedValue_2}分钟`;
      }
      function formatValue(input_4) {
        return input_4 ? new Date(input_4 * 1e3).toLocaleString("zh-CN", {
          year: "numeric",
          month: "2-digit",
          day: "2-digit",
          hour: "2-digit",
          minute: "2-digit"
        }) : "未知";
      }
      async function onClick_2() {
        disabledFilter.value = !0;
        try {
          const getAuthStatusResult = await getAuthStatus();
          getAuthStatusResult.data.code === 200 ? loggedIn_2.value = getAuthStatusResult.data.data : useToast1.error(getAuthStatusResult.data.message || "获取登录状态失败");
        } catch {
          useToast1.error("获取登录状态失败");
        } finally {
          disabledFilter.value = !1;
        }
      }
      async function onClick_3() {
        isNumValue_2.value = !0, user.value = null, await onClick_5();
      }
      function onClick_4() {
        isNumValue_2.value = !1, stopTimer_2(), stopTimer(), qrKey_2.value = null, user.value = null;
      }
      async function onClick_5() {
        disabledFilter_2.value = !0, stopTimer_2(), stopTimer(), user.value = null;
        try {
          const getAuthQrcodeResult = await getAuthQrcode();
          getAuthQrcodeResult.data.code === 200 ? (qrKey_2.value = getAuthQrcodeResult.data.data, expiresIn_2.value = getAuthQrcodeResult.data.data.expiresIn, startTimer(), startTimer_2()) : useToast1.error(getAuthQrcodeResult.data.message || "获取二维码失败");
        } catch {
          useToast1.error("获取二维码失败");
        } finally {
          disabledFilter_2.value = !1;
        }
      }
      function startTimer() {
        stopTimer(), refVal8.value = window.setInterval(() => {
          expiresIn_2.value > 0 ? expiresIn_2.value-- : stopTimer();
        }, 1e3);
      }
      function stopTimer() {
        refVal8.value && (clearInterval(refVal8.value), refVal8.value = null);
      }
      function startTimer_2() {
        qrKey_2.value?.qrKey && (refVal7.value = window.setInterval(async () => {
          if (!qrKey_2.value?.qrKey) {
            stopTimer_2();
            return;
          }
          try {
            const getQrcodeStatusResult = await getQrcodeStatus(qrKey_2.value.qrKey);
            if (getQrcodeStatusResult.data.code === 200) switch (user.value = getQrcodeStatusResult.data.data, getQrcodeStatusResult.data.data.code) {
              case 0:
                stopTimer_2(), stopTimer(), useToast1.success("登录成功"), onClick_4(), await onClick_2();
                break;
              case 65:
              case 68:
                stopTimer_2(), stopTimer();
                break;
            }
          } catch (value) {
            console.error("Check QR code status failed:", value);
          }
        }, 2e3));
      }
      function stopTimer_2() {
        refVal7.value && (clearInterval(refVal7.value), refVal7.value = null);
      }
      return onMounted(() => {
        if (!useUserStore1.isLoggedIn || !useUserStore1.canManageCampaigns) {
          useToast1.error("无权访问此页面"), useRouter1.push("/");
          return;
        }
        onClick_2();
      }), onUnmounted(() => {
        stopTimer_2(), stopTimer();
      }), /* 渲染函数：构建组件模板 DOM 结构 */(renderContext, renderCache) => (openBlock(), createElementBlock("div", pageContainerProps, [createVNode(PageHeader, {
        "back-to": "/"
      }), createElementVNode("main", pageContentProps, [createElementVNode("div", contentContainerProps, [createElementVNode("div", breadcrumbWrapperProps, [createVNode(PageBreadcrumb)]), renderCache[11] || (renderCache[11] = createStaticVNode('<div class="page-header-section" data-v-d049d8e2><div class="header-main" data-v-d049d8e2><div class="header-text" data-v-d049d8e2><h1 class="page-title" data-v-d049d8e2>QQ音乐管理</h1><p class="page-subtitle" data-v-d049d8e2>管理QQ音乐账号登录状态</p></div></div></div>', 1)), disabledFilter.value ? (openBlock(), createElementBlock("div", loadingContainerProps, [...(renderCache[1] || (renderCache[1] = [createElementVNode("div", {
        class: "loading-spinner"
      }, null, -1), createElementVNode("p", null, "加载中...", -1)]))])) : (openBlock(), createElementBlock(Fragment, {
        key: 1
      }, [createElementVNode("div", statusCardProps, [createElementVNode("div", statusHeaderProps, [createElementVNode("div", {
        class: normalizeClass(["status-icon", computedState.value.class])
      }, [computedState.value.status === "normal" ? (openBlock(), createElementBlock("svg", staticProps0, [...(renderCache[2] || (renderCache[2] = [createElementVNode("path", {
        d: "M22 11.08V12a10 10 0 1 1-5.93-9.14"
      }, null, -1), createElementVNode("polyline", {
        points: "22 4 12 14.01 9 11.01"
      }, null, -1)]))])) : computedState.value.status === "expiring" ? (openBlock(), createElementBlock("svg", staticProps1, [...(renderCache[3] || (renderCache[3] = [createElementVNode("path", {
        d: "M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"
      }, null, -1), createElementVNode("line", {
        x1: "12",
        y1: "9",
        x2: "12",
        y2: "13"
      }, null, -1), createElementVNode("line", {
        x1: "12",
        y1: "17",
        x2: "12.01",
        y2: "17"
      }, null, -1)]))])) : (openBlock(), createElementBlock("svg", staticProps2, [...(renderCache[4] || (renderCache[4] = [createElementVNode("circle", {
        cx: "12",
        cy: "12",
        r: "10"
      }, null, -1), createElementVNode("line", {
        x1: "15",
        y1: "9",
        x2: "9",
        y2: "15"
      }, null, -1), createElementVNode("line", {
        x1: "9",
        y1: "9",
        x2: "15",
        y2: "15"
      }, null, -1)]))]))], 2), createElementVNode("div", statusTextProps, [createElementVNode("span", {
        class: normalizeClass(["status-label", computedState.value.class])
      }, toDisplayString(computedState.value.label), 3), createElementVNode("p", statusDescProps, toDisplayString(computedState.value.desc), 1)])]), loggedIn_2.value?.loggedIn ? (openBlock(), createElementBlock("div", statusDetailsProps, [createElementVNode("div", detailItemProps, [renderCache[5] || (renderCache[5] = createElementVNode("span", {
        class: "detail-label"
      }, "用户ID", -1)), createElementVNode("span", detailValueProps, toDisplayString(loggedIn_2.value.musicid), 1)]), createElementVNode("div", detailItemProps_2, [renderCache[6] || (renderCache[6] = createElementVNode("span", {
        class: "detail-label"
      }, "剩余有效期", -1)), createElementVNode("span", {
        class: normalizeClass(["detail-value", {
          "text-warning": (loggedIn_2.value.remainingSeconds || 0) < 86400
        }])
      }, toDisplayString(checkCondition(loggedIn_2.value.remainingSeconds)), 3)]), createElementVNode("div", detailItemProps_3, [renderCache[7] || (renderCache[7] = createElementVNode("span", {
        class: "detail-label"
      }, "过期时间", -1)), createElementVNode("span", detailValueProps_2, toDisplayString(formatValue(loggedIn_2.value.expiredAt)), 1)])])) : createCommentVNode("", !0), createElementVNode("div", statusActionsProps, [createElementVNode("button", {
        class: "action-button secondary",
        onClick: onClick_2,
        disabled: disabledFilter.value
      }, [...(renderCache[8] || (renderCache[8] = [createElementVNode("svg", {
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        "stroke-width": "2"
      }, [createElementVNode("polyline", {
        points: "23 4 23 10 17 10"
      }), createElementVNode("path", {
        d: "M20.49 15a9 9 0 1 1-2.12-9.36L23 10"
      })], -1), createTextVNode(" 刷新状态 ", -1)]))], 8, disabledProps), createElementVNode("button", {
        class: "action-button primary",
        onClick: onClick_3
      }, [renderCache[9] || (renderCache[9] = createStaticVNode('<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" data-v-d049d8e2><rect x="3" y="3" width="7" height="7" data-v-d049d8e2></rect><rect x="14" y="3" width="7" height="7" data-v-d049d8e2></rect><rect x="3" y="14" width="7" height="7" data-v-d049d8e2></rect><rect x="14" y="14" width="7" height="7" data-v-d049d8e2></rect></svg>', 1)), createTextVNode(" " + toDisplayString(loggedIn_2.value?.loggedIn && !loggedIn_2.value?.expired ? "重新登录" : "扫码登录"), 1)])])]), renderCache[10] || (renderCache[10] = createStaticVNode('<div class="info-card" data-v-d049d8e2><h3 class="info-title" data-v-d049d8e2><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" data-v-d049d8e2><circle cx="12" cy="12" r="10" data-v-d049d8e2></circle><line x1="12" y1="16" x2="12" y2="12" data-v-d049d8e2></line><line x1="12" y1="8" x2="12.01" y2="8" data-v-d049d8e2></line></svg> 使用说明 </h3><ul class="info-list" data-v-d049d8e2><li data-v-d049d8e2>QQ音乐账号用于获取音乐资源，需要保持登录状态</li><li data-v-d049d8e2>登录凭证有效期有限，过期后需要重新扫码登录</li><li data-v-d049d8e2>建议在凭证即将过期时提前刷新登录</li><li data-v-d049d8e2>扫码登录需要使用QQ或QQ音乐APP扫描</li></ul></div>', 1))], 64))])]), createVNode(PageFooter), createVNode(Transition, {
        name: "modal-fade"
      }, {
        default: withCtx(() => [isNumValue_2.value ? (openBlock(), createElementBlock("div", {
          key: 0,
          class: "modal-overlay",
          onClick: withModifiers(onClick_4, ["self"])
        }, [createVNode(Transition, {
          name: "modal-scale",
          appear: ""
        }, {
          default: withCtx(() => [isNumValue_2.value ? (openBlock(), createElementBlock("div", {
            key: 0,
            class: "modal-content qrcode-modal",
            onClick: renderCache[0] || (renderCache[0] = withModifiers(() => {}, ["stop"]))
          }, [renderCache[14] || (renderCache[14] = createElementVNode("h3", {
            class: "modal-title"
          }, "扫码登录QQ音乐", -1)), renderCache[15] || (renderCache[15] = createElementVNode("p", {
            class: "modal-subtitle"
          }, "请使用QQ或QQ音乐APP扫描二维码", -1)), createElementVNode("div", qrcodeContainerProps, [disabledFilter_2.value ? (openBlock(), createElementBlock("div", qrcodeLoadingProps, [...(renderCache[12] || (renderCache[12] = [createElementVNode("div", {
            class: "loading-spinner"
          }, null, -1), createElementVNode("p", null, "加载中...", -1)]))])) : qrKey_2.value ? (openBlock(), createElementBlock(Fragment, {
            key: 1
          }, [createElementVNode("div", {
            class: normalizeClass(["qrcode-wrapper", {
              expired: user.value?.code === 65 || user.value?.code === 68
            }])
          }, [createElementVNode("img", {
            src: qrKey_2.value.qrCodeBase64,
            alt: "QQ音乐登录二维码",
            class: "qrcode-image"
          }, null, 8, srcProps), user.value?.code === 65 || user.value?.code === 68 ? (openBlock(), createElementBlock("div", qrcodeOverlayProps, [...(renderCache[13] || (renderCache[13] = [createElementVNode("svg", {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            "stroke-width": "2"
          }, [createElementVNode("polyline", {
            points: "23 4 23 10 17 10"
          }), createElementVNode("path", {
            d: "M20.49 15a9 9 0 1 1-2.12-9.36L23 10"
          })], -1), createElementVNode("span", null, "点击刷新", -1)]))])) : createCommentVNode("", !0), user.value?.code === 65 || user.value?.code === 68 ? (openBlock(), createElementBlock("div", {
            key: 1,
            class: "qrcode-refresh-click",
            onClick: onClick_5
          })) : createCommentVNode("", !0)], 2), expiresIn_2.value > 0 && user.value?.code !== 65 ? (openBlock(), createElementBlock("div", qrcodeTimerProps, " 二维码有效期：" + toDisplayString(expiresIn_2.value) + "秒 ", 1)) : createCommentVNode("", !0)], 64)) : createCommentVNode("", !0)]), createElementVNode("div", {
            class: normalizeClass(["qrcode-status", computedState_3.value])
          }, [user.value?.code === 67 && user.value.avatar ? (openBlock(), createElementBlock("img", {
            key: 0,
            src: user.value.avatar,
            alt: "头像",
            class: "qrcode-avatar"
          }, null, 8, srcProps_2)) : createCommentVNode("", !0), createElementVNode("span", null, toDisplayString(computedState_2.value), 1)], 2), createElementVNode("div", modalActionsProps, [createElementVNode("button", {
            class: "modal-btn cancel",
            onClick: onClick_4
          }, "取消"), createElementVNode("button", {
            class: "modal-btn confirm",
            onClick: onClick_5,
            disabled: disabledFilter_2.value
          }, toDisplayString(disabledFilter_2.value ? "加载中..." : "刷新二维码"), 9, disabledProps_2)])])) : createCommentVNode("", !0)]),
          _: 1
        })])) : createCommentVNode("", !0)]),
        _: 1
      })]));
    }
  }),
  $e = applyScopeId(Te, [["__scopeId", "data-v-d049d8e2"]]);

export { $e }
export default $e
</script>
