import { useState } from 'react'
import { projects, type Project, type ProjectStatus } from '../data/projects'
import Reveal from './Reveal'

/**
 * 状态徽章的样式映射
 * 小白解释：不同状态给不同颜色小圆点，颜色仍取自主题变量/语义色，
 * 这里用一个查表对象集中管理，避免在 JSX 里写一堆三元判断。
 */
const STATUS_STYLE: Record<ProjectStatus, { dot: string; label: string }> = {
  已上线: { dot: 'bg-emerald-400', label: '已上线' },
  进行中: { dot: 'bg-accent-pink animate-pulse', label: '进行中' },
  规划中: { dot: 'bg-muted-foreground', label: '规划中' },
}

/** 外链小图标（内联 SVG，无额外依赖） */
function ExternalLinkIcon({ className = '' }: { className?: string }) {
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
      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
      <path d="M15 3h6v6" />
      <path d="M10 14 21 3" />
    </svg>
  )
}

/** GitHub 图标（内联 SVG） */
function GithubIcon({ className = '' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
    </svg>
  )
}

/**
 * 项目截图：负责图片加载失败时的兜底显示
 * 小白解释：和头像一个道理，万一截图地址失效，
 * 就显示渐变色块 + 项目名首字，而不是让卡片裂图。
 */
function ProjectCover({ project }: { project: Project }) {
  const [failed, setFailed] = useState(false)
  const status = STATUS_STYLE[project.status]

  return (
    <div className="relative aspect-video overflow-hidden bg-surface-elevated">
      {failed ? (
        <div className="avatar-fallback flex h-full w-full items-center justify-center text-5xl font-bold text-white">
          {project.name.trim().charAt(0) || '项'}
        </div>
      ) : (
        <img
          src={project.imageUrl}
          alt={project.imageAlt}
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
          loading="lazy" // 项目截图都在首屏之外，按 AGENTS.md 要求懒加载，加快首屏
          decoding="async"
          onError={() => setFailed(true)}
        />
      )}

      {/* 底部渐隐遮罩，让图片和卡片衔接更自然 */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-surface via-transparent to-transparent opacity-70"
      />

      {/* 左上角状态徽章 */}
      <span className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-background/70 px-3 py-1 text-xs font-medium text-foreground backdrop-blur-md">
        <span className={`h-1.5 w-1.5 rounded-full ${status.dot}`} />
        {status.label}
      </span>
    </div>
  )
}

/**
 * 单个项目卡片
 * 小白解释：一张卡片从上到下是——截图（含状态徽章）→ 名称 → 描述
 * → 技术栈标签 → 项目链接按钮（有真实链接时才出现）。
 */
function ProjectCard({ project }: { project: Project }) {
  // 是否至少配置了一个可点击链接，用于决定是否渲染整个链接区
  const hasLinks = Boolean(project.demoUrl || project.repoUrl)

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-surface transition-all duration-300 hover:-translate-y-1.5 hover:border-accent-purple/40 hover:shadow-2xl hover:shadow-purple-950/40">
      <ProjectCover project={project} />

      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-xl font-bold tracking-tight text-foreground">{project.name}</h3>
        <p className="mt-2.5 flex-1 text-sm leading-relaxed text-muted-foreground">
          {project.description}
        </p>

        {/* 技术栈标签 */}
        <ul className="mt-4 flex flex-wrap gap-2">
          {project.techStack.map((tech) => (
            <li
              key={tech}
              className="rounded-md border border-white/10 bg-surface-elevated px-2.5 py-1 text-xs font-medium text-muted-foreground"
            >
              {tech}
            </li>
          ))}
        </ul>

        {/* 链接区：只有配置了真实地址才渲染，保证页面上出现的每个链接都可点且有去向 */}
        {hasLinks && (
          <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-white/5 pt-5">
            {project.demoUrl && (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-brand-gradient inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-purple-950/40 transition-transform duration-200 hover:-translate-y-0.5"
              >
                <ExternalLinkIcon className="h-4 w-4" />
                在线预览
              </a>
            )}
            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-4 py-2 text-sm font-medium text-muted-foreground transition-colors duration-200 hover:border-white/30 hover:text-foreground"
              >
                <GithubIcon className="h-4 w-4" />
                源代码
              </a>
            )}
          </div>
        )}
      </div>
    </article>
  )
}

/**
 * Projects 项目展示板块
 * 小白解释：导航“项目介绍”就滚到这里（id="projects"）。
 * 卡片来自 data/projects.ts，网格在手机上 1 列、平板 2 列、电脑 3 列。
 */
function Projects() {
  return (
    <section
      id="projects"
      aria-labelledby="projects-title"
      className="relative overflow-hidden border-t border-white/5 py-24 md:py-32"
    >
      {/* 背景装饰光斑 */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -left-32 top-10 h-80 w-80 rounded-full bg-accent-indigo/10 blur-[120px]" />
        <div className="absolute -right-32 bottom-10 h-96 w-96 rounded-full bg-accent-pink/10 blur-[130px]" />
      </div>

      <div className="relative mx-auto max-w-6xl px-6">
        {/* ===== 板块标题 ===== */}
        <Reveal>
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-gradient">
            Selected Work
          </p>
          <div className="mt-3 flex flex-wrap items-end justify-between gap-4">
            <h2
              id="projects-title"
              className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl"
            >
              项目介绍
            </h2>
            <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
              这里挑选了我正在做与规划中的代表性项目，涵盖 Web 管理端与微信小程序。
            </p>
          </div>
        </Reveal>

        {/* ===== 项目卡片网格 ===== */}
        <div className="mt-14 grid gap-7 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3">
          {projects.map((project, index) => (
            // 每张卡阶梯延迟进入；h-full 保证同一行卡片高度一致
            <Reveal key={project.id} delay={index * 110} className="h-full">
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projects
