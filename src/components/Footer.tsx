import { useState } from 'react'

const LINKS = {
  Product: ['Features', 'Pricing', 'Changelog', 'Roadmap', 'Status'],
  Resources: ['Documentation', 'API Reference', 'Blog', 'Case Studies', 'Webinars'],
  Company: ['About Us', 'Careers', 'Press', 'Partners', 'Contact'],
  Legal: ['Privacy Policy', 'Terms of Service', 'Security', 'GDPR', 'Cookie Policy'],
}

const SOCIALS = [
  { label: 'Twitter/X', icon: '𝕏', href: '#' },
  { label: 'LinkedIn',  icon: 'in', href: '#' },
  { label: 'GitHub',    icon: '⌥', href: '#' },
  { label: 'YouTube',   icon: '▶', href: '#' },
]

export default function Footer() {
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)

  const subscribe = (e: React.FormEvent) => {
    e.preventDefault()
    if (email) { setSubscribed(true); setEmail('') }
  }

  return (
    <footer style={{ background: 'var(--bg)', borderTop: '1px solid var(--border-c)' }}>
      <div className="section-container py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-6 gap-10 mb-14">
          {/* Brand column */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2.5 mb-4">
              <div
                className="w-8 h-8 rounded-xl flex items-center justify-center text-sm font-bold text-white"
                style={{ background: 'linear-gradient(135deg, var(--accent), hsl(calc(var(--ah) + 40) 80% 70%))' }}
              >
                IX
              </div>
              <span className="font-bold text-base" style={{ fontFamily: 'var(--font-display)', color: 'var(--tx1)' }}>
                InsightNexus
              </span>
            </div>
            <p className="text-sm leading-relaxed mb-6" style={{ color: 'var(--tx2)', maxWidth: 260 }}>
              AI-powered business intelligence that transforms raw data into actionable insights.
            </p>

            {/* Newsletter */}
            <div>
              <div className="text-xs font-semibold mb-3 uppercase tracking-widest" style={{ color: 'var(--tx2)', fontFamily: 'var(--font-mono)' }}>
                Stay in the loop
              </div>
              {subscribed ? (
                <div className="text-sm font-medium" style={{ color: '#10b981' }}>
                  ✓ You're subscribed!
                </div>
              ) : (
                <form onSubmit={subscribe} className="flex gap-2">
                  <input
                    type="email"
                    placeholder="your@email.com"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    className="flex-1 px-3 py-2.5 rounded-xl text-sm outline-none"
                    style={{
                      background: 'var(--surface)',
                      border: '1px solid var(--border-c)',
                      color: 'var(--tx1)',
                      fontFamily: 'var(--font-sans)',
                    }}
                  />
                  <button type="submit" className="btn-primary px-4 py-2.5 text-sm" style={{ borderRadius: 12 }}>
                    →
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(LINKS).map(([group, links]) => (
            <div key={group}>
              <h4
                className="text-xs font-bold mb-4 uppercase tracking-widest"
                style={{ color: 'var(--tx2)', fontFamily: 'var(--font-mono)' }}
              >
                {group}
              </h4>
              <ul className="flex flex-col gap-2.5">
                {links.map(link => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-sm transition-colors duration-150"
                      style={{ color: 'var(--tx2)', fontFamily: 'var(--font-sans)', textDecoration: 'none' }}
                      onMouseEnter={e => (e.currentTarget.style.color = 'var(--tx1)')}
                      onMouseLeave={e => (e.currentTarget.style.color = 'var(--tx2)')}
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div
          className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8"
          style={{ borderTop: '1px solid var(--border-c)' }}
        >
          <div className="text-xs" style={{ color: 'var(--tx3)', fontFamily: 'var(--font-mono)' }}>
            © 2024 InsightNexus, Inc. All rights reserved.
          </div>

          <div className="flex items-center gap-3">
            {SOCIALS.map(social => (
              <a
                key={social.label}
                href={social.href}
                aria-label={social.label}
                className="w-9 h-9 rounded-xl flex items-center justify-center text-xs font-bold transition-all"
                style={{
                  background: 'var(--surface)',
                  border: '1px solid var(--border-c)',
                  color: 'var(--tx2)',
                  textDecoration: 'none',
                  fontFamily: 'var(--font-display)',
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.background = 'var(--surface2)'
                  e.currentTarget.style.color = 'var(--tx1)'
                  e.currentTarget.style.borderColor = 'var(--border-hi)'
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.background = 'var(--surface)'
                  e.currentTarget.style.color = 'var(--tx2)'
                  e.currentTarget.style.borderColor = 'var(--border-c)'
                }}
              >
                {social.icon}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-1.5">
            <div className="w-1.5 h-1.5 rounded-full" style={{ background: '#10b981', animation: 'dot-pulse 2s ease-in-out infinite' }} />
            <span className="text-xs" style={{ color: 'var(--tx3)', fontFamily: 'var(--font-mono)' }}>All systems operational</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
