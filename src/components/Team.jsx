const PEOPLE = [
  { name: 'Himanshu Sharma', role: 'Founder · Head of Paid Media', init: 'HS', city: 'Dubai · Mumbai' },
  { name: 'Aarav Mehta', role: 'Creative Director', init: 'AM', city: 'Pune' },
  { name: 'Sara Khan', role: 'Real Estate Growth Lead', init: 'SK', city: 'Dubai' },
  { name: 'Vikram Patel', role: 'Video Production Head', init: 'VP', city: 'Mumbai' },
  { name: 'Zara Al Nuaimi', role: 'Dubai Client Partner', init: 'ZN', city: 'Business Bay' },
  { name: 'Rohit Anand', role: 'Performance Analyst', init: 'RA', city: 'Bengaluru' },
]

export default function Team() {
  return (
    <section id="team">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">The team</span>
          <h2>Senior operators. <span className="grad-text">No junior handoffs.</span></h2>
          <p>A tight team of ex-agency performance marketers and creative heads working on your campaigns directly.</p>
        </div>
        <div className="team-grid">
          {PEOPLE.map((p) => (
            <div key={p.name} className="team-card">
              <div className="team-avatar">{p.init}</div>
              <div>
                <strong>{p.name}</strong>
                <span>{p.role}</span>
                <small>📍 {p.city}</small>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
