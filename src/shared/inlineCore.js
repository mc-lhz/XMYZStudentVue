/**
 * inlineCore —— 由主 bundle (index-DJrtCu9i.js 7901-11065) 逆向还原的内联核心组件集合
 * 包含：PrivacyPolicyModal、LoginModal、ToastContainer、App、HomePage 及其配套静态常量。
 * 这些组件在原产物中没有独立 chunk，彼此通过模块级变量相互引用，故整体抽取以保持自洽。
 * 内部变量名已按 export 映射替换为语义名；render 函数为 Vue 编译器产物予以保留。
 * 下方导出供各 .vue 单文件组件引用。
 */
import { Fragment, Teleport, TransitionGroup, defineComponent, ref, onMounted, onUnmounted,
  nextTick, unref, watch, createVNode, createElementBlock, createElementVNode, createBlock,
  openBlock, createTextVNode, createCommentVNode, toDisplayString, renderList, normalizeClass,
  withModifiers, withKeys, withDirectives, resolveDynamicComponent, resolveComponent,
  Transition as withSlots, createStaticVNode as createVNodeWrapper, withCtx as toDisplayValue,
  renderSlot as withScope } from 'vue'
import { useUserStore } from '@/store/user'
import { useRouter } from 'vue-router'
import { useToast } from '@/composables/useToast'
import { http } from '@/utils/http'
// 局部定义（避免经 runtime 引入 router 造成循环依赖）——v-model 文本指令
const vModelText = {
  created(el, { modifiers: { lazy, trim, number } = {} }) {
    el.addEventListener(lazy ? 'change' : 'input', (e) => {
      let v = e.target.value
      if (trim) v = v.trim()
      if (number && !Number.isNaN(parseFloat(v))) v = parseFloat(v)
      el.dispatchEvent(new CustomEvent('update:modelValue', { detail: v }))
    })
  },
}
// 局部指令定义（原产物内联指令对象，避免经 runtime 循环依赖）——均为 v-show / 通用指令钩子
const directiveHooks = {
  created(el, binding) { el.style.display = binding.value ? '' : 'none' },
  updated(el, binding) { el.style.display = binding.value ? '' : 'none' },
}
const modalShowDef = { ...directiveHooks }
// resolveRaw：原产物中用于解析组件名的宽松函数（此处透传，推断项）
const resolveRaw = (name) => name

const privacyModalProps = {
    class: "privacy-modal"
  },
  privacyHeaderProps = {
    class: "privacy-header"
  },
  privacyFooterProps = {
    class: "privacy-footer"
  },
  PrivacyPolicyModal = defineComponent({
    __name: "PrivacyPolicyModal",
    props: {
      show: {
        type: Boolean
      }
    },
    emits: ["close"],
    setup(show_2, {
      emit: input
    }) {
      const localValue = input;
      return /* 渲染函数：构建组件模板 DOM 结构 */(renderContext_2, renderCache) => (openBlock(), createBlock(Teleport, {
        to: "body"
      }, [createVNode(withSlots, {
        name: "modal"
      }, {
        default: toDisplayValue(() => [show_2.show ? (openBlock(), createElementBlock("div", {
          key: 0,
          class: "privacy-overlay",
          onClick: renderCache[2] || (renderCache[2] = withModifiers(input_2 => localValue("close"), ["self"]))
        }, [createElementVNode("div", privacyModalProps, [createElementVNode("div", privacyHeaderProps, [renderCache[3] || (renderCache[3] = createElementVNode("h3", {
          class: "privacy-title"
        }, "隐私政策", -1)), createElementVNode("button", {
          class: "privacy-close",
          onClick: renderCache[0] || (renderCache[0] = input_3 => localValue("close"))
        }, "×")]), renderCache[4] || (renderCache[4] = createElementVNode("div", {
          class: "privacy-body"
        }, [createElementVNode("p", {
          class: "privacy-update"
        }, "最后更新日期：2026年4月17日"), createElementVNode("p", null, ' 厦门一中学生社区（以下简称"本平台"）是由学生自主运营的非官方校园社区，与厦门一中及其校园网平台无隶属关系。我们重视您的隐私，本政策说明我们如何收集、使用和保护您的个人信息。 '), createElementVNode("h4", null, "一、我们收集的信息"), createElementVNode("p", null, "根据您使用的登录方式，我们可能收集以下信息："), createElementVNode("ul", null, [createElementVNode("li", null, [createElementVNode("strong", null, "普通注册："), createTextVNode("用户名、密码（加密存储）")]), createElementVNode("li", null, [createElementVNode("strong", null, "校园网登录："), createTextVNode("学号、姓名、班级等校园网返回的基本信息")]), createElementVNode("li", null, [createElementVNode("strong", null, "QQ 登录："), createTextVNode("QQ 昵称、头像、OpenID")]), createElementVNode("li", null, [createElementVNode("strong", null, "手机号登录："), createTextVNode("手机号码")])]), createElementVNode("h4", null, "二、信息的用途"), createElementVNode("ul", null, [createElementVNode("li", null, "完成注册和登录流程"), createElementVNode("li", null, "验证您的学生身份"), createElementVNode("li", null, "在社区内展示您选择公开的信息（如昵称、班级）"), createElementVNode("li", null, "维护平台安全，防止滥用")]), createElementVNode("h4", null, "三、关于校园网登录"), createElementVNode("p", null, [createTextVNode(" 当您使用校园网方式登录时，您的校园网密码仅用于实时验证身份，验证完成后"), createElementVNode("strong", null, "不会被保存"), createTextVNode("。我们"), createElementVNode("strong", null, "不会"), createTextVNode("使用您的校园网账号进行登录以外的任何操作。 ")]), createElementVNode("h4", null, "四、信息安全"), createElementVNode("ul", null, [createElementVNode("li", null, "账号密码经过加密处理后存储"), createElementVNode("li", null, "网络传输使用 HTTPS 加密"), createElementVNode("li", null, "数据库访问严格限制权限"), createElementVNode("li", null, "本平台不向任何第三方出售或共享您的个人信息")]), createElementVNode("h4", null, "五、您的权利"), createElementVNode("ul", null, [createElementVNode("li", null, "您可以随时在设置中解绑校园网、QQ 或手机号"), createElementVNode("li", null, "您可以自主设置个人资料的可见范围"), createElementVNode("li", null, "您可以联系管理员申请删除账号及所有相关数据")]), createElementVNode("h4", null, "六、政策变更"), createElementVNode("p", null, "本隐私政策可能会不时更新。重大变更时我们会通过平台公告通知您。继续使用本平台即表示您同意更新后的政策。")], -1)), createElementVNode("div", privacyFooterProps, [createElementVNode("button", {
          class: "btn-confirm",
          onClick: renderCache[1] || (renderCache[1] = input_4 => localValue("close"))
        }, "我已了解")])])])) : createCommentVNode("", !0)]),
        _: 1
      })]));
    }
  }),
  withScopeId = (_vccOptsItem, extra) => {
    const __vccOpts_2 = _vccOptsItem.__vccOpts || _vccOptsItem;
    for (const [localValue_3, localValue_4] of extra) __vccOpts_2[localValue_3] = localValue_4;
    return __vccOpts_2;
  },
  PrivacyPolicyModalWrapped = withScopeId(PrivacyPolicyModal, [["__scopeId", "data-v-d1bbdaaf"]]),
  loginModalProps = {
    class: "login-modal"
  },
  modalHeaderProps = {
    class: "modal-header"
  },
  modalTitleProps = {
    class: "modal-title"
  },
  disabledProps = ["disabled"],
  modalBodyProps = {
    key: "login",
    class: "modal-body"
  },
  formGroupProps = {
    class: "form-group"
  },
  disabledProps_2 = ["disabled"],
  formGroupProps_2 = {
    class: "form-group"
  },
  passwordInputWrapperProps = {
    class: "password-input-wrapper"
  },
  typedisabledProps = ["type", "disabled"],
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
  disabledProps_3 = ["disabled"],
  loginFooterProps = {
    class: "login-footer"
  },
  disabledProps_4 = ["disabled"],
  loginSocialProps = {
    class: "login-social"
  },
  disabledProps_5 = ["disabled"],
  modalBodyProps_2 = {
    key: "sms",
    class: "modal-body"
  },
  formGroupProps_3 = {
    class: "form-group"
  },
  disabledProps_6 = ["disabled"],
  formGroupProps_4 = {
    class: "form-group"
  },
  smsCodeRowProps = {
    class: "sms-code-row"
  },
  disabledProps_7 = ["disabled"],
  disabledProps_8 = ["disabled"],
  disabledProps_9 = ["disabled"],
  loginFooterProps_2 = {
    class: "login-footer"
  },
  disabledProps_10 = ["disabled"],
  modalBodyProps_3 = {
    key: "register",
    class: "modal-body"
  },
  formGroupProps_5 = {
    class: "form-group"
  },
  disabledProps_11 = ["disabled"],
  formGroupProps_6 = {
    class: "form-group"
  },
  passwordInputWrapperProps_2 = {
    class: "password-input-wrapper"
  },
  typedisabledProps_2 = ["type", "disabled"],
  staticProps0_2 = {
    key: 0,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    "stroke-width": "2"
  },
  staticProps1_2 = {
    key: 1,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    "stroke-width": "2"
  },
  formGroupProps_7 = {
    class: "form-group"
  },
  passwordInputWrapperProps_3 = {
    class: "password-input-wrapper"
  },
  typedisabledProps_3 = ["type", "disabled"],
  staticProps0_3 = {
    key: 0,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    "stroke-width": "2"
  },
  staticProps1_3 = {
    key: 1,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    "stroke-width": "2"
  },
  disabledProps_12 = ["disabled"],
  loginFooterProps_3 = {
    class: "login-footer"
  },
  disabledProps_13 = ["disabled"],
  modalBodyProps_4 = {
    key: "campus",
    class: "modal-body"
  },
  formGroupProps_8 = {
    class: "form-group"
  },
  disabledProps_14 = ["disabled"],
  formGroupProps_9 = {
    class: "form-group"
  },
  passwordInputWrapperProps_4 = {
    class: "password-input-wrapper"
  },
  typedisabledProps_4 = ["type", "disabled"],
  staticProps0_4 = {
    key: 0,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    "stroke-width": "2"
  },
  staticProps1_4 = {
    key: 1,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    "stroke-width": "2"
  },
  formGroupProps_10 = {
    class: "form-group"
  },
  captchaRowProps = {
    class: "captcha-row"
  },
  disabledProps_15 = ["disabled"],
  srcProps = ["src"],
  captchaLoadingProps = {
    key: 1,
    class: "captcha-loading"
  },
  captchaPlaceholderProps = {
    key: 2,
    class: "captcha-placeholder"
  },
  disabledProps_16 = ["disabled"],
  privacyAgreementProps = {
    class: "privacy-agreement"
  },
  LoginModal = defineComponent({
    __name: "LoginModal",
    props: {
      show: {
        type: Boolean
      },
      message: {}
    },
    emits: ["close"],
    setup(show_3, {
      emit: input_7
    }) {
      const localValue_5 = show_3,
        localValue_6 = input_7,
        useRouter1 = useRouter(),
        useUserStore1 = useUserStore(),
        useToast1 = useToast(),
        refVal = ref("login"),
        refVal2 = ref("login"),
        refVal3 = ref("right"),
        obj1 = {
          login: 0,
          sms: 1,
          register: 2,
          campus: 3
        };
      function helperFn739(input_8) {
        const localValue_9 = obj1[refVal.value],
          localValue_10 = obj1[input_8];
        refVal3.value = localValue_10 > localValue_9 ? "right" : "left", refVal2.value = refVal.value, refVal.value = input_8;
      }
      const refVal4 = ref(null),
        leftOptions = ref({
          left: "0px",
          width: "0px"
        });
      function setupDom_6() {
        nextTick(() => {
          if (!refVal4.value) return;
          const selector = refVal4.value.querySelector(".login-tab.active");
          selector && (leftOptions.value = {
            left: `${selector.offsetLeft}px`,
            width: `${selector.offsetWidth}px`
          });
        });
      }
      const usernameOptions = ref({
          username: "",
          password: ""
        }),
        usernameOptions_2 = ref({
          username: "",
          password: "",
          confirmPassword: ""
        }),
        studentIdOptions = ref({
          studentId: "",
          password: "",
          captchaCode: "",
          jsessionId: ""
        }),
        phoneNumberOptions = ref({
          phoneNumber: "",
          code: ""
        }),
        disabledFilter = ref(!1),
        isNumValue_2 = ref(!1),
        cooldownSeconds_2 = ref(0);
      let setIntervalResult = null;
      const captchaImage_2 = ref(""),
        isNumValue_3 = ref(!1),
        isNumValue_4 = ref(!1),
        isNumValue_5 = ref(!1),
        isNumValue_6 = ref(!1),
        isNumValue_7 = ref(!1),
        showFilter = ref(!1);
      watch(() => localValue_5.show, watchSource => {
        watchSource && (setupDom_6(), refVal.value === "campus" && onClick_2());
      }), watch(refVal, watchSource_2 => {
        setupDom_6(), watchSource_2 === "campus" && localValue_5.show && onClick_2();
      });
      let localValue_8 = null;
      function onClick_2() {
        return localValue_8 || (isNumValue_3.value = !0, localValue_8 = (async () => {
          try {
            const localValue_11 = await zz670();
            localValue_11.data.code === 200 ? (captchaImage_2.value = localValue_11.data.data.captchaImage, studentIdOptions.value.jsessionId = localValue_11.data.data.jsessionId, studentIdOptions.value.captchaCode = "") : useToast1.error(localValue_11.data.message || "获取验证码失败");
          } catch {
            useToast1.error("网络错误，请稍后重试");
          } finally {
            isNumValue_3.value = !1, localValue_8 = null;
          }
        })(), localValue_8);
      }
      async function onClick_3() {
        const {
          username: localValue_12,
          password: localValue_13
        } = usernameOptions.value;
        if (!localValue_12 || !localValue_13) {
          useToast1.warning("请填写用户名和密码");
          return;
        }
        disabledFilter.value = !0;
        try {
          const localValue_14 = await useUserStore1.login(localValue_12, localValue_13);
          localValue_14.code === 200 ? (localValue_14.data.isNewUser ? useToast1.success("欢迎！建议您前往设置页修改用户名") : useToast1.success("登录成功"), navigateTo()) : useToast1.error(localValue_14.message || "登录失败");
        } catch {
          useToast1.error("网络错误，请稍后重试");
        } finally {
          disabledFilter.value = !1;
        }
      }
      async function onClick_4() {
        const {
          username: localValue_15,
          password: localValue_16,
          confirmPassword: localValue_17
        } = usernameOptions_2.value;
        if (!localValue_15 || !localValue_16) {
          useToast1.warning("请填写用户名和密码");
          return;
        }
        if (localValue_16 !== localValue_17) {
          useToast1.warning("两次密码输入不一致");
          return;
        }
        if (localValue_16.length < 6) {
          useToast1.warning("密码至少 6 位");
          return;
        }
        if (!/^[a-zA-Z0-9_]+$/.test(localValue_15)) {
          useToast1.warning("用户名只能包含英文字母、数字和下划线");
          return;
        }
        disabledFilter.value = !0;
        try {
          const localValue_18 = await useUserStore1.register(localValue_15, localValue_16);
          localValue_18.code === 200 ? (useToast1.success("注册成功"), navigateTo()) : useToast1.error(localValue_18.message || "注册失败");
        } catch {
          useToast1.error("网络错误，请稍后重试");
        } finally {
          disabledFilter.value = !1;
        }
      }
      async function onClick_5() {
        const {
          studentId: localValue_19,
          password: localValue_20,
          captchaCode: localValue_21,
          jsessionId: localValue_22
        } = studentIdOptions.value;
        if (!localValue_19 || !localValue_20) {
          useToast1.warning("请填写学号和密码");
          return;
        }
        if (!localValue_21) {
          useToast1.warning("请输入验证码");
          return;
        }
        disabledFilter.value = !0;
        try {
          const localValue_23 = await useUserStore1.loginByCampus(localValue_19, localValue_20, localValue_21, localValue_22);
          localValue_23.code === 200 ? (localValue_23.data.isNewUser ? useToast1.success("欢迎！建议您前往设置页修改用户名") : useToast1.success("登录成功"), navigateTo()) : (useToast1.error(localValue_23.message || "登录失败"), onClick_2());
        } catch {
          useToast1.error("网络错误，请稍后重试"), onClick_2();
        } finally {
          disabledFilter.value = !1;
        }
      }
      async function onClick_6() {
        const {
          phoneNumber: localValue_24
        } = phoneNumberOptions.value;
        if (!localValue_24) {
          useToast1.warning("请输入手机号");
          return;
        }
        if (!/^1[3-9]\d{9}$/.test(localValue_24)) {
          useToast1.warning("请输入正确的手机号");
          return;
        }
        isNumValue_2.value = !0;
        try {
          const smsCode = await sendSmsCode(localValue_24, "login");
          smsCode.data.code === 200 ? (useToast1.success("验证码已发送"), cooldownSeconds_2.value = smsCode.data.data.cooldownSeconds || 60, setIntervalResult = setInterval(() => {
            cooldownSeconds_2.value--, cooldownSeconds_2.value <= 0 && setIntervalResult && (clearInterval(setIntervalResult), setIntervalResult = null);
          }, 1e3)) : useToast1.error(smsCode.data.message || "发送失败");
        } catch {
          useToast1.error("网络错误，请稍后重试");
        } finally {
          isNumValue_2.value = !1;
        }
      }
      async function onClick_7() {
        const {
          phoneNumber: localValue_25,
          code: localValue_26
        } = phoneNumberOptions.value;
        if (!localValue_25) {
          useToast1.warning("请输入手机号");
          return;
        }
        if (!/^1[3-9]\d{9}$/.test(localValue_25)) {
          useToast1.warning("请输入正确的手机号");
          return;
        }
        if (!localValue_26) {
          useToast1.warning("请输入验证码");
          return;
        }
        if (!/^\d{6}$/.test(localValue_26)) {
          useToast1.warning("验证码为6位数字");
          return;
        }
        disabledFilter.value = !0;
        try {
          const localValue_27 = await useUserStore1.smsLogin(localValue_25, localValue_26);
          localValue_27.code === 200 ? (localValue_27.data.isNewUser ? useToast1.success("欢迎！建议您前往设置页修改用户名") : useToast1.success("登录成功"), navigateTo()) : useToast1.error(localValue_27.message || "登录失败");
        } catch {
          useToast1.error("网络错误，请稍后重试");
        } finally {
          disabledFilter.value = !1;
        }
      }
      async function onClick_8() {
        disabledFilter.value = !0, useUserStore1.redirectRoute || useUserStore1.setRedirectRoute(useRouter1.currentRoute.value.fullPath);
        try {
          const localValue_28 = await zz672();
          localValue_28.data.code === 200 ? window.location.href = localValue_28.data.data.authorizeUrl : useToast1.error(localValue_28.data.message || "获取授权链接失败");
        } catch {
          useToast1.error("网络错误，请稍后重试");
        } finally {
          disabledFilter.value = !1;
        }
      }
      function navigateTo() {
        localValue_6("close");
        const localValue_29 = useUserStore1.consumeRedirectRoute();
        localValue_29 && useRouter1.push(localValue_29);
      }
      function onClick_9() {
        disabledFilter.value || (useUserStore1.setRedirectRoute(null), localValue_6("close"));
      }
      return watch(() => localValue_5.message, watchSource_3 => {
        watchSource_3 && useToast1.info(watchSource_3);
      }, {
        immediate: !0
      }), onMounted(() => {
        setupDom_6();
      }), /* 渲染函数：构建组件模板 DOM 结构 */(renderContext_3, renderCache_2) => (openBlock(), createElementBlock(Fragment, null, [(openBlock(), createBlock(Teleport, {
        to: "body"
      }, [createVNode(withSlots, {
        name: "modal"
      }, {
        default: toDisplayValue(() => [show_3.show ? (openBlock(), createElementBlock("div", {
          key: 0,
          class: "modal-overlay",
          onClick: withModifiers(onClick_9, ["self"])
        }, [createElementVNode("div", loginModalProps, [createElementVNode("div", modalHeaderProps, [createElementVNode("h3", modalTitleProps, toDisplayString(refVal.value === "register" ? "注册账号" : "登录"), 1), createElementVNode("button", {
          class: "modal-close",
          disabled: disabledFilter.value,
          onClick: onClick_9
        }, " × ", 8, disabledProps)]), refVal.value !== "register" ? (openBlock(), createElementBlock("div", {
          key: 0,
          ref_key: "tabsRef",
          ref: refVal4,
          class: "login-tabs"
        }, [createElementVNode("div", {
          class: "login-tabs-slider",
          style: resolveRaw(leftOptions.value)
        }, null, 4), createElementVNode("button", {
          class: normalizeClass(["login-tab", {
            active: refVal.value === "login"
          }]),
          onClick: renderCache_2[0] || (renderCache_2[0] = input_12 => helperFn739("login"))
        }, " 密码登录 ", 2), createElementVNode("button", {
          class: normalizeClass(["login-tab", {
            active: refVal.value === "sms"
          }]),
          onClick: renderCache_2[1] || (renderCache_2[1] = input_13 => helperFn739("sms"))
        }, " 短信登录 ", 2), createElementVNode("button", {
          class: normalizeClass(["login-tab", {
            active: refVal.value === "campus"
          }]),
          onClick: renderCache_2[2] || (renderCache_2[2] = input_14 => helperFn739("campus"))
        }, " 校园网 ", 2)], 512)) : createCommentVNode("", !0), createVNode(withSlots, {
          name: "tab-slide-" + refVal3.value,
          mode: "out-in"
        }, {
          default: toDisplayValue(() => [refVal.value === "login" ? (openBlock(), createElementBlock("div", modalBodyProps, [createElementVNode("div", formGroupProps, [renderCache_2[22] || (renderCache_2[22] = createElementVNode("label", {
            class: "form-label"
          }, "用户名", -1)), withDirectives(createElementVNode("input", {
            "onUpdate:modelValue": renderCache_2[3] || (renderCache_2[3] = input_15 => usernameOptions.value.username = input_15),
            type: "text",
            class: "form-input",
            placeholder: "请输入用户名",
            disabled: disabledFilter.value,
            onKeyup: withKeys(onClick_3, ["enter"])
          }, null, 40, disabledProps_2), [[vModelText, usernameOptions.value.username]])]), createElementVNode("div", formGroupProps_2, [renderCache_2[25] || (renderCache_2[25] = createElementVNode("label", {
            class: "form-label"
          }, "密码", -1)), createElementVNode("div", passwordInputWrapperProps, [withDirectives(createElementVNode("input", {
            "onUpdate:modelValue": renderCache_2[4] || (renderCache_2[4] = input_16 => usernameOptions.value.password = input_16),
            type: isNumValue_4.value ? "text" : "password",
            class: "form-input",
            placeholder: "请输入密码",
            disabled: disabledFilter.value,
            onKeyup: withKeys(onClick_3, ["enter"])
          }, null, 40, typedisabledProps), [[directiveHooks, usernameOptions.value.password]]), createElementVNode("button", {
            type: "button",
            class: "password-toggle",
            onClick: renderCache_2[5] || (renderCache_2[5] = input_17 => isNumValue_4.value = !isNumValue_4.value),
            tabindex: "-1"
          }, [isNumValue_4.value ? (openBlock(), createElementBlock("svg", staticProps0, [...(renderCache_2[23] || (renderCache_2[23] = [createElementVNode("path", {
            d: "M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"
          }, null, -1), createElementVNode("line", {
            x1: "1",
            y1: "1",
            x2: "23",
            y2: "23"
          }, null, -1)]))])) : (openBlock(), createElementBlock("svg", staticProps1, [...(renderCache_2[24] || (renderCache_2[24] = [createElementVNode("path", {
            d: "M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"
          }, null, -1), createElementVNode("circle", {
            cx: "12",
            cy: "12",
            r: "3"
          }, null, -1)]))]))])])]), createElementVNode("button", {
            class: "btn btn-primary btn-block btn-touch",
            disabled: disabledFilter.value,
            onClick: onClick_3
          }, toDisplayString(disabledFilter.value ? "登录中..." : "登录"), 9, disabledProps_3), createElementVNode("div", loginFooterProps, [renderCache_2[26] || (renderCache_2[26] = createElementVNode("span", {
            class: "login-footer-text"
          }, "没有账号？", -1)), createElementVNode("button", {
            class: "btn btn-link",
            disabled: disabledFilter.value,
            onClick: renderCache_2[6] || (renderCache_2[6] = input_18 => helperFn739("register"))
          }, " 立即注册 ", 8, disabledProps_4)]), renderCache_2[28] || (renderCache_2[28] = createElementVNode("div", {
            class: "login-divider"
          }, [createElementVNode("span", null, "其他登录方式")], -1)), createElementVNode("div", loginSocialProps, [createElementVNode("button", {
            class: "social-btn social-btn-qq",
            disabled: disabledFilter.value,
            title: "QQ登录",
            onClick: onClick_8
          }, [...(renderCache_2[27] || (renderCache_2[27] = [createElementVNode("svg", {
            viewBox: "0 0 24 24",
            class: "social-icon"
          }, [createElementVNode("path", {
            fill: "currentColor",
            d: "M12.003 2c-2.265 0-6.29 1.364-6.29 7.325v1.195S3.55 14.96 3.55 17.474c0 .665.17 1.025.281 1.025.114 0 .902-.484 1.748-2.072 0 0-.18 2.197 1.904 3.967 0 0-1.77.495-1.77 1.182 0 .686 4.078.43 6.29.43 2.213 0 6.29.256 6.29-.43 0-.687-1.77-1.182-1.77-1.182 2.085-1.77 1.905-3.967 1.905-3.967.846 1.588 1.633 2.072 1.746 2.072.111 0 .283-.36.283-1.025 0-2.514-2.166-6.954-2.166-6.954V9.325C18.29 3.364 14.268 2 12.003 2z"
          })], -1)]))], 8, disabledProps_5)])])) : refVal.value === "sms" ? (openBlock(), createElementBlock("div", modalBodyProps_2, [createElementVNode("div", formGroupProps_3, [renderCache_2[29] || (renderCache_2[29] = createElementVNode("label", {
            class: "form-label"
          }, "手机号", -1)), withDirectives(createElementVNode("input", {
            "onUpdate:modelValue": renderCache_2[7] || (renderCache_2[7] = input_19 => phoneNumberOptions.value.phoneNumber = input_19),
            type: "tel",
            class: "form-input",
            placeholder: "请输入手机号",
            maxlength: "11",
            disabled: disabledFilter.value
          }, null, 8, disabledProps_6), [[vModelText, phoneNumberOptions.value.phoneNumber]])]), createElementVNode("div", formGroupProps_4, [renderCache_2[30] || (renderCache_2[30] = createElementVNode("label", {
            class: "form-label"
          }, "验证码", -1)), createElementVNode("div", smsCodeRowProps, [withDirectives(createElementVNode("input", {
            "onUpdate:modelValue": renderCache_2[8] || (renderCache_2[8] = input_20 => phoneNumberOptions.value.code = input_20),
            type: "text",
            class: "form-input sms-code-input",
            placeholder: "6位验证码",
            maxlength: "6",
            disabled: disabledFilter.value,
            onKeyup: withKeys(onClick_7, ["enter"])
          }, null, 40, disabledProps_7), [[vModelText, phoneNumberOptions.value.code]]), createElementVNode("button", {
            type: "button",
            class: "sms-send-btn",
            disabled: disabledFilter.value || isNumValue_2.value || cooldownSeconds_2.value > 0,
            onClick: onClick_6
          }, toDisplayString(cooldownSeconds_2.value > 0 ? `${cooldownSeconds_2.value}s` : isNumValue_2.value ? "发送中" : "获取验证码"), 9, disabledProps_8)])]), createElementVNode("button", {
            class: "btn btn-primary btn-block btn-touch",
            disabled: disabledFilter.value,
            onClick: onClick_7
          }, toDisplayString(disabledFilter.value ? "登录中..." : "登录"), 9, disabledProps_9), createElementVNode("div", loginFooterProps_2, [renderCache_2[31] || (renderCache_2[31] = createElementVNode("span", {
            class: "login-footer-text"
          }, "没有账号？", -1)), createElementVNode("button", {
            class: "btn btn-link",
            disabled: disabledFilter.value,
            onClick: renderCache_2[9] || (renderCache_2[9] = input_21 => helperFn739("register"))
          }, " 立即注册 ", 8, disabledProps_10)]), renderCache_2[32] || (renderCache_2[32] = createElementVNode("p", {
            class: "campus-hint"
          }, "首次使用手机号登录将自动创建账号", -1))])) : refVal.value === "register" ? (openBlock(), createElementBlock("div", modalBodyProps_3, [createElementVNode("div", formGroupProps_5, [renderCache_2[33] || (renderCache_2[33] = createElementVNode("label", {
            class: "form-label"
          }, "用户名", -1)), withDirectives(createElementVNode("input", {
            "onUpdate:modelValue": renderCache_2[10] || (renderCache_2[10] = input_22 => usernameOptions_2.value.username = input_22),
            type: "text",
            class: "form-input",
            placeholder: "英文字母、数字、下划线",
            disabled: disabledFilter.value
          }, null, 8, disabledProps_11), [[vModelText, usernameOptions_2.value.username]])]), createElementVNode("div", formGroupProps_6, [renderCache_2[36] || (renderCache_2[36] = createElementVNode("label", {
            class: "form-label"
          }, "密码", -1)), createElementVNode("div", passwordInputWrapperProps_2, [withDirectives(createElementVNode("input", {
            "onUpdate:modelValue": renderCache_2[11] || (renderCache_2[11] = input_23 => usernameOptions_2.value.password = input_23),
            type: isNumValue_5.value ? "text" : "password",
            class: "form-input",
            placeholder: "至少 6 位",
            disabled: disabledFilter.value
          }, null, 8, typedisabledProps_2), [[directiveHooks, usernameOptions_2.value.password]]), createElementVNode("button", {
            type: "button",
            class: "password-toggle",
            onClick: renderCache_2[12] || (renderCache_2[12] = input_24 => isNumValue_5.value = !isNumValue_5.value),
            tabindex: "-1"
          }, [isNumValue_5.value ? (openBlock(), createElementBlock("svg", staticProps0_2, [...(renderCache_2[34] || (renderCache_2[34] = [createElementVNode("path", {
            d: "M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"
          }, null, -1), createElementVNode("line", {
            x1: "1",
            y1: "1",
            x2: "23",
            y2: "23"
          }, null, -1)]))])) : (openBlock(), createElementBlock("svg", staticProps1_2, [...(renderCache_2[35] || (renderCache_2[35] = [createElementVNode("path", {
            d: "M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"
          }, null, -1), createElementVNode("circle", {
            cx: "12",
            cy: "12",
            r: "3"
          }, null, -1)]))]))])])]), createElementVNode("div", formGroupProps_7, [renderCache_2[39] || (renderCache_2[39] = createElementVNode("label", {
            class: "form-label"
          }, "确认密码", -1)), createElementVNode("div", passwordInputWrapperProps_3, [withDirectives(createElementVNode("input", {
            "onUpdate:modelValue": renderCache_2[13] || (renderCache_2[13] = input_25 => usernameOptions_2.value.confirmPassword = input_25),
            type: isNumValue_6.value ? "text" : "password",
            class: "form-input",
            placeholder: "再次输入密码",
            disabled: disabledFilter.value,
            onKeyup: withKeys(onClick_4, ["enter"])
          }, null, 40, typedisabledProps_3), [[directiveHooks, usernameOptions_2.value.confirmPassword]]), createElementVNode("button", {
            type: "button",
            class: "password-toggle",
            onClick: renderCache_2[14] || (renderCache_2[14] = input_26 => isNumValue_6.value = !isNumValue_6.value),
            tabindex: "-1"
          }, [isNumValue_6.value ? (openBlock(), createElementBlock("svg", staticProps0_3, [...(renderCache_2[37] || (renderCache_2[37] = [createElementVNode("path", {
            d: "M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"
          }, null, -1), createElementVNode("line", {
            x1: "1",
            y1: "1",
            x2: "23",
            y2: "23"
          }, null, -1)]))])) : (openBlock(), createElementBlock("svg", staticProps1_3, [...(renderCache_2[38] || (renderCache_2[38] = [createElementVNode("path", {
            d: "M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"
          }, null, -1), createElementVNode("circle", {
            cx: "12",
            cy: "12",
            r: "3"
          }, null, -1)]))]))])])]), createElementVNode("button", {
            class: "btn btn-primary btn-block btn-touch",
            disabled: disabledFilter.value,
            onClick: onClick_4
          }, toDisplayString(disabledFilter.value ? "注册中..." : "注册"), 9, disabledProps_12), createElementVNode("div", loginFooterProps_3, [renderCache_2[40] || (renderCache_2[40] = createElementVNode("span", {
            class: "login-footer-text"
          }, "已有账号？", -1)), createElementVNode("button", {
            class: "btn btn-link",
            disabled: disabledFilter.value,
            onClick: renderCache_2[15] || (renderCache_2[15] = input_27 => helperFn739("login"))
          }, " 返回登录 ", 8, disabledProps_13)])])) : refVal.value === "campus" ? (openBlock(), createElementBlock("div", modalBodyProps_4, [createElementVNode("div", formGroupProps_8, [renderCache_2[41] || (renderCache_2[41] = createElementVNode("label", {
            class: "form-label"
          }, "学号", -1)), withDirectives(createElementVNode("input", {
            "onUpdate:modelValue": renderCache_2[16] || (renderCache_2[16] = input_28 => studentIdOptions.value.studentId = input_28),
            type: "text",
            class: "form-input",
            placeholder: "请输入学号",
            disabled: disabledFilter.value
          }, null, 8, disabledProps_14), [[vModelText, studentIdOptions.value.studentId]])]), createElementVNode("div", formGroupProps_9, [renderCache_2[44] || (renderCache_2[44] = createElementVNode("label", {
            class: "form-label"
          }, "校园网密码", -1)), createElementVNode("div", passwordInputWrapperProps_4, [withDirectives(createElementVNode("input", {
            "onUpdate:modelValue": renderCache_2[17] || (renderCache_2[17] = input_29 => studentIdOptions.value.password = input_29),
            type: isNumValue_7.value ? "text" : "password",
            class: "form-input",
            placeholder: "请输入校园网密码",
            disabled: disabledFilter.value
          }, null, 8, typedisabledProps_4), [[directiveHooks, studentIdOptions.value.password]]), createElementVNode("button", {
            type: "button",
            class: "password-toggle",
            onClick: renderCache_2[18] || (renderCache_2[18] = input_30 => isNumValue_7.value = !isNumValue_7.value),
            tabindex: "-1"
          }, [isNumValue_7.value ? (openBlock(), createElementBlock("svg", staticProps0_4, [...(renderCache_2[42] || (renderCache_2[42] = [createElementVNode("path", {
            d: "M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"
          }, null, -1), createElementVNode("line", {
            x1: "1",
            y1: "1",
            x2: "23",
            y2: "23"
          }, null, -1)]))])) : (openBlock(), createElementBlock("svg", staticProps1_4, [...(renderCache_2[43] || (renderCache_2[43] = [createElementVNode("path", {
            d: "M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"
          }, null, -1), createElementVNode("circle", {
            cx: "12",
            cy: "12",
            r: "3"
          }, null, -1)]))]))])])]), createElementVNode("div", formGroupProps_10, [renderCache_2[45] || (renderCache_2[45] = createElementVNode("label", {
            class: "form-label"
          }, "验证码", -1)), createElementVNode("div", captchaRowProps, [withDirectives(createElementVNode("input", {
            "onUpdate:modelValue": renderCache_2[19] || (renderCache_2[19] = input_31 => studentIdOptions.value.captchaCode = input_31),
            type: "text",
            class: "form-input captcha-input",
            placeholder: "请输入验证码",
            disabled: disabledFilter.value,
            onKeyup: withKeys(onClick_5, ["enter"])
          }, null, 40, disabledProps_15), [[vModelText, studentIdOptions.value.captchaCode]]), createElementVNode("div", {
            class: normalizeClass(["captcha-image", {
              "is-loading": isNumValue_3.value
            }]),
            onClick: onClick_2
          }, [captchaImage_2.value && !isNumValue_3.value ? (openBlock(), createElementBlock("img", {
            key: 0,
            src: captchaImage_2.value,
            alt: "验证码"
          }, null, 8, srcProps)) : isNumValue_3.value ? (openBlock(), createElementBlock("span", captchaLoadingProps, "加载中")) : (openBlock(), createElementBlock("span", captchaPlaceholderProps, "点击获取"))], 2)])]), renderCache_2[46] || (renderCache_2[46] = createElementVNode("div", {
            class: "form-spacer"
          }, null, -1)), createElementVNode("button", {
            class: "btn btn-primary btn-block btn-touch",
            disabled: disabledFilter.value,
            onClick: onClick_5
          }, toDisplayString(disabledFilter.value ? "登录中..." : "登录"), 9, disabledProps_16), renderCache_2[47] || (renderCache_2[47] = createElementVNode("p", {
            class: "campus-hint"
          }, "首次使用校园网登录将自动创建账号", -1))])) : createCommentVNode("", !0)]),
          _: 1
        }, 8, ["name"]), createElementVNode("p", privacyAgreementProps, [renderCache_2[48] || (renderCache_2[48] = createTextVNode(" 登录或注册即表示您已阅读并同意 ", -1)), createElementVNode("button", {
          class: "privacy-link",
          onClick: renderCache_2[20] || (renderCache_2[20] = input_32 => showFilter.value = !0)
        }, "《隐私政策》")])])])) : createCommentVNode("", !0)]),
        _: 1
      })])), createVNode(PrivacyPolicyModalWrapped, {
        show: showFilter.value,
        onClose: renderCache_2[21] || (renderCache_2[21] = input_33 => showFilter.value = !1)
      }, null, 8, ["show"])], 64));
    }
  }),
  LoginModalWrapped = withScopeId(LoginModal, [["__scopeId", "data-v-b4a1b411"]]),
  toastContainerProps = {
    class: "toast-container"
  },
  clickProps = ["onClick"],
  toastIconProps = {
    class: "toast-icon"
  },
  toastMessageProps = {
    class: "toast-message"
  },
  ToastContainerCore = defineComponent({
    __name: "ToastContainer",
    setup(item_7) {
      const {
        toasts: useToast1,
        close: useToast2
      } = useToast();
      return /* 渲染函数：构建组件模板 DOM 结构 */(item_8, renderCache_3) => (openBlock(), createBlock(Teleport, {
        to: "body"
      }, [createElementVNode("div", toastContainerProps, [createVNode(TransitionGroup, {
        name: "toast"
      }, {
        default: toDisplayValue(() => [(openBlock(!0), createElementBlock(Fragment, null, renderList(unref(useToast1), message_2 => (openBlock(), createElementBlock("div", {
          key: message_2.id,
          class: normalizeClass(["toast", "toast-" + message_2.type]),
          onClick: item_9 => unref(useToast2)(message_2.id)
        }, [createElementVNode("span", toastIconProps, [message_2.type === "success" ? (openBlock(), createElementBlock(Fragment, {
          key: 0
        }, [createTextVNode("✓")], 64)) : message_2.type === "warning" ? (openBlock(), createElementBlock(Fragment, {
          key: 1
        }, [createTextVNode("!")], 64)) : message_2.type === "error" ? (openBlock(), createElementBlock(Fragment, {
          key: 2
        }, [createTextVNode("×")], 64)) : (openBlock(), createElementBlock(Fragment, {
          key: 3
        }, [createTextVNode("i")], 64))]), createElementVNode("span", toastMessageProps, toDisplayString(message_2.message), 1)], 10, clickProps))), 128))]),
        _: 1
      })])]));
    }
  }),
  ToastContainer = withScopeId(ToastContainerCore, [["__scopeId", "data-v-32132462"]]),
  App = defineComponent({
    __name: "App",
    setup(input_35) {
      const useRouter1 = useRouter(),
        useUserStore1 = useUserStore(),
        refVal = ref("page-fade");
      onMounted(() => {
        useUserStore1.restoreSession(), window.addEventListener("auth:token-expired", helperFn752), window.visualViewport?.addEventListener("resize", scrollToTarget_2), document.addEventListener("focusout", handleFocusout);
      }), onUnmounted(() => {
        window.removeEventListener("auth:token-expired", helperFn752), window.visualViewport?.removeEventListener("resize", scrollToTarget_2), document.removeEventListener("focusout", handleFocusout);
      });
      function scrollToTarget_2() {
        const documentActiveElement = document.activeElement;
        if (documentActiveElement instanceof HTMLElement && (documentActiveElement.tagName === "INPUT" || documentActiveElement.tagName === "TEXTAREA" || documentActiveElement.isContentEditable)) return;
        const scrollingElement_2 = document.scrollingElement || document.documentElement,
          maxValue = Math.max(0, scrollingElement_2.scrollHeight - window.innerHeight);
        scrollingElement_2.scrollTop > maxValue && window.scrollTo(0, maxValue);
      }
      function handleFocusout() {
        setTimeout(scrollToTarget_2, 80);
      }
      useRouter1.beforeEach((meta_2, extra_2) => {
        if (!extra_2.name) {
          refVal.value = "page-none";
          return;
        }
        const numValue = meta_2.meta?.level || 1,
          numValue_2 = extra_2.meta?.level || 1;
        numValue > numValue_2 ? refVal.value = "page-slide-left" : numValue < numValue_2 ? refVal.value = "page-slide-right" : refVal.value = "page-fade";
      });
      function helperFn752() {
        useUserStore1.openLoginModal("登录已过期，请重新登录");
      }
      function onClose_2() {
        useUserStore1.closeLoginModal();
      }
      return /* 渲染函数：构建组件模板 DOM 结构 */(renderContext_7, renderCache_4) => {
        const routerViewComponent = resolveComponent("router-view");
        return openBlock(), createElementBlock(Fragment, null, [createVNode(routerViewComponent, null, {
          default: toDisplayValue(({
            Component: input_37,
            route: path_2
          }) => [createVNode(withSlots, {
            name: refVal.value
          }, {
            default: toDisplayValue(() => [(openBlock(), createBlock(resolveDynamicComponent(input_37), {
              key: path_2.path
            }))]),
            _: 2
          }, 1032, ["name"])]),
          _: 1
        }), createVNode(LoginModalWrapped, {
          show: unref(useUserStore1).showLoginModal,
          message: unref(useUserStore1).loginModalMessage,
          onClose: onClose_2
        }, null, 8, ["show", "message"]), createVNode(ToastContainer)], 64);
      };
    }
  }),
  Cv = "modulepreload",
  Av = function (input_39) {
    return (input_39[0]==="/"||/^[a-z]+:/i.test(input_39))?input_39:new URL(input_39,document.baseURI).pathname;
  },
  staticProps = {},
  local_zbd0 = function (input_40, extra_3, param2) {
    let localValue_35 = Promise.resolve();
    if (extra_3 && extra_3.length > 0) {
      let localValue_36 = function (input_41) {
        return Promise.all(input_41.map(item => Promise.resolve(item).then(response => ({
          status: "fulfilled",
          value: response
        }), response_2 => ({
          status: "rejected",
          reason: response_2
        }))));
      };
      document.getElementsByTagName("link");
      const selector = document.querySelector("meta[property=csp-nonce]"),
        fallbackValue_5 = selector?.nonce || selector?.getAttribute("nonce");
      localValue_35 = localValue_36(extra_3.map(item_2 => {
        if (item_2 = Av(item_2), item_2 in staticProps) return;
        staticProps[item_2] = !0;
        const localValue_38 = item_2.endsWith(".css"),
          staticText = localValue_38 ? '[rel="stylesheet"]' : "";
        if (document.querySelector(`link[href="${item_2}"]${staticText}`)) return;
        const element = document.createElement("link");
        if (element.rel = localValue_38 ? "stylesheet" : Cv, localValue_38 || (element.as = "script"), element.crossOrigin = "", element.href = item_2, fallbackValue_5 && element.setAttribute("nonce", fallbackValue_5), document.head.appendChild(element), localValue_38) return new Promise((input_42, extra_4) => {
          element.addEventListener("load", input_42), element.addEventListener("error", () => extra_4(new Error(`Unable to preload CSS for ${item_2}`)));
        });
      }));
    }
    function helperFn757(input_43) {
      const event = new Event("vite:preloadError", {
        cancelable: !0
      });
      if (event.payload = input_43, window.dispatchEvent(event), !event.defaultPrevented) throw input_43;
    }
    return localValue_35.then(response_3 => {
      for (const status_2 of response_3 || []) status_2.status === "rejected" && helperFn757(status_2.reason);
      return input_40().catch(helperFn757);
    });
  };
let staticProps_2 = {},
  Jc;
function helperFn759(input_44 = {}) {
  staticProps_2 = {
    animate: !0,
    allowClose: !0,
    overlayClickBehavior: "close",
    overlayOpacity: .7,
    smoothScroll: !1,
    disableActiveInteraction: !1,
    showProgress: !1,
    stagePadding: 10,
    stageRadius: 5,
    popoverOffset: 10,
    showButtons: ["next", "previous", "close"],
    disableButtons: [],
    overlayColor: "#000",
    ...input_44
  };
}
function helperFn761(input_45) {
  return input_45 ? staticProps_2[input_45] : staticProps_2;
}
function helperFn762(input_46) {
  Jc = input_46;
}
function helperFn763() {
  return Jc;
}
let staticProps_3 = {};
function helperFn764(input_47, extra_5) {
  staticProps_3[input_47] = extra_5;
}
function helperFn765(input_48) {
  var localValue_41;
  (localValue_41 = staticProps_3[input_48]) == null || localValue_41.call(staticProps_3);
}
function helperFn766() {
  staticProps_3 = {};
}
function helperFn767(input_49, extra_6, param2_2, param3) {
  return (input_49 /= param3 / 2) < 1 ? param2_2 / 2 * input_49 * input_49 + extra_6 : -param2_2 / 2 * (--input_49 * (input_49 - 2) - 1) + extra_6;
}
function setupDom(input_50) {
  const text = 'a[href]:not([disabled]), button:not([disabled]), textarea:not([disabled]), input[type="text"]:not([disabled]), input[type="radio"]:not([disabled]), input[type="checkbox"]:not([disabled]), select:not([disabled])';
  return input_50.flatMap(item_3 => {
    const localValue_42 = item_3.matches(text),
      localValue_43 = Array.from(item_3.querySelectorAll(text));
    return [...(localValue_42 ? [item_3] : []), ...localValue_43];
  }).filter(item_4 => getComputedStyle(item_4).pointerEvents !== "none" && checkCondition_2(item_4));
}
function scrollToTarget(offsetHeight_2) {
  if (!offsetHeight_2 || updatePopoverPosition(offsetHeight_2)) return;
  const localValue_44 = helperFn761("smoothScroll"),
    flag = offsetHeight_2.offsetHeight > window.innerHeight;
  offsetHeight_2.scrollIntoView({
    behavior: !localValue_44 || checkCondition(offsetHeight_2) ? "auto" : "smooth",
    inline: "center",
    block: flag ? "start" : "center"
  });
}
function checkCondition(parentElement_3) {
  if (!parentElement_3 || !parentElement_3.parentElement) return;
  const parentElement = parentElement_3.parentElement;
  return parentElement.scrollHeight > parentElement.clientHeight;
}
function updatePopoverPosition(input_53) {
  const boundingClientRect = input_53.getBoundingClientRect();
  return boundingClientRect.top >= 0 && boundingClientRect.left >= 0 && boundingClientRect.bottom <= (window.innerHeight || document.documentElement.clientHeight) && boundingClientRect.right <= (window.innerWidth || document.documentElement.clientWidth);
}
function checkCondition_2(offsetWidth_2) {
  return !!(offsetWidth_2.offsetWidth || offsetWidth_2.offsetHeight || offsetWidth_2.getClientRects().length);
}
let staticProps_4 = {};
function helperFn773(input_55, extra_7) {
  staticProps_4[input_55] = extra_7;
}
function helperFn774(input_56) {
  return input_56 ? staticProps_4[input_56] : staticProps_4;
}
function helperFn775() {
  staticProps_4 = {};
}
function updatePopoverPosition_2(input_57, extra_8, param2_3, param3_2) {
  let localValue_47 = helperFn774("__activeStagePosition");
  const rect_2 = localValue_47 || param2_3.getBoundingClientRect(),
    boundingClientRect = param3_2.getBoundingClientRect(),
    localValue_49 = helperFn767(input_57, rect_2.x, boundingClientRect.x - rect_2.x, extra_8),
    localValue_50 = helperFn767(input_57, rect_2.y, boundingClientRect.y - rect_2.y, extra_8),
    localValue_51 = helperFn767(input_57, rect_2.width, boundingClientRect.width - rect_2.width, extra_8),
    localValue_52 = helperFn767(input_57, rect_2.height, boundingClientRect.height - rect_2.height, extra_8);
  localValue_47 = {
    x: localValue_49,
    y: localValue_50,
    width: localValue_51,
    height: localValue_52
  }, helperFn780(localValue_47), helperFn773("__activeStagePosition", localValue_47);
}
function updatePopoverPosition_3(input_58) {
  if (!input_58) return;
  const boundingClientRect = input_58.getBoundingClientRect(),
    obj1 = {
      x: boundingClientRect.x,
      y: boundingClientRect.y,
      width: boundingClientRect.width,
      height: boundingClientRect.height
    };
  helperFn773("__activeStagePosition", obj1), helperFn780(obj1);
}
function helperFn778() {
  const localValue_53 = helperFn774("__activeStagePosition"),
    localValue_54 = helperFn774("__overlaySvg");
  if (!localValue_53) return;
  if (!localValue_54) {
    console.warn("No stage svg found.");
    return;
  }
  const windowInnerWidth = window.innerWidth,
    windowInnerHeight = window.innerHeight;
  localValue_54.setAttribute("viewBox", `0 0 ${windowInnerWidth} ${windowInnerHeight}`);
}
function setupDom_2(event_2) {
  const applyStyleResult = applyStyle(event_2);
  document.body.appendChild(applyStyleResult), helperFn792(applyStyleResult, target_3 => {
    target_3.target.tagName === "path" && helperFn765("overlayClick");
  }), helperFn773("__overlaySvg", applyStyleResult);
}
function helperFn780(input_61) {
  const localValue_56 = helperFn774("__overlaySvg");
  if (!localValue_56) {
    setupDom_2(input_61);
    return;
  }
  const firstElementChild = localValue_56.firstElementChild;
  if (firstElementChild?.tagName !== "path") throw new Error("no path element found in stage svg");
  firstElementChild.setAttribute("d", checkCondition_3(input_61));
}
function applyStyle(millis) {
  const windowInnerWidth = window.innerWidth,
    windowInnerHeight = window.innerHeight,
    elementNS = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  elementNS.classList.add("driver-overlay", "driver-overlay-animated"), elementNS.setAttribute("viewBox", `0 0 ${windowInnerWidth} ${windowInnerHeight}`), elementNS.setAttribute("xmlSpace", "preserve"), elementNS.setAttribute("xmlnsXlink", "http://www.w3.org/1999/xlink"), elementNS.setAttribute("version", "1.1"), elementNS.setAttribute("preserveAspectRatio", "xMinYMin slice"), elementNS.style.fillRule = "evenodd", elementNS.style.clipRule = "evenodd", elementNS.style.strokeLinejoin = "round", elementNS.style.strokeMiterlimit = "2", elementNS.style.zIndex = "10000", elementNS.style.position = "fixed", elementNS.style.top = "0", elementNS.style.left = "0", elementNS.style.width = "100%", elementNS.style.height = "100%";
  const elementNS2 = document.createElementNS("http://www.w3.org/2000/svg", "path");
  return elementNS2.setAttribute("d", checkCondition_3(millis)), elementNS2.style.fill = helperFn761("overlayColor") || "rgb(0,0,0)", elementNS2.style.opacity = `${helperFn761("overlayOpacity")}`, elementNS2.style.pointerEvents = "auto", elementNS2.style.cursor = "auto", elementNS.appendChild(elementNS2), elementNS;
}
function checkCondition_3(width_3) {
  const windowInnerWidth = window.innerWidth,
    windowInnerHeight = window.innerHeight,
    numValue_3 = helperFn761("stagePadding") || 0,
    numValue_4 = helperFn761("stageRadius") || 0,
    widthSum = width_3.width + numValue_3 * 2,
    heightSum = width_3.height + numValue_3 * 2,
    minValue = Math.min(numValue_4, widthSum / 2, heightSum / 2),
    roundedValue = Math.floor(Math.max(minValue, 0)),
    xDiffSum = width_3.x - numValue_3 + roundedValue,
    yDiff = width_3.y - numValue_3,
    diffValue = widthSum - roundedValue * 2,
    diffValue_2 = heightSum - roundedValue * 2;
  return `M${windowInnerWidth},0L0,0L0,${windowInnerHeight}L${windowInnerWidth},${windowInnerHeight}L${windowInnerWidth},0Z
    M${xDiffSum},${yDiff} h${diffValue} a${roundedValue},${roundedValue} 0 0 1 ${roundedValue},${roundedValue} v${diffValue_2} a${roundedValue},${roundedValue} 0 0 1 -${roundedValue},${roundedValue} h-${diffValue} a${roundedValue},${roundedValue} 0 0 1 -${roundedValue},-${roundedValue} v-${diffValue_2} a${roundedValue},${roundedValue} 0 0 1 ${roundedValue},-${roundedValue} z`;
}
function helperFn783() {
  const localValue_68 = helperFn774("__overlaySvg");
  localValue_68 && localValue_68.remove();
}
function applyStyle_2() {
  const elementById = document.getElementById("driver-dummy-element");
  if (elementById) return elementById;
  let element = document.createElement("div");
  return element.id = "driver-dummy-element", element.style.width = "0", element.style.height = "0", element.style.pointerEvents = "none", element.style.opacity = "0", element.style.position = "fixed", element.style.top = "50%", element.style.left = "50%", document.body.appendChild(element), element;
}
function setupDom_3(input_64) {
  const {
    element: localValue_69
  } = input_64;
  let branchValue_6 = typeof localValue_69 == "function" ? localValue_69() : typeof localValue_69 == "string" ? document.querySelector(localValue_69) : localValue_69;
  branchValue_6 || (branchValue_6 = applyStyle_2()), applyStyle_3(branchValue_6, input_64);
}
function helperFn786() {
  const localValue_71 = helperFn774("__activeElement"),
    localValue_72 = helperFn774("__activeStep");
  localValue_71 && (updatePopoverPosition_3(localValue_71), helperFn778(), updatePopoverPosition_5(localValue_71, localValue_72));
}
function applyStyle_3(classList_2, extra_9) {
  var disableActiveInteraction;
  const localValue_74 = Date.now(),
    localValue_75 = helperFn774("__activeStep"),
    fallbackValue_9 = helperFn774("__activeElement") || classList_2,
    flag_10 = !fallbackValue_9 || fallbackValue_9 === classList_2,
    flag_2 = classList_2.id === "driver-dummy-element",
    flag_3 = fallbackValue_9.id === "driver-dummy-element",
    localValue_80 = helperFn761("animate"),
    onHighlightStarted_2 = extra_9.onHighlightStarted || helperFn761("onHighlightStarted"),
    fallbackValue_12 = extra_9?.onHighlighted || helperFn761("onHighlighted"),
    fallbackValue_13 = localValue_75?.onDeselected || helperFn761("onDeselected"),
    localValue_84 = helperFn761(),
    localValue_85 = helperFn774();
  !flag_10 && fallbackValue_13 && fallbackValue_13(flag_3 ? void 0 : fallbackValue_9, localValue_75, {
    config: localValue_84,
    state: localValue_85,
    driver: helperFn763()
  }), onHighlightStarted_2 && onHighlightStarted_2(flag_2 ? void 0 : classList_2, extra_9, {
    config: localValue_84,
    state: localValue_85,
    driver: helperFn763()
  });
  const fallbackValue_14 = !flag_10 && localValue_80;
  let invertedFlag = !1;
  applyStyle_5(), helperFn773("previousStep", localValue_75), helperFn773("previousElement", fallbackValue_9), helperFn773("activeStep", extra_9), helperFn773("activeElement", classList_2);
  const fn1 = () => {
    if (helperFn774("__transitionCallback") !== fn1) return;
    const diffValue_3 = Date.now() - localValue_74,
      flag_4 = 400 - diffValue_3 <= 400 / 2;
    extra_9.popover && flag_4 && !invertedFlag && fallbackValue_14 && (applyStyle_6(classList_2, extra_9), invertedFlag = !0), helperFn761("animate") && diffValue_3 < 400 ? updatePopoverPosition_2(diffValue_3, 400, fallbackValue_9, classList_2) : (updatePopoverPosition_3(classList_2), fallbackValue_12 && fallbackValue_12(flag_2 ? void 0 : classList_2, extra_9, {
      config: helperFn761(),
      state: helperFn774(),
      driver: helperFn763()
    }), helperFn773("__transitionCallback", void 0), helperFn773("__previousStep", localValue_75), helperFn773("__previousElement", fallbackValue_9), helperFn773("__activeStep", extra_9), helperFn773("__activeElement", classList_2)), window.requestAnimationFrame(fn1);
  };
  helperFn773("__transitionCallback", fn1), window.requestAnimationFrame(fn1), scrollToTarget(classList_2), !fallbackValue_14 && extra_9.popover && applyStyle_6(classList_2, extra_9), fallbackValue_9.classList.remove("driver-active-element", "driver-no-interaction"), fallbackValue_9.removeAttribute("aria-haspopup"), fallbackValue_9.removeAttribute("aria-expanded"), fallbackValue_9.removeAttribute("aria-controls"), ((disableActiveInteraction = extra_9.disableActiveInteraction) != null ? disableActiveInteraction : helperFn761("disableActiveInteraction")) && classList_2.classList.add("driver-no-interaction"), classList_2.classList.add("driver-active-element"), classList_2.setAttribute("aria-haspopup", "dialog"), classList_2.setAttribute("aria-expanded", "true"), classList_2.setAttribute("aria-controls", "driver-popover-content");
}
function applyStyle_4() {
  var localValue_90;
  (localValue_90 = document.getElementById("driver-dummy-element")) == null || localValue_90.remove(), document.querySelectorAll(".driver-active-element").forEach(item_5 => {
    item_5.classList.remove("driver-active-element", "driver-no-interaction"), item_5.removeAttribute("aria-haspopup"), item_5.removeAttribute("aria-expanded"), item_5.removeAttribute("aria-controls");
  });
}
function handleResize() {
  const localValue_91 = helperFn774("__resizeTimeout");
  localValue_91 && window.cancelAnimationFrame(localValue_91), helperFn773("__resizeTimeout", window.requestAnimationFrame(helperFn786));
}
function handleKeydown(keyCode_2) {
  var localValue_92;
  if (!helperFn774("isInitialized") || !(keyCode_2.key === "Tab" || keyCode_2.keyCode === 9)) return;
  const localValue_93 = helperFn774("__activeElement"),
    branchValue_7 = (localValue_92 = helperFn774("popover")) == null ? void 0 : localValue_92.wrapper,
    setupDomResult = setupDom([...(branchValue_7 ? [branchValue_7] : []), ...(localValue_93 ? [localValue_93] : [])]),
    localValue_96 = setupDomResult[0],
    localValue_97 = setupDomResult[setupDomResult.length - 1];
  if (keyCode_2.preventDefault(), keyCode_2.shiftKey) {
    const fallbackValue_15 = setupDomResult[setupDomResult.indexOf(document.activeElement) - 1] || localValue_97;
    fallbackValue_15?.focus();
  } else {
    const fallbackValue_16 = setupDomResult[setupDomResult.indexOf(document.activeElement) + 1] || localValue_96;
    fallbackValue_16?.focus();
  }
}
function handleKeyup(event_3) {
  var localValue_100;
  ((localValue_100 = helperFn761("allowKeyboardControl")) == null || localValue_100) && (event_3.key === "Escape" ? helperFn765("escapePress") : event_3.key === "ArrowRight" ? helperFn765("arrowRightPress") : event_3.key === "ArrowLeft" && helperFn765("arrowLeftPress"));
}
function helperFn792(event_4, extra_10, param2_4) {
  const fn1 = (target_4, extra_11) => {
    const target = target_4.target;
    event_4.contains(target) && ((!param2_4 || param2_4(target)) && (target_4.preventDefault(), target_4.stopPropagation(), target_4.stopImmediatePropagation()), extra_11?.(target_4));
  };
  document.addEventListener("pointerdown", fn1, !0), document.addEventListener("mousedown", fn1, !0), document.addEventListener("pointerup", fn1, !0), document.addEventListener("mouseup", fn1, !0), document.addEventListener("click", event => {
    fn1(event, extra_10);
  }, !0);
}
function helperFn793() {
  window.addEventListener("keyup", handleKeyup, !1), window.addEventListener("keydown", handleKeydown, !1), window.addEventListener("resize", handleResize), window.addEventListener("scroll", handleResize);
}
function helperFn794() {
  window.removeEventListener("keyup", handleKeyup), window.removeEventListener("resize", handleResize), window.removeEventListener("scroll", handleResize);
}
function applyStyle_5() {
  const localValue_102 = helperFn774("popover");
  localValue_102 && (localValue_102.wrapper.style.display = "none");
}
function applyStyle_6(classList_3, extra_12) {
  var popover, popover_2;
  let localValue_105 = helperFn774("popover");
  localValue_105 && document.body.removeChild(localValue_105.wrapper), localValue_105 = applyStyle_7(), document.body.appendChild(localValue_105.wrapper);
  const {
    title: popover_17,
    description: popover_18,
    showButtons: popover_19,
    disableButtons: popover_20,
    showProgress: popover_21,
    nextBtnText: popover_22 = helperFn761("nextBtnText") || "Next &rarr;",
    prevBtnText: popover_23 = helperFn761("prevBtnText") || "&larr; Previous",
    progressText: popover_24 = helperFn761("progressText") || "{current} of {total}"
  } = extra_12.popover || {};
  localValue_105.nextButton.innerHTML = popover_22, localValue_105.previousButton.innerHTML = popover_23, localValue_105.progress.innerHTML = popover_24, popover_17 ? (localValue_105.title.innerHTML = popover_17, localValue_105.title.style.display = "block") : localValue_105.title.style.display = "none", popover_18 ? (localValue_105.description.innerHTML = popover_18, localValue_105.description.style.display = "block") : localValue_105.description.style.display = "none";
  const fallbackValue_25 = popover_19 || helperFn761("showButtons"),
    fallbackValue_26 = popover_21 || helperFn761("showProgress") || !1,
    fallbackValue_27 = fallbackValue_25?.includes("next") || fallbackValue_25?.includes("previous") || fallbackValue_26;
  localValue_105.closeButton.style.display = fallbackValue_25.includes("close") ? "block" : "none", fallbackValue_27 ? (localValue_105.footer.style.display = "flex", localValue_105.progress.style.display = fallbackValue_26 ? "block" : "none", localValue_105.nextButton.style.display = fallbackValue_25.includes("next") ? "block" : "none", localValue_105.previousButton.style.display = fallbackValue_25.includes("previous") ? "block" : "none") : localValue_105.footer.style.display = "none";
  const itemList = popover_20 || helperFn761("disableButtons") || [];
  itemList != null && itemList.includes("next") && (localValue_105.nextButton.disabled = !0, localValue_105.nextButton.classList.add("driver-popover-btn-disabled")), itemList != null && itemList.includes("previous") && (localValue_105.previousButton.disabled = !0, localValue_105.previousButton.classList.add("driver-popover-btn-disabled")), itemList != null && itemList.includes("close") && (localValue_105.closeButton.disabled = !0, localValue_105.closeButton.classList.add("driver-popover-btn-disabled"));
  const wrapper = localValue_105.wrapper;
  wrapper.style.display = "block", wrapper.style.left = "", wrapper.style.top = "", wrapper.style.bottom = "", wrapper.style.right = "", wrapper.id = "driver-popover-content", wrapper.setAttribute("role", "dialog"), wrapper.setAttribute("aria-labelledby", "driver-popover-title"), wrapper.setAttribute("aria-describedby", "driver-popover-description");
  const arrow = localValue_105.arrow;
  arrow.className = "driver-popover-arrow";
  const branchValue_8 = ((popover = extra_12.popover) == null ? void 0 : popover.popoverClass) || helperFn761("popoverClass") || "";
  wrapper.className = `driver-popover ${branchValue_8}`.trim(), helperFn792(localValue_105.wrapper, target_5 => {
    var popover_3, popover_4, popover_5;
    const target_2 = target_5.target,
      branchValue_10 = ((popover_3 = extra_12.popover) == null ? void 0 : popover_3.onNextClick) || helperFn761("onNextClick"),
      branchValue_11 = ((popover_4 = extra_12.popover) == null ? void 0 : popover_4.onPrevClick) || helperFn761("onPrevClick"),
      branchValue_12 = ((popover_5 = extra_12.popover) == null ? void 0 : popover_5.onCloseClick) || helperFn761("onCloseClick");
    if (target_2.closest(".driver-popover-next-btn")) return branchValue_10 ? branchValue_10(classList_3, extra_12, {
      config: helperFn761(),
      state: helperFn774(),
      driver: helperFn763()
    }) : helperFn765("nextClick");
    if (target_2.closest(".driver-popover-prev-btn")) return branchValue_11 ? branchValue_11(classList_3, extra_12, {
      config: helperFn761(),
      state: helperFn774(),
      driver: helperFn763()
    }) : helperFn765("prevClick");
    if (target_2.closest(".driver-popover-close-btn")) return branchValue_12 ? branchValue_12(classList_3, extra_12, {
      config: helperFn761(),
      state: helperFn774(),
      driver: helperFn763()
    }) : helperFn765("closeClick");
  }, user_2 => !(localValue_105 != null && localValue_105.description.contains(user_2)) && !(localValue_105 != null && localValue_105.title.contains(user_2)) && typeof user_2.className == "string" && user_2.className.includes("driver-popover")), helperFn773("popover", localValue_105);
  const branchValue_9 = ((popover_2 = extra_12.popover) == null ? void 0 : popover_2.onPopoverRender) || helperFn761("onPopoverRender");
  branchValue_9 && branchValue_9(localValue_105, {
    config: helperFn761(),
    state: helperFn774(),
    driver: helperFn763()
  }), updatePopoverPosition_5(classList_3, extra_12), scrollToTarget(wrapper);
  const localValue_122 = classList_3.classList.contains("driver-dummy-element"),
    setupDomResult_2 = setupDom([wrapper, ...(localValue_122 ? [] : [classList_3])]);
  setupDomResult_2.length > 0 && setupDomResult_2[0].focus();
}
function updatePopoverPosition_4() {
  const localValue_131 = helperFn774("popover");
  if (!(localValue_131 != null && localValue_131.wrapper)) return;
  const boundingClientRect = localValue_131.wrapper.getBoundingClientRect(),
    numValue_5 = helperFn761("stagePadding") || 0,
    numValue_6 = helperFn761("popoverOffset") || 0;
  return {
    width: boundingClientRect.width + numValue_5 + numValue_6,
    height: boundingClientRect.height + numValue_5 + numValue_6,
    realWidth: boundingClientRect.width,
    realHeight: boundingClientRect.height
  };
}
function checkCondition_4(input_73, extra_13) {
  const {
    elementDimensions: localValue_134,
    popoverDimensions: localValue_135,
    popoverPadding: localValue_136,
    popoverArrowDimensions: localValue_137
  } = extra_13;
  return input_73 === "start" ? Math.max(Math.min(localValue_134.top - localValue_136, window.innerHeight - localValue_135.realHeight - localValue_137.width), localValue_137.width) : input_73 === "end" ? Math.max(Math.min(localValue_134.top - localValue_135?.realHeight + localValue_134.height + localValue_136, window.innerHeight - localValue_135?.realHeight - localValue_137.width), localValue_137.width) : input_73 === "center" ? Math.max(Math.min(localValue_134.top + localValue_134.height / 2 - localValue_135?.realHeight / 2, window.innerHeight - localValue_135?.realHeight - localValue_137.width), localValue_137.width) : 0;
}
function checkCondition_5(input_74, extra_14) {
  const {
    elementDimensions: localValue_138,
    popoverDimensions: localValue_139,
    popoverPadding: localValue_140,
    popoverArrowDimensions: localValue_141
  } = extra_14;
  return input_74 === "start" ? Math.max(Math.min(localValue_138.left - localValue_140, window.innerWidth - localValue_139.realWidth - localValue_141.width), localValue_141.width) : input_74 === "end" ? Math.max(Math.min(localValue_138.left - localValue_139?.realWidth + localValue_138.width + localValue_140, window.innerWidth - localValue_139?.realWidth - localValue_141.width), localValue_141.width) : input_74 === "center" ? Math.max(Math.min(localValue_138.left + localValue_138.width / 2 - localValue_139?.realWidth / 2, window.innerWidth - localValue_139?.realWidth - localValue_141.width), localValue_141.width) : 0;
}
function updatePopoverPosition_5(item_10, extra_15) {
  const localValue_142 = helperFn774("popover");
  if (!localValue_142) return;
  const {
      align: configObject = "start",
      side: configObject_2 = "left"
    } = extra_15?.popover || {},
    localValue_145 = configObject,
    staticText_2 = item_10.id === "driver-dummy-element" ? "over" : configObject_2,
    numValue_7 = helperFn761("stagePadding") || 0,
    popoverPosition4Response = updatePopoverPosition_4(),
    boundingClientRect = localValue_142.arrow.getBoundingClientRect(),
    boundingClientRect2 = item_10.getBoundingClientRect(),
    topDiff = boundingClientRect2.top - popoverPosition4Response.height;
  let flag_5 = topDiff >= 0;
  const innerHeightDiff = window.innerHeight - (boundingClientRect2.bottom + popoverPosition4Response.height);
  let flag_6 = innerHeightDiff >= 0;
  const leftDiff = boundingClientRect2.left - popoverPosition4Response.width;
  let flag_7 = leftDiff >= 0;
  const innerWidthDiff = window.innerWidth - (boundingClientRect2.right + popoverPosition4Response.width);
  let flag_8 = innerWidthDiff >= 0;
  const fallbackValue_39 = !flag_5 && !flag_6 && !flag_7 && !flag_8;
  let localValue_158 = staticText_2;
  if (staticText_2 === "top" && flag_5 ? flag_8 = flag_7 = flag_6 = !1 : staticText_2 === "bottom" && flag_6 ? flag_8 = flag_7 = flag_5 = !1 : staticText_2 === "left" && flag_7 ? flag_8 = flag_5 = flag_6 = !1 : staticText_2 === "right" && flag_8 && (flag_7 = flag_5 = flag_6 = !1), staticText_2 === "over") {
    const diffValue_4 = window.innerWidth / 2 - popoverPosition4Response.realWidth / 2,
      diffValue_5 = window.innerHeight / 2 - popoverPosition4Response.realHeight / 2;
    localValue_142.wrapper.style.left = `${diffValue_4}px`, localValue_142.wrapper.style.right = "auto", localValue_142.wrapper.style.top = `${diffValue_5}px`, localValue_142.wrapper.style.bottom = "auto";
  } else if (fallbackValue_39) {
    const diffValue_6 = window.innerWidth / 2 - popoverPosition4Response?.realWidth / 2,
      num = 10;
    localValue_142.wrapper.style.left = `${diffValue_6}px`, localValue_142.wrapper.style.right = "auto", localValue_142.wrapper.style.bottom = `${num}px`, localValue_142.wrapper.style.top = "auto";
  } else if (flag_7) {
    const minValue_2 = Math.min(leftDiff, window.innerWidth - popoverPosition4Response?.realWidth - boundingClientRect.width),
      checkConditionResult = checkCondition_4(localValue_145, {
        elementDimensions: boundingClientRect2,
        popoverDimensions: popoverPosition4Response,
        popoverPadding: numValue_7,
        popoverArrowDimensions: boundingClientRect
      });
    localValue_142.wrapper.style.left = `${minValue_2}px`, localValue_142.wrapper.style.top = `${checkConditionResult}px`, localValue_142.wrapper.style.bottom = "auto", localValue_142.wrapper.style.right = "auto", localValue_158 = "left";
  } else if (flag_8) {
    const minValue_3 = Math.min(innerWidthDiff, window.innerWidth - popoverPosition4Response?.realWidth - boundingClientRect.width),
      checkConditionResult_2 = checkCondition_4(localValue_145, {
        elementDimensions: boundingClientRect2,
        popoverDimensions: popoverPosition4Response,
        popoverPadding: numValue_7,
        popoverArrowDimensions: boundingClientRect
      });
    localValue_142.wrapper.style.right = `${minValue_3}px`, localValue_142.wrapper.style.top = `${checkConditionResult_2}px`, localValue_142.wrapper.style.bottom = "auto", localValue_142.wrapper.style.left = "auto", localValue_158 = "right";
  } else if (flag_5) {
    const minValue_4 = Math.min(topDiff, window.innerHeight - popoverPosition4Response.realHeight - boundingClientRect.width);
    let checkConditionResult_3 = checkCondition_5(localValue_145, {
      elementDimensions: boundingClientRect2,
      popoverDimensions: popoverPosition4Response,
      popoverPadding: numValue_7,
      popoverArrowDimensions: boundingClientRect
    });
    localValue_142.wrapper.style.top = `${minValue_4}px`, localValue_142.wrapper.style.left = `${checkConditionResult_3}px`, localValue_142.wrapper.style.bottom = "auto", localValue_142.wrapper.style.right = "auto", localValue_158 = "top";
  } else if (flag_6) {
    const minValue_5 = Math.min(innerHeightDiff, window.innerHeight - popoverPosition4Response?.realHeight - boundingClientRect.width);
    let checkConditionResult_4 = checkCondition_5(localValue_145, {
      elementDimensions: boundingClientRect2,
      popoverDimensions: popoverPosition4Response,
      popoverPadding: numValue_7,
      popoverArrowDimensions: boundingClientRect
    });
    localValue_142.wrapper.style.left = `${checkConditionResult_4}px`, localValue_142.wrapper.style.bottom = `${minValue_5}px`, localValue_142.wrapper.style.top = "auto", localValue_142.wrapper.style.right = "auto", localValue_158 = "bottom";
  }
  fallbackValue_39 ? localValue_142.arrow.classList.add("driver-popover-arrow-none") : updatePopoverPosition_6(localValue_145, localValue_158, item_10);
}
function updatePopoverPosition_6(input_76, extra_16, param2_5) {
  const localValue_170 = helperFn774("popover");
  if (!localValue_170) return;
  const boundingClientRect = param2_5.getBoundingClientRect(),
    popoverPosition4Response_2 = updatePopoverPosition_4(),
    arrow_2 = localValue_170.arrow,
    width = popoverPosition4Response_2.width,
    windowInnerWidth = window.innerWidth,
    width_2 = boundingClientRect.width,
    left = boundingClientRect.left,
    height = popoverPosition4Response_2.height,
    windowInnerHeight = window.innerHeight,
    top = boundingClientRect.top,
    height_2 = boundingClientRect.height;
  arrow_2.className = "driver-popover-arrow";
  let localValue_179 = extra_16,
    localValue_180 = input_76;
  if (extra_16 === "top" ? (left + width_2 <= 0 ? (localValue_179 = "right", localValue_180 = "end") : left + width_2 - width <= 0 && (localValue_179 = "top", localValue_180 = "start"), left >= windowInnerWidth ? (localValue_179 = "left", localValue_180 = "end") : left + width >= windowInnerWidth && (localValue_179 = "top", localValue_180 = "end")) : extra_16 === "bottom" ? (left + width_2 <= 0 ? (localValue_179 = "right", localValue_180 = "start") : left + width_2 - width <= 0 && (localValue_179 = "bottom", localValue_180 = "start"), left >= windowInnerWidth ? (localValue_179 = "left", localValue_180 = "start") : left + width >= windowInnerWidth && (localValue_179 = "bottom", localValue_180 = "end")) : extra_16 === "left" ? (top + height_2 <= 0 ? (localValue_179 = "bottom", localValue_180 = "end") : top + height_2 - height <= 0 && (localValue_179 = "left", localValue_180 = "start"), top >= windowInnerHeight ? (localValue_179 = "top", localValue_180 = "end") : top + height >= windowInnerHeight && (localValue_179 = "left", localValue_180 = "end")) : extra_16 === "right" && (top + height_2 <= 0 ? (localValue_179 = "bottom", localValue_180 = "start") : top + height_2 - height <= 0 && (localValue_179 = "right", localValue_180 = "start"), top >= windowInnerHeight ? (localValue_179 = "top", localValue_180 = "start") : top + height >= windowInnerHeight && (localValue_179 = "right", localValue_180 = "end")), !localValue_179) arrow_2.classList.add("driver-popover-arrow-none");else {
    arrow_2.classList.add(`driver-popover-arrow-side-${localValue_179}`), arrow_2.classList.add(`driver-popover-arrow-align-${localValue_180}`);
    const rect = param2_5.getBoundingClientRect(),
      boundingClientRect2 = arrow_2.getBoundingClientRect(),
      numValue_8 = helperFn761("stagePadding") || 0,
      isLeftDiff = rect.left - numValue_8 < window.innerWidth && rect.right + numValue_8 > 0 && rect.top - numValue_8 < window.innerHeight && rect.bottom + numValue_8 > 0;
    extra_16 === "bottom" && isLeftDiff && (boundingClientRect2.x > rect.x && boundingClientRect2.x + boundingClientRect2.width < rect.x + rect.width ? localValue_170.wrapper.style.transform = "translateY(0)" : (arrow_2.classList.remove(`driver-popover-arrow-align-${localValue_180}`), arrow_2.classList.add("driver-popover-arrow-none"), localValue_170.wrapper.style.transform = `translateY(-${numValue_8 / 2}px)`));
  }
}
function applyStyle_7() {
  const element = document.createElement("div");
  element.classList.add("driver-popover");
  const element2 = document.createElement("div");
  element2.classList.add("driver-popover-arrow");
  const element3 = document.createElement("header");
  element3.id = "driver-popover-title", element3.classList.add("driver-popover-title"), element3.style.display = "none", element3.innerText = "Popover Title";
  const element4 = document.createElement("div");
  element4.id = "driver-popover-description", element4.classList.add("driver-popover-description"), element4.style.display = "none", element4.innerText = "Popover description is here";
  const element5 = document.createElement("button");
  element5.type = "button", element5.classList.add("driver-popover-close-btn"), element5.setAttribute("aria-label", "Close"), element5.innerHTML = "&times;";
  const element6 = document.createElement("footer");
  element6.classList.add("driver-popover-footer");
  const element7 = document.createElement("span");
  element7.classList.add("driver-popover-progress-text"), element7.innerText = "";
  const element8 = document.createElement("span");
  element8.classList.add("driver-popover-navigation-btns");
  const element9 = document.createElement("button");
  element9.type = "button", element9.classList.add("driver-popover-prev-btn"), element9.innerHTML = "&larr; Previous";
  const element10 = document.createElement("button");
  return element10.type = "button", element10.classList.add("driver-popover-next-btn"), element10.innerHTML = "Next &rarr;", element8.appendChild(element9), element8.appendChild(element10), element6.appendChild(element7), element6.appendChild(element8), element.appendChild(element5), element.appendChild(element2), element.appendChild(element3), element.appendChild(element4), element.appendChild(element6), {
    wrapper: element,
    arrow: element2,
    title: element3,
    description: element4,
    footer: element6,
    previousButton: element9,
    nextButton: element10,
    closeButton: element5,
    footerButtons: element8,
    progress: element7
  };
}
function setupDom_4() {
  var parentElement_2;
  const localValue_185 = helperFn774("popover");
  localValue_185 && ((parentElement_2 = localValue_185.wrapper.parentElement) == null || parentElement_2.removeChild(localValue_185.wrapper));
}
function applyStyle_8(input_77 = {}) {
  helperFn759(input_77);
  function helperFn807() {
    helperFn761("allowClose") && applyStyle_10();
  }
  function helperFn808() {
    const localValue_186 = helperFn761("overlayClickBehavior");
    if (helperFn761("allowClose") && localValue_186 === "close") {
      applyStyle_10();
      return;
    }
    if (typeof localValue_186 == "function") {
      const localValue_187 = helperFn774("__activeStep"),
        localValue_188 = helperFn774("__activeElement");
      localValue_186(localValue_188, localValue_187, {
        config: helperFn761(),
        state: helperFn774(),
        driver: helperFn763()
      });
      return;
    }
    localValue_186 === "nextStep" && helperFn809();
  }
  function helperFn809() {
    const localValue_189 = helperFn774("activeIndex"),
      itemList_2 = helperFn761("steps") || [];
    if (typeof localValue_189 > "u") return;
    const numValueSum = localValue_189 + 1;
    itemList_2[numValueSum] ? buildList(numValueSum) : applyStyle_10();
  }
  function helperFn810() {
    const localValue_192 = helperFn774("activeIndex"),
      itemList_3 = helperFn761("steps") || [];
    if (typeof localValue_192 > "u") return;
    const diffValue_7 = localValue_192 - 1;
    itemList_3[diffValue_7] ? buildList(diffValue_7) : applyStyle_10();
  }
  function helperFn811(input_78) {
    (helperFn761("steps") || [])[input_78] ? buildList(input_78) : applyStyle_10();
  }
  function checkCondition_8() {
    var popover_6;
    if (helperFn774("__transitionCallback")) return;
    const localValue_196 = helperFn774("activeIndex"),
      localValue_197 = helperFn774("__activeStep"),
      localValue_198 = helperFn774("__activeElement");
    if (typeof localValue_196 > "u" || typeof localValue_197 > "u" || typeof helperFn774("activeIndex") > "u") return;
    const branchValue_13 = ((popover_6 = localValue_197.popover) == null ? void 0 : popover_6.onPrevClick) || helperFn761("onPrevClick");
    if (branchValue_13) return branchValue_13(localValue_198, localValue_197, {
      config: helperFn761(),
      state: helperFn774(),
      driver: helperFn763()
    });
    helperFn810();
  }
  function checkCondition_9() {
    var popover_7;
    if (helperFn774("__transitionCallback")) return;
    const localValue_201 = helperFn774("activeIndex"),
      localValue_202 = helperFn774("__activeStep"),
      localValue_203 = helperFn774("__activeElement");
    if (typeof localValue_201 > "u" || typeof localValue_202 > "u") return;
    const branchValue_14 = ((popover_7 = localValue_202.popover) == null ? void 0 : popover_7.onNextClick) || helperFn761("onNextClick");
    if (branchValue_14) return branchValue_14(localValue_203, localValue_202, {
      config: helperFn761(),
      state: helperFn774(),
      driver: helperFn763()
    });
    helperFn809();
  }
  function applyStyle_9() {
    helperFn774("isInitialized") || (helperFn773("isInitialized", !0), document.body.classList.add("driver-active", helperFn761("animate") ? "driver-fade" : "driver-simple"), helperFn793(), helperFn764("overlayClick", helperFn808), helperFn764("escapePress", helperFn807), helperFn764("arrowLeftPress", checkCondition_8), helperFn764("arrowRightPress", checkCondition_9));
  }
  function buildList(input_79 = 0) {
    var popover_8, popover_9, popover_10, popover_11, popover_12, popover_13, popover_14, popover_15;
    const localValue_213 = helperFn761("steps");
    if (!localValue_213) {
      console.error("No steps to drive through"), applyStyle_10();
      return;
    }
    if (!localValue_213[input_79]) {
      applyStyle_10();
      return;
    }
    helperFn773("__activeOnDestroyed", document.activeElement), helperFn773("activeIndex", input_79);
    const localValue_214 = localValue_213[input_79],
      localValue_215 = localValue_213[input_79 + 1],
      localValue_216 = localValue_213[input_79 - 1],
      branchValue_15 = ((popover_8 = localValue_214.popover) == null ? void 0 : popover_8.doneBtnText) || helperFn761("doneBtnText") || "Done",
      localValue_218 = helperFn761("allowClose"),
      branchValue_16 = typeof ((popover_9 = localValue_214.popover) == null ? void 0 : popover_9.showProgress) < "u" ? (popover_10 = localValue_214.popover) == null ? void 0 : popover_10.showProgress : helperFn761("showProgress"),
      localValue_220 = (((popover_11 = localValue_214.popover) == null ? void 0 : popover_11.progressText) || helperFn761("progressText") || "{{current}} of {{total}}").replace("{{current}}", `${input_79 + 1}`).replace("{{total}}", `${localValue_213.length}`),
      branchValue_17 = ((popover_12 = localValue_214.popover) == null ? void 0 : popover_12.showButtons) || helperFn761("showButtons"),
      filteredItems = ["next", "previous", ...(localValue_218 ? ["close"] : [])].filter(item_6 => !(branchValue_17 != null && branchValue_17.length) || branchValue_17.includes(item_6)),
      branchValue_18 = ((popover_13 = localValue_214.popover) == null ? void 0 : popover_13.onNextClick) || helperFn761("onNextClick"),
      branchValue_19 = ((popover_14 = localValue_214.popover) == null ? void 0 : popover_14.onPrevClick) || helperFn761("onPrevClick"),
      branchValue_20 = ((popover_15 = localValue_214.popover) == null ? void 0 : popover_15.onCloseClick) || helperFn761("onCloseClick");
    setupDom_3({
      ...localValue_214,
      popover: {
        showButtons: filteredItems,
        nextBtnText: localValue_215 ? void 0 : branchValue_15,
        disableButtons: [...(localValue_216 ? [] : ["previous"])],
        showProgress: branchValue_16,
        progressText: localValue_220,
        onNextClick: branchValue_18 || (() => {
          localValue_215 ? buildList(input_79 + 1) : applyStyle_10();
        }),
        onPrevClick: branchValue_19 || (() => {
          buildList(input_79 - 1);
        }),
        onCloseClick: branchValue_20 || (() => {
          applyStyle_10();
        }),
        ...(localValue_214?.popover || {})
      }
    });
  }
  function applyStyle_10(item_11 = !0) {
    const localValue_226 = helperFn774("__activeElement"),
      localValue_227 = helperFn774("__activeStep"),
      localValue_228 = helperFn774("__activeOnDestroyed"),
      localValue_229 = helperFn761("onDestroyStarted");
    if (item_11 && localValue_229) {
      const flag_11 = !localValue_226 || localValue_226?.id === "driver-dummy-element";
      localValue_229(flag_11 ? void 0 : localValue_226, localValue_227, {
        config: helperFn761(),
        state: helperFn774(),
        driver: helperFn763()
      });
      return;
    }
    const fallbackValue_51 = localValue_227?.onDeselected || helperFn761("onDeselected"),
      localValue_231 = helperFn761("onDestroyed");
    if (document.body.classList.remove("driver-active", "driver-fade", "driver-simple"), helperFn794(), setupDom_4(), applyStyle_4(), helperFn783(), helperFn766(), helperFn775(), localValue_226 && localValue_227) {
      const flag_9 = localValue_226.id === "driver-dummy-element";
      fallbackValue_51 && fallbackValue_51(flag_9 ? void 0 : localValue_226, localValue_227, {
        config: helperFn761(),
        state: helperFn774(),
        driver: helperFn763()
      }), localValue_231 && localValue_231(flag_9 ? void 0 : localValue_226, localValue_227, {
        config: helperFn761(),
        state: helperFn774(),
        driver: helperFn763()
      });
    }
    localValue_228 && localValue_228.focus();
  }
  const obj1 = {
    isActive: () => helperFn774("isInitialized") || !1,
    refresh: handleResize,
    drive: (input_81 = 0) => {
      applyStyle_9(), buildList(input_81);
    },
    setConfig: helperFn759,
    setSteps: steps_2 => {
      helperFn775(), helperFn759({
        ...helperFn761(),
        steps: steps_2
      });
    },
    getConfig: helperFn761,
    getState: helperFn774,
    getActiveIndex: () => helperFn774("activeIndex"),
    isFirstStep: () => helperFn774("activeIndex") === 0,
    isLastStep: () => {
      const itemList_4 = helperFn761("steps") || [],
        localValue_235 = helperFn774("activeIndex");
      return localValue_235 !== void 0 && localValue_235 === itemList_4.length - 1;
    },
    getActiveStep: () => helperFn774("activeStep"),
    getActiveElement: () => helperFn774("activeElement"),
    getPreviousElement: () => helperFn774("previousElement"),
    getPreviousStep: () => helperFn774("previousStep"),
    moveNext: helperFn809,
    movePrevious: helperFn810,
    moveTo: helperFn811,
    hasNextStep: () => {
      const itemList_5 = helperFn761("steps") || [],
        localValue_237 = helperFn774("activeIndex");
      return localValue_237 !== void 0 && !!itemList_5[localValue_237 + 1];
    },
    hasPreviousStep: () => {
      const itemList_6 = helperFn761("steps") || [],
        localValue_239 = helperFn774("activeIndex");
      return localValue_239 !== void 0 && !!itemList_6[localValue_239 - 1];
    },
    highlight: popover_16 => {
      applyStyle_9(), setupDom_3({
        ...popover_16,
        popover: popover_16.popover ? {
          showButtons: [],
          showProgress: !1,
          progressText: "",
          ...popover_16.popover
        } : void 0
      });
    },
    destroy: () => {
      applyStyle_10(!1);
    }
  };
  return helperFn762(obj1), obj1;
}
const hOMECOMMUNITYENTRYProps = {
    HOME_COMMUNITY_ENTRY: 1,
    COMMUNITY_EXPLORE: 2,
    MINOR_SECTION_INTRO: 3,
    MINOR_SECTION_FEEDBACK: 4,
    MINOR_SECTION_CLICK: 5,
    RATING_LIST_INTRO: 6,
    RATING_LIST_FEEDBACK: 7,
    RATING_ITEM_CARD: 8,
    RATING_ITEM_STARS: 9,
    RATING_DETAIL_FEEDBACK: 10,
    COMMUNITY_HOT: 11,
    COMMUNITY_RANDOM: 12,
    COMMUNITY_REFRESH: 13,
    COMMUNITY_COLLECTION: 14,
    COMMUNITY_FINAL: 15,
    COMPLETED: 100
  },
  Ss = "scoring-tour-step",
  Ir = "scoring-tour-completed",
  wn = ref(hOMECOMMUNITYENTRYProps.HOME_COMMUNITY_ENTRY),
  _n = ref(!1),
  Ot = ref(null);
function syncStorage() {
  if (localStorage.getItem(Ir) === "true") {
    _n.value = !0;
    return;
  }
  const item = localStorage.getItem(Ss);
  if (item) {
    const int = parseInt(item, 10);
    isNaN(int) || (wn.value = int);
  }
}
function syncStorage_2(input_84) {
  wn.value = input_84, localStorage.setItem(Ss, input_84.toString());
}
function syncStorage_3() {
  _n.value = !0, localStorage.setItem(Ir, "true"), localStorage.removeItem(Ss), Ot.value && (Ot.value.destroy(), Ot.value = null);
}
function syncStorage_4() {
  _n.value = !1, wn.value = hOMECOMMUNITYENTRYProps.HOME_COMMUNITY_ENTRY, localStorage.removeItem(Ir), localStorage.removeItem(Ss);
}
function syncStorage_5(input_85 = hOMECOMMUNITYENTRYProps.HOME_COMMUNITY_ENTRY) {
  _n.value = !1, wn.value = input_85, localStorage.removeItem(Ir), localStorage.setItem(Ss, input_85.toString());
}
function checkCondition_6(input_86) {
  return Ot.value && Ot.value.destroy(), Ot.value = applyStyle_8({
    showProgress: !1,
    animate: !0,
    allowClose: !1,
    allowKeyboardControl: !1,
    disableActiveInteraction: !0,
    overlayColor: "rgba(0, 0, 0, 0.6)",
    stagePadding: 8,
    stageRadius: 8,
    popoverClass: "scoring-tour-popover",
    nextBtnText: "我知道了",
    doneBtnText: "完成",
    showButtons: ["next"],
    ...input_86
  }), Ot.value;
}
function setupDom_5(element_2, extra_17, param2_6, param3_3) {
  const checkConditionResult_5 = checkCondition_6({
    nextBtnText: param3_3?.nextBtnText ?? "我知道了",
    disableActiveInteraction: !(param3_3?.allowInteraction ?? !1)
  });
  return checkConditionResult_5.highlight({
    element: element_2,
    popover: {
      title: extra_17,
      description: param2_6,
      side: param3_3?.side ?? "bottom",
      align: param3_3?.align ?? "center",
      onNextClick: param3_3?.onNextClick,
      onPopoverRender: param3_3?.showSkipButton ? wrapper_2 => {
        const element = document.createElement("button");
        element.className = "tour-skip-btn", element.textContent = "我想自己探索，退出向导", element.onclick = () => {
          syncStorage_3(), helperFn829();
        }, wrapper_2.wrapper.appendChild(element);
      } : void 0
    }
  }), checkConditionResult_5;
}
function helperFn828(title_2, extra_18, param2_7) {
  const checkConditionResult_6 = checkCondition_6({
    nextBtnText: param2_7?.doneBtnText ?? "开始体验"
  });
  return checkConditionResult_6.highlight({
    popover: {
      title: title_2,
      description: extra_18,
      onNextClick: param2_7?.onNextClick
    }
  }), checkConditionResult_6;
}
function helperFn829() {
  Ot.value && (Ot.value.destroy(), Ot.value = null);
}
function helperFn830() {
  return syncStorage(), !_n.value;
}
function helperFn831() {
  return wn.value;
}
function checkCondition_7() {
  return !_n.value && wn.value === hOMECOMMUNITYENTRYProps.RATING_ITEM_STARS;
}
function appProvider() {
  return {
    currentStep: wn,
    isCompleted: _n,
    TourStep: hOMECOMMUNITYENTRYProps,
    initTourState: syncStorage,
    saveStep: syncStorage_2,
    completeTour: syncStorage_3,
    resetTour: syncStorage_4,
    forceStartTour: syncStorage_5,
    createDriver: checkCondition_6,
    highlightElement: setupDom_5,
    showCenteredPopover: helperFn828,
    destroyDriver: helperFn829,
    shouldStartTour: helperFn830,
    getCurrentStep: helperFn831,
    isInStarRatingTour: checkCondition_7
  };
}
async function getBanners(input_90) {
  return (await http.get("/banners", {
    params: {
      position: input_90?.position
    }
  })).data.data;
}
async function getAdminBanners(params_2) {
  return (await http.get("/admin/banners", {
    params: params_2
  })).data.data;
}
async function createAdminBanner(payload_2) {
  return (await http.post("/admin/banners", payload_2)).data.data;
}
async function updateAdminBanner(targetId, extra_19) {
  return (await http.put(`/admin/banners/${targetId}`, extra_19)).data.data;
}
async function deleteAdminBanner(targetId_2) {
  await http.delete(`/admin/banners/${targetId_2}`);
}
async function toggleAdminBannerStatus(targetId_3) {
  return (await http.post(`/admin/banners/${targetId_3}/toggle-status`)).data.data;
}
const local_r1 = {
    class: "home"
  },
  local_o1 = {
    class: "header"
  },
  local_i1 = {
    class: "header-container"
  },
  local_l1 = {
    key: 0,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    "stroke-width": "2"
  },
  local_a1 = {
    key: 1,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    "stroke-width": "2"
  },
  local_c1 = {
    class: "nav-links"
  },
  local_u1 = {
    class: "header-right"
  },
  local_d1 = {
    key: 0,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    "stroke-width": "2"
  },
  local_f1 = {
    key: 1,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    "stroke-width": "2"
  },
  local_p1 = {
    class: "content-wrapper"
  },
  local_m1 = {
    class: "desktop-sidebar"
  },
  local_h1 = {
    key: 0,
    class: "sidebar-user-info"
  },
  local_g1 = {
    class: "sidebar-user-name"
  },
  obj = {
    key: 0,
    class: "sidebar-user-signature"
  },
  local_y1 = {
    key: 1,
    class: "sidebar-user-status"
  },
  local_b1 = {
    key: 1,
    class: "sidebar-user-info"
  },
  local_w1 = {
    class: "sidebar-scroll-content"
  },
  sidebarNavSectionProps = {
    key: 0,
    class: "sidebar-nav-section"
  },
  sidebarNavProps = {
    class: "sidebar-nav"
  },
  local_x1 = {
    key: 1,
    class: "sidebar-nav-section"
  },
  sidebarNavProps_2 = {
    class: "sidebar-nav"
  },
  mainContentAreaProps = {
    class: "main-content-area"
  },
  mobileMenuProps = {
    key: 0,
    class: "mobile-menu"
  },
  drawerUserInfoProps = {
    key: 0,
    class: "drawer-user-info"
  },
  drawerUserNameProps = {
    class: "drawer-user-name"
  },
  local_k1 = {
    key: 0,
    class: "drawer-user-signature"
  },
  drawerUserStatusProps = {
    key: 1,
    class: "drawer-user-status"
  },
  drawerUserInfoProps_2 = {
    key: 1,
    class: "drawer-user-info"
  },
  drawerScrollContentProps = {
    class: "drawer-scroll-content"
  },
  drawerNavSectionProps = {
    class: "drawer-nav-section"
  },
  drawerNavProps = {
    class: "drawer-nav"
  },
  drawerNavSectionProps_2 = {
    key: 0,
    class: "drawer-nav-section"
  },
  drawerNavProps_2 = {
    class: "drawer-nav"
  },
  drawerSettingsSectionProps = {
    key: 1,
    class: "drawer-settings-section"
  },
  drawerNavProps_3 = {
    class: "drawer-nav"
  },
  mainProps = {
    class: "main"
  },
  bannerSectionProps = {
    class: "banner-section"
  },
  bannerContainerProps = {
    class: "banner-container"
  },
  bannerCarouselProps = {
    class: "banner-carousel"
  },
  local_q1 = ["onClick"],
  local_j1 = {
    class: "banner-overlay"
  },
  bannerTextProps = {
    class: "banner-text"
  },
  bannerTitleProps = {
    class: "banner-title"
  },
  bannerDescProps = {
    key: 0,
    class: "banner-desc"
  },
  local_z1 = {
    key: 1,
    class: "banner-content banner-gradient"
  },
  bannerTextProps_2 = {
    class: "banner-text"
  },
  bannerTitleProps_2 = {
    class: "banner-title"
  },
  bannerDescProps_2 = {
    key: 0,
    class: "banner-desc"
  },
  bannerDotsProps = {
    key: 0,
    class: "banner-dots"
  },
  clickProps_2 = ["onClick"],
  entrySectionProps = {
    class: "entry-section"
  },
  entryContainerProps = {
    class: "entry-container"
  },
  secondaryEntriesProps = {
    class: "secondary-entries"
  },
  HomePage = defineComponent({
    __name: "HomePage",
    setup(input_96) {
      const useRouter1 = useRouter(),
        useUserStore1 = useUserStore(),
        useToast1 = useToast(),
        {
          shouldStartTour: appProviderResult,
          getCurrentStep: appProviderResult_2,
          TourStep: appProviderResult_3,
          saveStep: appProviderResult_4,
          highlightElement: appProviderResult_5,
          destroyDriver: appProviderResult_6
        } = appProvider(),
        refVal = ref(document.documentElement.classList.contains("dark")),
        isNumValue_9 = ref(!1),
        refVal3 = ref(0);
      let setIntervalResult_2 = null;
      const refVal4 = ref([]),
        isNumValue_10 = ref(!1),
        list = [{
          id: 1,
          title: "欢迎来到厦门一中学生社区",
          description: "在这里发现校园生活的无限可能",
          imageUrl: "",
          linkUrl: "/community",
          linkType: "internal",
          position: "home",
          sortOrder: 0,
          status: 1,
          startTime: null,
          endTime: null,
          createdBy: 1,
          createdAt: "",
          updatedAt: ""
        }];
      async function helperFn840() {
        isNumValue_10.value = !0;
        try {
          const bannersResponse = await getBanners({
            position: "home"
          });
          bannersResponse && bannersResponse.length > 0 ? refVal4.value = bannersResponse : refVal4.value = list;
        } catch (value) {
          console.error("Failed to load banners:", value), refVal4.value = list;
        } finally {
          isNumValue_10.value = !1;
        }
      }
      function helperFn841(input_97) {
        refVal3.value = input_97, stopTimer();
      }
      function navigateTo_2(linkType_2) {
        linkType_2.linkType === "none" || !linkType_2.linkUrl || (linkType_2.linkType === "internal" ? useRouter1.push(linkType_2.linkUrl) : window.open(linkType_2.linkUrl, "_blank"));
      }
      function startTimer() {
        setIntervalResult_2 = setInterval(() => {
          refVal3.value = (refVal3.value + 1) % refVal4.value.length;
        }, 5e3);
      }
      function stopTimer() {
        setIntervalResult_2 && clearInterval(setIntervalResult_2), startTimer();
      }
      const isNumValue_11 = ref(!1),
        navOptions = ref({
          nav: !0,
          admin: !0,
          account: !0
        });
      function helperFn845(input_99) {
        navOptions.value[input_99] = !navOptions.value[input_99];
      }
      onMounted(async () => {
        await helperFn840(), startTimer(), appProviderResult() && appProviderResult_2() === appProviderResult_3.HOME_COMMUNITY_ENTRY && setTimeout(() => {
          navigateTo_3();
        }, 500);
      }), onUnmounted(() => {
        setIntervalResult_2 && clearInterval(setIntervalResult_2), appProviderResult_6();
      });
      function navigateTo_3() {
        appProviderResult_5("#tour-community-entry", "评分社区", "这是评分社区入口，你可以在这里为校园里的各种事物打分、发表评论，和同学们分享你的看法。", {
          side: "top",
          nextBtnText: "进入看看",
          showSkipButton: !0,
          onNextClick: () => {
            appProviderResult_4(appProviderResult_3.COMMUNITY_EXPLORE), appProviderResult_6(), useRouter1.push("/community");
          }
        });
      }
      function onClick_10() {
        refVal.value = !refVal.value, document.documentElement.classList.toggle("dark", refVal.value);
      }
      function onClick_11() {
        useUserStore1.openLoginModal();
      }
      function onClick_12() {
        isNumValue_11.value = !0, isNumValue_9.value = !1;
      }
      function onClick_13() {
        useUserStore1.logout(), isNumValue_11.value = !1, useToast1.success("已退出登录");
      }
      function onClick_14() {
        isNumValue_11.value = !1;
      }
      function onClick_15() {
        useUserStore1.isLoggedIn ? useRouter1.push("/profile") : useUserStore1.openLoginModal();
      }
      function navigateTo_4(input_100) {
        isNumValue_9.value = !1, useRouter1.push(input_100);
      }
      function onClick_16() {
        isNumValue_9.value = !isNumValue_9.value;
      }
      return /* 渲染函数：构建组件模板 DOM 结构 */(renderContext_8, renderCache_5) => {
        const routerLinkComponent = resolveComponent("router-link");
        return openBlock(), createElementBlock("div", local_r1, [createElementVNode("header", local_o1, [createElementVNode("div", local_i1, [createElementVNode("button", {
          class: "mobile-menu-btn",
          onClick: onClick_16
        }, [isNumValue_9.value ? (openBlock(), createElementBlock("svg", local_a1, [...(renderCache_5[24] || (renderCache_5[24] = [createElementVNode("line", {
          x1: "18",
          y1: "6",
          x2: "6",
          y2: "18"
        }, null, -1), createElementVNode("line", {
          x1: "6",
          y1: "6",
          x2: "18",
          y2: "18"
        }, null, -1)]))])) : (openBlock(), createElementBlock("svg", local_l1, [...(renderCache_5[23] || (renderCache_5[23] = [createElementVNode("line", {
          x1: "3",
          y1: "12",
          x2: "21",
          y2: "12"
        }, null, -1), createElementVNode("line", {
          x1: "3",
          y1: "6",
          x2: "21",
          y2: "6"
        }, null, -1), createElementVNode("line", {
          x1: "3",
          y1: "18",
          x2: "21",
          y2: "18"
        }, null, -1)]))]))]), renderCache_5[32] || (renderCache_5[32] = createElementVNode("div", {
          class: "header-center"
        }, [createElementVNode("h1", {
          class: "header-title"
        }, "厦门一中学生社区")], -1)), createElementVNode("nav", local_c1, [createVNode(routerLinkComponent, {
          to: "/",
          class: "nav-link active"
        }, {
          default: toDisplayValue(() => [...(renderCache_5[25] || (renderCache_5[25] = [createTextVNode("首页", -1)]))]),
          _: 1
        }), createVNode(routerLinkComponent, {
          to: "/ticket",
          class: "nav-link"
        }, {
          default: toDisplayValue(() => [...(renderCache_5[26] || (renderCache_5[26] = [createTextVNode("活动抢票", -1)]))]),
          _: 1
        }), createVNode(routerLinkComponent, {
          to: "/ringtone",
          class: "nav-link"
        }, {
          default: toDisplayValue(() => [...(renderCache_5[27] || (renderCache_5[27] = [createTextVNode("宿舍铃声", -1)]))]),
          _: 1
        }), createVNode(routerLinkComponent, {
          to: "/grade",
          class: "nav-link"
        }, {
          default: toDisplayValue(() => [...(renderCache_5[28] || (renderCache_5[28] = [createTextVNode("分数查询", -1)]))]),
          _: 1
        }), createVNode(routerLinkComponent, {
          to: "/community",
          class: "nav-link"
        }, {
          default: toDisplayValue(() => [...(renderCache_5[29] || (renderCache_5[29] = [createTextVNode("评分社区", -1)]))]),
          _: 1
        })]), createElementVNode("div", local_u1, [createElementVNode("button", {
          class: "theme-toggle-btn",
          onClick: onClick_10,
          title: "切换主题"
        }, [refVal.value ? (openBlock(), createElementBlock("svg", local_d1, [...(renderCache_5[30] || (renderCache_5[30] = [createVNodeWrapper('<circle cx="12" cy="12" r="5" data-v-bcb35f36></circle><line x1="12" y1="1" x2="12" y2="3" data-v-bcb35f36></line><line x1="12" y1="21" x2="12" y2="23" data-v-bcb35f36></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64" data-v-bcb35f36></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78" data-v-bcb35f36></line><line x1="1" y1="12" x2="3" y2="12" data-v-bcb35f36></line><line x1="21" y1="12" x2="23" y2="12" data-v-bcb35f36></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36" data-v-bcb35f36></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22" data-v-bcb35f36></line>', 9)]))])) : (openBlock(), createElementBlock("svg", local_f1, [...(renderCache_5[31] || (renderCache_5[31] = [createElementVNode("path", {
          d: "M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"
        }, null, -1)]))]))]), unref(useUserStore1).isLoggedIn ? (openBlock(), createElementBlock("button", {
          key: 0,
          class: "user-name-btn",
          onClick: onClick_15
        }, toDisplayString(unref(useUserStore1).user?.nickname), 1)) : (openBlock(), createElementBlock("button", {
          key: 1,
          class: "btn btn-primary btn-sm desktop-only",
          onClick: onClick_11
        }, "登录"))])])]), createElementVNode("div", local_p1, [createElementVNode("aside", local_m1, [createElementVNode("div", {
          class: "sidebar-user-section",
          onClick: onClick_15
        }, [unref(useUserStore1).isLoggedIn ? (openBlock(), createElementBlock("div", local_h1, [createElementVNode("span", local_g1, toDisplayString(unref(useUserStore1).user?.nickname), 1), unref(useUserStore1).user?.signature ? (openBlock(), createElementBlock("span", obj, toDisplayString(unref(useUserStore1).user.signature), 1)) : (openBlock(), createElementBlock("span", local_y1, "点击查看个人中心"))])) : (openBlock(), createElementBlock("div", local_b1, [renderCache_5[33] || (renderCache_5[33] = createElementVNode("span", {
          class: "sidebar-user-name"
        }, "游客", -1)), createElementVNode("button", {
          class: "sidebar-login-btn",
          onClick: withModifiers(onClick_11, ["stop"])
        }, "点击登录")]))]), createElementVNode("div", local_w1, [unref(useUserStore1).canManageTickets || unref(useUserStore1).canManageCampaigns || unref(useUserStore1).canManageRating || unref(useUserStore1).canManageMessages || unref(useUserStore1).canManageUsers || unref(useUserStore1).canManageBanners || unref(useUserStore1).canManageMuseum || unref(useUserStore1).canManageVoices ? (openBlock(), createElementBlock("div", sidebarNavSectionProps, [renderCache_5[47] || (renderCache_5[47] = createElementVNode("div", {
          class: "sidebar-section-header"
        }, [createElementVNode("span", {
          class: "sidebar-section-title"
        }, "管理后台")], -1)), createElementVNode("nav", sidebarNavProps, [unref(useUserStore1).canManageTickets ? (openBlock(), createBlock(routerLinkComponent, {
          key: 0,
          to: "/admin/tickets",
          class: "sidebar-nav-item"
        }, {
          default: toDisplayValue(() => [...(renderCache_5[34] || (renderCache_5[34] = [createElementVNode("div", {
            class: "sidebar-nav-icon admin"
          }, [createElementVNode("svg", {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            "stroke-width": "2"
          }, [createElementVNode("path", {
            d: "M15 5v2m0 4v2m0 4v2M5 5a2 2 0 00-2 2v3a2 2 0 110 4v3a2 2 0 002 2h14a2 2 0 002-2v-3a2 2 0 110-4V7a2 2 0 00-2-2H5z"
          })])], -1), createElementVNode("span", null, "票务管理", -1)]))]),
          _: 1
        })) : createCommentVNode("", !0), unref(useUserStore1).canManageCampaigns ? (openBlock(), createBlock(routerLinkComponent, {
          key: 1,
          to: "/admin/dorm",
          class: "sidebar-nav-item"
        }, {
          default: toDisplayValue(() => [...(renderCache_5[35] || (renderCache_5[35] = [createElementVNode("div", {
            class: "sidebar-nav-icon admin"
          }, [createElementVNode("svg", {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            "stroke-width": "2"
          }, [createElementVNode("path", {
            d: "M3 21h18M3 7v14M21 7v14M6 11h4M6 15h4M14 11h4M14 15h4M12 3l9 4H3l9-4z"
          })])], -1), createElementVNode("span", null, "宿舍管理", -1)]))]),
          _: 1
        })) : createCommentVNode("", !0), unref(useUserStore1).canManageCampaigns ? (openBlock(), createBlock(routerLinkComponent, {
          key: 2,
          to: "/admin/campaigns",
          class: "sidebar-nav-item"
        }, {
          default: toDisplayValue(() => [...(renderCache_5[36] || (renderCache_5[36] = [createElementVNode("div", {
            class: "sidebar-nav-icon admin"
          }, [createElementVNode("svg", {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            "stroke-width": "2"
          }, [createElementVNode("path", {
            d: "M9 18V5l12-2v13"
          }), createElementVNode("circle", {
            cx: "6",
            cy: "18",
            r: "3"
          }), createElementVNode("circle", {
            cx: "18",
            cy: "16",
            r: "3"
          })])], -1), createElementVNode("span", null, "活动管理", -1)]))]),
          _: 1
        })) : createCommentVNode("", !0), unref(useUserStore1).canManageCampaigns ? (openBlock(), createBlock(routerLinkComponent, {
          key: 3,
          to: "/admin/music-download",
          class: "sidebar-nav-item"
        }, {
          default: toDisplayValue(() => [...(renderCache_5[37] || (renderCache_5[37] = [createElementVNode("div", {
            class: "sidebar-nav-icon admin"
          }, [createElementVNode("svg", {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            "stroke-width": "2"
          }, [createElementVNode("path", {
            d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"
          }), createElementVNode("polyline", {
            points: "7 10 12 15 17 10"
          }), createElementVNode("line", {
            x1: "12",
            y1: "15",
            x2: "12",
            y2: "3"
          })])], -1), createElementVNode("span", null, "歌曲下载", -1)]))]),
          _: 1
        })) : createCommentVNode("", !0), unref(useUserStore1).canManageRating ? (openBlock(), createBlock(routerLinkComponent, {
          key: 4,
          to: "/admin/rating",
          class: "sidebar-nav-item"
        }, {
          default: toDisplayValue(() => [...(renderCache_5[38] || (renderCache_5[38] = [createElementVNode("div", {
            class: "sidebar-nav-icon admin"
          }, [createElementVNode("svg", {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            "stroke-width": "2"
          }, [createElementVNode("polygon", {
            points: "12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"
          })])], -1), createElementVNode("span", null, "评分社区", -1)]))]),
          _: 1
        })) : createCommentVNode("", !0), unref(useUserStore1).canManageMessages ? (openBlock(), createBlock(routerLinkComponent, {
          key: 5,
          to: "/admin/messages",
          class: "sidebar-nav-item"
        }, {
          default: toDisplayValue(() => [...(renderCache_5[39] || (renderCache_5[39] = [createElementVNode("div", {
            class: "sidebar-nav-icon admin"
          }, [createElementVNode("svg", {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            "stroke-width": "2"
          }, [createElementVNode("path", {
            d: "M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"
          })])], -1), createElementVNode("span", null, "消息管理", -1)]))]),
          _: 1
        })) : createCommentVNode("", !0), unref(useUserStore1).canManageCampaigns ? (openBlock(), createBlock(routerLinkComponent, {
          key: 6,
          to: "/admin/qqmusic",
          class: "sidebar-nav-item"
        }, {
          default: toDisplayValue(() => [...(renderCache_5[40] || (renderCache_5[40] = [createElementVNode("div", {
            class: "sidebar-nav-icon admin"
          }, [createElementVNode("svg", {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            "stroke-width": "2"
          }, [createElementVNode("path", {
            d: "M9 18V5l12-2v13"
          }), createElementVNode("circle", {
            cx: "6",
            cy: "18",
            r: "3"
          }), createElementVNode("circle", {
            cx: "18",
            cy: "16",
            r: "3"
          })])], -1), createElementVNode("span", null, "QQ音乐管理", -1)]))]),
          _: 1
        })) : createCommentVNode("", !0), unref(useUserStore1).canManageUsers ? (openBlock(), createBlock(routerLinkComponent, {
          key: 7,
          to: "/admin/campus",
          class: "sidebar-nav-item"
        }, {
          default: toDisplayValue(() => [...(renderCache_5[41] || (renderCache_5[41] = [createElementVNode("div", {
            class: "sidebar-nav-icon admin"
          }, [createElementVNode("svg", {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            "stroke-width": "2"
          }, [createElementVNode("path", {
            d: "M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"
          }), createElementVNode("circle", {
            cx: "9",
            cy: "7",
            r: "4"
          }), createElementVNode("path", {
            d: "M23 21v-2a4 4 0 0 0-3-3.87"
          }), createElementVNode("path", {
            d: "M16 3.13a4 4 0 0 1 0 7.75"
          })])], -1), createElementVNode("span", null, "校园网管理", -1)]))]),
          _: 1
        })) : createCommentVNode("", !0), unref(useUserStore1).canManageBanners ? (openBlock(), createBlock(routerLinkComponent, {
          key: 8,
          to: "/admin/banners",
          class: "sidebar-nav-item"
        }, {
          default: toDisplayValue(() => [...(renderCache_5[42] || (renderCache_5[42] = [createElementVNode("div", {
            class: "sidebar-nav-icon admin"
          }, [createElementVNode("svg", {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            "stroke-width": "2"
          }, [createElementVNode("rect", {
            x: "2",
            y: "3",
            width: "20",
            height: "14",
            rx: "2",
            HomePageWrapped: "2"
          }), createElementVNode("line", {
            x1: "8",
            y1: "21",
            x2: "16",
            y2: "21"
          }), createElementVNode("line", {
            x1: "12",
            y1: "17",
            x2: "12",
            y2: "21"
          })])], -1), createElementVNode("span", null, "轮播图管理", -1)]))]),
          _: 1
        })) : createCommentVNode("", !0), unref(useUserStore1).canManageMuseum ? (openBlock(), createBlock(routerLinkComponent, {
          key: 9,
          to: "/admin/museum",
          class: "sidebar-nav-item"
        }, {
          default: toDisplayValue(() => [...(renderCache_5[43] || (renderCache_5[43] = [createElementVNode("div", {
            class: "sidebar-nav-icon admin"
          }, [createElementVNode("svg", {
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
          })])], -1), createElementVNode("span", null, "时间线管理", -1)]))]),
          _: 1
        })) : createCommentVNode("", !0), unref(useUserStore1).canManageDebate ? (openBlock(), createBlock(routerLinkComponent, {
          key: 10,
          to: "/admin/debate",
          class: "sidebar-nav-item"
        }, {
          default: toDisplayValue(() => [...(renderCache_5[44] || (renderCache_5[44] = [createElementVNode("div", {
            class: "sidebar-nav-icon admin"
          }, [createElementVNode("svg", {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            "stroke-width": "2"
          }, [createElementVNode("path", {
            d: "M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"
          })])], -1), createElementVNode("span", null, "辩论赛管理", -1)]))]),
          _: 1
        })) : createCommentVNode("", !0), unref(useUserStore1).canManageVoices ? (openBlock(), createBlock(routerLinkComponent, {
          key: 11,
          to: "/admin/voices",
          class: "sidebar-nav-item"
        }, {
          default: toDisplayValue(() => [...(renderCache_5[45] || (renderCache_5[45] = [createElementVNode("div", {
            class: "sidebar-nav-icon admin"
          }, [createElementVNode("svg", {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            "stroke-width": "2"
          }, [createElementVNode("path", {
            d: "M4 20 l1.2 -4.2 L16.6 4.4 a2 2 0 0 1 2.8 0 l0.2 0.2 a2 2 0 0 1 0 2.8 L8.2 18.8 Z"
          }), createElementVNode("path", {
            d: "M14.5 6.5 l3 3"
          })])], -1), createElementVNode("span", null, "跨代留声管理", -1)]))]),
          _: 1
        })) : createCommentVNode("", !0), unref(useUserStore1).canManageTally ? (openBlock(), createBlock(routerLinkComponent, {
          key: 12,
          to: "/admin/tally",
          class: "sidebar-nav-item"
        }, {
          default: toDisplayValue(() => [...(renderCache_5[46] || (renderCache_5[46] = [createElementVNode("div", {
            class: "sidebar-nav-icon admin"
          }, [createElementVNode("svg", {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            "stroke-width": "2"
          }, [createElementVNode("path", {
            d: "M3 3v18h18"
          }), createElementVNode("path", {
            d: "M7 14v4"
          }), createElementVNode("path", {
            d: "M12 10v8"
          }), createElementVNode("path", {
            d: "M17 6v12"
          })])], -1), createElementVNode("span", null, "实时唱票", -1)]))]),
          _: 1
        })) : createCommentVNode("", !0)])])) : createCommentVNode("", !0), unref(useUserStore1).isLoggedIn ? (openBlock(), createElementBlock("div", local_x1, [renderCache_5[51] || (renderCache_5[51] = createElementVNode("div", {
          class: "sidebar-section-header"
        }, [createElementVNode("span", {
          class: "sidebar-section-title"
        }, "我的账户")], -1)), createElementVNode("nav", sidebarNavProps_2, [createVNode(routerLinkComponent, {
          to: "/profile",
          class: "sidebar-nav-item"
        }, {
          default: toDisplayValue(() => [...(renderCache_5[48] || (renderCache_5[48] = [createElementVNode("div", {
            class: "sidebar-nav-icon"
          }, [createElementVNode("svg", {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            "stroke-width": "2"
          }, [createElementVNode("path", {
            d: "M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"
          }), createElementVNode("circle", {
            cx: "12",
            cy: "7",
            r: "4"
          })])], -1), createElementVNode("span", null, "个人中心", -1)]))]),
          _: 1
        }), createVNode(routerLinkComponent, {
          to: "/messages",
          class: "sidebar-nav-item"
        }, {
          default: toDisplayValue(() => [...(renderCache_5[49] || (renderCache_5[49] = [createElementVNode("div", {
            class: "sidebar-nav-icon messages"
          }, [createElementVNode("svg", {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            "stroke-width": "2"
          }, [createElementVNode("path", {
            d: "M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"
          }), createElementVNode("path", {
            d: "M13.73 21a2 2 0 0 1-3.46 0"
          })])], -1), createElementVNode("span", null, "我的消息", -1)]))]),
          _: 1
        }), createElementVNode("button", {
          class: "sidebar-nav-item logout-item",
          onClick: onClick_12
        }, [...(renderCache_5[50] || (renderCache_5[50] = [createVNodeWrapper('<div class="sidebar-nav-icon logout" data-v-bcb35f36><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" data-v-bcb35f36><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" data-v-bcb35f36></path><polyline points="16 17 21 12 16 7" data-v-bcb35f36></polyline><line x1="21" y1="12" x2="9" y2="12" data-v-bcb35f36></line></svg></div><span data-v-bcb35f36>退出登录</span>', 2)]))])])])) : createCommentVNode("", !0)]), renderCache_5[52] || (renderCache_5[52] = createElementVNode("div", {
          class: "sidebar-footer"
        }, [createElementVNode("p", {
          class: "sidebar-brand"
        }, "厦门一中学生社区"), createElementVNode("p", {
          class: "sidebar-credit"
        }, "designed by 23届玄学狗狗")], -1))]), createElementVNode("div", mainContentAreaProps, [createVNode(withSlots, {
          name: "menu-fade"
        }, {
          default: toDisplayValue(() => [isNumValue_9.value ? (openBlock(), createElementBlock("div", {
            key: 0,
            class: "mobile-menu-overlay",
            onClick: onClick_16
          })) : createCommentVNode("", !0)]),
          _: 1
        }), createVNode(withSlots, {
          name: "menu-slide"
        }, {
          default: toDisplayValue(() => [isNumValue_9.value ? (openBlock(), createElementBlock("div", mobileMenuProps, [createElementVNode("div", {
            class: "drawer-user-section",
            onClick: onClick_15
          }, [unref(useUserStore1).isLoggedIn ? (openBlock(), createElementBlock("div", drawerUserInfoProps, [createElementVNode("span", drawerUserNameProps, toDisplayString(unref(useUserStore1).user?.nickname), 1), unref(useUserStore1).user?.signature ? (openBlock(), createElementBlock("span", local_k1, toDisplayString(unref(useUserStore1).user.signature), 1)) : (openBlock(), createElementBlock("span", drawerUserStatusProps, "点击查看个人中心"))])) : (openBlock(), createElementBlock("div", drawerUserInfoProps_2, [renderCache_5[53] || (renderCache_5[53] = createElementVNode("span", {
            class: "drawer-user-name"
          }, "游客", -1)), createElementVNode("button", {
            class: "drawer-login-btn",
            onClick: withModifiers(onClick_11, ["stop"])
          }, "点击登录")]))]), createElementVNode("div", drawerScrollContentProps, [createElementVNode("div", drawerNavSectionProps, [createElementVNode("button", {
            class: "drawer-section-header",
            onClick: renderCache_5[0] || (renderCache_5[0] = input_101 => helperFn845("nav"))
          }, [renderCache_5[55] || (renderCache_5[55] = createElementVNode("span", {
            class: "drawer-section-title"
          }, "导航", -1)), (openBlock(), createElementBlock("svg", {
            class: normalizeClass(["drawer-section-arrow", {
              collapsed: !navOptions.value.nav
            }]),
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            "stroke-width": "2"
          }, [...(renderCache_5[54] || (renderCache_5[54] = [createElementVNode("polyline", {
            points: "6 9 12 15 18 9"
          }, null, -1)]))], 2))]), createVNode(withSlots, {
            name: "collapse"
          }, {
            default: toDisplayValue(() => [withDirectives(createElementVNode("nav", drawerNavProps, [createElementVNode("a", {
              class: "drawer-nav-item active",
              onClick: renderCache_5[1] || (renderCache_5[1] = input_102 => navigateTo_4("/"))
            }, [...(renderCache_5[56] || (renderCache_5[56] = [createElementVNode("div", {
              class: "drawer-nav-icon"
            }, [createElementVNode("svg", {
              viewBox: "0 0 24 24",
              fill: "none",
              stroke: "currentColor",
              "stroke-width": "2"
            }, [createElementVNode("path", {
              d: "M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"
            }), createElementVNode("polyline", {
              points: "9 22 9 12 15 12 15 22"
            })])], -1), createElementVNode("span", null, "首页", -1)]))]), createElementVNode("a", {
              class: "drawer-nav-item",
              onClick: renderCache_5[2] || (renderCache_5[2] = input_103 => navigateTo_4("/ticket"))
            }, [...(renderCache_5[57] || (renderCache_5[57] = [createElementVNode("div", {
              class: "drawer-nav-icon"
            }, [createElementVNode("svg", {
              viewBox: "0 0 24 24",
              fill: "none",
              stroke: "currentColor",
              "stroke-width": "2"
            }, [createElementVNode("rect", {
              x: "3",
              y: "4",
              width: "18",
              height: "18",
              rx: "2",
              HomePageWrapped: "2"
            }), createElementVNode("line", {
              x1: "16",
              y1: "2",
              x2: "16",
              y2: "6"
            }), createElementVNode("line", {
              x1: "8",
              y1: "2",
              x2: "8",
              y2: "6"
            }), createElementVNode("line", {
              x1: "3",
              y1: "10",
              x2: "21",
              y2: "10"
            })])], -1), createElementVNode("span", null, "活动抢票", -1)]))]), createElementVNode("a", {
              class: "drawer-nav-item",
              onClick: renderCache_5[3] || (renderCache_5[3] = input_104 => navigateTo_4("/ringtone"))
            }, [...(renderCache_5[58] || (renderCache_5[58] = [createElementVNode("div", {
              class: "drawer-nav-icon"
            }, [createElementVNode("svg", {
              viewBox: "0 0 24 24",
              fill: "none",
              stroke: "currentColor",
              "stroke-width": "2"
            }, [createElementVNode("path", {
              d: "M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"
            }), createElementVNode("path", {
              d: "M13.73 21a2 2 0 0 1-3.46 0"
            })])], -1), createElementVNode("span", null, "宿舍铃声", -1)]))]), createElementVNode("a", {
              class: "drawer-nav-item",
              onClick: renderCache_5[4] || (renderCache_5[4] = input_105 => navigateTo_4("/grade"))
            }, [...(renderCache_5[59] || (renderCache_5[59] = [createElementVNode("div", {
              class: "drawer-nav-icon"
            }, [createElementVNode("svg", {
              viewBox: "0 0 24 24",
              fill: "none",
              stroke: "currentColor",
              "stroke-width": "2"
            }, [createElementVNode("path", {
              d: "M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"
            }), createElementVNode("polyline", {
              points: "14 2 14 8 20 8"
            }), createElementVNode("line", {
              x1: "16",
              y1: "13",
              x2: "8",
              y2: "13"
            }), createElementVNode("line", {
              x1: "16",
              y1: "17",
              x2: "8",
              y2: "17"
            }), createElementVNode("polyline", {
              points: "10 9 9 9 8 9"
            })])], -1), createElementVNode("span", null, "分数查询", -1)]))]), createElementVNode("a", {
              class: "drawer-nav-item",
              onClick: renderCache_5[5] || (renderCache_5[5] = input_106 => navigateTo_4("/community"))
            }, [...(renderCache_5[60] || (renderCache_5[60] = [createElementVNode("div", {
              class: "drawer-nav-icon"
            }, [createElementVNode("svg", {
              viewBox: "0 0 24 24",
              fill: "none",
              stroke: "currentColor",
              "stroke-width": "2"
            }, [createElementVNode("polygon", {
              points: "12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"
            })])], -1), createElementVNode("span", null, "评分社区", -1)]))])], 512), [[modalShowDef, navOptions.value.nav]])]),
            _: 1
          })]), unref(useUserStore1).canManageTickets || unref(useUserStore1).canManageCampaigns || unref(useUserStore1).canManageRating || unref(useUserStore1).canManageMessages || unref(useUserStore1).canManageUsers || unref(useUserStore1).canManageBanners || unref(useUserStore1).canManageMuseum ? (openBlock(), createElementBlock("div", drawerNavSectionProps_2, [createElementVNode("button", {
            class: "drawer-section-header",
            onClick: renderCache_5[6] || (renderCache_5[6] = input_107 => helperFn845("admin"))
          }, [renderCache_5[62] || (renderCache_5[62] = createElementVNode("span", {
            class: "drawer-section-title"
          }, "管理", -1)), (openBlock(), createElementBlock("svg", {
            class: normalizeClass(["drawer-section-arrow", {
              collapsed: !navOptions.value.admin
            }]),
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            "stroke-width": "2"
          }, [...(renderCache_5[61] || (renderCache_5[61] = [createElementVNode("polyline", {
            points: "6 9 12 15 18 9"
          }, null, -1)]))], 2))]), createVNode(withSlots, {
            name: "collapse"
          }, {
            default: toDisplayValue(() => [withDirectives(createElementVNode("nav", drawerNavProps_2, [unref(useUserStore1).canManageTickets ? (openBlock(), createElementBlock("a", {
              key: 0,
              class: "drawer-nav-item",
              onClick: renderCache_5[7] || (renderCache_5[7] = input_108 => navigateTo_4("/admin/tickets"))
            }, [...(renderCache_5[63] || (renderCache_5[63] = [createElementVNode("div", {
              class: "drawer-nav-icon admin"
            }, [createElementVNode("svg", {
              viewBox: "0 0 24 24",
              fill: "none",
              stroke: "currentColor",
              "stroke-width": "2"
            }, [createElementVNode("path", {
              d: "M15 5v2m0 4v2m0 4v2M5 5a2 2 0 00-2 2v3a2 2 0 110 4v3a2 2 0 002 2h14a2 2 0 002-2v-3a2 2 0 110-4V7a2 2 0 00-2-2H5z"
            })])], -1), createElementVNode("span", null, "票务管理", -1)]))])) : createCommentVNode("", !0), unref(useUserStore1).canManageCampaigns ? (openBlock(), createElementBlock("a", {
              key: 1,
              class: "drawer-nav-item",
              onClick: renderCache_5[8] || (renderCache_5[8] = input_109 => navigateTo_4("/admin/dorm"))
            }, [...(renderCache_5[64] || (renderCache_5[64] = [createElementVNode("div", {
              class: "drawer-nav-icon admin"
            }, [createElementVNode("svg", {
              viewBox: "0 0 24 24",
              fill: "none",
              stroke: "currentColor",
              "stroke-width": "2"
            }, [createElementVNode("path", {
              d: "M3 21h18M3 7v14M21 7v14M6 11h4M6 15h4M14 11h4M14 15h4M12 3l9 4H3l9-4z"
            })])], -1), createElementVNode("span", null, "宿舍管理", -1)]))])) : createCommentVNode("", !0), unref(useUserStore1).canManageCampaigns ? (openBlock(), createElementBlock("a", {
              key: 2,
              class: "drawer-nav-item",
              onClick: renderCache_5[9] || (renderCache_5[9] = input_110 => navigateTo_4("/admin/campaigns"))
            }, [...(renderCache_5[65] || (renderCache_5[65] = [createElementVNode("div", {
              class: "drawer-nav-icon admin"
            }, [createElementVNode("svg", {
              viewBox: "0 0 24 24",
              fill: "none",
              stroke: "currentColor",
              "stroke-width": "2"
            }, [createElementVNode("path", {
              d: "M9 18V5l12-2v13"
            }), createElementVNode("circle", {
              cx: "6",
              cy: "18",
              r: "3"
            }), createElementVNode("circle", {
              cx: "18",
              cy: "16",
              r: "3"
            })])], -1), createElementVNode("span", null, "活动管理", -1)]))])) : createCommentVNode("", !0), unref(useUserStore1).canManageCampaigns ? (openBlock(), createElementBlock("a", {
              key: 3,
              class: "drawer-nav-item",
              onClick: renderCache_5[10] || (renderCache_5[10] = input_111 => navigateTo_4("/admin/music-download"))
            }, [...(renderCache_5[66] || (renderCache_5[66] = [createElementVNode("div", {
              class: "drawer-nav-icon admin"
            }, [createElementVNode("svg", {
              viewBox: "0 0 24 24",
              fill: "none",
              stroke: "currentColor",
              "stroke-width": "2"
            }, [createElementVNode("path", {
              d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"
            }), createElementVNode("polyline", {
              points: "7 10 12 15 17 10"
            }), createElementVNode("line", {
              x1: "12",
              y1: "15",
              x2: "12",
              y2: "3"
            })])], -1), createElementVNode("span", null, "歌曲下载", -1)]))])) : createCommentVNode("", !0), unref(useUserStore1).canManageRating ? (openBlock(), createElementBlock("a", {
              key: 4,
              class: "drawer-nav-item",
              onClick: renderCache_5[11] || (renderCache_5[11] = input_112 => navigateTo_4("/admin/rating"))
            }, [...(renderCache_5[67] || (renderCache_5[67] = [createElementVNode("div", {
              class: "drawer-nav-icon admin"
            }, [createElementVNode("svg", {
              viewBox: "0 0 24 24",
              fill: "none",
              stroke: "currentColor",
              "stroke-width": "2"
            }, [createElementVNode("polygon", {
              points: "12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"
            })])], -1), createElementVNode("span", null, "评分社区", -1)]))])) : createCommentVNode("", !0), unref(useUserStore1).canManageMessages ? (openBlock(), createElementBlock("a", {
              key: 5,
              class: "drawer-nav-item",
              onClick: renderCache_5[12] || (renderCache_5[12] = input_113 => navigateTo_4("/admin/messages"))
            }, [...(renderCache_5[68] || (renderCache_5[68] = [createElementVNode("div", {
              class: "drawer-nav-icon admin"
            }, [createElementVNode("svg", {
              viewBox: "0 0 24 24",
              fill: "none",
              stroke: "currentColor",
              "stroke-width": "2"
            }, [createElementVNode("path", {
              d: "M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"
            })])], -1), createElementVNode("span", null, "消息管理", -1)]))])) : createCommentVNode("", !0), unref(useUserStore1).canManageCampaigns ? (openBlock(), createElementBlock("a", {
              key: 6,
              class: "drawer-nav-item",
              onClick: renderCache_5[13] || (renderCache_5[13] = input_114 => navigateTo_4("/admin/qqmusic"))
            }, [...(renderCache_5[69] || (renderCache_5[69] = [createElementVNode("div", {
              class: "drawer-nav-icon admin"
            }, [createElementVNode("svg", {
              viewBox: "0 0 24 24",
              fill: "none",
              stroke: "currentColor",
              "stroke-width": "2"
            }, [createElementVNode("path", {
              d: "M9 18V5l12-2v13"
            }), createElementVNode("circle", {
              cx: "6",
              cy: "18",
              r: "3"
            }), createElementVNode("circle", {
              cx: "18",
              cy: "16",
              r: "3"
            })])], -1), createElementVNode("span", null, "QQ音乐管理", -1)]))])) : createCommentVNode("", !0), unref(useUserStore1).canManageUsers ? (openBlock(), createElementBlock("a", {
              key: 7,
              class: "drawer-nav-item",
              onClick: renderCache_5[14] || (renderCache_5[14] = input_115 => navigateTo_4("/admin/campus"))
            }, [...(renderCache_5[70] || (renderCache_5[70] = [createElementVNode("div", {
              class: "drawer-nav-icon admin"
            }, [createElementVNode("svg", {
              viewBox: "0 0 24 24",
              fill: "none",
              stroke: "currentColor",
              "stroke-width": "2"
            }, [createElementVNode("path", {
              d: "M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"
            }), createElementVNode("circle", {
              cx: "9",
              cy: "7",
              r: "4"
            }), createElementVNode("path", {
              d: "M23 21v-2a4 4 0 0 0-3-3.87"
            }), createElementVNode("path", {
              d: "M16 3.13a4 4 0 0 1 0 7.75"
            })])], -1), createElementVNode("span", null, "校园网管理", -1)]))])) : createCommentVNode("", !0), unref(useUserStore1).canManageBanners ? (openBlock(), createElementBlock("a", {
              key: 8,
              class: "drawer-nav-item",
              onClick: renderCache_5[15] || (renderCache_5[15] = input_116 => navigateTo_4("/admin/banners"))
            }, [...(renderCache_5[71] || (renderCache_5[71] = [createElementVNode("div", {
              class: "drawer-nav-icon admin"
            }, [createElementVNode("svg", {
              viewBox: "0 0 24 24",
              fill: "none",
              stroke: "currentColor",
              "stroke-width": "2"
            }, [createElementVNode("rect", {
              x: "2",
              y: "3",
              width: "20",
              height: "14",
              rx: "2",
              HomePageWrapped: "2"
            }), createElementVNode("line", {
              x1: "8",
              y1: "21",
              x2: "16",
              y2: "21"
            }), createElementVNode("line", {
              x1: "12",
              y1: "17",
              x2: "12",
              y2: "21"
            })])], -1), createElementVNode("span", null, "轮播图管理", -1)]))])) : createCommentVNode("", !0), unref(useUserStore1).canManageMuseum ? (openBlock(), createElementBlock("a", {
              key: 9,
              class: "drawer-nav-item",
              onClick: renderCache_5[16] || (renderCache_5[16] = input_117 => navigateTo_4("/admin/museum"))
            }, [...(renderCache_5[72] || (renderCache_5[72] = [createElementVNode("div", {
              class: "drawer-nav-icon admin"
            }, [createElementVNode("svg", {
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
            })])], -1), createElementVNode("span", null, "时间线管理", -1)]))])) : createCommentVNode("", !0), unref(useUserStore1).canManageDebate ? (openBlock(), createElementBlock("a", {
              key: 10,
              class: "drawer-nav-item",
              onClick: renderCache_5[17] || (renderCache_5[17] = input_118 => navigateTo_4("/admin/debate"))
            }, [...(renderCache_5[73] || (renderCache_5[73] = [createElementVNode("div", {
              class: "drawer-nav-icon admin"
            }, [createElementVNode("svg", {
              viewBox: "0 0 24 24",
              fill: "none",
              stroke: "currentColor",
              "stroke-width": "2"
            }, [createElementVNode("path", {
              d: "M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"
            })])], -1), createElementVNode("span", null, "辩论赛管理", -1)]))])) : createCommentVNode("", !0), unref(useUserStore1).canManageTally ? (openBlock(), createElementBlock("a", {
              key: 11,
              class: "drawer-nav-item",
              onClick: renderCache_5[18] || (renderCache_5[18] = input_119 => navigateTo_4("/admin/tally"))
            }, [...(renderCache_5[74] || (renderCache_5[74] = [createElementVNode("div", {
              class: "drawer-nav-icon admin"
            }, [createElementVNode("svg", {
              viewBox: "0 0 24 24",
              fill: "none",
              stroke: "currentColor",
              "stroke-width": "2"
            }, [createElementVNode("path", {
              d: "M3 3v18h18"
            }), createElementVNode("path", {
              d: "M7 14v4"
            }), createElementVNode("path", {
              d: "M12 10v8"
            }), createElementVNode("path", {
              d: "M17 6v12"
            })])], -1), createElementVNode("span", null, "实时唱票", -1)]))])) : createCommentVNode("", !0)], 512), [[modalShowDef, navOptions.value.admin]])]),
            _: 1
          })])) : createCommentVNode("", !0), unref(useUserStore1).isLoggedIn ? (openBlock(), createElementBlock("div", drawerSettingsSectionProps, [createElementVNode("button", {
            class: "drawer-section-header",
            onClick: renderCache_5[19] || (renderCache_5[19] = input_120 => helperFn845("account"))
          }, [renderCache_5[76] || (renderCache_5[76] = createElementVNode("span", {
            class: "drawer-section-title"
          }, "账户", -1)), (openBlock(), createElementBlock("svg", {
            class: normalizeClass(["drawer-section-arrow", {
              collapsed: !navOptions.value.account
            }]),
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            "stroke-width": "2"
          }, [...(renderCache_5[75] || (renderCache_5[75] = [createElementVNode("polyline", {
            points: "6 9 12 15 18 9"
          }, null, -1)]))], 2))]), createVNode(withSlots, {
            name: "collapse"
          }, {
            default: toDisplayValue(() => [withDirectives(createElementVNode("div", drawerNavProps_3, [createElementVNode("a", {
              class: "drawer-nav-item",
              onClick: renderCache_5[20] || (renderCache_5[20] = input_121 => navigateTo_4("/profile"))
            }, [...(renderCache_5[77] || (renderCache_5[77] = [createElementVNode("div", {
              class: "drawer-nav-icon"
            }, [createElementVNode("svg", {
              viewBox: "0 0 24 24",
              fill: "none",
              stroke: "currentColor",
              "stroke-width": "2"
            }, [createElementVNode("path", {
              d: "M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"
            }), createElementVNode("circle", {
              cx: "12",
              cy: "7",
              r: "4"
            })])], -1), createElementVNode("span", null, "个人中心", -1)]))]), createElementVNode("a", {
              class: "drawer-nav-item",
              onClick: renderCache_5[21] || (renderCache_5[21] = input_122 => navigateTo_4("/messages"))
            }, [...(renderCache_5[78] || (renderCache_5[78] = [createElementVNode("div", {
              class: "drawer-nav-icon messages"
            }, [createElementVNode("svg", {
              viewBox: "0 0 24 24",
              fill: "none",
              stroke: "currentColor",
              "stroke-width": "2"
            }, [createElementVNode("path", {
              d: "M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"
            }), createElementVNode("path", {
              d: "M13.73 21a2 2 0 0 1-3.46 0"
            })])], -1), createElementVNode("span", null, "我的消息", -1)]))]), createElementVNode("button", {
              class: "drawer-settings-item",
              onClick: onClick_12
            }, [...(renderCache_5[79] || (renderCache_5[79] = [createElementVNode("div", {
              class: "drawer-nav-icon logout"
            }, [createElementVNode("svg", {
              viewBox: "0 0 24 24",
              fill: "none",
              stroke: "currentColor",
              "stroke-width": "2"
            }, [createElementVNode("path", {
              d: "M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"
            }), createElementVNode("polyline", {
              points: "16 17 21 12 16 7"
            }), createElementVNode("line", {
              x1: "21",
              y1: "12",
              x2: "9",
              y2: "12"
            })])], -1), createElementVNode("span", null, "退出登录", -1)]))])], 512), [[modalShowDef, navOptions.value.account]])]),
            _: 1
          })])) : createCommentVNode("", !0)]), renderCache_5[80] || (renderCache_5[80] = createElementVNode("div", {
            class: "drawer-footer"
          }, [createElementVNode("p", {
            class: "drawer-brand"
          }, "厦门一中学生社区"), createElementVNode("p", {
            class: "drawer-credit"
          }, "designed by 23届玄学狗狗")], -1))])) : createCommentVNode("", !0)]),
          _: 1
        }), createElementVNode("main", mainProps, [createElementVNode("section", bannerSectionProps, [createElementVNode("div", bannerContainerProps, [createElementVNode("div", bannerCarouselProps, [(openBlock(!0), createElementBlock(Fragment, null, renderList(refVal4.value, (entry, renderCache_6) => (openBlock(), createElementBlock("div", {
          key: entry.id,
          class: normalizeClass(["banner-slide", {
            active: refVal3.value === renderCache_6
          }]),
          onClick: input_123 => navigateTo_2(entry)
        }, [entry.imageUrl ? (openBlock(), createElementBlock("div", {
          key: 0,
          class: "banner-content banner-image",
          style: resolveRaw({
            backgroundImage: `url(${entry.imageUrl})`
          })
        }, [createElementVNode("div", local_j1, [createElementVNode("div", bannerTextProps, [createElementVNode("h3", bannerTitleProps, toDisplayString(entry.title), 1), entry.description ? (openBlock(), createElementBlock("p", bannerDescProps, toDisplayString(entry.description), 1)) : createCommentVNode("", !0)])])], 4)) : (openBlock(), createElementBlock("div", local_z1, [createElementVNode("div", bannerTextProps_2, [createElementVNode("h3", bannerTitleProps_2, toDisplayString(entry.title), 1), entry.description ? (openBlock(), createElementBlock("p", bannerDescProps_2, toDisplayString(entry.description), 1)) : createCommentVNode("", !0)])]))], 10, local_q1))), 128))]), refVal4.value.length > 1 ? (openBlock(), createElementBlock("div", bannerDotsProps, [(openBlock(!0), createElementBlock(Fragment, null, renderList(refVal4.value, (listItem, renderCache_7) => (openBlock(), createElementBlock("button", {
          key: renderCache_7,
          class: normalizeClass(["banner-dot", {
            active: refVal3.value === renderCache_7
          }]),
          onClick: input_124 => helperFn841(renderCache_7)
        }, null, 10, clickProps_2))), 128))])) : createCommentVNode("", !0)])]), createElementVNode("section", entrySectionProps, [createElementVNode("div", entryContainerProps, [createVNode(routerLinkComponent, {
          to: "/ticket",
          class: "entry-card entry-card-ticket"
        }, {
          default: toDisplayValue(() => [...(renderCache_5[81] || (renderCache_5[81] = [createElementVNode("div", {
            class: "entry-icon"
          }, [createElementVNode("svg", {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            "stroke-width": "1.5"
          }, [createElementVNode("rect", {
            x: "3",
            y: "4",
            width: "18",
            height: "18",
            rx: "2",
            HomePageWrapped: "2"
          }), createElementVNode("line", {
            x1: "16",
            y1: "2",
            x2: "16",
            y2: "6"
          }), createElementVNode("line", {
            x1: "8",
            y1: "2",
            x2: "8",
            y2: "6"
          }), createElementVNode("line", {
            x1: "3",
            y1: "10",
            x2: "21",
            y2: "10"
          })])], -1), createElementVNode("div", {
            class: "entry-content"
          }, [createElementVNode("h3", {
            class: "entry-title"
          }, "活动票务"), createElementVNode("p", {
            class: "entry-desc"
          }, "在线抢票，不再错过精彩活动")], -1), createElementVNode("div", {
            class: "entry-arrow"
          }, [createElementVNode("svg", {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            "stroke-width": "2"
          }, [createElementVNode("polyline", {
            points: "9 18 15 12 9 6"
          })])], -1)]))]),
          _: 1
        }), createVNode(routerLinkComponent, {
          to: "/community",
          id: "tour-community-entry",
          class: "entry-card entry-card-community"
        }, {
          default: toDisplayValue(() => [...(renderCache_5[82] || (renderCache_5[82] = [createElementVNode("div", {
            class: "entry-icon"
          }, [createElementVNode("svg", {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            "stroke-width": "1.5"
          }, [createElementVNode("polygon", {
            points: "12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"
          })])], -1), createElementVNode("div", {
            class: "entry-content"
          }, [createElementVNode("h3", {
            class: "entry-title"
          }, "评分社区"), createElementVNode("p", {
            class: "entry-desc"
          }, "在这里给食堂、考试、甚至教学楼打分……")], -1), createElementVNode("div", {
            class: "entry-arrow"
          }, [createElementVNode("svg", {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            "stroke-width": "2"
          }, [createElementVNode("polyline", {
            points: "9 18 15 12 9 6"
          })])], -1)]))]),
          _: 1
        }), createVNode(routerLinkComponent, {
          to: "/ringtone",
          class: "entry-card entry-card-ringtone"
        }, {
          default: toDisplayValue(() => [...(renderCache_5[83] || (renderCache_5[83] = [createElementVNode("div", {
            class: "entry-icon"
          }, [createElementVNode("svg", {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            "stroke-width": "1.5"
          }, [createElementVNode("path", {
            d: "M9 18V5l12-2v13"
          }), createElementVNode("circle", {
            cx: "6",
            cy: "18",
            r: "3"
          }), createElementVNode("circle", {
            cx: "18",
            cy: "16",
            r: "3"
          })])], -1), createElementVNode("div", {
            class: "entry-content"
          }, [createElementVNode("h3", {
            class: "entry-title"
          }, "宿舍铃声"), createElementVNode("p", {
            class: "entry-desc"
          }, "给宿舍铃声投稿和投票！")], -1), createElementVNode("div", {
            class: "entry-arrow"
          }, [createElementVNode("svg", {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            "stroke-width": "2"
          }, [createElementVNode("polyline", {
            points: "9 18 15 12 9 6"
          })])], -1)]))]),
          _: 1
        }), createVNode(routerLinkComponent, {
          to: "/voices",
          class: "entry-card entry-card-voices"
        }, {
          default: toDisplayValue(() => [...(renderCache_5[84] || (renderCache_5[84] = [createElementVNode("div", {
            class: "entry-icon"
          }, [createElementVNode("svg", {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            "stroke-width": "1.5"
          }, [createElementVNode("path", {
            d: "M4 20 l1.2 -4.2 L16.6 4.4 a2 2 0 0 1 2.8 0 l0.2 0.2 a2 2 0 0 1 0 2.8 L8.2 18.8 Z"
          }), createElementVNode("path", {
            d: "M14.5 6.5 l3 3"
          })])], -1), createElementVNode("div", {
            class: "entry-content"
          }, [createElementVNode("h3", {
            class: "entry-title"
          }, "跨代留声"), createElementVNode("p", {
            class: "entry-desc"
          }, "匿名出卷、答卷，和另一代人聊聊")], -1), createElementVNode("div", {
            class: "entry-arrow"
          }, [createElementVNode("svg", {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            "stroke-width": "2"
          }, [createElementVNode("polyline", {
            points: "9 18 15 12 9 6"
          })])], -1)]))]),
          _: 1
        }), createElementVNode("div", secondaryEntriesProps, [createVNode(routerLinkComponent, {
          to: "/grade",
          class: "secondary-card secondary-card-grade"
        }, {
          default: toDisplayValue(() => [...(renderCache_5[85] || (renderCache_5[85] = [createElementVNode("div", {
            class: "secondary-icon"
          }, [createElementVNode("svg", {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            "stroke-width": "1.5"
          }, [createElementVNode("path", {
            d: "M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"
          }), createElementVNode("polyline", {
            points: "14 2 14 8 20 8"
          }), createElementVNode("line", {
            x1: "16",
            y1: "13",
            x2: "8",
            y2: "13"
          }), createElementVNode("line", {
            x1: "16",
            y1: "17",
            x2: "8",
            y2: "17"
          })])], -1), createElementVNode("span", {
            class: "secondary-label"
          }, "成绩查询", -1)]))]),
          _: 1
        }), createVNode(routerLinkComponent, {
          to: "/wall",
          class: "secondary-card secondary-card-wall"
        }, {
          default: toDisplayValue(() => [...(renderCache_5[86] || (renderCache_5[86] = [createElementVNode("div", {
            class: "secondary-icon"
          }, [createElementVNode("svg", {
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
            HomePageWrapped: "2"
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
          })])], -1), createElementVNode("span", {
            class: "secondary-label"
          }, "厦一万能墙", -1)]))]),
          _: 1
        })])])])]), renderCache_5[87] || (renderCache_5[87] = createVNodeWrapper('<footer class="footer" data-v-bcb35f36><div class="footer-container" data-v-bcb35f36><div class="footer-links" data-v-bcb35f36><a href="#" data-v-bcb35f36>关于我们</a><a href="#" data-v-bcb35f36>使用条款</a><a href="#" data-v-bcb35f36>隐私政策</a><a href="#" data-v-bcb35f36>帮助中心</a></div><p class="copyright" data-v-bcb35f36>© 2026 厦门一中学生社区 · designed by 23届玄学狗狗</p><a href="https://beian.miit.gov.cn/" target="_blank" rel="noopener" class="icp-link" data-v-bcb35f36>闽ICP备2024074144号-4</a></div></footer>', 1))])]), createVNode(withSlots, {
          name: "modal-fade"
        }, {
          default: toDisplayValue(() => [isNumValue_11.value ? (openBlock(), createElementBlock("div", {
            key: 0,
            class: "modal-overlay",
            onClick: onClick_14
          }, [createVNode(withSlots, {
            name: "modal-scale"
          }, {
            default: toDisplayValue(() => [isNumValue_11.value ? (openBlock(), createElementBlock("div", {
              key: 0,
              class: "modal-content",
              onClick: renderCache_5[22] || (renderCache_5[22] = withModifiers(() => {}, ["stop"]))
            }, [renderCache_5[88] || (renderCache_5[88] = createElementVNode("h3", {
              class: "modal-title"
            }, "确认退出", -1)), renderCache_5[89] || (renderCache_5[89] = createElementVNode("p", {
              class: "modal-message"
            }, "确定要退出登录吗？", -1)), createElementVNode("div", {
              class: "modal-actions"
            }, [createElementVNode("button", {
              class: "modal-btn cancel",
              onClick: onClick_14
            }, "取消"), createElementVNode("button", {
              class: "modal-btn confirm",
              onClick: onClick_13
            }, "确定")])])) : createCommentVNode("", !0)]),
            _: 1
          })])) : createCommentVNode("", !0)]),
          _: 1
        })]);
      };
    }
  }),
  HomePageWrapped = withScopeId(HomePage, [["__scopeId", "data-v-bcb35f36"]]);

/* ---- 核心组件导出 ---- */
export {
  PrivacyPolicyModalWrapped as PrivacyPolicyModal,
  LoginModalWrapped as LoginModal,
  ToastContainer as ToastContainer,
  App as AppRoot,
  HomePageWrapped as HomePage
}
