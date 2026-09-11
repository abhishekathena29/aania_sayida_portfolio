import { useEffect, useRef, useState } from 'react'
import aaniaPhoto from '../assets/aania.jpeg'

// High-detail ASCII ramp for maximum clarity and visibility
const ASCII_CHARS = [' ', '.', '·', ':', '░', '▒', '+', '*', 'x', '%', '#', '█']

export default function DitherCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [isLoaded, setIsLoaded] = useState(false)
  const mousePos = useRef<{ x: number; y: number; active: boolean }>({ x: -300, y: -300, active: false })

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const img = new Image()
    img.src = aaniaPhoto
    img.crossOrigin = 'anonymous'

    let animId: number
    let isMounted = true

    img.onload = () => {
      if (!isMounted) return
      setIsLoaded(true)

      // High resolution matrix grid for crisp portrait rendering
      const cols = 104
      const rows = 68

      const offscreen = document.createElement('canvas')
      offscreen.width = cols
      offscreen.height = rows
      const offCtx = offscreen.getContext('2d', { willReadFrequently: true })
      if (!offCtx) return

      // Precision Face Crop:
      // Focus on Aania's face, hair, and shoulders in the upper section of aania.jpeg (200x200)
      const cropW = 160
      const cropH = cropW * (rows / cols) // ~104.6
      const cropX = 20
      const cropY = 10

      offCtx.drawImage(
        img,
        cropX,
        cropY,
        cropW,
        cropH,
        0,
        0,
        cols,
        rows
      )

      const imgData = offCtx.getImageData(0, 0, cols, rows)
      const pixels = imgData.data

      // Precalculate min/max luminance for auto-exposure contrast stretch
      let minLum = 255
      let maxLum = 0
      const lums = new Float32Array(cols * rows)

      for (let i = 0; i < cols * rows; i++) {
        const r = pixels[i * 4]
        const g = pixels[i * 4 + 1]
        const b = pixels[i * 4 + 2]
        // Perceptual luminance formula
        const l = 0.299 * r + 0.587 * g + 0.114 * b
        lums[i] = l
        if (l < minLum) minLum = l
        if (l > maxLum) maxLum = l
      }

      const lumRange = Math.max(1, maxLum - minLum)

      const render = () => {
        const width = canvas.width
        const height = canvas.height
        if (width === 0 || height === 0) return

        // 1. Base Phosphor Background (authentic dark green moss tone like Mackenzie's site)
        ctx.fillStyle = '#0a1408'
        ctx.fillRect(0, 0, width, height)

        const cellW = width / cols
        const cellH = height / rows
        const fontSize = Math.max(8, Math.floor(cellH * 1.08))

        ctx.font = `600 ${fontSize}px "JetBrains Mono", ui-monospace, Menlo, monospace`
        ctx.textAlign = 'center'
        ctx.textBaseline = 'middle'

        const mouse = mousePos.current
        const time = Date.now() * 0.0015

        for (let y = 0; y < rows; y++) {
          for (let x = 0; x < cols; x++) {
            const idx = y * cols + x
            const rawLum = lums[idx]

            // 2. High-dynamic-range contrast normalization
            // Stretch contrast so face highlights glow and shadow contours stay sharp
            let normLum = (rawLum - minLum) / lumRange
            normLum = Math.pow(normLum, 0.88) // subtle gamma lift for clearer facial midtones
            let finalLum = Math.min(255, Math.max(0, normLum * 255))

            const screenX = x * cellW + cellW / 2
            const screenY = y * cellH + cellH / 2

            // 3. Interactive Mouse Hover Glow
            if (mouse.active) {
              const dist = Math.hypot(screenX - mouse.x, screenY - mouse.y)
              if (dist < 140) {
                const glow = (1 - dist / 140) * 55
                finalLum = Math.min(255, finalLum + glow)
              }
            }

            // 4. Subtle CRT scanline modulation
            const scan = Math.sin(y * 0.35 + time * 2.5) * 5
            finalLum = Math.min(255, Math.max(0, finalLum + scan))

            // 5. Select character from ramp based on final luminance
            const charIdx = Math.floor((finalLum / 256) * ASCII_CHARS.length)
            const char = ASCII_CHARS[Math.min(ASCII_CHARS.length - 1, Math.max(0, charIdx))]

            // 6. Color Mapping: Authentic Mackenzie Child Lime/Green Palette
            let color = '#1a3311' // dark shadow green
            if (finalLum > 215) {
              color = '#e4fcc2' // brightest pale lime/mint (skin & specular highlights)
            } else if (finalLum > 175) {
              color = '#c6f68d' // bright lime
            } else if (finalLum > 135) {
              color = '#9ae659' // vibrant green midtone
            } else if (finalLum > 95) {
              color = '#65a834' // medium green
            } else if (finalLum > 60) {
              color = '#416f21' // deep olive green
            } else if (finalLum > 30) {
              color = '#254413' // dark olive shadow
            }

            // Draw character glyph
            ctx.fillStyle = color
            ctx.fillText(char, screenX, screenY)
          }
        }

        // 7. Subtle CRT Vignette & Screen Overlay
        const vignette = ctx.createRadialGradient(
          width / 2,
          height / 2,
          width * 0.3,
          width / 2,
          height / 2,
          width * 0.75
        )
        vignette.addColorStop(0, 'rgba(0, 0, 0, 0)')
        vignette.addColorStop(1, 'rgba(5, 12, 4, 0.4)')
        ctx.fillStyle = vignette
        ctx.fillRect(0, 0, width, height)
      }

      const updateCanvasSize = () => {
        const rect = canvas.getBoundingClientRect()
        if (rect.width && rect.height) {
          const dpr = Math.min(window.devicePixelRatio || 1, 2)
          canvas.width = Math.round(rect.width * dpr)
          canvas.height = Math.round(rect.height * dpr)
          render()
        }
      }

      updateCanvasSize()
      window.addEventListener('resize', updateCanvasSize)

      // Smooth render loop (~30fps) for scanlines and mouse interactions
      let lastTime = 0
      const loop = (timestamp: number) => {
        if (timestamp - lastTime > 33) {
          render()
          lastTime = timestamp
        }
        animId = requestAnimationFrame(loop)
      }
      animId = requestAnimationFrame(loop)

      return () => {
        window.removeEventListener('resize', updateCanvasSize)
        cancelAnimationFrame(animId)
      }
    }

    return () => {
      isMounted = false
    }
  }, [])

  const handleMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current
    if (!canvas) return
    const rect = canvas.getBoundingClientRect()
    const scaleX = canvas.width / rect.width
    const scaleY = canvas.height / rect.height
    mousePos.current = {
      x: (e.clientX - rect.left) * scaleX,
      y: (e.clientY - rect.top) * scaleY,
      active: true,
    }
  }

  const handleMouseLeave = () => {
    mousePos.current.active = false
  }

  return (
    <div className="dither-portrait-container">
      <canvas
        ref={canvasRef}
        className={`dither-canvas ${isLoaded ? 'loaded' : ''}`}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
      />
      <div className="dither-tint-overlay" />
    </div>
  )
}
