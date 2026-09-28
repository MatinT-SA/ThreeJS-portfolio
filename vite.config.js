import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig(({ command }) => ({
    plugins: [react()],
    base: '/ThreeJS-portfolio',
    assetsInclude: ['**/*.glb'],
    // Strip console.* and debugger statements from production builds only
    esbuild: {
        drop: command === 'build' ? ['console', 'debugger'] : [],
    },
}))
