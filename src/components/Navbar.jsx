export default function Navbar() {
  return (
    <header className="nav">
      <div className="container nav-inner">
        <a href="#top" className="logo">
          <span className="logo-mark">M</span>
          <span>MineWorld <span style={{ color: 'var(--gold-2)' }}>Digital</span></span>
        </a>
        <nav className="nav-links" aria-label="Primary">
          <a href="#services">Services</a>
          <a href="#industries">Industries</a>
          <a href="#work">Work</a>
          <a href="#process">Process</a>
          <a href="#contact">Contact</a>
        </nav>
        <a href="#contact" className="btn btn-primary nav-cta">Book a Free Audit</a>
      </div>
    </header>
  )
}
