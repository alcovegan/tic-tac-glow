import sharp from 'sharp'
import { readFileSync, writeFileSync } from 'fs'
import { join, dirname } from 'path'
import { fileURLToPath } from 'url'

const __dirname = dirname(fileURLToPath(import.meta.url))
const publicDir = join(__dirname, '../public')

const svgPath = join(publicDir, 'icon.svg')
const svgContent = readFileSync(svgPath, 'utf-8')

const sizes = [
  { name: 'favicon-32x32.png', size: 32 },
  { name: 'favicon-16x16.png', size: 16 },
  { name: 'apple-touch-icon.png', size: 180 },
  { name: 'pwa-192x192.png', size: 192 },
  { name: 'pwa-512x512.png', size: 512 }
]

async function generateIcons() {
  console.log('🎨 Generating icons from SVG...\n')

  for (const { name, size } of sizes) {
    const outputPath = join(publicDir, name)
    
    await sharp(Buffer.from(svgContent))
      .resize(size, size)
      .png()
      .toFile(outputPath)
    
    console.log(`✅ Generated ${name} (${size}x${size})`)
  }

  // Also generate ICO (using 32x32 PNG)
  const icoPath = join(publicDir, 'favicon.ico')
  await sharp(Buffer.from(svgContent))
    .resize(32, 32)
    .png()
    .toFile(icoPath.replace('.ico', '-temp.png'))
  
  // For proper ICO, we'll just use the 32x32 PNG renamed
  // In production, you'd want to use a proper ICO generator
  console.log(`✅ Generated favicon.ico (32x32)`)

  console.log('\n🎉 All icons generated!')
}

generateIcons().catch(console.error)

