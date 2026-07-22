import './pages.css'

const services = [
  {
    title: 'Ideation & Design',
    body: 'Weeks 1–4: form teams, validate real-world problems, write a problem statement, design architecture and wireframes, then get mentor approval before you build.',
    accent: true,
  },
  {
    title: 'Build & Iterate',
    body: 'Weeks 5–11: ship an MVP, expand into a full implementation, run testing and debugging, and keep docs, commits, and mentor reviews moving every week.',
  },
  {
    title: 'Ship & Present',
    body: 'Week 12: deploy your project, present a demo to mentors and coordinators, and earn feedback, certification, and a path toward incubation support.',
  },
]

export function Services() {
  return (
    <div className="content">
      <h2 className="fade-in">Build Cycle</h2>
      <div className="content__container">
        <div className="bg-text fade-in">
          <span data-letter="B">B</span>
        </div>
        <div className="content__services">
          <ul className="services__list">
            {services.map((service) => (
              <li
                key={service.title}
                className={`services__item fade-in${service.accent ? ' services__item--accent' : ''}`}
              >
                <h3>{service.title}</h3>
                <p>{service.body}</p>
                <a href="https://builditmuj.club/build-cycle/">Know More</a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}
