import { useState } from 'react'
import { contactEmail, socialLinks, type SocialIcon } from '../data/contact'
import Reveal from './Reveal'

/** 信封图标（邮箱用） */
function MailIcon({ className = '' }: { className?: string }) {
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
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <path d="m22 7-10 6L2 7" />
    </svg>
  )
}

/** 复制成功的对勾图标 */
function CheckIcon({ className = '' }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M20 6 9 17l-5-5" />
    </svg>
  )
}

/** 复制图标 */
function CopyIcon({ className = '' }: { className?: string }) {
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
      <rect x="9" y="9" width="13" height="13" rx="2" />
      <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
    </svg>
  )
}

/** GitHub 品牌图标 */
function GithubIcon({ className = '' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
    </svg>
  )
}

/** 通用外链/地球图标（用于掘金、知乎等没有内置品牌图标的平台） */
function LinkIcon({ className = '' }: { className?: string }) {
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
      <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
      <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
    </svg>
  )
}

/** 按数据里的 icon 字段返回对应图标节点 */
function renderSocialIcon(icon: SocialIcon, className: string) {
  return icon === 'github' ? <GithubIcon className={className} /> : <LinkIcon className={className} />
}

/**
 * Contact 联系方式板块
 * 小白解释：导航“关于我 → 联系方式”会滚到这里（id="contact"）。
 * 核心是邮箱：点“发送邮件”唤起邮件客户端，点“复制邮箱”一键复制并给出反馈；
 * 下面的社交按钮只显示填了真实链接的平台，空链接自动隐藏。
 */
function Contact() {
  // copied：邮箱是否刚复制成功，用来切换按钮文案和图标
  const [copied, setCopied] = useState(false)

  /** 复制邮箱到剪贴板，并在 2 秒内显示“已复制”反馈 */
  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contactEmail)
      setCopied(true)
      // 2 秒后恢复按钮原状；用 window.setTimeout 避免类型歧义
      window.setTimeout(() => setCopied(false), 2000)
    } catch {
      // 极少数非安全上下文/权限被拒时静默处理，邮箱仍可手动选择复制
      setCopied(false)
    }
  }

  // 只保留填了真实地址的社交链接，从数据层面杜绝死链
  const visibleSocials = socialLinks.filter((item) => item.href.trim() !== '')

  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="relative overflow-hidden border-t border-white/5 py-24 md:py-32"
    >
      {/* 背景装饰光斑 */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute left-1/2 top-0 h-80 w-[40rem] -translate-x-1/2 rounded-full bg-accent-purple/10 blur-[130px]" />
        <div className="absolute -bottom-32 -left-24 h-80 w-80 rounded-full bg-accent-indigo/10 blur-[120px]" />
      </div>

      <div className="relative mx-auto max-w-3xl px-6 text-center">
        <Reveal>
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-gradient">
            Get In Touch
          </p>
          <h2
            id="contact-title"
            className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl"
          >
            联系方式
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            有项目合作、工作机会或技术交流，都欢迎给我发邮件，
            也可以在下面的平台找到我。
          </p>
        </Reveal>

        {/* 联系主卡片 */}
        <Reveal delay={120}>
          <div className="mt-12 rounded-3xl border border-white/10 bg-surface p-8 shadow-2xl shadow-black/30 sm:p-12">
            {/* 邮箱地址展示 */}
            <div className="flex items-center justify-center gap-3 text-muted-foreground">
              <MailIcon className="h-5 w-5 text-accent-purple" />
              <span className="text-sm sm:text-base">我的邮箱</span>
            </div>
            <p className="mt-3 break-all text-xl font-semibold text-foreground sm:text-2xl">
              {contactEmail}
            </p>

            {/* 两个主动作：发邮件（主） + 复制邮箱（次） */}
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a
                className="btn-gradient w-full sm:w-auto"
                href={`mailto:${contactEmail}`}
              >
                <MailIcon className="h-4 w-4" />
                发送邮件
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/15 px-7 py-3 text-sm font-semibold text-muted-foreground transition-colors duration-200 hover:border-white/30 hover:text-foreground sm:w-auto"
                aria-live="polite"
              >
                {copied ? (
                  <>
                    <CheckIcon className="h-4 w-4 text-emerald-400" />
                    已复制
                  </>
                ) : (
                  <>
                    <CopyIcon className="h-4 w-4" />
                    复制邮箱
                  </>
                )}
              </button>
            </div>

            {/* 社交平台：仅当配置了真实链接时才出现 */}
            {visibleSocials.length > 0 && (
              <div className="mt-10 border-t border-white/5 pt-8">
                <p className="text-sm text-muted-foreground">也可以在这些平台找到我</p>
                <ul className="mt-5 flex flex-wrap items-center justify-center gap-3">
                  {visibleSocials.map((item) => (
                    <li key={item.id}>
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={item.label}
                        title={item.label}
                        className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-surface-elevated text-muted-foreground transition-all duration-200 hover:-translate-y-1 hover:border-accent-purple/60 hover:text-foreground"
                      >
                        {renderSocialIcon(item.icon, 'h-5 w-5')}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  )
}

export default Contact
