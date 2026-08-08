import { useState, useEffect, useRef } from 'react'

const revenueData = [240, 280, 265, 340, 380, 360, 420, 480, 510, 570, 640, 890]
const userGrowth  = [12, 15, 14, 18, 22, 25, 28, 33, 38, 42, 45, 48]
const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec']

function Sparkline({ data, color, fill = true }: { data: number[]; color: string; fill?: boolean }) {
  const w = 200, h = 50
  const min = Math.min(...data), range = Math.max(...data) - min
  const pts = data.map((v, i) => ({
    x: (i / (data.length - 1)) * w,
    y: h - ((v - min) / range) * h * 0.9 - h * 0.05,
  }))
  const d = pts.map((p, i) => `${i === 0 ? 'M' : 'L'}${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ')
  const area = `${d} L${w},${h} L0,${h} Z`
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="w-full h-full" preserveAspectRatio="none">
      <defs>
        <linearGradient id={`sg-${color.replace('#', '')}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.35" />
          <stop offset="100%" stopColor={color} stopOpacity="0.02" />
        </linearGradient>
      </defs>
      {fill && <path d={area} fill={`url(#sg-${color.replace('#', '')})`} />}
      <path d={d} fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx={pts[pts.length - 1].x} cy={pts[pts.length - 1].y} r="3" fill={color} />
    </svg>
  )
}

function BarChart({ data, color }: { data: number[]; color: string }) {
  const max = Math.max(...data)
  return (
    <div className="flex items-end gap-0.5 h-full w-full">
      {data.map((v, i) => (
        <div
          key={i}
          className="flex-1 rounded-sm transition-all duration-1000"
          style={{
            height: `${(v / max) * 100}%`,
            background: i === data.length - 1 ? color : `${color}55`,
            animationDelay: `${i * 60}ms`,
          }}
        />
      ))}
    </div>
  )
}

function DonutChart({ pct, color }: { pct: number; color: string }) {
  const r = 28, c = 2 * Math.PI * r
  const dash = (pct / 100) * c
  return (
    <svg viewBox="0 0 72 72" className="w-16 h-16">
      <circle cx="36" cy="36" r={r} fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="8" />
      <circle
        cx="36" cy="36" r={r}
        fill="none" stroke={color} strokeWidth="8"
        strokeLinecap="round"
        strokeDasharray={`${dash} ${c - dash}`}
        strokeDashoffset={c * 0.25}
        style={{ transition: 'stroke-dasharray 1s ease' }}
      />
      <text x="36" y="40" textAnchor="middle" fill="white" fontSize="12" fontWeight="700">
        {pct}%
      </text>
    </svg>
  )
}

const SCENES = [
  'dashboard',
  'upload',
  'analyzing',
  'charts',
  'roi',
  'report',
] as const

type Scene = typeof SCENES[number]

function SceneDashboard() {
  return (
    <div className="flex flex-col gap-3 h-full">
      <div className="flex gap-3">
        {[
          { label: 'Revenue', value: '$2.4M', delta: '+18%', color: '#3b82f6' },
          { label: 'Users',   value: '48.2K',  delta: '+12%', color: '#8b5cf6' },
          { label: 'Conv.',   value: '4.2%',   delta: '+0.8%', color: '#10b981' },
          { label: 'NPS',     value: '72',     delta: '+5pt', color: '#f59e0b' },
        ].map(kpi => (
          <div key={kpi.label}
            className="flex-1 rounded-xl p-2.5"
            style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)' }}>
            <div className="text-[9px] font-medium mb-1" style={{ color: '#6b7894', fontFamily: 'var(--font-mono)' }}>{kpi.label}</div>
            <div className="text-sm font-bold text-white">{kpi.value}</div>
            <div className="text-[9px] font-semibold mt-0.5" style={{ color: kpi.color }}>{kpi.delta}</div>
          </div>
        ))}
      </div>
      <div className="flex-1 rounded-xl p-3" style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)' }}>
        <div className="flex justify-between items-center mb-2">
          <span className="text-[10px] font-semibold text-white">Revenue 2024</span>
          <span className="text-[9px]" style={{ color: '#3b82f6', fontFamily: 'var(--font-mono)' }}>$890K peak</span>
        </div>
        <div className="h-20">
          <Sparkline data={revenueData} color="#3b82f6" />
        </div>
        <div className="flex justify-between mt-1">
          {['Q1','Q2','Q3','Q4'].map(q => (
            <span key={q} className="text-[8px]" style={{ color: '#3a4462', fontFamily: 'var(--font-mono)' }}>{q}</span>
          ))}
        </div>
      </div>
      <div className="flex gap-3">
        <div className="flex-1 rounded-xl p-2.5" style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)' }}>
          <div className="text-[9px] mb-1.5 font-medium" style={{ color: '#6b7894' }}>User Growth</div>
          <div className="h-12">
            <BarChart data={userGrowth.slice(-8)} color="#8b5cf6" />
          </div>
        </div>
        <div className="flex-1 rounded-xl p-2.5 flex items-center gap-2" style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)' }}>
          <DonutChart pct={82} color="#10b981" />
          <div>
            <div className="text-[9px] font-medium" style={{ color: '#6b7894' }}>Retention</div>
            <div className="text-[10px] text-white font-semibold mt-0.5">+3pt MoM</div>
          </div>
        </div>
      </div>
    </div>
  )
}

function SceneUpload() {
  const [progress, setProgress] = useState(0)
  useEffect(() => {
    const t = setInterval(() => setProgress(p => Math.min(p + 2, 100)), 60)
    return () => clearInterval(t)
  }, [])
  return (
    <div className="flex flex-col items-center justify-center h-full gap-4">
      <div className="w-full rounded-2xl p-6 text-center" style={{ border: '2px dashed rgba(59,130,246,0.4)', background: 'rgba(59,130,246,0.05)' }}>
        <div className="text-2xl mb-2">📊</div>
        <div className="text-xs font-semibold text-white mb-1">Q4_Sales_Data.csv</div>
        <div className="text-[10px]" style={{ color: '#6b7894' }}>48,231 rows · 12 columns · 2.4 MB</div>
        <div className="mt-4 h-1.5 rounded-full overflow-hidden" style={{ background: 'rgba(255,255,255,0.1)' }}>
          <div
            className="h-full rounded-full transition-all duration-300"
            style={{ width: `${progress}%`, background: 'linear-gradient(90deg, #3b82f6, #8b5cf6)' }}
          />
        </div>
        <div className="text-[9px] mt-1.5 font-mono" style={{ color: '#3b82f6' }}>
          {progress < 100 ? `Uploading… ${progress}%` : '✓ Upload complete'}
        </div>
      </div>
      <div className="w-full rounded-xl overflow-hidden" style={{ border: '1px solid rgba(255,255,255,0.07)' }}>
        <div className="flex text-[9px] px-3 py-1.5" style={{ background: 'rgba(255,255,255,0.06)', color: '#6b7894', fontFamily: 'var(--font-mono)' }}>
          {['Date','Product','Revenue','Region','Growth'].map(h => (
            <span key={h} className="flex-1">{h}</span>
          ))}
        </div>
        {[
          ['2024-12-01','Analytics Pro','$12,400','NA','+22%'],
          ['2024-12-01','Dashboard X','$8,200','EU','+15%'],
          ['2024-12-02','AI Reports','$19,800','APAC','+38%'],
        ].map((row, i) => (
          <div key={i} className="flex text-[9px] px-3 py-1.5" style={{ borderTop: '1px solid rgba(255,255,255,0.05)', color: '#e8edf8', fontFamily: 'var(--font-mono)' }}>
            {row.map((cell, j) => (
              <span key={j} className="flex-1"
                style={{ color: j === 4 ? '#10b981' : j === 2 ? '#f8faff' : '#6b7894' }}>
                {cell}
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}

function SceneAnalyzing() {
  const [step, setStep] = useState(0)
  const steps = ['Parsing dataset schema…', 'Detecting anomalies…', 'Computing correlations…', 'Building predictions…', 'Generating insights ✓']
  useEffect(() => {
    const t = setInterval(() => setStep(s => Math.min(s + 1, steps.length - 1)), 900)
    return () => clearInterval(t)
  }, [])
  return (
    <div className="flex flex-col items-center justify-center h-full gap-5">
      <div className="relative w-20 h-20">
        <div className="absolute inset-0 rounded-full" style={{ border: '2px solid rgba(59,130,246,0.15)' }} />
        <div className="absolute inset-0 rounded-full" style={{ border: '2px solid #3b82f6', borderTopColor: 'transparent', animation: 'spin-slow 1s linear infinite' }} />
        <div className="absolute inset-3 rounded-full" style={{ border: '2px solid rgba(139,92,246,0.3)', borderBottomColor: 'transparent', animation: 'spin-slow 1.5s linear infinite reverse' }} />
        <div className="absolute inset-0 flex items-center justify-center text-xl">🧠</div>
      </div>
      <div className="text-center">
        <div className="text-sm font-bold text-white mb-1">AI Analysis Running</div>
        <div className="text-[10px]" style={{ color: '#6b7894' }}>Processing 48,231 data points</div>
      </div>
      <div className="w-full flex flex-col gap-1.5">
        {steps.map((s, i) => (
          <div key={i} className="flex items-center gap-2 text-[10px]" style={{ fontFamily: 'var(--font-mono)', color: i <= step ? '#e8edf8' : '#3a4462', opacity: i <= step ? 1 : 0.4 }}>
            <span style={{ color: i < step ? '#10b981' : i === step ? '#3b82f6' : '#3a4462' }}>
              {i < step ? '✓' : i === step ? '›' : '○'}
            </span>
            {s}
          </div>
        ))}
      </div>
    </div>
  )
}

function SceneCharts() {
  return (
    <div className="flex flex-col gap-3 h-full">
      <div className="text-[10px] font-semibold" style={{ color: '#10b981', fontFamily: 'var(--font-mono)' }}>✓ AI generated 24 insights</div>
      <div className="flex gap-3 flex-1">
        <div className="flex-1 rounded-xl p-3" style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)' }}>
          <div className="text-[9px] mb-2 font-semibold" style={{ color: '#6b7894' }}>Revenue Trend</div>
          <div className="h-20">
            <Sparkline data={revenueData} color="#3b82f6" />
          </div>
        </div>
        <div className="flex-1 rounded-xl p-3" style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)' }}>
          <div className="text-[9px] mb-2 font-semibold" style={{ color: '#6b7894' }}>User Acquisition</div>
          <div className="h-20">
            <Sparkline data={userGrowth} color="#8b5cf6" />
          </div>
        </div>
      </div>
      <div className="rounded-xl p-3" style={{ background: 'rgba(16,185,129,0.08)', border: '1px solid rgba(16,185,129,0.2)' }}>
        <div className="text-[9px] font-bold text-white mb-1">🔮 AI Prediction</div>
        <div className="text-[9px]" style={{ color: '#6b7894' }}>Revenue will reach <span style={{ color: '#10b981' }}>$1.2M</span> by Q1 2025 with 89% confidence. User growth acceleration detected in APAC region.</div>
      </div>
      <div className="grid grid-cols-3 gap-2">
        {[
          { label: 'Insights', value: '24', icon: '💡' },
          { label: 'Anomalies', value: '3', icon: '⚠️' },
          { label: 'Predictions', value: '8', icon: '🎯' },
        ].map(item => (
          <div key={item.label} className="rounded-xl p-2 text-center" style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)' }}>
            <div className="text-base">{item.icon}</div>
            <div className="text-sm font-bold text-white">{item.value}</div>
            <div className="text-[8px]" style={{ color: '#6b7894' }}>{item.label}</div>
          </div>
        ))}
      </div>
    </div>
  )
}

function SceneROI() {
  const [val, setVal] = useState(0)
  useEffect(() => {
    const t = setInterval(() => setVal(v => Math.min(v + 3, 340)), 30)
    return () => clearInterval(t)
  }, [])
  return (
    <div className="flex flex-col gap-3 h-full">
      <div className="text-xs font-bold text-white">ROI Calculator</div>
      <div className="flex flex-col gap-2">
        {[
          { label: 'Monthly Revenue', value: '$2,400,000', color: '#3b82f6' },
          { label: 'Employees', value: '240', color: '#8b5cf6' },
          { label: 'Analytics Cost', value: '$8,000/mo', color: '#f59e0b' },
        ].map(f => (
          <div key={f.label} className="flex items-center justify-between rounded-xl px-3 py-2" style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)' }}>
            <span className="text-[9px]" style={{ color: '#6b7894', fontFamily: 'var(--font-mono)' }}>{f.label}</span>
            <span className="text-[10px] font-bold" style={{ color: f.color }}>{f.value}</span>
          </div>
        ))}
      </div>
      <div className="grid grid-cols-2 gap-2 flex-1">
        {[
          { label: 'Annual Savings', value: '$432K', color: '#10b981' },
          { label: 'Revenue Growth', value: '+$528K', color: '#3b82f6' },
          { label: 'Time Saved', value: '960 hrs', color: '#8b5cf6' },
          { label: 'ROI', value: `${val}%`, color: '#f59e0b' },
        ].map(k => (
          <div key={k.label} className="rounded-xl p-3" style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)' }}>
            <div className="text-[8px] mb-1" style={{ color: '#6b7894', fontFamily: 'var(--font-mono)' }}>{k.label}</div>
            <div className="text-lg font-bold" style={{ color: k.color, fontFamily: 'var(--font-display)' }}>{k.value}</div>
          </div>
        ))}
      </div>
    </div>
  )
}

function SceneReport() {
  return (
    <div className="flex flex-col gap-3 h-full">
      <div className="flex items-center justify-between">
        <span className="text-xs font-bold text-white">Generated Report</span>
        <span className="text-[9px] font-semibold px-2 py-0.5 rounded-full" style={{ background: 'rgba(16,185,129,0.15)', color: '#10b981' }}>✓ Ready</span>
      </div>
      <div className="flex-1 rounded-xl p-3" style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)' }}>
        <div className="text-[10px] font-bold text-white mb-3">Q4 2024 Executive Summary</div>
        {[
          'Revenue exceeded target by 22% driven by APAC expansion',
          'User acquisition cost reduced by 18% through AI optimization',
          '3 critical anomalies detected and auto-resolved',
          'Predictive model accuracy: 94.2% for Q1 2025 forecasting',
          'Recommended: Increase APAC sales headcount by 15%',
        ].map((insight, i) => (
          <div key={i} className="flex items-start gap-1.5 mb-2">
            <span className="text-[8px] mt-0.5 shrink-0" style={{ color: '#3b82f6' }}>●</span>
            <span className="text-[9px] leading-relaxed" style={{ color: '#c8d0e8' }}>{insight}</span>
          </div>
        ))}
      </div>
      <div className="flex gap-2">
        <button className="flex-1 rounded-xl py-2 text-[10px] font-semibold text-white" style={{ background: 'linear-gradient(135deg, #3b82f6, #8b5cf6)' }}>
          Export PDF
        </button>
        <button className="flex-1 rounded-xl py-2 text-[10px] font-semibold" style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)', color: '#e8edf8' }}>
          Share Report
        </button>
      </div>
    </div>
  )
}

export default function ProductDemo() {
  const [scene, setScene] = useState<Scene>('dashboard')
  const [fading, setFading] = useState(false)
  const timerRef = useRef<ReturnType<typeof setTimeout>>(0 as unknown as ReturnType<typeof setTimeout>)

  useEffect(() => {
    const cycle = () => {
      setFading(true)
      timerRef.current = setTimeout(() => {
        setScene(s => {
          const idx = SCENES.indexOf(s)
          return SCENES[(idx + 1) % SCENES.length]
        })
        setFading(false)
      }, 400)
    }
    const interval = setInterval(cycle, 5000)
    return () => {
      clearInterval(interval)
      clearTimeout(timerRef.current)
    }
  }, [])

  const SceneComp = {
    dashboard: SceneDashboard,
    upload:    SceneUpload,
    analyzing: SceneAnalyzing,
    charts:    SceneCharts,
    roi:       SceneROI,
    report:    SceneReport,
  }[scene]

  return (
    <div className="demo-window w-full h-full flex flex-col">
      {/* Title bar */}
      <div className="flex items-center gap-2 px-4 py-3 shrink-0" style={{ background: 'rgba(255,255,255,0.04)', borderBottom: '1px solid rgba(255,255,255,0.07)' }}>
        <div className="w-2.5 h-2.5 rounded-full" style={{ background: '#ff5f57' }} />
        <div className="w-2.5 h-2.5 rounded-full" style={{ background: '#febc2e' }} />
        <div className="w-2.5 h-2.5 rounded-full" style={{ background: '#28c840' }} />
        <div className="mx-auto text-[9px] px-6 py-0.5 rounded-lg" style={{ background: 'rgba(255,255,255,0.06)', color: '#6b7894', fontFamily: 'var(--font-mono)' }}>
          app.insightnexus.ai/dashboard
        </div>
      </div>

      {/* Sidebar + content */}
      <div className="flex flex-1 min-h-0">
        {/* Sidebar */}
        <div className="w-10 flex flex-col items-center py-4 gap-4 shrink-0" style={{ background: 'rgba(255,255,255,0.02)', borderRight: '1px solid rgba(255,255,255,0.06)' }}>
          {['📊','📁','🤖','📈','💰','📋','⚙️'].map((icon, i) => (
            <button key={i} className="text-sm w-7 h-7 rounded-lg flex items-center justify-center transition-all"
              style={{ background: i === SCENES.indexOf(scene) ? 'rgba(59,130,246,0.2)' : 'transparent' }}>
              {icon}
            </button>
          ))}
        </div>

        {/* Main content */}
        <div
          className="flex-1 p-4 overflow-hidden"
          style={{
            opacity: fading ? 0 : 1,
            transform: fading ? 'scale(0.98)' : 'scale(1)',
            transition: 'opacity 0.35s ease, transform 0.35s ease',
          }}
        >
          <SceneComp />
        </div>
      </div>

      {/* Status bar */}
      <div className="flex items-center gap-3 px-4 py-1.5 shrink-0" style={{ background: 'rgba(255,255,255,0.02)', borderTop: '1px solid rgba(255,255,255,0.06)' }}>
        <div className="flex items-center gap-1">
          <div className="w-1.5 h-1.5 rounded-full" style={{ background: '#10b981', animation: 'dot-pulse 2s ease-in-out infinite' }} />
          <span className="text-[8px]" style={{ color: '#6b7894', fontFamily: 'var(--font-mono)' }}>Live</span>
        </div>
        <span className="text-[8px]" style={{ color: '#3a4462', fontFamily: 'var(--font-mono)' }}>48,231 rows · AI v3.2</span>
        <span className="ml-auto text-[8px] font-semibold capitalize" style={{ color: 'var(--accent)', fontFamily: 'var(--font-mono)' }}>
          {scene.replace('-', ' ')}
        </span>
      </div>
    </div>
  )
}
