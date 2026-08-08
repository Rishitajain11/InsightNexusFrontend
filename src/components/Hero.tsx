import { useEffect, useRef } from 'react'
import ProductDemo from './ProductDemo'

function AnimatedBackground() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Grid */}
      <div className="absolute inset-0 grid-bg opacity-40" />

      {/* Gradient blobs */}
      <div
        className="absolute rounded-full blur-3xl"
        style={{
          width: 600, height: 600,
          top: '-10%', left: '-5%',
          background: 'radial-gradient(circle, hsl(var(--ah) var(--as) var(--al) / 0.18) 0%, transparent 70%)',
          animation: 'float-a 12s ease-in-out infinite',
        }}
      />
      <div
        className="absolute rounded-full blur-3xl"
        style={{
          width: 500, height: 500,
          bottom: '-5%', right: '-10%',
          background: 'radial-gradient(circle, hsl(calc(var(--ah) + 40) 70% 65% / 0.15) 0%, transparent 70%)',
          animation: 'float-b 15s ease-in-out infinite',
        }}
      />
      <div
        className="absolute rounded-full blur-2xl"
        style={{
          width: 300, height: 300,
          top: '40%', left: '45%',
          background: 'radial-gradient(circle, hsl(calc(var(--ah) + 20) 80% 70% / 0.1) 0%, transparent 70%)',
          animation: 'float-a 10s ease-in-out infinite reverse',
        }}
      />

      {/* Floating particles */}
      {Array.from({ length: 20 }).map((_, i) => (
        <div
          key={i}
          className="absolute rounded-full"
          style={{
            width: Math.random() * 3 + 1,
            height: Math.random() * 3 + 1,
            top: `${Math.random() * 100}%`,
            left: `${Math.random() * 100}%`,
            background: 'var(--accent)',
            opacity: Math.random() * 0.4 + 0.1,
            animation: `float-c ${Math.random() * 4 + 4}s ease-in-out infinite`,
            animationDelay: `${Math.random() * -6}s`,
          }}
        />
      ))}
    </div>
  )
}

function TrustBadge({ text }: { text: string }) {
  return (
    <span className="flex items-center gap-1.5 text-sm" style={{ color: 'var(--tx2)' }}>
      <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
        <circle cx="7" cy="7" r="7" fill="var(--accent-dim)" />
        <path d="M4 7l2 2 4-4" stroke="var(--accent)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      {text}
    </span>
  )
}

export default function Hero() {
  const leftRef = useRef<HTMLDivElement>(null)
  const rightRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const delay = (el: HTMLElement | null, ms: number) => {
      if (!el) return
      setTimeout(() => {
        el.style.opacity = '1'
        el.style.transform = 'translateY(0)'
      }, ms)
    }
    delay(leftRef.current, 100)
    delay(rightRef.current, 300)
  }, [])

  return (
    <section
      className="relative min-h-screen flex items-center pt-28 pb-16 overflow-hidden"
      style={{ background: 'var(--bg)' }}
    >
      <AnimatedBackground />

      <div className="section-container relative z-10 w-full">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">

          {/* Left content */}
          <div
            ref={leftRef}
            style={{
              opacity: 0,
              transform: 'translateY(28px)',
              transition: 'opacity 0.8s ease, transform 0.8s ease',
            }}
          >
            <h1
              className="font-display mb-6 leading-[1.05]"
              style={{
                fontSize: 'clamp(2.5rem, 5vw, 4.25rem)',
                fontWeight: 800,
                fontFamily: 'var(--font-display)',
                letterSpacing: '-0.02em',
              }}
            >
              Turn Complex Data Into{' '}
              <span className="text-gradient">Intelligent Business Decisions</span>
            </h1>

            <p
              className="mb-8 leading-relaxed text-lg"
              style={{ color: 'var(--tx2)', maxWidth: 500 }}
            >
              InsightNexus helps businesses upload datasets, discover AI-powered insights,
              visualize trends, automate reporting, and forecast future growth — all in real time.
            </p>

            <div className="flex flex-wrap gap-3 mb-8">
              <button className="btn-primary text-base px-7 py-4">
                Start Free
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
              <button className="btn-ghost text-base px-6 py-4">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <circle cx="8" cy="8" r="7" stroke="currentColor" strokeWidth="1.5" />
                  <path d="M6.5 5.5l4 2.5-4 2.5V5.5Z" fill="currentColor" />
                </svg>
                Watch Demo
              </button>
            </div>

            <div className="flex flex-wrap gap-5">
              <TrustBadge text="Trusted by 10,000+ businesses" />
              <TrustBadge text="Enterprise security" />
              <TrustBadge text="AI-powered analytics" />
            </div>

            {/* Social proof avatars */}
            <div className="flex items-center gap-3 mt-6">
              <div className="flex -space-x-2">
                {['#f59e0b','#3b82f6','#10b981','#8b5cf6','#f43f5e'].map((c, i) => (
                  <div key={i} className="w-8 h-8 rounded-full border-2 flex items-center justify-center text-xs font-bold text-white"
                    style={{ background: c, borderColor: 'var(--bg)' }}>
                    {['SC','MR','AP','JP','EV'][i]}
                  </div>
                ))}
              </div>
              <div>
                <div className="flex gap-0.5">
                  {Array.from({length:5}).map((_,i)=>(
                    <svg key={i} width="12" height="12" viewBox="0 0 12 12" fill="#f59e0b"><path d="M6 1l1.4 3h3.1l-2.5 1.8.9 3L6 7 3.1 8.8l.9-3L1.5 4H4.6L6 1z"/></svg>
                  ))}
                </div>
                <div className="text-xs" style={{ color: 'var(--tx2)' }}>4.9/5 from 2,400+ reviews</div>
              </div>
            </div>
          </div>

          {/* Right: Product demo */}
          <div
            ref={rightRef}
            className="relative"
            style={{
              opacity: 0,
              transform: 'translateY(28px)',
              transition: 'opacity 0.8s ease, transform 0.8s ease',
            }}
          >
            {/* Glow behind demo */}
            <div
              className="absolute inset-0 rounded-3xl blur-3xl -z-10"
              style={{ background: 'radial-gradient(ellipse, var(--accent-glow) 0%, transparent 70%)', transform: 'scale(1.1)' }}
            />

            {/* MacBook frame */}
            <div className="relative">
              {/* Screen */}
              <div className="rounded-3xl overflow-hidden" style={{ aspectRatio: '16/10', boxShadow: '0 50px 150px rgba(0,0,0,0.7), 0 0 0 1px rgba(255,255,255,0.08)' }}>
                <div className="w-full h-full">
                  <ProductDemo />
                </div>
              </div>

              {/* Base */}
              <div className="h-3 rounded-b-lg mx-8 mt-0" style={{ background: 'rgba(255,255,255,0.06)', boxShadow: '0 4px 20px rgba(0,0,0,0.4)' }} />
              <div className="h-1 rounded-b-xl mx-12" style={{ background: 'rgba(255,255,255,0.03)' }} />
            </div>

            {/* Floating badges */}
            <div
              className="float-badge absolute -left-8 top-1/4 glass-hi rounded-2xl px-4 py-3 hidden lg:flex items-center gap-2.5"
              style={{ boxShadow: '0 8px 32px var(--shadow)' }}
            >
              <div className="w-8 h-8 rounded-xl flex items-center justify-center text-base" style={{ background: 'rgba(16,185,129,0.15)' }}>🎯</div>
              <div>
                <div className="text-xs font-bold text-white">Prediction Accuracy</div>
                <div className="text-sm font-bold" style={{ color: '#10b981' }}>98.2%</div>
              </div>
            </div>

            <div
              className="float-badge-delay absolute -right-6 bottom-1/3 glass-hi rounded-2xl px-4 py-3 hidden lg:flex items-center gap-2.5"
              style={{ boxShadow: '0 8px 32px var(--shadow)' }}
            >
              <div className="w-8 h-8 rounded-xl flex items-center justify-center text-base" style={{ background: 'rgba(59,130,246,0.15)' }}>⚡</div>
              <div>
                <div className="text-xs font-bold text-white">Insights Generated</div>
                <div className="text-sm font-bold" style={{ color: 'var(--accent)' }}>50M+</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
