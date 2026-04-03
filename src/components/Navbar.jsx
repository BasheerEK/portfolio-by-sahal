import { useState, useEffect } from 'react'
import { useTheme } from '../context/ThemeContext'
import { Menu, X, Sun, Moon } from 'lucide-react'

const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Education', href: '#education' },
  { label: 'Contact', href: '#contact' },
]

export function Navbar() {
  const { isDark, toggleTheme } = useTheme()
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => { document.body.style.overflow = '' }
  }, [mobileOpen])

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-[cubic-bezier(0.2,0.8,0.2,1)] ${
          scrolled
            ? 'py-3 sm:py-4'
            : 'py-4 sm:py-6'
        }`}
      >
        <div 
          className={`mx-auto flex w-full max-w-[1400px] items-center justify-between px-4 sm:px-8 lg:px-10 transition-all duration-500 ${
            scrolled ? 'bg-[var(--color-bg-card)]/80 backdrop-blur-xl border border-[var(--color-border)] rounded-2xl shadow-[0_4px_30px_rgba(0,0,0,0.1)]' : 'bg-transparent border-transparent'
          }`}
          style={scrolled ? { padding: '0.75rem 1rem' } : {}}
        >
          {/* Logo */}
          <a href="#" className="group flex items-center gap-1.5">
            <span className="font-serif text-lg font-bold tracking-tight text-[var(--color-text-primary)] transition-colors sm:text-xl">
              Basheer
            </span>
            <span className="text-[var(--color-accent)] font-serif text-2xl leading-none font-bold">.</span>
          </a>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-1 absolute left-1/2 -translate-x-1/2">
            {navLinks.map(link => (
              <a
                key={link.href}
                href={link.href}
                className="relative px-2.5 py-2 text-sm text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] transition-colors duration-300 group xl:px-3"
              >
                <span>{link.label}</span>
                <span className="absolute bottom-0 left-1/2 w-0 h-0.5 bg-gradient-to-r from-[var(--color-accent)] to-[var(--color-accent-rose)] -translate-x-1/2 transition-all duration-300 ease-out group-hover:w-full opacity-0 group-hover:opacity-100 rounded-full"></span>
              </a>
            ))}
          </div>

          {/* Right side */}
          <div className="flex items-center gap-2">
            <button
              onClick={toggleTheme}
              className="p-2.5 rounded-xl text-[var(--color-text-secondary)] hover:text-[var(--color-accent)] bg-[var(--color-bg-primary)] border border-[var(--color-border)] hover:border-[var(--color-accent-border)] hover:bg-[var(--color-accent-subtle)] transition-all duration-300"
              aria-label="Toggle theme"
            >
              <div className="relative w-4 h-4">
                <Sun className={`w-4 h-4 absolute inset-0 transition-all duration-500 delay-100 ${isDark ? 'opacity-0 scale-50 rotate-90' : 'opacity-100 scale-100 rotate-0'}`} />
                <Moon className={`w-4 h-4 absolute inset-0 transition-all duration-500 delay-100 ${isDark ? 'opacity-100 scale-100 rotate-0' : 'opacity-0 scale-50 -rotate-90'}`} />
              </div>
            </button>

            <button
              onClick={() => setMobileOpen(true)}
              className="lg:hidden p-2.5 rounded-xl text-[var(--color-text-secondary)] hover:text-[var(--color-accent)] bg-[var(--color-bg-primary)] border border-[var(--color-border)] hover:border-[var(--color-accent-border)] transition-colors"
              aria-label="Open menu"
            >
              <Menu className="w-4 h-4" />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <div
        className={`fixed inset-0 z-[60] transition-all duration-500 lg:hidden ${
          mobileOpen ? 'visible' : 'invisible'
        }`}
      >
        <div
          className={`absolute inset-0 bg-black/60 backdrop-blur-md transition-opacity duration-500 ${
            mobileOpen ? 'opacity-100' : 'opacity-0'
          }`}
          onClick={() => setMobileOpen(false)}
        />
        <div
          className={`absolute right-3 top-3 bottom-3 w-[min(20rem,calc(100vw-1.5rem))] bg-[var(--color-bg-secondary)] border border-[var(--color-border)] rounded-3xl shadow-2xl transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
            mobileOpen ? 'translate-x-0' : 'translate-x-[calc(100%+2rem)]'
          } overflow-hidden`}
        >
          {/* Mobile menu accent top */}
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[var(--color-accent)] to-[var(--color-accent-rose)]" />
          
          <div className="flex items-center justify-between p-6 border-b border-[var(--color-border)]">
            <span className="font-serif text-lg font-bold text-[var(--color-text-primary)]">
              Menu
            </span>
            <button
              onClick={() => setMobileOpen(false)}
              className="p-2 rounded-xl text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] bg-[var(--color-bg-card)] border border-[var(--color-border)] transition-colors"
              aria-label="Close menu"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
          <div className="p-4 flex flex-col gap-2">
            {navLinks.map((link, i) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="px-5 py-3.5 text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] hover:bg-[var(--color-bg-card)] rounded-xl transition-all duration-200 text-sm font-medium border border-transparent hover:border-[var(--color-border)]"
                style={{ animationDelay: `${i * 50}ms` }}
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </>
  )
}
