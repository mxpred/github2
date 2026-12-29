import { useEffect, useState } from 'react'
import { profile } from '../data/profile'

/** 单个导航项的数据结构：文字 + 锚点地址；children 表示它的二级菜单 */
export interface NavItem {
  label: string
  href: string
  /** 可选的二级菜单项（例如“关于我”下面放“联系方式”） */
  children?: NavItem[]
}

/**
 * 导航菜单项配置（集中管理，顺序就是显示顺序）
 * 小白解释：href="#about" 表示跳转到页面中 id="about" 的板块。
 * 现在的结构是：首页 → 项目介绍 → 关于我（悬停/展开后里面有“联系方式”）。
 * 以后想调整顺序，直接剪切粘贴这个数组里的整段即可；
 * 想给某个项加二级菜单，就在它的 children 里继续加 { label, href }。
 * 目前 #home 已存在；#projects/#about/#contact 将在后续步骤创建，
 * 对应板块上线后链接即自动生效。
 */
export const NAV_ITEMS: NavItem[] = [
  { label: '首页', href: '#home' },
  { label: '项目介绍', href: '#projects' },
  {
    label: '关于我',
    href: '#about',
    // 联系方式作为“关于我”的二级菜单
    children: [{ label: '联系方式', href: '#contact' }],
  },
]

/**
 * 向下小箭头图标（内联 SVG，不额外安装图标库）
 * @param className 控制尺寸/旋转的 Tailwind 类
 */
function ChevronDownIcon({ className = '' }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="m6 9 6 6 6-6" />
    </svg>
  )
}

/**
 * Header 顶部导航组件
 * 小白解释：就是网页最顶上那条固定不动的导航栏。
 * 电脑端：左边是名字 Logo，右边横向菜单；“关于我”鼠标移上去会弹出二级菜单。
 * 手机端：菜单收进右上角“汉堡按钮”，展开后“关于我”右侧还有个小箭头，
 *         点箭头可以再展开里面的“联系方式”。
 * 另外，页面向下滚动后，导航条会变成半透明毛玻璃，文字始终清晰。
 */
function Header() {
  // scrolled：页面是否已向下滚动超过 12px，用来切换导航条背景样式
  const [scrolled, setScrolled] = useState(false)
  // menuOpen：手机端整个下拉菜单是否展开
  const [menuOpen, setMenuOpen] = useState(false)
  // submenuOpen：手机端“关于我”的二级菜单是否展开
  const [submenuOpen, setSubmenuOpen] = useState(false)

  /** 关闭手机端菜单时，连同二级菜单一起收起，保证下次打开是干净状态 */
  const closeMobileMenu = () => {
    setMenuOpen(false)
    setSubmenuOpen(false)
  }

  // 监听窗口滚动：滚动位置变化时更新 scrolled 状态
  useEffect(() => {
    /** 读取当前滚动距离并同步状态 */
    const handleScroll = () => setScrolled(window.scrollY > 12)
    handleScroll() // 页面刷新时如果已经滚到中间，也要立即正确显示背景
    window.addEventListener('scroll', handleScroll, { passive: true })
    // 组件卸载时移除监听，防止内存泄漏
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // 按下 Esc 键时收起手机菜单（键盘可访问性）
  useEffect(() => {
    /** 处理键盘按键 */
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closeMobileMenu()
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])

  // 窗口被拉宽到电脑断点（768px）以上时，自动收起手机菜单
  useEffect(() => {
    /** 尺寸变化时校正菜单状态 */
    const handleResize = () => {
      if (window.innerWidth >= 768) closeMobileMenu()
    }
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'border-b border-white/10 bg-background/80 shadow-[0_10px_30px_-12px_rgba(0,0,0,0.8)] backdrop-blur-md'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      {/* 导航条主体：限制最大宽度并居中，左右留白 */}
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6 md:h-20">
        {/* ===== 左侧品牌 Logo：点击回到首页顶部 ===== */}
        <a href="#home" aria-label="回到首页" className="group flex items-center gap-2.5">
          {/* 渐变方块里放名字的第一个字（小马哥 → 小） */}
          <span className="bg-brand-gradient flex h-9 w-9 items-center justify-center rounded-xl text-base font-bold text-white shadow-lg transition-transform duration-300 group-hover:scale-105">
            {profile.name.trim().charAt(0) || '我'}
          </span>
          <span className="text-lg font-bold tracking-tight text-foreground">
            {profile.name}
          </span>
        </a>

        {/* ===== 桌面端横向导航（手机端隐藏） ===== */}
        <nav aria-label="主导航" className="hidden items-center gap-8 md:flex">
          {NAV_ITEMS.map((item) =>
            item.children ? (
              // 含二级菜单的项：用 group 作为“悬停热区”，鼠标移到“关于我”或弹层上都保持展开
              <div key={item.href} className="group relative">
                <a href={item.href} className="relative inline-flex items-center text-sm font-medium text-muted-foreground transition-colors duration-200 hover:text-foreground after:absolute after:-bottom-1.5 after:left-0 after:h-0.5 after:w-0 after:rounded-full after:bg-accent-pink after:transition-all after:duration-300 after:content-[''] hover:after:w-full">
                  {item.label}
                  <ChevronDownIcon className="ml-1 h-3.5 w-3.5 opacity-70 transition-transform duration-300 group-hover:rotate-180" />
                </a>

                {/* 二级下拉面板：默认透明不可点；悬停父项或键盘聚焦时显示 */}
                <div className="invisible absolute right-0 top-full z-50 w-44 translate-y-1 pt-3 opacity-0 transition-all duration-200 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100">
                  <ul className="rounded-xl border border-white/10 bg-surface/95 p-1.5 shadow-2xl shadow-black/60 backdrop-blur-md">
                    {item.children.map((child) => (
                      <li key={child.href}>
                        <a
                          href={child.href}
                          className="block rounded-lg px-4 py-2.5 text-sm text-muted-foreground transition-colors hover:bg-white/10 hover:text-foreground"
                        >
                          {child.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ) : (
              // 普通一级项
              <a key={item.href} href={item.href} className="relative inline-flex items-center text-sm font-medium text-muted-foreground transition-colors duration-200 hover:text-foreground after:absolute after:-bottom-1.5 after:left-0 after:h-0.5 after:w-0 after:rounded-full after:bg-accent-pink after:transition-all after:duration-300 after:content-[''] hover:after:w-full">
                {item.label}
              </a>
            ),
          )}
        </nav>

        {/* ===== 手机端汉堡按钮（电脑端隐藏），三条线点击变 X ===== */}
        <button
          type="button"
          className="flex h-10 w-10 items-center justify-center rounded-lg text-foreground transition-colors hover:bg-white/10 md:hidden"
          aria-label={menuOpen ? '关闭导航菜单' : '打开导航菜单'}
          aria-expanded={menuOpen}
          aria-controls="mobile-nav"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span className="relative block h-4 w-6" aria-hidden="true">
            {/* 上线 */}
            <span
              className={`absolute left-0 h-0.5 w-full rounded-full bg-current transition-all duration-300 ${
                menuOpen ? 'top-1/2 -translate-y-1/2 rotate-45' : 'top-0'
              }`}
            />
            {/* 中线：展开时淡出 */}
            <span
              className={`absolute left-0 top-1/2 h-0.5 w-full -translate-y-1/2 rounded-full bg-current transition-all duration-300 ${
                menuOpen ? 'opacity-0' : 'opacity-100'
              }`}
            />
            {/* 下线 */}
            <span
              className={`absolute left-0 h-0.5 w-full rounded-full bg-current transition-all duration-300 ${
                menuOpen ? 'top-1/2 -translate-y-1/2 -rotate-45' : 'bottom-0'
              }`}
            />
          </span>
        </button>
      </div>

      {/* ===== 手机端下拉菜单（仅展开时渲染） ===== */}
      {menuOpen && (
        <nav
          id="mobile-nav"
          aria-label="移动端导航"
          className="animate-menu-in border-b border-white/10 bg-background/95 px-6 pb-4 pt-2 backdrop-blur-md md:hidden"
        >
          <ul className="flex flex-col">
            {NAV_ITEMS.map((item) => (
              <li key={item.href} className="border-b border-white/5 last:border-b-0">
                {item.children ? (
                  // 含二级菜单的项：左边文字本身是链接（跳 #about），右边箭头单独控制展开
                  <div className="flex items-center">
                    <a
                      href={item.href}
                      // 点击“关于我”文字直接跳转并收起整个菜单
                      onClick={closeMobileMenu}
                      className="flex-1 py-3.5 text-base font-medium text-muted-foreground transition-colors hover:text-foreground"
                    >
                      {item.label}
                    </a>
                    <button
                      type="button"
                      aria-label={submenuOpen ? `收起${item.label}子菜单` : `展开${item.label}子菜单`}
                      aria-expanded={submenuOpen}
                      aria-controls={`mobile-sub-${item.href.slice(1)}`}
                      onClick={() => setSubmenuOpen((open) => !open)}
                      className="flex h-10 w-10 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-white/10 hover:text-foreground"
                    >
                      <ChevronDownIcon
                        className={`h-5 w-5 transition-transform duration-300 ${
                          submenuOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                  </div>
                ) : (
                  // 普通一级项
                  <a
                    href={item.href}
                    onClick={closeMobileMenu}
                    className="block py-3.5 text-base font-medium text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {item.label}
                  </a>
                )}

                {/* 移动端二级菜单：手风琴展开，左侧竖线表示层级从属 */}
                {item.children && submenuOpen && (
                  <ul
                    id={`mobile-sub-${item.href.slice(1)}`}
                    className="animate-menu-in pb-2"
                  >
                    {item.children.map((child) => (
                      <li key={child.href}>
                        <a
                          href={child.href}
                          onClick={closeMobileMenu}
                          className="block border-l-2 border-accent-purple/60 py-2.5 pl-4 text-sm text-muted-foreground transition-colors hover:text-foreground"
                        >
                          {child.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  )
}

export default Header
