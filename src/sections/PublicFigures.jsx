import React, { useEffect, useRef, useState, useCallback } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

const css = `
.trust-section {
  padding: var(--space-xl) var(--space-md);
  background: var(--black);
  overflow: hidden;
}

.trust__header {
  text-align: center;
  margin-bottom: 4rem;
}

.trust__label {
  font-family: var(--font-heading);
  font-size: var(--text-xs);
  text-transform: uppercase;
  letter-spacing: 0.3em;
  color: var(--gold);
  margin-bottom: 1rem;
  opacity: 0;
}

.trust__title {
  font-family: var(--font-heading);
  font-size: var(--text-3xl);
  font-weight: 700;
  color: var(--white);
  opacity: 0;
}

.trust__rows {
  max-width: 1100px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 4rem;
}

.trust__row {
  display: flex;
  align-items: center;
  gap: 3rem;
  opacity: 0;
  transform: translateY(30px);
}

.trust__row--reverse { flex-direction: row-reverse; }

.trust__row-video {
  flex: 1.2;
  position: relative;
  border-radius: var(--radius-lg);
  overflow: hidden;
  border: 1px solid rgba(255,215,0,0.1);
  box-shadow: 0 10px 40px rgba(0,0,0,0.4);
}

.trust__row-video iframe {
  width: 100%;
  aspect-ratio: 16/9;
  display: block;
  border: none;
}

.trust__row-video::before {
  content: '';
  position: absolute;
  inset: -1px;
  border-radius: var(--radius-lg);
  padding: 1px;
  background: linear-gradient(135deg, rgba(255,215,0,0.25), transparent 60%);
  -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
  -webkit-mask-composite: xor;
  mask-composite: exclude;
  pointer-events: none;
  z-index: 1;
}

.trust__row-info { flex: 1; }

.trust__row-tag {
  display: inline-block;
  padding: 0.3rem 0.9rem;
  font-family: var(--font-heading);
  font-size: 0.6rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.15em;
  color: var(--gold);
  border: 1px solid rgba(255,215,0,0.2);
  border-radius: var(--radius-full);
  margin-bottom: 1rem;
}

.trust__row-title {
  font-family: var(--font-heading);
  font-size: var(--text-2xl);
  font-weight: 700;
  color: var(--white);
  margin-bottom: 0.75rem;
  line-height: 1.2;
}

.trust__row-desc {
  font-size: var(--text-base);
  color: var(--gray);
  line-height: 1.7;
}

.trust__row-accent {
  width: 40px;
  height: 2px;
  background: var(--gold);
  margin-top: 1.5rem;
}

/* ══════════════════════════════════
   PUBLIC FIGURES — shared
   ══════════════════════════════════ */
.public-figures {
  background: var(--black);
}

.public-figures__header {
  text-align: center;
  padding: var(--space-xl) var(--space-md) 4rem;
}

.public-figures__label {
  font-family: var(--font-heading);
  font-size: var(--text-xs);
  text-transform: uppercase;
  letter-spacing: 0.3em;
  color: var(--gold);
  margin-bottom: 1rem;
  opacity: 0;
}

.public-figures__title {
  font-family: var(--font-heading);
  font-size: var(--text-3xl);
  font-weight: 700;
  color: var(--white);
  opacity: 0;
}

.polaroid {
  flex-shrink: 0;
  width: 280px;
  background: rgba(255,255,255,0.03);
  border: 1px solid rgba(255,215,0,0.08);
  border-radius: var(--radius-lg);
  padding: 0.75rem;
  cursor: pointer;
  transition: border-color 0.4s, box-shadow 0.4s, transform 0.4s;
}

.polaroid:nth-child(odd)  { transform: rotate(-2deg); }
.polaroid:nth-child(even) { transform: rotate(2deg); }

.polaroid:hover {
  border-color: rgba(255,215,0,0.3);
  box-shadow: 0 20px 60px rgba(0,0,0,0.5), 0 0 40px rgba(255,215,0,0.06);
  transform: rotate(0deg) translateY(-10px) scale(1.03) !important;
}

.polaroid__img {
  width: 100%;
  height: 320px;
  object-fit: cover;
  border-radius: var(--radius-md);
  display: block;
  pointer-events: none;
}

.polaroid__name {
  font-family: var(--font-heading);
  font-size: var(--text-sm);
  font-weight: 600;
  color: var(--white);
  text-align: center;
  padding: 1rem 0 0.5rem;
}

/* ══════════════════════════════════
   DESKTOP — pinned horizontal scroll
   ══════════════════════════════════ */
.pf-desktop { display: block; }

.pf-desktop__pin-wrap { position: relative; }

.pf-desktop__sticky {
  position: sticky;
  top: 0;
  height: 100vh;
  overflow: hidden;
  display: flex;
  align-items: center;
}

.pf-desktop__track {
  display: flex;
  gap: 2rem;
  padding: 0 4rem;
  will-change: transform;
}

/* ══════════════════════════════════
   MOBILE — circular carousel
   ══════════════════════════════════ */
.pf-mobile {
  display: none;
  flex-direction: column;
  align-items: center;
  padding: 1rem 0 3rem;
  user-select: none;
  -webkit-user-select: none;
}

.pf-mobile__stage {
  position: relative;
  width: 100%;
  height: 280px;
  overflow: hidden;
}

.pf-mobile__item {
  position: absolute;
  top: 50%;
  left: 50%;
  width: 200px;
  height: 200px;
  overflow: hidden;
  cursor: pointer;
  will-change: transform, opacity;
  transition:
    transform 0.55s cubic-bezier(0.34, 1.36, 0.64, 1),
    opacity 0.45s ease;
}

.pf-mobile__item[data-pos="0"] {
  transform: translate(-50%, -50%) scale(1);
  opacity: 1;
  z-index: 3;
}

.pf-mobile__item[data-pos="-1"] {
  transform: translate(calc(-50% - 148px), -50%) scale(0.68);
  opacity: 0.55;
  z-index: 2;
}

.pf-mobile__item[data-pos="1"] {
  transform: translate(calc(-50% + 148px), -50%) scale(0.68);
  opacity: 0.55;
  z-index: 2;
}

.pf-mobile__item[data-pos="-2"],
.pf-mobile__item[data-pos="2"] {
  transform: translate(-50%, -50%) scale(0.4);
  opacity: 0;
  z-index: 1;
}

.pf-mobile__item[data-pos="hidden"] {
  opacity: 0;
  z-index: 0;
  pointer-events: none;
}

.pf-mobile__item img {
  width: 100%;
  height: 100%;
  object-fit: contain;
  display: block;
  pointer-events: none;
}

.pf-mobile__overlay {
  position: absolute;
  inset: 0;
  border-radius: 50%;
  background: linear-gradient(180deg, transparent 40%, rgba(0,0,0,0.75) 100%);
  display: flex;
  align-items: flex-end;
  justify-content: center;
  padding-bottom: 1.2rem;
  opacity: 0;
  transition: opacity 0.4s;
}

.pf-mobile__item[data-pos="0"] .pf-mobile__overlay { opacity: 1; }

.pf-mobile__overlay span {
  font-family: var(--font-heading);
  font-size: 0.7rem;
  font-weight: 700;
  color: var(--white);
  text-align: center;
  letter-spacing: 0.05em;
  padding: 0 0.5rem;
}

.pf-mobile__info {
  text-align: center;
  margin-top: 1.5rem;
  min-height: 80px;
}

.pf-mobile__name {
  font-family: var(--font-heading);
  font-size: var(--text-lg);
  font-weight: 700;
  color: var(--white);
  margin-bottom: 1rem;
}

.pf-mobile__dots {
  display: flex;
  gap: 6px;
  justify-content: center;
  margin-bottom: 1rem;
}

.pf-mobile__dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: rgba(255,215,0,0.2);
  transition: all 0.3s;
  cursor: pointer;
}

.pf-mobile__dot.active {
  width: 20px;
  border-radius: 3px;
  background: var(--gold);
}

.pf-mobile__arrows {
  display: flex;
  gap: 1rem;
  justify-content: center;
  margin-top: 0.5rem;
}

.pf-mobile__arrow {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  border: 1px solid rgba(255,215,0,0.25);
  background: rgba(255,215,0,0.05);
  color: var(--gold);
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  font-size: 1rem;
  transition: all 0.25s;
  -webkit-tap-highlight-color: transparent;
}

.pf-mobile__arrow:active {
  background: rgba(255,215,0,0.15);
  border-color: var(--gold);
}

/* ══════════════════════════════════
   MODAL
   ══════════════════════════════════ */
.fig-modal-backdrop {
  position: fixed;
  inset: 0;
  background: rgba(0,0,0,0.85);
  backdrop-filter: blur(6px);
  -webkit-backdrop-filter: blur(6px);
  z-index: 1000;
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0;
  pointer-events: none;
  transition: opacity 0.35s ease;
}

.fig-modal-backdrop.open {
  opacity: 1;
  pointer-events: all;
}

.fig-modal {
  background: #111;
  border: 1px solid rgba(255,215,0,0.15);
  border-radius: var(--radius-xl, 20px);
  width: min(420px, 90vw);
  overflow: hidden;
  transform: scale(0.88) translateY(20px);
  transition: transform 0.4s cubic-bezier(0.34,1.36,0.64,1);
  position: relative;
}

.fig-modal-backdrop.open .fig-modal {
  transform: scale(1) translateY(0);
}

.fig-modal__img {
  width: 100%;
  aspect-ratio: 3/4;
  object-fit: cover;
  display: block;
}

.fig-modal__body { padding: 1.5rem; }

.fig-modal__name {
  font-family: var(--font-heading);
  font-size: var(--text-xl);
  font-weight: 700;
  color: var(--white);
  margin-bottom: 0.25rem;
}

.fig-modal__tag {
  font-size: var(--text-xs);
  color: var(--gold);
  letter-spacing: 0.15em;
  text-transform: uppercase;
}

.fig-modal__close {
  position: absolute;
  top: 0.75rem;
  right: 0.75rem;
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background: rgba(0,0,0,0.6);
  border: 1px solid rgba(255,255,255,0.1);
  color: var(--white);
  font-size: 1rem;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: background 0.2s;
  z-index: 2;
  line-height: 1;
}

.fig-modal__close:hover { background: rgba(255,215,0,0.2); }

/* ══════════════════════════════════
   BREAKPOINT SWITCH
   ══════════════════════════════════ */
@media (max-width: 768px) {
  .trust__row,
  .trust__row--reverse {
    flex-direction: column;
    gap: 1.5rem;
  }
  .trust__row-info { text-align: center; }
  .trust__row-accent { margin: 1.5rem auto 0; }

  .pf-desktop { display: none; }
  .pf-mobile  { display: flex; }
}
`

const TRUST_ITEMS = [
  {
    tag: 'Motorsport',
    title: 'Porsche Club Track Day',
    desc: 'Official PPF partner for Porsche Club Indonesia track events. Protecting high-performance machines at their limit.',
    videoId: 'suyoHeGwK24',
    reverse: false,
  },
  {
    tag: 'Marine',
    title: 'Yacht Owners Indonesia',
    desc: 'Protecting luxury yachts with marine-grade film protection. From ocean salt to intense UV — total defense.',
    videoId: 'qOUmGMnrnec',
    reverse: false,
  },
  {
    tag: 'Aviation',
    title: 'Private Helicopter',
    desc: 'Bell 429 GlobalRanger Nano Ceramic Coating protection. Sky-high standards for sky-high machines.',
    videoId: 'rnXygD7nsV8',
    reverse: true,
  },
  {
    tag: 'Track Day',
    title: 'GASCAR Club for Track Day',
    desc: 'Arranged a fun Track day at E-Prix Circuit Jakarta. Adrenaline-fueled, protection-certified.',
    videoId: 'S9xlKIWk3ok',
    reverse: true,
  },
]

const FIGURES = [
  { name: 'Uya Kuya', img: 'https://markindogroup.com/assets/home/img/uya.webp' },
  { name: 'Nita Vior', img: 'https://steinppf.co.id/assets/home/img/vior.webp' },
  { name: 'Richard', img: 'https://markindogroup.com/assets/home/img/richard.webp' },
  { name: 'Saiih Halilintar', img: 'https://markindogroup.com/assets/home/img/saiih.webp' },
  { name: 'Rezky Aditya', img: 'https://markindogroup.com/assets/home/img/rezky.webp' },
  { name: 'Dara Arafah', img: 'https://markindogroup.com/assets/home/img/dara.webp' },
]

function PolaroidCard({ fig, onClick }) {
  return (
    <div
      className="polaroid"
      onClick={() => onClick(fig)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => e.key === 'Enter' && onClick(fig)}
    >
      <img className="polaroid__img" src={fig.img} alt={fig.name} loading="lazy" />
      <div className="polaroid__name">{fig.name}</div>
    </div>
  )
}

export default function PublicFigures() {
  const sectionRef = useRef(null)
  const desktopTrackRef = useRef(null)
  const pinWrapRef = useRef(null)
  const touchStartX = useRef(0)
  const touchStartY = useRef(0)

  const [modal, setModal] = useState(null)
  const [activeIdx, setActiveIdx] = useState(0)
  const [isAnimating, setIsAnimating] = useState(false)

  const total = FIGURES.length

  const go = useCallback((nextIdx) => {
    if (isAnimating) return
    setIsAnimating(true)
    setActiveIdx((nextIdx + total) % total)
    setTimeout(() => setIsAnimating(false), 550)
  }, [isAnimating, total])

  function getPos(i) {
    let rel = i - activeIdx
    if (rel > Math.floor(total / 2)) rel -= total
    if (rel < -Math.floor(total / 2)) rel += total
    if (Math.abs(rel) > 2) return 'hidden'
    return String(rel)
  }

  // Close modal on Escape
  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') setModal(null) }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  useEffect(() => {
    const style = document.createElement('style')
    style.textContent = css
    document.head.appendChild(style)

    gsap.registerPlugin(ScrollTrigger)

    const ctx = gsap.context(() => {
      gsap.to('.trust__label', {
        opacity: 1,
        scrollTrigger: { trigger: '.trust__label', start: 'top 85%', toggleActions: 'play none none reverse' },
        duration: 1,
      })
      gsap.to('.trust__title', {
        opacity: 1,
        scrollTrigger: { trigger: '.trust__title', start: 'top 85%', toggleActions: 'play none none reverse' },
        duration: 1, delay: 0.2,
      })
      gsap.utils.toArray('.trust__row').forEach((el, i) => {
        gsap.to(el, {
          opacity: 1, y: 0,
          scrollTrigger: { trigger: el, start: 'top 85%', toggleActions: 'play none none reverse' },
          duration: 1, delay: i * 0.1, ease: 'power3.out',
        })
      })
      gsap.to('.public-figures__label', {
        opacity: 1,
        scrollTrigger: { trigger: '.public-figures__label', start: 'top 85%', toggleActions: 'play none none reverse' },
        duration: 1,
      })
      gsap.to('.public-figures__title', {
        opacity: 1,
        scrollTrigger: { trigger: '.public-figures__title', start: 'top 85%', toggleActions: 'play none none reverse' },
        duration: 1, delay: 0.2,
      })

      // Desktop only: pinned horizontal scroll
      const isDesktop = window.innerWidth > 768
      if (isDesktop && desktopTrackRef.current && pinWrapRef.current) {
        const track = desktopTrackRef.current
        gsap.to(track, {
          x: () => -(track.scrollWidth - track.parentElement.offsetWidth),
          ease: 'none',
          scrollTrigger: {
            trigger: pinWrapRef.current,
            start: 'top top',
            end: () => `+=${track.scrollWidth - track.parentElement.offsetWidth}`,
            scrub: 1,
            pin: true,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        })
      }
    }, sectionRef)

    return () => { style.remove(); ctx.revert() }
  }, [])

  return (
    <div ref={sectionRef} id="trust">

      {/* ═══ Trust Section ═══ */}
      <section className="trust-section">
        <div className="trust__header">
          <div className="trust__label">Trusted By The Best</div>
          <h2 className="trust__title">Who Trust Us</h2>
        </div>
        <div className="trust__rows">
          {TRUST_ITEMS.map((item, i) => (
            <div key={i} className={`trust__row${item.reverse ? ' trust__row--reverse' : ''}`}>
              <div className="trust__row-video">
                <iframe
                  src={`https://www.youtube.com/embed/${item.videoId}?autoplay=1&mute=1&loop=1&playlist=${item.videoId}&controls=1&rel=0&modestbranding=1&playsinline=1`}
                  title={item.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  loading="lazy"
                />
              </div>
              <div className="trust__row-info">
                <div className="trust__row-tag">{item.tag}</div>
                <h3 className="trust__row-title">{item.title}</h3>
                <p className="trust__row-desc">{item.desc}</p>
                <div className="trust__row-accent" />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ═══ Public Figures ═══ */}
      <section className="public-figures">
        <div className="public-figures__header">
          <div className="public-figures__label">Celebrity Endorsements</div>
          <h2 className="public-figures__title">PUBLIC FIGURES</h2>
        </div>

        {/* DESKTOP: GSAP pinned horizontal scroll */}
        <div className="pf-desktop">
          <div className="pf-desktop__pin-wrap" ref={pinWrapRef}>
            <div className="pf-desktop__sticky">
              <div className="pf-desktop__track" ref={desktopTrackRef}>
                {FIGURES.map((fig, i) => (
                  <PolaroidCard key={i} fig={fig} onClick={setModal} />
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* MOBILE: circular carousel — zero GSAP */}
        <div
          className="pf-mobile"
          onTouchStart={(e) => {
            touchStartX.current = e.touches[0].clientX
            touchStartY.current = e.touches[0].clientY
          }}
          onTouchEnd={(e) => {
            const dx = touchStartX.current - e.changedTouches[0].clientX
            const dy = Math.abs(touchStartY.current - e.changedTouches[0].clientY)
            if (Math.abs(dx) > 40 && dy < 60) dx > 0 ? go(activeIdx + 1) : go(activeIdx - 1)
          }}
        >
          <div className="pf-mobile__stage">
            {FIGURES.map((fig, i) => {
              const pos = getPos(i)
              return (
                <div
                  key={i}
                  className="pf-mobile__item"
                  data-pos={pos}
                  onClick={() => pos === '0' ? setModal(fig) : go(i)}
                >
                  <img src={fig.img} alt={fig.name} loading="lazy" />
                  <div className="pf-mobile__overlay">
                    <span>{fig.name}</span>
                  </div>
                </div>
              )
            })}
          </div>

          <div className="pf-mobile__info">
            <div className="pf-mobile__name">{FIGURES[activeIdx].name}</div>
            <div className="pf-mobile__dots">
              {FIGURES.map((_, i) => (
                <div
                  key={i}
                  className={`pf-mobile__dot${i === activeIdx ? ' active' : ''}`}
                  onClick={() => go(i)}
                />
              ))}
            </div>
          </div>

          <div className="pf-mobile__arrows">
            <button className="pf-mobile__arrow" onClick={() => go(activeIdx - 1)}>‹</button>
            <button className="pf-mobile__arrow" onClick={() => go(activeIdx + 1)}>›</button>
          </div>
        </div>
      </section>

      {/* ═══ Modal ═══ */}
      <div
        className={`fig-modal-backdrop${modal ? ' open' : ''}`}
        onClick={(e) => e.target === e.currentTarget && setModal(null)}
      >
        {modal && (
          <div className="fig-modal">
            <button className="fig-modal__close" onClick={() => setModal(null)}>✕</button>
            <img className="fig-modal__img" src={modal.img} alt={modal.name} />
            <div className="fig-modal__body">
              <div className="fig-modal__name">{modal.name}</div>
              <div className="fig-modal__tag">Public Figure</div>
            </div>
          </div>
        )}
      </div>

    </div>
  )
}