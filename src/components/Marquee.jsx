import { Sparkles } from 'lucide-react'

const marqueeItems = [
  "React.js", "MongoDB", "Express", "Node.js", "Tailwind CSS", 
  "UI/UX Design", "Figma", "Digital Experiences", "Next.js", "Javascript", "Web Animations"
]

export function Marquee() {
  return (
    <div className="relative z-20 my-12 flex scale-[1.01] flex-row overflow-hidden border-y border-[var(--color-border)] bg-[var(--color-bg-secondary)]/50 p-2 py-4 shadow-2xl backdrop-blur-sm [--gap:0.9rem] [gap:var(--gap)] -rotate-1 sm:my-14 sm:py-5 md:my-16 md:scale-[1.03] md:py-6 md:[--gap:1rem] lg:-rotate-2 lg:py-8">
      {/* Decorative gradient lines on marquee edges */}
      <div className="absolute inset-0 pointer-events-none border-t border-[var(--color-accent)]/20" />
      <div className="absolute inset-0 pointer-events-none border-b border-[var(--color-accent-rose)]/20" />

      {/* Marquee Content */}
      {Array(4).fill(0).map((_, i) => (
        <div key={i} className="flex shrink-0 justify-around [gap:var(--gap)] animate-marquee flex-row">
           {marqueeItems.map((item, index) => (
              <div key={index} className="group mx-3 flex items-center sm:mx-4 md:mx-6">
                <span className="bg-gradient-to-r from-[var(--color-text-primary)] to-[var(--color-text-secondary)] bg-clip-text font-serif text-lg font-bold uppercase tracking-[0.14em] text-transparent transition-all duration-500 group-hover:from-[var(--color-accent)] group-hover:to-[var(--color-accent-rose)] sm:text-xl md:text-2xl lg:text-3xl">
                  {item}
                </span>
                <Sparkles className="ml-5 h-4 w-4 animate-pulse text-[var(--color-accent)] sm:ml-7 sm:h-5 sm:w-5 md:ml-10 md:h-6 md:w-6" />
              </div>
           ))}
        </div>
      ))}
    </div>
  )
}
