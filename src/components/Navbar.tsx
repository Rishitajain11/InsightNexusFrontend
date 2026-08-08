import { useState, useEffect } from 'react'
import { useApp, type Theme, type Accent } from '../context'

const NAV_LINKS = ['Features', 'Workflow', 'Pricing', 'ROI Calculator']

const ACCENTS: { key: Accent; hex: string; label: string }[] = [
  { key: 'blue',    hex: '#3b82f6', label: 'Blue' },
  { key: 'purple',  hex: '#a855f7', label: 'Purple' },
  { key: 'cyan',    hex: '#06b6d4', label: 'Cyan' },
  { key: 'emerald', hex: '#10b981', label: 'Emerald' },
  { key: 'orange',  hex: '#f97316', label: 'Orange' },
  { key: 'rose',    hex: '#f43f5e', label: 'Rose' },
]

export default function Navbar() {
  const { theme, setTheme, accent, setAccent, isDark } = useApp()
  const [scrolled, setScrolled] = useState(false)
  const [showAccents, setShowAccents] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const cycleTheme = () => {
    const order: Theme[] = ['dark', 'light', 'system']
    const next = order[(order.indexOf(theme) + 1) % 3]
    setTheme(next)
  }

  const themeIcon = theme === 'dark' ? '🌙' : theme === 'light' ? '☀️' : '⚙️'

  const scrollTo = (id: string) => {
    const el = document.getElementById(id.toLowerCase().replace(/\s/g, '-'))
    el?.scrollIntoView({ behavior: 'smooth' })
    setMobileOpen(false)
  }

  return (
    <header
      className="fixed top-0 inset-x-0 z-50 flex justify-center pt-4 px-4 transition-all duration-300"
    >
      <nav
        className={`w-full max-w-6xl rounded-2xl flex items-center justify-between px-5 py-3 transition-all duration-300 ${
          scrolled
            ? 'glass shadow-[0_8px_40px_var(--shadow)]'
            : 'bg-transparent'
        }`}
      >
        {/* Logo */}
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="flex items-center gap-2.5 group"
        >
          <div className="w-8 h-8 rounded-xl flex items-center justify-center text-white text-sm font-bold"
            style={{ background: 'linear-gradient(135deg, var(--accent), hsl(calc(var(--ah) + 40) 80% 70%))' }}>
            IX
          </div>
          <span className="font-display font-700 text-base tracking-tight" style={{ fontFamily: 'var(--font-display)', fontWeight: 700, color: 'var(--tx1)' }}>
            InsightNexus
          </span>
        </button>

        {/* Center nav – desktop */}
        <ul className="hidden md:flex items-center gap-1">
          {NAV_LINKS.map(link => (
            <li key={link}>
              <button
                onClick={() => scrollTo(link)}
                className="px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200"
                style={{ color: 'var(--tx2)', fontFamily: 'var(--font-sans)' }}
                onMouseEnter={e => (e.currentTarget.style.color = 'var(--tx1)')}
                onMouseLeave={e => (e.currentTarget.style.color = 'var(--tx2)')}
              >
                {link}
              </button>
            </li>
          ))}
        </ul>

        {/* Right side */}
        <div className="flex items-center gap-2">
          {/* Accent picker */}
          <div className="relative hidden md:block">
            <button
              onClick={() => setShowAccents(v => !v)}
              className="w-9 h-9 rounded-xl flex items-center justify-center transition-all"
              style={{ background: 'var(--surface2)', border: '1px solid var(--border-hi)' }}
              title="Accent Color"
            >
              <div className="w-4 h-4 rounded-full" style={{ background: 'var(--accent)' }} />
            </button>
            {showAccents && (
              <div
                className="absolute right-0 top-11 glass rounded-2xl p-3 flex flex-col gap-2 z-50"
                style={{ minWidth: 160, boxShadow: '0 20px 60px var(--shadow)' }}
              >
                {ACCENTS.map(a => (
                  <button
                    key={a.key}
                    onClick={() => { setAccent(a.key); setShowAccents(false) }}
                    className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-sm transition-all"
                    style={{
                      color: 'var(--tx1)',
                      background: accent === a.key ? 'var(--surface2)' : 'transparent',
                      fontFamily: 'var(--font-sans)',
                    }}
                  >
                    <div className="w-3.5 h-3.5 rounded-full shrink-0" style={{ background: a.hex }} />
                    {a.label}
                    {accent === a.key && <span className="ml-auto text-xs" style={{ color: 'var(--accent)' }}>✓</span>}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Theme toggle */}
          <button
            onClick={cycleTheme}
            className="w-9 h-9 rounded-xl flex items-center justify-center text-base transition-all"
            style={{ background: 'var(--surface2)', border: '1px solid var(--border-hi)' }}
            title={`Theme: ${theme}`}
          >
            {themeIcon}
          </button>

          {/* Auth buttons – desktop */}
          <button className="btn-ghost hidden md:inline-flex text-sm px-4 py-2" style={{ borderRadius: 12 }}>
            Log in
          </button>
          <button className="btn-primary hidden md:inline-flex text-sm px-4 py-2" style={{ borderRadius: 12 }}>
            Get Started
          </button>

          {/* Mobile menu */}
          <button
            className="md:hidden w-9 h-9 rounded-xl flex items-center justify-center"
            style={{ background: 'var(--surface2)', border: '1px solid var(--border-hi)' }}
            onClick={() => setMobileOpen(v => !v)}
          >
            <span style={{ color: 'var(--tx1)' }}>{mobileOpen ? '✕' : '☰'}</span>
          </button>
        </div>
      </nav>

      {/* Mobile menu panel */}
      {mobileOpen && (
        <div
          className="fixed inset-x-4 top-20 glass rounded-2xl p-5 z-50 flex flex-col gap-3 md:hidden"
          style={{ boxShadow: '0 24px 80px var(--shadow)' }}
        >
          {NAV_LINKS.map(link => (
            <button
              key={link}
              onClick={() => scrollTo(link)}
              className="text-left px-3 py-2 rounded-xl text-sm font-medium"
              style={{ color: 'var(--tx1)', fontFamily: 'var(--font-sans)' }}
            >
              {link}
            </button>
          ))}
          <div className="border-t pt-3" style={{ borderColor: 'var(--border-c)' }}>
            <div className="flex gap-2">
              <button className="btn-ghost flex-1 text-sm py-2.5 justify-center" style={{ borderRadius: 12 }}>Log in</button>
              <button className="btn-primary flex-1 text-sm py-2.5 justify-center" style={{ borderRadius: 12 }}>Get Started</button>
            </div>
          </div>
          <div className="flex gap-2 flex-wrap">
            {ACCENTS.map(a => (
              <button
                key={a.key}
                onClick={() => setAccent(a.key)}
                className="w-7 h-7 rounded-full transition-all"
                style={{
                  background: a.hex,
                  outline: accent === a.key ? `2px solid ${a.hex}` : 'none',
                  outlineOffset: 2,
                }}
              />
            ))}
          </div>
        </div>
      )}
    </header>
  )
}
