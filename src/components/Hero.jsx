export default function Hero() {
  return (
    <section id="top" className="hero">
      <div className="hero-bg" aria-hidden="true">
        <div className="orb-a" />
        <div className="orb-b" />
        <div className="grid-lines" />
      </div>

      <div className="container hero-grid">
        <div className="reveal">
          <span className="chip"><span className="dot" /> Launching in Dubai · Scaling across India</span>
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
            <span className="badge">🇦🇪 Dubai HQ · Launching</span>
            <span className="badge">🇮🇳 India Operations</span>
            <span className="badge">⚡ 7-Day Campaign Launch</span>
          </div>
        </div>

        <div className="hero-art reveal" aria-hidden="true">
          <div className="orb" />
          <div className="ring" />
          <div className="ring inner" />
          <div className="hero-core">
            <span className="core-label">ROAS</span>
            <span className="core-val">4.8<small>x</small></span>
            <span className="core-sub">avg. last 12 months</span>
          </div>
          <div className="stat-card s1 pulse">
            <strong>+312</strong>
            Qualified leads / mo
          </div>
          <div className="stat-card s2 pulse" style={{ animationDelay: '0.8s' }}>
            <strong>₹82L</strong>
            Monthly ad spend
          </div>
          <div className="stat-card s3 pulse" style={{ animationDelay: '1.6s' }}>
            <strong>120+</strong>
            Brands scaled
          </div>
        </div>
      </div>

      <div className="hero-scroll" aria-hidden="true">
        <span>scroll</span>
        <div className="hero-scroll-bar" />
      </div>
    </section>
  )
}
