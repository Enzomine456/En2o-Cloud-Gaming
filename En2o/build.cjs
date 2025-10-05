const { build } = require('vite')
const { copyFileSync, mkdirSync, existsSync, readdirSync, statSync } = require('fs')
const { resolve } = require('path')

async function buildProject() {
  try {
    // Run Vite build
    console.log('Building project...')
    await build()
    console.log('Build completed successfully!')
    
    // Copy public files to dist
    console.log('Copying public files to dist...')
    const publicDir = resolve(__dirname, 'public')
    const distDir = resolve(__dirname, 'dist')
    
    const copyDir = (src, dest) => {
      if (!existsSync(dest)) {
        mkdirSync(dest, { recursive: true })
      }
      
      const files = readdirSync(src)
      files.forEach((file) => {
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
    console.log('Copying hollow-knight-main to dist...')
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
    const copyHollowKnightDir = (src, dest) => {
      if (!existsSync(dest)) {
        mkdirSync(dest, { recursive: true })
      }
      
      const files = readdirSync(src)
      files.forEach((file) => {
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
    
    console.log('All files copied successfully!')
    console.log('Build process completed!')
  } catch (error) {
    console.error('Build failed:', error)
    process.exit(1)
  }
}

buildProject()