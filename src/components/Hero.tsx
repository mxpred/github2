import { useState } from 'react'
import { profile } from '../data/profile'

/**
 * Hero 首屏组件
 * 小白解释：这是网站打开后第一眼看到的区域，包含三块内容——
 * 1）大标题（名字用渐变高亮）；2）一段简介；3）右侧/下方的头像。
 * 布局策略：电脑端左右两栏（文字在左、头像在右），
 * 手机端自动变成上下单栏（文字在上、头像在下），并自动居中。
 * 所有颜色都使用 index.css 里定义好的主题变量对应的 Tailwind token，
 * 不在组件里硬编码颜色，保证全站风格统一。
 */
function Hero() {
  // 记录头像是否加载成功。初始按“能加载”处理，
  // 一旦图片地址失效触发 onError，就切换成渐变首字母兜底，避免显示裂图。
  const [avatarFailed, setAvatarFailed] = useState(false)

  // 兜底头像上显示名字的第一个字符；取不到名字时用“我”
  const fallbackLetter = profile.name.trim().charAt(0) || '我'

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden px-6 py-24"
    >
      {/* ===== 背景装饰光斑（纯装饰，对读屏软件隐藏） ===== */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -left-32 -top-32 h-[28rem] w-[28rem] rounded-full bg-accent-indigo/20 blur-[120px]" />
        <div className="absolute -bottom-40 -right-24 h-[30rem] w-[30rem] rounded-full bg-accent-pink/15 blur-[130px]" />
        <div className="absolute left-1/2 top-1/3 h-72 w-72 -translate-x-1/2 rounded-full bg-accent-purple/10 blur-[110px]" />
      </div>

      {/* ===== 内容容器：grid 在 md 及以上变成两列 ===== */}
      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-14 md:grid-cols-2 md:gap-10 lg:gap-16">
        {/* ---------- 左侧：文案 ---------- */}
        <div className="text-center md:text-left">
          {/* 顶部小徽标：带一个呼吸感小圆点 */}
          <p
            className="animate-fade-up inline-flex items-center gap-2 rounded-full border border-white/10 bg-surface px-4 py-1.5 text-sm text-muted-foreground"
          >
            <span className="h-2 w-2 animate-pulse rounded-full bg-accent-pink" />
            你好，欢迎来到我的个人主页
          </p>

          {/*
            大标题：普通白字 + 渐变姓名。
            whitespace-nowrap 强制“你好，我是小马哥”始终在同一行不换行；
            字号用 clamp + 断点控制：手机单列时随屏宽缩放保证放得下，
            进入电脑左右两栏后按栏宽逐级放大（避免在半栏里溢出）。
          */}
          <h1
            className="animate-fade-up mt-6 whitespace-nowrap text-[clamp(1.85rem,8.5vw,2.25rem)] font-bold leading-[1.12] tracking-tight md:text-4xl lg:text-5xl xl:text-6xl"
            style={{ animationDelay: '80ms' }}
          >
            你好，我是<span className="text-gradient">{profile.name}</span>
          </h1>

          {/* 简介段落 */}
          <p
            className="animate-fade-up mx-auto mt-6 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg md:mx-0"
            style={{ animationDelay: '160ms' }}
          >
            {profile.intro}
          </p>
        </div>

        {/* ---------- 右侧：头像 ---------- */}
        <div
          className="animate-fade-up flex justify-center md:justify-end"
          style={{ animationDelay: '240ms' }}
        >
          {/* float 动画放在最外层，避免和入场动画互相覆盖 */}
          <div className="animate-float relative">
            {/* 背后的彩色光晕 */}
            <div aria-hidden="true" className="avatar-halo absolute inset-0 rounded-full" />

            {/* 渐变描边环：p-[3px] 让内层图片与外圈留出 3px 渐变边 */}
            <div className="avatar-ring relative rounded-full p-[3px]">
              <div className="relative h-56 w-56 overflow-hidden rounded-full bg-surface sm:h-72 sm:w-72 lg:h-80 lg:w-80">
                {avatarFailed ? (
                  // 图片失败时的兜底：渐变底 + 名字首字
                  <div
                    className="avatar-fallback flex h-full w-full items-center justify-center text-6xl font-bold text-white"
                    aria-hidden="true"
                  >
                    {fallbackLetter}
                  </div>
                ) : (
                  /*
                    头像位于首屏（LCP 关键内容），所以用 loading="eager" 立即加载
                    （AGENTS.md 的懒加载要求适用于首屏之外的内容图片，如项目截图）。
                  */
                  <img
                    src={profile.avatarUrl}
                    alt={profile.avatarAlt}
                    className="h-full w-full object-cover"
                    loading="eager"
                    decoding="async"
                    onError={() => setAvatarFailed(true)}
                  />
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
