// 由 bundle 精确还原（index-DJrtCu9i.js 7511-7563）：认证相关 API
import { http } from '@/utils/http'

export const register = (username, password) =>
  http.post('/auth/register', { username, password })
export const login = (username, password) =>
  http.post('/auth/login', { loginType: 'normal', username, password })
export const getCaptcha = () => http.get('/campus/captcha')
export const loginByCampus = (campusAccount, campusPassword, captchaCode, jsessionId) =>
  http.post('/auth/login', { loginType: 'campus', campusAccount, campusPassword, captchaCode, jsessionId })
export const getQQAuthorizeUrl = () => http.get('/auth/qq/authorize-url')
export const qqLogin = (code, state) => http.post('/auth/qq-login', { code, state })
export const qqBind = (username, password, qqData) =>
  http.post('/auth/qq-bind', { username, password, qqData })
export const qqRegister = (username, password, qqData) =>
  http.post('/auth/qq-register', { username, password, qqData })
export const fetchMyPermissions = () => http.get('/permissions/my')
export const fetchProfile = () => http.get('/user/profile')
