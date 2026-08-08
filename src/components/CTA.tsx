export default function CTA() {
  return (
    <section className="py-28 relative overflow-hidden" style={{ background: 'var(--bg2)' }}>
      {/* Animated gradient blobs */}
      <div
        className="absolute rounded-full blur-3xl pointer-events-none"
        style={{
          width: 600, height: 600,
          top: '50%', left: '50%',
          transform: 'translate(-50%, -50%)',
          background: 'radial-gradient(circle, var(--accent-glow) 0%, transparent 65%)',
          animation: 'float-a 10s ease-in-out infinite',
        }}
      />
      <div
        className="absolute rounded-full blur-3xl pointer-events-none"
        style={{
          width: 400, height: 400,
          top: '20%', right: '10%',
          background: 'radial-gradient(circle, hsl(calc(var(--ah) + 50) 70% 65% / 0.12) 0%, transparent 65%)',
          animation: 'float-b 14s ease-in-out infinite',
        }}
      />
      <div className="absolute inset-0 grid-bg opacity-20 pointer-events-none" />

      <div className="section-container relative z-10 text-center">
        <h2
          className="font-display mb-6 mx-auto"
          style={{
            fontSize: 'clamp(2.25rem, 5vw, 4rem)',
            fontWeight: 800,
            fontFamily: 'var(--font-display)',
            letterSpacing: '-0.02em',
            color: 'var(--tx1)',
            maxWidth: 720,
          }}
        >
          Ready to Unlock the Power of{' '}
          <span className="text-gradient">AI Analytics?</span>
        </h2>

        <p
          className="text-xl mb-10 mx-auto"
          style={{ color: 'var(--tx2)', maxWidth: 520 }}
        >
          Join 10,000+ businesses already making smarter decisions with InsightNexus.
          Start free — no credit card required.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4 mb-12">
          <button className="btn-primary text-base px-8 py-4" style={{ boxShadow: '0 0 40px var(--accent-glow)' }}>
            Start Free Today
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
          <button className="btn-ghost text-base px-8 py-4">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <rect x="1" y="2" width="14" height="11" rx="2" stroke="currentColor" strokeWidth="1.5" />
              <path d="M5 6l3 2.5L11 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
            Book a Live Demo
          </button>
        </div>

        {/* Trust row */}
        <div className="flex flex-wrap items-center justify-center gap-6">
          {[
            '✓ 14-day free trial',
            '✓ No credit card required',
            '✓ Cancel anytime',
            '✓ SOC 2 certified',
          ].map(text => (
            <span key={text} className="text-sm font-medium" style={{ color: 'var(--tx2)', fontFamily: 'var(--font-sans)' }}>
              {text}
            </span>
          ))}
        </div>

        {/* Social logos */}
        <div className="mt-14 flex flex-col items-center gap-5">
          <div className="text-xs font-medium" style={{ color: 'var(--tx3)', fontFamily: 'var(--font-mono)', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
            Trusted by teams at
          </div>
          <div className="flex flex-wrap items-center justify-center gap-8 opacity-40">
            {['Airbus', 'Stripe', 'Shopify', 'Notion', 'Linear', 'Figma'].map(co => (
              <span key={co} className="text-base font-bold" style={{ fontFamily: 'var(--font-display)', color: 'var(--tx1)' }}>
                {co}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
