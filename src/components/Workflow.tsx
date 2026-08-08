import { useEffect, useRef, useState } from 'react'

const STEPS = [
  { icon: '📁', label: 'Upload Dataset',      desc: 'CSV, Excel, or API',       color: '#3b82f6' },
  { icon: '🔧', label: 'Clean & Process',     desc: 'Auto-normalization',        color: '#8b5cf6' },
  { icon: '🤖', label: 'AI Analysis',          desc: 'Pattern detection',         color: '#06b6d4' },
  { icon: '💡', label: 'Generate Insights',   desc: '24+ insights per dataset',  color: '#10b981' },
  { icon: '📋', label: 'Build Reports',       desc: 'One-click export',          color: '#f59e0b' },
  { icon: '🚀', label: 'Better Decisions',    desc: 'Data-driven strategy',      color: '#f43f5e' },
]

export default function Workflow() {
  const [active, setActive] = useState(-1)
  const ref = useRef<HTMLDivElement>(null)
  const animRef = useRef<ReturnType<typeof setTimeout>>(0 as unknown as ReturnType<typeof setTimeout>)

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => {
        if (entries[0].isIntersecting) {
          let i = 0
          const tick = () => {
            setActive(i)
            i++
            if (i < STEPS.length) animRef.current = setTimeout(tick, 400)
          }
          animRef.current = setTimeout(tick, 300)
        }
      },
      { threshold: 0.3 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => { observer.disconnect(); clearTimeout(animRef.current) }
  }, [])

  return (
    <section
      id="workflow"
      className="py-28"
      style={{ background: 'var(--bg2)' }}
      ref={ref}
    >
      <div className="section-container">
        <div className="text-center mb-16">
          <h2
            className="font-display mb-4"
            style={{
              fontSize: 'clamp(2rem, 4vw, 3.25rem)',
              fontWeight: 800,
              fontFamily: 'var(--font-display)',
              letterSpacing: '-0.02em',
              color: 'var(--tx1)',
            }}
          >
            From Raw Data to{' '}
            <span className="text-gradient">Business Decisions</span>
          </h2>
          <p className="text-lg max-w-lg mx-auto" style={{ color: 'var(--tx2)' }}>
            Six intelligent steps. Zero friction. Results in under 10 minutes.
          </p>
        </div>

        {/* Desktop: horizontal timeline */}
        <div className="hidden md:block">
          <div className="relative">
            {/* Connecting line */}
            <div
              className="absolute top-10 left-0 right-0 h-px"
              style={{ background: 'var(--border-hi)', top: '2.5rem' }}
            />
            {/* Animated fill */}
            <div
              className="absolute h-px transition-all duration-700 ease-out"
              style={{
                top: '2.5rem',
                left: 0,
                background: 'linear-gradient(90deg, var(--accent), hsl(calc(var(--ah) + 40) 80% 65%))',
                width: active >= 0 ? `${((active + 1) / STEPS.length) * 100}%` : '0%',
                boxShadow: '0 0 8px var(--accent-glow)',
              }}
            />

            <div className="grid grid-cols-6 gap-4 relative">
              {STEPS.map((step, i) => (
                <div
                  key={step.label}
                  className="flex flex-col items-center text-center"
                  style={{
                    opacity: i <= active ? 1 : 0.35,
                    transform: i <= active ? 'translateY(0)' : 'translateY(8px)',
                    transition: 'opacity 0.5s ease, transform 0.5s ease',
                    transitionDelay: `${i * 50}ms`,
                  }}
                >
                  <div
                    className="relative w-10 h-10 rounded-full flex items-center justify-center text-lg mb-3 z-10"
                    style={{
                      background: i <= active ? step.color : 'var(--surface)',
                      border: `2px solid ${i <= active ? step.color : 'var(--border-c)'}`,
                      boxShadow: i <= active ? `0 0 20px ${step.color}50` : 'none',
                      transition: 'background 0.4s ease, box-shadow 0.4s ease',
                    }}
                  >
                    {step.icon}
                    {i <= active && (
                      <div
                        className="absolute inset-0 rounded-full"
                        style={{ border: `2px solid ${step.color}`, animation: 'pulse-ring 1.5s ease-out' }}
                      />
                    )}
                  </div>
                  <div className="font-semibold text-sm mb-1" style={{ color: 'var(--tx1)', fontFamily: 'var(--font-display)' }}>
                    {step.label}
                  </div>
                  <div className="text-xs" style={{ color: 'var(--tx2)' }}>{step.desc}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Mobile: vertical */}
        <div className="md:hidden flex flex-col gap-0">
          {STEPS.map((step, i) => (
            <div key={step.label} className="flex gap-4">
              <div className="flex flex-col items-center">
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center text-base shrink-0"
                  style={{
                    background: i <= active ? step.color : 'var(--surface)',
                    border: `2px solid ${i <= active ? step.color : 'var(--border-c)'}`,
                    opacity: i <= active ? 1 : 0.4,
                    transition: 'all 0.4s ease',
                  }}
                >
                  {step.icon}
                </div>
                {i < STEPS.length - 1 && (
                  <div className="w-px flex-1 min-h-8 my-1" style={{ background: i < active ? step.color : 'var(--border-c)', transition: 'background 0.4s ease' }} />
                )}
              </div>
              <div className="pb-6 pt-1.5">
                <div className="font-semibold text-sm" style={{ color: 'var(--tx1)', fontFamily: 'var(--font-display)' }}>{step.label}</div>
                <div className="text-xs mt-0.5" style={{ color: 'var(--tx2)' }}>{step.desc}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA card */}
        <div
          className="mt-16 glass-card p-8 text-center"
          style={{
            background: 'linear-gradient(135deg, var(--accent-dim), hsl(calc(var(--ah) + 40) 60% 50% / 0.05))',
            borderColor: 'var(--accent-border)',
          }}
        >
          <div className="text-3xl mb-3">⚡</div>
          <h3 className="text-xl font-bold mb-2" style={{ fontFamily: 'var(--font-display)', color: 'var(--tx1)' }}>
            Average time: under 10 minutes
          </h3>
          <p className="text-sm" style={{ color: 'var(--tx2)' }}>
            From dataset upload to actionable business intelligence — faster than your morning coffee.
          </p>
        </div>
      </div>
    </section>
  )
}
