import { useState } from 'react'

const QA = [
  {
    q: 'How is MineWorld different from a regular digital agency?',
    a: 'We are ads-first. Every team member — strategist, editor, designer — is trained to make ads convert, not just look pretty. Creative exists to serve performance.',
  },
  {
    q: 'Do you work with Real Estate developers in Dubai?',
    a: 'Yes — off-plan launches, ready-to-move inventory, luxury villas and secondary market brokers. We handle everything from lead forms to RERA-compliant creatives.',
  },
  {
    q: 'What does the first 30 days look like?',
    a: 'Week 1: audit + strategy. Week 2: creative production. Week 3: campaign launch. Week 4: first optimization sprint and your first performance report.',
  },
  {
    q: 'How much should I budget for ad spend?',
    a: 'For UAE real estate: AED 15-50K/month per project. For clinics in India: ₹30K-2L/month per branch. We recommend a minimum of 30 days of spend to get statistical signal.',
  },
  {
    q: 'Do I own the ad accounts and creatives?',
    a: '100%. All ad accounts are set up under your business manager. All creatives, scripts and edits are delivered in raw files. You own everything.',
  },
  {
    q: 'Can you produce video in-house?',
    a: 'Yes. Our Mumbai studio handles reels, short-form edits, UGC cuts and brand films. For Dubai shoots, we work with local DOPs on retainer.',
  },
  {
    q: 'Is there a minimum contract?',
    a: 'We ask for a 60-day commitment so campaigns have time to learn. After that, month-to-month. No lock-in tricks.',
  },
  {
    q: 'Do you work with brands outside India & UAE?',
    a: 'Yes — KSA, Oman, and select US / UK clients on referral. Most of our playbooks carry over to any English-speaking market.',
  },
]

export default function FAQ() {
  const [open, setOpen] = useState(0)
  return (
    <section id="faq">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">Questions</span>
          <h2>Things founders <span className="grad-text">always ask</span>.</h2>
        </div>

        <div className="faq-list">
          {QA.map((item, i) => (
            <div key={item.q} className={`faq-item ${open === i ? 'open' : ''}`}>
              <button className="faq-q" onClick={() => setOpen(open === i ? -1 : i)} aria-expanded={open === i}>
                <span>{item.q}</span>
                <span className="faq-ic">{open === i ? '−' : '+'}</span>
              </button>
              <div className="faq-a"><p>{item.a}</p></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
