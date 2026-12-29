/**
 * 联系方式数据文件
 * 小白解释：把邮箱、GitHub、社交媒体等集中在这里，
 * Contact 板块和 Footer 都会读取它，改一处全站生效。
 *
 * ⚠️ 投产前务必替换成你自己的真实信息：
 * - contactEmail：换成真实邮箱（页面上的“发送邮件”会用 mailto: 唤起邮件客户端）；
 * - socialLinks 里每一项的 href：填真实主页地址；
 *   留空字符串 '' 的平台会被前端自动隐藏，不会显示死链。
 */

/** 社交链接支持的图标类型（决定用哪个 SVG 小图标） */
export type SocialIcon = 'github' | 'link'

/** 单个社交/平台链接的数据形状 */
export interface SocialLink {
  /** 唯一标识 */
  id: string
  /** 平台名称，例如 GitHub / 掘金 / 知乎 */
  label: string
  /** 主页地址；留空 '' 表示“暂不展示” */
  href: string
  /** 图标样式 */
  icon: SocialIcon
}

/** 联系邮箱（占位邮箱使用 example.com 保留域名，仅用于开发演示，不会误投） */
export const contactEmail = 'your-email@example.com'

/**
 * 社交平台链接列表
 * 目前 href 均为空，因此页面暂不显示这些按钮；
 * 你填入真实地址（例如 https://github.com/你的用户名）后会自动出现。
 */
export const socialLinks: SocialLink[] = [
  { id: 'github', label: 'GitHub', href: '', icon: 'github' },
  { id: 'juejin', label: '掘金', href: '', icon: 'link' },
  { id: 'zhihu', label: '知乎', href: '', icon: 'link' },
  { id: 'blog', label: '个人博客', href: '', icon: 'link' },
]
