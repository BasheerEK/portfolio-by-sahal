import { useState } from "react";
import { useScrollReveal } from "../hooks/useScrollReveal";
import { ArrowDown, Sparkles } from "lucide-react";
import Grainient from './Grainient';

export function Hero() {
  const { ref, isVisible } = useScrollReveal(0.1);

  // Interactive 3D Tilt State
  const [tiltStyle, setTiltStyle] = useState({
    transform:
      "perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)",
    transition: "transform 0.5s ease-out",
  });

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    // Max rotation 12deg
    const rotateX = ((centerY - y) / centerY) * 12;
    const rotateY = ((x - centerX) / centerX) * 12;

    setTiltStyle({
      transform: `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`,
      transition: "transform 0.1s ease-out",
      transformStyle: "preserve-3d",
    });
  };

  const handleMouseLeave = () => {
    setTiltStyle({
      transform:
        "perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)",
      transition: "transform 0.5s ease-out",
      transformStyle: "preserve-3d",
    });
  };

  return (
    <section
      ref={ref}
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Cinematic Gradient Background with Inverse Parallax */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <Grainient
          color1="#FF9FFC"
          color2="#5227FF"
          color3="#B19EEF"
          timeSpeed={0.25}
          colorBalance={0}
          warpStrength={1}
          warpFrequency={5}
          warpSpeed={2}
          warpAmplitude={50}
          blendAngle={0}
          blendSoftness={0.05}
          rotationAmount={500}
          noiseScale={2}
          grainAmount={0.1}
          grainScale={2}
          grainAnimated={false}
          contrast={1.5}
          gamma={1}
          saturation={1}
          centerX={0}
          centerY={0}
          zoom={0.9}
        />
        {/* Dark theme blend overlay so it sits nicely */}
        <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-bg-primary)] via-transparent to-[var(--color-bg-primary)] opacity-72" />
      </div>

      {/* Content */}
      <div className="relative z-10 mx-auto w-full max-w-[1400px] px-5 sm:px-8 lg:px-10 py-24 sm:py-28 lg:py-32 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-10 items-center">
        <div className="pointer-events-none absolute inset-y-16 left-5 right-5 rounded-[3rem] bg-[var(--color-bg-primary)] opacity-20 blur-3xl lg:left-8 lg:right-[46%]" />

        {/* Left Column (Text) */}
        <div
          className={`transition-[opacity,transform] duration-1000 ${isVisible ? "opacity-100" : "opacity-0"}`}
        >
          {/* Status - Cyberpunk Ticket Label */}
          <div
            className={`hidden sm:inline-flex items-stretch border border-[var(--color-border)] bg-gradient-to-r from-[var(--color-bg-card)] to-[var(--color-bg-primary)]/50 mb-8 lg:mb-12 transition-[opacity,transform,border-color,box-shadow] duration-700 hover:border-[var(--color-accent)] hover:shadow-[0_0_20px_rgba(0,229,255,0.1)] cursor-default ${
              isVisible
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-8"
            }`}
            style={{ transitionDelay: "200ms" }}
          >
            {/* Ticket Edge Detailing */}
            <div className="flex flex-col justify-between px-2 py-1.5 border-r border-dashed border-[var(--color-border)]">
              <div className="w-1 h-1 bg-[var(--color-accent)] opacity-50" />
              <div className="w-1 h-1 bg-[var(--color-accent)] opacity-50" />
            </div>

            {/* Main Badge Content */}
            <div className="flex items-center px-5 py-2.5 gap-4">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[var(--color-accent)] animate-pulse shadow-[0_0_10px_var(--color-accent)]" />
                <span className="text-[10px] uppercase font-bold tracking-widest text-[var(--color-accent)] font-mono">
                  ACTV.
                </span>
              </div>
              <p className="text-[11px] uppercase font-bold tracking-[0.2em] text-[var(--color-text-primary)]">
                Ready to{" "}
                <span className="text-[var(--color-text-primary)]">
                  work & collaborate
                </span>
              </p>
            </div>
          </div>

          {/* Main heading */}
          <h1
            className={`font-serif text-5xl sm:text-6xl lg:text-[3.5rem] xl:text-[4.75rem] font-bold leading-[1.05] tracking-tight mb-6 transition-[opacity,transform] duration-700 ${
              isVisible
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-8"
            }`}
            style={{ transitionDelay: "400ms" }}
          >
            <span className="block text-[var(--color-text-primary)]">
              I design &
            </span>
            <span className="block text-[var(--color-text-primary)]">
              build digital
            </span>
            <span className="block mt-1 xl:mt-2 bg-gradient-to-r from-[var(--color-accent)] via-purple-400 to-[var(--color-accent-rose)] bg-clip-text text-transparent animate-gradient">
              experiences.
            </span>
          </h1>

          {/* Subtitle */}
          <p
            className={`text-lg sm:text-xl text-[var(--color-text-secondary)] max-w-xl leading-relaxed mb-10 lg:mb-12 transition-[opacity,transform] duration-700 ${
              isVisible
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-8"
            }`}
            style={{
              transitionDelay: "600ms",
              textShadow: "0 1px 12px color-mix(in srgb, var(--color-bg-primary) 85%, transparent)",
            }}
          >
            MERN Stack Developer & UI/UX Enthusiast. I craft scalable,
            high-performance web applications with a cinematic aesthetic.
          </p>

          {/* CTAs */}
          <div
            className={`flex flex-wrap gap-4 transition-[opacity,transform] duration-700 ${
              isVisible
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-8"
            }`}
            style={{ transitionDelay: "800ms" }}
          >
            {/* Primary button with gradient border */}
            <a href="#projects" className="relative inline-flex group">
              <div className="absolute transition-all duration-1000 opacity-70 -inset-px bg-gradient-to-r from-[var(--color-accent)] via-purple-500 to-[var(--color-accent-rose)] rounded-xl blur-lg group-hover:opacity-100 group-hover:-inset-1 group-hover:duration-200 animate-pulse"></div>
              <div className="relative inline-flex items-center gap-2 px-8 py-4 bg-[var(--color-bg-primary)] text-[var(--color-text-primary)] font-semibold rounded-xl transition-all duration-200 text-sm border border-[var(--color-border)] group-hover:border-transparent">
                <Sparkles className="w-4 h-4 text-[var(--color-accent)]" />
                <span>View My Work</span>
              </div>
            </a>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-8 py-4 bg-[var(--color-bg-card)] border border-[var(--color-border)] text-[var(--color-text-primary)] font-semibold rounded-xl hover:border-[var(--color-accent-border)] hover:bg-[var(--color-accent-subtle)] transition-all duration-300 text-sm backdrop-blur-sm"
            >
              Get in Touch
            </a>
          </div>
        </div>

        {/* Right Column (Profile Card) */}
        <div
          className={`relative hidden lg:flex justify-center transition-[opacity,transform] duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"}`}
          style={{ transitionDelay: "600ms" }}
        >
          {/* 3D Container Tracked by Mouse */}
          <div
            className="w-full max-w-[400px] perspective-[1000px] relative z-20 group"
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
          >
            <div
              className="relative w-full aspect-[4/5] rounded-[2rem] p-2 bg-[var(--color-bg-card)] border border-[var(--color-border)] hover:border-[var(--color-accent-border)] transition-colors duration-500 shadow-2xl"
              style={tiltStyle}
            >
              {/* Decorative Glow inside 3D space */}
              <div className="absolute -inset-4 bg-gradient-to-tr from-[var(--color-accent)]/20 via-transparent to-[var(--color-accent-rose)]/20 blur-2xl opacity-0 group-hover:opacity-50 transition-opacity duration-700 pointer-events-none" />

              {/* Image Container with inner Z-translation */}
              <div
                className="relative w-full h-full rounded-[1.5rem] overflow-hidden border border-[var(--color-border)]"
                style={{ transform: "translateZ(20px)" }}
              >
                <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-bg-primary)]/80 via-transparent to-transparent z-10" />
                <img
                  src="/basheer.jpeg"
                  alt="Muhammed Basheer EK"
                  className="w-full h-full object-cover object-center transform group-hover:scale-[1.08] transition-transform duration-700 ease-out"
                />
              </div>

              {/* Floating Badge with massive Z-translation parallax */}
              <div
                className="absolute -bottom-6 -left-6 z-20 bg-[var(--color-bg-secondary)]/90 backdrop-blur-md border border-[var(--color-border)] p-4 rounded-2xl shadow-[0_20px_40px_rgba(0,0,0,0.4)] pointer-events-none hidden xl:block border-t-[var(--color-accent-border)]"
                style={{ transform: "translateZ(60px)" }}
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[var(--color-accent)] to-purple-500 flex items-center justify-center shadow-[0_0_15px_var(--color-accent-subtle)] animate-pulse-glow">
                    <Sparkles className="w-4 h-4 text-white" />
                  </div>
                  <div>
                    <p className="text-[10px] text-[var(--color-text-muted)] font-serif uppercase tracking-widest font-bold">
                      Creative
                    </p>
                    <p className="text-sm font-bold text-[var(--color-text-primary)]">
                      Developer
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div
        className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-fade-in"
        style={{ animationDelay: "1.5s", opacity: 0 }}
      >
        <a
          href="#about"
          className="flex flex-col items-center gap-2 text-[var(--color-text-muted)] hover:text-[var(--color-accent)] transition-colors group"
        >
          <span className="text-[10px] tracking-[0.2em] font-medium uppercase font-serif">
            Scroll
          </span>
          <ArrowDown className="w-4 h-4 animate-scroll-cue opacity-80 group-hover:opacity-100" />
        </a>
      </div>
    </section>
  );
}
