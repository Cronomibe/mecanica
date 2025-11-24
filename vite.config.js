import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react' // ou o plugin que você estiver usando

export default defineConfig({
  plugins: [react()],
  base: "/mecanica/", // <--- ADICIONE ESTA LINHA EXATAMENTE ASSIM
})
