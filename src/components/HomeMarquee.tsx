import './HomeMarquee.css'

const items = [
  'AI & DS',
  'Robotics',
  'Web & App',
  'Mechatronics',
  'Research',
  'Entrepreneurship',
]

function Track() {
  const doubled = [...items, ...items]
  return (
    <ul>
      {doubled.map((label, i) => (
        <li key={`${label}-${i}`}>{label}</li>
      ))}
    </ul>
  )
}

export function HomeMarquee() {
  return (
    <>
      <div className="marquee" aria-hidden>
        <Track />
      </div>
      <div className="marquee marquee-light" aria-hidden>
        <Track />
      </div>
    </>
  )
}
