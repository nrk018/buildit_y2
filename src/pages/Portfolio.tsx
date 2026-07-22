import './pages.css'

const projects = [
  {
    title: 'Campus Ops Platform',
    tag: 'Web & App',
    image: '/assets/portfolio-1.jpg',
  },
  {
    title: 'Vision Assist Bot',
    tag: 'AI & Robotics',
    image: '/assets/portfolio-2.jpg',
  },
  {
    title: 'BuildMate Collab',
    tag: 'Full Stack',
    image: '/assets/portfolio-3.jpg',
  },
]

export function Portfolio() {
  return (
    <div className="content">
      <h2 className="fade-in">Showcase</h2>
      <div className="content__container">
        <div className="bg-text portfolio-text fade-in">
          <span data-letter="S">S</span>
        </div>
        <div className="content__portfolio">
          <ul className="projects__list">
            {projects.map((project) => (
              <li key={project.title} className="project__item fade-in">
                <div
                  className="project__img"
                  style={{ backgroundImage: `url(${project.image})` }}
                />
                <h3>{project.title}</h3>
                <p>{project.tag}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}
