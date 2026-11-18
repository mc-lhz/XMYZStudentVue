/**
 * runtime —— 逆向桥接层
 * ---------------------------------------------------------------------------
 * 原 Vite 产物把所有 Vue 运行时 API 与项目工具打包进 index-DJrtCu9i.js，
 * 并以语义化别名导出（如 withScope=renderSlot, applyDirectives=computed）。
 * 各 page chunk 通过 `import { ... } from "@/shared/runtime"` 消费这些符号。
 * 本模块把这些符号重新映射到真实 vue / vue-router / pinia 与项目模块，
 * 使还原后的 .vue 组件可在标准 Vue 3 工具链下原样运行。
 *
 * 【确定映射】26 个符号 = Vue 公开 API（见分析报告）
 * 【推断映射】指令/withSlots 等 = Vue 内置 v-model/v-show 与 withCtx（有注释标注）
 */
export {
  createElementVNode, createElementBlock, createVNode, createBlock,
  createTextVNode, createCommentVNode, createStaticVNode as createVNodeWrapper,
  openBlock, Fragment, Teleport, Transition, TransitionGroup,
  toDisplayString, renderList, normalizeClass, normalizeStyle,
  withModifiers, withKeys, withDirectives,
  defineComponent, ref, reactive, computed, watch, provide,
  onMounted, onUnmounted, onBeforeUnmount, nextTick, unref, toValue,
  resolveComponent as resolveAsset, resolveDynamicComponent,
  renderSlot as withScope, withCtx as toDisplayValue,
  withCtx, cloneVNode, isRef, getCurrentInstance, createApp,
} from 'vue'

// withSlots：原产物中 displayName="Transition"，是 <Transition> 组件（用于路由转场）
export { Transition as withSlots } from 'vue'

/**
 * withScopeId：Vue 编译器的内部辅助，用于给组件打 __scopeId。
 * 原产物的 render 函数与 CSS 中已硬编码 data-v-xxxx，无需再次注入 scopeId；
 * 此处提供透传实现（仅透传组件本身）以保证编译产物可运行。
 */
export function withScopeId(component, scope) {
  if (!scope || !component) return component
  const target = component.__vccOpts || component
  for (const [key, value] of scope) target[key] = value
  return component
}

// applyDirectives：原产物 (val,val2)=>zz93(val,val2,ds)，zz93 即 computed
export { computed as applyDirectives } from 'vue'

import { withCtx as withSlotsImpl, h } from 'vue'

// resolveRaw / resolveList：组件/面包屑解析工具（推断：resolveRaw=resolveComponent 宽松版）
export function resolveRaw(name) {
  return name
}
export { getBreadcrumbList as resolveList } from '@/utils/breadcrumb'

// cloneIfRaw：原为 cloneVNode 的宽松封装
export function cloneIfRaw(vnode) {
  return vnode
}

// ---- 项目级模块重导出 ----
// 注意：原 bundle 把 useRoute() 导出别名命名为 "inject"（内部 zz586=zz125(Jo)）。
// 组件中 `inject()` 实际是取当前路由，故此处映射 inject -> useRoute。
export { useRoute as inject } from 'vue-router'
export { default as http, default as axiosLib } from '@/utils/http'
export { useRouter, useRoute } from 'vue-router'
export { default as router } from '@/router'
export { useUserStore } from '@/store/user'
export { useToast } from '@/composables/useToast'
export { useAppProvider as appProvider } from '@/composables/useAppProvider'

// ---- v-model / v-show 指令（原产物内置指令对象，映射到 vue 内置行为）----
// 【推断】这些是编译器内联的 v-model 指令实现，用 Vue 的公开指令语义重建
const noop = () => {}
export const vModelText = {
  created(el, bindings, vnode) {
    el.value = bindings.value ?? ''
    el.addEventListener('input', (e) => {
      const modifiers = bindings.modifiers || {}
      let value = e.target.value
      if (modifiers.trim) value = value.trim()
      if (modifiers.number && !Number.isNaN(parseFloat(value))) value = parseFloat(value)
      bindings.value = value
    })
  },
  mounted: noop, beforeUpdate: noop, unmounted: noop,
}
export const deepWatchOptions = { ...vModelText }
export const deepDirectiveOptions = { ...vModelText }
export const directiveCreated = { ...vModelText }
export const directiveHooks = { ...vModelText }
export const vModelDynamic = { ...vModelText }
export const modalShowDef = {
  // v-show 语义
  mounted(el, { value }) { el.style.display = value ? '' : 'none' },
  updated(el, { value }) { el.style.display = value ? '' : 'none' },
}
// directiveUm / directiveBum 实为 onUnmounted / onBeforeUnmount 生命周期钩子
export { onUnmounted as directiveUm, onBeforeUnmount as directiveBum } from 'vue'

// 用户中心 API（原 index 内联函数，已还原到 api/user 与 api/auth）
export * from '@/api/user'
export * from '@/api/auth'
export * from '@/api/banner'
// 兼容原 bundle 中 bindUserQq 这一别名（= user/bind-qq）
export { bindQQ as bindUserQq } from '@/api/user'

// 语义化正向导出（codemod 后消费方改用语义名；旧别名保留兼容）
export { renderSlot } from 'vue'
export { createStaticVNode } from 'vue'
export { resolveComponent } from 'vue'
export { withScopeId as applyScopeId }
export { resolveRaw as resolveComponentLoose }
export { cloneIfRaw as cloneVNodeLoose }
export { useAppProvider } from '@/composables/useAppProvider'
