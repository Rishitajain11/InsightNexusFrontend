const TESTIMONIALS = [
  {
    name: 'Sarah Chen',
    role: 'VP of Data Science',
    company: 'TechFlow Inc.',
    avatar: 'SC',
    color: '#3b82f6',
    rating: 5,
    text: "InsightNexus transformed how we analyze customer data. Our predictive models are now 94% accurate and our data team's output tripled in the first quarter. ROI was 340%.",
  },
  {
    name: 'Marcus Rodriguez',
    role: 'CEO',
    company: 'ScaleUp Ventures',
    avatar: 'MR',
    color: '#8b5cf6',
    rating: 5,
    text: "The AI predictions are uncannily accurate. We caught a major market shift three weeks before our competitors even noticed it. That single insight paid for a year of service.",
  },
  {
    name: 'Aisha Patel',
    role: 'Chief Analytics Officer',
    company: 'GlobalRetail Co.',
    avatar: 'AP',
    color: '#10b981',
    rating: 5,
    text: "Automated reporting alone saved our team 200 hours per month. The dashboard is so intuitive that non-technical stakeholders now generate their own reports independently.",
  },
  {
    name: 'James Park',
    role: 'Director of BI',
    company: 'FinanceFirst',
    avatar: 'JP',
    color: '#f59e0b',
    rating: 5,
    text: "Implementation took two days. Results started showing in week one. The anomaly detection caught a $2.4M billing discrepancy we would have missed for months. Remarkable platform.",
  },
  {
    name: 'Elena Vasquez',
    role: 'Head of Strategy',
    company: 'GrowthOS',
    avatar: 'EV',
    color: '#f43f5e',
    rating: 5,
    text: "Every enterprise should have InsightNexus. It's not a nice-to-have, it's a necessity. The competitive advantage it gives us is impossible to overstate. Absolutely transformative.",
  },
  {
    name: 'David Kim',
    role: 'CTO',
    company: 'DataDriven Labs',
    avatar: 'DK',
    color: '#06b6d4',
    rating: 5,
    text: "The API is beautifully designed, the AI is genuinely impressive, and the support team responds in minutes. We've evaluated every analytics platform — nothing comes close to InsightNexus.",
  },
]

function Stars({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: count }).map((_, i) => (
        <svg key={i} width="14" height="14" viewBox="0 0 14 14" fill="#f59e0b">
          <path d="M7 1L8.79 5.26L13.5 5.635L10.05 8.6L11.13 13.25L7 10.77L2.87 13.25L3.95 8.6L0.5 5.635L5.21 5.26L7 1Z" />
        </svg>
      ))}
    </div>
  )
}

function TestimonialCard({ t }: { t: typeof TESTIMONIALS[0] }) {
  return (
    <div
      className="glass-card p-6 flex flex-col gap-4 shrink-0"
      style={{ width: 340 }}
    >
      <Stars count={t.rating} />
      <p className="text-sm leading-relaxed flex-1" style={{ color: 'var(--tx2)' }}>
        "{t.text}"
      </p>
      <div className="flex items-center gap-3 pt-2" style={{ borderTop: '1px solid var(--border-c)' }}>
        <div
          className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold text-white shrink-0"
          style={{ background: t.color }}
        >
          {t.avatar}
        </div>
        <div>
          <div className="text-sm font-bold" style={{ fontFamily: 'var(--font-display)', color: 'var(--tx1)' }}>{t.name}</div>
          <div className="text-xs" style={{ color: 'var(--tx2)' }}>{t.role} · {t.company}</div>
        </div>
      </div>
    </div>
  )
}

export default function Testimonials() {
  const doubled = [...TESTIMONIALS, ...TESTIMONIALS]

  return (
    <section className="py-28 overflow-hidden" style={{ background: 'var(--bg2)' }}>
      <div className="section-container mb-14">
        <div className="text-center">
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
            Trusted by{' '}
            <span className="text-gradient">10,000+ Businesses</span>
          </h2>
          <p className="text-lg max-w-lg mx-auto" style={{ color: 'var(--tx2)' }}>
            From startups to Fortune 500 enterprises — InsightNexus transforms how organizations make decisions.
          </p>
        </div>
      </div>

      {/* Scrolling row 1 */}
      <div className="relative mb-5">
        <div
          className="absolute left-0 top-0 bottom-0 w-24 z-10 pointer-events-none"
          style={{ background: 'linear-gradient(90deg, var(--bg2), transparent)' }}
        />
        <div
          className="absolute right-0 top-0 bottom-0 w-24 z-10 pointer-events-none"
          style={{ background: 'linear-gradient(-90deg, var(--bg2), transparent)' }}
        />
        <div className="overflow-hidden px-6">
          <div className="scrolling-track">
            {doubled.map((t, i) => (
              <TestimonialCard key={i} t={t} />
            ))}
          </div>
        </div>
      </div>

      {/* Scrolling row 2 (reverse) */}
      <div className="relative">
        <div
          className="absolute left-0 top-0 bottom-0 w-24 z-10 pointer-events-none"
          style={{ background: 'linear-gradient(90deg, var(--bg2), transparent)' }}
        />
        <div
          className="absolute right-0 top-0 bottom-0 w-24 z-10 pointer-events-none"
          style={{ background: 'linear-gradient(-90deg, var(--bg2), transparent)' }}
        />
        <div className="overflow-hidden px-6">
          <div className="scrolling-track" style={{ animationDirection: 'reverse', animationDuration: '50s' }}>
            {[...doubled].reverse().map((t, i) => (
              <TestimonialCard key={i} t={t} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
