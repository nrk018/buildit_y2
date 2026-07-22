import { Link } from 'react-router-dom'
import './Nav.css'

const links = [
  { to: '/', label: 'Home', marquee: 'Welcome!', imgs: ['/assets/img-1.jpg', '/assets/img-2.jpg'] },
  { to: '/about', label: 'About us', marquee: 'Get to Know Us', imgs: ['/assets/img-3.jpg', '/assets/img-4.jpg'] },
  { to: '/services', label: 'Build Cycle', marquee: 'Start Building', imgs: ['/assets/img-3.jpg', '/assets/img-1.jpg'] },
  { to: '/portfolio', label: 'Showcase', marquee: 'See Our Projects', imgs: ['/assets/img-4.jpg', '/assets/img-2.jpg'] },
  { to: '/social', label: 'Social', marquee: 'Stay Connected', imgs: ['/assets/img-1.jpg', '/assets/img-3.jpg'] },
] as const

const socials = [
  {
    label: 'Instagram',
    to: '/social',
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path
          fill="currentColor"
          d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5M12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10m0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z"
        />
      </svg>
    ),
  },
  {
    label: 'X',
    to: '/social',
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path
          fill="currentColor"
          d="M18.244 2H21.5l-7.5 8.57L22.5 22h-6.59l-5.16-6.74L5.1 22H1.83l8.03-9.17L1.5 2h6.76l4.66 6.17L18.244 2Zm-1.16 18h1.82L7.08 3.94H5.13L17.084 20Z"
        />
      </svg>
    ),
  },
  {
    label: 'LinkedIn',
    to: '/social',
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path
          fill="currentColor"
          d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56v11.45zM22 0H2C.9 0 0 .9 0 2v20c0 1.1.9 2 2 2h20c1.1 0 2-.9 2-2V2c0-1.1-.9-2-2-2z"
        />
      </svg>
    ),
  },
  {
    label: 'Discord',
    to: '/social',
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path
          fill="currentColor"
          d="M19.27 5.33C17.94 4.71 16.5 4.26 15 4a.09.09 0 0 0-.07.03c-.18.33-.39.76-.53 1.09a16.1 16.1 0 0 0-4.8 0c-.14-.34-.36-.76-.54-1.09-.02-.02-.05-.03-.07-.03-1.5.26-2.93.71-4.27 1.33-.01 0-.03.01-.04.03C2.86 9.32 1.97 13.2 2.38 16.99c0 .02.01.04.03.05 1.8 1.32 3.53 2.12 5.24 2.65.03.01.06 0 .07-.02.4-.55.76-1.13 1.07-1.74.02-.04 0-.08-.04-.09-.57-.22-1.11-.48-1.64-.78-.04-.02-.04-.08-.01-.11.11-.08.22-.17.33-.25.02-.02.05-.02.07-.01 3.44 1.57 7.15 1.57 10.55 0 .02-.01.05-.01.07.01.11.09.22.17.33.26.04.03.03.09-.01.11-.52.31-1.07.56-1.64.78-.04.01-.05.06-.03.1.31.6.67 1.18 1.06 1.73.02.03.05.04.09.02 1.72-.53 3.45-1.33 5.25-2.65.02-.01.03-.03.03-.05.5-4.39-.84-8.24-3.54-11.63-.01-.02-.03-.03-.05-.03ZM8.52 14.91c-1.03 0-1.89-.95-1.89-2.12s.84-2.12 1.89-2.12c1.06 0 1.9.96 1.89 2.12 0 1.17-.84 2.12-1.89 2.12Zm6.97 0c-1.03 0-1.89-.95-1.89-2.12s.84-2.12 1.89-2.12c1.06 0 1.9.96 1.89 2.12 0 1.17-.83 2.12-1.89 2.12Z"
        />
      </svg>
    ),
  },
] as const

type NavProps = {
  open: boolean
  onToggle: () => void
  onClose: () => void
}

function MarqueeRow({ text, imgs }: { text: string; imgs: readonly string[] }) {
  const items = Array.from({ length: 4 }, (_, i) => (
    <span key={`${text}-${i}`} className="nav__marquee-pair">
      <span>{text}</span>
      <div className="nav__marquee-img" style={{ backgroundImage: `url(${imgs[i % 2]})` }} />
    </span>
  ))

  return (
    <div className="nav__marquee" aria-hidden>
      <div className="nav__marquee-inner-wrap">
        <div className="nav__marquee-inner">
          {items}
          {items}
        </div>
      </div>
    </div>
  )
}

export function Nav({ open, onToggle, onClose }: NavProps) {
  return (
    <nav className="site-nav" data-open={open}>
      <ul className="navLinks">
        {socials.map((social) => (
          <li key={social.label}>
            <Link to={social.to} className="navSocial" aria-label={social.label} onClick={onClose}>
              {social.icon}
            </Link>
          </li>
        ))}
      </ul>

      <Link to="/" className="navLogoLink" onClick={onClose}>
        <span className="navLogo">buildit</span>
        <span className="navLogoSub">Manipal University Jaipur</span>
      </Link>

      <div className="navActions">
        <button className="navToggle" type="button" onClick={onToggle} aria-expanded={open} aria-label="Menu">
          <span>Menu</span>
          <div className="navIcon">
            <div className="navIcon__bar" />
            <div className="navIcon__bar navIcon__bar-short" />
          </div>
        </button>
      </div>

      <div className={`navMenu${open ? ' navMenu--open' : ''}`}>
        <ul>
          {links.map((link) => (
            <li key={link.to}>
              <Link to={link.to} onClick={onClose}>
                {link.label}
              </Link>
              <MarqueeRow text={link.marquee} imgs={link.imgs} />
            </li>
          ))}
        </ul>
      </div>
    </nav>
  )
}
