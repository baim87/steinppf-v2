import React, { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

const css = `
.portfolio {
  position: relative;
  padding: var(--space-xl) var(--space-md);
  background: var(--black);
  display: flex;
  justify-content: center;
  overflow: hidden;
}

.portfolio__card {
  width: 100%;
  max-width: 500px;
  background: rgba(255,255,255,0.02);
  border: 1px solid rgba(255,215,0,0.1);
  border-radius: var(--radius-xl);
  overflow: hidden;
  opacity: 0;
  transform: translateY(40px);
}

/* ── Profile header ── */
.portfolio__profile {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 1.5rem;
}

.portfolio__avatar {
  width: 56px;
  height: 56px;
  border-radius: 50%;
  border: 2px solid var(--gold);
  object-fit: cover;
}

.portfolio__handle {
  display: flex;
  flex-direction: column;
}

.portfolio__name {
  font-family: var(--font-heading);
  font-size: var(--text-base);
  font-weight: 600;
  color: var(--white);
}

.portfolio__username {
  font-size: var(--text-sm);
  color: var(--gray);
}

/* ── Stats ── */
.portfolio__stats {
  display: flex;
  padding: 0 1.5rem 1.5rem;
  text-align: center;
}

.portfolio__stat {
  flex: 1;
}

.portfolio__stat-value {
  font-family: var(--font-heading);
  font-size: var(--text-lg);
  font-weight: 700;
  color: var(--white);
}

.portfolio__stat-label {
  font-size: var(--text-xs);
  color: var(--gray);
}

.portfolio__single {
  cursor: pointer;
  overflow: hidden;
}

.portfolio__single-img {
  width: 100%;
  display: block;
  transition: transform 0.5s var(--ease-out-expo);
}

.portfolio__single:hover .portfolio__single-img {
  transform: scale(1.03);
}

/* ── Grid ── */
.portfolio__grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 3px;
  padding: 0 3px;
}

.portfolio__item {
  position: relative;
  aspect-ratio: 1;
  overflow: hidden;
  cursor: pointer;
}

.portfolio__item img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.4s var(--ease-out-expo);
}

.portfolio__item:hover img {
  transform: scale(1.1);
}

.portfolio__item::after {
  content: '';
  position: absolute;
  inset: 0;
  background: rgba(0,0,0,0);
  transition: background 0.3s;
}

.portfolio__item:hover::after {
  background: rgba(255,215,0,0.08);
}

/* ── Load More ── */
.portfolio__cta {
  padding: 1.5rem;
  text-align: center;
}

.portfolio__load-more {
  display: inline-block;
  padding: 0.7rem 2rem;
  font-family: var(--font-heading);
  font-size: var(--text-sm);
  font-weight: 600;
  color: var(--black);
  background: var(--gold);
  border: none;
  border-radius: var(--radius-full);
  cursor: pointer;
  transition: all 0.3s var(--ease-out-expo);
  text-decoration: none;
}

.portfolio__load-more:hover {
  background: var(--gold-light);
  transform: translateY(-2px);
  box-shadow: 0 8px 24px var(--gold-glow);
}
`

/* Instagram grid images — these are individual post thumbnails from the original site */
const POSTS = [
  'https://markindogroup.com/assets/home/img/uya.webp',
  'https://markindogroup.com/assets/home/img/porsche2.webp',
  'https://markindogroup.com/assets/home/img/richard.webp',
  'https://markindogroup.com/assets/home/img/vior.webp',
  'https://markindogroup.com/assets/home/img/yatch2.webp',
  'https://markindogroup.com/assets/home/img/saiih.webp',
  'https://markindogroup.com/assets/home/img/rezky.webp',
  'https://markindogroup.com/assets/home/img/heli-thumb.jpg',
  'https://markindogroup.com/assets/home/img/dara.webp',
]

export default function Portfolio() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const style = document.createElement('style')
    style.textContent = css
    document.head.appendChild(style)

    const ctx = gsap.context(() => {
      gsap.to('.portfolio__card', {
        opacity: 1,
        y: 0,
        scrollTrigger: { trigger: '.portfolio__card', start: 'top 80%', toggleActions: 'play none none reverse' },
        duration: 1,
        ease: 'power3.out',
      })
    }, sectionRef)

    return () => { style.remove(); ctx.revert() }
  }, [])

  return (
    <section ref={sectionRef} className="portfolio" id="portfolio">
      <div className="portfolio__card">
        {/* Profile */}
        <div className="portfolio__profile">
          <img
            className="portfolio__avatar"
            src="https://steinppf.com/assets/img/instagram-mark.webp"
            alt="SteinPPF"
          />
          <div className="portfolio__handle">
            <span className="portfolio__name">PPF & Wrapping Mobil</span>
            <span className="portfolio__username">@steinppf.indonesia</span>
          </div>
        </div>

        {/* Stats */}
        <div className="portfolio__stats">
          <div className="portfolio__stat">
            <div className="portfolio__stat-value">2.2K</div>
            <div className="portfolio__stat-label">Posts</div>
          </div>
          <div className="portfolio__stat">
            <div className="portfolio__stat-value">18.9K</div>
            <div className="portfolio__stat-label">Followers</div>
          </div>
          <div className="portfolio__stat">
            <div className="portfolio__stat-value">22</div>
            <div className="portfolio__stat-label">Following</div>
          </div>
        </div>

        {/* Grid */}
        {/* <div className="portfolio__grid">
          {POSTS.map((src, i) => (
            <div
              key={i}
              className="portfolio__item"
              onClick={() => window.open('https://www.instagram.com/steinppf.indonesia/?hl=en', '_blank')}
            >
              <img src={src} alt="" loading="lazy" />
            </div>
          ))}
        </div> */}
        <div className="portfolio__single">
          <img
            className="portfolio__single-img"
            src="https://steinppf.co.id/assets/home/img/instagram.webp"
            alt="SteinPPF Instagram"
            onClick={() => window.open('https://www.instagram.com/steinppf.indonesia/?hl=en', '_blank')}
          />
        </div>

        {/* Load More */}
        <div className="portfolio__cta">
          <a
            className="portfolio__load-more"
            href="https://www.instagram.com/steinppf.indonesia/?hl=en"
            target="_blank"
            rel="noopener noreferrer"
          >
            Load More
          </a>
        </div>
      </div>
    </section>
  )
}
