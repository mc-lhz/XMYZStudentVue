// 由 bundle 精确还原：axios 实例 + 请求/响应拦截器
// baseURL / 超时 / Bearer 注入 / 401 事件派发均来自原产物（index-DJrtCu9i.js 7498-7510）
import axios from 'axios'
import { createMockAdapter } from './mockAdapter'

export const API_BASE_URL = 'https://api.xmyzstudent.com/api/v2'

// Pages 静态站点：真实后端 CORS 不可达，启用统一 mock adapter。
// 设置全局默认 adapter，可同时覆盖本实例与 debate.js 里 axiosLib.create() 的独立实例。
export const MOCK_ENABLED = import.meta.env.VITE_ENABLE_MOCK === 'true'
if (MOCK_ENABLED) {
  axios.defaults.adapter = createMockAdapter()
}

const http = axios.create({
  baseURL: API_BASE_URL,
  timeout: 15000,
  headers: { 'Content-Type': 'application/json' },
})

// 请求拦截：注入 Bearer token
http.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token')
    if (token && config.headers) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => Promise.reject(error),
)

// 响应拦截：401 时派发 token 过期事件，由 App 层监听弹登录框（HTTP 层不耦合 UI）
http.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      window.dispatchEvent(new CustomEvent('auth:token-expired'))
    }
    return Promise.reject(error)
  },
)

export { http }
// axiosLib：原 bundle 中的 axios 库本体（用于 .create() 建立独立实例）
export { default as axiosLib } from 'axios'
export default http
