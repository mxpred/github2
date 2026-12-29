/**
 * 项目数据文件（作品集中“项目展示”卡片的唯一数据来源）
 * 小白解释：每一个对象就是一张项目卡片。
 * 想新增项目：复制任意一段 { ... }，改内容后在数组末尾加个逗号即可；
 * 想删除项目：删掉对应那一整段。
 *
 * ⚠️ 投产前请务必把下面的“初始内容”替换成你自己的真实项目：
 * - imageUrl：正式项目建议把截图放到 public/projects/ 目录，
 *   然后把地址写成 '/projects/xxx.png'（本地图片加载更快、最稳定）；
 * - demoUrl / repoUrl：没有真实地址就留空字符串 '' 或删掉这一行，
 *   卡片会自动隐藏对应的按钮，绝不出现点了没反应的死链；
 * - status：'已上线' | '进行中' | '规划中' 三选一，决定徽章样式。
 */

/** 项目状态的字面量联合类型（限定只能填这三个值，写错会被 TypeScript 提醒） */
export type ProjectStatus = '已上线' | '进行中' | '规划中'

/** 单个项目的数据形状 */
export interface Project {
  /** 唯一标识，用作 React 列表 key */
  id: string
  /** 项目名称 */
  name: string
  /** 简短描述：一两句话讲清项目是做什么的、解决什么问题 */
  description: string
  /** 项目截图地址 */
  imageUrl: string
  /** 图片替代文字（无障碍 + SEO） */
  imageAlt: string
  /** 技术栈标签数组 */
  techStack: string[]
  /** 项目状态徽章 */
  status: ProjectStatus
  /** 在线演示地址（可选）；留空则不显示“在线预览”按钮 */
  demoUrl?: string
  /** 源代码仓库地址（可选）；留空则不显示“源代码”按钮 */
  repoUrl?: string
}

/**
 * 项目列表（顺序即卡片展示顺序）
 * 注意：以下为贴合当前学习/目标方向的初始示例，图片由文生图生成，
 * 正式上线前请替换为真实项目截图与真实链接。
 */
export const projects: Project[] = [
  {
    id: 'portfolio-website',
    name: '个人作品集网站',
    description:
      '你正在浏览的这个网站本身：React + TypeScript + Vite + Tailwind CSS 构建的深色主题单页作品集，含锚点导航、滚动动画与移动端适配。',
    imageUrl:
      'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Dark%20modern%20personal%20portfolio%20website%20UI%20screenshot%20on%20laptop%20screen%2C%20hero%20with%20big%20headline%20and%20circular%20developer%20avatar%2C%20indigo%20purple%20pink%20gradient%20accents%2C%20React%20Tailwind%20design%2C%20clean%20professional%2C%20high%20detail%20interface%20mockup&image_size=landscape_16_9',
    imageAlt: '个人作品集网站首页界面示意图',
    techStack: ['React', 'TypeScript', 'Vite', 'Tailwind CSS'],
    status: '进行中',
    // demoUrl: 'https://你的线上地址',
    // repoUrl: 'https://github.com/你的用户名/个人作品集',
  },
  {
    id: 'admin-dashboard',
    name: '运营数据管理后台',
    description:
      '面向 Web 管理端的后台系统规划：登录鉴权、数据看板、图表统计、内容与用户管理，组件化表格与表单，为真实业务数据接入做准备。',
    imageUrl:
      'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Dark%20themed%20web%20admin%20dashboard%20UI%20screenshot%2C%20sidebar%20navigation%2C%20data%20analytics%20charts%20and%20KPI%20cards%2C%20indigo%20violet%20accent%20colors%2C%20clean%20SaaS%20management%20system%20interface%2C%20high%20detail%20mockup&image_size=landscape_16_9',
    imageAlt: '运营数据管理后台界面示意图',
    techStack: ['React', 'TypeScript', 'Node.js', 'RESTful API'],
    status: '规划中',
  },
  {
    id: 'wechat-miniprogram',
    name: '微信小程序商城',
    description:
      '配套的微信小程序端规划：商品浏览、购物车、下单与订单查询，与 Web 管理端共享同一套后端接口和数据，形成完整业务闭环。',
    imageUrl:
      'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=WeChat%20mini%20program%20mobile%20e-commerce%20app%20UI%20on%20smartphone%2C%20product%20cards%20and%20bottom%20tab%20bar%2C%20dark%20theme%20with%20purple%20pink%20gradient%20accents%2C%20clean%20modern%20Chinese%20app%20interface%20mockup%2C%20high%20detail&image_size=landscape_16_9',
    imageAlt: '微信小程序商城界面示意图',
    techStack: ['微信小程序', 'TypeScript', 'Node.js', 'RESTful API'],
    status: '规划中',
  },
]
