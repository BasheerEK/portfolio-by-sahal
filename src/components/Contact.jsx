import { useScrollReveal } from '../hooks/useScrollReveal'
import { SectionHeading } from './SectionHeading'
import { InteractiveCard } from './InteractiveCard'
import { Mail, Link2, Link, ExternalLink, Send } from 'lucide-react'

const links = [
  {
    icon: Mail,
    label: 'Email',
    href: 'https://mail.google.com/mail/?view=cm&fs=1&to=mhdbasheerek05@gmail.com',
    display: 'mhdbasheerek05@gmail.com',
    note: 'Best for project discussions, freelance work, and direct collaboration.',
  },
  {
    icon: Link2,
    label: 'GitHub',
    href: 'https://github.com/basheerek',
    display: 'github.com/basheerek',
    note: 'Code, experiments, and product-building workflows.',
  },
  {
    icon: Link,
    label: 'LinkedIn',
    href: 'https://linkedin.com/in/basheerek',
    display: 'linkedin.com/in/basheerek',
    note: 'Professional updates, networking, and longer-term opportunities.',
  },
]

const collaborationPoints = [
  'Freelance web projects',
  'Creative front-end work',
  'Full-stack product builds',
  'Design-minded collaboration',
]

export function Contact() {
  const { ref, isVisible } = useScrollReveal(0.25)

  return (
    <section id="contact" className="relative flex min-h-[100svh] items-center overflow-hidden bg-[var(--color-bg-secondary)] py-20 sm:py-24 lg:py-28">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[var(--color-border)] to-transparent" />
      <div className="pointer-events-none absolute left-[-10%] top-[12%] h-[32rem] w-[32rem] rounded-full bg-[var(--color-accent)]/10 blur-[160px]" />
      <div className="pointer-events-none absolute right-[-8%] bottom-[8%] h-[30rem] w-[30rem] rounded-full bg-[var(--color-accent-rose)]/12 blur-[170px]" />
      <div className="pointer-events-none absolute inset-x-[10%] top-[22%] h-px bg-gradient-to-r from-transparent via-[var(--color-accent-border)] to-transparent opacity-60" />

      <div ref={ref} className="relative z-10 mx-auto flex w-full max-w-[1400px] flex-col justify-center px-5 sm:px-8 lg:px-10">
        <div className={`reveal ${isVisible ? 'visible' : ''}`}>
          <SectionHeading
            title="Contact"
            subtitle="If you want to build something sharp, expressive, and thoughtfully executed, this is a good place to start."
          />
        </div>

        <div className="grid gap-8 xl:grid-cols-[1.05fr_0.95fr] xl:items-stretch">
          <InteractiveCard
            className={`reveal flex h-full flex-col justify-between rounded-[2.5rem] border border-[var(--color-glass-border)] bg-[linear-gradient(165deg,color-mix(in_srgb,var(--color-bg-card)_88%,white_6%),color-mix(in_srgb,var(--color-bg-secondary)_94%,transparent))] p-8 shadow-[0_30px_90px_rgba(0,0,0,0.22)] backdrop-blur-xl md:p-10 lg:p-12 ${isVisible ? 'visible' : ''}`}
            style={{ transitionDelay: '120ms' }}
          >
            <p className="text-sm uppercase tracking-[0.24em] text-[var(--color-text-muted)]">
              Let’s make it real
            </p>
            <h3 className="mt-5 max-w-3xl font-serif text-3xl font-bold leading-[1.02] tracking-tight text-[var(--color-text-primary)] sm:text-4xl md:text-5xl lg:text-[4rem] xl:text-[4.6rem]">
              Open to projects that need
              <span className="block bg-gradient-to-r from-[var(--color-accent)] via-[var(--color-accent-rose)] to-[var(--color-text-primary)] bg-clip-text text-transparent">
                clarity, atmosphere, and care.
              </span>
            </h3>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-[var(--color-text-secondary)] md:text-lg">
              I enjoy collaborating on digital products where design quality matters just as much as implementation. Whether it is a full web experience, a front-end system, or a sharper portfolio presence, I’m interested in work that wants to feel intentional.
            </p>

            <div className="mt-10 flex flex-wrap gap-3">
              {collaborationPoints.map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-[var(--color-glass-border)] bg-[var(--color-glass)] px-4 py-2 text-sm font-medium text-[var(--color-text-primary)]"
                >
                  {item}
                </span>
              ))}
            </div>

            <div className="mt-12 grid gap-6 border-t border-[var(--color-glass-border)] pt-8 lg:grid-cols-[0.95fr_1.05fr]">
              <div>
                <p className="text-sm uppercase tracking-[0.24em] text-[var(--color-text-muted)]">
                  Primary contact
                </p>
                <a
                  href="https://mail.google.com/mail/?view=cm&fs=1&to=mhdbasheerek05@gmail.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-3 rounded-full border border-[var(--color-glass-border)] bg-[var(--color-glass)] px-5 py-3 text-sm font-medium text-[var(--color-text-primary)] transition-colors duration-300 hover:border-[var(--color-accent-border)] hover:text-[var(--color-accent)]"
                >
                  <Send className="h-4 w-4" />
                  mhdbasheerek05@gmail.com
                </a>
              </div>

              <div>
                <p className="text-sm uppercase tracking-[0.24em] text-[var(--color-text-muted)]">
                  Ideal for
                </p>
                <p className="mt-4 text-sm leading-relaxed text-[var(--color-text-primary)]/90 md:text-base">
                  New website builds, redesigns, front-end-heavy collaboration, and product work that needs stronger visual character without losing usability.
                </p>
              </div>
            </div>
          </InteractiveCard>

          <div className="flex h-full flex-col justify-center space-y-6">
            {links.map(({ icon: Icon, label, href, display, note }, index) => (
              <InteractiveCard
                as="a"
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className={`reveal flex min-h-[180px] rounded-[2rem] border border-[var(--color-glass-border)] bg-[linear-gradient(180deg,color-mix(in_srgb,var(--color-bg-card)_88%,white_5%),color-mix(in_srgb,var(--color-bg-secondary)_94%,transparent))] p-6 shadow-[0_24px_70px_rgba(0,0,0,0.18)] backdrop-blur-xl sm:p-7 md:p-8 ${isVisible ? 'visible' : ''}`}
                style={{ transitionDelay: `${220 + index * 120}ms` }}
              >
                <div className="flex w-full items-start gap-5">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[var(--color-glass)] text-[var(--color-accent)]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <h4 className="font-serif text-xl font-bold text-[var(--color-text-primary)] sm:text-2xl">
                          {label}
                        </h4>
                        <p className="mt-2 text-sm font-medium text-[var(--color-text-secondary)]">
                          {display}
                        </p>
                      </div>
                      <ExternalLink className="mt-1 h-4 w-4 shrink-0 text-[var(--color-accent)]" />
                    </div>
                    <p className="mt-4 text-sm leading-relaxed text-[var(--color-text-primary)]/90 md:text-base">
                      {note}
                    </p>
                  </div>
                </div>
              </InteractiveCard>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
