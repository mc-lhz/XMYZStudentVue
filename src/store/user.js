/**
 * useUserStore —— 由 bundle 精确还原（index-DJrtCu9i.js 7645-7873）
 * defineStore("user", setup-store)：state 为 ref，computed 为权限/getter，其余为 actions。
 * localStorage 键名、过期判断、权限缓存优先策略均来自原产物。
 */
import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import * as authApi from '@/api/auth'
import * as userApi from '@/api/user'

const tOKENProps = {
  TOKEN: 'token', USER: 'user', EXPIRES: 'expiresAt',
  CAMPUS: 'campusInfo', PERMISSIONS: 'permissions', REDIRECT: 'loginRedirect',
}

export const useUserStore = defineStore('user', () => {
  // ---- state ----
  const token = ref(null)
  const user = ref(null)
  const expiresAt = ref(null)
  const campusInfo = ref(null)
  const profile = ref(null)
  const campusBinding = ref(null)
  const qqBinding = ref(null)
  const phoneBinding = ref(null)
  const permissions = ref([])
  const permissionsLoaded = ref(false)
  const showLoginModal = ref(false)
  const loginModalMessage = ref(null)
  const redirectRoute = ref(sessionStorage.getItem(tOKENProps.REDIRECT))

  // ---- getters ----
  const isLoggedIn = computed(() =>
    !!(token.value && expiresAt.value && Date.now() < expiresAt.value))
  const hasPermission = (code) => permissions.value.includes(code)
  const canManageTickets = computed(() => hasPermission('ticket.manage'))
  const canManageCampaigns = computed(() => hasPermission('campaign.manage'))
  const canManageRating = computed(() => hasPermission('rating.manage'))
  const canManageMessages = computed(() => hasPermission('message.manage'))
  const canManageUsers = computed(() => hasPermission('user.manage'))
  const canManageBanners = computed(() => hasPermission('banner.manage'))
  const canManageMuseum = computed(() => hasPermission('museum.manage'))
  const canManageDebate = computed(() => hasPermission('debate.manage'))
  const canManageTally = computed(() => hasPermission('tally.manage'))
  const canManageVoices = computed(() => hasPermission('voices.manage'))

  // ---- 持久化 ----
  function clearStorage() {
    Object.values(tOKENProps).forEach((k) => {
      localStorage.removeItem(k)
    })
    localStorage.removeItem('vx-identity')
  }
  function persist() {
    if (token.value) localStorage.setItem(tOKENProps.TOKEN, token.value)
    if (user.value) localStorage.setItem(tOKENProps.USER, JSON.stringify(user.value))
    if (expiresAt.value) localStorage.setItem(tOKENProps.EXPIRES, String(expiresAt.value))
    if (campusInfo.value) localStorage.setItem(tOKENProps.CAMPUS, JSON.stringify(campusInfo.value))
    if (permissions.value.length > 0)
      localStorage.setItem(tOKENProps.PERMISSIONS, JSON.stringify(permissions.value))
  }
  function applyAuth(data) {
    token.value = data.token
    user.value = data.user
    expiresAt.value = data.expiresAt * 1000
    campusInfo.value = data.campusInfo ?? null
    persist()
    fetchPermissions()
  }
  function restoreSession() {
    const t = localStorage.getItem(tOKENProps.TOKEN)
    const u = localStorage.getItem(tOKENProps.USER)
    const e = localStorage.getItem(tOKENProps.EXPIRES)
    const c = localStorage.getItem(tOKENProps.CAMPUS)
    const p = localStorage.getItem(tOKENProps.PERMISSIONS)
    if (t && u && e) {
      const exp = Number(e)
      if (Date.now() < exp) {
        token.value = t
        user.value = JSON.parse(u)
        expiresAt.value = exp
        if (c) campusInfo.value = JSON.parse(c)
        if (p) { permissions.value = JSON.parse(p); permissionsLoaded.value = true }
        else fetchPermissions()
      } else logout()
    }
  }

  // ---- actions: 登录认证 ----
  async function login(username, password) {
    const res = await authApi.login(username, password)
    if (res.data.code === 200) applyAuth(res.data.data)
    return res.data
  }
  async function register(username, password) {
    const res = await authApi.register(username, password)
    if (res.data.code === 200) applyAuth(res.data.data)
    return res.data
  }
  async function loginByCampus(account, pwd, captcha, jsessionId) {
    const res = await authApi.loginByCampus(account, pwd, captcha, jsessionId)
    if (res.data.code === 200) applyAuth(res.data.data)
    return res.data
  }
  async function qqLogin(code, state) {
    const res = await authApi.qqLogin(code, state)
    if (res.data.code === 200 && 'token' in res.data.data) applyAuth(res.data.data)
    return res.data
  }
  async function qqBind(username, password, qqData) {
    const res = await authApi.qqBind(username, password, qqData)
    if (res.data.code === 200) applyAuth(res.data.data)
    return res.data
  }
  async function qqRegister(username, password, qqData) {
    const res = await authApi.qqRegister(username, password, qqData)
    if (res.data.code === 200) applyAuth(res.data.data)
    return res.data
  }
  async function smsLogin(phone, code) {
    const res = await userApi.smsLogin(phone, code)
    if (res.data.code === 200) applyAuth(res.data.data)
    return res.data
  }
  function logout() {
    token.value = user.value = expiresAt.value = campusInfo.value = null
    profile.value = campusBinding.value = qqBinding.value = phoneBinding.value = null
    permissions.value = []
    permissionsLoaded.value = false
    clearStorage()
  }

  // ---- actions: 权限 / 资料 ----
  async function fetchPermissions() {
    if (permissionsLoaded.value || !token.value) return
    try {
      const res = await authApi.fetchMyPermissions()
      if (res.data.code === 200) {
        permissions.value = res.data.data.permissions
        permissionsLoaded.value = true
        localStorage.setItem(tOKENProps.PERMISSIONS, JSON.stringify(permissions.value))
      }
    } catch (e) { console.error('Failed to fetch permissions:', e) }
  }
  async function fetchProfile() {
    const res = await authApi.fetchProfile()
    if (res.data.code === 200) profile.value = res.data.data
    return res.data
  }
  async function updateProfile(data) {
    const res = await userApi.updateProfile(data)
    if (res.data.code === 200) {
      profile.value = res.data.data
      if (user.value) {
        if (data.nickname !== undefined) user.value.nickname = data.nickname
        if (data.gender !== undefined) user.value.gender = data.gender
        if (data.signature !== undefined) user.value.signature = data.signature
        if (data.birthdate !== undefined) user.value.birthdate = data.birthdate
        persist()
      }
    }
    return res.data
  }

  // ---- actions: 校园绑定 ----
  async function fetchCampusBinding() {
    const res = await userApi.getCampusBinding()
    if (res.data.code === 200) campusBinding.value = res.data.data
    return res.data
  }
  async function bindCampus(account, pwd, captcha, jsessionId) {
    const res = await userApi.bindCampus({ campusAccount: account, campusPassword: pwd, captchaCode: captcha, jsessionId })
    if (res.data.code === 200) campusBinding.value = res.data.data
    return res.data
  }
  async function rebindCampus(account, pwd, captcha, jsessionId) {
    const res = await userApi.rebindCampus({ campusAccount: account, campusPassword: pwd, captchaCode: captcha, jsessionId })
    if (res.data.code === 200) campusBinding.value = res.data.data
    return res.data
  }
  async function unbindCampus() {
    const res = await userApi.unbindCampus()
    if (res.data.code === 200) { campusBinding.value = { isBound: false }; campusInfo.value = null; persist() }
    return res.data
  }
  // ---- actions: QQ 绑定 ----
  async function fetchQQBinding() {
    const res = await userApi.getQQBinding()
    if (res.data.code === 200) qqBinding.value = res.data.data
    return res.data
  }
  async function getQQBindAuthorizeUrl() {
    const res = await userApi.getQQBindAuthorizeUrl()
    if (res.data.code === 200) qqBinding.value = res.data.data
    return res.data
  }
  async function bindQQ(data) {
    const res = await userApi.bindQQ(data)
    if (res.data.code === 200) qqBinding.value = res.data.data
    return res.data
  }
  async function unbindQQ() {
    const res = await userApi.unbindQQ()
    if (res.data.code === 200) qqBinding.value = { isBound: false }
    return res.data
  }
  // ---- actions: 手机绑定 ----
  async function fetchPhoneBinding() {
    const res = await userApi.getPhoneBinding()
    if (res.data.code === 200) phoneBinding.value = res.data.data
    return res.data
  }
  async function bindPhone(phone, code) {
    const res = await userApi.bindPhone(phone, code)
    if (res.data.code === 200) await fetchPhoneBinding()
    return res.data
  }
  async function unbindPhone() {
    const res = await userApi.unbindPhone()
    if (res.data.code === 200) phoneBinding.value = { bound: false }
    return res.data
  }

  // ---- actions: 登录弹窗 / 重定向 ----
  function openLoginModal(message) { loginModalMessage.value = message ?? null; showLoginModal.value = true }
  function closeLoginModal() { showLoginModal.value = false; loginModalMessage.value = null }
  function setRedirectRoute(route) {
    redirectRoute.value = route
    if (route) sessionStorage.setItem(tOKENProps.REDIRECT, route)
    else sessionStorage.removeItem(tOKENProps.REDIRECT)
  }
  function consumeRedirectRoute() {
    const r = redirectRoute.value
    redirectRoute.value = null
    sessionStorage.removeItem(tOKENProps.REDIRECT)
    return r
  }

  return {
    token, user, expiresAt, campusInfo, profile, campusBinding, qqBinding, phoneBinding,
    permissions, permissionsLoaded, showLoginModal, loginModalMessage, redirectRoute,
    isLoggedIn, hasPermission, canManageTickets, canManageCampaigns, canManageRating,
    canManageMessages, canManageUsers, canManageBanners, canManageMuseum, canManageDebate,
    canManageTally, canManageVoices,
    restoreSession, login, register, loginByCampus, qqLogin, qqBind, qqRegister, smsLogin, logout,
    fetchPermissions, fetchProfile, updateProfile, fetchCampusBinding, bindCampus, rebindCampus,
    unbindCampus, fetchQQBinding, getQQBindAuthorizeUrl, bindQQ, unbindQQ, fetchPhoneBinding,
    bindPhone, unbindPhone, openLoginModal, closeLoginModal, setRedirectRoute, consumeRedirectRoute,
  }
})
