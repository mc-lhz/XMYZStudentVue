<script>
/**
 * QQBindPage —— 逆向还原组件
 * 来源 chunk: QQBindPage-CsLJxUxf.js
 * 路由: /auth/qq/bindOrRegister   name=qq-bindOrRegister   层级=2   需登录=否
 * 职责: QQ 绑定
 * 说明: 保留原编译后的 render 函数（真实 Vue3 运行时 API 调用）。
 *       转写为 template 风险极高且无法保证与原始 DOM/动画 100% 一致，
 *       故按还原规范保留 render 并标注；setup 业务逻辑为原产物逐句还原。
 */
/*!
 * 页面模块：QQ 绑定（QQBindPage）
 * 路由：/auth/qq/bindOrRegister   name=qq-bindOrRegister   层级=2   需登录=否
 * 功能：公开的「QQ 绑定」页面，承载该业务模块的视图与交互逻辑。
 * 来源：assets/QQBindPage-CsLJxUxf.js    站点：https://xmyzstudent.com/    日期：2026-07-21
 */
/* 导入：应用入口模块 —— Vue 运行时渲染辅助 / 全局状态(useUserStore) / 路由(useRouter) / Toast(useToast) 等 */
import { defineComponent, useUserStore, ref, cloneVNodeLoose, onMounted, useRoute, useRouter, createElementBlock, createElementVNode, createCommentVNode, toDisplayString, withDirectives, vModelText, useToast, openBlock, applyScopeId } from "@/shared/runtime";
/* 模板属性配置：qq-bind-page */
/* 模板属性配置：card */
/* 模板属性配置：qq-info */
/* 模板属性配置：qq-avatar-placeholder */
/* 模板属性配置：qq-nickname */
/* 模板属性配置：mode-choose */
/* 模板属性配置：button-group */
/* 模板属性配置：form-group */
/* 模板属性配置：form-group */
/* 模板属性配置：error-message */
/* 模板属性配置：button-group */
/* 模板属性配置：form-section */
/* 模板属性配置：form-group */
/* 模板属性配置：form-group */
const QQBindPageConfig = {
    class: "qq-bind-page"
  },
  QQBindPageConfig_2 = {
    class: "card"
  },
  QQBindPageConfig_3 = {
    class: "qq-info"
  },
  QQBindPageList = ["src"],
  QQBindPageConfig_4 = {
    key: 1,
    class: "qq-avatar-placeholder"
  },
  QQBindPageConfig_5 = {
    class: "qq-nickname"
  },
  QQBindPageConfig_6 = {
    key: 0,
    class: "mode-choose"
  },
  QQBindPageConfig_7 = {
    class: "button-group"
  },
  QQBindPageConfig_8 = {
    key: 1,
    class: "form-section"
  },
  QQBindPageConfig_9 = {
    class: "form-group"
  },
  QQBindPageList_2 = ["disabled"],
  QQBindPageConfig_10 = {
    class: "form-group"
  },
  QQBindPageList_3 = ["disabled"],
  QQBindPageConfig_11 = {
    key: 0,
    class: "error-message"
  },
  local_zb90 = {
    class: "button-group"
  },
  local_zb91 = ["disabled"],
  local_zb92 = ["disabled"],
  local_zb93 = {
    key: 2,
    class: "form-section"
  },
  local_zb94 = {
    class: "form-group"
  },
  local_zb95 = ["disabled"],
  local_zb96 = {
    class: "form-group"
  },
  local_zb97 = ["disabled"],
  errorMessageProps = {
    key: 0,
    class: "error-message"
  },
  buttonGroupProps = {
    class: "button-group"
  },
  disabledProps = ["disabled"],
  disabledProps_2 = ["disabled"],
  as = defineComponent({
    __name: "QQBindPage",
    setup(input) {
      const route = useRoute(),
        useRouter1 = useRouter(),
        useUserStore1 = useUserStore(),
        useToast1 = useToast(),
        refVal = ref("choose"),
        disabledFilter = ref(!1),
        message_2 = ref(""),
        cloneVNodeLooseResult = cloneVNodeLoose({
          openid: "",
          unionid: "",
          nickname: "",
          avatar: ""
        }),
        cloneVNodeLooseResult_2 = cloneVNodeLoose({
          username: "",
          password: ""
        }),
        cloneVNodeLooseResult_3 = cloneVNodeLoose({
          username: "",
          password: ""
        });
      onMounted(() => {
        const {
          openid: query,
          unionid: query_2,
          nickname: query_3,
          avatar: query_4
        } = route.query;
        if (!query) {
          useRouter1.push("/");
          return;
        }
        cloneVNodeLooseResult.openid = query, cloneVNodeLooseResult.unionid = query_2 || void 0, cloneVNodeLooseResult.nickname = query_3 || void 0, cloneVNodeLooseResult.avatar = query_4 || void 0;
      });
      async function onClick_2() {
        if (!cloneVNodeLooseResult_2.username || !cloneVNodeLooseResult_2.password) {
          message_2.value = "请填写用户名和密码";
          return;
        }
        disabledFilter.value = !0, message_2.value = "";
        try {
          const localValue_9 = await useUserStore1.qqBind(cloneVNodeLooseResult_2.username, cloneVNodeLooseResult_2.password, cloneVNodeLooseResult);
          if (localValue_9.code === 200) {
            useToast1.success("绑定成功");
            const localValue_10 = useUserStore1.consumeRedirectRoute();
            useRouter1.push(localValue_10 || "/");
          } else message_2.value = localValue_9.message || "绑定失败";
        } catch {
          message_2.value = "网络错误";
        } finally {
          disabledFilter.value = !1;
        }
      }
      async function onClick_3() {
        if (!cloneVNodeLooseResult_3.username || !cloneVNodeLooseResult_3.password) {
          message_2.value = "请填写用户名和密码";
          return;
        }
        if (cloneVNodeLooseResult_3.password.length < 6) {
          message_2.value = "密码至少 6 位";
          return;
        }
        if (!/^[a-zA-Z0-9_]+$/.test(cloneVNodeLooseResult_3.username)) {
          message_2.value = "用户名只能包含英文字母、数字和下划线";
          return;
        }
        disabledFilter.value = !0, message_2.value = "";
        try {
          const localValue_11 = await useUserStore1.qqRegister(cloneVNodeLooseResult_3.username, cloneVNodeLooseResult_3.password, cloneVNodeLooseResult);
          if (localValue_11.code === 200) {
            useToast1.success("注册成功");
            const localValue_12 = useUserStore1.consumeRedirectRoute();
            useRouter1.push(localValue_12 || "/");
          } else message_2.value = localValue_11.message || "注册失败";
        } catch {
          message_2.value = "网络错误";
        } finally {
          disabledFilter.value = !1;
        }
      }
      return /* 渲染函数：构建组件模板 DOM 结构 */(renderContext, renderCache) => (openBlock(), createElementBlock("div", QQBindPageConfig, [createElementVNode("div", QQBindPageConfig_2, [createElementVNode("div", QQBindPageConfig_3, [cloneVNodeLooseResult.avatar ? (openBlock(), createElementBlock("img", {
        key: 0,
        src: cloneVNodeLooseResult.avatar,
        alt: "头像",
        class: "qq-avatar"
      }, null, 8, QQBindPageList)) : (openBlock(), createElementBlock("div", QQBindPageConfig_4, "QQ")), createElementVNode("span", QQBindPageConfig_5, toDisplayString(cloneVNodeLooseResult.nickname || "QQ用户"), 1)]), refVal.value === "choose" ? (openBlock(), createElementBlock("div", QQBindPageConfig_6, [renderCache[8] || (renderCache[8] = createElementVNode("h2", null, "请选择操作", -1)), renderCache[9] || (renderCache[9] = createElementVNode("p", {
        class: "hint"
      }, "该 QQ 尚未绑定账号，请选择：", -1)), createElementVNode("div", QQBindPageConfig_7, [createElementVNode("button", {
        class: "btn btn-primary",
        onClick: renderCache[0] || (renderCache[0] = input_2 => refVal.value = "bind")
      }, " 绑定已有账号 "), createElementVNode("button", {
        class: "btn btn-secondary",
        onClick: renderCache[1] || (renderCache[1] = input_3 => refVal.value = "register")
      }, " 注册新账号 ")])])) : refVal.value === "bind" ? (openBlock(), createElementBlock("div", QQBindPageConfig_8, [renderCache[12] || (renderCache[12] = createElementVNode("h2", null, "绑定已有账号", -1)), createElementVNode("div", QQBindPageConfig_9, [renderCache[10] || (renderCache[10] = createElementVNode("label", null, "用户名", -1)), withDirectives(createElementVNode("input", {
        "onUpdate:modelValue": renderCache[2] || (renderCache[2] = input_4 => cloneVNodeLooseResult_2.username = input_4),
        type: "text",
        placeholder: "请输入用户名",
        disabled: disabledFilter.value
      }, null, 8, QQBindPageList_2), [[vModelText, cloneVNodeLooseResult_2.username]])]), createElementVNode("div", QQBindPageConfig_10, [renderCache[11] || (renderCache[11] = createElementVNode("label", null, "密码", -1)), withDirectives(createElementVNode("input", {
        "onUpdate:modelValue": renderCache[3] || (renderCache[3] = input_5 => cloneVNodeLooseResult_2.password = input_5),
        type: "password",
        placeholder: "请输入密码",
        disabled: disabledFilter.value
      }, null, 8, QQBindPageList_3), [[vModelText, cloneVNodeLooseResult_2.password]])]), message_2.value ? (openBlock(), createElementBlock("p", QQBindPageConfig_11, toDisplayString(message_2.value), 1)) : createCommentVNode("", !0), createElementVNode("div", local_zb90, [createElementVNode("button", {
        class: "btn btn-primary",
        disabled: disabledFilter.value,
        onClick: onClick_2
      }, toDisplayString(disabledFilter.value ? "绑定中..." : "确认绑定"), 9, local_zb91), createElementVNode("button", {
        class: "btn btn-text",
        disabled: disabledFilter.value,
        onClick: renderCache[4] || (renderCache[4] = input_6 => refVal.value = "choose")
      }, " 返回 ", 8, local_zb92)])])) : refVal.value === "register" ? (openBlock(), createElementBlock("div", local_zb93, [renderCache[15] || (renderCache[15] = createElementVNode("h2", null, "注册新账号", -1)), createElementVNode("div", local_zb94, [renderCache[13] || (renderCache[13] = createElementVNode("label", null, "用户名", -1)), withDirectives(createElementVNode("input", {
        "onUpdate:modelValue": renderCache[5] || (renderCache[5] = input_7 => cloneVNodeLooseResult_3.username = input_7),
        type: "text",
        placeholder: "英文字母、数字、下划线",
        disabled: disabledFilter.value
      }, null, 8, local_zb95), [[vModelText, cloneVNodeLooseResult_3.username]])]), createElementVNode("div", local_zb96, [renderCache[14] || (renderCache[14] = createElementVNode("label", null, "密码", -1)), withDirectives(createElementVNode("input", {
        "onUpdate:modelValue": renderCache[6] || (renderCache[6] = input_8 => cloneVNodeLooseResult_3.password = input_8),
        type: "password",
        placeholder: "至少 6 位",
        disabled: disabledFilter.value
      }, null, 8, local_zb97), [[vModelText, cloneVNodeLooseResult_3.password]])]), message_2.value ? (openBlock(), createElementBlock("p", errorMessageProps, toDisplayString(message_2.value), 1)) : createCommentVNode("", !0), createElementVNode("div", buttonGroupProps, [createElementVNode("button", {
        class: "btn btn-primary",
        disabled: disabledFilter.value,
        onClick: onClick_3
      }, toDisplayString(disabledFilter.value ? "注册中..." : "确认注册"), 9, disabledProps), createElementVNode("button", {
        class: "btn btn-text",
        disabled: disabledFilter.value,
        onClick: renderCache[7] || (renderCache[7] = input_9 => refVal.value = "choose")
      }, " 返回 ", 8, disabledProps_2)])])) : createCommentVNode("", !0)])]));
    }
  }),
  ds = applyScopeId(as, [["__scopeId", "data-v-3170ffc3"]]);

export { ds }
export default ds
</script>
