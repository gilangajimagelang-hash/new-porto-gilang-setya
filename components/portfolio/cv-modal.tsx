'use client'

import { Camera, Pencil, Printer, RotateCcw, User, X } from 'lucide-react'
import { type ChangeEvent, useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { cvData } from '@/lib/portfolio-data'

type EditableCvFields = {
  fullName: string
  targetRole: string
  phone: string
  email: string
  location: string
  linkedinUrl: string
  gpa: string
  summary: string
  photoUrl: string
}

const STORAGE_KEY = 'portfolio-modern-cv-overrides-v1'
const DEFAULT_PHOTO_PNG = '/foto-profil.png'

function getDefaultFields(): EditableCvFields {
  return {
    fullName: cvData.fullName,
    targetRole: cvData.targetRole,
    phone: cvData.phone,
    email: cvData.email,
    location: cvData.location,
    linkedinUrl: cvData.linkedinUrl.includes('your-username')
      ? ''
      : cvData.linkedinUrl,
    gpa: cvData.education[0]?.gpa ?? '',
    summary: cvData.summary,
    photoUrl: DEFAULT_PHOTO_PNG,
  }
}

export function CvModal({
  open,
  onClose,
}: {
  open: boolean
  onClose: () => void
}) {
  const [editing, setEditing] = useState(false)
  const [fields, setFields] = useState<EditableCvFields>(getDefaultFields)
  const [photoError, setPhotoError] = useState(false)

  useEffect(() => {
    setPhotoError(false)
  }, [fields.photoUrl])

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY)
      if (saved) {
        const parsed = JSON.parse(saved) as Partial<EditableCvFields>
        setFields({
          ...getDefaultFields(),
          ...parsed,
          photoUrl: parsed.photoUrl || DEFAULT_PHOTO_PNG,
        })
      }
    } catch {
      // Gunakan default cvData jika localStorage tidak tersedia
    }
  }, [])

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

  const updateField = <K extends keyof EditableCvFields>(
    key: K,
    value: EditableCvFields[K],
  ) => {
    setFields((prev) => {
      const next = { ...prev, [key]: value }
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
      } catch {
        // Abaikan jika kapasitas localStorage penuh
      }
      return next
    })
  }

  const handlePhotoUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    const reader = new FileReader()
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        updateField('photoUrl', reader.result)
      }
    }
    reader.readAsDataURL(file)
  }

  const resetFields = () => {
    const defaults = getDefaultFields()
    setFields(defaults)
    try {
      localStorage.removeItem(STORAGE_KEY)
    } catch {
      // Abaikan error localStorage
    }
  }

  if (!open || typeof document === 'undefined') return null

  // Menggabungkan keahlian menjadi daftar bullet singkat untuk sidebar kiri
  const sidebarSkills = cvData.skills.flatMap((group) => group.items)

  // Menggabungkan riwayat organisasi/kerja & proyek teknis ke bagian Work History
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

  const inputClass =
    'w-full rounded-lg border border-border bg-background px-3 py-2 text-xs text-foreground outline-none focus:border-primary focus:ring-2 focus:ring-primary/20'

  return createPortal(
    <>
      {/* Aturan CSS khusus agar warna background sidebar & layout 2 kolom tetap utuh saat Save as PDF */}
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
          body > *:not([data-cv-portal]) {
            display: none !important;
          }
        }
      `}</style>

      <div
        data-cv-portal
        className="fixed inset-0 z-[9999] flex items-end justify-center bg-black/75 p-0 sm:items-center sm:p-6 print:static print:block print:bg-white print:p-0"
        onClick={onClose}
        role="dialog"
        aria-modal="true"
        aria-label={`Pratinjau CV ${fields.fullName}`}
      >
        <div
          className="flex max-h-[92svh] w-full max-w-4xl flex-col overflow-hidden rounded-t-3xl border border-border bg-card shadow-2xl sm:rounded-3xl print:max-h-none print:max-w-none print:overflow-visible print:rounded-none print:border-0 print:bg-white print:shadow-none"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Toolbar (disembunyikan saat print / Simpan PDF) */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border bg-card px-4 py-3 sm:px-6 print:hidden">
            <div className="min-w-0">
              <p className="text-sm font-semibold text-foreground sm:text-base">
                Pratinjau CV — Layout 2 Kolom
              </p>
              <p className="text-xs text-muted-foreground">
                Klik <span className="font-medium text-foreground">Sesuaikan Data</span> untuk mengisi kontak/foto pribadi, lalu{' '}
                <span className="font-medium text-foreground">Simpan PDF</span>.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setEditing((v) => !v)}
                className="inline-flex items-center gap-1.5 rounded-xl border border-border bg-secondary/60 px-3 py-2 text-xs font-medium text-foreground transition-colors hover:bg-secondary sm:text-sm"
              >
                <Pencil className="size-3.5" aria-hidden="true" />
                <span>{editing ? 'Tutup Edit' : 'Sesuaikan Data'}</span>
              </button>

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

          {/* Panel Input Data Pribadi (tersimpan lokal di browser kamu) */}
          {editing && (
            <div className="max-h-[42svh] overflow-y-auto border-b border-border bg-secondary/30 px-4 py-4 sm:px-6 print:hidden">
              <div className="mb-3 flex items-center justify-between gap-3">
                <p className="text-xs font-semibold text-foreground">
                  Isi Data Pribadi &amp; Foto (hanya tersimpan di browser ini)
                </p>
                <button
                  type="button"
                  onClick={resetFields}
                  className="inline-flex items-center gap-1 text-xs font-medium text-muted-foreground hover:text-foreground"
                >
                  <RotateCcw className="size-3.5" aria-hidden="true" />
                  Reset Default
                </button>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                <div>
                  <label className="mb-1 block text-[11px] font-medium text-muted-foreground">
                    Nama Lengkap
                  </label>
                  <input
                    value={fields.fullName}
                    onChange={(e) => updateField('fullName', e.target.value)}
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className="mb-1 block text-[11px] font-medium text-muted-foreground">
                    Posisi / Role
                  </label>
                  <input
                    value={fields.targetRole}
                    onChange={(e) => updateField('targetRole', e.target.value)}
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className="mb-1 block text-[11px] font-medium text-muted-foreground">
                    Foto Profil (Opsional)
                  </label>
                  <label className="flex cursor-pointer items-center gap-2 rounded-lg border border-border bg-background px-3 py-1.5 text-xs text-foreground hover:bg-secondary/50">
                    <Camera className="size-3.5 text-muted-foreground" />
                    <span className="truncate">
                      {fields.photoUrl ? 'Ganti Foto Profil' : 'Pilih Foto (.jpg/.png)'}
                    </span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handlePhotoUpload}
                      className="hidden"
                    />
                  </label>
                </div>

                <div>
                  <label className="mb-1 block text-[11px] font-medium text-muted-foreground">
                    Kalibendo kidul rt01 rw13 Grabag Magelang
                  </label>
                  <input
                    value={fields.location}
                    placeholder=" Kalibendo kidul rt01 rw13 Grabag Magelang"
                    onChange={(e) => updateField('location', e.target.value)}
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className="mb-1 block text-[11px] font-medium text-muted-foreground">
                    Nomor HP / WhatsApp
                  </label>
                  <input
                    value={fields.phone}
                    placeholder="085729095422"
                    onChange={(e) => updateField('phone', e.target.value)}
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className="mb-1 block text-[11px] font-medium text-muted-foreground">
                    E-mail
                  </label>
                  <input
                    value={fields.email}
                    placeholder="gilangajimagelang@gmail.com"
                    onChange={(e) => updateField('email', e.target.value)}
                    className={inputClass}
                  />
                </div>

                <div className="sm:col-span-2 lg:col-span-3">
                  <label className="mb-1 block text-[11px] font-medium text-muted-foreground">
                    Ringkasan Profil
                  </label>
                  <textarea
                    rows={3}
                    value={fields.summary}
                    onChange={(e) => updateField('summary', e.target.value)}
                    className={`${inputClass} resize-none`}
                  />
                </div>
              </div>
            </div>
          )}

          {/* Area Lembar CV 2 Kolom (Sesuai Struktur Referensi) */}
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
                    {fields.photoUrl && !photoError ? (
                      <img
                        src={fields.photoUrl}
                        alt={fields.fullName || cvData.fullName}
                        onError={() => {
                          if (fields.photoUrl === DEFAULT_PHOTO_PNG) {
                            updateField('photoUrl', '/pp.jpeg')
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
                    {fields.fullName || cvData.fullName}
                  </h1>
                  <p className="mt-1.5 text-[12px] font-medium text-sky-100/90">
                    {fields.targetRole || cvData.targetRole}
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
                        {fields.location.trim() || 'kalibendo kidul rt01 rw13 Grabag Magelang, Jawa Tengah'}
                      </p>
                    </div>

                    <div>
                      <p className="font-bold text-white">Phone</p>
                      <p className="mt-0.5 text-sky-100/90">
                        {fields.phone.trim() || '-'}
                      </p>
                    </div>

                    <div>
                      <p className="font-bold text-white">E-mail</p>
                      <p className="mt-0.5 break-all text-sky-100/90">
                        {fields.email.trim() || '-'}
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
                {/* Ringkasan Profil (Paragraf Pembuka di Atas) */}
                <p className="text-[11.5px] leading-[1.65] text-slate-700">
                  {fields.summary}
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
                        {/* Kolom Tanggal di Kiri */}
                        <div className="pt-0.5 text-[11px] font-medium leading-snug text-slate-600">
                          {item.period}
                        </div>

                        {/* Kolom Jabatan & Detail di Kanan */}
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
                    {cvData.education.map((edu, idx) => {
                      const displayGpa = idx === 0 ? fields.gpa.trim() : edu.gpa
                      return (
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
                            {displayGpa && (
                              <p className="mt-1 text-[11.5px] font-medium text-slate-700">
                                IPK: {displayGpa}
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
                      )
                    })}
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