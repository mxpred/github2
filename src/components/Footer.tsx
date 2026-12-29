import { NAV_ITEMS } from './Header'
import { profile } from '../data/profile'
import { contactEmail } from '../data/contact'

/**
 * Footer 页脚组件
 * 小白解释：页面最底部的一栏。左边是品牌与简介，
 * 中间是快速导航（直接复用 Header 里同一份导航数据，保证永远一致），
 * 右边是邮箱入口；最底下是版权年份和“回到顶部”。
 */
function Footer() {
  // 年份自动取当前年份，明年也不用手动改版权
  const year = new Date().getFullYear()

  // 把带二级菜单的导航“拍平”成一行行链接：关于我之后也带上“联系方式”
  const flatNav = NAV_ITEMS.flatMap((item) =>
    item.children ? [item, ...item.children] : [item],
  )

  return (
    <footer className="border-t border-white/10 bg-background">
      {/* ===== 上部：三列信息 ===== */}
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-14 sm:grid-cols-2 md:grid-cols-3">
        {/* 品牌列 */}
        <div>
          <a href="#home" aria-label="回到首页" className="group flex items-center gap-2.5">
            <span className="bg-brand-gradient flex h-9 w-9 items-center justify-center rounded-xl text-base font-bold text-white">
              {profile.name.trim().charAt(0) || '我'}
            </span>
            <span className="text-lg font-bold text-foreground">{profile.name}</span>
          </a>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">
            用 React 与 TypeScript 把想法做成真正可用的产品，持续学习，持续交付。
          </p>
        </div>

        {/* 快速导航列 */}
        <nav aria-label="页脚导航">
          <h3 className="text-sm font-semibold uppercase tracking-wider text-foreground">
            快速导航
          </h3>
          <ul className="mt-4 space-y-2.5">
            {flatNav.map((item) => (
              <li key={`${item.href}-${item.label}`}>
                <a
                  href={item.href}
                  className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* 联系方式列 */}
        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wider text-foreground">
            联系
          </h3>
          <a
            href={`mailto:${contactEmail}`}
            className="mt-4 block break-all text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            {contactEmail}
          </a>
          <a
            href="#contact"
            className="mt-3 inline-block text-sm font-medium text-accent-purple transition-colors hover:text-accent-pink"
          >
            查看全部联系方式 →
          </a>
        </div>
      </div>

      {/* ===== 底部版权条 ===== */}
      <div className="border-t border-white/5">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-6 py-6 text-sm text-muted-foreground sm:flex-row">
          <p>
            © {year} {profile.name}. 保留所有权利。
          </p>
          <div className="flex items-center gap-4">
            <span>使用 React + TypeScript + Tailwind CSS 构建</span>
            {/* 回到顶部：纯锚点实现，无需写 JS 滚动逻辑 */}
            <a
              href="#home"
              className="rounded-full border border-white/10 px-3 py-1 text-xs transition-colors hover:border-white/30 hover:text-foreground"
            >
              回到顶部 ↑
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
