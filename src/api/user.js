// 由 bundle 精确还原（index-DJrtCu9i.js 7564-7644）：用户资料/校园/QQ/手机/隐私 API
import { http } from '@/utils/http'

export const updateProfile = (data) => http.put('/user/profile', data)
export const getCampusCaptcha = () => http.get('/campus/captcha')
export const getCampusBinding = () => http.get('/user/campus-binding')
export const bindCampus = (data) => http.post('/user/bind-campus', data)
export const rebindCampus = (data) => http.post('/user/rebind-campus', data)
export const unbindCampus = () => http.delete('/user/unbind-campus')
export const getQQBinding = () => http.get('/user/qq-binding')
export const getQQBindAuthorizeUrl = () => http.get('/user/qq/authorize-url')
export const bindQQ = (data) => http.post('/user/bind-qq', data)
export const unbindQQ = () => http.delete('/user/unbind-qq')
export const getUserHasPassword = () => http.get('/user/has-password')
export const updateUserPassword = (data) => http.put('/user/password', data)
export const buildFormData = (file) => {
  const formdata = new FormData()
  formdata.append('file', file)
  return http.post('/user/avatar', formdata, { headers: { 'Content-Type': 'multipart/form-data' } })
}
export const getUserAvatar = (userId) => http.get(`/user/users/${userId}/avatar`)
export const getPrivacySettings = () => http.get('/user/privacy-settings')
export const updatePrivacySettings = (data) => http.put('/user/privacy-settings', data)
export const getUserProfile = (userId) => http.get(`/user/users/${userId}/profile`)
export const sendSmsCode = (phoneNumber, purpose) =>
  http.post('/sms/send', { phoneNumber, purpose })
export const smsLogin = (phoneNumber, code) => http.post('/sms/login', { phoneNumber, code })
export const bindPhone = (phoneNumber, code) => http.post('/sms/bind', { phoneNumber, code })
export const unbindPhone = () => http.delete('/sms/unbind')
export const getPhoneBinding = () => http.get('/sms/binding')
