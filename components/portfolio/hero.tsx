
'use client'

import {
  motion,
  AnimatePresence,
} from 'motion/react'
import { ArrowDown, ArrowUpRight, FileText } from 'lucide-react'
import { useEffect, useState } from 'react'
import { CvModal } from './cv-modal'
import { HeroVisual } from './hero-visual'

const ease = [0.22, 1, 0.36, 1] as const

const rotatingTexts = [
  'WEB & BACKEND DEVELOPER.',
  'PERANCANG SISTEM BASIS DATA.',
  'MEMBANGUN APLIKASI WEB RESPONSIF.',
  'FOKUS PADA LOGIKA SERVER & UI/UX.',
  'MENGUBAH KEBUTUHAN MENJADI SISTEM.',
]

export function Hero() {
  const [activeText, setActiveText] = useState(0)
  const [cvOpen, setCvOpen] = useState(false)

  useEffect(() => {
    const interval = window.setInterval(() => {
      setActiveText((current) => (current + 1) % rotatingTexts.length)
    }, 3000)

    return () => window.clearInterval(interval)
  }, [])

  return (
    <section
      id="home"
      className="relative isolate flex min-h-[100svh] items-center overflow-hidden bg-background px-5 pb-16 pt-28 text-foreground sm:px-6 lg:px-8 lg:pt-28"
    >
      {/* Background grid */}
      <div
        className="bg-grid pointer-events-none absolute inset-0 opacity-70 dark:opacity-100"
        aria-hidden="true"
      />

      <div
        className="pointer-events-none absolute -right-32 -top-32 size-[32rem] rounded-full bg-[radial-gradient(circle,rgba(59,130,246,0.16),transparent_68%)] dark:bg-[radial-gradient(circle,rgba(34,211,238,0.14),transparent_68%)]"
        aria-hidden="true"
      />

      <div
        className="pointer-events-none absolute -bottom-32 -left-32 size-[30rem] rounded-full bg-[radial-gradient(circle,rgba(56,189,248,0.16),transparent_68%)] dark:bg-[radial-gradient(circle,rgba(99,102,241,0.14),transparent_68%)]"
        aria-hidden="true"
      />

      <div className="relative mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-8 lg:grid-cols-[1.08fr_0.92fr] lg:gap-12">
        {/* SISI KIRI: PERKENALAN */}
        <div className="relative z-10 order-1 text-center lg:text-left">
          {/* Status */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.05, ease }}
            className="mb-5 flex justify-center sm:mb-6 lg:justify-start"
          >
            <div className="inline-flex items-center gap-2.5 rounded-full border border-blue-200/80 bg-white/90 px-3.5 py-2 text-[11px] font-medium tracking-wide text-blue-700 shadow-sm dark:border-cyan-400/25 dark:bg-white/[0.05] dark:text-cyan-300 sm:px-4 sm:text-xs">
              <span className="size-2 shrink-0 rounded-full bg-blue-600 dark:bg-cyan-400" />
              Web &amp; Backend Developer Portfolio
            </div>
          </motion.div>

          {/* Sapaan */}
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.1, ease }}
            className="mb-3 font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-blue-600 dark:text-cyan-400 sm:mb-4 sm:text-xs"
          >
            WELCOME TO MY PORTFOLIO
          </motion.p>

          {/* Judul utama dan animasi teks */}
          <div className="space-y-3 sm:space-y-4">
            <h1 className="text-[clamp(2.35rem,7vw,4.9rem)] font-bold leading-[1.03] tracking-[-0.05em] text-foreground">
              <span className="block">GILANG</span>
              <span className="block">SETYA ADJI</span>
            </h1>

            {/* Animasi tulisan */}
            <div className="min-h-[3.4rem] overflow-hidden sm:min-h-[4rem] lg:min-h-[4.4rem]">
              <AnimatePresence mode="wait">
                <motion.p
                  key={activeText}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.32, ease }}
                  className="text-gradient text-[clamp(1.2rem,3.6vw,2.25rem)] font-bold leading-snug tracking-[-0.03em]"
                >
                  {rotatingTexts[activeText]}
                </motion.p>
              </AnimatePresence>
            </div>
          </div>

          {/* Identitas */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.16, ease }}
            className="mt-3 flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-blue-700 dark:text-cyan-300/90 sm:text-xs lg:justify-start"
          >
            <span>Informatics Student</span>
            <span className="text-slate-400 dark:text-slate-600">/</span>
            <span>Web Developer</span>
            <span className="text-slate-400 dark:text-slate-600">/</span>
            <span>Digital Creator</span>
          </motion.div>

          {/* Deskripsi */}
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.22, ease }}
            className="mx-auto mt-5 max-w-xl text-sm leading-7 text-muted-foreground sm:text-base sm:leading-8 lg:mx-0"
          >
            Mahasiswa Teknik Informatika di STMIK Bina Patria dengan fokus pada
            pengembangan aplikasi web, logika backend (PHP &amp; Node.js), serta
            perancangan database relasional (MySQL &amp; PostgreSQL) yang
            terstruktur dan siap digunakan.
          </motion.p>

          {/* Tombol aksi */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.28, ease }}
            className="mt-7 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:flex-wrap sm:items-center lg:justify-start"
          >
            <a
              href="#projects"
              className="group inline-flex items-center justify-center gap-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-sky-500 px-5 py-3.5 text-sm font-semibold text-white shadow-[0_10px_28px_rgba(37,99,235,0.28)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_14px_34px_rgba(37,99,235,0.38)] dark:from-cyan-400 dark:to-sky-500 dark:text-slate-950 dark:shadow-[0_10px_28px_rgba(34,211,238,0.25)] dark:hover:shadow-[0_14px_36px_rgba(34,211,238,0.4)]"
            >
              Lihat Proyek Saya
              <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>

            <button
              type="button"
              onClick={() => setCvOpen(true)}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-900/12 bg-white/90 px-5 py-3.5 text-sm font-semibold text-slate-800 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-blue-500/40 hover:text-blue-600 dark:border-white/15 dark:bg-white/[0.05] dark:text-slate-100 dark:hover:border-cyan-400/50 dark:hover:bg-white/[0.09] dark:hover:text-cyan-300"
            >
              <FileText className="size-4" aria-hidden="true" />
              Lihat CV / PDF
            </button>

            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-900/12 bg-white/70 px-5 py-3.5 text-sm font-semibold text-slate-700 transition-all duration-300 hover:-translate-y-0.5 hover:border-blue-500/40 hover:text-blue-600 dark:border-white/12 dark:bg-transparent dark:text-slate-200 dark:hover:border-cyan-400/50 dark:hover:text-cyan-300"
            >
              Hubungi Saya
            </a>
          </motion.div>

          {/* Bidang keahlian */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.34 }}
            className="mt-8 flex flex-wrap justify-center gap-2 lg:justify-start"
          >
            {[
              'WEB DEVELOPMENT',
              'DATABASE MANAGEMENT',
              'UI/UX DESIGN',
              'DIGITAL TECHNOLOGY',
            ].map((item) => (
              <span
                key={item}
                className="rounded-lg border border-slate-900/10 bg-white/85 px-3 py-1.5 font-mono text-[9px] tracking-wider text-slate-600 shadow-sm dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-300 sm:text-[10px]"
              >
                {item}
              </span>
            ))}
          </motion.div>
        </div>

        {/* SISI KANAN: KARTU IDENTITAS 3D */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.55, delay: 0.15, ease }}
          className="relative order-2 mx-auto h-[370px] w-full max-w-[460px] sm:h-[450px] md:h-[500px] lg:h-[min(74svh,640px)] lg:max-w-none"
        >
          <div
            className="pointer-events-none absolute left-1/2 top-1/2 size-[72%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(59,130,246,0.18),transparent_68%)] dark:bg-[radial-gradient(circle,rgba(34,211,238,0.14),transparent_68%)]"
            aria-hidden="true"
          />

          <HeroVisual />
        </motion.div>
      </div>

      {/* Petunjuk scroll */}
      <a
        href="#about"
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground transition-colors hover:text-neon md:flex"
      >
        Gulir untuk menjelajah
        <ArrowDown className="size-4 animate-bounce motion-reduce:animate-none" />
      </a>

      <CvModal open={cvOpen} onClose={() => setCvOpen(false)} />
    </section>
  )
}
