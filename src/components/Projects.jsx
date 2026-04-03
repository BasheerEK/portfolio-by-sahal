import { useScrollReveal } from '../hooks/useScrollReveal'
import { SectionHeading } from './SectionHeading'
import { InteractiveCard } from './InteractiveCard'
import { ExternalLink, LayoutDashboard, Server, BookOpen } from 'lucide-react'

const projects = [
  {
    icon: LayoutDashboard,
    title: 'Dashboard Application',
    description:
      'Responsive dashboard inspired by Airbnb and Meesho with clear data presentation, structured hierarchy, and a smoother product experience.',
    tech: ['React.js', 'CSS', 'JavaScript'],
    note: 'Built to make dense information feel cleaner and easier to navigate.',
  },
  {
    icon: Server,
    title: 'Full Stack Web Apps',
    description:
      'Complete MERN applications with authentication, database integration, and practical API architecture for real product workflows.',
    tech: ['MongoDB', 'Express.js', 'React.js', 'Node.js'],
    note: 'Focused on complete functionality, application flow, and reliable structure.',
  },
  {
    icon: BookOpen,
    title: 'College Mini Project',
    description:
      'A structured web project centered on practical thinking, maintainable code, and clean implementation decisions.',
    tech: ['HTML', 'CSS', 'JavaScript'],
    note: 'Shaped around clarity, fundamentals, and maintainable front-end architecture.',
  },
]

export function Projects() {
  const { ref, isVisible } = useScrollReveal()

  return (
    <section id="projects" className="relative flex min-h-[100svh] items-center overflow-hidden bg-[var(--color-bg-secondary)] py-20 sm:py-24 lg:py-28">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[var(--color-border)] to-transparent" />
      <div className="pointer-events-none absolute left-[-8%] top-[10%] h-[30rem] w-[30rem] rounded-full bg-[var(--color-accent)]/8 blur-[150px]" />
      <div className="pointer-events-none absolute right-[-8%] bottom-[6%] h-[28rem] w-[28rem] rounded-full bg-[var(--color-accent-rose)]/10 blur-[150px]" />

      <div ref={ref} className="relative z-10 mx-auto flex w-full max-w-[1400px] flex-col justify-center px-5 sm:px-8 lg:px-10">
        <div className={`reveal ${isVisible ? 'visible' : ''}`}>
          <SectionHeading
            title="Projects"
            subtitle="Selected work that reflects how I shape interfaces, structure product flows, and bring visual polish into practical builds."
          />
        </div>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {projects.map((project, index) => {
            const ProjectIcon = project.icon

            return (
              <InteractiveCard
                as="article"
                key={project.title}
                className={`reveal flex h-full flex-col rounded-[2.1rem] border border-[var(--color-glass-border)] bg-[linear-gradient(165deg,color-mix(in_srgb,var(--color-bg-card)_88%,white_6%),color-mix(in_srgb,var(--color-bg-secondary)_94%,transparent))] p-7 shadow-[0_24px_70px_rgba(0,0,0,0.18)] backdrop-blur-xl md:p-8 ${isVisible ? 'visible' : ''}`}
                style={{ transitionDelay: `${120 + index * 120}ms` }}
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[var(--color-glass)] text-[var(--color-accent)]">
                    <ProjectIcon className="h-5 w-5" />
                  </div>
                  <ExternalLink className="mt-1 h-4 w-4 shrink-0 text-[var(--color-accent)]" />
                </div>

                <div className="mt-6">
                  <h3 className="font-serif text-2xl font-bold leading-[1.05] tracking-tight text-[var(--color-text-primary)] sm:text-3xl">
                    {project.title}
                  </h3>
                  <p className="mt-4 text-sm leading-relaxed text-[var(--color-text-secondary)] md:text-base">
                    {project.description}
                  </p>
                </div>

                <div className="mt-8 border-t border-[var(--color-glass-border)] pt-6">
                  <p className="text-sm leading-relaxed text-[var(--color-text-primary)]/90">
                    {project.note}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap gap-2">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-[var(--color-glass-border)] bg-[var(--color-glass)] px-3 py-1.5 text-xs font-medium text-[var(--color-text-primary)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </InteractiveCard>
            )
          })}
        </div>
      </div>
    </section>
  )
}
