const BRANDS = [
  'EMAAR', 'DAMAC', 'SOBHA', 'OMNIYAT', 'LODHA', 'GODREJ',
  'APOLLO', 'FORTIS', 'KAYA', 'OYO', 'ZOMATO', 'BYJU\'S',
  'RED CHILLIES', 'DHARMA', 'T-SERIES', 'YASH RAJ',
]

export default function Marquee() {
  const row = [...BRANDS, ...BRANDS]
  return (
    <section className="marquee-sec" aria-label="Brands we've worked with">
      <div className="container">
        <p className="marquee-title">Trusted by teams at <span className="grad-text">brands across UAE & India</span></p>
      </div>
      <div className="marquee" aria-hidden="true">
        <div className="marquee-track">
          {row.map((b, i) => (
            <span key={i} className="m-item">{b}</span>
          ))}
        </div>
      </div>
    </section>
  )
}
