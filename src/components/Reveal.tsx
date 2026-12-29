import { useEffect, useRef, useState, type ReactNode } from 'react'

/** Reveal 组件的入参类型 */
interface RevealProps {
  /** 被包裹、需要在滚动进入屏幕时播放动画的内容 */
  children: ReactNode
  /** 额外的 className，用于控制布局/间距（动画类由组件自己加） */
  className?: string
  /** 动画延迟（毫秒），用来让一排元素依次出现，形成层次感 */
  delay?: number
}

/**
 * Reveal 滚动显现容器（全站可复用的“滚动动画积木”）
 * 小白解释：包在它里面的内容，一开始是“透明且偏下”的，
 * 当你向下滚动、这块内容进入屏幕时，它会自动淡入并上移归位，只播放一次。
 * 原理：用浏览器自带的 IntersectionObserver（ intersections = 交叉观察）
 * 盯着元素和屏幕的交点，无需任何动画库，性能好、体积小。
 */
function Reveal({ children, className = '', delay = 0 }: RevealProps) {
  // 指向外层 div，用来交给观察器监视
  const ref = useRef<HTMLDivElement>(null)
  // 是否已进入过视口；true 后加上 is-visible 类触发 CSS 过渡
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const element = ref.current
    if (!element) return

    // 极端老旧浏览器不支持观察器时，直接显示内容，保证不“消失”
    if (typeof IntersectionObserver === 'undefined') {
      setVisible(true)
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          // 进入视口 15% 以上（且底部提前 40px 触发，体验更顺滑）就显现
          if (entry.isIntersecting) {
            setVisible(true)
            // 只播放一次：显现后立刻停止观察
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.15, rootMargin: '0px 0px -40px 0px' },
    )

    observer.observe(element)
    // 组件卸载时断开观察，避免泄漏
    return () => observer.disconnect()
  }, [])

  return (
    <div
      ref={ref}
      className={`reveal ${visible ? 'is-visible' : ''} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  )
}

export default Reveal
