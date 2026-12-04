
'use client'

import dynamic from 'next/dynamic'
import Image from 'next/image'
import {
  Component,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from 'react'
import { useReducedMotion } from 'motion/react'
import {
  Code2,
  Database,
  Globe2,
  Layers3,
  Sparkles,
  Terminal,
} from 'lucide-react'

const HeroScene = dynamic(() => import('./hero-scene'), {
  ssr: false,
  loading: () => <FallbackOrb />,
})

/* =========================================
   FALLBACK ID CARD
========================================= */

class SceneErrorBoundary extends Component<
  { fallback: ReactNode; children: ReactNode },
  { hasError: boolean }
> {
  state = { hasError: false }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback
    }
    return this.props.children
  }
}

function FallbackOrb() {
  return (
    <div
      className="relative flex size-full flex-col items-center"
      aria-hidden="true"
    >
      {/* Lanyard */}
      <div className="relative h-[25%] w-6 overflow-hidden rounded-b-md bg-gradient-to-b from-slate-800 via-blue-900 to-blue-700 shadow-[0_4px_18px_rgba(37,99,235,0.2)]">
        <div className="absolute inset-y-0 left-1/2 w-px -translate-x-1/2 bg-sky-300/35" />
      </div>

      {/* Pengait */}
      <div className="z-10 -mt-1 size-5 rounded-full border-[4px] border-slate-300 bg-slate-100 shadow-md dark:border-slate-500 dark:bg-slate-800" />

      {/* ID Card */}
      <div className="relative mt-1 aspect-[0.625] h-[58%] -rotate-3 overflow-hidden rounded-xl border border-white/80 bg-white p-1.5 shadow-[0_25px_70px_rgba(15,23,42,0.2),0_0_45px_rgba(59,130,246,0.12)] dark:border-white/20 dark:bg-slate-900">
        <Image
          src="/images/name-card.jpg"
          alt="Developer identity card"
          fill
          quality={100}
          sizes="(max-width: 768px) 100vw, 400px"
          className="rounded-lg object-cover p-1.5"
          priority
        />
      </div>
    </div>
  )
}

/* =========================================
   WEBGL DETECTION
========================================= */

let webglSupport: boolean | undefined

function hasWebGL() {
  if (typeof window === 'undefined') return false
  if (webglSupport !== undefined) return webglSupport

  try {
    const canvas = document.createElement('canvas')
    webglSupport = !!(
      canvas.getContext('webgl2') ||
      canvas.getContext('webgl')
    )
  } catch {
    webglSupport = false
  }

  return webglSupport
}

const subscribeNoop = () => () => {}

function subscribeCompact(cb: () => void) {
  const mq = window.matchMedia('(max-width: 767px)')
  mq.addEventListener('change', cb)

  return () => mq.removeEventListener('change', cb)
}

/* =========================================
   FLOATING DECORATIONS
========================================= */

function FloatingTechElements({ compact }: { compact: boolean }) {
  const chipClass =
    'border border-slate-900/10 bg-white/92 shadow-[0_8px_24px_rgba(15,23,42,0.08)] dark:border-white/12 dark:bg-[#0c1428]/92 dark:shadow-[0_10px_26px_rgba(0,0,0,0.4)] md:backdrop-blur-md'

  return (
    <div
      className="pointer-events-none absolute inset-0 z-20"
      aria-hidden="true"
    >
      {/* Orbit luar */}
      <div className="absolute left-1/2 top-1/2 aspect-square w-[82%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-blue-300/40 dark:border-cyan-400/15" />

      {/* Orbit dalam */}
      <div className="absolute left-1/2 top-1/2 aspect-square w-[65%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-sky-300/50 dark:border-sky-400/20" />

      {/* Glow utama */}
      <div className="absolute left-1/2 top-1/2 size-[68%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(59,130,246,0.18),transparent_68%)] dark:bg-[radial-gradient(circle,rgba(34,211,238,0.14),transparent_68%)]" />

      {/* Label kiri atas */}
      <div className={`absolute left-[2%] top-[14%] hidden items-center gap-2 rounded-xl px-3 py-2 sm:flex ${chipClass}`}>
        <div className="flex size-8 items-center justify-center rounded-lg bg-blue-50 text-blue-600 dark:bg-cyan-400/10 dark:text-cyan-400">
          <Code2 size={17} />
        </div>
        <div>
          <p className="text-[9px] font-bold tracking-[0.15em] text-slate-400 dark:text-slate-400">
            SPECIALIZATION
          </p>
          <p className="text-xs font-semibold text-slate-800 dark:text-slate-100">
            Programming
          </p>
        </div>
      </div>

      {/* Panel kanan atas */}
      <div className={`absolute right-[1%] top-[24%] rounded-xl px-2.5 py-2 sm:px-3 sm:py-2.5 ${chipClass}`}>
        <div className="mb-1 flex items-center gap-1.5 sm:gap-2">
          <span className="size-2 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]" />
          <span className="text-[8px] font-bold tracking-wider text-slate-500 dark:text-slate-400 sm:text-[9px]">
            CURRENT STATUS
          </span>
        </div>
        <p className="text-[11px] font-bold text-slate-800 dark:text-slate-100 sm:text-xs">
          Learning & Building
        </p>
      </div>

      {/* Kartu teknologi kiri bawah */}
      <div className={`absolute bottom-[18%] left-[2%] flex items-center gap-2 rounded-xl p-2 sm:left-[3%] sm:p-2.5 ${chipClass}`}>
        <div className="flex size-8 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600 dark:bg-indigo-400/10 dark:text-indigo-300 sm:size-9">
          <Database size={17} />
        </div>
        <div>
          <p className="text-[8px] font-bold tracking-wider text-slate-400 sm:text-[9px]">
            DATABASE
          </p>
          <p className="text-[11px] font-bold text-slate-800 dark:text-slate-100 sm:text-xs">
            Data & SQL
          </p>
        </div>
      </div>

      {/* Kartu kanan bawah */}
      <div className={`absolute bottom-[13%] right-[2%] hidden items-center gap-2 rounded-xl p-2.5 sm:flex ${chipClass}`}>
        <div className="flex size-9 items-center justify-center rounded-lg bg-slate-100 text-slate-800 dark:bg-white/10 dark:text-slate-100">
          <Code2 size={19} />
        </div>
        <div>
          <p className="text-[9px] font-bold tracking-wider text-slate-400">
            DEVELOPMENT
          </p>
          <p className="text-xs font-bold text-slate-800 dark:text-slate-100">
            GitHub Projects
          </p>
        </div>
      </div>

      {/* Floating icon kiri */}
      <div className={`absolute left-[14%] top-[43%] hidden size-11 items-center justify-center rounded-2xl text-blue-600 dark:text-cyan-400 sm:flex ${chipClass}`}>
        <Terminal size={20} />
      </div>

      {/* Floating icon kanan */}
      <div className={`absolute right-[13%] top-[53%] hidden size-11 items-center justify-center rounded-2xl text-sky-600 dark:text-sky-300 sm:flex ${chipClass}`}>
        <Globe2 size={20} />
      </div>

      {/* Sparkles */}
      <Sparkles
        className="absolute right-[20%] top-[12%] text-blue-400 dark:text-cyan-400/80"
        size={18}
      />

      <Sparkles
        className="absolute bottom-[30%] left-[19%] text-sky-400 dark:text-indigo-400/80"
        size={14}
      />

      {/* Tech badge */}
      {!compact && (
        <div className={`absolute bottom-[3%] left-1/2 flex -translate-x-1/2 items-center gap-2 rounded-full px-4 py-2 ${chipClass}`}>
          <Layers3 size={14} className="text-blue-600 dark:text-cyan-400" />
          <span className="whitespace-nowrap text-[9px] font-bold tracking-[0.2em] text-slate-500 dark:text-slate-300">
            DESIGN · CODE · INNOVATE
          </span>
        </div>
      )}
    </div>
  )
}

/* =========================================
   MAIN HERO VISUAL
========================================= */

export function HeroVisual() {
  const reducedMotion = useReducedMotion() ?? false

  const webgl = useSyncExternalStore(
    subscribeNoop,
    hasWebGL,
    () => false,
  )

  const compact = useSyncExternalStore(
    subscribeCompact,
    () => window.matchMedia('(max-width: 767px)').matches,
    () => false,
  )

  const [contextLost, setContextLost] = useState(false)
  const [active, setActive] = useState(true)

  const wrapper = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = wrapper.current
    if (!el) return

    const observer = new IntersectionObserver(
      ([entry]) => setActive(entry.isIntersecting),
      { rootMargin: '0px' },
    )

    observer.observe(el)

    return () => observer.disconnect()
  }, [])

  return (
    <div
      ref={wrapper}
      className="relative isolate size-full overflow-visible"
    >
      {/* Background glow */}
      <div
        className="pointer-events-none absolute inset-[6%] rounded-full bg-[radial-gradient(circle,rgba(96,165,250,0.22),rgba(129,140,248,0.10)_45%,transparent_70%)]"
        aria-hidden="true"
      />

      {/* Decorative orbit and tech panels */}
      <FloatingTechElements compact={compact} />

      {/* 3D ID Card */}
      <div className="absolute inset-[4%] z-10 sm:inset-[5%]">
        {webgl && !contextLost ? (
          <SceneErrorBoundary fallback={<FallbackOrb />}>
            <HeroScene
              reducedMotion={reducedMotion}
              compact={compact}
              active={active}
              onContextLost={() => setContextLost(true)}
            />
          </SceneErrorBoundary>
        ) : (
          <FallbackOrb />
        )}
      </div>

      {/* Drag instruction */}
      {webgl && !contextLost && (
        <div className="pointer-events-none absolute bottom-0 left-1/2 z-30 -translate-x-1/2">
          <p className="whitespace-nowrap rounded-full border border-slate-900/10 bg-white/92 px-3.5 py-1.5 font-mono text-[9px] font-semibold uppercase tracking-[0.18em] text-slate-600 shadow-sm dark:border-white/12 dark:bg-[#0c1428]/92 dark:text-slate-300 sm:px-4 sm:py-2">
            ↔ Geser kartu untuk berinteraksi
          </p>
        </div>
      )}
    </div>
  )
}
