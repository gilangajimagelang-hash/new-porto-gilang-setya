
'use client'

import Image from 'next/image'
import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowUpRight, X, ZoomIn } from 'lucide-react'
import type { ReactNode } from 'react'

import { projects, type Project } from '@/lib/portfolio-data'
import { GithubIcon } from './brand-icon'
import { Reveal, SectionHeading, TiltCard } from './primitives'

function ProjectLink({
  href,
  label,
  icon,
  primary = false,
}: {
  href: string | null
  label: string
  icon: ReactNode
  primary?: boolean
}) {
  const base =
    'inline-flex flex-1 items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold transition-all duration-300 sm:flex-initial sm:text-sm'

  if (!href) {
    return (
      <span
        className={`${base} cursor-not-allowed border border-slate-900/10 bg-slate-900/[0.03] text-muted-foreground/70 dark:border-white/10 dark:bg-white/[0.03]`}
        title="Link belum tersedia"
      >
        {icon}
        {label}
      </span>
    )
  }

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className={
        primary
          ? `${base} bg-foreground text-background hover:opacity-90`
          : `${base} border border-slate-900/12 bg-slate-900/[0.03] text-foreground hover:border-primary/40 hover:bg-primary/5 dark:border-white/15 dark:bg-white/[0.04] dark:hover:border-white/30 dark:hover:bg-white/[0.08]`
      }
    >
      {icon}
      {label}
    </a>
  )
}

function ProjectImage({
  src,
  alt,
  title,
}: {
  src: string
  alt: string
  title: string
}) {
  const [isOpen, setIsOpen] = useState(false)

  useEffect(() => {
    if (!isOpen) return

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false)
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    document.body.style.overflow = 'hidden'

    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = ''
    }
  }, [isOpen])

  return (
    <>
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        aria-label={`Perbesar gambar ${title}`}
        className="group/image absolute inset-0 z-[1] w-full cursor-zoom-in"
      >
        <Image
          src={src}
          alt={alt}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-700 ease-out group-hover/image:scale-[1.06] motion-reduce:transition-none"
        />

        <span className="absolute inset-0 flex items-center justify-center bg-black/0 transition-all duration-300 group-hover/image:bg-black/30">
          <span className="flex translate-y-2 items-center gap-2 rounded-full border border-white/30 bg-black/50 px-4 py-2.5 text-xs font-medium text-white opacity-0 shadow-xl backdrop-blur-md transition-all duration-300 group-hover/image:translate-y-0 group-hover/image:opacity-100">
            <ZoomIn className="size-4" />
            Klik untuk memperbesar
          </span>
        </span>
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/90 p-4 backdrop-blur-xl sm:p-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setIsOpen(false)}
            role="dialog"
            aria-modal="true"
            aria-label={`Gambar ${title}`}
          >
            <motion.div
              className="relative h-[82vh] w-full max-w-6xl"
              initial={{ opacity: 0, scale: 0.88, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: 12 }}
              transition={{
                type: 'spring',
                stiffness: 240,
                damping: 25,
              }}
              onClick={(event) => event.stopPropagation()}
            >
              <Image
                src={src}
                alt={alt}
                fill
                priority
                sizes="100vw"
                className="object-contain"
              />
            </motion.div>

            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Tutup gambar"
              className="absolute right-5 top-5 flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2.5 text-sm text-white backdrop-blur-lg transition-all hover:bg-white/20"
            >
              <X className="size-4" />
              Tutup
            </button>

            <p className="absolute bottom-5 left-4 right-4 text-center text-xs tracking-wide text-white/70">
              {title}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

function ProjectCard({ project }: { project: Project }) {
  const pending = !project.liveUrl && !project.sourceUrl

  return (
    <TiltCard
      intensity={3}
      className="glass group flex h-full w-full min-w-0 flex-col overflow-hidden rounded-3xl transition-all duration-500 hover:-translate-y-1 hover:border-primary/35"
    >
      <div className="relative m-3 aspect-[16/10] w-[calc(100%-1.5rem)] overflow-hidden rounded-2xl bg-slate-900/5 dark:bg-white/[0.04]">
        <ProjectImage
          src={project.image}
          alt={`Preview of ${project.title}`}
          title={project.title}
        />

        <div
          className="pointer-events-none absolute inset-0 z-[2] bg-gradient-to-t from-black/40 via-transparent to-black/15"
          aria-hidden="true"
        />

        <span className="pointer-events-none absolute left-3 top-3 z-[3] rounded-md border border-white/20 bg-black/65 px-2.5 py-1 font-mono text-[10px] tracking-wider text-white/95">
          PROYEK {project.index}
        </span>

        {pending && (
          <span className="pointer-events-none absolute right-3 top-3 z-[3] rounded-md border border-white/20 bg-black/65 px-2.5 py-1 text-[10px] font-medium uppercase tracking-wider text-white/85">
            Studi Kasus
          </span>
        )}
      </div>

      <div className="flex min-w-0 flex-1 flex-col px-5 pb-5 pt-2 sm:px-6 sm:pb-6">
        <div className="flex min-w-0 items-start justify-between gap-3">
          <h3 className="min-w-0 break-words text-lg font-semibold leading-snug tracking-tight text-foreground sm:text-xl">
            {project.title}
          </h3>

          <ArrowUpRight
            className="mt-1 size-5 shrink-0 text-muted-foreground transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary"
            aria-hidden="true"
          />
        </div>

        <p className="mt-2.5 flex-1 text-sm leading-7 text-muted-foreground">
          {project.description}
        </p>

        <div className="mt-5">
          <p className="mb-2.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-muted-foreground/80">
            Teknologi
          </p>

          <ul className="flex flex-wrap gap-1.5 sm:gap-2" aria-label="Teknologi yang digunakan">
            {project.tech.map((tech) => (
              <li
                key={tech}
                className="rounded-lg border border-slate-900/10 bg-slate-900/[0.03] px-2.5 py-1 font-mono text-[11px] text-muted-foreground transition-colors duration-300 group-hover:border-primary/25 group-hover:text-foreground dark:border-white/10 dark:bg-white/[0.04]"
              >
                {tech}
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-5 flex flex-wrap gap-2 border-t border-border pt-4 sm:mt-6 sm:pt-5">
          <ProjectLink
            href={project.liveUrl}
            label="Live Demo"
            primary
            icon={<ArrowUpRight className="size-4" />}
          />

          <ProjectLink
            href={project.sourceUrl}
            label="GitHub"
            icon={<GithubIcon className="size-4" />}
          />
        </div>
      </div>
    </TiltCard>
  )
}

export function Projects() {
  return (
    <section
      id="projects"
      className="relative scroll-mt-20 overflow-x-clip py-20 md:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <SectionHeading
          index="03"
          eyebrow="PORTOFOLIO"
          title={
            <>
              Proyek{' '}
              <span className="text-gradient">Pilihan.</span>
            </>
          }
          description="Daftar proyek aplikasi web dan basis data yang pernah saya bangun secara mandiri maupun bersama tim."
        />

        <div className="grid grid-cols-1 items-stretch gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {projects.map((project, index) => (
            <Reveal
              key={project.id}
              delay={0.08 * index}
              className="h-full min-w-0"
            >
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.2}>
          <div className="mt-10 flex flex-col gap-3 border-t border-border pt-6 sm:mt-12 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-xs leading-relaxed text-muted-foreground">
              Setiap proyek merepresentasikan proses belajar dan pengembangan berkelanjutan.
            </p>

            <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground/70">
              Design · Develop · Improve
            </span>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
