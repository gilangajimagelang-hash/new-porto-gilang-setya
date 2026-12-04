'use client'

import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'motion/react'
import { Menu, Moon, Sun, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { useTheme } from '@/components/portfolio/theme-provider'
import { navItems } from '@/lib/portfolio-data'
import { cn } from '@/lib/utils'

export function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [activeTab, setActiveTab] = useState(navItems[0]?.href || '#home')
  const [hoveredTab, setHoveredTab] = useState<string | null>(null)
  const [mounted, setMounted] = useState(false)

  const { theme, toggleTheme } = useTheme()
  const { scrollY } = useScroll()

  useEffect(() => {
    setMounted(true)
  }, [])

  useMotionValueEvent(scrollY, 'change', (y) => setScrolled(y > 24))

  useEffect(() => {
    const sections = navItems
      .map((item) => ({
        href: item.href,
        el: document.querySelector(item.href) as HTMLElement | null,
      }))
      .filter((entry): entry is { href: (typeof navItems)[number]['href']; el: HTMLElement } => Boolean(entry.el))

    if (sections.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const match = sections.find((s) => s.el === entry.target)
            if (match) setActiveTab(match.href)
          }
        }
      },
      { rootMargin: '-28% 0px -62% 0px', threshold: 0 },
    )

    for (const section of sections) {
      observer.observe(section.el)
    }

    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const isDark = mounted ? theme === 'dark' : false

  return (
    <>
      <AnimatePresence>
        {open ? (
          <motion.div
            aria-hidden="true"
            onClick={() => setOpen(false)}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 bg-black/25 md:hidden"
          />
        ) : null}
      </AnimatePresence>

      <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6 sm:pt-4 print:hidden">
        <nav
          aria-label="Main navigation"
          className={cn(
            'mx-auto flex max-w-6xl items-center justify-between rounded-full px-4 py-2.5 transition-all duration-300 sm:px-6 sm:py-3',
            scrolled
              ? isDark
                ? 'border border-white/12 bg-[#0b1120]/92 text-slate-100 shadow-[0_10px_32px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,0.08)] backdrop-blur-md'
                : 'border border-slate-900/10 bg-white/92 text-slate-900 shadow-[0_8px_24px_rgba(15,23,42,0.08),inset_0_1px_0_rgba(255,255,255,0.9)] backdrop-blur-md'
              : isDark
                ? 'border border-white/12 bg-[#0b1120]/84 text-slate-100 shadow-[0_8px_28px_rgba(0,0,0,0.4),inset_0_1px_0_rgba(255,255,255,0.08)] backdrop-blur-md'
                : 'border border-slate-900/10 bg-white/88 text-slate-900 shadow-[0_4px_18px_rgba(15,23,42,0.06),inset_0_1px_0_rgba(255,255,255,0.9)] backdrop-blur-md',
          )}
        >
          {/* Logo */}
          <a
            href="#home"
            onClick={() => {
              setActiveTab('#home')
              setOpen(false)
            }}
            className={cn(
              'group flex items-center gap-2.5 text-sm font-semibold tracking-tight transition-colors md:font-mono md:tracking-[0.35em]',
              isDark ? 'text-slate-100' : 'text-slate-900',
            )}
          >
            <svg
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
              className={cn(
                'size-4 shrink-0 transition-transform duration-300 group-hover:scale-110 md:hidden',
                isDark
                  ? 'text-sky-400 drop-shadow-[0_0_8px_rgba(56,189,248,0.65)]'
                  : 'text-blue-600 drop-shadow-[0_0_6px_rgba(37,99,235,0.35)]',
              )}
            >
              <path d="M12 2L14.4 9.6L22 12L14.4 14.4L12 22L9.6 14.4L2 12L9.6 9.6L12 2Z" />
            </svg>
            <span
              className={cn(
                'hidden size-2 rounded-full transition-transform duration-300 group-hover:scale-125 md:inline-block',
                isDark
                  ? 'bg-cyan-400 shadow-[0_0_12px_#22d3ee]'
                  : 'bg-blue-600 shadow-[0_0_10px_#2563eb]',
              )}
              aria-hidden="true"
            />
            <span>Gilang</span>
          </a>

          {/* Desktop Menu dengan Animasi Bottom Indicator */}
          <ul
            className="hidden items-center gap-1 md:flex"
            onMouseLeave={() => setHoveredTab(null)}
          >
            {navItems.map((item) => {
              const isActive = activeTab === item.href
              const isHighlighted = hoveredTab ? hoveredTab === item.href : isActive

              return (
                <li key={item.href} className="relative">
                  <a
                    href={item.href}
                    onClick={() => setActiveTab(item.href)}
                    onMouseEnter={() => setHoveredTab(item.href)}
                    className={cn(
                      'relative block px-3 py-2 text-sm font-medium transition-colors duration-300 lg:px-4',
                      isHighlighted
                        ? isDark
                          ? 'text-white'
                          : 'text-slate-950'
                        : isDark
                          ? 'text-slate-400 hover:text-white'
                          : 'text-slate-600 hover:text-slate-950',
                    )}
                  >
                    {item.label}

                    {isHighlighted && (
                      <motion.span
                        layoutId="navbar-bottom-indicator"
                        transition={{
                          type: 'spring',
                          stiffness: 380,
                          damping: 30,
                        }}
                        className={cn(
                          'absolute inset-x-3 bottom-1 h-[2px] rounded-full bg-gradient-to-r from-transparent to-transparent',
                          isDark
                            ? 'via-cyan-400 shadow-[0_0_10px_#22d3ee]'
                            : 'via-blue-600 shadow-[0_0_8px_#2563eb]',
                        )}
                      />
                    )}
                  </a>
                </li>
              )
            })}
          </ul>

          {/* Aksi Kanan (Theme Toggle + CTA + Mobile Hamburger) */}
          <div className="flex items-center gap-1.5 sm:gap-2.5">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={isDark ? 'Aktifkan mode siang' : 'Aktifkan mode malam'}
              className={cn(
                'relative z-10 inline-flex size-8 items-center justify-center overflow-hidden rounded-full transition-all duration-300 md:size-10 md:border',
                isDark
                  ? 'text-amber-400 hover:bg-white/10 md:border-white/15 md:bg-white/5 md:hover:border-cyan-400/60'
                  : 'text-blue-600 hover:bg-slate-900/5 md:border-slate-900/15 md:bg-slate-900/5 md:hover:border-blue-600/60',
              )}
            >
              {isDark ? (
                <Sun className="size-4 sm:size-[18px]" />
              ) : (
                <Moon className="size-4 sm:size-[18px]" />
              )}
            </button>

            <a
              href="#contact"
              onClick={() => setActiveTab('#contact')}
              className={cn(
                'hidden rounded-full border px-4 py-2 text-sm font-medium transition-all duration-300 md:inline-flex',
                isDark
                  ? 'border-cyan-400/40 bg-cyan-400/5 text-cyan-300 hover:border-cyan-400 hover:bg-cyan-400 hover:text-slate-950 hover:shadow-[0_0_20px_rgba(34,211,238,0.4)]'
                  : 'border-blue-600/40 bg-blue-600/5 text-blue-600 hover:border-blue-600 hover:bg-blue-600 hover:text-white hover:shadow-[0_0_18px_rgba(37,99,235,0.3)]',
              )}
            >
              {"Hubungi Saya"}
            </a>

            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              className={cn(
                'relative z-50 inline-flex size-8 items-center justify-center rounded-full transition-colors md:hidden',
                isDark
                  ? 'text-slate-100 hover:bg-white/10'
                  : 'text-slate-900 hover:bg-slate-900/5',
              )}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? 'Tutup menu' : 'Buka menu'}
            >
              {open ? <X className="size-4.5" /> : <Menu className="size-4.5" />}
            </button>
          </div>
        </nav>

        {/* Mobile Floating Dropdown Card */}
        <AnimatePresence>
          {open ? (
            <motion.div
              id="mobile-menu"
              className={cn(
                'mx-auto mt-2.5 max-w-6xl rounded-[22px] p-3.5 md:hidden',
                isDark
                  ? 'border border-white/12 bg-[#070d1a]/95 text-slate-100 shadow-[0_20px_48px_rgba(0,0,0,0.6),inset_0_1px_0_rgba(255,255,255,0.08)] backdrop-blur-md'
                  : 'border border-slate-900/10 bg-white/96 text-slate-900 shadow-[0_18px_44px_rgba(15,23,42,0.12),inset_0_1px_0_rgba(255,255,255,0.95)] backdrop-blur-md',
              )}
              initial={{ opacity: 0, y: -6, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -6, scale: 0.98 }}
              transition={{ duration: 0.14, ease: [0.22, 1, 0.36, 1] }}
            >
              <ul className="grid grid-cols-2 gap-1.5">
                {navItems.map((item) => {
                  const isActive = activeTab === item.href
                  return (
                    <li key={item.href}>
                      <a
                        href={item.href}
                        onClick={() => {
                          setActiveTab(item.href)
                          setOpen(false)
                        }}
                        className={cn(
                          'flex items-center rounded-xl border px-3.5 py-2.5 text-[13px] font-medium transition-all duration-200',
                          isActive
                            ? isDark
                              ? 'border-white/20 bg-white/[0.06] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]'
                              : 'border-blue-600/25 bg-blue-600/[0.07] text-blue-700'
                            : isDark
                              ? 'border-transparent text-slate-300 hover:bg-white/[0.04] hover:text-white'
                              : 'border-transparent text-slate-600 hover:bg-slate-900/[0.04] hover:text-slate-950',
                        )}
                      >
                        {item.label}
                      </a>
                    </li>
                  )
                })}
              </ul>

              <div className="mt-3">
                <a
                  href="#contact"
                  onClick={() => {
                    setActiveTab('#contact')
                    setOpen(false)
                  }}
                  className={cn(
                    'flex w-full items-center justify-center rounded-xl border px-4 py-3 text-sm font-semibold transition-all duration-200 active:scale-[0.98]',
                    isDark
                      ? 'border-sky-400/25 bg-sky-500/[0.1] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] hover:border-cyan-400/45 hover:bg-sky-500/[0.18]'
                      : 'border-blue-600/25 bg-blue-600/10 text-blue-700 hover:border-blue-600/45 hover:bg-blue-600/15',
                  )}
                >
                  Hubungi Saya
                </a>
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </header>
    </>
  )
}