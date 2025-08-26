import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react-swc'

// https://vite.dev/config/
export default defineConfig({
  base: '/V1/',
  plugins: [react()],
  server: {
  fs: {
    allow: ['.']
  },
  middlewareMode: false
}
})
