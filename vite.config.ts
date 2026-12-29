import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
// Tailwind CSS v4 官方推荐的 Vite 插件方式（不再需要 postcss.config.js / tailwind.config.js）
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
// 小白解释：这个文件是 Vite 打包工具的设置面板，在这里告诉它“启用 React 支持”和“启用 Tailwind”
export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    // 固定开发服务器端口，方便以后对接小程序/web 管理端联调
    port: 5173,
    strictPort: false,
    open: false,
  },
})
