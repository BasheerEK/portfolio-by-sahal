import { useScrollReveal } from '../hooks/useScrollReveal'
import { SectionHeading } from './SectionHeading'
import { InteractiveCard } from './InteractiveCard'
import { GraduationCap } from 'lucide-react'

const education = [
  {
    degree: 'Bachelor of Computer Application (BCA)',
    institution: 'Malabar College of Advanced Studies, Vengara',
    period: '2023 – 2026',
    current: true,
  },
  {
    degree: 'MERN Stack Development',
    institution: 'Softronics',
    period: '2025 – Present',
    current: true,
  },
  {
    degree: 'Higher Secondary Education — Biology Science',
    institution: 'PPTM Higher Secondary School, Cherur',
    period: '2021 – 2023',
    current: false,
  },
]

export function Education() {
  const { ref, isVisible } = useScrollReveal()

  return (
    <section id="education" className="relative flex min-h-[100svh] items-center overflow-hidden py-20 sm:py-24 lg:py-28">
      <div className="absolute left-[8%] top-1/2 w-[28rem] h-[28rem] bg-[var(--color-accent-rose)]/7 blur-[130px] rounded-full pointer-events-none" />
      <div className="absolute right-[-10%] top-[8%] w-[24rem] h-[24rem] bg-[var(--color-accent)]/6 blur-[120px] rounded-full pointer-events-none" />

      <div className="relative z-10 mx-auto flex w-full max-w-[1400px] flex-col justify-center px-5 sm:px-8 lg:px-10">
        <div ref={ref} className={`reveal ${isVisible ? 'visible' : ''}`}>
          <SectionHeading
            number="05"
            title="Education"
            subtitle="My academic journey and learning path."
          />
        </div>

        <div className="mt-10 space-y-4 md:mt-12">
          {education.map((edu, i) => (
            <InteractiveCard
              key={i}
              className={`group relative overflow-hidden rounded-[1.85rem] border border-y-[var(--color-glass-border)] border-r-[var(--color-glass-border)] border-l-[3px] border-l-[var(--color-glass-border)] bg-[linear-gradient(180deg,color-mix(in_srgb,var(--color-bg-card)_88%,white_5%),color-mix(in_srgb,var(--color-bg-secondary)_92%,transparent))] p-6 transition-all duration-500 hover:border-l-[var(--color-accent-rose)] hover:shadow-[0_26px_70px_rgba(0,0,0,0.2)] backdrop-blur-xl md:p-8 reveal ${isVisible ? 'visible' : ''}`}
              style={{ transitionDelay: `${(i + 1) * 150}ms` }}
            >
              <div className="absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-[var(--color-accent-rose)] to-transparent opacity-70" />
              
              <div className="relative z-10 flex flex-col sm:flex-row sm:items-center gap-5 md:gap-6">
                <div className="w-12 h-12 rounded-2xl bg-[var(--color-glass)] border border-[var(--color-glass-border)] flex items-center justify-center shrink-0 group-hover:border-[var(--color-accent-rose)] group-hover:-translate-y-1 transition-all duration-500 shadow-[0_10px_24px_rgba(0,0,0,0.14)]">
                  <GraduationCap className="w-6 h-6 text-[var(--color-text-primary)] group-hover:text-[var(--color-accent-rose)] transition-colors" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
                    <h3 className="font-serif text-xl md:text-2xl font-bold text-[var(--color-text-primary)]">
                      {edu.degree}
                    </h3>
                    <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 shrink-0">
                      <span className="text-sm font-medium font-serif text-[var(--color-text-muted)] bg-[var(--color-glass)] px-3 py-1 rounded-full border border-[var(--color-glass-border)]">
                        {edu.period}
                      </span>
                      {edu.current && (
                        <span className="rounded-full border border-[var(--color-accent-border)] bg-[color-mix(in_srgb,var(--color-accent)_12%,transparent)] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-[var(--color-accent)]">
                          Current
                        </span>
                      )}
                    </div>
                  </div>
                  <p className="text-[var(--color-text-secondary)] mt-2 font-medium">
                    {edu.institution}
                  </p>
                </div>
              </div>
            </InteractiveCard>
          ))}
        </div>
      </div>
    </section>
  )
}
