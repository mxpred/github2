import { profile } from '../data/profile'
import { skillCategories } from '../data/skills'
import Reveal from './Reveal'

/**
 * About 关于我板块
 * 小白解释：导航点“关于我”就会平滑滚动到这里（section 的 id="about"）。
 * 左边是多段详细自我介绍（文字来自 profile.bio），
 * 右边是技能标签卡片（数据来自 skills.ts，按分类展示）。
 * 电脑端左右两栏，手机端自动上下堆叠；滚动进入时内容会依次淡入。
 */
function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="relative overflow-hidden border-t border-white/5 py-24 md:py-32"
    >
      {/* 克制的背景光斑（纯装饰，读屏隐藏），位置与 Hero 错开 */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -right-32 top-1/4 h-[26rem] w-[26rem] rounded-full bg-accent-purple/10 blur-[120px]" />
        <div className="absolute -left-24 bottom-0 h-72 w-72 rounded-full bg-accent-indigo/10 blur-[110px]" />
      </div>

      <div className="relative mx-auto max-w-6xl px-6">
        {/* ===== 板块标题 ===== */}
        <Reveal>
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-gradient">
            About Me
          </p>
          <h2
            id="about-title"
            className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl"
          >
            关于我
          </h2>
        </Reveal>

        <div className="mt-14 grid items-start gap-12 lg:mt-16 lg:grid-cols-2 lg:gap-16">
          {/* ===== 左侧：详细介绍 ===== */}
          <Reveal>
            <div className="space-y-5 text-base leading-relaxed text-muted-foreground sm:text-lg">
              {profile.bio.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            {/* 一句话价值主张：用渐变强调，填补介绍与技能之间的视觉节奏 */}
            <div className="mt-8 rounded-2xl border border-white/10 bg-surface p-6">
              <p className="text-base font-medium leading-relaxed text-foreground">
                「 保持好奇，把每一个需求都当成真实产品来打磨。 」
              </p>
            </div>
          </Reveal>

          {/* ===== 右侧：技能列表卡片 ===== */}
          <Reveal delay={120}>
            <div className="rounded-2xl border border-white/10 bg-surface p-6 shadow-2xl shadow-black/30 sm:p-8">
              <h3 className="flex items-center gap-2.5 text-lg font-bold text-foreground">
                <span className="bg-brand-gradient h-5 w-1.5 rounded-full" />
                技能栈
              </h3>

              <div className="mt-7 space-y-7">
                {skillCategories.map((category) => (
                  <div key={category.title}>
                    {/* 分类标题：渐变小圆点 + 名称（用 h4 保持“h2 关于我 → h3 技能栈 → h4 分类”的大纲） */}
                    <h4 className="flex items-center gap-2 text-sm font-semibold text-foreground">
                      <span className="h-1.5 w-1.5 rounded-full bg-accent-pink" />
                      {category.title}
                    </h4>
                    {/* 技能标签：自动换行，手机端不会溢出 */}
                    <ul className="mt-3 flex flex-wrap gap-2.5">
                      {category.items.map((skill) => (
                        <li
                          key={skill}
                          className="cursor-default rounded-full border border-white/10 bg-surface-elevated px-3.5 py-1.5 text-sm text-muted-foreground transition-all duration-200 hover:-translate-y-0.5 hover:border-accent-purple/60 hover:text-foreground"
                        >
                          {skill}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

export default About
