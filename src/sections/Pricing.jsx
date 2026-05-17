import React, { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

const css = `
.pricing {
  position: relative;
  min-height: 100vh;
  background: var(--black);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: var(--space-xl) var(--space-md);
  overflow: hidden;
}

.pricing__bg {
  position: absolute;
  inset: 0;
  background: radial-gradient(ellipse at 30% 50%, rgba(255,215,0,0.04) 0%, transparent 60%),
              radial-gradient(ellipse at 70% 50%, rgba(255,215,0,0.03) 0%, transparent 60%);
}

.pricing__container {
  position: relative;
  z-index: 2;
  max-width: 1100px;
  width: 100%;
}

.pricing__header {
  text-align: center;
  margin-bottom: 4rem;
}

.pricing__label {
  font-family: var(--font-heading);
  font-size: var(--text-xs);
  text-transform: uppercase;
  letter-spacing: 0.3em;
  color: var(--gold);
  margin-bottom: 1rem;
  opacity: 0;
}

.pricing__title {
  font-family: var(--font-heading);
  font-size: var(--text-3xl);
  font-weight: 700;
  color: var(--white);
  opacity: 0;
}

.pricing__grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 2.5rem;
}

.pricing__card {
  position: relative;
  background: rgba(255,255,255,0.02);
  border: 1px solid rgba(255,215,0,0.1);
  border-radius: var(--radius-xl);
  padding: 3rem;
  text-align: center;
  overflow: hidden;
  opacity: 0;
  transform: translateY(40px);
  transition: border-color 0.4s, transform 0.4s var(--ease-out-expo), box-shadow 0.4s;
  backdrop-filter: blur(6px);
  -webkit-backdrop-filter: blur(6px);
}

.pricing__card:hover {
  border-color: rgba(255,215,0,0.3);
  transform: translateY(-6px) !important;
  box-shadow: 0 20px 60px rgba(0,0,0,0.3), 0 0 40px rgba(255,215,0,0.04);
}

.pricing__card::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 180px;
  background: radial-gradient(ellipse at top, rgba(255,215,0,0.06) 0%, transparent 70%);
  pointer-events: none;
}

.pricing__card-icon {
  width: 80px;
  height: 110px;
  margin: 0 auto 2rem;
  position: relative;
  perspective: 600px;
}

/* CSS 3D monolith — no WebGL */
.monolith {
  width: 100%;
  height: 100%;
  transform-style: preserve-3d;
  animation: monolithSpin 12s linear infinite;
}

@keyframes monolithSpin {
  from { transform: rotateY(0deg); }
  to { transform: rotateY(360deg); }
}

.monolith__face {
  position: absolute;
  border: 1px solid rgba(255,215,0,0.2);
  background: linear-gradient(180deg, rgba(255,215,0,0.08), rgba(255,215,0,0.02));
  backdrop-filter: blur(4px);
}

.monolith__front, .monolith__back {
  width: 50px;
  left: 15px;
  top: 0;
  bottom: 0;
}

.monolith__front { transform: translateZ(15px); }
.monolith__back { transform: translateZ(-15px) rotateY(180deg); }

.monolith__left, .monolith__right {
  width: 30px;
  top: 0;
  bottom: 0;
}

.monolith__left { left: 0; transform: translateX(-15px) rotateY(-90deg); transform-origin: right; }
.monolith__right { right: 0; transform: translateX(15px) rotateY(90deg); transform-origin: left; }

.monolith__top {
  width: 50px;
  height: 30px;
  left: 15px;
  top: 0;
  transform: translateY(-15px) rotateX(90deg);
  transform-origin: bottom;
  background: linear-gradient(180deg, rgba(255,215,0,0.15), rgba(255,215,0,0.05));
}

.pricing__card-name {
  font-family: var(--font-heading);
  font-size: var(--text-2xl);
  font-weight: 700;
  color: var(--white);
  margin-bottom: 0.5rem;
}

.pricing__card-price {
  font-family: var(--font-heading);
  font-size: var(--text-xl);
  font-weight: 300;
  color: var(--gold);
  margin-bottom: 0.25rem;
}

.pricing__card-from {
  font-size: var(--text-xs);
  color: var(--gray);
  text-transform: uppercase;
  letter-spacing: 0.2em;
  margin-bottom: 2rem;
}

.pricing__features {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  text-align: left;
  margin-bottom: 2rem;
}

.pricing__feature {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  font-size: var(--text-base);
  color: var(--white-dim);
}

.pricing__feature-icon {
  width: 20px;
  height: 20px;
  border-radius: 50%;
  background: var(--gold-dim);
  border: 1px solid rgba(255,215,0,0.3);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 10px;
  color: var(--gold);
  flex-shrink: 0;
}

.pricing__badge {
  position: absolute;
  top: 1.5rem;
  right: 1.5rem;
  padding: 0.3rem 0.8rem;
  font-family: var(--font-heading);
  font-size: 0.6rem;
  text-transform: uppercase;
  letter-spacing: 0.15em;
  color: var(--black);
  background: var(--gold);
  border-radius: var(--radius-full);
}

@media (max-width: 768px) {
  .pricing__grid { grid-template-columns: 1fr; gap: 2rem; }
}
`

const PLANS = [
  {
    name: 'Complete Protection',
    price: 'IDR 15.000.000',
    badge: 'POPULAR',
    height: 110,
    features: ['Entire Car Coverage', 'Mirror Covers', 'Headlights'],
  },
  {
    name: 'Full Bumper Protection',
    price: 'IDR 4.500.000',
    badge: null,
    height: 80,
    features: ['Front & Rear Bumper', 'Mirror Covers', 'Headlights'],
  },
]

export default function Pricing() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const style = document.createElement('style')
    style.textContent = css
    document.head.appendChild(style)

    const ctx = gsap.context(() => {
      gsap.to('.pricing__label', {
        opacity: 1,
        scrollTrigger: { trigger: '.pricing__label', start: 'top 85%', toggleActions: 'play none none reverse' },
        duration: 1,
      })

      gsap.to('.pricing__title', {
        opacity: 1,
        scrollTrigger: { trigger: '.pricing__title', start: 'top 85%', toggleActions: 'play none none reverse' },
        duration: 1,
        delay: 0.2,
      })

      gsap.utils.toArray('.pricing__card').forEach((el, i) => {
        gsap.to(el, {
          opacity: 1,
          y: 0,
          scrollTrigger: { trigger: el, start: 'top 85%', toggleActions: 'play none none reverse' },
          duration: 1,
          delay: i * 0.2,
          ease: 'power3.out',
        })
      })
    }, sectionRef)

    return () => { style.remove(); ctx.revert() }
  }, [])

  return (
    <section ref={sectionRef} className="pricing" id="pricing">
      <div className="pricing__bg" />
      <div className="pricing__container">
        <div className="pricing__header">
          <div className="pricing__label">Price Coverage</div>
          <h2 className="pricing__title">Choose Your Protection</h2>
        </div>

        <div className="pricing__grid">
          {PLANS.map((plan, i) => (
            <div key={i} className="pricing__card">
              {plan.badge && <div className="pricing__badge">{plan.badge}</div>}

              <div className="pricing__card-icon" style={{ height: plan.height }}>
                <div className="monolith" style={{ animationDuration: `${10 + i * 4}s` }}>
                  <div className="monolith__face monolith__front" />
                  <div className="monolith__face monolith__back" />
                  <div className="monolith__face monolith__left" />
                  <div className="monolith__face monolith__right" />
                  <div className="monolith__face monolith__top" />
                </div>
              </div>

              <h3 className="pricing__card-name">{plan.name}</h3>
              <div className="pricing__card-from">Starts from</div>
              <div className="pricing__card-price">{plan.price}</div>

              <div className="pricing__features">
                {plan.features.map((feat, j) => (
                  <div key={j} className="pricing__feature">
                    <div className="pricing__feature-icon">✓</div>
                    <span>{feat}</span>
                  </div>
                ))}
              </div>

              <button className="btn-primary" style={{ width: '100%' }} onClick={() => {
                import('../utils/analytics').then(m => m.orderWa())
              }}>
                Order Now
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
