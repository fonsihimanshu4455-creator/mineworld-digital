export default function Hero() {
  return (
    <section id="top" className="hero">
      <div className="container hero-grid">
        <div>
          <span className="chip"><span className="dot" /> Now launching in Dubai · Operating across India</span>
          <h1>
            Ads that <span className="grad-text">actually scale</span> businesses — from Dubai to Mumbai.
          </h1>
          <p className="hero-lead">
            MineWorld Digital is a performance-first ad agency. We run high-ROI paid campaigns, produce
            scroll-stopping creatives and edit videos that convert — for Real Estate, Clinics, D2C and
            Production brands.
          </p>
          <div className="hero-ctas">
            <a href="#contact" className="btn btn-primary">Get Your Free Ad Strategy →</a>
            <a href="#work" className="btn btn-ghost">See Client Results</a>
          </div>
          <div className="hero-meta">
            <span className="badge">🇦🇪 Dubai HQ (Launching)</span>
            <span className="badge">🇮🇳 India Operations</span>
            <span className="badge">⚡ 7-Day Campaign Launch</span>
          </div>
        </div>

        <div className="hero-art" aria-hidden="true">
          <div className="orb" />
          <div className="ring" />
          <div className="ring inner" />
          <div className="stat-card s1">
            <strong>4.8x</strong>
            Avg. ROAS for Real Estate
          </div>
          <div className="stat-card s2">
            <strong>₹82L</strong>
            Monthly ad spend managed
          </div>
          <div className="stat-card s3">
            <strong>120+</strong>
            Brands scaled
          </div>
        </div>
      </div>
    </section>
  )
}
