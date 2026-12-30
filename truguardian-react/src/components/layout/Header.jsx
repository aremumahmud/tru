import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { business } from '../../data/business'
import { serviceGroups, servicesInGroup } from '../../data/services'
import logo from '../../assets/logo.webp'
import Icon from '../common/Icon'

const PHONE_PATH = 'M4 5c0 9 6 15 15 15l2-3-4-2-2 2c-3-1-6-4-7-7l2-2-2-4z'

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [megaOpen, setMegaOpen] = useState(false)
  const megaRef = useRef(null)
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.pageYOffset > 20)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setMobileOpen(false)
    setMegaOpen(false)
  }, [location])

  useEffect(() => {
    function handleClick(e) {
      if (megaRef.current && !megaRef.current.contains(e.target)) setMegaOpen(false)
    }
    function handleKey(e) {
      if (e.key === 'Escape') setMegaOpen(false)
    }
    document.addEventListener('click', handleClick)
    document.addEventListener('keydown', handleKey)
    return () => {
      document.removeEventListener('click', handleClick)
      document.removeEventListener('keydown', handleKey)
    }
  }, [])

  return (
    <header id="hdr" className={scrolled ? 'scrolled' : ''}>
      <div className="wrap nav">
        <Link className="brand" to="/" aria-label={`${business.name} home`}>
          <span className="mark">
            <img src={logo} alt="" width="42" height="42" />
          </span>
          <span className="bt">
            <span className="nm">
              <b>Tru</b>Guardian
            </span>
            <span className="tg">Home Care Services</span>
          </span>
        </Link>

        <nav>
          <ul id="navlist" className={mobileOpen ? 'open' : ''}>
            <li className={`has-mega ${megaOpen ? 'open' : ''}`} ref={megaRef}>
              <button
                type="button"
                className="mega-trigger"
                aria-haspopup="true"
                aria-expanded={megaOpen}
                onClick={() => setMegaOpen((v) => !v)}
              >
                Services <span className="caret">⌄</span>
              </button>
              <div className="mega" role="menu">
                <div className="mega-cols">
                  {serviceGroups.map((g) => (
                    <div className="mega-col" key={g.id}>
                      <span className="mega-title">{g.short}</span>
                      {servicesInGroup(g.id).map((s) => (
                        <Link key={s.slug} to={`/services/${s.slug}`}>
                          {s.title}
                        </Link>
                      ))}
                    </div>
                  ))}
                  <div className="mega-col">
                    <span className="mega-title">Service Areas</span>
                    <Link to="/contact">Pearland, TX</Link>
                    <Link to="/contact">Greater Houston Area</Link>
                    <Link to="/contact">
                      Friendswood <span className="area-note">(nearby)</span>
                    </Link>
                    <Link to="/contact">
                      Manvel <span className="area-note">(nearby)</span>
                    </Link>
                  </div>
                </div>
                <div className="mega-foot">
                  Skilled Home Health and Personal Assistance Services across {business.serviceArea}.
                </div>
              </div>
            </li>
            <li>
              <NavLink to="/about">About</NavLink>
            </li>
            <li>
              <NavLink to="/blog">Blog</NavLink>
            </li>
            <li>
              <NavLink to="/careers">Careers</NavLink>
            </li>
            <li>
              <NavLink to="/contact">Contact</NavLink>
            </li>
          </ul>
        </nav>

        <div className="nav-cta">
          <a href={business.phoneHref} className="phone">
            <Icon path={PHONE_PATH} />
            {business.phone}
          </a>
          <Link to="/request-consultation" className="btn btn-mar">
            Free Consultation
          </Link>
          <button
            type="button"
            className="menu-toggle"
            aria-label="Menu"
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((v) => !v)}
          >
            ☰
          </button>
        </div>
      </div>
    </header>
  )
}
