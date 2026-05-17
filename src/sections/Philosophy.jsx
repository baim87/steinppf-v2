import React, { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

const css = `
.philosophy {
  position: relative;
  background: var(--black);
  overflow: hidden;
}

/* ── Text content section ── */
.philosophy__text-section {
  min-height: 100vh;
  display: flex;
  align-items: center;
  padding: var(--space-2xl) var(--space-md);
  position: relative;
}

.philosophy__bg-text {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  font-family: var(--font-heading);
  font-size: clamp(8rem, 20vw, 25rem);
  font-weight: 700;
  color: rgba(255, 215, 0, 0.03);
  white-space: nowrap;
  pointer-events: none;
  user-select: none;
}

.philosophy__content {
  max-width: 900px;
  margin: 0 auto;
  text-align: center;
  position: relative;
  z-index: 2;
}

.philosophy__label {
  display: inline-flex;
  align-items: center;
  gap: 0.75rem;
  font-family: var(--font-heading);
  font-size: var(--text-xs);
  text-transform: uppercase;
  letter-spacing: 0.3em;
  color: var(--gold);
  margin-bottom: 3rem;
  opacity: 0;
}

.philosophy__label::before,
.philosophy__label::after {
  content: '';
  width: 40px;
  height: 1px;
  background: var(--gold);
}

.philosophy__text {
  font-family: var(--font-body);
  font-size: var(--text-xl);
  font-weight: 300;
  line-height: 1.8;
  color: var(--white-dim);
  margin-bottom: 2rem;
  opacity: 0;
}

.philosophy__text strong {
  color: var(--gold);
  font-weight: 600;
}

.philosophy__highlight {
  font-family: var(--font-heading);
  font-size: var(--text-3xl);
  font-weight: 700;
  color: var(--gold);
  margin-top: 2rem;
  margin-bottom: 3rem;
  opacity: 0;
}

/* ── Video embed — simple centered like the original ── */
.philosophy__video {
  position: relative;
  max-width: 800px;
  margin: 0 auto;
  border-radius: var(--radius-lg);
  overflow: hidden;
  border: 1px solid rgba(255, 215, 0, 0.15);
  opacity: 0;
  transform: translateY(30px);
  box-shadow: 0 20px 60px rgba(0,0,0,0.4);
}

.philosophy__video iframe {
  width: 100%;
  aspect-ratio: 16/9;
  display: block;
  border: none;
}

.philosophy__video::before {
  content: '';
  position: absolute;
  inset: -1px;
  border-radius: var(--radius-lg);
  padding: 1px;
  background: linear-gradient(135deg, rgba(255, 215, 0, 0.3), transparent 60%);
  -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
  -webkit-mask-composite: xor;
  mask-composite: exclude;
  pointer-events: none;
  z-index: 2;
}

.philosophy__divider {
  width: 60px;
  height: 2px;
  background: linear-gradient(90deg, transparent, var(--gold), transparent);
  margin: 4rem auto 0;
  opacity: 0;
}
`

export default function Philosophy() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const style = document.createElement('style')
    style.textContent = css
    document.head.appendChild(style)

    const ctx = gsap.context(() => {
      gsap.to('.philosophy__label', {
        opacity: 1,
        scrollTrigger: { trigger: '.philosophy__label', start: 'top 85%', toggleActions: 'play none none reverse' },
        duration: 1,
      })

      gsap.utils.toArray('.philosophy__text').forEach((el, i) => {
        gsap.to(el, {
          opacity: 1,
          y: 0,
          scrollTrigger: { trigger: el, start: 'top 85%', toggleActions: 'play none none reverse' },
          duration: 1,
          delay: i * 0.2,
        })
      })

      gsap.to('.philosophy__highlight', {
        opacity: 1,
        scale: 1,
        scrollTrigger: { trigger: '.philosophy__highlight', start: 'top 85%', toggleActions: 'play none none reverse' },
        duration: 1.2,
      })

      gsap.to('.philosophy__video', {
        opacity: 1,
        y: 0,
        scrollTrigger: { trigger: '.philosophy__video', start: 'top 85%', toggleActions: 'play none none reverse' },
        duration: 1,
      })

      gsap.to('.philosophy__divider', {
        opacity: 1,
        width: 120,
        scrollTrigger: { trigger: '.philosophy__divider', start: 'top 90%', toggleActions: 'play none none reverse' },
        duration: 1.5,
      })
    }, sectionRef)

    return () => { style.remove(); ctx.revert() }
  }, [])

  return (
    <section ref={sectionRef} className="philosophy">
      <div className="philosophy__text-section">
        <div className="philosophy__bg-text">PPF</div>
        <div className="philosophy__content">
          <div className="philosophy__label">Our Philosophy</div>

          <p className="philosophy__text" style={{ transform: 'translateY(30px)' }}>
            Kami mengerti bahwa setiap pengendara memiliki <strong>nilai sentimentil</strong> dengan
            kendaraannya masing masing oleh karena itu SteinPPF menghadirkan pelindung maksimal
            kelas dunia untuk cat kendaraan anda.
          </p>

          <p className="philosophy__text" style={{ transform: 'translateY(30px)' }}>
            SteinPPF adalah pelindung transparan yang memberikan daya lindung luar biasa sehingga
            anda <strong>TIDAK AKAN PERNAH KHAWATIR</strong> lagi dengan Baret halus, Goresan,
            Stonechips, Cat Retak akibat chemical, dan lain sebagainya.
          </p>

          <div className="philosophy__highlight" style={{ transform: 'scale(0.9)' }}>
            Just Imagine an Immortal Car!
          </div>

          <div className="philosophy__video">
            <iframe
              src="https://www.youtube.com/embed/kpUX2ykkWr4?autoplay=1&mute=1&loop=1&playlist=kpUX2ykkWr4&controls=1&rel=0&modestbranding=1&playsinline=1"
              title="SteinPPF Introduction"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              loading="lazy"
            />
          </div>

          <div className="philosophy__divider" style={{ width: '30px' }} />
        </div>
      </div>
    </section>
  )
}
