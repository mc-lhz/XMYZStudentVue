// 由 bundle 路由表精确还原（router = createRouter / history = createWebHistory）
import { createRouter, createWebHistory } from 'vue-router'

// 说明：原项目首页为核心内联组件 HomePage（见 views/HomePage.vue）
import HomePage from '@/views/HomePage.vue'

const routes = [
  {
    path: "/",
    name: "home",
    component: HomePage,
    meta: { level: 1, title: "首页" }
  },
  {
    path: "/ticket",
    name: "ticket",
    component: () => import('@/views/TicketPage.vue'),
    meta: { level: 1, title: "活动抢票" }
  },
  {
    path: "/ticket/my",
    name: "my-tickets",
    component: () => import('@/views/MyTicketsPage.vue'),
    meta: { level: 2, title: "我的票据", requiresAuth: true, parent: "ticket" }
  },
  {
    path: "/ticket/:id",
    name: "ticket-detail",
    component: () => import('@/views/TicketDetailPage.vue'),
    meta: { level: 2, title: "活动详情", parent: "ticket" }
  },
  {
    path: "/ringtone",
    name: "ringtone",
    component: () => import('@/views/RingtonePage.vue'),
    meta: { level: 1, title: "宿舍铃声" }
  },
  {
    path: "/ringtone/:id/submit",
    name: "ringtone-submit",
    component: () => import('@/views/CampaignSubmissionPage.vue'),
    meta: { level: 2, title: "铃声投稿", requiresAuth: true, parent: "ringtone" }
  },
  {
    path: "/ringtone/:id/vote",
    name: "ringtone-vote",
    component: () => import('@/views/CampaignVotingPage.vue'),
    meta: { level: 2, title: "铃声投票", requiresAuth: true, parent: "ringtone" }
  },
  {
    path: "/grade",
    name: "grade",
    component: () => import('@/views/GradePage.vue'),
    meta: { level: 1, title: "分数查询", requiresAuth: true }
  },
  {
    path: "/grade/:examId",
    name: "grade-exam-detail",
    component: () => import('@/views/GradeExamDetailPage.vue'),
    meta: { level: 2, title: "考试详情", requiresAuth: true, parent: "grade" }
  },
  {
    path: "/community",
    name: "community",
    component: () => import('@/views/CommunityPage.vue'),
    meta: { level: 1, title: "评分社区" }
  },
  {
    path: "/community/search",
    name: "community-search",
    component: () => import('@/views/CommunitySearchPage.vue'),
    meta: { level: 2, title: "搜索", parent: "community" }
  },
  {
    path: "/wall",
    name: "wall",
    component: () => import('@/views/WallPage.vue'),
    meta: { level: 1, title: "厦一万能墙" }
  },
  {
    path: "/community/category/:categoryId",
    name: "community-category",
    component: () => import('@/views/CategoryPage.vue'),
    meta: { level: 2, title: "分类详情", parent: "community" }
  },
  {
    path: "/community/major/:majorId",
    name: "community-major",
    component: () => import('@/views/MinorSectionPage.vue'),
    meta: { level: 2, title: "选择小分区", parent: "community" }
  },
  {
    path: "/community/minor/:minorId",
    name: "community-minor",
    component: () => import('@/views/RatingItemsPage.vue'),
    meta: { level: 3, title: "评分列表", parent: "community-major" }
  },
  {
    path: "/community/item/:itemId",
    name: "community-item",
    component: () => import('@/views/RatingDetailPage.vue'),
    meta: { level: 4, title: "评分详情", parent: "community-minor" }
  },
  {
    path: "/community/collection/:collectionId",
    name: "community-collection",
    component: () => import('@/views/CollectionDetailPage.vue'),
    meta: { level: 2, title: "合集详情", parent: "community" }
  },
  {
    path: "/community/contributions",
    name: "community-contributions",
    component: () => import('@/views/MyContributionsPage.vue'),
    meta: { level: 2, title: "我的反馈", requiresAuth: true, parent: "community" }
  },
  {
    path: "/design-system",
    name: "design-system",
    component: () => import('@/views/DesignSystemPage.vue'),
    meta: { level: 1, title: "设计系统" }
  },
  {
    path: "/profile",
    name: "profile",
    component: () => import('@/views/ProfilePage.vue'),
    meta: { level: 2, title: "个人中心", requiresAuth: true, parent: "home" }
  },
  {
    path: "/messages",
    name: "messages",
    component: () => import('@/views/MessagesPage.vue'),
    meta: { level: 2, title: "我的消息", requiresAuth: true, parent: "profile" }
  },
  {
    path: "/auth/qq/callback",
    name: "qq-callback",
    component: () => import('@/views/QQCallbackPage.vue'),
    meta: { level: 2, title: "QQ 登录", parent: "home" }
  },
  {
    path: "/auth/qq/bindOrRegister",
    name: "qq-bindOrRegister",
    component: () => import('@/views/QQBindPage.vue'),
    meta: { level: 2, title: "QQ 绑定", parent: "home" }
  },
  {
    path: "/user/bindqq/callback",
    name: "user-bindqq-callback",
    component: () => import('@/views/QQBindCallbackPage.vue'),
    meta: { level: 2, title: "QQ 绑定", requiresAuth: true, parent: "profile" }
  },
  {
    path: "/admin/tickets",
    name: "admin-tickets",
    component: () => import('@/views/TicketManagePage.vue'),
    meta: { level: 2, title: "票务管理", requiresAuth: true, parent: "home" }
  },
  {
    path: "/admin/tickets/new",
    name: "admin-tickets-new",
    component: () => import('@/views/AdminActivityDetailPage.vue'),
    meta: { level: 3, title: "创建活动", requiresAuth: true, parent: "admin-tickets" }
  },
  {
    path: "/admin/tickets/verify",
    name: "admin-tickets-verify",
    component: () => import('@/views/AdminVerifyPage.vue'),
    meta: { level: 3, title: "验票核销", requiresAuth: true, parent: "admin-tickets" }
  },
  {
    path: "/admin/tickets/:id",
    name: "admin-tickets-detail",
    component: () => import('@/views/AdminActivityDetailPage.vue'),
    meta: { level: 3, title: "编辑活动", requiresAuth: true, parent: "admin-tickets" }
  },
  {
    path: "/admin/tickets/:id/review",
    name: "admin-tickets-review",
    component: () => import('@/views/AdminTicketReviewPage.vue'),
    meta: { level: 4, title: "审票管理", requiresAuth: true, parent: "admin-tickets-detail" }
  },
  {
    path: "/admin/dorm",
    name: "admin-dorm",
    component: () => import('@/views/DormManagePage.vue'),
    meta: { level: 2, title: "宿舍管理", requiresAuth: true, parent: "home" }
  },
  {
    path: "/admin/music-download",
    name: "admin-music-download",
    component: () => import('@/views/MusicDownloadPage.vue'),
    meta: { level: 2, title: "歌曲下载", requiresAuth: true, parent: "home" }
  },
  {
    path: "/admin/campaigns",
    name: "admin-campaigns",
    component: () => import('@/views/CampaignManagePage.vue'),
    meta: { level: 2, title: "活动管理", requiresAuth: true, parent: "home" }
  },
  {
    path: "/admin/campaigns/:id/review",
    name: "admin-campaigns-review",
    component: () => import('@/views/CampaignReviewPage.vue'),
    meta: { level: 3, title: "审核投稿", requiresAuth: true, parent: "admin-campaigns" }
  },
  {
    path: "/admin/campaigns/:id/results",
    name: "admin-campaigns-results",
    component: () => import('@/views/CampaignResultsPage.vue'),
    meta: { level: 3, title: "投票结果", requiresAuth: true, parent: "admin-campaigns" }
  },
  {
    path: "/admin/rating",
    name: "admin-rating",
    component: () => import('@/views/RatingSchoolsPage.vue'),
    meta: { level: 2, title: "评分社区管理", requiresAuth: true, parent: "home" }
  },
  {
    path: "/admin/rating/schools/:schoolId",
    name: "admin-rating-major-sections",
    component: () => import('@/views/RatingMajorSectionsPage.vue'),
    meta: { level: 3, title: "大分区管理", requiresAuth: true, parent: "admin-rating" }
  },
  {
    path: "/admin/rating/major-sections/:majorSectionId",
    name: "admin-rating-minor-sections",
    component: () => import('@/views/RatingMinorSectionsPage.vue'),
    meta: { level: 4, title: "小分区管理", requiresAuth: true, parent: "admin-rating-major-sections" }
  },
  {
    path: "/admin/rating/minor-sections/:minorSectionId",
    name: "admin-rating-items-legacy",
    component: () => import('@/views/RatingItemsListPage.vue'),
    meta: { level: 5, title: "评分项目管理", requiresAuth: true, parent: "admin-rating-minor-sections" }
  },
  {
    path: "/admin/rating/categories",
    name: "admin-rating-categories",
    component: () => import('@/views/RatingCategoriesPage.vue'),
    meta: { level: 3, title: "分类管理", requiresAuth: true, parent: "admin-rating" }
  },
  {
    path: "/admin/rating/categories/:categoryId",
    name: "admin-rating-category",
    component: () => import('@/views/RatingCategoriesPage.vue'),
    meta: { level: 4, title: "子分类管理", requiresAuth: true, parent: "admin-rating-categories" }
  },
  {
    path: "/admin/rating/categories/:categoryId/items",
    name: "admin-rating-category-items",
    component: () => import('@/views/RatingItemsListPage.vue'),
    meta: { level: 5, title: "评分项目管理", requiresAuth: true, parent: "admin-rating-category" }
  },
  {
    path: "/admin/rating/items/:itemId",
    name: "admin-rating-item-detail",
    component: () => import('@/views/RatingItemDetailPage.vue'),
    meta: { level: 6, title: "评分项目详情", requiresAuth: true, parent: "admin-rating-items" }
  },
  {
    path: "/admin/rating/collections",
    name: "admin-rating-collections",
    component: () => import('@/views/RatingCollectionsPage.vue'),
    meta: { level: 3, title: "合集管理", requiresAuth: true, parent: "admin-rating" }
  },
  {
    path: "/admin/rating/collections/:collectionId",
    name: "admin-rating-collection-detail",
    component: () => import('@/views/RatingCollectionDetailPage.vue'),
    meta: { level: 4, title: "合集详情", requiresAuth: true, parent: "admin-rating-collections" }
  },
  {
    path: "/admin/rating/contributions",
    name: "admin-rating-contributions",
    component: () => import('@/views/RatingContributionsPage.vue'),
    meta: { level: 3, title: "审核反馈", requiresAuth: true, parent: "admin-rating" }
  },
  {
    path: "/admin/rating/statistics",
    name: "admin-rating-statistics",
    component: () => import('@/views/RatingStatisticsPage.vue'),
    meta: { level: 3, title: "数据统计", requiresAuth: true, parent: "admin-rating" }
  },
  {
    path: "/admin/messages",
    name: "admin-messages",
    component: () => import('@/views/MessageManagePage.vue'),
    meta: { level: 2, title: "消息管理", requiresAuth: true, parent: "home" }
  },
  {
    path: "/admin/qqmusic",
    name: "admin-qqmusic",
    component: () => import('@/views/QQMusicManagePage.vue'),
    meta: { level: 2, title: "QQ音乐管理", requiresAuth: true, parent: "home" }
  },
  {
    path: "/admin/campus",
    name: "admin-campus",
    component: () => import('@/views/CampusManagePage.vue'),
    meta: { level: 2, title: "校园网管理", requiresAuth: true, parent: "home" }
  },
  {
    path: "/admin/banners",
    name: "admin-banners",
    component: () => import('@/views/BannerManagePage.vue'),
    meta: { level: 2, title: "轮播图管理", requiresAuth: true, parent: "home" }
  },
  {
    path: "/admin/museum",
    name: "admin-museum",
    component: () => import('@/views/MuseumIndexPage.vue'),
    meta: { level: 2, title: "时间线管理", requiresAuth: true, parent: "home" }
  },
  {
    path: "/admin/museum/moments",
    name: "admin-museum-moments",
    component: () => import('@/views/MomentManagePage.vue'),
    meta: { level: 3, title: "瞬间管理", requiresAuth: true, parent: "admin-museum" }
  },
  {
    path: "/admin/museum/tags",
    name: "admin-museum-tags",
    component: () => import('@/views/MuseumTagsPage.vue'),
    meta: { level: 3, title: "标签管理", requiresAuth: true, parent: "admin-museum" }
  },
  {
    path: "/admin/museum/events",
    name: "admin-museum-events",
    component: () => import('@/views/MuseumEventsPage.vue'),
    meta: { level: 3, title: "活动管理", requiresAuth: true, parent: "admin-museum" }
  },
  {
    path: "/admin/museum/events/create",
    name: "admin-museum-event-create",
    component: () => import('@/views/MuseumEventEditPage.vue'),
    meta: { level: 4, title: "创建活动", requiresAuth: true, parent: "admin-museum-events" }
  },
  {
    path: "/admin/museum/events/:id/edit",
    name: "admin-museum-event-edit",
    component: () => import('@/views/MuseumEventEditPage.vue'),
    meta: { level: 4, title: "编辑活动", requiresAuth: true, parent: "admin-museum-events" }
  },
  {
    path: "/admin/museum/events/:id/content",
    name: "admin-museum-event-content",
    component: () => import('@/views/MuseumEventContentPage.vue'),
    meta: { level: 4, title: "内容管理", requiresAuth: true, parent: "admin-museum-events" }
  },
  {
    path: "/vote",
    name: "debate-vote",
    component: () => import('@/views/VotePage.vue'),
    meta: { level: 1, title: "辩论赛投票" }
  },
  {
    path: "/vote/display",
    name: "debate-vote-display",
    component: () => import('@/views/VoteDisplayPage.vue'),
    meta: { level: 1, title: "辩论赛实时结果" }
  },
  {
    path: "/vote/screen",
    name: "debate-vote-screen",
    component: () => import('@/views/VoteScreenPage.vue'),
    meta: { level: 1, title: "辩论赛投屏二维码" }
  },
  {
    path: "/admin/debate",
    name: "admin-debate",
    component: () => import('@/views/DebateAdminPage.vue'),
    meta: { level: 2, title: "辩论赛管理", requiresAuth: true, parent: "home" }
  },
  {
    path: "/tally/screen/:id",
    name: "tally-screen",
    component: () => import('@/views/ScreenPage.vue'),
    meta: { level: 1, title: "实时唱票" }
  },
  {
    path: "/admin/tally",
    name: "admin-tally",
    component: () => import('@/views/TallyActivitiesPage.vue'),
    meta: { level: 2, title: "实时唱票管理", requiresAuth: true, parent: "home" }
  },
  {
    path: "/admin/tally/activities/:id/edit",
    name: "admin-tally-edit",
    component: () => import('@/views/TallyActivityEditPage.vue'),
    meta: { level: 3, title: "配置活动", requiresAuth: true, parent: "admin-tally" }
  },
  {
    path: "/admin/tally/activities/:id/control",
    name: "admin-tally-control",
    component: () => import('@/views/TallyControlPage.vue'),
    meta: { level: 3, title: "唱票控制台", requiresAuth: true, parent: "admin-tally" }
  },
  {
    path: "/voices",
    name: "voices",
    component: () => import('@/views/VoicesHomePage.vue'),
    meta: { level: 1, title: "跨代留声" }
  },
  {
    path: "/voices/ask",
    name: "voices-ask",
    component: () => import('@/views/VoicesAskPage.vue'),
    meta: { level: 2, title: "我要出卷", requiresAuth: true, parent: "voices" }
  },
  {
    path: "/voices/mine",
    name: "voices-mine",
    component: () => import('@/views/VoicesMinePage.vue'),
    meta: { level: 2, title: "我的档案袋", requiresAuth: true, parent: "voices" }
  },
  {
    path: "/voices/answer",
    name: "voices-answer",
    component: () => import('@/views/VoicesAnswerPage.vue'),
    meta: { level: 2, title: "答题大厅", parent: "voices" }
  },
  {
    path: "/voices/question/:id",
    name: "voices-question-detail",
    component: () => import('@/views/VoicesQuestionDetailPage.vue'),
    meta: { level: 3, title: "试题详情", parent: "voices-answer" }
  },
  {
    path: "/admin/voices",
    name: "admin-voices",
    component: () => import('@/views/VoicesManagePage.vue'),
    meta: { level: 2, title: "跨代留声管理", requiresAuth: true, parent: "home" }
  },
  {
    path: "/:pathMatch(.*)*",
    name: "not-found",
    component: () => import('@/views/NotFoundPage.vue'),
    meta: { level: 1, title: "页面未找到" }
  },
]

const router = createRouter({
  // base 跟随 Vite 的 BASE_URL：本地 dev 为 /XMYZStudent/（行为不变），
  // Pages 部署时由 CI 的 `vite build --base=/XMYZStudentVue/` 注入，自动匹配站点子路径
  history: createWebHistory(import.meta.env.BASE_URL),
  scrollBehavior(to, from, saved) {
    return saved || { top: 0 }
  },
  routes,
})

export default router