export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <a href="#top" className="logo" style={{ marginBottom: 16 }}>
              <span className="logo-mark">M</span>
              <span>MineWorld <span style={{ color: 'var(--gold-2)' }}>Digital</span></span>
            </a>
            <p style={{ marginTop: 14, maxWidth: 320 }}>
              A performance-first digital marketing agency. Ads, video and creative for brands that care about results.
              Dubai · India.
            </p>
          </div>

          <div>
            <h4>Services</h4>
            <ul>
              <li><a href="#services">Performance Ads</a></li>
              <li><a href="#services">Video Editing</a></li>
              <li><a href="#services">Creative Design</a></li>
              <li><a href="#services">Social Media</a></li>
              <li><a href="#services">SEO &amp; Web</a></li>
            </ul>
          </div>

          <div>
            <h4>Industries</h4>
            <ul>
              <li><a href="#industries">Real Estate</a></li>
              <li><a href="#industries">Clinics &amp; Healthcare</a></li>
              <li><a href="#industries">Production Houses</a></li>
              <li><a href="#industries">E-commerce &amp; D2C</a></li>
              <li><a href="#industries">Restaurants &amp; F&amp;B</a></li>
            </ul>
          </div>

          <div>
            <h4>Company</h4>
            <ul>
              <li><a href="#work">Case Studies</a></li>
              <li><a href="#process">Our Process</a></li>
              <li><a href="#contact">Contact</a></li>
              <li><a href="#contact">Careers</a></li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} MineWorld Digital. All rights reserved.</span>
          <div className="socials" aria-label="Social links">
            <a href="#" aria-label="Instagram">IG</a>
            <a href="#" aria-label="LinkedIn">in</a>
            <a href="#" aria-label="YouTube">YT</a>
            <a href="#" aria-label="WhatsApp">WA</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
