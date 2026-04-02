export function Footer() {
  return (
    <footer className="relative py-10 bg-[var(--color-bg-primary)] overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[var(--color-accent)] to-transparent opacity-30" />
      
      <div className="max-w-6xl mx-auto px-5 sm:px-8 relative z-10">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="font-serif font-bold text-lg text-[var(--color-text-primary)]">Basheer<span className="text-[var(--color-accent)]">.</span></span>
          </div>
          
          <div className="text-xs font-medium text-[var(--color-text-muted)] tracking-wider uppercase">
            © {new Date().getFullYear()} — Designed & Built
          </div>
        </div>
      </div>
    </footer>
  )
}
