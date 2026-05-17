import React, { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

const css = `
.vehicles {
  position: relative;
  background: var(--black);
  padding: var(--space-xl) 0;
  overflow: hidden;
}

.vehicles__header {
  text-align: center;
  padding: 0 var(--space-md);
  margin-bottom: 2rem;
}

.vehicles__label {
  font-family: var(--font-heading);
  font-size: var(--text-xs);
  text-transform: uppercase;
  letter-spacing: 0.3em;
  color: var(--gold);
  margin-bottom: 1rem;
  opacity: 0;
}

.vehicles__title {
  font-family: var(--font-heading);
  font-size: var(--text-3xl);
  font-weight: 700;
  color: var(--white);
  opacity: 0;
}

/* ── Category block ── */
.vehicles__category {
  margin-bottom: 3rem;
}

.vehicles__cat-header {
  text-align: center;
  margin-bottom: 1.5rem;
  padding: 0 var(--space-md);
}

.vehicles__cat-name {
  font-family: var(--font-heading);
  font-size: var(--text-xl);
  font-weight: 700;
  color: var(--gold);
}

.vehicles__cat-sub {
  font-size: var(--text-sm);
  color: var(--gray);
  margin-top: 0.25rem;
}

/* ── Horizontal scroll track (same style as Public Figures) ── */
.vehicles__track-wrapper {
  position: relative;
  overflow: hidden;
}

.vehicles__track {
  display: flex;
  gap: 1.5rem;
  padding: 1.5rem 3rem;
  width: max-content;
}

.vehicles__card {
  flex-shrink: 0;
  width: 260px;
  background: rgba(255,255,255,0.03);
  border: 1px solid rgba(255,215,0,0.08);
  border-radius: var(--radius-lg);
  padding: 0.6rem;
  transition: all 0.5s var(--ease-out-expo);
  cursor: pointer;
}

.vehicles__card:nth-child(odd) {
  transform: rotate(-1.5deg);
}

.vehicles__card:nth-child(even) {
  transform: rotate(1.5deg);
}

.vehicles__card:hover {
  transform: rotate(0deg) translateY(-10px) scale(1.04) !important;
  border-color: rgba(255,215,0,0.3);
  box-shadow: 0 20px 60px rgba(0,0,0,0.5), 0 0 30px rgba(255,215,0,0.06);
  z-index: 2;
}

.vehicles__card-img {
  width: 100%;
  height: 180px;
  object-fit: cover;
  border-radius: var(--radius-md);
  display: block;
  transition: transform 0.5s var(--ease-out-expo);
}

.vehicles__card:hover .vehicles__card-img {
  transform: scale(1.05);
}

/* ── Image modal ── */
.vehicles__modal {
  position: fixed;
  inset: 0;
  z-index: 2000;
  background: rgba(0,0,0,0.95);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 2rem;
  opacity: 0;
  visibility: hidden;
  transition: all 0.4s;
  cursor: zoom-out;
}
.vehicles__modal.open { opacity: 1; visibility: visible; }

.vehicles__modal img {
  max-width: 90vw;
  max-height: 85vh;
  object-fit: contain;
  border-radius: var(--radius-lg);
  border: 1px solid rgba(255,215,0,0.2);
  box-shadow: 0 20px 80px rgba(0,0,0,0.6);
}

.vehicles__modal-close {
  position: absolute;
  top: 1.5rem;
  right: 2rem;
  font-size: 2rem;
  color: var(--white);
  background: none;
  border: none;
  cursor: pointer;
}

@media (max-width: 768px) {
  .vehicles__card { width: 200px; }
  .vehicles__card-img { height: 140px; }
  .vehicles__track { padding: 1rem 1.5rem; gap: 1rem; }
}
`

const CATEGORIES = [
  {
    name: 'Daily Cars',
    sub: 'Sedan • Hatchback • Compact',
    images: [
      'https://steinppf.com/assets/img/ASET WEB/Daily Car/BYD Dolphin.webp',
      'https://steinppf.com/assets/img/ASET WEB/Daily Car/IONIQ 5.webp',
      'https://steinppf.com/assets/img/ASET WEB/Daily Car/omoda.webp',
      'https://steinppf.com/assets/img/ASET WEB/Daily Car/wuling Bingou.webp',
    ],
  },
  {
    name: 'Family Cars',
    sub: 'MPV • Minivan • Wagon',
    images: [
      'https://steinppf.com/assets/img/ASET WEB/Family Cars/Alphard.webp',
      'https://steinppf.com/assets/img/ASET WEB/Family Cars/M6.webp',
      'https://steinppf.com/assets/img/ASET WEB/Family Cars/SERENA.webp',
      'https://steinppf.com/assets/img/ASET WEB/Family Cars/VOXY.webp',
      'https://steinppf.com/assets/img/ASET WEB/Family Cars/ZENIX.webp',
    ],
  },
  {
    name: 'SUV Cars',
    sub: 'Crossover • Full-Size • Luxury',
    images: [
      'https://steinppf.com/assets/img/ASET WEB/SUV Cars/FORTUNER.webp',
      'https://steinppf.com/assets/img/ASET WEB/SUV Cars/J6.webp',
      'https://steinppf.com/assets/img/ASET WEB/SUV Cars/MAZDA CX.webp',
      'https://steinppf.com/assets/img/ASET WEB/SUV Cars/MG HS.webp',
      'https://steinppf.com/assets/img/ASET WEB/SUV Cars/PAJERO-1.webp',
    ],
  },
]

export default function Vehicles() {
  const sectionRef = useRef(null)
  const trackRefs = useRef([])
  const [modalImg, setModalImg] = useState(null)

  useEffect(() => {
    const style = document.createElement('style')
    style.textContent = css
    document.head.appendChild(style)

    const ctx = gsap.context(() => {
      gsap.to('.vehicles__label', {
        opacity: 1,
        scrollTrigger: { trigger: '.vehicles__label', start: 'top 85%', toggleActions: 'play none none reverse' },
        duration: 1,
      })
      gsap.to('.vehicles__title', {
        opacity: 1,
        scrollTrigger: { trigger: '.vehicles__title', start: 'top 85%', toggleActions: 'play none none reverse' },
        duration: 1,
        delay: 0.2,
      })

      /* Horizontal drag-scroll per category track */
      trackRefs.current.forEach((track) => {
        if (!track) return
        const scrollW = track.scrollWidth - track.parentElement.offsetWidth
        if (scrollW <= 0) return

        gsap.to(track, {
          x: -scrollW,
          ease: 'none',
          scrollTrigger: {
            trigger: track.parentElement,
            start: 'top 70%',
            end: `+=${scrollW}`,
            scrub: 1,
            invalidateOnRefresh: true,
          },
        })
      })
    }, sectionRef)

    return () => { style.remove(); ctx.revert() }
  }, [])

  return (
    <section ref={sectionRef} className="vehicles" id="vehicles">
      <div className="vehicles__header">
        <div className="vehicles__label">Vehicle Categories</div>
        <h2 className="vehicles__title">Protected by SteinPPF</h2>
      </div>

      {CATEGORIES.map((cat, ci) => (
        <div key={ci} className="vehicles__category">
          <div className="vehicles__cat-header">
            <div className="vehicles__cat-name">{cat.name}</div>
            <div className="vehicles__cat-sub">{cat.sub}</div>
          </div>

          <div className="vehicles__track-wrapper">
            <div
              className="vehicles__track"
              ref={el => { trackRefs.current[ci] = el }}
            >
              {cat.images.map((src, i) => (
                <div
                  key={i}
                  className="vehicles__card"
                  onClick={() => setModalImg(src)}
                >
                  <img
                    className="vehicles__card-img"
                    src={src}
                    alt={`${cat.name} ${i + 1}`}
                    loading="lazy"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      ))}

      {/* Lightbox Modal */}
      <div className={`vehicles__modal ${modalImg ? 'open' : ''}`} onClick={() => setModalImg(null)}>
        <button className="vehicles__modal-close" onClick={() => setModalImg(null)}>✕</button>
        {modalImg && <img src={modalImg} alt="Full view" />}
      </div>
    </section>
  )
}
