<script>
/**
 * ProfilePage —— 逆向还原组件
 * 来源 chunk: ProfilePage-zNPfiNzc.js
 * 路由: /profile   name=profile   层级=2   需登录=是
 * 职责: 个人中心
 * 说明: 保留原编译后的 render 函数（真实 Vue3 运行时 API 调用）。
 *       转写为 template 风险极高且无法保证与原始 DOM/动画 100% 一致，
 *       故按还原规范保留 render 并标注；setup 业务逻辑为原产物逐句还原。
 */
/*!
 * 页面模块：个人中心（ProfilePage）
 * 路由：/profile   name=profile   层级=2   需登录=是
 * 功能：登录后的「个人中心」页面，承载该业务模块的视图与交互逻辑。
 * 来源：assets/ProfilePage-zNPfiNzc.js    站点：https://xmyzstudent.com/    日期：2026-07-21
 */
/* 导入：应用入口模块 —— Vue 运行时渲染辅助 / 全局状态(useUserStore) / 路由(useRouter) / Toast(useToast) 等 */
import { defineComponent, ref, computed, watch, onUnmounted, createBlock, createVNode, Transition, withCtx, Teleport, createElementBlock, createCommentVNode, withModifiers, createElementVNode, toDisplayString, Fragment, useToast, buildFormData, openBlock, applyScopeId, useUserStore, onMounted, createTextVNode, unref, withDirectives, vModelText, renderList, createStaticVNode, normalizeClass, getPrivacySettings, updatePrivacySettings, getCaptcha, getUserHasPassword, directiveHooks, sendSmsCode, updateUserPassword } from "@/shared/runtime";
/* 导入：通用组件 —— 页面公共头部组件 */
import { PageHeader } from "@/components/PageHeader.vue";
/* 导入：通用组件 —— 页面公共底部组件 */
import { PageFooter } from "@/components/PageFooter.vue";
/* 导入：通用组件 —— 面包屑导航组件 */
import { PageBreadcrumb } from "@/components/PageBreadcrumb.vue";
const modalHeaderProps = {
    class: "modal-header"
  },
  as = {
    class: "modal-title"
  },
  modalBodyProps = {
    class: "modal-body"
  },
  currentAvatarProps = {
    key: 0,
    class: "current-avatar"
  },
  srcProps = ["src"],
  avatarPlaceholderProps = {
    key: 1,
    class: "avatar-placeholder"
  },
  cropperContainerProps = {
    class: "cropper-container"
  },
  scaleControlProps = {
    class: "scale-control"
  },
  minmaxvalueProps = ["min", "max", "value"],
  modalFooterProps = {
    class: "modal-footer"
  },
  disabledProps = ["disabled"],
  ProfilePageConst0 = 200,
  ProfilePageConst1 = 300,
  vs = defineComponent({
    __name: "AvatarUploader",
    props: {
      show: {
        type: Boolean
      },
      currentAvatar: {}
    },
    emits: ["close", "uploaded"],
    setup(show_2, {
      emit: event
    }) {
      const localValue = show_2,
        localValue_2 = event,
        useToast1 = useToast(),
        refVal = ref(null),
        refVal2 = ref(null),
        refVal3 = ref(null),
        refVal4 = ref(null),
        disabledFilter = ref(!1),
        refVal6 = ref(null),
        maxValue = ref(1),
        minFilter = ref(.1),
        maxFilter = ref(3),
        refVal10 = ref(0),
        refVal11 = ref(0),
        isNumValue_2 = ref(!1),
        clientX_2 = ref(0),
        clientY_2 = ref(0),
        refVal15 = ref(0),
        refVal16 = ref(0),
        computedState = computed(() => !!refVal4.value);
      function onClick_2() {
        refVal.value?.click();
      }
      function onChange_2(target_2) {
        const localValue_3 = target_2.target.files?.[0];
        if (!localValue_3) return;
        if (!["image/jpeg", "image/png", "image/gif", "image/webp", "image/bmp"].includes(localValue_3.type)) {
          useToast1.error("请选择有效的图片文件（JPEG, PNG, GIF, WebP, BMP）");
          return;
        }
        if (localValue_3.size > 10 * 1024 * 1024) {
          useToast1.error("图片大小不能超过 10MB");
          return;
        }
        refVal3.value = localValue_3, calcValue(localValue_3);
      }
      function calcValue(event_2) {
        const filereader = new FileReader();
        filereader.onload = target_3 => {
          const localValue_4 = target_3.target?.result;
          refVal4.value = localValue_4;
          const image = new Image();
          image.onload = () => {
            refVal6.value = image;
            const localValue_5 = ProfilePageConst0 / image.width,
              localValue_6 = ProfilePageConst0 / image.height;
            maxValue.value = Math.max(localValue_5, localValue_6), minFilter.value = Math.max(localValue_5, localValue_6) * .5, maxFilter.value = Math.max(localValue_5, localValue_6) * 4, refVal10.value = 0, refVal11.value = 0, calcValue_2();
          }, image.src = localValue_4;
        }, filereader.readAsDataURL(event_2);
      }
      function calcValue_2() {
        const refVal2Value = refVal2.value,
          refVal6Value = refVal6.value;
        if (!refVal2Value || !refVal6Value) return;
        const context = refVal2Value.getContext("2d");
        if (!context) return;
        context.fillStyle = "#1a1a1a", context.fillRect(0, 0, ProfilePageConst1, ProfilePageConst1);
        const localValue_7 = refVal6Value.width * maxValue.value,
          localValue_8 = refVal6Value.height * maxValue.value,
          totalValue = (ProfilePageConst1 - localValue_7) / 2 + refVal10.value,
          totalValue_2 = (ProfilePageConst1 - localValue_8) / 2 + refVal11.value;
        context.drawImage(refVal6Value, totalValue, totalValue_2, localValue_7, localValue_8), context.fillStyle = "rgba(0, 0, 0, 0.6)";
        const localValue_11 = (ProfilePageConst1 - ProfilePageConst0) / 2,
          localValue_12 = (ProfilePageConst1 - ProfilePageConst0) / 2;
        context.fillRect(0, 0, ProfilePageConst1, localValue_12), context.fillRect(0, localValue_12 + ProfilePageConst0, ProfilePageConst1, localValue_12), context.fillRect(0, localValue_12, localValue_11, ProfilePageConst0), context.fillRect(localValue_11 + ProfilePageConst0, localValue_12, localValue_11, ProfilePageConst0), context.strokeStyle = "white", context.lineWidth = 2, context.strokeRect(localValue_11, localValue_12, ProfilePageConst0, ProfilePageConst0), context.beginPath(), context.arc(ProfilePageConst1 / 2, ProfilePageConst1 / 2, ProfilePageConst0 / 2, 0, Math.PI * 2), context.strokeStyle = "rgba(255, 255, 255, 0.5)", context.lineWidth = 1, context.stroke();
      }
      function onPointerdown_2(clientX_3) {
        isNumValue_2.value = !0, clientX_2.value = clientX_3.clientX, clientY_2.value = clientX_3.clientY, refVal15.value = refVal10.value, refVal16.value = refVal11.value, clientX_3.target.setPointerCapture(clientX_3.pointerId);
      }
      function onPointermove_2(clientX_4) {
        if (!isNumValue_2.value) return;
        const clientXDiff = clientX_4.clientX - clientX_2.value,
          clientYDiff = clientX_4.clientY - clientY_2.value;
        refVal10.value = refVal15.value + clientXDiff, refVal11.value = refVal16.value + clientYDiff, calcValue_2();
      }
      function onPointerup_2() {
        isNumValue_2.value = !1;
      }
      function onWheel_2(deltaY_2) {
        deltaY_2.preventDefault();
        const branchValue = deltaY_2.deltaY > 0 ? -.1 : .1,
          minValue = Math.min(maxFilter.value, Math.max(minFilter.value, maxValue.value + branchValue));
        maxValue.value = minValue, calcValue_2();
      }
      function onInput_2(target_4) {
        const target = target_4.target;
        maxValue.value = parseFloat(target.value), calcValue_2();
      }
      function setupDom() {
        return new Promise((input_10, extra) => {
          const refVal6Value = refVal6.value;
          if (!refVal6Value) {
            extra(new Error("No image"));
            return;
          }
          const element = document.createElement("canvas");
          element.width = ProfilePageConst0, element.height = ProfilePageConst0;
          const context = element.getContext("2d");
          if (!context) {
            extra(new Error("Cannot get canvas context"));
            return;
          }
          const localValue_18 = refVal6Value.width * maxValue.value,
            localValue_19 = refVal6Value.height * maxValue.value,
            totalValue_3 = (ProfilePageConst1 - localValue_18) / 2 + refVal10.value,
            totalValue_4 = (ProfilePageConst1 - localValue_19) / 2 + refVal11.value,
            me = (ProfilePageConst1 - ProfilePageConst0) / 2,
            localValue_22 = (ProfilePageConst1 - ProfilePageConst0) / 2,
            localValue_23 = (me - totalValue_3) / maxValue.value,
            localValue_24 = (localValue_22 - totalValue_4) / maxValue.value,
            localValue_25 = ProfilePageConst0 / maxValue.value,
            localValue_26 = ProfilePageConst0 / maxValue.value;
          context.drawImage(refVal6Value, localValue_23, localValue_24, localValue_25, localValue_26, 0, 0, ProfilePageConst0, ProfilePageConst0), element.toBlob(input_11 => {
            input_11 ? input_10(input_11) : extra(new Error("Failed to create blob"));
          }, "image/jpeg", .9);
        });
      }
      async function onClick_3() {
        if (!disabledFilter.value) {
          disabledFilter.value = !0;
          try {
            const setupDomResult = await setupDom(),
              file = new File([setupDomResult], "avatar.jpg", {
                type: "image/jpeg"
              }),
              formData = await buildFormData(file);
            formData.data.code === 200 ? (useToast1.success("头像上传成功"), localValue_2("uploaded", formData.data.data.fileUrl), onClick_4()) : useToast1.error(formData.data.message || "上传失败");
          } catch {
            useToast1.error("上传失败，请稍后重试");
          } finally {
            disabledFilter.value = !1;
          }
        }
      }
      function onClick_4() {
        refVal3.value = null, refVal4.value = null, refVal6.value = null, maxValue.value = 1, refVal10.value = 0, refVal11.value = 0, localValue_2("close");
      }
      function onClick_5() {
        refVal3.value = null, refVal4.value = null, refVal6.value = null, onClick_2();
      }
      return watch(() => localValue.show, watchSource => {
        watchSource || (refVal3.value = null, refVal4.value = null, refVal6.value = null);
      }), onUnmounted(() => {
        refVal4.value && URL.revokeObjectURL(refVal4.value);
      }), /* 渲染函数：构建组件模板 DOM 结构 */(renderContext, renderCache) => (openBlock(), createBlock(Teleport, {
        to: "body"
      }, [createVNode(Transition, {
        name: "modal-fade"
      }, {
        default: withCtx(() => [show_2.show ? (openBlock(), createElementBlock("div", {
          key: 0,
          class: "modal-overlay",
          onClick: onClick_4
        }, [createVNode(Transition, {
          name: "modal-scale"
        }, {
          default: withCtx(() => [show_2.show ? (openBlock(), createElementBlock("div", {
            key: 0,
            class: "modal-content",
            onClick: renderCache[0] || (renderCache[0] = withModifiers(() => {}, ["stop"]))
          }, [createElementVNode("div", modalHeaderProps, [createElementVNode("h3", as, toDisplayString(computedState.value ? "裁剪头像" : "更换头像"), 1), createElementVNode("button", {
            class: "close-btn",
            onClick: onClick_4
          }, [...(renderCache[1] || (renderCache[1] = [createElementVNode("svg", {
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
          })], -1)]))])]), createElementVNode("div", modalBodyProps, [computedState.value ? (openBlock(), createElementBlock(Fragment, {
            key: 1
          }, [createElementVNode("div", cropperContainerProps, [createElementVNode("canvas", {
            ref_key: "canvasRef",
            ref: refVal2,
            width: ProfilePageConst1,
            height: ProfilePageConst1,
            class: "cropper-canvas",
            onPointerdown: onPointerdown_2,
            onPointermove: onPointermove_2,
            onPointerup: onPointerup_2,
            onPointerleave: onPointerup_2,
            onWheel: onWheel_2
          }, null, 544)]), createElementVNode("div", scaleControlProps, [renderCache[5] || (renderCache[5] = createElementVNode("svg", {
            class: "scale-icon",
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            "stroke-width": "2"
          }, [createElementVNode("circle", {
            cx: "11",
            cy: "11",
            r: "8"
          }), createElementVNode("line", {
            x1: "21",
            y1: "21",
            x2: "16.65",
            y2: "16.65"
          }), createElementVNode("line", {
            x1: "8",
            y1: "11",
            x2: "14",
            y2: "11"
          })], -1)), createElementVNode("input", {
            type: "range",
            min: minFilter.value,
            max: maxFilter.value,
            step: .01,
            value: maxValue.value,
            class: "scale-slider",
            onInput: onInput_2
          }, null, 40, minmaxvalueProps), renderCache[6] || (renderCache[6] = createElementVNode("svg", {
            class: "scale-icon",
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            "stroke-width": "2"
          }, [createElementVNode("circle", {
            cx: "11",
            cy: "11",
            r: "8"
          }), createElementVNode("line", {
            x1: "21",
            y1: "21",
            x2: "16.65",
            y2: "16.65"
          }), createElementVNode("line", {
            x1: "11",
            y1: "8",
            x2: "11",
            y2: "14"
          }), createElementVNode("line", {
            x1: "8",
            y1: "11",
            x2: "14",
            y2: "11"
          })], -1))]), renderCache[7] || (renderCache[7] = createElementVNode("p", {
            class: "cropper-hint"
          }, "拖动图片调整位置，滑动滑块或滚轮缩放", -1))], 64)) : (openBlock(), createElementBlock("div", {
            key: 0,
            class: "upload-area",
            onClick: onClick_2
          }, [show_2.currentAvatar ? (openBlock(), createElementBlock("div", currentAvatarProps, [createElementVNode("img", {
            src: show_2.currentAvatar,
            alt: "当前头像"
          }, null, 8, srcProps)])) : (openBlock(), createElementBlock("div", avatarPlaceholderProps, [...(renderCache[2] || (renderCache[2] = [createElementVNode("svg", {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            "stroke-width": "1.5"
          }, [createElementVNode("path", {
            d: "M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"
          }), createElementVNode("circle", {
            cx: "12",
            cy: "7",
            r: "4"
          })], -1)]))])), renderCache[3] || (renderCache[3] = createElementVNode("p", {
            class: "upload-text"
          }, "点击选择图片", -1)), renderCache[4] || (renderCache[4] = createElementVNode("p", {
            class: "upload-hint"
          }, "支持 JPEG、PNG、GIF、WebP，最大 10MB", -1))]))]), createElementVNode("div", modalFooterProps, [computedState.value ? (openBlock(), createElementBlock(Fragment, {
            key: 0
          }, [createElementVNode("button", {
            class: "btn btn-secondary",
            onClick: onClick_5
          }, " 重新选择 "), createElementVNode("button", {
            class: "btn btn-primary",
            disabled: disabledFilter.value,
            onClick: onClick_3
          }, toDisplayString(disabledFilter.value ? "上传中..." : "确认上传"), 9, disabledProps)], 64)) : (openBlock(), createElementBlock("button", {
            key: 1,
            class: "btn btn-secondary",
            onClick: onClick_4
          }, " 取消 "))]), createElementVNode("input", {
            ref_key: "fileInput",
            ref: refVal,
            type: "file",
            accept: "image/jpeg,image/png,image/gif,image/webp,image/bmp",
            class: "hidden-input",
            onChange: onChange_2
          }, null, 544)])) : createCommentVNode("", !0)]),
          _: 1
        })])) : createCommentVNode("", !0)]),
        _: 1
      })]));
    }
  }),
  ps = applyScopeId(vs, [["__scopeId", "data-v-9979eaba"]]),
  profilePageProps = {
    class: "profile-page"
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
  profileMainProps = {
    class: "profile-main"
  },
  sectionProps = {
    class: "section"
  },
  sectionHeaderProps = {
    class: "section-header"
  },
  cardProps = {
    class: "card"
  },
  userHeaderProps = {
    class: "user-header"
  },
  userAvatarProps = {
    key: 0,
    class: "user-avatar"
  },
  srcProps_2 = ["src"],
  userAvatarProps_2 = {
    key: 1,
    class: "user-avatar default upload-hint-avatar"
  },
  userInfoProps = {
    class: "user-info"
  },
  userNicknameProps = {
    class: "user-nickname"
  },
  userUsernameProps = {
    class: "user-username"
  },
  infoListProps = {
    key: 0,
    class: "info-list"
  },
  infoRowProps = {
    class: "info-row"
  },
  infoValueProps = {
    class: "info-value"
  },
  infoRowProps_2 = {
    class: "info-row"
  },
  infoValueProps_2 = {
    class: "info-value"
  },
  infoRowProps_3 = {
    class: "info-row"
  },
  infoValueProps_3 = {
    class: "info-value"
  },
  infoRowProps_4 = {
    class: "info-row"
  },
  infoValueProps_4 = {
    class: "info-value signature"
  },
  editFormProps = {
    key: 1,
    class: "edit-form"
  },
  formGroupProps = {
    class: "form-group"
  },
  formGroupProps_2 = {
    class: "form-group"
  },
  genderOptionsProps = {
    class: "gender-options"
  },
  clickProps = ["onClick"],
  formGroupProps_3 = {
    class: "form-group"
  },
  formGroupProps_4 = {
    class: "form-group"
  },
  formActionsProps = {
    class: "form-actions"
  },
  disabledProps_2 = ["disabled"],
  disabledProps_3 = ["disabled"],
  sectionProps_2 = {
    class: "section"
  },
  cardProps_2 = {
    class: "card"
  },
  bindingItemProps = {
    class: "binding-item"
  },
  bindingInfoProps = {
    class: "binding-info"
  },
  bindingDescProps = {
    key: 0,
    class: "binding-desc"
  },
  bindingDetailProps = {
    key: 0,
    class: "binding-detail"
  },
  bindingDescProps_2 = {
    key: 1,
    class: "binding-desc unbound"
  },
  bindingExpiredHintProps = {
    key: 2,
    class: "binding-expired-hint"
  },
  bindingActionsProps = {
    class: "binding-actions"
  },
  bindingItemProps_2 = {
    class: "binding-item"
  },
  bindingInfoProps_2 = {
    class: "binding-info"
  },
  bindingDescProps_3 = {
    key: 0,
    class: "binding-desc"
  },
  bindingDescProps_4 = {
    key: 1,
    class: "binding-desc unbound"
  },
  bindingItemProps_3 = {
    class: "binding-item"
  },
  bindingInfoProps_3 = {
    class: "binding-info"
  },
  bindingDescProps_5 = {
    key: 0,
    class: "binding-desc"
  },
  bindingDescProps_6 = {
    key: 1,
    class: "binding-desc unbound"
  },
  sectionProps_3 = {
    class: "section"
  },
  cardProps_3 = {
    class: "card"
  },
  privacyLoadingProps = {
    key: 0,
    class: "privacy-loading"
  },
  privacyItemProps = {
    class: "privacy-item"
  },
  disabledProps_4 = ["disabled"],
  privacyItemProps_2 = {
    class: "privacy-item"
  },
  disabledProps_5 = ["disabled"],
  privacyItemProps_3 = {
    class: "privacy-item"
  },
  disabledProps_6 = ["disabled"],
  modalMessageProps = {
    class: "modal-message"
  },
  modalActionsProps = {
    class: "modal-actions"
  },
  disabledProps_7 = ["disabled"],
  disabledProps_8 = ["disabled"],
  drawerHeaderProps = {
    class: "drawer-header"
  },
  drawerTitleProps = {
    class: "drawer-title"
  },
  rebindHintProps = {
    key: 0,
    class: "rebind-hint"
  },
  bindErrorProps = {
    key: 1,
    class: "bind-error"
  },
  bindFormGroupProps = {
    class: "bind-form-group"
  },
  disabledProps_9 = ["disabled"],
  bindFormGroupProps_2 = {
    class: "bind-form-group"
  },
  disabledProps_10 = ["disabled"],
  bindFormGroupProps_3 = {
    class: "bind-form-group"
  },
  captchaRowProps = {
    class: "captcha-row"
  },
  disabledProps_11 = ["disabled"],
  srcProps_3 = ["src"],
  captchaLoadingProps = {
    key: 1,
    class: "captcha-loading"
  },
  captchaPlaceholderProps = {
    key: 2,
    class: "captcha-placeholder"
  },
  disabledProps_12 = ["disabled"],
  drawerHeaderProps_2 = {
    class: "drawer-header"
  },
  disabledProps_13 = ["disabled"],
  passwordLoadingProps = {
    key: 0,
    class: "password-loading"
  },
  bindErrorProps_2 = {
    key: 0,
    class: "bind-error"
  },
  passwordHintProps = {
    key: 1,
    class: "password-hint"
  },
  bindFormGroupProps_4 = {
    key: 0,
    class: "bind-form-group"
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
  bindFormGroupProps_5 = {
    class: "bind-form-group"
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
  bindFormGroupProps_6 = {
    class: "bind-form-group"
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
  disabledProps_14 = ["disabled"],
  drawerHeaderProps_3 = {
    class: "drawer-header"
  },
  disabledProps_15 = ["disabled"],
  bindErrorProps_3 = {
    key: 0,
    class: "bind-error"
  },
  bindFormGroupProps_7 = {
    class: "bind-form-group"
  },
  disabledProps_16 = ["disabled"],
  bindFormGroupProps_8 = {
    class: "bind-form-group"
  },
  smsCodeRowProps = {
    class: "sms-code-row"
  },
  disabledProps_17 = ["disabled"],
  disabledProps_18 = ["disabled"],
  disabledProps_19 = ["disabled"],
  gt = defineComponent({
    __name: "ProfilePage",
    setup(input_13) {
      const useUserStore1 = useUserStore(),
        useToast1 = useToast(),
        isNumValue_3 = ref(!0),
        disabledFilter_2 = ref(!1),
        isNumValue_5 = ref(!1),
        showFilter = ref(!1),
        isNumValue_7 = ref(!1),
        refVal6 = ref("campus"),
        disabledFilter_3 = ref(!1),
        isNumValue_9 = ref(!1),
        phoneNumberOptions = ref({
          phoneNumber: "",
          code: ""
        }),
        disabledFilter_4 = ref(!1),
        message_2 = ref(""),
        isNumValue_11 = ref(!1),
        cooldownSeconds_2 = ref(0);
      let localValue_28 = null;
      const isNumValue_12 = ref(!1),
        isNumValue_13 = ref(!1),
        studentIdOptions = ref({
          studentId: "",
          password: "",
          captchaCode: "",
          jsessionId: ""
        }),
        captchaImage_2 = ref(""),
        isNumValue_14 = ref(!1),
        disabledFilter_5 = ref(!1),
        message_3 = ref(""),
        isNumValue_16 = ref(!1),
        disabledFilter_6 = ref(!1),
        isNumValue_18 = ref(!0),
        isNumValue_19 = ref(!1),
        message_4 = ref(""),
        oldPasswordOptions = ref({
          oldPassword: "",
          newPassword: "",
          confirmPassword: ""
        }),
        isNumValue_20 = ref(!1),
        isNumValue_21 = ref(!1),
        isNumValue_22 = ref(!1),
        showCampusBindingOptions = ref({
          showCampusBinding: !1,
          showStatistics: !0,
          showContributions: !0
        }),
        isNumValue_23 = ref(!0),
        refVal32 = ref(null),
        userOptions = ref({
          nickname: "",
          gender: 0,
          signature: "",
          birthdate: ""
        }),
        list = [{
          value: 0,
          label: "保密"
        }, {
          value: 1,
          label: "男"
        }, {
          value: 2,
          label: "女"
        }],
        computedState_2 = computed(() => list.find(item => item.value === useUserStore1.profile?.gender)?.label || "保密"),
        computedState_3 = computed(() => useUserStore1.profile?.avatarUrl);
      function onClick_6() {
        showFilter.value = !0;
      }
      function onUploaded_2(input_14) {
        useUserStore1.profile && (useUserStore1.profile.hasAvatar = !0, useUserStore1.profile.avatarUrl = input_14);
      }
      async function loadData() {
        isNumValue_23.value = !0;
        try {
          const privacySettings = await getPrivacySettings();
          privacySettings.data.code === 200 && (showCampusBindingOptions.value = privacySettings.data.data);
        } catch {} finally {
          isNumValue_23.value = !1;
        }
      }
      async function loadData_2(input_15) {
        if (refVal32.value) return;
        const invertedFlag = !showCampusBindingOptions.value[input_15];
        refVal32.value = input_15;
        try {
          const privacySettings = await updatePrivacySettings({
            [input_15]: invertedFlag
          });
          privacySettings.data.code === 200 ? (showCampusBindingOptions.value = privacySettings.data.data, useToast1.success("设置已更新")) : useToast1.error(privacySettings.data.message || "更新失败");
        } catch {
          useToast1.error("网络错误，请稍后重试");
        } finally {
          refVal32.value = null;
        }
      }
      onMounted(async () => {
        try {
          await Promise.all([useUserStore1.fetchProfile(), useUserStore1.fetchCampusBinding(), useUserStore1.fetchQQBinding(), useUserStore1.fetchPhoneBinding(), loadData()]);
        } catch {
          useToast1.error("加载数据失败");
        } finally {
          isNumValue_3.value = !1;
        }
      });
      function onClick_7() {
        useUserStore1.profile && (userOptions.value = {
          nickname: useUserStore1.profile.nickname || "",
          gender: useUserStore1.profile.gender || 0,
          signature: useUserStore1.profile.signature || "",
          birthdate: useUserStore1.profile.birthdate || ""
        }), isNumValue_5.value = !0;
      }
      function onClick_8() {
        isNumValue_5.value = !1;
      }
      async function onClick_9() {
        if (!userOptions.value.nickname.trim()) {
          useToast1.warning("昵称不能为空");
          return;
        }
        disabledFilter_2.value = !0;
        try {
          const profile = await useUserStore1.updateProfile({
            nickname: userOptions.value.nickname.trim(),
            gender: userOptions.value.gender,
            signature: userOptions.value.signature.trim(),
            birthdate: userOptions.value.birthdate || void 0
          });
          profile.code === 200 ? (useToast1.success("保存成功"), isNumValue_5.value = !1) : useToast1.error(profile.message || "保存失败");
        } catch {
          useToast1.error("保存失败");
        } finally {
          disabledFilter_2.value = !1;
        }
      }
      function helperFn21(input_16 = !1) {
        isNumValue_13.value = input_16, isNumValue_12.value = !0, message_3.value = "", studentIdOptions.value = {
          studentId: "",
          password: "",
          captchaCode: "",
          jsessionId: ""
        }, onClick_11();
      }
      function onClick_10() {
        isNumValue_12.value = !1, message_3.value = "";
      }
      let localValue_29 = null;
      function onClick_11() {
        return localValue_29 || (isNumValue_14.value = !0, localValue_29 = (async () => {
          try {
            const captcha = await getCaptcha();
            captcha.data.code === 200 ? (captchaImage_2.value = captcha.data.data.captchaImage, studentIdOptions.value.jsessionId = captcha.data.data.jsessionId, studentIdOptions.value.captchaCode = "") : message_3.value = captcha.data.message || "获取验证码失败";
          } catch {
            message_3.value = "网络错误，请稍后重试";
          } finally {
            isNumValue_14.value = !1, localValue_29 = null;
          }
        })(), localValue_29);
      }
      async function helperFn25() {
        const {
          studentId: localValue_31,
          password: localValue_32,
          captchaCode: localValue_33,
          jsessionId: localValue_34
        } = studentIdOptions.value;
        if (!localValue_31 || !localValue_32) {
          message_3.value = "请填写学号和密码";
          return;
        }
        if (!localValue_33) {
          message_3.value = "请输入验证码";
          return;
        }
        disabledFilter_5.value = !0, message_3.value = "";
        try {
          const branchValue_2 = isNumValue_13.value ? await useUserStore1.rebindCampus(localValue_31, localValue_32, localValue_33, localValue_34) : await useUserStore1.bindCampus(localValue_31, localValue_32, localValue_33, localValue_34);
          branchValue_2.code === 200 ? (useToast1.success(isNumValue_13.value ? "更新成功" : "绑定成功"), onClick_10()) : (message_3.value = branchValue_2.message || (isNumValue_13.value ? "更新失败" : "绑定失败"), onClick_11());
        } catch {
          message_3.value = "网络错误，请稍后重试", onClick_11();
        } finally {
          disabledFilter_5.value = !1;
        }
      }
      async function onClick_12() {
        try {
          const qQBindAuthorizeUrl = await useUserStore1.getQQBindAuthorizeUrl();
          qQBindAuthorizeUrl.data.code === 200 && qQBindAuthorizeUrl.data.data?.authorizeUrl ? window.location.href = qQBindAuthorizeUrl.data.data.authorizeUrl : useToast1.error(qQBindAuthorizeUrl.data.message || "获取授权链接失败");
        } catch {
          useToast1.error("获取授权链接失败");
        }
      }
      function onClick_13() {
        isNumValue_9.value = !0, message_2.value = "", phoneNumberOptions.value = {
          phoneNumber: "",
          code: ""
        }, cooldownSeconds_2.value = 0, localValue_28 && (clearInterval(localValue_28), localValue_28 = null);
      }
      function onClick_14() {
        isNumValue_9.value = !1, message_2.value = "", localValue_28 && (clearInterval(localValue_28), localValue_28 = null);
      }
      async function onClick_15() {
        const {
          phoneNumber: localValue_36
        } = phoneNumberOptions.value;
        if (!localValue_36) {
          message_2.value = "请输入手机号";
          return;
        }
        if (!/^1[3-9]\d{9}$/.test(localValue_36)) {
          message_2.value = "请输入正确的手机号";
          return;
        }
        isNumValue_11.value = !0, message_2.value = "";
        try {
          const smsCode = await sendSmsCode(localValue_36, "bind_phone");
          smsCode.data.code === 200 ? (useToast1.success("验证码已发送"), cooldownSeconds_2.value = smsCode.data.data.cooldownSeconds || 60, localValue_28 = setInterval(() => {
            cooldownSeconds_2.value--, cooldownSeconds_2.value <= 0 && localValue_28 && (clearInterval(localValue_28), localValue_28 = null);
          }, 1e3)) : message_2.value = smsCode.data.message || "发送失败";
        } catch {
          message_2.value = "网络错误，请稍后重试";
        } finally {
          isNumValue_11.value = !1;
        }
      }
      async function helperFn30() {
        const {
          phoneNumber: localValue_37,
          code: localValue_38
        } = phoneNumberOptions.value;
        if (!localValue_37) {
          message_2.value = "请输入手机号";
          return;
        }
        if (!/^1[3-9]\d{9}$/.test(localValue_37)) {
          message_2.value = "请输入正确的手机号";
          return;
        }
        if (!localValue_38) {
          message_2.value = "请输入验证码";
          return;
        }
        if (!/^\d{6}$/.test(localValue_38)) {
          message_2.value = "验证码为6位数字";
          return;
        }
        disabledFilter_4.value = !0, message_2.value = "";
        try {
          const localValue_39 = await useUserStore1.bindPhone(localValue_37, localValue_38);
          localValue_39.code === 200 ? (useToast1.success("绑定成功"), onClick_14()) : message_2.value = localValue_39.message || "绑定失败";
        } catch {
          message_2.value = "网络错误，请稍后重试";
        } finally {
          disabledFilter_4.value = !1;
        }
      }
      function helperFn31(input_17) {
        refVal6.value = input_17, isNumValue_7.value = !0;
      }
      async function onClick_16() {
        disabledFilter_3.value = !0;
        try {
          let localValue_40;
          refVal6.value === "campus" ? localValue_40 = await useUserStore1.unbindCampus() : refVal6.value === "qq" ? localValue_40 = await useUserStore1.unbindQQ() : localValue_40 = await useUserStore1.unbindPhone(), localValue_40.code === 200 ? (useToast1.success("解绑成功"), isNumValue_7.value = !1) : useToast1.error(localValue_40.message || "解绑失败");
        } catch {
          useToast1.error("解绑失败");
        } finally {
          disabledFilter_3.value = !1;
        }
      }
      function onClick_17() {
        isNumValue_7.value = !1;
      }
      async function onClick_18() {
        isNumValue_16.value = !0, message_4.value = "", oldPasswordOptions.value = {
          oldPassword: "",
          newPassword: "",
          confirmPassword: ""
        }, isNumValue_20.value = !1, isNumValue_21.value = !1, isNumValue_22.value = !1, isNumValue_19.value = !0;
        try {
          const userHasPassword = await getUserHasPassword();
          userHasPassword.data.code === 200 && (isNumValue_18.value = userHasPassword.data.data);
        } catch {
          isNumValue_18.value = !0;
        } finally {
          isNumValue_19.value = !1;
        }
      }
      function onClick_19() {
        isNumValue_16.value = !1, message_4.value = "";
      }
      async function loadData_3() {
        const {
          oldPassword: localValue_41,
          newPassword: localValue_42,
          confirmPassword: localValue_43
        } = oldPasswordOptions.value;
        if (isNumValue_18.value && !localValue_41) {
          message_4.value = "请输入旧密码";
          return;
        }
        if (!localValue_42) {
          message_4.value = "请输入新密码";
          return;
        }
        if (localValue_42.length < 6 || localValue_42.length > 32) {
          message_4.value = "新密码需要 6-32 位";
          return;
        }
        if (localValue_42 !== localValue_43) {
          message_4.value = "两次密码输入不一致";
          return;
        }
        disabledFilter_6.value = !0, message_4.value = "";
        try {
          const userPassword = await updateUserPassword({
            oldPassword: isNumValue_18.value ? localValue_41 : void 0,
            newPassword: localValue_42
          });
          userPassword.data.code === 200 ? (useToast1.success("密码修改成功"), onClick_19()) : message_4.value = userPassword.data.message || "修改失败";
        } catch {
          message_4.value = "网络错误，请稍后重试";
        } finally {
          disabledFilter_6.value = !1;
        }
      }
      return /* 渲染函数：构建组件模板 DOM 结构 */(renderContext_2, renderCache_2) => (openBlock(), createElementBlock("div", profilePageProps, [createVNode(PageHeader, {
        "back-to": "/"
      }), createElementVNode("main", pageContentProps, [createElementVNode("div", contentContainerProps, [createElementVNode("div", breadcrumbWrapperProps, [createVNode(PageBreadcrumb)]), isNumValue_3.value ? (openBlock(), createElementBlock("div", loadingContainerProps, [...(renderCache_2[27] || (renderCache_2[27] = [createElementVNode("div", {
        class: "loading-spinner"
      }, null, -1), createElementVNode("p", null, "加载中...", -1)]))])) : (openBlock(), createElementBlock(Fragment, {
        key: 1
      }, [createElementVNode("div", profileMainProps, [createElementVNode("section", sectionProps, [createElementVNode("div", sectionHeaderProps, [renderCache_2[29] || (renderCache_2[29] = createElementVNode("h2", {
        class: "section-title"
      }, "个人资料", -1)), isNumValue_5.value ? createCommentVNode("", !0) : (openBlock(), createElementBlock("button", {
        key: 0,
        class: "action-btn",
        onClick: onClick_7
      }, [...(renderCache_2[28] || (renderCache_2[28] = [createElementVNode("svg", {
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        "stroke-width": "2"
      }, [createElementVNode("path", {
        d: "M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"
      }), createElementVNode("path", {
        d: "M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"
      })], -1), createTextVNode(" 编辑 ", -1)]))]))]), createElementVNode("div", cardProps, [createElementVNode("div", userHeaderProps, [createElementVNode("div", {
        class: "user-avatar-wrapper",
        onClick: onClick_6
      }, [computedState_3.value ? (openBlock(), createElementBlock("div", userAvatarProps, [createElementVNode("img", {
        src: computedState_3.value,
        alt: "头像"
      }, null, 8, srcProps_2), renderCache_2[30] || (renderCache_2[30] = createElementVNode("div", {
        class: "avatar-edit-overlay"
      }, [createElementVNode("svg", {
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        "stroke-width": "2"
      }, [createElementVNode("path", {
        d: "M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"
      }), createElementVNode("circle", {
        cx: "12",
        cy: "13",
        r: "4"
      })])], -1))])) : (openBlock(), createElementBlock("div", userAvatarProps_2, [...(renderCache_2[31] || (renderCache_2[31] = [createElementVNode("svg", {
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        "stroke-width": "2"
      }, [createElementVNode("path", {
        d: "M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"
      }), createElementVNode("circle", {
        cx: "12",
        cy: "13",
        r: "4"
      })], -1)]))]))]), createElementVNode("div", userInfoProps, [createElementVNode("span", userNicknameProps, toDisplayString(unref(useUserStore1).profile?.nickname || unref(useUserStore1).profile?.username), 1), createElementVNode("span", userUsernameProps, "@" + toDisplayString(unref(useUserStore1).profile?.username), 1)])]), isNumValue_5.value ? (openBlock(), createElementBlock("div", editFormProps, [createElementVNode("div", formGroupProps, [renderCache_2[36] || (renderCache_2[36] = createElementVNode("label", {
        class: "form-label"
      }, "昵称", -1)), withDirectives(createElementVNode("input", {
        "onUpdate:modelValue": renderCache_2[0] || (renderCache_2[0] = input_18 => userOptions.value.nickname = input_18),
        type: "text",
        class: "form-input",
        placeholder: "请输入昵称",
        maxlength: "20"
      }, null, 512), [[vModelText, userOptions.value.nickname]])]), createElementVNode("div", formGroupProps_2, [renderCache_2[37] || (renderCache_2[37] = createElementVNode("label", {
        class: "form-label"
      }, "性别", -1)), createElementVNode("div", genderOptionsProps, [(openBlock(), createElementBlock(Fragment, null, renderList(list, listItem => createElementVNode("button", {
        key: listItem.value,
        class: normalizeClass(["gender-btn", {
          active: userOptions.value.gender === listItem.value
        }]),
        onClick: input_19 => userOptions.value.gender = listItem.value
      }, toDisplayString(listItem.label), 11, clickProps)), 64))])]), createElementVNode("div", formGroupProps_3, [renderCache_2[38] || (renderCache_2[38] = createElementVNode("label", {
        class: "form-label"
      }, "生日", -1)), withDirectives(createElementVNode("input", {
        "onUpdate:modelValue": renderCache_2[1] || (renderCache_2[1] = input_20 => userOptions.value.birthdate = input_20),
        type: "date",
        class: "form-input"
      }, null, 512), [[vModelText, userOptions.value.birthdate]])]), createElementVNode("div", formGroupProps_4, [renderCache_2[39] || (renderCache_2[39] = createElementVNode("label", {
        class: "form-label"
      }, "个性签名", -1)), withDirectives(createElementVNode("textarea", {
        "onUpdate:modelValue": renderCache_2[2] || (renderCache_2[2] = input_21 => userOptions.value.signature = input_21),
        class: "form-textarea",
        placeholder: "写点什么介绍自己...",
        maxlength: "100",
        rows: "3"
      }, null, 512), [[vModelText, userOptions.value.signature]])]), createElementVNode("div", formActionsProps, [createElementVNode("button", {
        class: "btn btn-outline",
        onClick: onClick_8,
        disabled: disabledFilter_2.value
      }, "取消", 8, disabledProps_2), createElementVNode("button", {
        class: "btn btn-primary",
        onClick: onClick_9,
        disabled: disabledFilter_2.value
      }, toDisplayString(disabledFilter_2.value ? "保存中..." : "保存"), 9, disabledProps_3)])])) : (openBlock(), createElementBlock("div", infoListProps, [createElementVNode("div", infoRowProps, [renderCache_2[32] || (renderCache_2[32] = createElementVNode("span", {
        class: "info-label"
      }, "昵称", -1)), createElementVNode("span", infoValueProps, toDisplayString(unref(useUserStore1).profile?.nickname || "未设置"), 1)]), createElementVNode("div", infoRowProps_2, [renderCache_2[33] || (renderCache_2[33] = createElementVNode("span", {
        class: "info-label"
      }, "性别", -1)), createElementVNode("span", infoValueProps_2, toDisplayString(computedState_2.value), 1)]), createElementVNode("div", infoRowProps_3, [renderCache_2[34] || (renderCache_2[34] = createElementVNode("span", {
        class: "info-label"
      }, "生日", -1)), createElementVNode("span", infoValueProps_3, toDisplayString(unref(useUserStore1).profile?.birthdate || "未设置"), 1)]), createElementVNode("div", infoRowProps_4, [renderCache_2[35] || (renderCache_2[35] = createElementVNode("span", {
        class: "info-label"
      }, "个性签名", -1)), createElementVNode("span", infoValueProps_4, toDisplayString(unref(useUserStore1).profile?.signature || "这个人很懒，什么都没写~"), 1)])]))])]), createElementVNode("section", sectionProps_2, [renderCache_2[48] || (renderCache_2[48] = createElementVNode("div", {
        class: "section-header"
      }, [createElementVNode("h2", {
        class: "section-title"
      }, "账号绑定")], -1)), createElementVNode("div", cardProps_2, [createElementVNode("div", bindingItemProps, [renderCache_2[41] || (renderCache_2[41] = createElementVNode("div", {
        class: "binding-icon campus"
      }, [createElementVNode("svg", {
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        "stroke-width": "2"
      }, [createElementVNode("path", {
        d: "M22 10v6M2 10l10-5 10 5-10 5z"
      }), createElementVNode("path", {
        d: "M6 12v5c3 3 9 3 12 0v-5"
      })])], -1)), createElementVNode("div", bindingInfoProps, [renderCache_2[40] || (renderCache_2[40] = createElementVNode("h4", {
        class: "binding-title"
      }, "校园网账号", -1)), unref(useUserStore1).campusBinding?.isBound ? (openBlock(), createElementBlock("p", bindingDescProps, [createTextVNode(" 已绑定 · " + toDisplayString(unref(useUserStore1).campusBinding?.name) + " ", 1), unref(useUserStore1).campusBinding?.classAlias ? (openBlock(), createElementBlock("span", bindingDetailProps, toDisplayString(unref(useUserStore1).campusBinding?.classAlias), 1)) : createCommentVNode("", !0)])) : (openBlock(), createElementBlock("p", bindingDescProps_2, "未绑定")), unref(useUserStore1).campusBinding?.isBound && unref(useUserStore1).campusBinding?.isClassInfoExpired ? (openBlock(), createElementBlock("p", bindingExpiredHintProps, " 需要更新 · 请重新绑定以更新高二分班信息 ")) : createCommentVNode("", !0)]), createElementVNode("div", bindingActionsProps, [unref(useUserStore1).campusBinding?.isBound ? (openBlock(), createElementBlock(Fragment, {
        key: 1
      }, [unref(useUserStore1).campusBinding?.isClassInfoExpired ? (openBlock(), createElementBlock("button", {
        key: 0,
        class: "binding-btn update",
        onClick: renderCache_2[4] || (renderCache_2[4] = input_22 => helperFn21(!0))
      }, " 更新 ")) : createCommentVNode("", !0), createElementVNode("button", {
        class: "binding-btn unbind",
        onClick: renderCache_2[5] || (renderCache_2[5] = input_23 => helperFn31("campus"))
      }, " 解绑 ")], 64)) : (openBlock(), createElementBlock("button", {
        key: 0,
        class: "binding-btn",
        onClick: renderCache_2[3] || (renderCache_2[3] = input_24 => helperFn21(!1))
      }, " 绑定 "))])]), renderCache_2[46] || (renderCache_2[46] = createElementVNode("div", {
        class: "binding-divider"
      }, null, -1)), createElementVNode("div", bindingItemProps_2, [renderCache_2[43] || (renderCache_2[43] = createElementVNode("div", {
        class: "binding-icon qq"
      }, [createElementVNode("svg", {
        viewBox: "0 0 24 24",
        fill: "currentColor"
      }, [createElementVNode("path", {
        d: "M12.003 2c-2.265 0-6.29 1.364-6.29 7.325v1.195S3.55 14.96 3.55 17.474c0 .665.17 1.025.281 1.025.114 0 .902-.484 1.748-2.072 0 0-.18 2.197 1.904 3.967 0 0-1.77.495-1.77 1.182 0 .686 4.078.43 6.29 0 2.239.425 6.287.687 6.287 0 0-.688-1.768-1.182-1.768-1.182 2.085-1.77 1.905-3.967 1.905-3.967.845 1.588 1.634 2.072 1.746 2.072.111 0 .283-.36.283-1.025 0-2.514-2.166-6.954-2.166-6.954V9.325C18.29 3.364 14.268 2 12.003 2z"
      })])], -1)), createElementVNode("div", bindingInfoProps_2, [renderCache_2[42] || (renderCache_2[42] = createElementVNode("h4", {
        class: "binding-title"
      }, "QQ 账号", -1)), unref(useUserStore1).qqBinding?.isBound ? (openBlock(), createElementBlock("p", bindingDescProps_3, " 已绑定 · " + toDisplayString(unref(useUserStore1).qqBinding?.nickname), 1)) : (openBlock(), createElementBlock("p", bindingDescProps_4, "未绑定"))]), unref(useUserStore1).qqBinding?.isBound ? (openBlock(), createElementBlock("button", {
        key: 1,
        class: "binding-btn unbind",
        onClick: renderCache_2[6] || (renderCache_2[6] = input_25 => helperFn31("qq"))
      }, " 解绑 ")) : (openBlock(), createElementBlock("button", {
        key: 0,
        class: "binding-btn",
        onClick: onClick_12
      }, " 绑定 "))]), renderCache_2[47] || (renderCache_2[47] = createElementVNode("div", {
        class: "binding-divider"
      }, null, -1)), createElementVNode("div", bindingItemProps_3, [renderCache_2[45] || (renderCache_2[45] = createElementVNode("div", {
        class: "binding-icon phone"
      }, [createElementVNode("svg", {
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        "stroke-width": "2"
      }, [createElementVNode("rect", {
        x: "5",
        y: "2",
        width: "14",
        height: "20",
        rx: "2",
        ry: "2"
      }), createElementVNode("line", {
        x1: "12",
        y1: "18",
        x2: "12.01",
        y2: "18"
      })])], -1)), createElementVNode("div", bindingInfoProps_3, [renderCache_2[44] || (renderCache_2[44] = createElementVNode("h4", {
        class: "binding-title"
      }, "手机号", -1)), unref(useUserStore1).phoneBinding?.bound ? (openBlock(), createElementBlock("p", bindingDescProps_5, " 已绑定 · " + toDisplayString(unref(useUserStore1).phoneBinding?.phoneNumber), 1)) : (openBlock(), createElementBlock("p", bindingDescProps_6, "未绑定"))]), unref(useUserStore1).phoneBinding?.bound ? (openBlock(), createElementBlock("button", {
        key: 1,
        class: "binding-btn unbind",
        onClick: renderCache_2[7] || (renderCache_2[7] = input_26 => helperFn31("phone"))
      }, " 解绑 ")) : (openBlock(), createElementBlock("button", {
        key: 0,
        class: "binding-btn",
        onClick: onClick_13
      }, " 绑定 "))])])]), createElementVNode("section", {
        class: "section"
      }, [renderCache_2[50] || (renderCache_2[50] = createElementVNode("div", {
        class: "section-header"
      }, [createElementVNode("h2", {
        class: "section-title"
      }, "安全设置")], -1)), createElementVNode("div", {
        class: "card"
      }, [createElementVNode("button", {
        class: "action-item",
        onClick: onClick_18
      }, [...(renderCache_2[49] || (renderCache_2[49] = [createStaticVNode('<div class="action-icon" data-v-dcc3a731><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" data-v-dcc3a731><rect x="3" y="11" width="18" height="11" rx="2" ry="2" data-v-dcc3a731></rect><path d="M7 11V7a5 5 0 0 1 10 0v4" data-v-dcc3a731></path></svg></div><div class="action-content" data-v-dcc3a731><span class="action-title" data-v-dcc3a731>修改密码</span><span class="action-desc" data-v-dcc3a731>定期更换密码保障账号安全</span></div><svg class="action-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" data-v-dcc3a731><polyline points="9 18 15 12 9 6" data-v-dcc3a731></polyline></svg>', 3)]))])])]), createElementVNode("section", sectionProps_3, [renderCache_2[60] || (renderCache_2[60] = createElementVNode("div", {
        class: "section-header"
      }, [createElementVNode("h2", {
        class: "section-title"
      }, "隐私设置")], -1)), createElementVNode("div", cardProps_3, [isNumValue_23.value ? (openBlock(), createElementBlock("div", privacyLoadingProps, [...(renderCache_2[51] || (renderCache_2[51] = [createElementVNode("div", {
        class: "loading-spinner small"
      }, null, -1), createElementVNode("span", null, "加载中...", -1)]))])) : (openBlock(), createElementBlock(Fragment, {
        key: 1
      }, [createElementVNode("div", privacyItemProps, [renderCache_2[53] || (renderCache_2[53] = createStaticVNode('<div class="privacy-icon" data-v-dcc3a731><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" data-v-dcc3a731><path d="M22 10v6M2 10l10-5 10 5-10 5z" data-v-dcc3a731></path><path d="M6 12v5c3 3 9 3 12 0v-5" data-v-dcc3a731></path></svg></div><div class="privacy-info" data-v-dcc3a731><h4 class="privacy-title" data-v-dcc3a731>公开校园网绑定信息</h4><p class="privacy-desc" data-v-dcc3a731>允许他人查看您的班级、姓名等信息</p></div>', 2)), createElementVNode("button", {
        class: normalizeClass(["toggle-switch", {
          active: showCampusBindingOptions.value.showCampusBinding,
          loading: refVal32.value === "showCampusBinding"
        }]),
        disabled: refVal32.value !== null,
        onClick: renderCache_2[8] || (renderCache_2[8] = input_27 => loadData_2("showCampusBinding"))
      }, [...(renderCache_2[52] || (renderCache_2[52] = [createElementVNode("span", {
        class: "toggle-slider"
      }, null, -1)]))], 10, disabledProps_4)]), renderCache_2[58] || (renderCache_2[58] = createElementVNode("div", {
        class: "privacy-divider"
      }, null, -1)), createElementVNode("div", privacyItemProps_2, [renderCache_2[55] || (renderCache_2[55] = createStaticVNode('<div class="privacy-icon" data-v-dcc3a731><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" data-v-dcc3a731><line x1="18" y1="20" x2="18" y2="10" data-v-dcc3a731></line><line x1="12" y1="20" x2="12" y2="4" data-v-dcc3a731></line><line x1="6" y1="20" x2="6" y2="14" data-v-dcc3a731></line></svg></div><div class="privacy-info" data-v-dcc3a731><h4 class="privacy-title" data-v-dcc3a731>公开统计数据</h4><p class="privacy-desc" data-v-dcc3a731>允许他人查看您的评分数、评论数、获赞数</p></div>', 2)), createElementVNode("button", {
        class: normalizeClass(["toggle-switch", {
          active: showCampusBindingOptions.value.showStatistics,
          loading: refVal32.value === "showStatistics"
        }]),
        disabled: refVal32.value !== null,
        onClick: renderCache_2[9] || (renderCache_2[9] = input_28 => loadData_2("showStatistics"))
      }, [...(renderCache_2[54] || (renderCache_2[54] = [createElementVNode("span", {
        class: "toggle-slider"
      }, null, -1)]))], 10, disabledProps_5)]), renderCache_2[59] || (renderCache_2[59] = createElementVNode("div", {
        class: "privacy-divider"
      }, null, -1)), createElementVNode("div", privacyItemProps_3, [renderCache_2[57] || (renderCache_2[57] = createStaticVNode('<div class="privacy-icon" data-v-dcc3a731><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" data-v-dcc3a731><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" data-v-dcc3a731></polygon></svg></div><div class="privacy-info" data-v-dcc3a731><h4 class="privacy-title" data-v-dcc3a731>公开贡献数</h4><p class="privacy-desc" data-v-dcc3a731>允许他人查看您的贡献数量</p></div>', 2)), createElementVNode("button", {
        class: normalizeClass(["toggle-switch", {
          active: showCampusBindingOptions.value.showContributions,
          loading: refVal32.value === "showContributions"
        }]),
        disabled: refVal32.value !== null,
        onClick: renderCache_2[10] || (renderCache_2[10] = input_29 => loadData_2("showContributions"))
      }, [...(renderCache_2[56] || (renderCache_2[56] = [createElementVNode("span", {
        class: "toggle-slider"
      }, null, -1)]))], 10, disabledProps_6)])], 64))])])]), renderCache_2[61] || (renderCache_2[61] = createElementVNode("div", {
        class: "bottom-spacer"
      }, null, -1))], 64))])]), createVNode(PageFooter), createVNode(Transition, {
        name: "modal-fade"
      }, {
        default: withCtx(() => [isNumValue_7.value ? (openBlock(), createElementBlock("div", {
          key: 0,
          class: "modal-overlay",
          onClick: onClick_17
        }, [createVNode(Transition, {
          name: "modal-scale"
        }, {
          default: withCtx(() => [isNumValue_7.value ? (openBlock(), createElementBlock("div", {
            key: 0,
            class: "modal-content",
            onClick: renderCache_2[11] || (renderCache_2[11] = withModifiers(() => {}, ["stop"]))
          }, [renderCache_2[62] || (renderCache_2[62] = createElementVNode("h3", {
            class: "modal-title"
          }, "确认解绑", -1)), createElementVNode("p", modalMessageProps, " 确定要解绑" + toDisplayString(refVal6.value === "campus" ? "校园网" : refVal6.value === "qq" ? "QQ" : "手机号") + "吗？ ", 1), createElementVNode("div", modalActionsProps, [createElementVNode("button", {
            class: "modal-btn cancel",
            onClick: onClick_17,
            disabled: disabledFilter_3.value
          }, "取消", 8, disabledProps_7), createElementVNode("button", {
            class: "modal-btn confirm",
            onClick: onClick_16,
            disabled: disabledFilter_3.value
          }, toDisplayString(disabledFilter_3.value ? "解绑中..." : "确定"), 9, disabledProps_8)])])) : createCommentVNode("", !0)]),
          _: 1
        })])) : createCommentVNode("", !0)]),
        _: 1
      }), createVNode(Transition, {
        name: "drawer-fade"
      }, {
        default: withCtx(() => [isNumValue_12.value ? (openBlock(), createElementBlock("div", {
          key: 0,
          class: "drawer-overlay",
          onClick: onClick_10
        }, [createVNode(Transition, {
          name: "drawer-slide"
        }, {
          default: withCtx(() => [isNumValue_12.value ? (openBlock(), createElementBlock("div", {
            key: 0,
            class: "drawer-content",
            onClick: renderCache_2[15] || (renderCache_2[15] = withModifiers(() => {}, ["stop"]))
          }, [createElementVNode("div", drawerHeaderProps, [createElementVNode("h3", drawerTitleProps, toDisplayString(isNumValue_13.value ? "更新校园网账号" : "绑定校园网账号"), 1), createElementVNode("button", {
            class: "drawer-close",
            onClick: onClick_10
          }, [...(renderCache_2[63] || (renderCache_2[63] = [createElementVNode("svg", {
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
          })], -1)]))])]), isNumValue_13.value ? (openBlock(), createElementBlock("div", rebindHintProps, " 请输入校园网账号密码以更新您的高二分班信息 ")) : createCommentVNode("", !0), message_3.value ? (openBlock(), createElementBlock("div", bindErrorProps, toDisplayString(message_3.value), 1)) : createCommentVNode("", !0), createElementVNode("form", {
            class: "bind-form",
            onSubmit: withModifiers(helperFn25, ["prevent"])
          }, [createElementVNode("div", bindFormGroupProps, [renderCache_2[64] || (renderCache_2[64] = createElementVNode("label", {
            class: "bind-form-label"
          }, "学号", -1)), withDirectives(createElementVNode("input", {
            "onUpdate:modelValue": renderCache_2[12] || (renderCache_2[12] = input_30 => studentIdOptions.value.studentId = input_30),
            type: "text",
            class: "bind-form-input",
            placeholder: "请输入学号",
            disabled: disabledFilter_5.value
          }, null, 8, disabledProps_9), [[vModelText, studentIdOptions.value.studentId]])]), createElementVNode("div", bindFormGroupProps_2, [renderCache_2[65] || (renderCache_2[65] = createElementVNode("label", {
            class: "bind-form-label"
          }, "校园网密码", -1)), withDirectives(createElementVNode("input", {
            "onUpdate:modelValue": renderCache_2[13] || (renderCache_2[13] = input_31 => studentIdOptions.value.password = input_31),
            type: "password",
            class: "bind-form-input",
            placeholder: "请输入校园网密码",
            disabled: disabledFilter_5.value
          }, null, 8, disabledProps_10), [[vModelText, studentIdOptions.value.password]])]), createElementVNode("div", bindFormGroupProps_3, [renderCache_2[66] || (renderCache_2[66] = createElementVNode("label", {
            class: "bind-form-label"
          }, "验证码", -1)), createElementVNode("div", captchaRowProps, [withDirectives(createElementVNode("input", {
            "onUpdate:modelValue": renderCache_2[14] || (renderCache_2[14] = input_32 => studentIdOptions.value.captchaCode = input_32),
            type: "text",
            class: "bind-form-input captcha-input",
            placeholder: "请输入验证码",
            disabled: disabledFilter_5.value
          }, null, 8, disabledProps_11), [[vModelText, studentIdOptions.value.captchaCode]]), createElementVNode("div", {
            class: normalizeClass(["captcha-image", {
              "is-loading": isNumValue_14.value
            }]),
            onClick: onClick_11
          }, [captchaImage_2.value && !isNumValue_14.value ? (openBlock(), createElementBlock("img", {
            key: 0,
            src: captchaImage_2.value,
            alt: "验证码"
          }, null, 8, srcProps_3)) : isNumValue_14.value ? (openBlock(), createElementBlock("span", captchaLoadingProps, "加载中")) : (openBlock(), createElementBlock("span", captchaPlaceholderProps, "点击获取"))], 2)])]), createElementVNode("button", {
            type: "submit",
            class: "bind-submit-btn",
            disabled: disabledFilter_5.value
          }, toDisplayString(disabledFilter_5.value ? isNumValue_13.value ? "更新中..." : "绑定中..." : isNumValue_13.value ? "更新" : "绑定"), 9, disabledProps_12)], 32)])) : createCommentVNode("", !0)]),
          _: 1
        })])) : createCommentVNode("", !0)]),
        _: 1
      }), createVNode(Transition, {
        name: "drawer-fade"
      }, {
        default: withCtx(() => [isNumValue_16.value ? (openBlock(), createElementBlock("div", {
          key: 0,
          class: "drawer-overlay",
          onClick: onClick_19
        }, [createVNode(Transition, {
          name: "drawer-slide"
        }, {
          default: withCtx(() => [isNumValue_16.value ? (openBlock(), createElementBlock("div", {
            key: 0,
            class: "drawer-content",
            onClick: renderCache_2[22] || (renderCache_2[22] = withModifiers(() => {}, ["stop"]))
          }, [createElementVNode("div", drawerHeaderProps_2, [renderCache_2[68] || (renderCache_2[68] = createElementVNode("h3", {
            class: "drawer-title"
          }, "修改密码", -1)), createElementVNode("button", {
            class: "drawer-close",
            onClick: onClick_19,
            disabled: disabledFilter_6.value
          }, [...(renderCache_2[67] || (renderCache_2[67] = [createElementVNode("svg", {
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
          })], -1)]))], 8, disabledProps_13)]), isNumValue_19.value ? (openBlock(), createElementBlock("div", passwordLoadingProps, [...(renderCache_2[69] || (renderCache_2[69] = [createElementVNode("div", {
            class: "loading-spinner small"
          }, null, -1), createElementVNode("span", null, "加载中...", -1)]))])) : (openBlock(), createElementBlock(Fragment, {
            key: 1
          }, [message_4.value ? (openBlock(), createElementBlock("div", bindErrorProps_2, toDisplayString(message_4.value), 1)) : createCommentVNode("", !0), isNumValue_18.value ? createCommentVNode("", !0) : (openBlock(), createElementBlock("div", passwordHintProps, " 您的账号由QQ登录自动创建，尚未设置密码。设置密码后可使用用户名密码登录。 ")), createElementVNode("form", {
            class: "bind-form",
            onSubmit: withModifiers(loadData_3, ["prevent"])
          }, [isNumValue_18.value ? (openBlock(), createElementBlock("div", bindFormGroupProps_4, [renderCache_2[72] || (renderCache_2[72] = createElementVNode("label", {
            class: "bind-form-label"
          }, "旧密码", -1)), createElementVNode("div", passwordInputWrapperProps, [withDirectives(createElementVNode("input", {
            "onUpdate:modelValue": renderCache_2[16] || (renderCache_2[16] = input_33 => oldPasswordOptions.value.oldPassword = input_33),
            type: isNumValue_20.value ? "text" : "password",
            class: "bind-form-input",
            placeholder: "请输入旧密码",
            disabled: disabledFilter_6.value
          }, null, 8, typedisabledProps), [[directiveHooks, oldPasswordOptions.value.oldPassword]]), createElementVNode("button", {
            type: "button",
            class: "password-toggle",
            onClick: renderCache_2[17] || (renderCache_2[17] = input_34 => isNumValue_20.value = !isNumValue_20.value),
            tabindex: "-1"
          }, [isNumValue_20.value ? (openBlock(), createElementBlock("svg", staticProps0, [...(renderCache_2[70] || (renderCache_2[70] = [createElementVNode("path", {
            d: "M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"
          }, null, -1), createElementVNode("line", {
            x1: "1",
            y1: "1",
            x2: "23",
            y2: "23"
          }, null, -1)]))])) : (openBlock(), createElementBlock("svg", staticProps1, [...(renderCache_2[71] || (renderCache_2[71] = [createElementVNode("path", {
            d: "M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"
          }, null, -1), createElementVNode("circle", {
            cx: "12",
            cy: "12",
            r: "3"
          }, null, -1)]))]))])])])) : createCommentVNode("", !0), createElementVNode("div", bindFormGroupProps_5, [renderCache_2[75] || (renderCache_2[75] = createElementVNode("label", {
            class: "bind-form-label"
          }, "新密码", -1)), createElementVNode("div", passwordInputWrapperProps_2, [withDirectives(createElementVNode("input", {
            "onUpdate:modelValue": renderCache_2[18] || (renderCache_2[18] = input_35 => oldPasswordOptions.value.newPassword = input_35),
            type: isNumValue_21.value ? "text" : "password",
            class: "bind-form-input",
            placeholder: "6-32位密码",
            disabled: disabledFilter_6.value
          }, null, 8, typedisabledProps_2), [[directiveHooks, oldPasswordOptions.value.newPassword]]), createElementVNode("button", {
            type: "button",
            class: "password-toggle",
            onClick: renderCache_2[19] || (renderCache_2[19] = input_36 => isNumValue_21.value = !isNumValue_21.value),
            tabindex: "-1"
          }, [isNumValue_21.value ? (openBlock(), createElementBlock("svg", staticProps0_2, [...(renderCache_2[73] || (renderCache_2[73] = [createElementVNode("path", {
            d: "M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"
          }, null, -1), createElementVNode("line", {
            x1: "1",
            y1: "1",
            x2: "23",
            y2: "23"
          }, null, -1)]))])) : (openBlock(), createElementBlock("svg", staticProps1_2, [...(renderCache_2[74] || (renderCache_2[74] = [createElementVNode("path", {
            d: "M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"
          }, null, -1), createElementVNode("circle", {
            cx: "12",
            cy: "12",
            r: "3"
          }, null, -1)]))]))])])]), createElementVNode("div", bindFormGroupProps_6, [renderCache_2[78] || (renderCache_2[78] = createElementVNode("label", {
            class: "bind-form-label"
          }, "确认新密码", -1)), createElementVNode("div", passwordInputWrapperProps_3, [withDirectives(createElementVNode("input", {
            "onUpdate:modelValue": renderCache_2[20] || (renderCache_2[20] = input_37 => oldPasswordOptions.value.confirmPassword = input_37),
            type: isNumValue_22.value ? "text" : "password",
            class: "bind-form-input",
            placeholder: "再次输入新密码",
            disabled: disabledFilter_6.value
          }, null, 8, typedisabledProps_3), [[directiveHooks, oldPasswordOptions.value.confirmPassword]]), createElementVNode("button", {
            type: "button",
            class: "password-toggle",
            onClick: renderCache_2[21] || (renderCache_2[21] = input_38 => isNumValue_22.value = !isNumValue_22.value),
            tabindex: "-1"
          }, [isNumValue_22.value ? (openBlock(), createElementBlock("svg", staticProps0_3, [...(renderCache_2[76] || (renderCache_2[76] = [createElementVNode("path", {
            d: "M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"
          }, null, -1), createElementVNode("line", {
            x1: "1",
            y1: "1",
            x2: "23",
            y2: "23"
          }, null, -1)]))])) : (openBlock(), createElementBlock("svg", staticProps1_3, [...(renderCache_2[77] || (renderCache_2[77] = [createElementVNode("path", {
            d: "M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"
          }, null, -1), createElementVNode("circle", {
            cx: "12",
            cy: "12",
            r: "3"
          }, null, -1)]))]))])])]), createElementVNode("button", {
            type: "submit",
            class: "bind-submit-btn",
            disabled: disabledFilter_6.value
          }, toDisplayString(disabledFilter_6.value ? "提交中..." : "确认修改"), 9, disabledProps_14)], 32)], 64))])) : createCommentVNode("", !0)]),
          _: 1
        })])) : createCommentVNode("", !0)]),
        _: 1
      }), createVNode(Transition, {
        name: "drawer-fade"
      }, {
        default: withCtx(() => [isNumValue_9.value ? (openBlock(), createElementBlock("div", {
          key: 0,
          class: "drawer-overlay",
          onClick: onClick_14
        }, [createVNode(Transition, {
          name: "drawer-slide"
        }, {
          default: withCtx(() => [isNumValue_9.value ? (openBlock(), createElementBlock("div", {
            key: 0,
            class: "drawer-content",
            onClick: renderCache_2[25] || (renderCache_2[25] = withModifiers(() => {}, ["stop"]))
          }, [createElementVNode("div", drawerHeaderProps_3, [renderCache_2[80] || (renderCache_2[80] = createElementVNode("h3", {
            class: "drawer-title"
          }, "绑定手机号", -1)), createElementVNode("button", {
            class: "drawer-close",
            onClick: onClick_14,
            disabled: disabledFilter_4.value
          }, [...(renderCache_2[79] || (renderCache_2[79] = [createElementVNode("svg", {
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
          })], -1)]))], 8, disabledProps_15)]), message_2.value ? (openBlock(), createElementBlock("div", bindErrorProps_3, toDisplayString(message_2.value), 1)) : createCommentVNode("", !0), createElementVNode("form", {
            class: "bind-form",
            onSubmit: withModifiers(helperFn30, ["prevent"])
          }, [createElementVNode("div", bindFormGroupProps_7, [renderCache_2[81] || (renderCache_2[81] = createElementVNode("label", {
            class: "bind-form-label"
          }, "手机号", -1)), withDirectives(createElementVNode("input", {
            "onUpdate:modelValue": renderCache_2[23] || (renderCache_2[23] = input_39 => phoneNumberOptions.value.phoneNumber = input_39),
            type: "tel",
            class: "bind-form-input",
            placeholder: "请输入手机号",
            maxlength: "11",
            disabled: disabledFilter_4.value
          }, null, 8, disabledProps_16), [[vModelText, phoneNumberOptions.value.phoneNumber]])]), createElementVNode("div", bindFormGroupProps_8, [renderCache_2[82] || (renderCache_2[82] = createElementVNode("label", {
            class: "bind-form-label"
          }, "验证码", -1)), createElementVNode("div", smsCodeRowProps, [withDirectives(createElementVNode("input", {
            "onUpdate:modelValue": renderCache_2[24] || (renderCache_2[24] = input_40 => phoneNumberOptions.value.code = input_40),
            type: "text",
            class: "bind-form-input sms-code-input",
            placeholder: "6位验证码",
            maxlength: "6",
            disabled: disabledFilter_4.value
          }, null, 8, disabledProps_17), [[vModelText, phoneNumberOptions.value.code]]), createElementVNode("button", {
            type: "button",
            class: "sms-send-btn",
            disabled: disabledFilter_4.value || isNumValue_11.value || cooldownSeconds_2.value > 0,
            onClick: onClick_15
          }, toDisplayString(cooldownSeconds_2.value > 0 ? `${cooldownSeconds_2.value}s` : isNumValue_11.value ? "发送中" : "获取验证码"), 9, disabledProps_18)])]), createElementVNode("button", {
            type: "submit",
            class: "bind-submit-btn",
            disabled: disabledFilter_4.value
          }, toDisplayString(disabledFilter_4.value ? "绑定中..." : "绑定"), 9, disabledProps_19)], 32)])) : createCommentVNode("", !0)]),
          _: 1
        })])) : createCommentVNode("", !0)]),
        _: 1
      }), createVNode(ps, {
        show: showFilter.value,
        "current-avatar": computedState_3.value,
        onClose: renderCache_2[26] || (renderCache_2[26] = input_41 => showFilter.value = !1),
        onUploaded: onUploaded_2
      }, null, 8, ["show", "current-avatar"])]));
    }
  }),
  Ct = applyScopeId(gt, [["__scopeId", "data-v-dcc3a731"]]);

export { Ct }
export default Ct
</script>
