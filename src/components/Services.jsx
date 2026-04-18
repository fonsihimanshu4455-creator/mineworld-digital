const SERVICES = [
  {
    icon: '📈',
    title: 'Performance Ads (Core)',
    desc: 'Meta, Google, YouTube, TikTok & LinkedIn ads built around revenue — not vanity metrics.',
    bullets: ['Meta & Instagram Ads', 'Google Search · PMax · Display', 'YouTube & TikTok Ads', 'Retargeting funnels', 'Weekly ROAS reports'],
    feature: true,
  },
  {
    icon: '🎬',
    title: 'Video Editing',
    desc: 'Short-form reels, long-form YouTube and ad cuts edited to stop scrolls.',
    bullets: ['Reels & Shorts', 'UGC Ad Edits', 'Brand Films'],
  },
  {
    icon: '🎨',
    title: 'Creative & Design',
    desc: 'Ad creatives, banners, and brand kits that convert viewers into leads.',
    bullets: ['Ad Creatives', 'Landing Pages', 'Brand Identity'],
  },
  {
    icon: '📱',
    title: 'Social Media Management',
    desc: 'Content strategy, calendars and community growth — fully handled.',
    bullets: ['Content Calendar', 'Community Ops', 'Organic Growth'],
  },
  {
    icon: '🎯',
    title: 'Lead Generation',
    desc: 'Qualified-lead systems — forms, CRMs, WhatsApp funnels, tele-calling handoff.',
    bullets: ['Lead funnels', 'CRM setup', 'WhatsApp automation'],
  },
  {
    icon: '🔍',
    title: 'SEO & Website',
    desc: 'Fast, conversion-optimized websites and SEO that compounds.',
    bullets: ['On-page SEO', 'Local SEO (Dubai)', 'Web development'],
  },
]

export default function Services() {
  return (
    <section id="services">
      <div className="container">
        <div className="section-head reveal">
          <span className="eyebrow">What we do</span>
          <h2>Services built for <span className="grad-text">growth</span>, not impressions.</h2>
          <p>
            Ads are our core. Everything else — video, creative, SEO — exists to make those ads work harder.
          </p>
        </div>

        <div className="services-grid">
          {SERVICES.map((s, i) => (
            <article key={s.title} className={`card service-card reveal ${s.feature ? 'feature' : ''}`} style={{ transitionDelay: `${i * 60}ms` }}>
              <div className="icon">{s.icon}</div>
              <h3>{s.title}</h3>
              <p>{s.desc}</p>
              <ul>
                {s.bullets.map((b) => <li key={b}>{b}</li>)}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
