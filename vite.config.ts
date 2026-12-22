import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// O 3D (three, fiber, drei) já sai em um pacote separado, carregado sob demanda por ToothStage.
export default defineConfig({
  plugins: [react()],
  build: { target: 'es2020', chunkSizeWarningLimit: 1200 },
})
