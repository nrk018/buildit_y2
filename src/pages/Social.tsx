import { Link } from 'react-router-dom'
import './pages.css'
import './Social.css'

const platforms = [
  { name: 'Instagram', href: 'https://builditmuj.club/social', hint: 'Follow us' },
  { name: 'LinkedIn', href: 'https://builditmuj.club/social', hint: 'Follow us' },
  { name: 'GitHub', href: 'https://builditmuj.club/social', hint: 'Follow us' },
  { name: 'YouTube', href: 'https://builditmuj.club/social', hint: 'Follow us' },
  { name: 'Discord', href: 'https://builditmuj.club/social', hint: 'Follow us' },
]

const instagramPosts = [
  'Our Instagram posts will appear here',
  'Follow us for updates',
  'Latest BuildIt moments',
  'Behind the scenes',
  'Project highlights',
]

const linkedInPosts = [
  'Professional updates and insights',
  'Industry connections',
  'Career opportunities',
  'Alumni network',
  'Professional development',
]

const photoboothAlbums = [
  'TechFest 2024',
  'Hackathon Winners',
  'Workshop Series',
  'Alumni Meet',
  'Project Showcase',
  'Industry Visit',
]

const photoboothNotes = [
  'Event photos will be updated here',
  'More photos coming soon',
  'Stay tuned for updates',
  'Event highlights',
  'Memories in the making',
]

export function Social() {
  return (
    <div className="social-page">
      <section className="content social-hero">
        <h2 className="fade-in">Social</h2>
        <div className="content__container">
          <div className="bg-text fade-in">
            <span data-letter="S">S</span>
          </div>
          <div className="content__about">
            <h3 className="fade-in">Our Social Media</h3>
            <p className="fade-in">
              Stay connected with BuildIt through our social media channels and
              event galleries.
            </p>
            <a href="#contact" className="cta-link">
              Contact Us
            </a>
          </div>
        </div>
      </section>

      <section id="contact" className="social-section fade-in">
        <h3 className="social-section__title">Contact Us</h3>
        <p className="social-section__lead">
          Connect with us on our social media platforms.
        </p>
        <ul className="social-platforms">
          {platforms.map((platform) => (
            <li key={platform.name}>
              <a href={platform.href} target="_blank" rel="noreferrer">
                <span>{platform.name}</span>
                <em>{platform.hint}</em>
              </a>
            </li>
          ))}
        </ul>
      </section>

      <section className="social-section fade-in">
        <h3 className="social-section__title">Instagram</h3>
        <ul className="social-feed">
          {instagramPosts.map((caption) => (
            <li key={caption} className="social-card">
              <div className="social-card__media" aria-hidden />
              <h4>Coming Soon</h4>
              <p>{caption}</p>
              <a href="https://builditmuj.club/social" target="_blank" rel="noreferrer">
                View Post →
              </a>
            </li>
          ))}
        </ul>
      </section>

      <section className="social-section fade-in">
        <h3 className="social-section__title">LinkedIn</h3>
        <ul className="social-feed">
          {linkedInPosts.map((caption) => (
            <li key={caption} className="social-card">
              <div className="social-card__media" aria-hidden />
              <h4>Coming Soon</h4>
              <p>{caption}</p>
              <a href="https://builditmuj.club/social" target="_blank" rel="noreferrer">
                View Post →
              </a>
            </li>
          ))}
        </ul>
      </section>

      <section className="social-section fade-in">
        <h3 className="social-section__title">Event Photobooth</h3>
        <ul className="social-albums">
          {photoboothAlbums.map((album) => (
            <li key={album}>{album}</li>
          ))}
        </ul>
        <ul className="social-feed social-feed--photos">
          {photoboothNotes.map((note) => (
            <li key={note} className="social-card">
              <div className="social-card__media social-card__media--photo" aria-hidden />
              <h4>Coming Soon</h4>
              <p>{note}</p>
            </li>
          ))}
        </ul>
        <Link to="/" className="cta-link social-home-link">
          Back Home
        </Link>
      </section>
    </div>
  )
}
