import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react-swc'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  base: '/react_shopping', //기본값으로 깃허브 레포지토리 이름 넣어줌
})
