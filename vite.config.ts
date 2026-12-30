import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
// Tailwind CSS v4 官方推荐的 Vite 插件方式（不再需要 postcss.config.js / tailwind.config.js）
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
// 小白解释：这个文件是 Vite 打包工具的设置面板，在这里告诉它“启用 React 支持”和“启用 Tailwind”
//
// 关于 base（资源路径前缀）：
// - 本地 npm run dev 时用 '/'，和普通网站一样；
// - 执行 npm run build（生产打包）时改用 './' 相对路径。
//   这样打包出来的 index.html 用“相对当前位置”去找 js/css，
//   无论 GitHub Pages 网址是 https://mxpred.github.io/github2/（带子目录）
//   还是以后换仓库/根域，都不会出现资源 404，无需每次改仓库名。
// 注意：base 必须写在 defineConfig 顶层（不能放进 build 里面），否则不生效。
export default defineConfig(({ command }) => ({
  base: command === 'build' ? './' : '/',
  plugins: [react(), tailwindcss()],
  server: {
    // 固定开发服务器端口，方便以后对接小程序/web 管理端联调
    port: 5173,
    strictPort: false,
    open: false,
  },
}))
