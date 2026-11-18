import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { fileURLToPath, URL } from 'node:url'

// 还原说明：原产物 <base href="/XMYZStudent/">，因此部署 base 保持一致。
export default defineConfig({
  base: '/XMYZStudent/',
  plugins: [vue()],
  resolve: {
    alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
  },
  server: { host: '0.0.0.0', port: 5173 },
  build: { outDir: 'dist', assetsDir: 'assets' },
})
