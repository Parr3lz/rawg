import path from 'node:path'
import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')

  return {
    plugins: [react()],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, './src'),
      },
    },
    server: {
      proxy: {
        '/api/rawg': {
          target: 'https://api.rawg.io',
          changeOrigin: true,
          rewrite: (requestPath) => {
            const apiPath = requestPath.replace(/^\/api\/rawg/, '/api')
            const separator = apiPath.includes('?') ? '&' : '?'
            const key = env.VITE_RAWG_API_KEY ?? ''
            return `${apiPath}${separator}key=${key}`
          },
        },
      },
    },
  }
})
