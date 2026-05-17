import React, { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

import extremeImg from '../assets/extreme.webp'

const css = `
.hero {
  position: relative;
  width: 100%;
  height: 200vh;
  background: var(--black);
  overflow: hidden;
}

.hero__sticky {
  position: sticky;
  top: 0;
  width: 100%;
  height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  overflow: hidden;
}

/* ── YouTube background video ── */
.hero__video-bg {
  position: absolute;
  inset: 0;
  z-index: 0;
  overflow: hidden;
}

.hero__video-bg iframe {
  position: absolute;
  top: 50%;
  left: 50%;
  width: 177.78vh; /* 16:9 */
  height: 100vh;
  min-width: 100%;
  min-height: 56.25vw;
  transform: translate(-50%, -50%);
  pointer-events: none;
  border: none;
}

.hero__video-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(
    180deg,
    rgba(10,10,10, 0.5) 0%,
    rgba(10,10,10, 0.3) 40%,
    rgba(10,10,10, 0.6) 100%
  );
  z-index: 1;
}

/* ── Ambient glow ── */
.hero__glow {
  position: absolute;
  width: 500px;
  height: 500px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(255,215,0,0.1) 0%, transparent 70%);
  filter: blur(40px);
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  pointer-events: none;
  animation: glowPulse 6s ease-in-out infinite;
  z-index: 2;
}

@keyframes glowPulse {
  0%, 100% { opacity: 0.4; transform: translate(-50%, -50%) scale(1); }
  50% { opacity: 0.8; transform: translate(-50%, -50%) scale(1.15); }
}

/* ── Overlay text ── */
.hero__content {
  position: relative;
  z-index: 3;
  text-align: center;
  padding: 0 2rem;
  width: 100%;
}

.hero__badge {
  display: inline-block;
  padding: 0.45rem 1.4rem;
  font-family: var(--font-heading);
  font-size: var(--text-xs, 0.75rem);
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.25em;
  color: var(--black);
  background: var(--gold);
  border-radius: var(--radius-full, 9999px);
  margin-bottom: 1.5rem;
  opacity: 0;
  transform: translateY(20px);
}

.hero__title {
  font-family: var(--font-heading);
  font-size: clamp(2.5rem, 8vw, 5.5rem);
  font-weight: 700;
  line-height: 1.1;
  color: var(--white);
  letter-spacing: -0.04em;
  margin-bottom: 1rem;
  opacity: 0;
  transform: translateY(30px);
  text-shadow: 0 4px 30px rgba(0,0,0,0.5);
  word-wrap: break-word;
}

.hero__title span {
  color: var(--gold);
}

/* ── Updated Subtitle for Inline Image ── */
.hero__subtitle {
  font-family: var(--font-heading);
  font-size: clamp(1rem, 3vw, 1.5rem);
  font-weight: 300;
  color: var(--white-dim);
  letter-spacing: 0.1em;
  text-transform: uppercase;
  opacity: 0;
  transform: translateY(20px);
  text-shadow: 0 2px 20px rgba(0,0,0,0.5);
  
  /* Flexbox keeps the image and text vertically centered */
  display: inline-flex; 
  align-items: center;
  justify-content: center;
  gap: 0.5em; /* Spacing between image and text */
}

/* This is the magic class. 1.2em means "1.2x the current font size" */
.hero__subtitle-img {
  height: 3.6em; 
  width: auto;
  object-fit: contain;
}

/* ── Scroll hint ── */
.hero__scroll-hint {
  position: absolute;
  bottom: 3rem;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.5rem;
  z-index: 3;
  opacity: 0;
}

.hero__scroll-line {
  width: 1px;
  height: 50px;
  background: linear-gradient(to bottom, var(--gold), transparent);
  animation: scrollPulse 2s ease-in-out infinite;
}

.hero__scroll-text {
  font-family: var(--font-heading);
  font-size: 0.6rem;
  text-transform: uppercase;
  letter-spacing: 0.3em;
  color: var(--gold-dark);
}

@keyframes scrollPulse {
  0%, 100% { opacity: 0.3; transform: scaleY(0.6); }
  50% { opacity: 1; transform: scaleY(1); }
}

@media (max-width: 768px) {
  .hero__glow { width: 300px; height: 300px; }
  .hero__content { padding: 0 1rem; }
}
`

export default function Hero() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const style = document.createElement('style')
    style.textContent = css
    document.head.appendChild(style)

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 2.8 })
      tl.to('.hero__badge', { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' })
        .to('.hero__title', { opacity: 1, y: 0, duration: 1, ease: 'power3.out' }, '-=0.5')
        .to('.hero__subtitle', { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' }, '-=0.6')
        .to('.hero__scroll-hint', { opacity: 1, duration: 0.6 }, '-=0.3')

      gsap.to('.hero__content', {
        y: -100,
        opacity: 0,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: '40% top',
          scrub: 1,
        },
      })
    }, sectionRef)

    return () => { style.remove(); ctx.revert() }
  }, [])

  return (
    <section ref={sectionRef} className="hero" id="ppf">
      <div className="hero__sticky">
        {/* YouTube Background Video */}
        <div className="hero__video-bg">
          <iframe
            src="https://www.youtube.com/embed/kpUX2ykkWr4?autoplay=1&mute=1&loop=1&playlist=kpUX2ykkWr4&controls=0&showinfo=0&rel=0&modestbranding=1&playsinline=1&enablejsapi=1"
            title="SteinPPF Background"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>
        <div className="hero__video-overlay" />
        <div className="hero__glow" />

        <div className="hero__content">
          <div className="hero__badge">★ Lifetime Warranty</div>
          <h1 className="hero__title">
            <span>#1</span> German&apos;s PPF
          </h1>
          <p className="hero__subtitle">
            {/* Swapped text out for the imported image */}
            <img src={extremeImg} alt="Extreme" className="hero__subtitle-img" />
          </p>
        </div>

        <div className="hero__scroll-hint">
          <div className="hero__scroll-line" />
          <span className="hero__scroll-text">Scroll to explore</span>
        </div>
      </div>
    </section>
  )
}