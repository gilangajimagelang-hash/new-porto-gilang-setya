import { skillGroups } from '@/lib/portfolio-data'
import { BrandIcon } from './brand-icon'
import { Reveal, SectionHeading, TiltCard } from './primitives'

export function Skills() {
  return (
    <section id="skills" className="relative scroll-mt-20 overflow-hidden py-20 md:py-28">
      <div className="pointer-events-none absolute top-1/3 left-1/2 size-[36rem] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,color-mix(in_srgb,var(--primary)_12%,transparent),transparent_68%)]" aria-hidden="true" />
      <div className="relative mx-auto max-w-6xl px-5 sm:px-6">
        <SectionHeading
          index="02"
          eyebrow="KEAHLIAN"
          title={<>Keahlian &amp; <span className="text-gradient">Teknologi.</span></>}
          description="Kemampuan teknis yang saya kuasai dan terapkan dalam pengembangan aplikasi web, backend, serta pengelolaan basis data."
        />

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          {skillGroups.map((group, i) => (
            <Reveal key={group.title} delay={0.08 * i} className="h-full min-w-0">
              <TiltCard className="glass rounded-3xl p-5 sm:p-6 md:p-8">
                <div className="flex min-w-0 items-start justify-between gap-4">
                  <div className="min-w-0">
                    <h3 className="text-lg font-semibold text-foreground sm:text-xl">{group.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{group.description}</p>
                  </div>
                  <span className="font-mono text-xs text-neon">0{i + 1}</span>
                </div>
                <ul className="mt-6 flex flex-wrap gap-2.5 sm:mt-8 sm:gap-3 [transform:translateZ(30px)]">
                  {group.skills.map((skill) => (
                    <li
                      key={skill.name}
                      className="flex items-center gap-2 rounded-xl border border-slate-900/10 bg-slate-900/[0.03] px-3.5 py-2 text-xs font-medium text-foreground transition-colors hover:border-neon/40 hover:text-neon dark:border-white/10 dark:bg-white/[0.04] sm:gap-2.5 sm:px-4 sm:py-2.5 sm:text-sm"
                    >
                      <BrandIcon name={skill.icon} className="size-4 shrink-0" />
                      {skill.name}
                    </li>
                  ))}
                </ul>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
