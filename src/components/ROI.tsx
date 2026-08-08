import { useState, useMemo } from 'react'

export default function ROI() {
  const [employees, setEmployees] = useState(200)
  const [revenue, setRevenue] = useState(2000000)
  const [cost, setCost] = useState(8000)

  const results = useMemo(() => {
    const annualRevenue = revenue * 12
    const savings = cost * 12 * 0.65
    const revenueGrowth = annualRevenue * 0.18
    const timeSaved = employees * 4 * 52
    const roi = ((revenueGrowth + savings - cost * 12) / (cost * 12)) * 100
    return {
      savings: Math.round(savings),
      revenueGrowth: Math.round(revenueGrowth),
      timeSaved,
      roi: Math.round(roi),
    }
  }, [employees, revenue, cost])

  const fmt = (n: number) =>
    n >= 1000000
      ? `$${(n / 1000000).toFixed(1)}M`
      : n >= 1000
      ? `$${(n / 1000).toFixed(0)}K`
      : `$${n}`

  return (
    <section
      id="roi-calculator"
      className="py-28"
      style={{ background: 'var(--bg2)' }}
    >
      <div className="section-container">
        <div className="text-center mb-14">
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
            Calculate Your{' '}
            <span className="text-gradient">Expected Return</span>
          </h2>
          <p className="text-lg max-w-lg mx-auto" style={{ color: 'var(--tx2)' }}>
            See exactly how much InsightNexus will save and earn for your business.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-10 items-start">
          {/* Inputs */}
          <div className="glass-card p-8">
            <h3 className="text-lg font-bold mb-6" style={{ fontFamily: 'var(--font-display)', color: 'var(--tx1)' }}>
              Your Business Details
            </h3>

            <div className="flex flex-col gap-7">
              <SliderField
                label="Number of Employees"
                value={employees}
                min={10} max={5000} step={10}
                format={v => v.toLocaleString()}
                onChange={setEmployees}
                color="var(--accent)"
              />
              <SliderField
                label="Monthly Revenue"
                value={revenue}
                min={50000} max={10000000} step={50000}
                format={v => v >= 1000000 ? `$${(v/1000000).toFixed(1)}M` : `$${(v/1000).toFixed(0)}K`}
                onChange={setRevenue}
                color="#8b5cf6"
              />
              <SliderField
                label="Monthly Analytics Cost"
                value={cost}
                min={500} max={50000} step={500}
                format={v => `$${v.toLocaleString()}`}
                onChange={setCost}
                color="#10b981"
              />
            </div>

            <div className="mt-6 p-4 rounded-xl" style={{ background: 'var(--accent-dim)', border: '1px solid var(--accent-border)' }}>
              <div className="text-xs font-medium" style={{ color: 'var(--tx2)' }}>
                💡 InsightNexus customers achieve an average <span style={{ color: 'var(--accent)' }}>340% ROI</span> in the first year.
              </div>
            </div>
          </div>

          {/* Results */}
          <div className="flex flex-col gap-4">
            {[
              {
                icon: '💰',
                label: 'Estimated Annual Savings',
                value: fmt(results.savings),
                sub: '65% reduction in analytics overhead costs',
                color: '#10b981',
              },
              {
                icon: '📈',
                label: 'Revenue Growth Potential',
                value: fmt(results.revenueGrowth),
                sub: '18% average revenue increase from AI insights',
                color: 'var(--accent)',
              },
              {
                icon: '⏰',
                label: 'Hours Saved Per Year',
                value: `${results.timeSaved.toLocaleString()} hrs`,
                sub: `${employees} employees × 4 hrs/week × 52 weeks`,
                color: '#8b5cf6',
              },
              {
                icon: '🚀',
                label: 'Total ROI',
                value: `${results.roi}%`,
                sub: 'Net return in first 12 months',
                color: '#f59e0b',
                big: true,
              },
            ].map(card => (
              <div
                key={card.label}
                className="glass-card p-5 flex items-center gap-4"
                style={card.big ? { border: `1px solid ${card.color}40`, background: `${card.color}08` } : {}}
              >
                <div
                  className="w-12 h-12 rounded-2xl flex items-center justify-center text-xl shrink-0"
                  style={{ background: `${card.color}18`, border: `1px solid ${card.color}30` }}
                >
                  {card.icon}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-xs mb-0.5" style={{ color: 'var(--tx2)', fontFamily: 'var(--font-mono)' }}>{card.label}</div>
                  <div
                    className="font-bold leading-none mb-1"
                    style={{
                      fontFamily: 'var(--font-display)',
                      fontSize: card.big ? '2rem' : '1.5rem',
                      color: card.color,
                    }}
                  >
                    {card.value}
                  </div>
                  <div className="text-xs" style={{ color: 'var(--tx3)' }}>{card.sub}</div>
                </div>
              </div>
            ))}

            <button className="btn-primary w-full py-4 text-base justify-center mt-2">
              Start Your Free Trial
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

function SliderField({
  label, value, min, max, step, format, onChange, color
}: {
  label: string; value: number; min: number; max: number; step: number
  format: (v: number) => string; onChange: (v: number) => void; color: string
}) {
  const pct = ((value - min) / (max - min)) * 100

  return (
    <div>
      <div className="flex justify-between items-center mb-3">
        <label className="text-sm font-medium" style={{ color: 'var(--tx2)', fontFamily: 'var(--font-sans)' }}>{label}</label>
        <span className="text-sm font-bold" style={{ color, fontFamily: 'var(--font-mono)' }}>{format(value)}</span>
      </div>
      <div className="relative h-1.5 rounded-full" style={{ background: 'var(--border-hi)' }}>
        <div
          className="absolute left-0 top-0 h-full rounded-full"
          style={{ width: `${pct}%`, background: color }}
        />
        <input
          type="range"
          min={min} max={max} step={step} value={value}
          onChange={e => onChange(Number(e.target.value))}
          className="absolute inset-0 w-full opacity-0 cursor-pointer h-full"
          style={{ margin: 0 }}
        />
        <div
          className="absolute top-1/2 -translate-y-1/2 w-4 h-4 rounded-full border-2 border-white shadow-lg"
          style={{ left: `calc(${pct}% - 8px)`, background: color, pointerEvents: 'none' }}
        />
      </div>
    </div>
  )
}
