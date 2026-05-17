import React, { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

const css = `
.footer {
  position: relative;
  background: var(--black);
  border-top: 1px solid rgba(255, 215, 0, 0.06);
  padding: var(--space-xl) var(--space-md) var(--space-lg);
  overflow: hidden;
}

.footer__container {
  max-width: 1200px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: 2rem;
}

.footer__logo img {
  height: 40px;
  object-fit: contain;
  margin-bottom: 1rem;
  opacity: 0.8;
}

.footer__desc {
  font-size: var(--text-sm);
  color: var(--gray);
  max-width: 500px;
  line-height: 1.8;
}

.footer__links {
  display: flex;
  gap: 2rem;
  flex-wrap: wrap;
  justify-content: center;
  margin-top: 1rem;
}

.footer__link {
  font-family: var(--font-heading);
  font-size: var(--text-xs);
  text-transform: uppercase;
  letter-spacing: 0.15em;
  color: var(--gray);
  transition: color 0.3s;
}

.footer__link:hover {
  color: var(--gold);
}

.footer__divider {
  width: 60px;
  height: 1px;
  background: linear-gradient(90deg, transparent, var(--gold-dark), transparent);
  margin: 1rem 0;
}

.footer__copy {
  font-size: var(--text-xs);
  color: rgba(136, 136, 136, 0.5);
  padding-bottom: 80px; /* Space for mobile CTA */
}

.footer__copy a {
  color: var(--gold-dark);
  text-decoration: none;
  transition: color 0.3s;
}

.footer__copy a:hover {
  color: var(--gold);
}

@media (min-width: 769px) {
  .footer__copy {
    padding-bottom: 0;
  }
}
`

export default function Footer() {
  useEffect(() => {
    const style = document.createElement('style')
    style.textContent = css
    document.head.appendChild(style)
    return () => style.remove()
  }, [])

  return (
    <footer className="footer">
      <div className="footer__container">
        <a href="#" className="footer__logo">
          <img src="https://markindogroup.com/assets/home/img/stein-logo.png" alt="Stein Guard" />
        </a>

        <p className="footer__desc">
          Stein Guard Indonesia adalah penyedia jasa layanan salon mobil, Coating,
          Nano Ceramic Coating STEIN dan PPF untuk Indonesia.
        </p>

        <div className="footer__links">
          <a href="#ppf" className="footer__link">PPF</a>
          <a href="#pricing" className="footer__link">Pricing</a>
          <a href="#trust" className="footer__link">Who Trust Us</a>
          <a href="#locations" className="footer__link">Lokasi</a>
          <a href="#onguard" className="footer__link">OnGuard</a>
          <a href="https://www.instagram.com/steinppf.indonesia/?hl=en" target="_blank" rel="noopener noreferrer" className="footer__link">Instagram</a>
        </div>

        <div className="footer__divider" />

        <div className="footer__copy">
          Stein Guard &#169; 2023 by{' '}
          <a href="https://markindogroup.com" target="_blank" rel="noopener noreferrer">
            Markindo Group
          </a>
          . All rights reserved.
        </div>
      </div>
    </footer>
  )
}
