import { useEffect, useRef } from 'react'

const revenueData = [380, 420, 395, 480, 520, 490, 560, 610, 590, 670, 720, 890]
const salesData   = [22, 31, 28, 35, 40, 38, 44, 50, 48, 55, 61, 72]

function MiniSparkline({ data, color, h = 48 }: { data: number[]; color: string; h?: number }) {
  const w = 200
  const min = Math.min(...data), range = Math.max(...data) - min
  const pts = data.map((v, i) => ({
    x: (i / (data.length - 1)) * w,
    y: h - ((v - min) / range) * (h - 4) - 2,
  }))
  const d = pts.map((p, i) => `${i === 0 ? 'M' : 'L'}${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ')
  const area = `${d} L${w},${h} L0,${h} Z`
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="w-full h-full" preserveAspectRatio="none">
      <defs>
        <linearGradient id={`dl-${color.replace('#','')}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.3" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={area} fill={`url(#dl-${color.replace('#','')})`} />
      <path d={d} fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function KpiCard({ label, value, delta, color, sparkData }: {
  label: string; value: string; delta: string; color: string; sparkData: number[]
}) {
  return (
    <div className="glass-card p-5">
      <div className="flex justify-between items-start mb-3">
        <div>
          <div className="text-xs font-medium mb-1" style={{ color: 'var(--tx2)', fontFamily: 'var(--font-mono)' }}>{label}</div>
          <div className="text-2xl font-bold" style={{ fontFamily: 'var(--font-display)', color: 'var(--tx1)' }}>{value}</div>
        </div>
        <span
          className="text-xs font-semibold px-2 py-1 rounded-lg"
          style={{ background: `${color}18`, color, fontFamily: 'var(--font-mono)' }}
        >
          {delta}
        </span>
      </div>
      <div className="h-10">
        <MiniSparkline data={sparkData} color={color} h={40} />
      </div>
    </div>
  )
}

export default function Dashboard() {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => {
        if (entries[0].isIntersecting) {
          ref.current?.querySelectorAll('.reveal').forEach((el, i) => {
            setTimeout(() => el.classList.add('visible'), i * 100)
          })
        }
      },
      { threshold: 0.1 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section className="py-28" style={{ background: 'var(--bg)' }} ref={ref}>
      <div className="section-container">
        <div className="text-center mb-14 reveal">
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
            Your Business Intelligence,{' '}
            <span className="text-gradient">Always Alive</span>
          </h2>
          <p className="text-lg max-w-lg mx-auto" style={{ color: 'var(--tx2)' }}>
            Every metric, chart, and insight updates in real time — so you always have the full picture.
          </p>
        </div>

        {/* Dashboard mock */}
        <div className="demo-window rounded-3xl overflow-hidden reveal" style={{ boxShadow: '0 40px 120px rgba(0,0,0,0.5)' }}>
          {/* Toolbar */}
          <div className="flex items-center gap-3 px-6 py-4" style={{ background: 'rgba(255,255,255,0.03)', borderBottom: '1px solid rgba(255,255,255,0.07)' }}>
            <div className="flex gap-1.5">
              <div className="w-3 h-3 rounded-full" style={{ background: '#ff5f57' }} />
              <div className="w-3 h-3 rounded-full" style={{ background: '#febc2e' }} />
              <div className="w-3 h-3 rounded-full" style={{ background: '#28c840' }} />
            </div>
            <div className="text-sm font-semibold" style={{ color: 'var(--tx1)', fontFamily: 'var(--font-display)' }}>
              InsightNexus Dashboard
            </div>
            <div className="ml-auto flex items-center gap-2">
              <div className="flex items-center gap-1.5">
                <div className="w-2 h-2 rounded-full" style={{ background: '#10b981', animation: 'dot-pulse 2s ease-in-out infinite' }} />
                <span className="text-xs" style={{ color: 'var(--tx2)', fontFamily: 'var(--font-mono)' }}>Live · Updated 2s ago</span>
              </div>
              <button className="px-3 py-1.5 rounded-xl text-xs font-semibold btn-primary" style={{ padding: '6px 12px' }}>+ Add Widget</button>
            </div>
          </div>

          <div className="flex min-h-0">
            {/* Left sidebar */}
            <div className="w-14 flex flex-col items-center py-5 gap-4 shrink-0" style={{ background: 'rgba(255,255,255,0.02)', borderRight: '1px solid rgba(255,255,255,0.05)' }}>
              {[
                { icon: '📊', active: true },
                { icon: '📁', active: false },
                { icon: '🤖', active: false },
                { icon: '📈', active: false },
                { icon: '⚙️', active: false },
              ].map(({ icon, active }, i) => (
                <button
                  key={i}
                  className="w-9 h-9 rounded-xl flex items-center justify-center text-base"
                  style={{ background: active ? 'var(--accent-dim)' : 'transparent', border: active ? '1px solid var(--accent-border)' : 'none' }}
                >
                  {icon}
                </button>
              ))}
            </div>

            {/* Main dashboard content */}
            <div className="flex-1 p-6 grid grid-cols-12 gap-4">
              {/* KPI Row */}
              <div className="col-span-12 grid grid-cols-2 md:grid-cols-4 gap-4">
                <KpiCard label="TOTAL REVENUE" value="$2.4M" delta="+18%" color="#3b82f6" sparkData={revenueData} />
                <KpiCard label="ACTIVE USERS"  value="48.2K"  delta="+12%" color="#8b5cf6" sparkData={salesData} />
                <KpiCard label="CONVERSION"    value="4.2%"  delta="+0.8%" color="#10b981" sparkData={revenueData.map(v => v * 0.005)} />
                <KpiCard label="NPS SCORE"     value="72"    delta="+5pt"  color="#f59e0b" sparkData={salesData.map(v => v * 1.2)} />
              </div>

              {/* Main chart */}
              <div className="col-span-12 md:col-span-8 glass-card p-5">
                <div className="flex justify-between items-center mb-4">
                  <div>
                    <div className="text-sm font-bold" style={{ fontFamily: 'var(--font-display)', color: 'var(--tx1)' }}>Revenue Analytics</div>
                    <div className="text-xs mt-0.5" style={{ color: 'var(--tx2)' }}>2024 monthly breakdown</div>
                  </div>
                  <div className="flex gap-2">
                    {['1M','3M','6M','1Y'].map((t, i) => (
                      <button key={t} className="text-xs px-2.5 py-1 rounded-lg transition-all" style={{
                        background: i === 3 ? 'var(--accent-dim)' : 'transparent',
                        color: i === 3 ? 'var(--accent)' : 'var(--tx2)',
                        border: i === 3 ? '1px solid var(--accent-border)' : '1px solid transparent',
                        fontFamily: 'var(--font-mono)',
                      }}>
                        {t}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="h-40">
                  <MiniSparkline data={revenueData} color="var(--accent)" h={160} />
                </div>
                <div className="flex justify-between mt-2">
                  {['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'].map(m => (
                    <span key={m} className="text-[9px]" style={{ color: 'var(--tx3)', fontFamily: 'var(--font-mono)' }}>{m}</span>
                  ))}
                </div>
              </div>

              {/* AI Insight panel */}
              <div className="col-span-12 md:col-span-4 glass-card p-5 flex flex-col gap-3">
                <div className="flex items-center gap-2">
                  <div className="text-base">🤖</div>
                  <div className="text-sm font-bold" style={{ fontFamily: 'var(--font-display)', color: 'var(--tx1)' }}>AI Insights</div>
                  <span className="ml-auto text-[10px] px-2 py-0.5 rounded-full font-semibold" style={{ background: 'rgba(16,185,129,0.15)', color: '#10b981', fontFamily: 'var(--font-mono)' }}>
                    24 new
                  </span>
                </div>
                {[
                  { text: 'APAC revenue +38% above forecast. Consider accelerating expansion.', severity: 'high', color: '#10b981' },
                  { text: 'Churn risk detected in 3 enterprise accounts. Immediate action advised.', severity: 'warn', color: '#f59e0b' },
                  { text: 'Product-market fit score reached 8.4/10 — strongest quarter on record.', severity: 'info', color: '#3b82f6' },
                ].map((item, i) => (
                  <div key={i} className="p-3 rounded-xl text-xs leading-relaxed" style={{ background: `${item.color}10`, border: `1px solid ${item.color}25`, color: 'var(--tx2)' }}>
                    <span style={{ color: item.color }}>●</span> {item.text}
                  </div>
                ))}
                <button className="btn-primary mt-auto text-xs py-2.5 justify-center" style={{ borderRadius: 10 }}>
                  View All Insights
                </button>
              </div>

              {/* Bottom row */}
              <div className="col-span-12 grid grid-cols-3 gap-4">
                {[
                  { label: 'Sales Pipeline', value: '$8.2M', sub: '124 opportunities', color: '#8b5cf6' },
                  { label: 'Customer Growth', value: '+2,840', sub: 'This month', color: '#10b981' },
                  { label: 'Avg. Deal Size', value: '$66.1K', sub: '+$12K vs last quarter', color: '#f59e0b' },
                ].map(item => (
                  <div key={item.label} className="glass-card p-4">
                    <div className="text-xs mb-1" style={{ color: 'var(--tx2)', fontFamily: 'var(--font-mono)' }}>{item.label}</div>
                    <div className="text-xl font-bold mb-0.5" style={{ fontFamily: 'var(--font-display)', color: item.color }}>{item.value}</div>
                    <div className="text-xs" style={{ color: 'var(--tx3)' }}>{item.sub}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
