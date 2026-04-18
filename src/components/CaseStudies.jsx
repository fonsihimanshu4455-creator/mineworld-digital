const CASES = [
  {
    tag: 'Real Estate · Dubai',
    title: 'Luxury villa launch in Palm Jumeirah',
    results: [{ v: '312', l: 'Qualified leads' }, { v: '4.1x', l: 'ROAS' }],
    desc: 'A full-funnel Meta + Google PMax launch with custom 3D walkthrough creatives. SOLD OUT in 6 weeks.',
  },
  {
    tag: 'Dental Clinic · Mumbai',
    title: 'Multi-location appointment growth',
    results: [{ v: '₹84', l: 'Cost per booking' }, { v: '3.4x', l: 'Bookings uplift' }],
    desc: 'Hyperlocal Meta ads + WhatsApp auto-replies. Filled chairs across 4 clinics within 45 days.',
  },
  {
    tag: 'Production House · India',
    title: 'Regional film trailer launch',
    results: [{ v: '12M+', l: 'Trailer views' }, { v: '₹0.18', l: 'Cost per view' }],
    desc: 'Organic-paid hybrid strategy — reel seeding, fan-page amplification, YouTube masthead finish.',
  },
]

export default function CaseStudies() {
  return (
    <section id="work">
      <div className="container">
        <div className="section-head reveal">
          <span className="eyebrow">Client wins</span>
          <h2>Results, not <span className="grad-text">recycled decks</span>.</h2>
          <p>Every number below is from a real campaign we managed in the last 12 months.</p>
        </div>

        <div className="case-grid">
          {CASES.map((c, i) => (
            <article key={c.title} className="case-card reveal" style={{ transitionDelay: `${i * 100}ms` }}>
              <div className="case-tag">{c.tag}</div>
              <h3>{c.title}</h3>
              <div className="case-result">
                {c.results.map((r) => (
                  <div key={r.l}>
                    <strong>{r.v}</strong>
                    <span>{r.l}</span>
                  </div>
                ))}
              </div>
              <p>{c.desc}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
