import { useEffect, useState } from 'react'
import { profile } from '../data/portfolio.js'
import { CloseIcon, MenuIcon } from './Icons.jsx'
import './Navbar.css'

// Each href matches the id of a section on the page.
const NAV_LINKS = [
  { href: '#about', label: 'About' },
  { href: '#skills', label: 'Skills' },
  { href: '#projects', label: 'Projects' },
  { href: '#contact', label: 'Contact' },
]

function Navbar() {
  // Whether the mobile menu is open. On wider screens the links are always visible.
  const [isOpen, setIsOpen] = useState(false)

  // While the menu is open, let the Escape key close it.
  useEffect(() => {
    if (!isOpen) return

    function handleKeyDown(event) {
      if (event.key === 'Escape') setIsOpen(false)
    }

    document.addEventListener('keydown', handleKeyDown)
    // Cleanup: remove the listener when the menu closes or the component unmounts.
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [isOpen])

  const closeMenu = () => setIsOpen(false)

  return (
    <header className="navbar">
      <nav className="container navbar__inner" aria-label="Main">
        <a href="#top" className="navbar__brand" onClick={closeMenu}>
          <span className="navbar__logo" aria-hidden="true">
            {profile.initials}
          </span>
          <span className="navbar__name">{profile.name}</span>
        </a>

        <button
          type="button"
          className="navbar__toggle"
          aria-expanded={isOpen}
          aria-controls="nav-menu"
          aria-label={isOpen ? 'Close menu' : 'Open menu'}
          onClick={() => setIsOpen((open) => !open)}
        >
          {isOpen ? <CloseIcon /> : <MenuIcon />}
        </button>

        <ul id="nav-menu" role="list" className={`navbar__links ${isOpen ? 'is-open' : ''}`}>
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a href={link.href} onClick={closeMenu}>
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}

export default Navbar
