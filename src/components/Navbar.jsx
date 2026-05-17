import React, { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

const css = `
.navbar {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  z-index: 1000;
  padding: 1rem 2rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  transition: background 0.4s, padding 0.4s, backdrop-filter 0.4s;
}

.navbar.scrolled {
  background: rgba(10, 10, 10, 0.85);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  padding: 0.6rem 2rem;
  border-bottom: 1px solid rgba(255, 215, 0, 0.08);
}

.navbar__logo img {
  height: 36px;
  object-fit: contain;
  transition: height 0.3s;
}

.navbar.scrolled .navbar__logo img {
  height: 28px;
}

.navbar__links {
  display: flex;
  gap: 2rem;
  align-items: center;
}

.navbar__link {
  font-family: var(--font-heading);
  font-size: 0.75rem;
  font-weight: 500;
  text-transform: uppercase;
  letter-spacing: 0.15em;
  color: rgba(245, 245, 245, 0.6);
  transition: color 0.3s;
  position: relative;
}

.navbar__link::after {
  content: '';
  position: absolute;
  bottom: -4px;
  left: 0;
  width: 0;
  height: 1px;
  background: var(--gold);
  transition: width 0.4s var(--ease-out-expo);
}

.navbar__link:hover {
  color: var(--gold);
}

.navbar__link:hover::after {
  width: 100%;
}

.navbar__cta {
  padding: 0.5rem 1.5rem;
  font-family: var(--font-heading);
  font-size: 0.7rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.15em;
  color: var(--black);
  background: var(--gold);
  border-radius: 999px;
  transition: all 0.3s var(--ease-out-expo);
}

.navbar__cta:hover {
  background: var(--gold-light);
  transform: scale(1.05);
  box-shadow: 0 0 30px rgba(255, 215, 0, 0.3);
}

.navbar__toggle {
  display: none;
  flex-direction: column;
  gap: 5px;
  padding: 8px;
}

.navbar__toggle span {
  display: block;
  width: 24px;
  height: 2px;
  background: var(--gold);
  transition: all 0.3s;
}

.navbar__toggle.open span:nth-child(1) {
  transform: translateY(7px) rotate(45deg);
}
.navbar__toggle.open span:nth-child(2) {
  opacity: 0;
}
.navbar__toggle.open span:nth-child(3) {
  transform: translateY(-7px) rotate(-45deg);
}

.navbar__mobile {
  display: none;
}

@media (max-width: 768px) {
  .navbar__links {
    display: none;
  }
  .navbar__toggle {
    display: flex;
  }
  .navbar__mobile {
    display: flex;
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100vh;
    background: rgba(10, 10, 10, 0.97);
    backdrop-filter: blur(30px);
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 2rem;
    z-index: 999;
    opacity: 0;
    visibility: hidden;
    transition: all 0.5s var(--ease-out-expo);
  }
  .navbar__mobile.open {
    opacity: 1;
    visibility: visible;
  }
  .navbar__mobile a {
    font-family: var(--font-heading);
    font-size: 1.5rem;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.1em;
    color: var(--white);
    transition: color 0.3s;
  }
  .navbar__mobile a:hover {
    color: var(--gold);
  }
}
`

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const navRef = useRef(null)

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 80)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    // Add styles
    const style = document.createElement('style')
    style.textContent = css
    document.head.appendChild(style)
    return () => style.remove()
  }, [])

  const scrollTo = (id) => {
    setMobileOpen(false)
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <>
      <nav ref={navRef} className={`navbar ${scrolled ? 'scrolled' : ''}`}>
        <a href="#" className="navbar__logo magnetic">
          <img src="https://markindogroup.com/assets/home/img/stein-logo.png" alt="Stein PPF" />
        </a>

        <div className="navbar__links">
          <a className="navbar__link" onClick={() => scrollTo('ppf')} data-cursor="pointer">PPF</a>
          <a className="navbar__link" onClick={() => scrollTo('pricing')} data-cursor="pointer">Pricing</a>
          <a className="navbar__link" onClick={() => scrollTo('trust')} data-cursor="pointer">Who Trust Us</a>
          <a className="navbar__link" onClick={() => scrollTo('locations')} data-cursor="pointer">Lokasi</a>
          <a className="navbar__link" onClick={() => scrollTo('onguard')} data-cursor="pointer">OnGuard</a>
          <a href="https://blog.markindogroup.com/?utm_source=markindogroup.com%2Fstein-guard&utm_medium=NavBar&utm_campaign=Group+Link&utm_content=Automotive+News" target="_blank" rel="noopener noreferrer" className="navbar__link">News</a>
          <a className="navbar__cta magnetic" onClick={() => scrollTo('demo')} data-cursor="pointer">Book Demo</a>
        </div>

        <button
          className={`navbar__toggle ${mobileOpen ? 'open' : ''}`}
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          <span /><span /><span />
        </button>
      </nav>

      <div className={`navbar__mobile ${mobileOpen ? 'open' : ''}`}>
        <a onClick={() => scrollTo('ppf')}>PPF</a>
        <a onClick={() => scrollTo('pricing')}>Pricing</a>
        <a onClick={() => scrollTo('trust')}>Who Trust Us</a>
        <a onClick={() => scrollTo('locations')}>Lokasi</a>
        <a onClick={() => scrollTo('onguard')}>OnGuard</a>
        <a href="https://blog.markindogroup.com" target="_blank" rel="noopener noreferrer">News</a>
        <a className="btn-primary" onClick={() => scrollTo('demo')}>Book Demo</a>
      </div>
    </>
  )
}
