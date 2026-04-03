import { useScrollReveal } from '../hooks/useScrollReveal'
import { SectionHeading } from './SectionHeading'
import { InteractiveCard } from './InteractiveCard'
import { GraduationCap, Code, Lightbulb, Palette } from 'lucide-react'

const roles = [
  {
    icon: GraduationCap,
    title: 'Student',
    description: 'BCA student at Malabar College of Advanced Studies, Vengara with a strong focus on full-stack thinking and design sensitivity.',
  },
  {
    icon: Code,
    title: 'Developer',
    description: 'MERN Stack Intern at Softronics, Palakkad building responsive interfaces, scalable features, and real-world application flows.',
  },
  {
    icon: Lightbulb,
    title: 'Innovator',
    description: 'Technical Team Member at IEDC MCAS, contributing to collaborative problem-solving and practical tech initiatives.',
  },
  {
    icon: Palette,
    title: 'Designer',
    description: 'Graphic designer and resin artist bringing cinematic direction, composition, and detail into digital experiences.',
  },
]

const focusAreas = [
  'Responsive interfaces with clean hierarchy',
  'Full-stack thinking grounded in product needs',
  'Creative front-end systems with stronger mood',
  'Digital experiences that feel polished and easy to trust',
]

export function About() {
  const { ref, isVisible } = useScrollReveal()

  return (
    <section id="about" className="relative flex min-h-[100svh] items-center overflow-hidden py-20 sm:py-24 lg:py-28">
      <div className="pointer-events-none absolute left-[-10%] top-[10%] h-[32rem] w-[32rem] rounded-full bg-[var(--color-accent)]/8 blur-[160px]" />
      <div className="pointer-events-none absolute right-[-8%] bottom-[5%] h-[28rem] w-[28rem] rounded-full bg-[var(--color-accent-rose)]/10 blur-[150px]" />

      <div ref={ref} className="relative z-10 mx-auto flex w-full max-w-[1400px] flex-col justify-center px-5 sm:px-8 lg:px-10">
        <div className={`reveal ${isVisible ? 'visible' : ''}`}>
          <SectionHeading
            title="About Me"
            subtitle="A creative developer shaping interfaces with structure, atmosphere, and a strong sense of visual direction."
          />
        </div>

        <div className="grid gap-8 xl:grid-cols-[1.2fr_0.8fr] xl:items-stretch">
          <InteractiveCard
            className={`reveal flex h-full flex-col justify-center rounded-[2.4rem] border border-[var(--color-glass-border)] bg-[linear-gradient(160deg,color-mix(in_srgb,var(--color-bg-card)_88%,white_6%),color-mix(in_srgb,var(--color-bg-secondary)_94%,transparent))] p-8 shadow-[0_30px_90px_rgba(0,0,0,0.2)] backdrop-blur-xl md:p-10 lg:p-12 ${isVisible ? 'visible' : ''}`}
            style={{ transitionDelay: '120ms' }}
          >
            <p className="text-sm uppercase tracking-[0.24em] text-[var(--color-text-muted)]">
              Design-led development
            </p>
            <h3 className="mt-5 max-w-3xl font-serif text-3xl font-bold leading-[1.02] tracking-tight text-[var(--color-text-primary)] sm:text-4xl md:text-5xl lg:text-[4rem] xl:text-[4.5rem]">
              I build digital experiences that feel
              <span className="block bg-gradient-to-r from-[var(--color-accent)] via-[var(--color-accent-rose)] to-[var(--color-text-primary)] bg-clip-text text-transparent">
                cinematic, clear, and considered.
              </span>
            </h3>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-[var(--color-text-secondary)] md:text-lg">
              My work lives between strong visual taste and practical engineering. I enjoy taking real product problems and giving them structure, polish, and a stronger emotional presence without losing usability.
            </p>

            <div className="mt-10 grid gap-4 sm:grid-cols-2">
              {focusAreas.map((item, index) => (
                <div
                  key={item}
                  className="border-l border-[var(--color-accent-border)] pl-4"
                  style={{ transitionDelay: `${index * 60}ms` }}
                >
                  <p className="text-sm leading-relaxed text-[var(--color-text-primary)] md:text-base">
                    {item}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-10 max-w-2xl border-t border-[var(--color-glass-border)] pt-8">
              <p className="font-serif text-2xl italic leading-relaxed text-[var(--color-text-primary)] md:text-[2rem]">
                “I want the things I build to feel thoughtful at every layer, from first impression to final interaction.”
              </p>
            </div>
          </InteractiveCard>

          <InteractiveCard
            className={`reveal flex h-full flex-col rounded-[2.1rem] border border-[var(--color-glass-border)] bg-[linear-gradient(180deg,color-mix(in_srgb,var(--color-bg-secondary)_90%,white_4%),color-mix(in_srgb,var(--color-bg-card)_96%,transparent))] p-7 shadow-[0_24px_70px_rgba(0,0,0,0.18)] backdrop-blur-xl md:p-8 ${isVisible ? 'visible' : ''}`}
            style={{ transitionDelay: '220ms' }}
          >
            <p className="text-sm uppercase tracking-[0.24em] text-[var(--color-text-muted)]">
              What I bring
            </p>

            <div className="mt-6 divide-y divide-[var(--color-glass-border)]">
              {roles.map((role) => {
                const RoleIcon = role.icon
                return (
                  <div key={role.title} className="flex gap-4 py-5 first:pt-0 last:pb-0">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[var(--color-glass)] text-[var(--color-accent)]">
                      <RoleIcon className="h-5 w-5" />
                    </div>
                    <div className="min-w-0">
                      <h4 className="font-serif text-xl font-bold text-[var(--color-text-primary)] sm:text-2xl">
                        {role.title}
                      </h4>
                      <p className="mt-2 text-sm leading-relaxed text-[var(--color-text-secondary)] md:text-base">
                        {role.description}
                      </p>
                    </div>
                  </div>
                )
              })}
            </div>
          </InteractiveCard>
        </div>
      </div>
    </section>
  )
}
