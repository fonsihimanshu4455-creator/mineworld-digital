const QUOTES = [
  {
    q: 'We tried 3 agencies before MineWorld. They sold out our Palm Jumeirah tower in 6 weeks flat. That says it all.',
    name: 'Rashid A.',
    role: 'Sales Director, Luxury Developer · Dubai',
    avatar: 'R',
  },
  {
    q: 'Our appointment bookings 3x-ed within two months. Their creatives understand Indian clinic patients better than any agency I have worked with.',
    name: 'Dr. Priya Shah',
    role: 'Founder, Derma Studio · Mumbai',
    avatar: 'P',
  },
  {
    q: 'The trailer hit 12 million views in a week. The real difference? They actually answer on WhatsApp at midnight when a campaign needs fixing.',
    name: 'Kunal V.',
    role: 'Producer · Pune',
    avatar: 'K',
  },
]

export default function Testimonials() {
  return (
    <section>
      <div className="container">
        <div className="section-head center reveal">
          <span className="eyebrow">What clients say</span>
          <h2>Founders &amp; marketers who <span className="grad-text">stayed</span>.</h2>
        </div>

        <div className="test-grid">
          {QUOTES.map((t, i) => (
            <article key={t.name} className="test-card reveal" style={{ transitionDelay: `${i * 100}ms` }}>
              <div className="quote" aria-hidden="true">“</div>
              <p>{t.q}</p>
              <div className="test-author">
                <div className="avatar">{t.avatar}</div>
                <div className="who">
                  <strong>{t.name}</strong>
                  <span>{t.role}</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
