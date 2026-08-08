import { useEffect, useRef, useState } from 'react'

const STATS = [
  { value: 50, suffix: 'M+', label: 'Datasets Processed', icon: '🗄️', color: '#3b82f6' },
  { value: 100, suffix: 'K+', label: 'Active Users',        icon: '👥', color: '#8b5cf6' },
  { value: 98,  suffix: '%',  label: 'Prediction Accuracy', icon: '🎯', color: '#10b981' },
  { value: 24,  suffix: '/7', label: 'AI Monitoring',        icon: '📡', color: '#f59e0b' },
]

function CountUp({ target, suffix, active }: { target: number; suffix: string; active: boolean }) {
  const [count, setCount] = useState(0)
  const rafRef = useRef<number>(0)

  useEffect(() => {
    if (!active) return
    const duration = 1800
    const start = performance.now()

    const tick = (now: number) => {
      const pct = Math.min((now - start) / duration, 1)
      const ease = 1 - Math.pow(1 - pct, 3)
      setCount(Math.round(target * ease))
      if (pct < 1) rafRef.current = requestAnimationFrame(tick)
    }

    rafRef.current = requestAnimationFrame(tick)
    return () => { if (rafRef.current) cancelAnimationFrame(rafRef.current) }
  }, [active, target])

  return (
    <span>
      {count}{suffix}
    </span>
  )
}

export default function Stats() {
  const [active, setActive] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => { if (entries[0].isIntersecting) setActive(true) },
      { threshold: 0.4 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section className="py-28" style={{ background: 'var(--bg)' }} ref={ref}>
      <div className="section-container">
        <div className="text-center mb-16">
          <h2
            className="font-display"
            style={{
              fontSize: 'clamp(2rem, 4vw, 3.25rem)',
              fontWeight: 800,
              fontFamily: 'var(--font-display)',
              letterSpacing: '-0.02em',
              color: 'var(--tx1)',
            }}
          >
            The Scale of{' '}
            <span className="text-gradient">InsightNexus</span>
          </h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {STATS.map((stat, i) => (
            <div
              key={stat.label}
              className="glass-card p-8 text-center group"
              style={{
                animationDelay: `${i * 100}ms`,
                transitionDelay: `${i * 80}ms`,
              }}
            >
              <div
                className="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl mx-auto mb-4 transition-all duration-300 group-hover:scale-110"
                style={{ background: `${stat.color}18`, border: `1px solid ${stat.color}30` }}
              >
                {stat.icon}
              </div>

              <div
                className="font-bold mb-1 leading-none"
                style={{
                  fontSize: '2.5rem',
                  fontFamily: 'var(--font-display)',
                  color: stat.color,
                  animation: active ? `count-up 0.6s ease ${i * 100}ms both` : 'none',
                }}
              >
                <CountUp target={stat.value} suffix={stat.suffix} active={active} />
              </div>

              <div className="text-sm font-medium" style={{ color: 'var(--tx2)', fontFamily: 'var(--font-sans)' }}>
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
