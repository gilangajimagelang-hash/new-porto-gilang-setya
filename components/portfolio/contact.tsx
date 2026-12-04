'use client'

import { ArrowUpRight, Briefcase, Mail, Send } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { profile } from '@/lib/portfolio-data'
import { GithubIcon } from './brand-icon'
import { Reveal, SectionHeading } from './primitives'

const links = [
  { 
    label: 'Email', 
    value: 'gilangajimagelang@gmail.com', 
    href: 'mailto:gilangajimagelang@gmail.com', 
    icon: <Mail className="size-5" aria-hidden="true" /> 
  },
  { 
    label: 'GitHub', 
    value: 'github.com/gilangajimagelang-hash', 
    href: 'https://github.com/gilangajimagelang-hash', 
    icon: <GithubIcon className="size-5" /> 
  },
  { 
    label: 'LinkedIn', 
    value: profile.linkedin ? profile.linkedin.replace('https://', '') : 'linkedin.com', 
    href: profile.linkedin || '#', 
    icon: <Briefcase className="size-5" aria-hidden="true" /> 
  },
]

const fieldClass =
  'w-full rounded-xl border border-slate-900/12 bg-white/85 px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/70 outline-none transition-colors focus:border-primary/60 focus:ring-2 focus:ring-primary/20 dark:border-white/10 dark:bg-white/[0.04] dark:focus:border-neon/60 dark:focus:ring-neon/20'

export function Contact() {
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle')

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setStatus('sending')

    const formData = new FormData(e.currentTarget)
    
    // GANTI "YOUR_ACCESS_KEY_HERE" DENGAN ACCESS KEY DARI EMAIL ANDA
    formData.append('access_key', 'a886f9a7-4d7c-41dc-990b-bda128349707')
    formData.append('subject', `Pesan Portofolio Baru dari ${formData.get('name')}`)

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: formData,
      })

      const data = await response.json()

      if (data.success) {
        setStatus('success')
        ;(e.target as HTMLFormElement).reset()
      } else {
        setStatus('error')
      }
    } catch (err) {
      setStatus('error')
    }
  }

  return (
    <section id="contact" className="relative scroll-mt-20 overflow-hidden py-20 md:py-28">
      <div className="pointer-events-none absolute bottom-0 left-1/2 size-[40rem] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,color-mix(in_srgb,var(--violet)_12%,transparent),transparent_68%)]" aria-hidden="true" />
      <div className="relative mx-auto max-w-6xl px-5 sm:px-6">
        <SectionHeading
          index="05"
          eyebrow="KONTAK"
          title={<>{'Hubungi '}<span className="text-gradient">Saya.</span></>}
          description="Untuk keperluan rekrutmen, wawancara kerja, atau pertanyaan terkait proyek, Anda dapat menghubungi saya melalui formulir atau kontak berikut."
        />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[0.82fr_1.18fr] lg:gap-8">
          <Reveal className="min-w-0">
            <ul className="flex flex-col gap-3">
              {links.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target={link.href.startsWith('mailto:') ? undefined : '_blank'}
                    rel="noopener noreferrer"
                    className="glass group flex items-center gap-4 rounded-2xl p-4 transition-colors hover:border-neon/40 sm:p-5"
                  >
                    <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary dark:bg-white/5 dark:text-neon">{link.icon}</span>
                    <span className="min-w-0 flex-1">
                      <span className="block font-mono text-xs uppercase tracking-widest text-muted-foreground">{link.label}</span>
                      <span className="block truncate text-sm font-medium text-foreground sm:text-base">{link.value}</span>
                    </span>
                    <ArrowUpRight className="size-4 shrink-0 text-muted-foreground transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-neon" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.1} className="min-w-0">
            <form onSubmit={handleSubmit} className="glass rounded-3xl p-5 sm:p-6 md:p-8">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5">
                <div>
                  <label htmlFor="name" className="mb-2 block text-sm font-medium text-muted-foreground">Nama</label>
                  <input id="name" name="name" required maxLength={100} autoComplete="name" placeholder="Nama lengkap Anda" className={fieldClass} />
                </div>
                <div>
                  <label htmlFor="email" className="mb-2 block text-sm font-medium text-muted-foreground">Email</label>
                  <input id="email" name="email" type="email" required maxLength={200} autoComplete="email" placeholder="nama@email.com" className={fieldClass} />
                </div>
              </div>
              <div className="mt-4 sm:mt-5">
                <label htmlFor="message" className="mb-2 block text-sm font-medium text-muted-foreground">Pesan</label>
                <textarea id="message" name="message" required rows={5} maxLength={2000} placeholder="Ceritakan ide atau kebutuhan Anda..." className={`${fieldClass} resize-none`} />
              </div>
              <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-xs leading-relaxed text-muted-foreground">
                  {status === 'sending' && 'Sedang mengirim pesan...'}
                  {status === 'success' && '✅ Pesan berhasil terkirim! Terima kasih.'}
                  {status === 'error' && '❌ Gagal mengirim pesan. Silakan coba lagi.'}
                  {status === 'idle' && 'Pesan akan langsung terkirim otomatis ke email saya.'}
                </p>
                <button
                  type="submit"
                  disabled={status === 'sending'}
                  className="group inline-flex w-full shrink-0 cursor-pointer items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-primary to-neon px-6 py-3.5 text-sm font-semibold text-white shadow-[0_8px_28px_rgb(37_99_235/0.25)] transition-all hover:-translate-y-0.5 hover:shadow-[0_12px_36px_rgb(37_99_235/0.35)] disabled:opacity-50 dark:text-slate-950 dark:shadow-[0_8px_28px_rgb(34_211_238/0.28)] dark:hover:shadow-[0_12px_40px_rgb(34_211_238/0.45)] sm:w-auto sm:rounded-full sm:py-3"
                >
                  {status === 'sending' ? 'Mengirim...' : 'Kirim Pesan'}
                  <Send className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                </button>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  )
}