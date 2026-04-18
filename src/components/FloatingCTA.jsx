import { useEffect, useState } from 'react'

export default function FloatingCTA() {
  const [show, setShow] = useState(false)
  useEffect(() => {
    const on = () => setShow(window.scrollY > 600)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
  return (
    <div className={`float-cta ${show ? 'on' : ''}`} aria-hidden={!show}>
      <a href="https://wa.me/971500000000" target="_blank" rel="noreferrer" className="f-btn whatsapp" aria-label="Chat on WhatsApp">
        <svg width="22" height="22" viewBox="0 0 32 32" fill="currentColor"><path d="M16 3C9.4 3 4 8.4 4 15c0 2.4.7 4.7 2 6.6L4 29l7.5-2c1.8 1 3.9 1.5 6 1.5h.5C24.6 28.5 30 23 30 16.5S24.6 3 18 3h-2zm0 2.5h2c5.3 0 9.5 4.3 9.5 9.5S23.3 24.5 18 24.5c-1.9 0-3.7-.5-5.3-1.5l-.4-.2-4.5 1.2 1.2-4.4-.2-.4C7.6 18 7 16.5 7 15c0-5.2 4.2-9.5 9-9.5zm-4.5 4.6c-.2 0-.5 0-.8.4-.3.4-1.2 1.2-1.2 2.9s1.2 3.4 1.4 3.6c.2.3 2.3 3.7 5.8 5.1 2.9 1.1 3.5.9 4.1.9s2-.8 2.3-1.6c.3-.8.3-1.5.2-1.6-.1-.2-.3-.2-.7-.4-.4-.2-2-1-2.3-1.1s-.6-.2-.8.2c-.2.3-.9 1.1-1.1 1.3-.2.2-.4.2-.8.1-.4-.2-1.6-.6-3.1-1.9-1.1-1-1.9-2.2-2.1-2.6-.2-.4 0-.6.2-.8.2-.2.4-.4.5-.6.2-.2.2-.4.3-.6.1-.3 0-.5 0-.7 0-.2-.8-1.9-1.1-2.6-.2-.6-.5-.5-.7-.5h-.6z"/></svg>
      </a>
      <a href="#contact" className="f-btn primary" aria-label="Book call">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.37 1.9.72 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.35 1.85.59 2.81.72A2 2 0 0 1 22 16.92z"/></svg>
        <span>Book Call</span>
      </a>
    </div>
  )
}
