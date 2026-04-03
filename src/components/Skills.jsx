import { useScrollReveal } from '../hooks/useScrollReveal'
import { SectionHeading } from './SectionHeading'
import { InteractiveCard } from './InteractiveCard'

const devSkills = [
  { name: 'Front-end Systems', level: 92, note: 'Responsive layouts, component structure, and interaction detail' },
  { name: 'JavaScript Logic', level: 87, note: 'App behavior, modular structure, and dynamic UI flows' },
  { name: 'React Development', level: 86, note: 'Reusable interfaces with polished user experience' },
  { name: 'Backend with Node', level: 80, note: 'APIs, application flow, and practical product support' },
]

const designSkills = [
  { name: 'UI Direction', level: 88, note: 'Hierarchy, design systems, and layout rhythm' },
  { name: 'Graphic Design', level: 84, note: 'Visual composition, posters, and stronger presentation' },
  { name: 'Photoshop Craft', level: 82, note: 'Image treatment, digital polish, and graphic depth' },
]

const tools = [
  'HTML5',
  'CSS3',
  'JavaScript',
  'React',
  'Node.js',
  'Express',
  'MongoDB',
  'Tailwind',
  'Vite',
  'Git',
  'GitHub',
  'Figma',
  'Photoshop',
  'VS Code',
]

function SkillBar({ name, level, note, delay, isVisible }) {
  return (
    <div style={{ transitionDelay: `${delay}ms` }}>
      <div className="mb-2 flex items-end justify-between gap-4">
        <div>
          <h4 className="text-sm font-semibold tracking-wide text-[var(--color-text-primary)]">{name}</h4>
          <p className="mt-1 text-xs leading-relaxed text-[var(--color-text-secondary)]">{note}</p>
        </div>
        <span className="text-sm font-medium tabular-nums text-[var(--color-text-secondary)]">{level}%</span>
      </div>
      <div className="h-2 overflow-hidden rounded-full bg-[color-mix(in_srgb,var(--color-bg-primary)_82%,transparent)]">
        <div
          className="h-full rounded-full bg-gradient-to-r from-[var(--color-accent)] via-[var(--color-accent-rose)] to-[var(--color-accent)] transition-all duration-[1400ms] ease-[cubic-bezier(0.2,0.8,0.2,1)]"
          style={{ width: isVisible ? `${level}%` : '0%' }}
        />
      </div>
    </div>
  )
}

export function Skills() {
  const { ref, isVisible } = useScrollReveal()

  return (
    <section id="skills" className="relative flex min-h-[100svh] items-center overflow-hidden py-20 sm:py-24 lg:py-28">
      <div className="pointer-events-none absolute left-[-8%] top-[10%] h-[32rem] w-[32rem] rounded-full bg-[var(--color-accent)]/8 blur-[160px]" />
      <div className="pointer-events-none absolute right-[-8%] top-[28%] h-[28rem] w-[28rem] rounded-full bg-[var(--color-accent-rose)]/10 blur-[150px]" />

      <div ref={ref} className="relative z-10 mx-auto flex w-full max-w-[1400px] flex-col justify-center px-5 sm:px-8 lg:px-10">
        <div className={`reveal ${isVisible ? 'visible' : ''}`}>
          <SectionHeading
            title="Toolkit"
            subtitle="The technologies and creative tools I use to shape interfaces that feel polished, expressive, and production-ready."
          />
        </div>

        <InteractiveCard
          className={`reveal rounded-[2.4rem] border border-[var(--color-glass-border)] bg-[linear-gradient(165deg,color-mix(in_srgb,var(--color-bg-card)_88%,white_6%),color-mix(in_srgb,var(--color-bg-secondary)_94%,transparent))] p-8 shadow-[0_30px_90px_rgba(0,0,0,0.2)] backdrop-blur-xl md:p-10 lg:p-12 ${isVisible ? 'visible' : ''}`}
          style={{ transitionDelay: '120ms' }}
        >
          <div className="grid gap-10 xl:grid-cols-[0.95fr_1.05fr] xl:items-center">
            <div className="flex h-full flex-col justify-center">
              <p className="text-sm uppercase tracking-[0.24em] text-[var(--color-text-muted)]">
                Core stack
              </p>
              <h3 className="mt-5 font-serif text-3xl font-bold leading-[1.02] tracking-tight text-[var(--color-text-primary)] sm:text-4xl md:text-5xl lg:text-[4rem] xl:text-[4.3rem]">
                A toolkit built for
                <span className="block bg-gradient-to-r from-[var(--color-accent)] via-[var(--color-accent-rose)] to-[var(--color-text-primary)] bg-clip-text text-transparent">
                  clarity, speed, and visual depth.
                </span>
              </h3>
              <p className="mt-6 max-w-2xl text-base leading-relaxed text-[var(--color-text-secondary)] md:text-lg">
                I work across both product and presentation, combining engineering tools with design software so the final result feels cohesive rather than assembled.
              </p>

              <div className="mt-8 flex flex-wrap gap-2.5 sm:mt-10 sm:gap-3">
                {tools.map((tool) => (
                  <span
                    key={tool}
                    className="rounded-full border border-[var(--color-glass-border)] bg-[var(--color-glass)] px-3.5 py-2 text-xs font-medium text-[var(--color-text-primary)] sm:px-4 sm:text-sm"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>

            <div className="grid gap-8 sm:grid-cols-2">
              <div className="flex h-full flex-col justify-center">
                <h4 className="font-serif text-2xl font-bold text-[var(--color-text-primary)]">Development</h4>
                <div className="mt-6 space-y-6">
                  {devSkills.map((skill, index) => (
                    <SkillBar key={skill.name} {...skill} delay={200 + index * 90} isVisible={isVisible} />
                  ))}
                </div>
              </div>

              <div className="flex h-full flex-col justify-center">
                <h4 className="font-serif text-2xl font-bold text-[var(--color-text-primary)]">Design</h4>
                <div className="mt-6 space-y-6">
                  {designSkills.map((skill, index) => (
                    <SkillBar key={skill.name} {...skill} delay={320 + index * 90} isVisible={isVisible} />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </InteractiveCard>
      </div>
    </section>
  )
}
