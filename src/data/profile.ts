/**
 * 个人资料数据文件（全站“你是谁”的唯一信息源）
 * 小白解释：把姓名、简介、头像、详细介绍这些会经常改的内容集中放在这里，
 * 组件只负责“排版显示”，不直接写死文字。
 * 以后你要换成自己的真实信息，只需要改这一个文件，不用碰组件代码。
 */

/** 个人资料的数据形状（TypeScript 接口：规定每一项必须是什么类型） */
export interface Profile {
  /** 你的名字或昵称，会以渐变色大字和导航 Logo 展示 */
  name: string
  /** 一句话自我介绍，显示在大标题下方 */
  intro: string
  /** “关于我”板块的详细介绍，数组里每一项是一个自然段 */
  bio: string[]
  /** 头像图片地址：默认使用 AI 生成的风格化头像，正式上线前建议换成自己的真实照片 */
  avatarUrl: string
  /** 图片加载失败或读屏软件朗读时使用的替代说明（无障碍要求） */
  avatarAlt: string
}

/**
 * 站点主人的资料配置
 * 想修改个人信息时，直接替换引号里的内容即可（注意保留引号和逗号）。
 */
export const profile: Profile = {
  name: '小马哥',
  intro:
    '你好，我是一名热爱技术的前端开发者，专注于使用 React 与 TypeScript 构建简洁、高性能的 Web 应用。这里集中展示我的项目作品、技术栈与联系方式，欢迎一起交流与合作。',
  // 详细介绍：每一段对应页面上的一个自然段，可自由增删
  bio: [
    '我是小马哥，一名正在快速成长的前端开发者，喜欢把想法做成真正能用的产品。日常主力技术栈是 React + TypeScript + Vite + Tailwind CSS，同时也在系统学习微信小程序与 Node.js，目标是独立完成“小程序 + Web 管理端”的完整一套系统。',
    '我相信好产品来自细节：清晰的信息结构、顺手的交互、可靠的类型与构建。除了写代码，我也喜欢整理学习笔记，把复杂问题拆成小白也能看懂的步骤，并在实践中持续补齐工程化、联调与部署能力。',
  ],
  // 由文生图服务生成的深色科技风头像（URL 中的 prompt 已做编码处理）
  avatarUrl:
    'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Modern%20flat%20vector%20illustration%20avatar%20portrait%20of%20a%20friendly%20young%20Asian%20software%20developer%2C%20head%20and%20shoulders%2C%20minimal%20geometric%20style%2C%20dark%20charcoal%20background%2C%20glowing%20indigo%20violet%20and%20pink%20gradient%20rim%20light%2C%20subtle%20technology%20elements%2C%20clean%20high%20detail%2C%20centered%20composition&image_size=square_hd',
  avatarAlt: '小马哥的头像',
}
