/* eslint-disable */
/**
 * 本地走查用的登录态注入脚本 —— 不修改 assets/ 下任何原始 JS。
 *
 * 站点原本的拦截逻辑(index-DJrtCu9i.js:11063)：
 *   router.beforeEach(to => to.meta.requiresAuth && !store.isLoggedIn ? (弹登录框, false) : true)
 * 而 isLoggedIn 的判定(7662)是：
 *   !!token && !!expiresAt && Date.now() < expiresAt
 * 会话由 restoreSession(7676) 从 localStorage 恢复：token / user / expiresAt / campusInfo / permissions
 * 若 permissions 已存在则不会再远程拉取 —— 所以本地写齐这几项即可让 49 条 admin 路由放行。
 *
 * 本脚本做四件事：
 *   1. 在主 bundle 执行前写入一份本地会话，使 isLoggedIn 为真、各 canManageXxx 为真；
 *   2. 拦截 auth:token-expired 事件(7507 由 401 派发)，避免真实接口 401 后弹出"登录已过期"遮挡走查；
 *   3. 可选拦截 api.xmyzstudent.com 的 XHR/fetch，返回统一的空成功响应，让页面渲染出骨架而不是满屏网络错误；
 *   4. 给 mock 响应加"缺失字段兜底"代理——页面取到不存在的字段时返回空数组哨兵而不是 undefined，
 *      避免因 mock 字段名对不上真实接口而在渲染期抛异常白屏。真实后端数据不受影响。
 *
 * 使用方式二选一：
 *   A. 服务器注入(推荐)  DEV_AUTH=1 node tools/serve.js 8080
 *   B. 浏览器控制台粘贴本文件内容，回车后会自动刷新生效
 *
 * 运行时开关(控制台)：
 *   __devAuth.status()   查看当前状态
 *   __devAuth.off()      清除注入的会话并刷新，恢复未登录
 *   __devAuth.mock(false) 关闭接口 mock 并刷新(改为打真实线上后端)
 *
 * URL 参数：?devauth=0 本次不注入   ?mock=0 本次不 mock 接口
 */
(function () {
  "use strict";

  if (window.__devAuth && window.__devAuth.__installed) return;

  var KEYS = {
    token: "token",
    user: "user",
    expiresAt: "expiresAt",
    campusInfo: "campusInfo",
    permissions: "permissions",
  };
  var FLAG = "__devAuthEnabled";
  var MOCK_FLAG = "__devAuthMock";
  var API_HOST = "api.xmyzstudent.com";

  // 与 store 中 canManageXxx 的判定一一对应(7666-7675)
  var PERMISSIONS = [
    "ticket.manage",
    "campaign.manage",
    "rating.manage",
    "message.manage",
    "user.manage",
    "banner.manage",
    "museum.manage",
    "debate.manage",
    "tally.manage",
    "voices.manage",
  ];

  var FAKE_USER = {
    id: 100000,
    username: "devadmin",
    nickname: "mc_lhz",
    studentId: "20260000",
    grade: "高零",
    className: "22班",
    role: "admin",
    signature: "Mirrored by Github mc-lhz",
  };

  // 消息中心(MessagesPage, route /messages)示例数据。
  // 接口期望分页结构 { data: { records: [...], total } }，每条消息字段：
  //   id, type(ticket|rating|contribution|system), title, content,
  //   createdAt(可被 new Date() 解析), isRead, originalComment?(引用原文)
  // 仅用于本地走查展示，真实后端数据不受影响。
  function isoDaysAgo(days, h, m) {
    var d = new Date();
    d.setDate(d.getDate() - days);
    d.setHours(h, m, 0, 0);
    return d.toISOString();
  }
  var SAMPLE_MESSAGES = [
    {
      id: 1,
      type: "system",
      title: "欢迎使用校园助手",
      content: "你的账号已开通管理权限，可在此查看系统通知与待办。",
      createdAt: isoDaysAgo(0, 9, 12),
      isRead: false,
    },
    {
      id: 2,
      type: "ticket",
      title: "抢票即将开始",
      content: "你预约的「迎新晚会」门票将于今晚 20:00 开抢，请提前准备。",
      createdAt: isoDaysAgo(0, 8, 30),
      isRead: false,
      originalComment: "迎新晚会 · 8 区 12 排",
    },
    {
      id: 3,
      type: "rating",
      title: "社区收到新评分",
      content: "「图书馆自习环境」收到一条新评分：4.5 分，来自同学投稿。",
      createdAt: isoDaysAgo(1, 21, 5),
      isRead: true,
    },
    {
      id: 4,
      type: "contribution",
      title: "反馈已处理",
      content: "你提交的「食堂午间排队较长」反馈已被采纳，感谢参与。",
      createdAt: isoDaysAgo(2, 14, 40),
      isRead: true,
    },
    {
      id: 5,
      type: "system",
      title: "账号安全提醒",
      content: "检测到你的账号在新设备登录，如非本人操作请及时修改密码。",
      createdAt: isoDaysAgo(3, 11, 3),
      isRead: false,
    },
  ];

  var qs = new URLSearchParams(location.search);

  // ---------- 开关判定 ----------
  if (qs.get("devauth") === "0") {
    localStorage.setItem(FLAG, "0");
  } else if (qs.get("devauth") === "1") {
    localStorage.setItem(FLAG, "1");
  }
  if (qs.get("mock") === "0") localStorage.setItem(MOCK_FLAG, "0");
  if (qs.get("mock") === "1") localStorage.setItem(MOCK_FLAG, "1");

  var enabled = localStorage.getItem(FLAG) !== "0";
  var mockEnabled = localStorage.getItem(MOCK_FLAG) !== "0";

  // ---------- 1. 写入本地会话 ----------
  function writeSession() {
    // 有效期给 7 天，避免走查期间过期
    var expiresAt = Date.now() + 7 * 24 * 60 * 60 * 1000;
    localStorage.setItem(KEYS.token, "dev-local-token");
    localStorage.setItem(KEYS.user, JSON.stringify(FAKE_USER));
    localStorage.setItem(KEYS.expiresAt, String(expiresAt));
    localStorage.setItem(KEYS.permissions, JSON.stringify(PERMISSIONS));
    localStorage.setItem(FLAG, "1");
  }

  function clearSession() {
    Object.keys(KEYS).forEach(function (k) {
      localStorage.removeItem(KEYS[k]);
    });
    localStorage.removeItem("vx-identity");
    localStorage.setItem(FLAG, "0");
  }

  // ---------- 2. 屏蔽 401 引发的"登录已过期"弹窗 ----------
  // 主 bundle 在 App onMounted 时才注册该监听(8701)，本脚本先于 bundle 执行，
  // 因此我们的监听器注册更早、先被调用，stopImmediatePropagation 可阻断后续监听。
  function blockTokenExpired() {
    window.addEventListener(
      "auth:token-expired",
      function (e) {
        e.stopImmediatePropagation();
        console.debug("[dev-auth] 已拦截 auth:token-expired(接口 401)，不弹登录框");
      },
      true
    );
  }

  // ---------- 3. 接口 mock ----------
  // ===== 录制的上游真实 API 响应（外部注入，非业务源码）=====
  var REAL_FIXTURES = {"/banners?position=home": [{"id": 3, "title": "评分社区重新开放！", "description": "来给校园里的任何事物评分！食堂、考试、甚至是教学楼……目前已支持自主新建类别与上传评分！", "imageUrl": "https://image.xmyzstudent.com/community/default/2026/01/30/1e65aa05-362b-4b25-a7b9-91fcb7b86cd6.png", "linkUrl": "/community", "linkType": "internal", "position": "home", "sortOrder": 0, "status": 1, "startTime": "2026-01-01T00:00:00", "endTime": "2027-01-01T00:00:00", "createdBy": 15, "createdAt": "2026-01-30T11:21:44", "updatedAt": "2026-01-30T11:21:44"}, {"id": 2, "title": "评分社区重新开放！", "description": "来给校园里的任何事物评分！食堂、考试、甚至是教学楼……目前已支持自主新建类别与上传评分！", "imageUrl": "https://image.xmyzstudent.com/community/default/2026/01/30/d9304875-91de-4d79-a168-feefbc5d2148.png", "linkUrl": "/community", "linkType": "internal", "position": "home", "sortOrder": 0, "status": 1, "startTime": "2026-01-01T00:00:00", "endTime": "2027-01-01T00:00:00", "createdBy": 15, "createdAt": "2026-01-30T11:21:09", "updatedAt": "2026-01-30T11:21:09"}, {"id": 1, "title": "评分社区重新开放！", "description": "来给校园里的任何事物评分！食堂、考试、甚至是教学楼……目前已支持自主新建类别与上传评分！", "imageUrl": "https://image.xmyzstudent.com/community/default/2026/01/30/b46c8d89-79e8-46e1-b449-77fe09246b89.png", "linkUrl": "/community", "linkType": "internal", "position": "home", "sortOrder": 0, "status": 1, "startTime": "2026-01-01T11:16:00", "endTime": "2027-01-01T00:00:00", "createdBy": 15, "createdAt": "2026-01-30T11:17:18", "updatedAt": "2026-01-30T11:17:18"}], "/rating-community/hot-items": [{"id": 148, "name": "数学限时训练", "description": "周五晚上（高三周六下午）", "url": "https://image.xmyzstudent.com/community/rating_item/2026/01/29/2a818d5f-5f28-438d-b496-2ea586a8da0d.png", "averageScore": 3.8, "ratingCount": 724, "topComment": {"id": 58, "userId": 15, "commentText": "这评分这么高不对吧😆", "username": "xxdoggie", "nickname": "玄学狗狗", "createdAt": "2024-09-14T17:30:09", "likeCount": 42, "isLiked": false, "isMyComment": false, "commenterScore": 2.0, "commenterStars": 1, "imageUrls": null, "replies": null}, "breadcrumb": {"school": {"id": 1, "name": "福建省厦门第一中学（思明校区）"}, "ancestors": [{"id": 3, "name": "考试", "depth": 1}], "current": {"id": 23, "name": "厦门一中常驻考试", "depth": 2}}, "myScore": null, "myStars": null}, {"id": 149, "name": "英语限时训练", "description": "一般是周四晚上", "url": "https://image.xmyzstudent.com/community/rating_item/2026/01/29/fa0f163c-cf7a-4f77-a1a3-0bcc33f00eaf.png", "averageScore": 3.6, "ratingCount": 428, "topComment": {"id": 111, "userId": 606, "commentText": "人机改的哈。", "username": "FMP1008", "nickname": "归咎尘", "createdAt": "2024-09-15T12:43:29", "likeCount": 20, "isLiked": false, "isMyComment": false, "commenterScore": 2.0, "commenterStars": 1, "imageUrls": null, "replies": null}, "breadcrumb": {"school": {"id": 1, "name": "福建省厦门第一中学（思明校区）"}, "ancestors": [{"id": 3, "name": "考试", "depth": 1}], "current": {"id": 23, "name": "厦门一中常驻考试", "depth": 2}}, "myScore": null, "myStars": null}, {"id": 156, "name": "10月月考", "description": "国庆节后的第一次月考", "url": "https://image.xmyzstudent.com/community/rating_item/2026/01/29/32363e94-acf4-4767-9dff-20c44dc05d14.png", "averageScore": 3.2, "ratingCount": 371, "topComment": {"id": 60, "userId": 15, "commentText": "国庆的梦魇", "username": "xxdoggie", "nickname": "玄学狗狗", "createdAt": "2024-09-14T17:31:05", "likeCount": 12, "isLiked": false, "isMyComment": false, "commenterScore": 2.0, "commenterStars": 1, "imageUrls": null, "replies": null}, "breadcrumb": {"school": {"id": 1, "name": "福建省厦门第一中学（思明校区）"}, "ancestors": [{"id": 3, "name": "考试", "depth": 1}], "current": {"id": 23, "name": "厦门一中常驻考试", "depth": 2}}, "myScore": null, "myStars": null}, {"id": 157, "name": "科技节月考", "description": "一般在12月", "url": "https://image.xmyzstudent.com/community/rating_item/2026/01/29/0b1e0e21-5bc3-4fe6-8b43-e298228c494b.jpeg", "averageScore": 3.7, "ratingCount": 259, "topComment": {"id": 61, "userId": 15, "commentText": "出卷人：徐小平", "username": "xxdoggie", "nickname": "玄学狗狗", "createdAt": "2024-09-14T17:31:34", "likeCount": 22, "isLiked": false, "isMyComment": false, "commenterScore": 2.0, "commenterStars": 1, "imageUrls": null, "replies": null}, "breadcrumb": {"school": {"id": 1, "name": "福建省厦门第一中学（思明校区）"}, "ancestors": [{"id": 3, "name": "考试", "depth": 1}], "current": {"id": 23, "name": "厦门一中常驻考试", "depth": 2}}, "myScore": null, "myStars": null}, {"id": 146, "name": "大骨汤面", "description": "大骨汤面", "url": "https://image.xmyzstudent.com/rating-community/rating_item/2025/09/14/5aac5297-0cc8-44bd-9f77-0cb8ebd154cc.jpg", "averageScore": 8.9, "ratingCount": 248, "topComment": {"id": 287, "userId": 998, "commentText": "没有胃口时候的唯一救赎", "username": "chenziyi1408", "nickname": "jvzi", "createdAt": "2024-09-15T22:35:48", "likeCount": 11, "isLiked": false, "isMyComment": false, "commenterScore": 10.0, "commenterStars": 5, "imageUrls": null, "replies": null}, "breadcrumb": {"school": {"id": 1, "name": "福建省厦门第一中学（思明校区）"}, "ancestors": [{"id": 1, "name": "食堂档口", "depth": 1}], "current": {"id": 24, "name": "思明一楼家的味道", "depth": 2}}, "myScore": null, "myStars": null}, {"id": 147, "name": "语文限时训练", "description": "晚自习语文限时训练", "url": "https://image.xmyzstudent.com/community/rating_item/2026/01/29/708867db-efa1-4963-8d47-80228d6b4954.png", "averageScore": 5.0, "ratingCount": 237, "topComment": {"id": 452, "userId": 1095, "commentText": "语文阅读材料很好，是我太困了(｡ì _ í｡)", "username": "Eden", "nickname": "宝堂", "createdAt": "2024-09-25T23:41:20", "likeCount": 8, "isLiked": false, "isMyComment": false, "commenterScore": 8.0, "commenterStars": 4, "imageUrls": null, "replies": null}, "breadcrumb": {"school": {"id": 1, "name": "福建省厦门第一中学（思明校区）"}, "ancestors": [{"id": 3, "name": "考试", "depth": 1}], "current": {"id": 23, "name": "厦门一中常驻考试", "depth": 2}}, "myScore": null, "myStars": null}, {"id": 195, "name": "自选餐", "description": "自选餐", "url": "https://image.xmyzstudent.com/rating-community/rating_item/2025/09/14/6f3a9e28-8242-4ee0-a421-2d1f381a4094.jpg", "averageScore": 6.4, "ratingCount": 197, "topComment": {"id": 257, "userId": 470, "commentText": "吃到过一次午餐肉五香条炸鸡肉老干妈豆豉的混合体，好险差点变成泔水桶了", "username": "C0319", "nickname": "栗粒子", "createdAt": "2024-09-15T18:14:12", "likeCount": 13, "isLiked": false, "isMyComment": false, "commenterScore": 4.0, "commenterStars": 2, "imageUrls": null, "replies": null}, "breadcrumb": {"school": {"id": 1, "name": "福建省厦门第一中学（思明校区）"}, "ancestors": [{"id": 1, "name": "食堂档口", "depth": 1}], "current": {"id": 24, "name": "思明一楼家的味道", "depth": 2}}, "myScore": null, "myStars": null}, {"id": 237, "name": "烤肉饭", "description": "", "url": null, "averageScore": 8.9, "ratingCount": 171, "topComment": {"id": 261, "userId": 5229, "commentText": "致敬传奇耐吃王蜜汁烤肉拌饭", "username": "xmyz32426011486", "nickname": "家祺", "createdAt": "2024-09-15T19:24:59", "likeCount": 7, "isLiked": false, "isMyComment": false, "commenterScore": 10.0, "commenterStars": 5, "imageUrls": null, "replies": null}, "breadcrumb": {"school": {"id": 1, "name": "福建省厦门第一中学（思明校区）"}, "ancestors": [{"id": 1, "name": "食堂档口", "depth": 1}], "current": {"id": 27, "name": "海沧二楼食堂", "depth": 2}}, "myScore": null, "myStars": null}, {"id": 192, "name": "现煮·砂锅", "description": "现煮·砂锅", "url": "https://image.xmyzstudent.com/rating-community/rating_item/2025/09/14/54424f31-4ed9-40db-8046-9e48995a37f2.jpg", "averageScore": 8.4, "ratingCount": 170, "topComment": {"id": 173, "userId": 6026, "commentText": "好吃！日本豆腐、酸汤（好像）特别好吃", "username": "18350263637", "nickname": "老吞", "createdAt": "2024-09-15T13:37:15", "likeCount": 2, "isLiked": false, "isMyComment": false, "commenterScore": 10.0, "commenterStars": 5, "imageUrls": null, "replies": null}, "breadcrumb": {"school": {"id": 1, "name": "福建省厦门第一中学（思明校区）"}, "ancestors": [{"id": 1, "name": "食堂档口", "depth": 1}], "current": {"id": 24, "name": "思明一楼家的味道", "depth": 2}}, "myScore": null, "myStars": null}, {"id": 154, "name": "政治限时训练", "description": "有这个限时训练吗", "url": null, "averageScore": 4.0, "ratingCount": 165, "topComment": {"id": 682, "userId": 106004, "commentText": "马克思主义是对的何时返场🥹", "username": "Yuxii", "nickname": "鲜", "createdAt": "2026-01-31T00:43:10", "likeCount": 3, "isLiked": false, "isMyComment": false, "commenterScore": 6.0, "commenterStars": 3, "imageUrls": null, "replies": null}, "breadcrumb": {"school": {"id": 1, "name": "福建省厦门第一中学（思明校区）"}, "ancestors": [{"id": 3, "name": "考试", "depth": 1}], "current": {"id": 23, "name": "厦门一中常驻考试", "depth": 2}}, "myScore": null, "myStars": null}], "/rating-community/random-items": [{"id": 412, "name": "孤鸿烬雪川", "description": "", "url": null, "averageScore": 0.0, "ratingCount": 0, "topComment": null, "breadcrumb": {"school": {"id": 1, "name": "福建省厦门第一中学（思明校区）"}, "ancestors": [{"id": 6, "name": "电竞杯", "depth": 1}, {"id": 22, "name": "王者荣耀", "depth": 2}, {"id": 39, "name": "第一届电竞杯", "depth": 3}], "current": {"id": 41, "name": "参赛战队", "depth": 4}}, "myScore": null, "myStars": null}, {"id": 330, "name": "2023“三行一日”创作活动", "description": "", "url": "https://image.xmyzstudent.com/community/rating_item/2026/01/27/1d83faaa-3a9f-4b90-98d2-27bf64eac0e8.jpeg", "averageScore": 0.0, "ratingCount": 0, "topComment": null, "breadcrumb": {"school": {"id": 1, "name": "福建省厦门第一中学（思明校区）"}, "ancestors": [{"id": 4, "name": "学生活动", "depth": 1}], "current": {"id": 14, "name": "厦门一中2023年学生活动", "depth": 2}}, "myScore": null, "myStars": null}, {"id": 319, "name": "2022厦一校际辩论赛", "description": "", "url": "https://image.xmyzstudent.com/community/rating_item/2026/01/28/6c93109c-66aa-4f84-a395-7b06a6052762.jpeg", "averageScore": 0.0, "ratingCount": 0, "topComment": null, "breadcrumb": {"school": {"id": 1, "name": "福建省厦门第一中学（思明校区）"}, "ancestors": [{"id": 4, "name": "学生活动", "depth": 1}], "current": {"id": 13, "name": "厦门一中2022年学生活动", "depth": 2}}, "myScore": null, "myStars": null}, {"id": 178, "name": "公共部", "description": null, "url": null, "averageScore": 7.3, "ratingCount": 38, "topComment": {"id": 651, "userId": 15, "commentText": "测试评论", "username": "xxdoggie", "nickname": "玄学狗狗", "createdAt": "2026-01-06T15:29:31", "likeCount": 1, "isLiked": false, "isMyComment": false, "commenterScore": 8.0, "commenterStars": 4, "imageUrls": null, "replies": null}, "breadcrumb": {"school": {"id": 1, "name": "福建省厦门第一中学（思明校区）"}, "ancestors": [{"id": 4, "name": "学生活动", "depth": 1}], "current": {"id": 8, "name": "思明学生会部门", "depth": 2}}, "myScore": null, "myStars": null}, {"id": 284, "name": "外联部", "description": "", "url": null, "averageScore": 7.3, "ratingCount": 41, "topComment": {"id": 593, "userId": 1516, "commentText": "🥰🥰🥰🥰🥰", "username": "Imperio_mx", "nickname": "Imperio莊", "createdAt": "2025-01-18T23:56:17", "likeCount": 1, "isLiked": false, "isMyComment": false, "commenterScore": null, "commenterStars": null, "imageUrls": null, "replies": null}, "breadcrumb": {"school": {"id": 1, "name": "福建省厦门第一中学（思明校区）"}, "ancestors": [{"id": 4, "name": "学生活动", "depth": 1}], "current": {"id": 10, "name": "海沧学生会部门", "depth": 2}}, "myScore": null, "myStars": null}, {"id": 195, "name": "自选餐", "description": "自选餐", "url": "https://image.xmyzstudent.com/rating-community/rating_item/2025/09/14/6f3a9e28-8242-4ee0-a421-2d1f381a4094.jpg", "averageScore": 6.4, "ratingCount": 197, "topComment": {"id": 257, "userId": 470, "commentText": "吃到过一次午餐肉五香条炸鸡肉老干妈豆豉的混合体，好险差点变成泔水桶了", "username": "C0319", "nickname": "栗粒子", "createdAt": "2024-09-15T18:14:12", "likeCount": 13, "isLiked": false, "isMyComment": false, "commenterScore": 4.0, "commenterStars": 2, "imageUrls": null, "replies": null}, "breadcrumb": {"school": {"id": 1, "name": "福建省厦门第一中学（思明校区）"}, "ancestors": [{"id": 1, "name": "食堂档口", "depth": 1}], "current": {"id": 24, "name": "思明一楼家的味道", "depth": 2}}, "myScore": null, "myStars": null}, {"id": 235, "name": "面食类", "description": "", "url": null, "averageScore": 7.5, "ratingCount": 55, "topComment": {"id": 579, "userId": 4665, "commentText": "喜欢吃醋的小女孩觉得葱油拌面加很多很多醋超级好吃“”当然别人都说太酸了《》", "username": "，，，", "nickname": "我不是关东煮", "createdAt": "2025-01-05T10:54:13", "likeCount": 0, "isLiked": false, "isMyComment": false, "commenterScore": 8.0, "commenterStars": 4, "imageUrls": null, "replies": null}, "breadcrumb": {"school": {"id": 1, "name": "福建省厦门第一中学（思明校区）"}, "ancestors": [{"id": 1, "name": "食堂档口", "depth": 1}], "current": {"id": 27, "name": "海沧二楼食堂", "depth": 2}}, "myScore": null, "myStars": null}, {"id": 251, "name": "广播站", "description": "", "url": null, "averageScore": 4.0, "ratingCount": 7, "topComment": null, "breadcrumb": {"school": {"id": 1, "name": "福建省厦门第一中学（思明校区）"}, "ancestors": [{"id": 4, "name": "学生活动", "depth": 1}], "current": {"id": 9, "name": "思明学生组织及社团", "depth": 2}}, "myScore": null, "myStars": null}, {"id": 311, "name": "2021“心满壹足”高三毕业联欢会", "description": "", "url": "https://image.xmyzstudent.com/community/rating_item/2026/01/28/89351f9a-9639-4c95-82b7-645045b390d3.jpeg", "averageScore": 5.0, "ratingCount": 4, "topComment": null, "breadcrumb": {"school": {"id": 1, "name": "福建省厦门第一中学（思明校区）"}, "ancestors": [{"id": 4, "name": "学生活动", "depth": 1}], "current": {"id": 12, "name": "厦门一中2021年学生活动", "depth": 2}}, "myScore": null, "myStars": null}, {"id": 287, "name": "公共部", "description": "", "url": null, "averageScore": 8.8, "ratingCount": 61, "topComment": {"id": 454, "userId": 2082, "commentText": "我爱公共！", "username": "zhongjialu", "nickname": "炸鸡柳", "createdAt": "2024-09-27T12:51:31", "likeCount": 1, "isLiked": false, "isMyComment": false, "commenterScore": 10.0, "commenterStars": 5, "imageUrls": null, "replies": null}, "breadcrumb": {"school": {"id": 1, "name": "福建省厦门第一中学（思明校区）"}, "ancestors": [{"id": 4, "name": "学生活动", "depth": 1}], "current": {"id": 10, "name": "海沧学生会部门", "depth": 2}}, "myScore": null, "myStars": null}], "/rating-community/collections": [{"id": 4, "name": "毕业晚会", "description": "", "coverUrl": "https://image.xmyzstudent.com/community/rating_collection/2026/01/06/e758a1f0-06cf-4b33-9f73-d165aec374ea.jpeg", "itemCount": 5}, {"id": 3, "name": "音乐节", "description": "", "coverUrl": "https://image.xmyzstudent.com/community/rating_collection/2026/01/06/79b147ae-1149-4fd5-bc3e-b347765ff75c.jpeg", "itemCount": 5}, {"id": 2, "name": "元旦晚会/新年晚会", "description": "", "coverUrl": "https://image.xmyzstudent.com/community/rating_collection/2026/01/06/95d55b4d-6b35-48b5-ad62-3694cb88b1eb.jpeg", "itemCount": 8}, {"id": 1, "name": "厦门一中舞纪", "description": "", "coverUrl": "https://image.xmyzstudent.com/community/rating_collection/2026/01/06/effb56a0-b8f1-409f-9307-16bb824c69ca.jpeg", "itemCount": 5}], "/rating-community/schools": [{"id": 1, "name": "福建省厦门第一中学（思明校区）"}], "/voices/questions?page=1&pageSize=10": {"records": [{"id": 1100, "content": "科技的尽头是什么", "askerIdentity": 2, "askerIdentityLabel": "高中生", "targetIdentities": [1, 2, 3, 4], "answerCount": 0, "createdAt": "2026-11-13T22:43:21", "answeredByMe": false, "mine": false, "favoritedByMe": false}, {"id": 1099, "content": "学文科真的找不到工作吗，我好焦虑啊……可是我很享受高中的文科学习………", "askerIdentity": 2, "askerIdentityLabel": "高中生", "targetIdentities": [3, 4], "answerCount": 0, "createdAt": "2026-10-30T23:06:21", "answeredByMe": false, "mine": false, "favoritedByMe": false}, {"id": 1098, "content": "你认为未来的你会比现在更幸福吗", "askerIdentity": 2, "askerIdentityLabel": "高中生", "targetIdentities": [2], "answerCount": 0, "createdAt": "2026-10-24T13:59:48", "answeredByMe": false, "mine": false, "favoritedByMe": false}, {"id": 1097, "content": "给子喜欢直男太赔钱了怎么办，感觉自己在他身上投入了很多，但是很难抽离", "askerIdentity": 2, "askerIdentityLabel": "高中生", "targetIdentities": [1, 2, 3, 4], "answerCount": 0, "createdAt": "2026-10-09T13:45:07", "answeredByMe": false, "mine": false, "favoritedByMe": false}, {"id": 1096, "content": "你感到开心吗？", "askerIdentity": 2, "askerIdentityLabel": "高中生", "targetIdentities": [1, 2, 3, 4], "answerCount": 1, "createdAt": "2026-09-26T13:12:45", "answeredByMe": false, "mine": false, "favoritedByMe": false}, {"id": 1095, "content": "未来的意义是什么？", "askerIdentity": 2, "askerIdentityLabel": "高中生", "targetIdentities": [1, 2, 3, 4], "answerCount": 1, "createdAt": "2026-09-26T12:49:23", "answeredByMe": false, "mine": false, "favoritedByMe": false}, {"id": 1094, "content": "当心理和生理不统一的时候，我该怎么办呢？我厌恶和同性之间的感情，可每次我的身体都在告诉我，你是个同性恋", "askerIdentity": 2, "askerIdentityLabel": "高中生", "targetIdentities": [1, 2, 3, 4], "answerCount": 1, "createdAt": "2026-09-26T00:19:24", "answeredByMe": false, "mine": false, "favoritedByMe": false}, {"id": 1093, "content": "经常脸红耳朵红怕在不合适的场合别人误会怎么办QWQ（紧张时、思考时、天气热时、从静止状态突然动起来时、期待时、甚至有时候莫名其妙就开始脸红耳朵红）（初中的时候就被朋友提到好几次说我耳朵很红是不是害羞了之类的）", "askerIdentity": 2, "askerIdentityLabel": "高中生", "targetIdentities": [1, 2, 3, 4], "answerCount": 0, "createdAt": "2026-09-25T23:36:10", "answeredByMe": false, "mine": false, "favoritedByMe": false}, {"id": 1092, "content": "到底要怎样才能提升自己的效率啊……是因为我真的没有实力，还是我的方法有问题？", "askerIdentity": 2, "askerIdentityLabel": "高中生", "targetIdentities": [1, 2, 3, 4], "answerCount": 0, "createdAt": "2026-09-25T22:12:27", "answeredByMe": false, "mine": false, "favoritedByMe": false}, {"id": 1091, "content": "选择死亡究竟是一种对这痛苦生活的逃避还是一种决心奔向自由的勇气？", "askerIdentity": 2, "askerIdentityLabel": "高中生", "targetIdentities": [1, 2, 3, 4], "answerCount": 1, "createdAt": "2026-09-19T15:03:01", "answeredByMe": false, "mine": false, "favoritedByMe": false}, {"id": 1090, "content": "我喜欢同性，但是一直不敢说，而且因为外貌也有点自卑，我甚至做好了孤独终老的准备，可心里还是有点不甘心，我应该向父母亲人坦白吗？", "askerIdentity": 2, "askerIdentityLabel": "高中生", "targetIdentities": [2, 3, 4], "answerCount": 0, "createdAt": "2026-09-13T13:37:57", "answeredByMe": false, "mine": false, "favoritedByMe": false}, {"id": 1089, "content": "如何判定一项实验是否违背伦理和人性", "askerIdentity": 2, "askerIdentityLabel": "高中生", "targetIdentities": [2], "answerCount": 1, "createdAt": "2026-08-31T13:41:20", "answeredByMe": false, "mine": false, "favoritedByMe": false}], "total": 71, "size": 12, "current": 1, "pages": 6}, "/debate/active": {"id": 3, "topic": "青春的遗憾更在于我本可以/我不可以", "sideAName": "正方", "sideBName": "反方", "startedAt": "2026-05-01T17:44:06", "voteDurationSeconds": 600, "locked": true, "isActive": true, "secondsLeft": 0, "debatersA": [{"id": 11, "side": "A", "name": "马跃", "position": "一辩", "displayOrder": 1}, {"id": 12, "side": "A", "name": "侯佳莹", "position": "二辩", "displayOrder": 2}, {"id": 13, "side": "A", "name": "朱梓萱", "position": "三辩", "displayOrder": 3}, {"id": 14, "side": "A", "name": "潘子娴", "position": "四辩", "displayOrder": 4}], "debatersB": [{"id": 15, "side": "B", "name": "吴尚航", "position": "一辩", "displayOrder": 1}, {"id": 16, "side": "B", "name": "苏彦兮", "position": "二辩", "displayOrder": 2}, {"id": 17, "side": "B", "name": "杨淇凯", "position": "三辩", "displayOrder": 3}, {"id": 18, "side": "B", "name": "叶永康", "position": "四辩", "displayOrder": 4}]}};

  function shouldMock(url) {
    if (!mockEnabled || !url) return false;
    try {
      var u = new URL(url, location.href);
      return u.hostname === API_HOST;
    } catch (err) {
      return false;
    }
  }

  // 统一空响应。data 用**空数组**而不是对象：
  //   - 有些接口的 data 本身就是列表，页面直接 data.filter(...) / v-for="x in data"；
  //   - 有些接口的 data 是分页对象，页面取 data.list / data.total。
  // 空数组配合下面的"缺失字段兜底"哨兵，两种形状都能走通：
  // data.filter 用真实数组方法，data.list / data.total 落到哨兵（空数组 / 空串）。
  // 若给成对象，前一种页面会把 total、page 这些数字当成列表项遍历，取 item.name 就崩了。
  function emptyPayload(url) {
    var lower = String(url || "").toLowerCase();
    // 优先返回录制的上游真实数据：用「路径」尾部匹配，兼容 query 参数差异
    try {
      var reqPath = new URL(url, location.href).pathname.toLowerCase();
      for (var key in REAL_FIXTURES) {
        if (!REAL_FIXTURES.hasOwnProperty(key)) continue;
        var fixPath = key.split("?")[0].toLowerCase();
        // 请求路径以 fixture 路径结尾（忽略 /api/v2 前缀与 query）
        if (reqPath === fixPath || reqPath.endsWith(fixPath)) {
          return { code: 200, message: "ok (real fixture)", __devAuthMockPayload: 1, data: REAL_FIXTURES[key] };
        }
      }
    } catch (e) {}

    if (lower.indexOf("permission") !== -1) {
      return { code: 200, message: "ok (dev mock)", __devAuthMockPayload: 1, data: PERMISSIONS };
    }
    if (/\/(me|profile|userinfo|current)\b/.test(lower)) {
      return { code: 200, message: "ok (dev mock)", __devAuthMockPayload: 1, data: FAKE_USER };
    }
    // 消息中心：分页结构 { records, total } + 各分类未读数
    if (/\/messages\/unread-count/.test(lower)) {
      var unread = SAMPLE_MESSAGES.filter(function (m) { return !m.isRead; });
      var counts = {
        total: unread.length,
        ticket: unread.filter(function (m) { return m.type === "ticket"; }).length,
        rating: unread.filter(function (m) { return m.type === "rating"; }).length,
        contribution: unread.filter(function (m) { return m.type === "contribution"; }).length,
        system: unread.filter(function (m) { return m.type === "system"; }).length,
      };
      return { code: 200, message: "ok (dev mock)", __devAuthMockPayload: 1, data: counts };
    }
    if (/\/messages\b/.test(lower)) {
      return {
        code: 200,
        message: "ok (dev mock)",
        __devAuthMockPayload: 1,
        data: { records: SAMPLE_MESSAGES, total: SAMPLE_MESSAGES.length },
      };
    }
    return {
      code: 200,
      message: "ok (dev mock)",
      __devAuthMockPayload: 1,
      data: [],
    };
  }

  // ---------- 3.5 缺失字段兜底 ----------
  // mock 无法预知每个接口的真实字段名：页面常直接取 data.dailyStats.length、
  // data.filter(...)、item.breadcrumb 之类。字段一缺就抛异常，整页白屏。
  // 这里给"本脚本 mock 出来的响应"套一层代理：访问不存在的字段时返回一个哨兵，
  // 它既能当空数组（.length / for..of / .forEach），也能被当方法调用（.filter(fn) → []）。
  // 只作用于带 MOCK_MARK 标记的 mock 响应，真实后端返回的数据原样透传、不受影响。
  var MOCK_MARK = "__devAuthMockPayload";
  var EMPTY = Object.freeze([]);
  var SKIP = {
    then: 1, toJSON: 1, constructor: 1, nodeType: 1, tagName: 1,
    __v_skip: 1, __v_isRef: 1, __v_raw: 1, __v_isReactive: 1, __v_isReadonly: 1,
  };
  var SENTINEL = (function () {
    var base = function () {
      return EMPTY;
    };
    var p = new Proxy(base, {
      get: function (t, k) {
        // 关键：缺失字段被强制为字符串/数字时（如 `val > 0`、`String(val)`、
        // 模板 `{{ val }}`），返回原始值而不是代理自身，否则抛
        // "Cannot convert object to primitive value"。
        if (k === Symbol.toPrimitive) return function (hint) {
          return hint === "number" ? 0 : "";
        };
        if (typeof k === "symbol") {
          return k === Symbol.iterator ? EMPTY[Symbol.iterator].bind(EMPTY) : undefined;
        }
        if (SKIP[k]) return undefined;
        if (k === "length") return 0;
        if (k === "toString" || k === "valueOf") return function () { return ""; };
        return p;
      },
      apply: function () {
        return EMPTY;
      },
    });
    return p;
  })();

  function permissive(value, cache) {
    if (value === null || typeof value !== "object") return value;
    cache = cache || new WeakMap();
    if (cache.has(value)) return cache.get(value);
    var proxy = new Proxy(value, {
      get: function (t, k, r) {
        // 同 SENTINEL：整对象被强转时返回原始值，避免 "Cannot convert object to primitive value"
        if (k === Symbol.toPrimitive) return function (hint) {
          return hint === "number" ? 0 : "";
        };
        if (typeof k === "symbol" || SKIP[k]) return Reflect.get(t, k, r);
        if (k in t) {
          var out = Reflect.get(t, k, r);
          return typeof out === "function" ? out.bind(t) : permissive(out, cache);
        }
        return SENTINEL;
      },
    });
    cache.set(value, proxy);
    return proxy;
  }

  function patchJSONParse() {
    var orig = JSON.parse;
    if (orig.__devAuthPatched) return;
    var patched = function (text, reviver) {
      var out = orig.call(JSON, text, reviver);
      if (out && typeof out === "object" && out[MOCK_MARK]) return permissive(out);
      return out;
    };
    patched.__devAuthPatched = true;
    JSON.parse = patched;
  }

  function define(obj, prop, value) {
    try {
      Object.defineProperty(obj, prop, {
        configurable: true,
        get: function () {
          return value;
        },
      });
    } catch (err) {
      /* 某些属性不可覆盖时忽略 */
    }
  }

  function patchXHR() {
    var OrigOpen = XMLHttpRequest.prototype.open;
    var OrigSend = XMLHttpRequest.prototype.send;

    XMLHttpRequest.prototype.open = function (method, url) {
      this.__devAuthUrl = url;
      return OrigOpen.apply(this, arguments);
    };

    XMLHttpRequest.prototype.send = function () {
      var self = this;
      if (!shouldMock(self.__devAuthUrl)) return OrigSend.apply(self, arguments);

      setTimeout(function () {
        var text = JSON.stringify(emptyPayload(self.__devAuthUrl));
        define(self, "readyState", 4);
        define(self, "status", 200);
        define(self, "statusText", "OK");
        define(self, "responseURL", String(self.__devAuthUrl));
        define(self, "responseText", text);
        define(
          self,
          "response",
          self.responseType === "json" ? JSON.parse(text) : text
        );
        self.getAllResponseHeaders = function () {
          return "content-type: application/json\r\n";
        };
        self.getResponseHeader = function (name) {
          return /content-type/i.test(name) ? "application/json" : null;
        };

        // axios 各版本分别依赖 onreadystatechange / onload / onloadend / 事件监听
        if (typeof self.onreadystatechange === "function") self.onreadystatechange();
        try {
          self.dispatchEvent(new Event("readystatechange"));
          self.dispatchEvent(new Event("load"));
          self.dispatchEvent(new Event("loadend"));
        } catch (err) {
          /* 忽略 */
        }
        if (typeof self.onload === "function") self.onload();
        if (typeof self.onloadend === "function") self.onloadend();
      }, 15);
    };
  }

  function patchFetch() {
    if (typeof window.fetch !== "function") return;
    var origFetch = window.fetch.bind(window);
    window.fetch = function (input, init) {
      var url = typeof input === "string" ? input : input && input.url;
      if (!shouldMock(url)) return origFetch(input, init);
      var body = JSON.stringify(emptyPayload(url));
      var resp = new Response(body, {
        status: 200,
        headers: { "Content-Type": "application/json" },
      });
      // Response.json() 走的是浏览器内部解析，不经过我们打过补丁的 JSON.parse，
      // 所以这里单独补上同样的兜底。
      var origJson = resp.json.bind(resp);
      resp.json = function () {
        return origJson().then(function (o) {
          return o && typeof o === "object" && o[MOCK_MARK] ? permissive(o) : o;
        });
      };
      return Promise.resolve(resp);
    };
  }

  // ---------- 安装 ----------
  if (enabled) {
    writeSession();
    blockTokenExpired();
    if (mockEnabled) {
      patchJSONParse();
      patchXHR();
      patchFetch();
    }
  }

  window.__devAuth = {
    __installed: true,
    enabled: enabled,
    mockEnabled: mockEnabled,
    permissions: PERMISSIONS,
    user: FAKE_USER,
    status: function () {
      console.log("[dev-auth] 会话注入:", enabled ? "开启" : "关闭");
      console.log("[dev-auth] 接口 mock:", mockEnabled ? "开启(返回空成功)" : "关闭(打线上后端)");
      console.log("[dev-auth] token:", localStorage.getItem(KEYS.token));
      console.log("[dev-auth] permissions:", localStorage.getItem(KEYS.permissions));
      return { enabled: enabled, mockEnabled: mockEnabled };
    },
    on: function () {
      writeSession();
      location.reload();
    },
    off: function () {
      clearSession();
      location.reload();
    },
    mock: function (flag) {
      localStorage.setItem(MOCK_FLAG, flag === false ? "0" : "1");
      location.reload();
    },
  };

  if (enabled) {
    console.log(
      "%c[dev-auth]%c 已注入本地登录态（仅本地走查，非真实账号）。" +
        (mockEnabled ? "接口 mock 已开启。" : "接口 mock 已关闭。") +
        " 输入 __devAuth.off() 可恢复未登录。",
      "color:#fff;background:#2563eb;padding:2px 6px;border-radius:3px",
      ""
    );
  }

  // 控制台粘贴场景：此时主 bundle 早已执行完，需要刷新才能让 Pinia 读到新会话
  if (enabled && document.readyState === "complete" && !window.__devAuthBootstrapped) {
    console.log("[dev-auth] 检测到页面已加载完成，1 秒后自动刷新以应用登录态…");
    setTimeout(function () {
      location.reload();
    }, 1000);
  }
  window.__devAuthBootstrapped = true;
})();
