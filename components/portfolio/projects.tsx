
'use client'

import Image from 'next/image'
import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowUpRight, CheckCircle2, FileText, X, ZoomIn } from 'lucide-react'
import type { ReactNode } from 'react'

import { projects, type Project, type ProjectCategory } from '@/lib/portfolio-data'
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

function ProjectDetailModal({
  project,
  onClose,
}: {
  project: Project | null
  onClose: () => void
}) {
  useEffect(() => {
    if (!project) return

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }

    document.addEventListener('keydown', onKeyDown)
    document.body.style.overflow = 'hidden'

    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = ''
    }
  }, [project, onClose])

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          className="fixed inset-0 z-[9998] flex items-end justify-center bg-black/75 p-0 sm:items-center sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={`Detail proyek ${project.title}`}
        >
          <motion.div
            className="relative max-h-[90svh] w-full max-w-2xl overflow-y-auto rounded-t-3xl border border-border bg-card p-5 text-card-foreground shadow-2xl sm:rounded-3xl sm:p-7"
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-primary">
                  <span>PROYEK {project.index}</span>
                  <span className="text-muted-foreground">•</span>
                  <span className="text-muted-foreground">{project.category}</span>
                </div>
                <h3 className="mt-2 break-words text-xl font-bold tracking-tight text-foreground sm:text-2xl">
                  {project.title}
                </h3>
                <p className="mt-1 text-xs font-medium text-primary sm:text-sm">
                  Peran: {project.role}
                </p>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Tutup detail proyek"
                className="inline-flex size-9 shrink-0 items-center justify-center rounded-full border border-border bg-secondary/50 text-foreground transition-colors hover:bg-secondary"
              >
                <X className="size-4" />
              </button>
            </div>

            <div className="relative mt-5 aspect-[16/9] w-full overflow-hidden rounded-2xl border border-border bg-muted">
              <Image
                src={project.image}
                alt={`Tampilan ${project.title}`}
                fill
                sizes="(min-width: 640px) 640px, 100vw"
                className="object-cover"
              />
            </div>

            <div className="mt-5 space-y-5">
              <div>
                <h4 className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
                  Ringkasan Proyek
                </h4>
                <p className="mt-2 text-sm leading-7 text-foreground/90 sm:text-base">
                  {project.description}
                </p>
              </div>

              <div>
                <h4 className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
                  Kontribusi &amp; Poin Utama
                </h4>
                <ul className="mt-2.5 space-y-2">
                  {project.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-muted-foreground"
                    >
                      <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
                  Teknologi yang Digunakan
                </h4>
                <ul className="mt-2.5 flex flex-wrap gap-2">
                  {project.tech.map((tech) => (
                    <li
                      key={tech}
                      className="rounded-lg border border-border bg-secondary/60 px-3 py-1 font-mono text-xs text-foreground"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-2.5 border-t border-border pt-5">
              {project.liveUrl && (
                <ProjectLink
                  href={project.liveUrl}
                  label="Live Demo"
                  primary
                  icon={<ArrowUpRight className="size-4" />}
                />
              )}
              <ProjectLink
                href={project.sourceUrl}
                label="Lihat GitHub"
                icon={<GithubIcon className="size-4" />}
              />
              <button
                type="button"
                onClick={onClose}
                className="ml-auto inline-flex items-center justify-center rounded-xl border border-border px-4 py-2.5 text-xs font-semibold text-muted-foreground transition-colors hover:text-foreground sm:text-sm"
              >
                Tutup
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

function ProjectCard({
  project,
  onSelect,
}: {
  project: Project
  onSelect: (project: Project) => void
}) {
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
          <div className="min-w-0">
            <p className="font-mono text-[10px] uppercase tracking-wider text-primary">
              {project.role}
            </p>
            <h3 className="mt-1 min-w-0 break-words text-lg font-semibold leading-snug tracking-tight text-foreground sm:text-xl">
              {project.title}
            </h3>
          </div>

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
          <button
            type="button"
            onClick={() => onSelect(project)}
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-foreground px-4 py-2.5 text-xs font-semibold text-background transition-all duration-300 hover:opacity-90 sm:flex-initial sm:text-sm"
          >
            <FileText className="size-4" aria-hidden="true" />
            Detail
          </button>

          {project.liveUrl && (
            <ProjectLink
              href={project.liveUrl}
              label="Live Demo"
              primary
              icon={<ArrowUpRight className="size-4" />}
            />
          )}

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

const filterOptions: ('Semua' | ProjectCategory)[] = [
  'Semua',
  'Web & Full-Stack',
  'Backend & Database',
]

export function Projects() {
  const [selectedCategory, setSelectedCategory] = useState<'Semua' | ProjectCategory>('Semua')
  const [activeProject, setActiveProject] = useState<Project | null>(null)

  const filteredProjects =
    selectedCategory === 'Semua'
      ? projects
      : projects.filter((project) => project.category === selectedCategory)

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

        {/* Filter Kategori */}
        <div
          role="tablist"
          aria-label="Filter kategori proyek"
          className="mb-8 flex flex-wrap gap-2"
        >
          {filterOptions.map((category) => {
            const active = selectedCategory === category
            const count =
              category === 'Semua'
                ? projects.length
                : projects.filter((p) => p.category === category).length

            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(category)}
                className={
                  active
                    ? 'inline-flex items-center gap-2 rounded-full border border-primary/40 bg-primary px-4 py-2 text-xs font-semibold text-primary-foreground shadow-sm transition-all sm:text-sm'
                    : 'inline-flex items-center gap-2 rounded-full border border-border bg-card/80 px-4 py-2 text-xs font-medium text-muted-foreground transition-all hover:border-primary/35 hover:text-foreground sm:text-sm'
                }
              >
                <span>{category}</span>
                <span
                  className={
                    active
                      ? 'rounded-full bg-white/20 px-1.5 py-0.5 font-mono text-[10px]'
                      : 'rounded-full bg-secondary px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground'
                  }
                >
                  {count}
                </span>
              </button>
            )
          })}
        </div>

        <div className="grid grid-cols-1 items-stretch gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {filteredProjects.map((project, index) => (
            <Reveal
              key={project.id}
              delay={0.05 * index}
              className="h-full min-w-0"
            >
              <ProjectCard project={project} onSelect={setActiveProject} />
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.2}>
          <div className="mt-10 flex flex-col gap-3 border-t border-border pt-6 sm:mt-12 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-xs leading-relaxed text-muted-foreground">
              Klik tombol Detail pada setiap proyek untuk melihat peran, fitur utama, dan studi kasusnya.
            </p>

            <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground/70">
              Design · Develop · Improve
            </span>
          </div>
        </Reveal>
      </div>

      <ProjectDetailModal
        project={activeProject}
        onClose={() => setActiveProject(null)}
      />
    </section>
  )
}
