import { useRef } from 'react'
import { useCountUp, useInView } from '../hooks/useScroll.js'

const STATS = [
  { target: 40, suffix: 'Cr+', prefix: '₹', label: 'Ad spend managed' },
  { target: 120, suffix: '+', label: 'Brands scaled' },
  { target: 4.8, suffix: 'x', label: 'Average ROAS', decimals: 1 },
  { target: 2, suffix: '', label: 'Countries · UAE & India' },
]

function StatItem({ s, start }) {
  const v = useCountUp(s.target, 1600, start)
  const formatted = s.decimals ? v.toFixed(s.decimals) : Math.round(v).toLocaleString()
  return (
    <div>
      <div className="stat-num">
        {s.prefix || ''}{formatted}{s.suffix || ''}
      </div>
      <div className="stat-label">{s.label}</div>
    </div>
  )
}

export default function Stats() {
  const ref = useRef(null)
  const seen = useInView(ref)
  return (
    <section className="stats" aria-label="Key numbers" ref={ref}>
      <div className="container">
        <div className="stats-grid">
          {STATS.map((s) => <StatItem key={s.label} s={s} start={seen} />)}
        </div>
      </div>
    </section>
  )
}
