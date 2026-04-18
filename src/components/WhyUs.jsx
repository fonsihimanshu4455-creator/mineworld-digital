const ITEMS = [
  { ic: '⚡', title: 'Ads-first DNA', desc: 'We are not a generalist agency. Paid performance is the heart of everything we ship.' },
  { ic: '🌍', title: 'Dubai + India Coverage', desc: 'Local media buyers in UAE. Production & creative bench in India. Best of both markets.' },
  { ic: '🎬', title: 'In-house Creative', desc: 'No middlemen. Scripts, reels, edits and design — all under one roof, turnaround in 48 hrs.' },
  { ic: '📊', title: 'Transparent Reporting', desc: 'Live dashboards. Weekly loom walkthroughs. You own all ad accounts, creatives and data.' },
  { ic: '🤝', title: 'Senior-led Accounts', desc: 'No junior account managers. A senior strategist is on every client, every week.' },
  { ic: '🚀', title: '7-day Launch Promise', desc: 'From kickoff call to first campaign live — max 7 business days. Guaranteed.' },
]

export default function WhyUs() {
  return (
    <section>
      <div className="container">
        <div className="section-head reveal">
          <span className="eyebrow">Why MineWorld</span>
          <h2>Built different, priced <span className="grad-text">honest</span>.</h2>
        </div>

        <div className="why-grid">
          {ITEMS.map((i, idx) => (
            <div key={i.title} className="why-item reveal" style={{ transitionDelay: `${idx * 60}ms` }}>
              <div className="ic">{i.ic}</div>
              <div>
                <h3>{i.title}</h3>
                <p>{i.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
