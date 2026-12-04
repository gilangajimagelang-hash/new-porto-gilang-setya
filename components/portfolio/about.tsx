
'use client'

import Image from 'next/image'
import { useEffect, useState } from 'react'
import { Reveal, SectionHeading, TiltCard } from './primitives'
import {
  GraduationCap,
  Sparkles,
  Target,
  Code2,
  Database,
  Palette,
  Globe,
  Laptop,
  Layers,
} from 'lucide-react'

const rotatingTexts = [
  'Halo, saya Gilang Setya Adji.',
  'Saya mahasiswa Teknik Informatika STMIK Bina Patria.',
  'Saya tertarik pada dunia Web Development.',
  'Saya senang membangun website yang responsif dan interaktif.',
  'Saya terus mengembangkan kemampuan Frontend, Backend, dan Database.',
]

const facts = [
  {
    icon: GraduationCap,
    number: '01',
    label: 'PENDIDIKAN',
    title: 'Teknik Informatika',
    description:
      'Mahasiswa STMIK Bina Patria yang terus memperdalam ilmu teknologi informasi, pemrograman, dan pengembangan sistem.',
  },
  {
    icon: Sparkles,
    number: '02',
    label: 'MINAT & KREATIVITAS',
    title: 'Web & Digital Technology',
    description:
      'Memiliki ketertarikan pada Web Development, UI/UX Design, database, serta menciptakan pengalaman digital yang menarik.',
  },
  {
    icon: Target,
    number: '03',
    label: 'FOKUS PENGEMBANGAN',
    title: 'Full-Stack Web & Database',
    description:
      'Terbiasa membangun sistem dari sisi Frontend, logika Backend, hingga perancangan skema database relasional yang terstruktur.',
  },
]

const specialties = [
  { icon: Code2, label: 'Web Development' },
  { icon: Database, label: 'Database Systems' },
  { icon: Palette, label: 'UI/UX Design' },
  { icon: Globe, label: 'Responsive Website' },
  { icon: Layers, label: 'Frontend & Backend' },
]

export function About() {
  const [textIndex, setTextIndex] = useState(0)

  useEffect(() => {
    const interval = window.setInterval(() => {
      setTextIndex((current) => (current + 1) % rotatingTexts.length)
    }, 3000)

    return () => window.clearInterval(interval)
  }, [])

  return (
    <section
      id="about"
      className="relative isolate scroll-mt-20 overflow-hidden py-20 md:py-28"
    >
      {/* Background decoration */}
      <div
        className="pointer-events-none absolute -left-32 top-1/4 size-[30rem] rounded-full bg-[radial-gradient(circle,rgba(59,130,246,0.11),transparent_68%)] dark:bg-[radial-gradient(circle,rgba(34,211,238,0.1),transparent_68%)]"
        aria-hidden="true"
      />

      <div
        className="pointer-events-none absolute -right-32 bottom-0 size-[30rem] rounded-full bg-[radial-gradient(circle,rgba(56,189,248,0.11),transparent_68%)] dark:bg-[radial-gradient(circle,rgba(99,102,241,0.1),transparent_68%)]"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-6">
        {/* Section heading */}
        <SectionHeading
          index="01"
          eyebrow="PROFIL SAYA"
          title={
            <>
              Tentang <span className="text-gradient">Saya.</span>
            </>
          }
        />

        <div className="mt-8 grid items-center gap-10 lg:mt-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          {/* PROFILE IMAGE */}
          <Reveal className="relative mx-auto w-full max-w-[360px] sm:max-w-[390px]">
            <div
              className="pointer-events-none absolute -inset-6 rounded-[2.5rem] bg-[radial-gradient(circle,rgba(59,130,246,0.18),transparent_70%)] dark:bg-[radial-gradient(circle,rgba(34,211,238,0.15),transparent_70%)]"
              aria-hidden="true"
            />

            <div className="relative rounded-[2rem] border border-slate-900/10 bg-gradient-to-br from-blue-500/40 via-sky-400/30 to-indigo-500/40 p-[1px] shadow-[0_24px_60px_rgba(15,23,42,0.12)] dark:border-white/10 dark:from-cyan-400/40 dark:via-sky-400/20 dark:to-indigo-500/40 dark:shadow-[0_24px_70px_rgba(0,0,0,0.55)]">
              <div className="relative overflow-hidden rounded-[calc(2rem-1px)] bg-card">
                <Image
                  src="/pp.jpeg"
                  alt="Foto profil Gilang Setya Adji"
                  width={800}
                  height={950}
                  className="aspect-[4/5] w-full object-cover object-center transition-transform duration-700 hover:scale-[1.03]"
                  sizes="(min-width: 1024px) 390px, 90vw"
                />

                {/* Photo overlay */}
                <div
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/20 to-transparent"
                  aria-hidden="true"
                />

                {/* Profile identity */}
                <div className="absolute inset-x-5 bottom-5">
                  <p className="font-mono text-[10px] tracking-[0.28em] text-sky-300">
                    INFORMATICS ENGINEERING
                  </p>

                  <h3 className="mt-1 text-xl font-bold tracking-tight text-white sm:text-2xl">
                    Gilang Setya Adji
                  </h3>

                  <p className="mt-1 text-xs text-white/75 sm:text-sm">
                    Informatics Student &amp; Web Developer
                  </p>
                </div>
              </div>
            </div>

            {/* Floating profile badge */}
            <div className="glass absolute right-3 top-3 rounded-xl px-3.5 py-2.5 shadow-lg sm:-right-6 sm:top-8 sm:px-4 sm:py-3">
              <div className="flex items-center gap-2">
                <span className="size-2 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]" />
                <p className="font-mono text-[9px] tracking-widest text-muted-foreground">
                  PROFILE STATUS
                </p>
              </div>

              <p className="mt-1 text-xs font-bold text-foreground sm:text-sm">
                Learning &amp; Building
              </p>
            </div>

            {/* Decorative element */}
            <div className="glass absolute -bottom-3 left-3 flex size-11 items-center justify-center rounded-xl text-primary shadow-lg sm:-bottom-4 sm:-left-5 sm:size-12">
              <Laptop size={21} />
            </div>
          </Reveal>

          {/* PROFILE DESCRIPTION */}
          <div className="min-w-0">
            <Reveal>
              <div className="mb-4 flex items-center gap-3">
                <span className="h-px w-8 bg-primary" />

                <p className="font-mono text-xs tracking-[0.2em] text-primary">
                  PERKENALAN SINGKAT
                </p>
              </div>

              {/* AUTOMATIC ROTATING TEXT */}
              <div className="min-h-[88px] sm:min-h-[112px]">
                <h3
                  key={textIndex}
                  aria-live="polite"
                  className="about-rotating-text max-w-2xl text-2xl font-bold leading-snug tracking-tight text-foreground sm:text-3xl lg:text-[2.45rem]"
                >
                  {rotatingTexts[textIndex]}
                </h3>
              </div>

              <div className="mt-3 flex items-center gap-2">
                {rotatingTexts.map((_, index) => (
                  <span
                    key={index}
                    className={`h-1.5 rounded-full transition-all duration-500 ${
                      textIndex === index
                        ? 'w-8 bg-primary'
                        : 'w-2 bg-slate-300 dark:bg-white/15'
                    }`}
                  />
                ))}
              </div>

              <p className="mt-6 text-sm leading-7 text-muted-foreground sm:text-base sm:leading-8">
                Perkenalkan, saya Gilang Setya Adji, mahasiswa Program Studi
                Teknik Informatika di STMIK Bina Patria. Saya memiliki
                ketertarikan terhadap perkembangan teknologi, khususnya dalam
                bidang pemrograman dan pengembangan aplikasi berbasis web.
              </p>

              <p className="mt-4 text-sm leading-7 text-muted-foreground sm:text-base sm:leading-8">
                Saya senang mengeksplorasi bagaimana sebuah ide dapat diwujudkan
                menjadi website yang menarik, responsif, dan mudah digunakan.
                Saya juga terus mempelajari pengelolaan database serta proses
                pengembangan sistem dari sisi frontend maupun backend.
              </p>

              <p className="mt-4 text-sm leading-7 text-muted-foreground sm:text-base sm:leading-8">
                Bagi saya, setiap proyek merupakan kesempatan untuk belajar,
                mencoba hal baru, meningkatkan kemampuan, dan menghasilkan karya
                digital yang dapat memberikan manfaat bagi orang lain.
              </p>
            </Reveal>

            {/* SPECIALTIES */}
            <Reveal delay={0.12}>
              <div className="mt-7">
                <p className="mb-3.5 font-mono text-[10px] tracking-[0.2em] text-muted-foreground">
                  BIDANG YANG SAYA MINATI
                </p>

                <div className="flex flex-wrap gap-2">
                  {specialties.map((item) => (
                    <div
                      key={item.label}
                      className="inline-flex items-center gap-2 rounded-xl border border-slate-900/10 bg-white/92 px-3 py-2 text-xs font-medium text-foreground shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/40 hover:text-primary dark:border-white/10 dark:bg-white/[0.04] dark:hover:border-cyan-400/40 dark:hover:text-cyan-300"
                    >
                      <item.icon className="size-4 text-primary" />
                      {item.label}
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </div>

        {/* INFORMATION CARDS */}
        <div className="mt-16 sm:mt-20">
          <Reveal>
            <div className="mb-6 flex items-center gap-4">
              <h3 className="text-lg font-bold text-foreground sm:text-xl">
                Profil &amp; Perjalanan Saya
              </h3>

              <span className="h-px flex-1 bg-border" />

              <span className="font-mono text-[10px] text-primary">
                01 — 03
              </span>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {facts.map((fact, i) => (
              <Reveal
                key={fact.number}
                delay={0.08 * i}
                className="h-full min-w-0"
              >
                <TiltCard className="glass group h-full rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary/35">
                  <div className="flex items-center justify-between">
                    <div className="flex size-11 items-center justify-center rounded-xl border border-primary/15 bg-primary/10 text-primary transition-colors group-hover:bg-primary/15">
                      <fact.icon className="size-5" />
                    </div>

                    <span className="font-mono text-xs tracking-widest text-primary/70">
                      {fact.number}
                    </span>
                  </div>

                  <p className="mt-6 font-mono text-[10px] tracking-[0.2em] text-muted-foreground">
                    {fact.label}
                  </p>

                  <h4 className="mt-2 text-lg font-bold text-foreground">
                    {fact.title}
                  </h4>

                  <p className="mt-2.5 text-sm leading-7 text-muted-foreground">
                    {fact.description}
                  </p>

                  <div className="mt-5 h-px w-10 bg-gradient-to-r from-primary to-transparent transition-all duration-300 group-hover:w-20" />
                </TiltCard>
              </Reveal>
            ))}
          </div>
        </div>
      </div>

      {/* ROTATING TEXT ANIMATION */}
      <style>{`
        @keyframes aboutFadeIn {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .about-rotating-text {
          animation: aboutFadeIn 0.4s ease both;
        }

        @media (prefers-reduced-motion: reduce) {
          .about-rotating-text {
            animation: none;
          }
        }
      `}</style>
    </section>
  )
}
