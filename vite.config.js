import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import svgr from 'vite-plugin-svgr'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), svgr({
    svgrOptions: {
      exportType: "default",
      ref: true,
      titleProp: true,
      svgo: true,
        svgoConfig: {
          plugins: [
            {
              name: 'removeViewBox',
              active: false
            },
            {
              name: 'prefixIds',
              active: false
            },
            {
              name: 'removeDimensions',
              active: true
            },
            {
              name: 'removeUselessStrokeAndFill',
              active: true
            }
          ]
        }
    },
    include: "**/*.svg",
    })],
    test: {
      environment: 'jsdom',
      setupFiles: './src/setupTests.ts', // or .js
      globals: true,
    },
})
