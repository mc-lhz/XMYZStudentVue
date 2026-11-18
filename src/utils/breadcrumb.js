// 由 bundle 精确还原（index-DJrtCu9i.js zz856）：根据 meta.parent 递归生成面包屑
import router from '@/router'

export function getBreadcrumbList(routeName) {
  const list = []
  let cursor = routeName
  while (cursor) {
    const route = router.getRoutes().find((r) => r.name === cursor)
    if (route && route.meta?.title) {
      list.unshift({ title: route.meta.title, path: route.path })
      cursor = route.meta.parent
    } else break
  }
  return list
}
