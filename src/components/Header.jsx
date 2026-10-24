import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import Icon from './Icon.jsx'
import { navLinks, serviceLinks } from '../data/Site.js'

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [dropdownOpen, setDropdownOpen] = useState(false)
  const dropdownRef = useRef(null)
  const location = useLocation()

  useEffect(() => {
    setMobileOpen(false)
    setDropdownOpen(false)
  }, [location.pathname])

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [mobileOpen])

  useEffect(() => {
    function handleClick(e) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDropdownOpen(false)
      }
    }
    function handleKey(e) {
      if (e.key === 'Escape') setDropdownOpen(false)
    }
    document.addEventListener('mousedown', handleClick)
    document.addEventListener('keydown', handleKey)
    return () => {
      document.removeEventListener('mousedown', handleClick)
      document.removeEventListener('keydown', handleKey)
    }
  }, [])

  const isServicesActive = location.pathname.startsWith('/services')

  return (
    <header className="header">
      <div className="container header__inner">
        <Link to="/" className="logo" aria-label="Lumen Works home">
          <span className="logo__mark">
            LW<span>.</span>
          </span>
          <span className="logo__text">
            <span className="logo__name">LUMEN WORKS</span>
            <span className="logo__tag">Websites. Systems. Growth.</span>
          </span>
        </Link>

        <nav className="nav" aria-label="Main navigation">
          {navLinks.map((link) =>
            link.dropdown ? (
              <div
                key={link.to}
                className={`dropdown ${dropdownOpen ? 'is-open' : ''}`}
                ref={dropdownRef}
              >
                <button
                  className={`nav__link dropdown__toggle ${isServicesActive ? 'is-active' : ''}`}
                  onClick={() => setDropdownOpen((v) => !v)}
                  aria-expanded={dropdownOpen}
                  aria-haspopup="true"
                >
                  {link.label}
                  <Icon name="ChevronDown" size={14} strokeWidth={2.4} />
                </button>
                <div className="dropdown__menu" role="menu">
                  {serviceLinks.map((s) => (
                    <Link key={s.to} to={s.to} className="dropdown__item" role="menuitem">
                      <span className="dropdown__icon">
                        <Icon name={s.icon} size={17} />
                      </span>
                      <span>
                        <span className="dropdown__item-title">{s.label}</span>
                        <span className="dropdown__item-desc">{s.desc}</span>
                      </span>
                    </Link>
                  ))}
                  <Link to="/services" className="dropdown__item" role="menuitem">
                    <span className="dropdown__icon">
                      <Icon name="Layers" size={17} />
                    </span>
                    <span>
                      <span className="dropdown__item-title">All Services</span>
                      <span className="dropdown__item-desc">View everything we offer.</span>
                    </span>
                  </Link>
                </div>
              </div>
            ) : (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) => `nav__link ${isActive ? 'is-active' : ''}`}
              >
                {link.label}
              </NavLink>
            )
          )}
        </nav>

        <div className="header__actions">
          <Link to="/contact" className="btn btn--primary">
            Get Started
            <Icon name="ArrowRight" size={16} strokeWidth={2.2} />
          </Link>
          <button
            className="menu-toggle"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
          >
            <Icon name={mobileOpen ? 'X' : 'Menu'} size={20} strokeWidth={2.2} />
          </button>
        </div>
      </div>

      <div className={`mobile-menu ${mobileOpen ? 'is-open' : ''}`}>
        {navLinks.map((link) =>
          link.dropdown ? (
            <div key={link.to}>
              <NavLink
                to="/services"
                className={({ isActive }) =>
                  `mobile-menu__link ${isActive ? 'is-active' : ''}`
                }
              >
                Services
              </NavLink>
              <span className="mobile-menu__group-title">Service Pages</span>
              {serviceLinks.map((s) => (
                <Link key={s.to} to={s.to} className="mobile-menu__sub">
                  {s.label}
                </Link>
              ))}
            </div>
          ) : (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              className={({ isActive }) => `mobile-menu__link ${isActive ? 'is-active' : ''}`}
            >
              {link.label}
            </NavLink>
          )
        )}
        <div className="mobile-menu__cta">
          <Link to="/contact" className="btn btn--primary btn--block btn--lg">
            Get Started
          </Link>
        </div>
      </div>
    </header>
  )
}