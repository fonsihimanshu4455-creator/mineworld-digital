const REELS = [
  { grad: 'linear-gradient(135deg,#ff5b2e,#d4a857)', tag: 'Real Estate', title: 'Palm Villa Walkthrough', views: '2.4M', ratio: '9/16' },
  { grad: 'linear-gradient(135deg,#7c5cff,#ff5b2e)', tag: 'Clinic', title: 'Smile Makeover Before/After', views: '890K', ratio: '9/16' },
  { grad: 'linear-gradient(135deg,#f1cc7a,#7c5cff)', tag: 'Production', title: 'Film Trailer Drop', views: '12M', ratio: '16/9' },
  { grad: 'linear-gradient(135deg,#d4a857,#11111a)', tag: 'D2C', title: 'Launch Campaign', views: '1.1M', ratio: '9/16' },
  { grad: 'linear-gradient(135deg,#ff8a4c,#7c5cff)', tag: 'F&B', title: 'Restaurant Open Reel', views: '620K', ratio: '9/16' },
  { grad: 'linear-gradient(135deg,#7c5cff,#f1cc7a)', tag: 'Education', title: 'Admissions Ad', views: '2.1M', ratio: '16/9' },
]

export default function ReelShowcase() {
  return (
    <section id="reels">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">Creative reel</span>
          <h2>Scroll-stopping video, <span className="grad-text">every week</span>.</h2>
          <p>A glimpse of ads and reels our in-house studio shipped in the last 90 days.</p>
        </div>
        <div className="reel-grid">
          {REELS.map((r, i) => (
            <div key={i} className={`reel-card ratio-${r.ratio.replace('/', '-')}`} style={{ background: r.grad }}>
              <div className="reel-play" aria-hidden="true">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>
              </div>
              <div className="reel-meta">
                <span className="reel-tag">{r.tag}</span>
                <strong>{r.title}</strong>
                <span className="reel-views">▶ {r.views} views</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
