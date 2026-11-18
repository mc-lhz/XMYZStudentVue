// 由 bundle 精确还原（index-DJrtCu9i.js 9624-9647）：首页轮播图 API
import { http } from '@/utils/http'

export async function getBanners(params) {
  return (await http.get('/banners', { params: { position: params?.position } })).data.data
}
export async function getAdminBanners(params) {
  return (await http.get('/admin/banners', { params })).data.data
}
export async function createAdminBanner(data) {
  return (await http.post('/admin/banners', data)).data.data
}
export async function updateAdminBanner(id, data) {
  return (await http.put(`/admin/banners/${id}`, data)).data.data
}
export async function deleteAdminBanner(id) {
  await http.delete(`/admin/banners/${id}`)
}
export async function toggleAdminBannerStatus(id) {
  return (await http.post(`/admin/banners/${id}/toggle-status`)).data.data
}
