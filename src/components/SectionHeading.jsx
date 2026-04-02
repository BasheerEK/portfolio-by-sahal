export function SectionHeading({ title, subtitle, align = 'left' }) {
  const centered = align === 'center'

  return (
    <div className={`mb-12 md:mb-16 ${centered ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'}`}>
      <div className={`mb-6 h-px w-20 bg-gradient-to-r from-[var(--color-accent)] via-[var(--color-accent-rose)] to-transparent ${centered ? 'mx-auto' : ''}`} />
      <h2 className="font-serif text-4xl font-bold tracking-tight text-[var(--color-text-primary)] sm:text-5xl md:text-6xl">
        <span className="bg-gradient-to-r from-[var(--color-text-primary)] via-[var(--color-text-primary)] to-[var(--color-accent-rose)] bg-clip-text text-transparent">
          {title}
        </span>
      </h2>
      {subtitle && (
        <p className={`mt-4 text-sm leading-relaxed text-[var(--color-text-secondary)] sm:text-base ${centered ? 'mx-auto' : ''}`}>
          {subtitle}
        </p>
      )}
    </div>
  )
}
