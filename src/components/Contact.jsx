import { useState } from 'react'

const SERVICES = ['Performance Ads', 'Video Editing', 'Creative & Design', 'Social Media', 'Lead Generation', 'SEO / Website', 'All of the above']
const BUDGETS = ['Under $2K / month', '$2K – $5K / month', '$5K – $15K / month', '$15K+ / month', 'Not sure yet']

export default function Contact() {
  const [sent, setSent] = useState(false)
  const [form, setForm] = useState({
    name: '', company: '', email: '', phone: '',
    country: 'UAE', service: SERVICES[0], budget: BUDGETS[1], message: '',
  })

  const update = (k) => (e) => setForm({ ...form, [k]: e.target.value })

  const submit = (e) => {
    e.preventDefault()
    setSent(true)
  }

  return (
    <section id="contact" className="contact">
      <div className="container contact-grid">
        <div className="contact-info">
          <span className="eyebrow">Let's talk</span>
          <h2>Book a <span className="grad-text">free strategy call</span>.</h2>
          <p>
            30-minute audit of your current ads &amp; funnel. You leave with a written growth plan — whether we work together or not.
          </p>

          <ul>
            <li>
              <div className="ic">📍</div>
              <div>
                <strong>Dubai HQ</strong>
                Business Bay, Dubai, UAE · Launching 2026
              </div>
            </li>
            <li>
              <div className="ic">🇮🇳</div>
              <div>
                <strong>India Studio</strong>
                Mumbai · Pune · Bengaluru
              </div>
            </li>
            <li>
              <div className="ic">📧</div>
              <div>
                <strong>Email</strong>
                <a href="mailto:hello@mineworlddigital.com">hello@mineworlddigital.com</a>
              </div>
            </li>
            <li>
              <div className="ic">💬</div>
              <div>
                <strong>WhatsApp</strong>
                <a href="https://wa.me/971500000000">+971 50 000 0000</a> · <a href="https://wa.me/919000000000">+91 90000 00000</a>
              </div>
            </li>
          </ul>
        </div>

        {sent ? (
          <div className="form">
            <div className="form-success">
              ✅ Thanks, {form.name || 'friend'}! Your brief is in. A strategist will reach out within 24 hours on {form.email || 'your email'}.
            </div>
            <button type="button" className="btn btn-ghost" onClick={() => setSent(false)}>Send another</button>
          </div>
        ) : (
          <form className="form" onSubmit={submit}>
            <div className="row">
              <div>
                <label htmlFor="name">Full name</label>
                <input id="name" required value={form.name} onChange={update('name')} placeholder="Himanshu Sharma" />
              </div>
              <div>
                <label htmlFor="company">Company</label>
                <input id="company" value={form.company} onChange={update('company')} placeholder="Your brand / project" />
              </div>
            </div>

            <div className="row">
              <div>
                <label htmlFor="email">Email</label>
                <input id="email" type="email" required value={form.email} onChange={update('email')} placeholder="you@brand.com" />
              </div>
              <div>
                <label htmlFor="phone">WhatsApp / Phone</label>
                <input id="phone" value={form.phone} onChange={update('phone')} placeholder="+971 / +91" />
              </div>
            </div>

            <div className="row">
              <div>
                <label htmlFor="country">Market</label>
                <select id="country" value={form.country} onChange={update('country')}>
                  <option>UAE / Dubai</option>
                  <option>India</option>
                  <option>Saudi Arabia</option>
                  <option>Other</option>
                </select>
              </div>
              <div>
                <label htmlFor="budget">Monthly ad budget</label>
                <select id="budget" value={form.budget} onChange={update('budget')}>
                  {BUDGETS.map((b) => <option key={b}>{b}</option>)}
                </select>
              </div>
            </div>

            <div>
              <label htmlFor="service">What do you need?</label>
              <select id="service" value={form.service} onChange={update('service')}>
                {SERVICES.map((s) => <option key={s}>{s}</option>)}
              </select>
            </div>

            <div>
              <label htmlFor="message">Tell us about your business</label>
              <textarea id="message" value={form.message} onChange={update('message')} placeholder="What you sell, where, and what growth looks like to you..." />
            </div>

            <div className="submit-row">
              <p className="fine">We reply within 24 hours · No spam, ever.</p>
              <button className="btn btn-primary" type="submit">Send brief →</button>
            </div>
          </form>
        )}
      </div>
    </section>
  )
}
