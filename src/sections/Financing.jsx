import React, { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

const css = `
.financing {
  position: relative;
  background: var(--black);
  overflow: hidden;
}

.financing__promo {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: var(--space-xl) var(--space-md);
  position: relative;
}

.financing__bg {
  position: absolute;
  inset: 0;
  background: radial-gradient(ellipse at center, rgba(255,215,0,0.06) 0%, transparent 60%);
}

.financing__content {
  position: relative;
  z-index: 2;
  text-align: center;
  max-width: 800px;
}

.financing__label {
  font-family: var(--font-heading);
  font-size: var(--text-xs);
  text-transform: uppercase;
  letter-spacing: 0.3em;
  color: var(--gold);
  margin-bottom: 2rem;
  opacity: 0;
}

.financing__title {
  font-family: var(--font-heading);
  font-size: var(--text-2xl);
  font-weight: 600;
  color: var(--white);
  line-height: 1.4;
  margin-bottom: 1rem;
  opacity: 0;
}

.financing__zero {
  font-family: var(--font-heading);
  font-size: var(--text-hero);
  font-weight: 700;
  background: linear-gradient(135deg, #FFD700 0%, #FFE44D 30%, #FFFFFF 50%, #FFE44D 70%, #FFD700 100%);
  background-size: 200% auto;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  margin-bottom: 1rem;
  opacity: 0;
  animation: shimmer 3s ease-in-out infinite;
}

@keyframes shimmer {
  0% { background-position: 200% center; }
  100% { background-position: -200% center; }
}

.financing__subtitle {
  font-size: var(--text-lg);
  color: var(--white-dim);
  margin-bottom: 3rem;
  opacity: 0;
}

.financing__cta {
  opacity: 0;
}

.financing__glow {
  position: absolute;
  top: 50%;
  left: 50%;
  width: 400px;
  height: 400px;
  transform: translate(-50%, -50%);
  border-radius: 50%;
  background: radial-gradient(circle, rgba(255,215,0,0.1) 0%, transparent 60%);
  filter: blur(40px);
  pointer-events: none;
  animation: glowPulse 5s ease-in-out infinite;
}

@keyframes glowPulse {
  0%, 100% { opacity: 0.5; transform: translate(-50%, -50%) scale(1); }
  50% { opacity: 1; transform: translate(-50%, -50%) scale(1.2); }
}

/* ── Marksparrow iframe ── */
.financing__sparrow {
  padding: 0;
  background: #fff;
}

.financing__sparrow-banner {
  width: 100%;
  display: block;
}

.financing__sparrow-frame {
  width: 100%;
  min-height: 639px;
  border: none;
  display: block;
}
`

export default function Financing() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const style = document.createElement('style')
    style.textContent = css
    document.head.appendChild(style)

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: '.financing__promo',
          start: 'top 60%',
          toggleActions: 'play none none reverse',
        }
      })

      tl.to('.financing__label', { opacity: 1, duration: 0.8 })
        .to('.financing__title', { opacity: 1, y: 0, duration: 0.8 }, '-=0.4')
        .to('.financing__zero', { opacity: 1, scale: 1, duration: 1.2, ease: 'power3.out' }, '-=0.4')
        .to('.financing__subtitle', { opacity: 1, duration: 0.8 }, '-=0.6')
    }, sectionRef)

    return () => { style.remove(); ctx.revert() }
  }, [])

  /* Pass UTM params to sparrow iframe */
  const sparrowUrl = React.useMemo(() => {
    const params = new URLSearchParams(window.location.search)
    const qs = params.toString()
    return 'https://marksparrow.markindogroup.com/' + (qs ? '?' + qs : '')
  }, [])

  return (
    <section ref={sectionRef} className="financing" id="financing">
      {/* 0% Promo */}
      <div className="financing__promo">
        <div className="financing__bg" />
        <div className="financing__glow" />
        <div className="financing__content">
          <div className="financing__label">Promo Financing</div>
          <h2 className="financing__title" style={{ transform: 'translateY(20px)' }}>
            NIKMATI CICILAN
          </h2>
          <div className="financing__zero" style={{ transform: 'scale(0.8)' }}>0%</div>
          <p className="financing__subtitle">UNTUK SEMUA KARTU KREDIT</p>
        </div>
      </div>

      {/* Marksparrow Calculator iFrame */}
      <div className="financing__sparrow" id="sparrow">
        <iframe
          className="financing__sparrow-frame"
          src={sparrowUrl}
          title="Marksparrow Price Calculator"
          allowTransparency="true"
          loading="lazy"
        />
      </div>
    </section>
  )
}
