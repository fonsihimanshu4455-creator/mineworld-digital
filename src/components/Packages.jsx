import { useState } from 'react'

const PLANS = {
  AED: {
    symbol: 'AED',
    starter: '3,499',
    growth: '7,999',
    scale: '14,999',
    note: 'per month · billed monthly · VAT extra',
  },
  INR: {
    symbol: '₹',
    starter: '49,999',
    growth: '1,24,999',
    scale: '2,49,999',
    note: 'per month · billed monthly · GST extra',
  },
  USD: {
    symbol: '$',
    starter: '999',
    growth: '2,199',
    scale: '3,999',
    note: 'per month · billed monthly',
  },
}

const TIERS = [
  {
    id: 'starter',
    name: 'Starter',
    tag: 'For new brands testing ads',
    features: [
      '1 platform (Meta OR Google)',
      'Up to 2 campaigns / month',
      '6 ad creatives + 2 reels',
      'Weekly performance reports',
      'WhatsApp support (business hrs)',
    ],
  },
  {
    id: 'growth',
    name: 'Growth',
    tag: 'Most chosen by Real Estate & Clinics',
    popular: true,
    features: [
      'Meta + Google + YouTube ads',
      'Unlimited campaigns',
      '16 creatives + 6 reels + 2 edits',
      'Landing page + CRM setup',
      'Senior strategist on call',
      'Live dashboard',
    ],
  },
  {
    id: 'scale',
    name: 'Scale',
    tag: 'For 8-figure brands & product launches',
    features: [
      'Everything in Growth',
      'All platforms + LinkedIn + TikTok',
      'Dedicated creative team',
      'Custom video production',
      'Weekly strategy calls',
      'Priority 24/7 support',
    ],
  },
]

export default function Packages() {
  const [cur, setCur] = useState('AED')
  const c = PLANS[cur]

  return (
    <section id="pricing">
      <div className="container">
        <div className="section-head center">
          <span className="eyebrow">Simple pricing</span>
          <h2>Packages built for <span className="grad-text">real results</span>.</h2>
          <p>Transparent monthly retainers. No lock-in. Cancel anytime after the first 60 days.</p>
          <div className="price-toggle" role="tablist">
            {Object.keys(PLANS).map((k) => (
              <button
                key={k}
                role="tab"
                aria-selected={cur === k}
                className={`pt-btn ${cur === k ? 'on' : ''}`}
                onClick={() => setCur(k)}
              >
                {k}
              </button>
            ))}
          </div>
        </div>

        <div className="pkg-grid">
          {TIERS.map((t) => (
            <article key={t.id} className={`pkg ${t.popular ? 'popular' : ''}`}>
              {t.popular && <div className="pkg-badge">⭐ Most Popular</div>}
              <h3>{t.name}</h3>
              <div className="pkg-tag">{t.tag}</div>
              <div className="pkg-price">
                <span className="sym">{c.symbol}</span>
                <span className="amt">{c[t.id]}</span>
              </div>
              <div className="pkg-note">{c.note}</div>
              <ul>
                {t.features.map((f) => <li key={f}>{f}</li>)}
              </ul>
              <a href="#contact" className={`btn ${t.popular ? 'btn-primary' : 'btn-ghost'}`} style={{ width: '100%', justifyContent: 'center' }}>
                Get Started →
              </a>
            </article>
          ))}
        </div>

        <p className="price-fine">
          Ad spend is managed separately &amp; billed directly to your platform accounts.
          Custom enterprise plans available for developers &amp; hospital groups.
        </p>
      </div>
    </section>
  )
}
