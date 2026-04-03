import { useScrollReveal } from '../hooks/useScrollReveal'
import { SectionHeading } from './SectionHeading'
import { InteractiveCard } from './InteractiveCard'
import { Briefcase, Building2, CalendarDays, MapPin } from 'lucide-react'

const experiences = [
  {
    role: 'MERN Stack Intern',
    company: 'Softronics',
    location: 'Palakkad',
    period: '2025 – Present',
    summary:
      'Building scalable product experiences with responsive UI systems, cleaner data flow, and practical product thinking.',
    points: [
      'Developed responsive dashboards using React.js',
      'Built UI patterns inspired by platforms like Meesho and Airbnb',
      'Worked on full-stack apps with MongoDB, Express.js, React.js & Node.js',
      'Improved user experience flow and optimized data handling',
    ],
  },
  {
    role: 'Technical Team Member',
    company: 'IEDC MCAS',
    location: '',
    period: '2024 – Present',
    summary:
      'Contributing to technical initiatives, collaborative problem-solving, and practical execution inside an active student innovation community.',
    points: [
      'Collaborated on technical problem-solving initiatives',
      'Contributed to website development and maintenance',
      'Worked on innovative and practical project solutions',
    ],
  },
]

export function Experience() {
  const { ref, isVisible } = useScrollReveal()

  return (
    <section id="experience" className="relative flex min-h-[100svh] items-center overflow-hidden py-20 sm:py-24 lg:py-28">
      <div className="pointer-events-none absolute left-[-10%] top-[14%] h-[30rem] w-[30rem] rounded-full bg-[var(--color-accent)]/8 blur-[150px]" />
      <div className="pointer-events-none absolute right-[-8%] bottom-[8%] h-[28rem] w-[28rem] rounded-full bg-[var(--color-accent-rose)]/10 blur-[150px]" />

      <div ref={ref} className="relative z-10 mx-auto flex w-full max-w-[1400px] flex-col justify-center px-5 sm:px-8 lg:px-10">
        <div className={`reveal ${isVisible ? 'visible' : ''}`}>
          <SectionHeading
            title="Experience"
            subtitle="The environments where I’ve been learning through product work, collaboration, and real technical constraints."
          />
        </div>

        <div className="grid gap-8 xl:grid-cols-[0.85fr_1.15fr] xl:items-stretch">
          <InteractiveCard
            className={`reveal flex h-full flex-col justify-center rounded-[2.3rem] border border-[var(--color-glass-border)] bg-[linear-gradient(160deg,color-mix(in_srgb,var(--color-bg-card)_88%,white_6%),color-mix(in_srgb,var(--color-bg-secondary)_94%,transparent))] p-8 shadow-[0_30px_90px_rgba(0,0,0,0.2)] backdrop-blur-xl md:p-10 ${isVisible ? 'visible' : ''}`}
            style={{ transitionDelay: '120ms' }}
          >
            <p className="text-sm uppercase tracking-[0.24em] text-[var(--color-text-muted)]">
              Work and growth
            </p>
            <h3 className="mt-5 font-serif text-3xl font-bold leading-[1.02] tracking-tight text-[var(--color-text-primary)] sm:text-4xl md:text-5xl lg:text-[3.6rem] xl:text-[4rem]">
              Experience shaped by
              <span className="block bg-gradient-to-r from-[var(--color-accent)] via-[var(--color-accent-rose)] to-[var(--color-text-primary)] bg-clip-text text-transparent">
                building and refining.
              </span>
            </h3>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-[var(--color-text-secondary)] md:text-lg">
              I’ve grown through hands-on product work and collaborative technical environments, learning how to balance stronger visuals with clearer systems and cleaner implementation.
            </p>
          </InteractiveCard>

          <div className="flex h-full flex-col justify-center space-y-6">
            {experiences.map((exp, index) => (
              <InteractiveCard
                as="article"
                key={exp.role}
                className={`reveal rounded-[2rem] border border-[var(--color-glass-border)] bg-[linear-gradient(180deg,color-mix(in_srgb,var(--color-bg-card)_88%,white_5%),color-mix(in_srgb,var(--color-bg-secondary)_94%,transparent))] p-7 shadow-[0_24px_70px_rgba(0,0,0,0.18)] backdrop-blur-xl md:p-8 ${isVisible ? 'visible' : ''}`}
                style={{ transitionDelay: `${220 + index * 140}ms` }}
              >
                <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
                  <div className="max-w-2xl">
                    <div className="flex items-start gap-4">
                      <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[var(--color-glass)] text-[var(--color-accent)]">
                        <Briefcase className="h-5 w-5" />
                      </div>
                      <div className="min-w-0">
                        <h3 className="font-serif text-xl font-bold leading-tight text-[var(--color-text-primary)] sm:text-2xl">
                          {exp.role}
                        </h3>
                        <div className="mt-3 flex flex-wrap gap-4 text-sm text-[var(--color-text-secondary)]">
                          <span className="inline-flex items-center gap-2">
                            <Building2 className="h-4 w-4 text-[var(--color-accent)]" />
                            {exp.company}
                          </span>
                          {exp.location && (
                            <span className="inline-flex items-center gap-2">
                              <MapPin className="h-4 w-4 text-[var(--color-accent-rose)]" />
                              {exp.location}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                    <p className="mt-6 text-sm leading-relaxed text-[var(--color-text-secondary)] md:text-base">
                      {exp.summary}
                    </p>
                  </div>

                  <span className="inline-flex items-center gap-2 text-sm font-medium text-[var(--color-text-muted)]">
                    <CalendarDays className="h-4 w-4 text-[var(--color-accent)]" />
                    {exp.period}
                  </span>
                </div>

                <div className="mt-8 grid gap-3 border-t border-[var(--color-glass-border)] pt-6">
                  {exp.points.map((point) => (
                    <div key={point} className="border-l border-[var(--color-accent-border)] pl-4">
                      <p className="text-sm leading-relaxed text-[var(--color-text-primary)]/90 md:text-base">
                        {point}
                      </p>
                    </div>
                  ))}
                </div>
              </InteractiveCard>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
