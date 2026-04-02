import { ThemeProvider } from './context/ThemeContext'
import { Navbar } from './components/Navbar'
import { Hero } from './components/Hero'
import { About } from './components/About'
import { Skills } from './components/Skills'
import { Experience } from './components/Experience'
import { Projects } from './components/Projects'
import { Education } from './components/Education'
import { Contact } from './components/Contact'
import { Footer } from './components/Footer'
import { Marquee } from './components/Marquee'

function App() {
  return (
    <ThemeProvider>
      {/* Background Colors and Overlays */}
      <div className="fixed inset-0 bg-[var(--color-bg-primary)] transition-colors duration-400 -z-10" />
      <div className="grain-overlay pointer-events-none"></div>

      {/* Animated Glowing Grid Background */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        {/* Moving Perspective Grid */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,var(--color-border)_1px,transparent_1px),linear-gradient(to_bottom,var(--color-border)_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_100%_100%_at_50%_0%,#000_70%,transparent_100%)] opacity-[0.15] animate-[grid-move_15s_linear_infinite] origin-top" style={{ transform: 'perspective(500px) rotateX(60deg)' }} />
        
        {/* Flowing Aurora Orbs */}
        <div className="absolute top-0 right-[-20%] w-[70vw] h-[70vw] bg-[var(--color-accent)]/10 rounded-full blur-[150px] animate-float" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[60vw] h-[60vw] bg-[var(--color-accent-rose)]/10 rounded-full blur-[120px] animate-float" style={{ animationDelay: '2s' }} />
        <div className="absolute top-[40%] left-[20%] w-[50vw] h-[50vw] bg-purple-500/10 rounded-full blur-[120px] animate-float" style={{ animationDelay: '4s' }} />
      </div>

      <div className="relative min-h-screen transition-colors duration-400 z-10 w-full overflow-hidden">
        <Navbar />
        <main>
          <Hero />
          <Marquee />
          <About />
          <Skills />
          <Experience />
          <Projects />
          <Education />
          <Contact />
        </main>
        <Footer />
      </div>
    </ThemeProvider>
  )
}

export default App
