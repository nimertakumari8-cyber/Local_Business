import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
})


//Remove-Item -Recurse -Force node_modules

//Remove-Item package-lock.json
//cd backend
//npm install                          # reinstalls all dependencies from package.json
//cd frontend
//npm install                          # reinstalls React, Tailwind, etc.
//npm run dev                          # starts the Vite dev server