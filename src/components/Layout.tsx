import { useEffect, useState } from 'react'
import { Link, Outlet, useLocation } from 'react-router-dom'
import { Nav } from './Nav'
import { HomeMarquee } from './HomeMarquee'
import './Layout.css'

const namespaceFromPath: Record<string, string> = {
  '/': 'home',
  '/about': 'about',
  '/services': 'services',
  '/portfolio': 'portfolio',
  '/social': 'social',
}

export function Layout() {
  const location = useLocation()
  const namespace = namespaceFromPath[location.pathname] ?? 'home'
  const [menuOpen, setMenuOpen] = useState(false)
  const [booting, setBooting] = useState(true)

  useEffect(() => {
    setMenuOpen(false)
  }, [location.pathname])

  useEffect(() => {
    const t = window.setTimeout(() => setBooting(false), 900)
    return () => window.clearTimeout(t)
  }, [])

  useEffect(() => {
    document.body.dataset.nav = menuOpen ? 'true' : 'false'
    document.body.dataset.namespace = namespace
  }, [menuOpen, namespace])

  return (
    <>
      <div className={`preloader${booting ? '' : ' preloader--done'}`} aria-hidden={!booting}>
        <span className="preloader__mark">buildit</span>
      </div>

      <Nav open={menuOpen} onToggle={() => setMenuOpen((v) => !v)} onClose={() => setMenuOpen(false)} />

      <div className="container">
        <main>
          <Outlet />
        </main>
      </div>

      {namespace === 'home' && <HomeMarquee />}

      <nav className="sr-only" aria-label="Site">
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/services">Build Cycle</Link>
        <Link to="/portfolio">Showcase</Link>
        <Link to="/social">Social</Link>
      </nav>
    </>
  )
}
