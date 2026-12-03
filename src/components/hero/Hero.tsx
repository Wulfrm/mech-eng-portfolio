'use client'

import { useState, useEffect, useRef, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  RotateIcon,
  PanIcon,
  ZoomIcon,
  ExplodeIcon,
  SectionIcon,
  MeasureIcon,
  AnimateIcon,
  WireframeIcon,
  StressIcon,
  InteractionIconGroup,
} from '@/components/ui/InteractionIcons'
import { cn } from '@/lib/utils'

const interactionTypes = [
  { icon: RotateIcon, label: 'Rotate', shortcut: 'R' },
  { icon: PanIcon, label: 'Pan', shortcut: 'Space' },
  { icon: ZoomIcon, label: 'Zoom', shortcut: 'Scroll' },
  { icon: ExplodeIcon, label: 'Explode', shortcut: 'E' },
  { icon: SectionIcon, label: 'Section', shortcut: 'S' },
  { icon: MeasureIcon, label: 'Measure', shortcut: 'M' },
  { icon: AnimateIcon, label: 'Animate', shortcut: 'A' },
  { icon: WireframeIcon, label: 'Wireframe', shortcut: 'W' },
  { icon: StressIcon, label: 'Stress', shortcut: 'Shift+S' },
]

const easterEggs = [
  'Factor of safety: 1.0 (living dangerously)',
  'Tolerance: ±0.001mm (optimistic)',
  'Material: Unobtainium-42',
  'Iteration: 47 (this time it works™)',
  'Simulation converged (miraculously)',
  'BOM cost: $0 (student discount)',
  'Thermal expansion: ignored',
  'Mesh quality: "good enough"',
  'Boundary conditions: assumed',
  'Safety factor: √2 (because why not)',
]

export function Hero() {
  const [activeInteraction, setActiveInteraction] = useState<number | null>(null)
  const [easterEgg, setEasterEgg] = useState('')
  const [showEasterEgg, setShowEasterEgg] = useState(false)
  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0 })
  const [particles, setParticles] = useState<Array<{ x: number; y: number; vx: number; vy: number; life: number; color: string }>>([])
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const animationRef = useRef<number>()

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const resize = () => {
      canvas.width = canvas.offsetWidth * window.devicePixelRatio
      canvas.height = canvas.offsetHeight * window.devicePixelRatio
      ctx.scale(window.devicePixelRatio, window.devicePixelRatio)
    }
    resize()
    window.addEventListener('resize', resize)

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      setParticles((prev) => {
        const next = prev
          .map((p) => ({
            ...p,
            x: p.x + p.vx,
            y: p.y + p.vy,
            life: p.life - 1,
          }))
          .filter((p) => p.life > 0)
        next.forEach((p) => {
          const alpha = p.life / 60
          ctx.beginPath()
          ctx.arc(p.x, p.y, 2, 0, Math.PI * 2)
          ctx.fillStyle = `${p.color}${Math.round(alpha * 255).toString(16).padStart(2, '0')}`
          ctx.fill()
        })
        return next
      })
      animationRef.current = requestAnimationFrame(animate)
    }
    animate()

    return () => {
      window.removeEventListener('resize', resize)
      if (animationRef.current) cancelAnimationFrame(animationRef.current)
    }
  }, [])

  const createParticles = useCallback((x: number, y: number, color: string) => {
    setParticles((prev) => [
      ...prev,
      ...Array.from({ length: 8 }, () => ({
        x,
        y,
        vx: (Math.random() - 0.5) * 4,
        vy: (Math.random() - 0.5) * 4 - 1,
        life: 60,
        color,
      })),
    ])
  }, [])

  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    setCursorPos({ x, y })
  }, [])

  const handleInteractionClick = (index: number) => {
    setActiveInteraction(index)
    const colors = ['#1A69CC', '#22C55E', '#0EA5E9', '#F97316', '#A855F7', '#EC4899', '#84CC16', '#6366F1', '#EF4444']
    createParticles(cursorPos.x, cursorPos.y, colors[index])

    if (Math.random() < 0.15) {
      setEasterEgg(easterEggs[Math.floor(Math.random() * easterEggs.length)])
      setShowEasterEgg(true)
      setTimeout(() => setShowEasterEgg(false), 4000)
    }

    setTimeout(() => setActiveInteraction(null), 300)
  }

  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    const shortcuts: Record<string, number> = {
      r: 0, ' ': 1, e: 3, s: 4, m: 5, a: 6, w: 7,
    }
    if (e.shiftKey && e.key === 'S') {
      handleInteractionClick(8)
    } else if (shortcuts[e.key.toLowerCase()] !== undefined && !(e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement)) {
      e.preventDefault()
      handleInteractionClick(shortcuts[e.key.toLowerCase()])
    }
  }, [handleInteractionClick])

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [handleKeyDown])

  return (
    <section
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      aria-labelledby="hero-title"
      onMouseMove={handleMouseMove}
    >
      <canvas
        ref={canvasRef}
        className="absolute inset-0 pointer-events-none"
        aria-hidden="true"
      />

      <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg width%3D%2260%22 height%3D%2260%22 viewBox%3D%220 0 60 60%22 xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%3E%3Cpath d%3D%22M0 60L60 0M60 60L0 0%22 stroke%3D%22rgb(26%20105%20204%20%2F%200.03)%22 stroke-width%3D%220.5%22%2F%3E%3C%2Fsvg%3E')" />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-qut-blue-50/20 to-transparent dark:via-qut-blue-900/10" />

      <motion.div
        className="relative z-10 container-custom px-4 text-center"
        initial="hidden"
        animate="visible"
        variants={{
          hidden: { opacity: 0 },
          visible: {
            opacity: 1,
            transition: { staggerChildren: 0.1, delayChildren: 0.2 },
          },
        }}
      >
        <motion.div
          className="mb-6 flex items-center justify-center gap-3"
          variants={{
            hidden: { opacity: 0, y: 20 },
            visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] } },
          }}
        >
          <span className="px-3 py-1 text-xs font-medium uppercase tracking-wider bg-qut-blue-100 dark:bg-qut-blue-900/30 text-qut-blue-700 dark:text-qut-blue-300 border border-qut-blue-200 dark:border-qut-blue-800 rounded-full">
            Mechanical Engineering @ QUT
          </span>
          <span className="w-px h-4 bg-qut-neutral-300 dark:bg-qut-neutral-700" />
          <span className="px-3 py-1 text-xs font-medium uppercase tracking-wider bg-qut-green-100 dark:bg-qut-green-900/30 text-qut-green-700 dark:text-qut-green-300 border border-qut-green-200 dark:border-qut-green-800 rounded-full">
            Class of 2025
          </span>
        </motion.div>

        <motion.h1
          id="hero-title"
          className="text-display-xl font-display font-bold tracking-tight text-qut-neutral-950 dark:text-white mb-6 text-balance"
          variants={{
            hidden: { opacity: 0, y: 30 },
            visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] } },
          }}
        >
          Building things that move,
          <br />
          <span className="gradient-text">simulate</span>, and occasionally
          <br />
          work on the first try.
        </motion.h1>

        <motion.p
          className="text-body-lg text-qut-neutral-600 dark:text-qut-neutral-400 max-w-2xl mx-auto mb-10 text-balance"
          variants={{
            hidden: { opacity: 0, y: 20 },
            visible: { opacity: 1, y: 0, transition: { duration: 0.6, delay: 0.1, ease: [0.25, 0.46, 0.45, 0.94] } },
          }}
        >
          Mechanical engineering student at QUT. I design, analyse, and build mechanical systems —
          from CAD models and FEA simulations to physical prototypes that (mostly) work.
        </motion.p>

        <motion.div
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
          variants={{
            hidden: { opacity: 0, y: 20 },
            visible: { opacity: 1, y: 0, transition: { duration: 0.6, delay: 0.2, ease: [0.25, 0.46, 0.45, 0.94] } },
          }}
        >
          <a
            href="#projects"
            className="btn-primary group"
            aria-label="View projects"
          >
            View Projects
            <svg className="w-5 h-5 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
          <a
            href="#contact"
            className="btn-secondary"
            aria-label="Get in touch"
          >
            Get In Touch
          </a>
        </motion.div>

        <motion.div
          className="relative"
          variants={{
            hidden: { opacity: 0, y: 30 },
            visible: { opacity: 1, y: 0, transition: { duration: 0.8, delay: 0.3, ease: [0.25, 0.46, 0.45, 0.94] } },
          }}
        >
          <AnimatePresence mode="wait">
            {showEasterEgg && (
              <motion.div
                key="easter-egg"
                initial={{ opacity: 0, y: -10, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -10, scale: 0.95 }}
                className="absolute bottom-full left-1/2 -translate-x-1/2 mb-4 px-4 py-2 bg-qut-neutral-900 dark:bg-qut-neutral-100 text-white dark:text-qut-neutral-900 rounded-lg text-sm font-mono whitespace-nowrap shadow-lg z-20 before:absolute before:bottom-[-6px] before:left-1/2 before:-translate-x-1/2 before:border-8 before:border-transparent before:border-t-qut-neutral-900 dark:before:border-t-qut-neutral-100"
                role="status"
                aria-live="polite"
              >
                {easterEgg}
              </motion.div>
            )}
          </AnimatePresence>

          <div
            className="relative aspect-square max-w-sm mx-auto"
            onClick={() => handleInteractionClick(Math.floor(Math.random() * interactionTypes.length))}
            role="button"
            tabIndex={0}
            aria-label="Interactive diagram — click for random interaction"
            onKeyDown={(e) => e.key === 'Enter' && handleInteractionClick(Math.floor(Math.random() * interactionTypes.length))}
          >
            <svg
              className="w-full h-full text-qut-blue-200 dark:text-qut-blue-800 transition-colors duration-500 group-hover:text-qut-blue-300 dark:group-hover:text-qut-blue-700"
              viewBox="0 0 200 200"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <defs>
                <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
                  <feGaussianBlur stdDeviation="2" result="coloredBlur" />
                  <feMerge>
                    <feMergeNode in="coloredBlur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>

              <circle cx="100" cy="100" r="85" stroke="currentColor" strokeWidth="1.5" strokeDasharray="8 4" className="animate-rotate-slow" />
              <circle cx="100" cy="100" r="60" stroke="currentColor" strokeWidth="1" strokeDasharray="4 8" className="animate-rotate-slow" style={{ animationDirection: 'reverse', animationDuration: '30s' }} />
              <circle cx="100" cy="100" r="35" stroke="currentColor" strokeWidth="2" />
              <circle cx="100" cy="100" r="12" fill="currentColor" opacity="0.3" />
              <path d="M100 100 L100 15" stroke="currentColor" strokeWidth="1.5" strokeDasharray="4 4" />
              <path d="M100 100 L185 100" stroke="currentColor" strokeWidth="1.5" strokeDasharray="4 4" />
              <path d="M100 100 L50 30" stroke="currentColor" strokeWidth="1.5" strokeDasharray="4 4" />
              <circle cx="15" cy="15" r="3" fill="currentColor" />
              <circle cx="185" cy="100" r="3" fill="currentColor" />
              <circle cx="30" cy="170" r="3" fill="currentColor" />
              <text x="100" y="100" textAnchor="middle" dominantBaseline="middle" fontFamily="monospace" fontSize="8" fill="currentColor" opacity="0.5">⌀35</text>
            </svg>

            {activeInteraction !== null && (
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.8, opacity: 0 }}
                className="absolute inset-0 flex items-center justify-center pointer-events-none"
              >
                <div className="w-20 h-20 bg-qut-blue-100 dark:bg-qut-blue-900/50 rounded-full flex items-center justify-center text-qut-blue-600 dark:text-qut-blue-400">
                  {interactionTypes[activeInteraction].icon}
                </div>
              </motion.div>
            )}

            <div className="absolute -bottom-16 left-1/2 -translate-x-1/2 text-xs text-qut-neutral-500 dark:text-qut-neutral-400 font-mono whitespace-nowrap">
              Click or press keys (R, Space, E, S, M, A, W, Shift+S)
            </div>
          </div>
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.2, duration: 0.6 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-4"
        aria-label="Interaction methods"
      >
        <InteractionIconGroup
          icons={interactionTypes.slice(0, 5).map(({ icon, label, shortcut }) => ({ icon, label, shortcut }))}
        />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.4, duration: 0.6 }}
        className="absolute bottom-8 right-8 flex items-center gap-2"
        aria-label="Scroll indicator"
      >
        <svg className="w-5 h-5 text-qut-neutral-400 animate-float" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
        <span className="hidden sm:block text-xs text-qut-neutral-500 dark:text-qut-neutral-400 font-mono">Scroll</span>
      </motion.div>
    </section>
  )
}