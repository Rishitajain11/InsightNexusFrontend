import { useEffect, useRef } from 'react'

const FEATURES = [
  {
    icon: '🧠',
    title: 'AI Insight Generator',
    desc: "Automatically surface hidden patterns and business opportunities from your data using our proprietary large-scale analytics model.",
    color: '#3b82f6',
  },
  {
    icon: '🔮',
    title: 'Predictive Analytics',
    desc: 'Forecast revenue, churn, and growth with 98% accuracy using advanced ML pipelines trained on billions of enterprise data points.',
    color: '#8b5cf6',
  },
  {
    icon: '📊',
    title: 'Interactive Dashboards',
    desc: 'Build pixel-perfect dashboards in minutes. Drag, drop, resize, and share with your team — no code required.',
    color: '#06b6d4',
  },
  {
    icon: '🗄️',
    title: 'Dataset Management',
    desc: 'Upload CSV, Excel, or connect live data sources. Automated cleaning, deduplication, and schema normalization built in.',
    color: '#10b981',
  },
  {
    icon: '📡',
    title: 'Real-Time Monitoring',
    desc: 'Stream live KPIs with sub-second latency. Set intelligent alerts and receive anomaly notifications before they impact revenue.',
    color: '#f59e0b',
  },
  {
    icon: '🔐',
    title: 'Enterprise Security',
    desc: 'SOC 2 Type II certified, GDPR compliant, end-to-end encryption, SSO/SAML, role-based access, and full audit logging.',
    color: '#f43f5e',
  },
]

export default function Features() {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll('.reveal').forEach((el, i) => {
              setTimeout(() => el.classList.add('visible'), i * 80)
            })
          }
        })
      },
      { threshold: 0.1 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section id="features" className="py-28" style={{ background: 'var(--bg)' }} ref={ref}>
      <div className="section-container">
        <div className="text-center mb-16 reveal">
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
            Everything You Need For{' '}
            <span className="text-gradient">Intelligent Analytics</span>
          </h2>
          <p className="text-lg max-w-xl mx-auto" style={{ color: 'var(--tx2)' }}>
            One platform. Infinite insights. From raw data to boardroom-ready decisions in minutes.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {FEATURES.map((f, i) => (
            <FeatureCard key={f.title} feature={f} delay={i * 80} />
          ))}
        </div>
      </div>
    </section>
  )
}

function FeatureCard({
  feature,
  delay,
}: {
  feature: typeof FEATURES[0]
  delay: number
}) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            setTimeout(() => {
              if (ref.current) {
                ref.current.style.opacity = '1'
                ref.current.style.transform = 'translateY(0)'
              }
            }, delay)
          }
        })
      },
      { threshold: 0.1 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [delay])

  return (
    <div
      ref={ref}
      className="glass-card p-7 cursor-default group"
      style={{
        opacity: 0,
        transform: 'translateY(20px)',
        transition: `opacity 0.6s ease ${delay}ms, transform 0.6s ease ${delay}ms, background 0.25s ease, border-color 0.25s ease, box-shadow 0.25s ease, transform 0.25s ease`,
      }}
    >
      {/* Icon with glow ring */}
      <div className="relative w-14 h-14 mb-5">
        <div
          className="absolute inset-0 rounded-2xl blur-xl opacity-0 group-hover:opacity-60 transition-opacity duration-300"
          style={{ background: feature.color }}
        />
        <div
          className="relative w-14 h-14 rounded-2xl flex items-center justify-center text-2xl"
          style={{
            background: `${feature.color}18`,
            border: `1px solid ${feature.color}30`,
          }}
        >
          {feature.icon}
        </div>
      </div>

      <h3
        className="text-lg font-bold mb-2"
        style={{ fontFamily: 'var(--font-display)', color: 'var(--tx1)' }}
      >
        {feature.title}
      </h3>
      <p className="text-sm leading-relaxed" style={{ color: 'var(--tx2)' }}>
        {feature.desc}
      </p>

      <div
        className="mt-5 flex items-center gap-1.5 text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-200"
        style={{ color: feature.color }}
      >
        Learn more
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
          <path d="M3 7h8M7 3l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
    </div>
  )
}
