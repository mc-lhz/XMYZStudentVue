// Pages 静态站点 mock adapter
// 目的：静态托管（GitHub Pages）下无法访问真实后端 api.xmyzstudent.com（CORS），
//       这里按 URL 模式返回统一结构的演示数据，让所有页面能正常渲染。
// 响应约定：业务代码读取 response.data.code 与 response.data.data。
//   - 列表/分页接口：data.data = { records, items, list, total, totalCount, ... }
//   - 普通列表(如 banner/categories)：data.data = 数组（部分组件直接当数组用）
//   - 详情/统计：data.data = 对象
// 开关：import.meta.env.VITE_ENABLE_MOCK === 'true'（由 .env.mock / --mode mock 注入）

const now = () => new Date().toISOString()
const has = (u, kw) => u.includes(kw)

function makeItem(url) {
  if (has(url, '/banners')) return { id: 1, title: '欢迎来到厦门一中学生社区', description: '在这里发现校园生活的无限可能', imageUrl: '', linkUrl: '/community', linkType: 'internal', position: 'home', sortOrder: 0, status: 1, startTime: null, endTime: null, createdBy: 1, createdAt: now(), updatedAt: now() }
  if (has(url, '/campuses')) return { id: 1, name: '校本部', code: 'main', status: 1 }
  if (has(url, '/buildings') || has(url, '/time-periods')) return { id: 1, name: '教学楼', campusId: 1, sortOrder: 0, status: 1 }
  if (has(url, '/categories')) return { id: 1, name: '食堂', icon: '🍚', sortOrder: 0, status: 1 }
  if (has(url, '/schools')) return { id: 1, name: '厦门一中', sortOrder: 0 }
  if (has(url, '/major-sections')) return { id: 1, name: '主要维度', sortOrder: 0, status: 1 }
  if (has(url, '/minor-sections')) return { id: 1, name: '次要维度', sortOrder: 0, status: 1 }
  if (has(url, '/collections')) return { id: 1, name: '热门合集', description: '大家都在评', itemCount: 3, status: 1, createdAt: now() }
  if (has(url, '/rating-items') || has(url, '/hot-items') || has(url, '/random-items')) return { id: 1, name: '示例评分项', categoryId: 1, avgRating: 4.5, ratingCount: 12, coverUrl: '', status: 1 }
  if (has(url, '/comments')) return { id: 1, userId: 1, userName: '同学', content: '还不错！', rating: 5, createdAt: now() }
  if (has(url, '/contributions')) return { id: 1, title: '贡献项', status: 1, createdAt: now() }
  if (has(url, '/campaigns') || has(url, '/submissions')) return { id: 1, title: '活动中', status: 1, startTime: now(), endTime: now() }
  if (has(url, '/ticket-activities') || has(url, '/tickets')) return { id: 1, title: '活动门票', activityTime: now(), status: 1, remaining: 10, ticketCode: 'MOCK001' }
  if (has(url, '/activities') || has(url, '/candidates')) return { id: 1, name: '候选项 A', voteCount: 0 }
  if (has(url, '/records')) return { id: 1, candidateName: '候选项 A', createdAt: now() }
  if (has(url, '/questions')) return { id: 1, title: '跨代提问', content: '想问问大家……', answerCount: 0, askerIdentity: '匿名', createdAt: now(), status: 1 }
  if (has(url, '/answers')) return { id: 1, questionId: 1, content: '我的回答', createdAt: now(), status: 1 }
  if (has(url, '/events') || has(url, '/moments') || has(url, '/museum')) return { id: 1, title: '博物馆事件', status: 1, createdAt: now() }
  if (has(url, '/tags')) return { id: 1, name: '标签', status: 1 }
  if (has(url, '/exams')) return { id: 1, name: '考试', examTime: now(), status: 1 }
  if (has(url, '/debate')) return { id: 1, title: '辩论赛', status: 1 }
  if (has(url, '/messages')) return { id: 1, title: '消息', content: '内容', read: 0, createdAt: now() }
  if (has(url, '/users')) return { id: 1, nickname: '同学', avatar: '', campus: '校本部' }
  if (has(url, '/music') || has(url, '/search')) return { id: 1, name: '歌曲', artist: '歌手', duration: 200 }
  if (has(url, '/reports')) return { id: 1, reason: '举报', status: 1, createdAt: now() }
  return { id: 1, name: '示例', title: '示例', status: 1, createdAt: now() }
}

// 直接当数组消费的接口（不经过 .records/.items）
const PLAIN_ARRAY = ['/banners', '/campuses', '/categories', '/schools', '/major-sections', '/minor-sections', '/buildings', '/time-periods', '/collections', '/rating-items', '/hot-items', '/random-items']

// 需要 {records,total} 分页结构的接口关键字
const PAGED = ['/questions', '/answers', '/messages', '/activities', '/tickets/my', '/candidates', '/records', '/events', '/moments', '/contributions', '/reports', '/collections/', '/users/', '/submissions', '/favorites', '/history', '/search', '/comments', '/campaigns', '/exams', '/debate', '/music', '/tags', '/voices/mine']

function payloadFor(config) {
  const url = (config.url || '').toLowerCase()
  const method = (config.method || 'get').toLowerCase()
  if (method !== 'get') return { success: true, id: 1, message: 'ok', code: 200 }

  // 详情/状态/统计优先
  if (has(url, '/status')) return { hasPassword: false, bound: false, status: 1, participantCount: 0, myIdentity: 'guest', open: false, liked: false, likeCount: 0, favorited: false, favoritedByMe: false, sort: 0, cooldownSeconds: 0, code: 200 }
  if (has(url, '/statistics') || has(url, '/stats') || has(url, '/pending-count')) return { total: 0, today: 0, pending: 0, totalCount: 0, overview: {}, dailyRatings: [], failed: 0, code: 200 }
  if (has(url, '/profile') || (has(url, '/user') && !has(url, '/users'))) return { id: 1, nickname: '游客', avatar: '', avatarUrl: '', campus: '校本部', role: 'student', createdAt: now(), code: 200 }
  if (has(url, '/authorize-url')) return { url: 'https://example.com/oauth', authorizeUrl: 'https://example.com/oauth', state: 'mock', code: 200 }
  if (has(url, '/results')) return { records: [{ id: 1, title: '结果', votes: 0 }], total: 1, items: [{ id: 1, title: '结果', votes: 0 }], code: 200 }
  if (has(url, '/captcha')) return { captchaImage: '', jsessionId: 'mock-session', code: 200 }

  // 分页列表
  if (PAGED.some(k => has(url, k))) {
    const list = [makeItem(url), makeItem(url)]
    return { records: list, items: list, list, total: list.length, totalCount: list.length, code: 200 }
  }

  // 直接数组
  if (PLAIN_ARRAY.some(k => has(url, k))) return [makeItem(url), makeItem(url)]

  // 兜底：带 records 的对象，兼容大部分列表消费，又不会让 .length 崩溃
  return { id: 1, name: '示例', title: '示例', status: 1, records: [], items: [], list: [], total: 0, totalCount: 0, createdAt: now(), updatedAt: now(), code: 200 }
}

export function createMockAdapter() {
  return async function mockAdapter(config) {
    const body = { code: 200, message: 'ok', data: payloadFor(config) }
    return {
      data: body,
      status: 200,
      statusText: 'OK',
      headers: { 'content-type': 'application/json' },
      config,
      request: {},
    }
  }
}
