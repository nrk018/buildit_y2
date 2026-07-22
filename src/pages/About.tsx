import { useState } from 'react'
import './pages.css'
import './About.css'

const pillars = [
  {
    title: 'Mission',
    body: 'Empower students to become consistent builders, turning ideas into shipped products.',
  },
  {
    title: 'Vision',
    body: 'A thriving ecosystem where student teams iterate, get mentored, and showcase their work to grow careers and community.',
  },
  {
    title: 'Philosophy',
    body: 'Minimalism, focus, and craftsmanship. Every interaction and pixel has a purpose.',
  },
]

const domains = [
  'AI & DS',
  'Robotics & Automation',
  'Research & Innovation',
  'Entrepreneurship & Startups',
  'Web & App Development',
  'Mechatronics',
]

const committees = [
  'Board of Directors',
  'Executive Committee',
  'Core Committee',
  'Junior Committee',
] as const

const teamByCommittee: Record<(typeof committees)[number], { role: string; name: string }[]> = {
  'Board of Directors': [
    { role: 'President', name: 'Nirmal Rajkumar' },
    { role: 'Vice President', name: 'Varun Mehrotra' },
    { role: 'General Secretary', name: 'Krishna Goel' },
  ],
  'Executive Committee': [],
  'Core Committee': [],
  'Junior Committee': [],
}

const mentors = [
  { name: 'Dr. Sarah Chen', title: 'Senior Software Engineer at Google' },
  { name: 'Alex Rodriguez', title: 'AI Research Lead at Microsoft' },
  { name: 'Priya Sharma', title: 'Product Manager at Meta' },
  { name: 'Michael Johnson', title: 'Robotics Engineer at Tesla' },
  { name: 'Dr. Emily Watson', title: 'Data Science Director at Amazon' },
  { name: 'David Kim', title: 'Startup Founder & GSoC Mentor' },
  { name: 'Lisa Thompson', title: 'UX Design Lead at Apple' },
  { name: 'Dr. Raj Patel', title: 'Blockchain Expert at JPMC' },
]

export function About() {
  const [committee, setCommittee] = useState<(typeof committees)[number]>('Board of Directors')
  const members = teamByCommittee[committee]

  return (
    <div className="about-page">
      <section className="content about-hero">
        <h2 className="fade-in">About us</h2>
        <div className="content__container">
          <div className="bg-text fade-in">
            <span data-letter="A">A</span>
          </div>
          <div className="content__about">
            <h3 className="fade-in">About BuildIt</h3>
            <p className="fade-in">
              We are a builder club at Manipal University Jaipur with a simple
              ethos: build consistently, learn deeply, and ship confidently.
            </p>
            <a href="https://builditmuj.club" className="cta-link">
              Join BuildIt
            </a>
          </div>
        </div>
      </section>

      <section className="about-section fade-in">
        <h3 className="about-section__title">Mission · Vision · Philosophy</h3>
        <ul className="about-pillars">
          {pillars.map((item) => (
            <li key={item.title} className="about-pillar">
              <h4>{item.title}</h4>
              <p>{item.body}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="about-section fade-in">
        <h3 className="about-section__title">Domains</h3>
        <p className="about-section__lead">
          BuildIt focuses on AI &amp; Data Science, Robotics, Web &amp; App
          Development, and more. Our events and projects span these areas.
        </p>
        <ul className="about-domains">
          {domains.map((domain) => (
            <li key={domain}>{domain}</li>
          ))}
        </ul>
      </section>

      <section className="about-section fade-in">
        <h3 className="about-section__title">Meet our executive team</h3>
        <p className="about-section__lead">
          Passionate students leading BuildIt&apos;s mission to empower builders
          and create innovative projects.
        </p>
        <div className="about-tabs" role="tablist" aria-label="Committees">
          {committees.map((tab) => (
            <button
              key={tab}
              type="button"
              role="tab"
              aria-selected={committee === tab}
              className={`about-tab${committee === tab ? ' about-tab--active' : ''}`}
              onClick={() => setCommittee(tab)}
            >
              {tab}
            </button>
          ))}
        </div>
        <ul className="about-team">
          {members.length > 0 ? (
            members.map((member) => (
              <li key={member.name} className="about-card">
                <div className="about-card__avatar" aria-hidden>
                  {member.name
                    .split(' ')
                    .map((part) => part[0])
                    .slice(0, 2)
                    .join('')}
                </div>
                <h4>{member.role}</h4>
                <p>{member.name}</p>
              </li>
            ))
          ) : (
            <li className="about-empty">Team roster coming soon.</li>
          )}
        </ul>
      </section>

      <section className="about-section fade-in">
        <h3 className="about-section__title">Our industry mentors</h3>
        <p className="about-section__lead">
          Experienced professionals from top tech companies guiding our students
          with real-world expertise and industry insights.
        </p>
        <ul className="about-mentors">
          {mentors.map((mentor) => (
            <li key={mentor.name} className="about-card">
              <div className="about-card__avatar" aria-hidden>
                {mentor.name
                  .replace(/^Dr\.\s*/, '')
                  .split(' ')
                  .map((part) => part[0])
                  .slice(0, 2)
                  .join('')}
              </div>
              <h4>{mentor.name}</h4>
              <p>{mentor.title}</p>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}
