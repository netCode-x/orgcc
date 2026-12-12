import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

export default defineConfig({
  plugins: [react()],
  // 配置别名
  resolve:{
    alias:{
      "@": path.resolve(__dirname,'./src')
    }
  },
  css:{
    preprocessorOptions:{
    //   每个 scss 文件开头自动注入 ， 无需手动 @use
      scss:{
        additionalData: `@use "@/styles/variables" as *;\n@use "@/styles/mixins" as *;\n`,
      }
    }
  }
})
