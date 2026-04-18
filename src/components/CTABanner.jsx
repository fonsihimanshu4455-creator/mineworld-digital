export default function CTABanner() {
  return (
    <section className="cta-banner">
      <div className="container">
        <div className="cta-wrap">
          <div>
            <span className="chip"><span className="dot" /> Limited slots · April 2026 cohort</span>
            <h2 style={{ margin: '12px 0 10px' }}>Ready to make ads your <span className="grad-text">growth channel?</span></h2>
            <p style={{ margin: 0 }}>Book a free 30-min audit. Leave with a written strategy — whether we work together or not.</p>
          </div>
          <div className="cta-actions">
            <a href="#contact" className="btn btn-primary">Book Free Audit →</a>
            <a href="https://wa.me/971500000000" target="_blank" rel="noreferrer" className="btn btn-ghost">Chat on WhatsApp</a>
          </div>
        </div>
      </div>
    </section>
  )
}
