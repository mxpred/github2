import Header from './components/Header'
import Hero from './components/Hero'
import About from './components/About'
import Projects from './components/Projects'
import Contact from './components/Contact'
import Footer from './components/Footer'

/**
 * App 根组件
 * 小白解释：这里负责“按顺序摆放”整个网站的板块，
 * 从上到下依次是：固定导航 Header → 首屏 Hero → 项目介绍 Projects
 * → 关于我 About → 联系方式 Contact → 页脚 Footer。
 * （板块顺序与顶部导航“首页 / 项目介绍 / 关于我 / 联系方式”保持一致。）
 */
function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Projects />
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  )
}

export default App
