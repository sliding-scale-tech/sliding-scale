const BADGES = [
  { id: 2314, title: 'Top Clutch Software Developers Missouri 2026' },
  { id: 91558, title: 'Top Clutch Artificial Intelligence Company Missouri 2026' },
  { id: 131403, title: 'Top Clutch Ai Agents Company Kansas City 2026' },
]

// Row of Clutch award badges shown under the logo in the footer
export default function ClutchFooterBadges() {
  return (
    <div className="footer-badges">
      {BADGES.map((b) => (
        <iframe
          key={b.id}
          className="footer-badge"
          width="360"
          height="360"
          src={`https://clutch.co/share/badges/2713926/${b.id}?utm_source=clutch_top_company_badge&utm_medium=image_embed`}
          title={b.title}
          loading="lazy"
        ></iframe>
      ))}
    </div>
  )
}
