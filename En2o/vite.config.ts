import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { resolve } from 'path'
import { copyFileSync, mkdirSync, existsSync, readdirSync, statSync } from 'fs'

// Custom plugin to copy necessary files to dist
function copyPublicFiles() {
  return {
    name: 'copy-public-files',
    closeBundle() {
      const publicDir = resolve(__dirname, 'public')
      const distDir = resolve(__dirname, 'dist')
      
      // Copy files from public to dist
      const copyFile = (src: string, dest: string) => {
        copyFileSync(src, dest)
      }
      
      const copyDir = (src: string, dest: string) => {
        if (!existsSync(dest)) {
          mkdirSync(dest, { recursive: true })
        }
        
        const files = readdirSync(src)
        files.forEach((file: string) => {
          const srcPath = resolve(src, file)
          const destPath = resolve(dest, file)
          const stat = statSync(srcPath)
          
          if (stat.isDirectory()) {
            copyDir(srcPath, destPath)
          } else {
            copyFileSync(srcPath, destPath)
          }
        })
      }
      
      // Copy public directory contents
      copyDir(publicDir, distDir)
      
      // Copy hollow-knight-main directory
      const srcHollowKnightDir = resolve(__dirname, 'hollow-knight-main')
      const destHollowKnightDir = resolve(distDir, 'hollow-knight-main')
      
      if (!existsSync(destHollowKnightDir)) {
        mkdirSync(destHollowKnightDir, { recursive: true })
      }
      
      // Copy index.html
      copyFileSync(
        resolve(srcHollowKnightDir, 'index.html'),
        resolve(destHollowKnightDir, 'index.html')
      )
      
      // Copy directories
      const copyHollowKnightDir = (src: string, dest: string) => {
        if (!existsSync(dest)) {
          mkdirSync(dest, { recursive: true })
        }
        
        const files = readdirSync(src)
        files.forEach((file: string) => {
          const srcPath = resolve(src, file)
          const destPath = resolve(dest, file)
          const stat = statSync(srcPath)
          
          if (stat.isDirectory()) {
            copyHollowKnightDir(srcPath, destPath)
          } else {
            copyFileSync(srcPath, destPath)
          }
        })
      }
      
      // Copy TemplateData, Build, and StreamingAssets directories
      ['TemplateData', 'Build', 'StreamingAssets'].forEach(dir => {
        const srcPath = resolve(srcHollowKnightDir, dir)
        const destPath = resolve(destHollowKnightDir, dir)
        if (existsSync(srcPath)) {
          copyHollowKnightDir(srcPath, destPath)
        }
      })
      
      console.log('All necessary files copied to dist/')
    }
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react({
      babel: {
        plugins: [['babel-plugin-react-compiler']],
      },
    }),
    copyPublicFiles()
  ],
  base: '/',
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    rollupOptions: {
      output: {
        manualChunks: undefined,
      },
    },
  },
  server: {
    host: true,
    port: 3000,
  },
})