const STEPS = [
  { n: '01', title: 'Audit & Strategy', desc: 'We study your funnel, ICP and market. Competitor teardown + offer review before a single rupee is spent.' },
  { n: '02', title: 'Creative Production', desc: 'Hooks, scripts, reels and ad creatives in-house — tuned to the algorithm and your brand.' },
  { n: '03', title: 'Launch & Optimize', desc: 'Campaigns live in 7 days. Daily monitoring, weekly winners scaled, losers killed fast.' },
  { n: '04', title: 'Scale & Report', desc: 'Transparent weekly reports. When things work, we scale budgets with surgical precision.' },
]

export default function Process() {
  return (
    <section id="process">
      <div className="container">
        <div className="section-head reveal">
          <span className="eyebrow">How we work</span>
          <h2>A <span className="grad-text">4-step</span> system, not a generic retainer.</h2>
        </div>

        <div className="process-grid">
          {STEPS.map((s, i) => (
            <div key={s.n} className="process-step reveal" style={{ transitionDelay: `${i * 80}ms` }}>
              <div className="num">{s.n}</div>
              <h3>{s.title}</h3>
              <p>{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
