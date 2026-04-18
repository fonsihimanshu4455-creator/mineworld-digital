const INDUSTRIES = [
  {
    emoji: '🏙️',
    title: 'Real Estate',
    desc: 'Developers, brokers & off-plan projects in Dubai and India. We deliver qualified buyer-intent leads.',
    metric: 'Cost per qualified lead ↓ 62%',
  },
  {
    emoji: '🏥',
    title: 'Clinics & Healthcare',
    desc: 'Dental, derma, cosmetic, IVF and wellness clinics. HIPAA-aware creatives, hyperlocal targeting.',
    metric: 'Appointment bookings ↑ 3.4x',
  },
  {
    emoji: '🎥',
    title: 'Production Houses',
    desc: 'Film production, studios and content creators. Reel cuts, trailer launches and audience growth.',
    metric: 'Organic reach ↑ 5x',
  },
  {
    emoji: '🛍️',
    title: 'E-commerce & D2C',
    desc: 'Fashion, beauty, food and lifestyle brands scaling with Meta + Google + influencer funnels.',
    metric: 'Avg. ROAS 5.2x',
  },
  {
    emoji: '🍽️',
    title: 'Restaurants & F&B',
    desc: 'Dine-in discovery, delivery apps and chain launches across UAE & India.',
    metric: 'Footfall ↑ 48%',
  },
  {
    emoji: '🎓',
    title: 'Education & Coaching',
    desc: 'EdTech, coaching institutes, and skill academies — admissions-focused lead engines.',
    metric: 'Admission leads ↑ 3x',
  },
]

export default function Industries() {
  return (
    <section id="industries">
      <div className="container">
        <div className="section-head reveal">
          <span className="eyebrow">Industries we dominate</span>
          <h2>From <span className="grad-text">Real Estate</span> to <span className="grad-text">Clinics</span> — we know what sells.</h2>
          <p>
            We've run ads in almost every high-intent vertical across Dubai and India. Each playbook is
            built on first-hand campaign data — not guesswork.
          </p>
        </div>

        <div className="ind-grid">
          {INDUSTRIES.map((i, idx) => (
            <article key={i.title} className="ind-card reveal" style={{ transitionDelay: `${idx * 60}ms` }}>
              <span className="ind-emoji" aria-hidden="true">{i.emoji}</span>
              <h3>{i.title}</h3>
              <p>{i.desc}</p>
              <div className="ind-metric">↑ {i.metric}</div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
