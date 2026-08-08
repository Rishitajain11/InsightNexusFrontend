import { useState } from 'react'

const PLANS = [
  {
    name: 'Starter',
    price: { monthly: 49, annual: 39 },
    desc: 'Perfect for small teams getting started with data analytics.',
    features: [
      '5 datasets',
      '10,000 rows per dataset',
      'Basic charts & reports',
      '3 team members',
      'Email support',
      '7-day data history',
    ],
    cta: 'Start Free Trial',
    color: '#6b7894',
    featured: false,
  },
  {
    name: 'Professional',
    price: { monthly: 149, annual: 119 },
    desc: 'For growing businesses that need the full power of AI analytics.',
    features: [
      'Unlimited datasets',
      '1M rows per dataset',
      'AI Insights + Predictions',
      '15 team members',
      'Priority support + SLA',
      'API access',
      'Custom dashboards',
      'Scheduled reports',
      '2-year data history',
    ],
    cta: 'Start Free Trial',
    color: 'var(--accent)',
    featured: true,
  },
  {
    name: 'Enterprise',
    price: { monthly: null, annual: null },
    desc: 'Tailored solutions for large organizations with complex needs.',
    features: [
      'Everything in Professional',
      'Unlimited team members',
      'Custom AI model training',
      'Dedicated infrastructure',
      'White-label option',
      'Custom integrations',
      '24/7 dedicated support',
      'Compliance reporting',
      'Unlimited data history',
    ],
    cta: 'Contact Sales',
    color: '#f59e0b',
    featured: false,
  },
]

export default function Pricing() {
  const [annual, setAnnual] = useState(false)

  return (
    <section id="pricing" className="py-28" style={{ background: 'var(--bg)' }}>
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
            Plans That Scale{' '}
            <span className="text-gradient">With Your Growth</span>
          </h2>
          <p className="text-lg max-w-lg mx-auto mb-8" style={{ color: 'var(--tx2)' }}>
            No hidden fees. Cancel anytime. 14-day free trial on all plans.
          </p>

          {/* Toggle */}
          <div className="inline-flex items-center gap-3 p-1 rounded-2xl" style={{ background: 'var(--surface)', border: '1px solid var(--border-c)' }}>
            <button
              onClick={() => setAnnual(false)}
              className="px-5 py-2 rounded-xl text-sm font-semibold transition-all"
              style={{
                background: !annual ? 'var(--surface2)' : 'transparent',
                color: !annual ? 'var(--tx1)' : 'var(--tx2)',
                border: !annual ? '1px solid var(--border-hi)' : '1px solid transparent',
                fontFamily: 'var(--font-sans)',
              }}
            >
              Monthly
            </button>
            <button
              onClick={() => setAnnual(true)}
              className="px-5 py-2 rounded-xl text-sm font-semibold transition-all flex items-center gap-2"
              style={{
                background: annual ? 'var(--surface2)' : 'transparent',
                color: annual ? 'var(--tx1)' : 'var(--tx2)',
                border: annual ? '1px solid var(--border-hi)' : '1px solid transparent',
                fontFamily: 'var(--font-sans)',
              }}
            >
              Annual
              <span className="text-xs px-1.5 py-0.5 rounded-full font-bold" style={{ background: '#10b98120', color: '#10b981' }}>
                -20%
              </span>
            </button>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6 items-start">
          {PLANS.map(plan => (
            plan.featured ? (
              <div key={plan.name} className="pricing-featured-wrap">
                <PriceCard plan={plan} annual={annual} />
              </div>
            ) : (
              <PriceCard key={plan.name} plan={plan} annual={annual} />
            )
          ))}
        </div>

        <p className="text-center text-sm mt-8" style={{ color: 'var(--tx2)' }}>
          All plans include a 14-day free trial. No credit card required. Cancel anytime.
        </p>
      </div>
    </section>
  )
}

function PriceCard({ plan, annual }: { plan: typeof PLANS[0]; annual: boolean }) {
  const price = annual ? plan.price.annual : plan.price.monthly

  return (
    <div
      className="p-7 flex flex-col h-full"
      style={{
        background: plan.featured ? '#090d18' : 'var(--surface)',
        backdropFilter: 'blur(20px)',
        borderRadius: plan.featured ? 21 : 20,
        border: plan.featured ? 'none' : '1px solid var(--border-c)',
        minHeight: 540,
      }}
    >
      {plan.featured && (
        <div className="flex justify-between items-center mb-4">
          <span
            className="text-xs font-bold px-3 py-1.5 rounded-full"
            style={{ background: 'var(--accent-dim)', color: 'var(--accent)', border: '1px solid var(--accent-border)', fontFamily: 'var(--font-mono)' }}
          >
            ✦ Most Popular
          </span>
        </div>
      )}

      <div className="mb-6">
        <h3
          className="text-xl font-bold mb-1"
          style={{ fontFamily: 'var(--font-display)', color: plan.featured ? '#fff' : 'var(--tx1)' }}
        >
          {plan.name}
        </h3>
        <p className="text-sm" style={{ color: plan.featured ? 'rgba(255,255,255,0.5)' : 'var(--tx2)' }}>
          {plan.desc}
        </p>
      </div>

      <div className="mb-6">
        {price !== null ? (
          <div className="flex items-end gap-1">
            <span className="text-xs font-medium" style={{ color: plan.featured ? 'rgba(255,255,255,0.5)' : 'var(--tx2)' }}>$</span>
            <span
              className="font-bold leading-none"
              style={{ fontSize: '3rem', fontFamily: 'var(--font-display)', color: plan.featured ? '#fff' : 'var(--tx1)' }}
            >
              {price}
            </span>
            <span className="text-sm mb-1" style={{ color: plan.featured ? 'rgba(255,255,255,0.5)' : 'var(--tx2)' }}>/mo</span>
          </div>
        ) : (
          <div className="text-3xl font-bold" style={{ fontFamily: 'var(--font-display)', color: plan.featured ? '#fff' : 'var(--tx1)' }}>
            Custom
          </div>
        )}
        {annual && price !== null && (
          <div className="text-xs mt-1" style={{ color: '#10b981', fontFamily: 'var(--font-mono)' }}>
            Billed as ${(price * 12).toLocaleString()}/year — save ${((plan.price.monthly! - price) * 12).toLocaleString()}
          </div>
        )}
      </div>

      <ul className="flex flex-col gap-2.5 flex-1 mb-7">
        {plan.features.map(f => (
          <li key={f} className="flex items-start gap-2.5 text-sm" style={{ color: plan.featured ? 'rgba(255,255,255,0.75)' : 'var(--tx2)' }}>
            <svg className="shrink-0 mt-0.5" width="14" height="14" viewBox="0 0 14 14" fill="none">
              <circle cx="7" cy="7" r="7" fill={plan.featured ? 'var(--accent-dim)' : 'rgba(255,255,255,0.06)'} />
              <path d="M4 7l2 2 4-4" stroke={plan.color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            {f}
          </li>
        ))}
      </ul>

      <button
        className={plan.featured ? 'btn-primary justify-center py-4 text-base' : 'btn-ghost justify-center py-4 text-base'}
        style={{ borderRadius: 14, width: '100%' }}
      >
        {plan.cta}
      </button>
    </div>
  )
}
