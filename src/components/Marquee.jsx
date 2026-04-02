import { Sparkles } from 'lucide-react'

const marqueeItems = [
  "React.js", "MongoDB", "Express", "Node.js", "Tailwind CSS", 
  "UI/UX Design", "Figma", "Digital Experiences", "Next.js", "Javascript", "Web Animations"
]

export function Marquee() {
  return (
    <div className="relative flex overflow-hidden p-2 [--gap:1rem] [gap:var(--gap)] flex-row border-y border-[var(--color-border)] bg-[var(--color-bg-secondary)]/50 backdrop-blur-sm py-5 md:py-8 -rotate-2 scale-105 my-16 z-20 shadow-2xl">
      {/* Decorative gradient lines on marquee edges */}
      <div className="absolute inset-0 pointer-events-none border-t border-[var(--color-accent)]/20" />
      <div className="absolute inset-0 pointer-events-none border-b border-[var(--color-accent-rose)]/20" />

      {/* Marquee Content */}
      {Array(4).fill(0).map((_, i) => (
        <div key={i} className="flex shrink-0 justify-around [gap:var(--gap)] animate-marquee flex-row">
           {marqueeItems.map((item, index) => (
              <div key={index} className="flex items-center mx-4 md:mx-6 group">
                <span className="text-xl md:text-3xl font-serif font-bold text-transparent bg-clip-text bg-gradient-to-r from-[var(--color-text-primary)] to-[var(--color-text-secondary)] uppercase tracking-wider group-hover:from-[var(--color-accent)] group-hover:to-[var(--color-accent-rose)] transition-all duration-500">
                  {item}
                </span>
                <Sparkles className="w-6 h-6 ml-8 md:ml-12 text-[var(--color-accent)] animate-pulse" />
              </div>
           ))}
        </div>
      ))}
    </div>
  )
}
