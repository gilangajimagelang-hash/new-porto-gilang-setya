
'use client'

import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'motion/react'
import { useSyncExternalStore, type ReactNode, type PointerEvent } from 'react'
import { cn } from '@/lib/utils'

function subscribeFinePointer(cb: () => void) {
  const mq = window.matchMedia('(pointer: fine) and (min-width: 768px)')
  mq.addEventListener('change', cb)
  return () => mq.removeEventListener('change', cb)
}

function getFinePointer() {
  return window.matchMedia('(pointer: fine) and (min-width: 768px)').matches
}

export function Reveal({
  children,
  delay = 0,
  className,
  y = 12,
}: {
  children: ReactNode
  delay?: number
  className?: string
  y?: number
}) {
  const reduced = useReducedMotion()
  const cappedDelay = reduced ? 0 : Math.min(delay, 0.14)

  return (
    <motion.div
      className={className}
      initial={
        reduced
          ? { opacity: 0 }
          : { opacity: 0, y }
      }
      whileInView={
        reduced
          ? { opacity: 1 }
          : { opacity: 1, y: 0 }
      }
      viewport={{
        once: true,
        amount: 0.02,
      }}
      transition={{
        duration: reduced ? 0.15 : 0.34,
        delay: cappedDelay,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      {children}
    </motion.div>
  )
}

export function SectionHeading({
  index,
  eyebrow,
  title,
  description,
}: {
  index: string
  eyebrow: string
  title: ReactNode
  description?: string
}) {
  return (
    <Reveal className="mb-10 max-w-2xl sm:mb-14 md:mb-16">
      <p className="mb-4 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.26em] text-neon sm:text-xs sm:tracking-[0.3em]">
        <span className="text-muted-foreground">{index}</span>

        <span
          className="h-px w-8 bg-gradient-to-r from-neon to-transparent shadow-[0_0_8px_rgb(34_211_238/0.7)] sm:w-10"
          aria-hidden="true"
        />

        {eyebrow}
      </p>

      <h2 className="text-balance text-3xl font-semibold leading-[1.08] tracking-tighter sm:text-4xl md:text-5xl lg:text-[3.4rem]">
        {title}
      </h2>

      {description ? (
        <p className="mt-4 max-w-xl text-pretty text-sm leading-relaxed text-muted-foreground sm:text-base md:text-lg">
          {description}
        </p>
      ) : null}
    </Reveal>
  )
}

export function TiltCard({
  children,
  className,
  intensity = 10,
}: {
  children: ReactNode
  className?: string
  intensity?: number
}) {
  const reduced = useReducedMotion()
  const finePointer = useSyncExternalStore(
    subscribeFinePointer,
    getFinePointer,
    () => false,
  )
  const interactive = finePointer && !reduced

  const px = useMotionValue(0.5)
  const py = useMotionValue(0.5)

  const sx = useSpring(px, {
    stiffness: 200,
    damping: 20,
  })

  const sy = useSpring(py, {
    stiffness: 200,
    damping: 20,
  })

  const rotateY = useTransform(
    sx,
    [0, 1],
    [-intensity, intensity],
  )

  const rotateX = useTransform(
    sy,
    [0, 1],
    [intensity, -intensity],
  )

  const glowX = useTransform(
    sx,
    (v) => `${v * 100}%`,
  )

  const glowY = useTransform(
    sy,
    (v) => `${v * 100}%`,
  )

  const glow = useTransform(
    [glowX, glowY],
    ([x, y]) =>
      `radial-gradient(400px circle at ${x} ${y}, rgb(34 211 238 / 0.12), transparent 45%)`,
  )

  function handleMove(e: PointerEvent<HTMLDivElement>) {
    if (!interactive || e.pointerType !== 'mouse') return

    const rect = e.currentTarget.getBoundingClientRect()

    px.set((e.clientX - rect.left) / rect.width)
    py.set((e.clientY - rect.top) / rect.height)
  }

  function handleLeave() {
    if (!interactive) return
    px.set(0.5)
    py.set(0.5)
  }

  if (!interactive) {
    return (
      <div className={cn('group relative h-full w-full min-w-0', className)}>
        {children}
      </div>
    )
  }

  return (
    <div className="w-full min-w-0 [perspective:1000px]">
      <motion.div
        onPointerMove={handleMove}
        onPointerLeave={handleLeave}
        style={{
          rotateX,
          rotateY,
          transformStyle: 'preserve-3d',
        }}
        className={cn('group relative h-full w-full min-w-0', className)}
      >
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 rounded-[inherit] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{
            background: glow,
          }}
        />

        {children}
      </motion.div>
    </div>
  )
}
