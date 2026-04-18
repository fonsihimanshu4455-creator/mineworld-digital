const STATS = [
  { num: '₹40Cr+', label: 'Ad spend managed' },
  { num: '120+', label: 'Brands scaled' },
  { num: '4.8x', label: 'Average ROAS' },
  { num: '2', label: 'Countries · UAE & India' },
]

export default function Stats() {
  return (
    <section className="stats" aria-label="Key numbers">
      <div className="container">
        <div className="stats-grid">
          {STATS.map((s) => (
            <div key={s.label}>
              <div className="stat-num">{s.num}</div>
              <div className="stat-label">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
