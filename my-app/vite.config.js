// vite herramienta que traduce jsx a html ayuda a ejectuar y preparar el proyecto 

import { defineConfig } from 'vite'

//  eetensión que agrega funcionalidades a una herramienta
import react from '@vitejs/plugin-react'

export default defineConfig({
    plugins: [react()],
})