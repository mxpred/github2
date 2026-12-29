import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'
import './index.css'

/**
 * 应用入口函数
 * 小白解释：index.html 里有一个 <div id="root">，
 * 这里把整个 React 应用（App 组件）“安装”到那个 div 里，网页就能显示内容了。
 * StrictMode 是开发模式下的“质检员”，帮助发现潜在问题，不影响生产环境。
 */
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
