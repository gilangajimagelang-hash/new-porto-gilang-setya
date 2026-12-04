'use client'

import { Printer, User, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { cvData } from '@/lib/portfolio-data'

const DEFAULT_PHOTO_PNG = '/foto-profil.png'

export function CvModal({
  open,
  onClose,
}: {
  open: boolean
  onClose: () => void
}) {
  const [photoSrc, setPhotoSrc] = useState(DEFAULT_PHOTO_PNG)
  const [photoError, setPhotoError] = useState(false)

  useEffect(() => {
    setPhotoSrc(DEFAULT_PHOTO_PNG)
    setPhotoError(false)
  }, [open])

  useEffect(() => {
    if (!open) return

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }

    document.addEventListener('keydown', onKeyDown)
    document.body.style.overflow = 'hidden'

    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = ''
    }
  }, [open, onClose])

  if (!open || typeof document === 'undefined') return null

  const sidebarSkills = cvData.skills.flatMap((group) => group.items)

  const workHistoryItems = [
    ...cvData.experience.map((exp) => ({
      period: exp.period,
      title: exp.role,
      subtitle: exp.organization,
      bullets: exp.bullets,
    })),
    ...cvData.projects.map((proj) => ({
      period: proj.period,
      title: `${proj.name} — ${proj.role}`,
      subtitle: `Teknologi: ${proj.tech}`,
      bullets: proj.bullets,
    })),
  ]

  return createPortal(
    <>
   <style>{`
        @media print {
          @page {
            size: A4 portrait;
            margin: 0;
          }
          body {
            -webkit-print-color-adjust: exact !important;
            print-color-adjust: exact !important;
          }
        }
      `}</style>

      <div
        data-cv-portal
        className="fixed inset-0 z-[9999] flex items-end justify-center bg-black/75 p-0 sm:items-center sm:p-6 print:static print:block print:bg-white print:p-0"
        onClick={onClose}
        role="dialog"
        aria-modal="true"
        aria-label={`Pratinjau CV ${cvData.fullName}`}
      >
        <div
          className="flex max-h-[92svh] w-full max-w-4xl flex-col overflow-hidden rounded-t-3xl border border-border bg-card shadow-2xl sm:rounded-3xl print:max-h-none print:max-w-none print:overflow-visible print:rounded-none print:border-0 print:bg-white print:shadow-none"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Toolbar (disembunyikan saat print / Simpan PDF) */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border bg-card px-4 py-3 sm:px-6 print:hidden">
            <div className="min-w-0">
              <p className="text-sm font-semibold text-foreground sm:text-base">
                Curriculum Vitae
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-1.5 rounded-xl bg-primary px-3.5 py-2 text-xs font-semibold text-primary-foreground transition-opacity hover:opacity-90 sm:text-sm"
              >
                <Printer className="size-3.5" aria-hidden="true" />
                <span>Simpan PDF / Cetak</span>
              </button>

              <button
                type="button"
                onClick={onClose}
                aria-label="Tutup pratinjau CV"
                className="inline-flex size-9 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:text-foreground"
              >
                <X className="size-4" />
              </button>
            </div>
          </div>

          {/* Area Lembar CV 2 Kolom */}
          <div className="overflow-y-auto bg-slate-200/80 p-4 sm:p-8 print:overflow-visible print:bg-white print:p-0">
            <article
              id="cv-print-sheet"
              className="mx-auto grid min-h-[1040px] max-w-[794px] grid-cols-1 border-[3px] border-[#0b3954] bg-white font-sans text-slate-800 shadow-md sm:grid-cols-[250px_1fr] print:min-h-[297mm] print:w-[210mm] print:max-w-none print:grid-cols-[250px_1fr] print:border-[3px] print:border-[#0b3954] print:shadow-none"
            >
              {/* KOLOM KIRI: SIDEBAR GELAP */}
              <aside className="bg-[#0d4a6b] text-white">
                {/* Kotak Foto Profil */}
                <div className="p-5 pb-4">
                  <div className="relative mx-auto aspect-square w-full max-w-[190px] overflow-hidden bg-slate-200">
                    {!photoError ? (
                      <img
                        src={photoSrc}
                        alt={cvData.fullName}
                        onError={() => {
                          if (photoSrc === DEFAULT_PHOTO_PNG) {
                            setPhotoSrc('/pp.jpeg')
                          } else {
                            setPhotoError(true)
                          }
                        }}
                        className="size-full object-cover"
                      />
                    ) : (
                      <div className="flex size-full flex-col items-center justify-center text-slate-400">
                        <User className="size-24 stroke-[1.2] text-white drop-shadow-sm" />
                      </div>
                    )}
                  </div>

                  {/* Nama & Role */}
                  <h1 className="mt-4 text-[24px] font-bold leading-[1.15] tracking-tight text-white">
                    {cvData.fullName}
                  </h1>
                  <p className="mt-1.5 text-[12px] font-medium text-sky-100/90">
                    {cvData.targetRole}
                  </p>
                </div>

                {/* Bagian Contact */}
                <div>
                  <h2 className="bg-[#08354e] px-5 py-2 text-[13px] font-bold tracking-wide text-white">
                    Contact
                  </h2>
                  <div className="space-y-3 px-5 py-4 text-[11.5px] leading-snug">
                    <div>
                      <p className="font-bold text-white">Address</p>
                      <p className="mt-0.5 text-sky-100/90">
                        {cvData.location?.trim() ||
                          'Kalibendo Kidul RT 01 RW 13, Grabag, Magelang, Jawa Tengah'}
                      </p>
                    </div>

                    <div>
                      <p className="font-bold text-white">Phone</p>
                      <p className="mt-0.5 text-sky-100/90">
                        {cvData.phone?.trim() || '-'}
                      </p>
                    </div>

                    <div>
                      <p className="font-bold text-white">E-mail</p>
                      <p className="mt-0.5 break-all text-sky-100/90">
                        {cvData.email?.trim() || '-'}
                      </p>
                    </div>

                    {cvData.githubUrl && (
                      <div>
                        <p className="font-bold text-white">GitHub</p>
                        <p className="mt-0.5 break-all text-sky-100/90">
                          {cvData.githubUrl.replace(/^https?:\/\//, '')}
                        </p>
                      </div>
                    )}

                    {cvData.portfolioUrl && (
                      <div>
                        <p className="font-bold text-white">Portfolio</p>
                        <p className="mt-0.5 break-all text-sky-100/90">
                          {cvData.portfolioUrl.replace(/^https?:\/\//, '')}
                        </p>
                      </div>
                    )}
                  </div>
                </div>

                {/* Bagian Skills */}
                <div>
                  <h2 className="bg-[#08354e] px-5 py-2 text-[13px] font-bold tracking-wide text-white">
                    Skills
                  </h2>
                  <ul className="mt-1 list-disc space-y-2 py-4 pl-9 pr-5 text-[11.5px] leading-snug text-sky-50">
                    {sidebarSkills.map((skill) => (
                      <li key={skill}>{skill}</li>
                    ))}
                  </ul>
                </div>
              </aside>

              {/* KOLOM KANAN: KONTEN UTAMA */}
              <main className="bg-white px-6 py-6 sm:px-8 sm:py-7">
                {/* Ringkasan Profil */}
                <p className="text-[11.5px] leading-[1.65] text-slate-700">
                  {cvData.summary}
                </p>

                {/* Work History */}
                <section className="mt-6">
                  <h2 className="border-y border-slate-300 py-1.5 text-[15px] font-bold text-[#0d4a6b]">
                    Work History
                  </h2>

                  <div className="mt-4 space-y-5">
                    {workHistoryItems.map((item, idx) => (
                      <div
                        key={`${item.title}-${idx}`}
                        className="grid grid-cols-[88px_1fr] gap-3 break-inside-avoid sm:grid-cols-[96px_1fr] sm:gap-4"
                      >
                        <div className="pt-0.5 text-[11px] font-medium leading-snug text-slate-600">
                          {item.period}
                        </div>

                        <div>
                          <h3 className="text-[13px] font-bold leading-snug text-slate-900">
                            {item.title}
                          </h3>
                          <p className="mt-0.5 text-[11.5px] italic text-slate-600">
                            {item.subtitle}
                          </p>
                          <ul className="mt-1.5 list-disc space-y-1 pl-4 text-[11.5px] leading-[1.55] text-slate-700">
                            {item.bullets.map((bullet) => (
                              <li key={bullet}>{bullet}</li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    ))}
                  </div>
                </section>

                {/* Education */}
                <section className="mt-6">
                  <h2 className="border-y border-slate-300 py-1.5 text-[15px] font-bold text-[#0d4a6b]">
                    Education
                  </h2>

                  <div className="mt-4 space-y-4">
                    {cvData.education.map((edu, idx) => (
                      <div
                        key={`${edu.institution}-${idx}`}
                        className="grid grid-cols-[88px_1fr] gap-3 break-inside-avoid sm:grid-cols-[96px_1fr] sm:gap-4"
                      >
                        <div className="pt-0.5 text-[11px] font-medium leading-snug text-slate-600">
                          {edu.period}
                        </div>

                        <div>
                          <h3 className="text-[13px] font-bold leading-snug text-slate-900">
                            {edu.degree}
                          </h3>
                          <p className="mt-0.5 text-[11.5px] italic text-slate-600">
                            {edu.institution} — {edu.location}
                          </p>
                          {edu.gpa && (
                            <p className="mt-1 text-[11.5px] font-medium text-slate-700">
                              IPK: {edu.gpa}
                            </p>
                          )}
                          {edu.highlights.length > 0 && (
                            <ul className="mt-1.5 list-disc space-y-1 pl-4 text-[11.5px] leading-[1.55] text-slate-700">
                              {edu.highlights.map((bullet) => (
                                <li key={bullet}>{bullet}</li>
                              ))}
                            </ul>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </section>
              </main>
            </article>
          </div>
        </div>
      </div>
    </>,
    document.body,
  )
}