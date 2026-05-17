import React, { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

const css = `
.features {
  position: relative;
  background: var(--black);
}

.features__section {
  height: 400vh;
  position: relative;
}

.features__sticky {
  position: sticky;
  top: 0;
  height: 100vh;
  width: 100%;
  display: flex;
  align-items: center;
  overflow: hidden;
}

.feature-panel {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0;
  transition: opacity 0.6s ease;
}

.feature-panel.active { opacity: 1; }

.feature-panel__content {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 4rem;
  align-items: center;
  max-width: 1200px;
  padding: 0 var(--space-md, 2rem);
  width: 100%;
}

/* ── Video Visualization Container ── */
.feature-viz {
  width: 100%;
  height: 400px;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  border-radius: var(--radius-lg, 16px);
  overflow: hidden;
  box-shadow: 0 20px 40px rgba(0,0,0,0.4);
  border: 1px solid rgba(255, 215, 0, 0.15);
}

.feature-video {
  width: 100%;
  height: 100%;
  object-fit: cover;
  background: #111;
}

/* ── Info panel ── */
.feature-panel__info {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

/* ── The Badge (Moved to top) ── */
.feature-panel__spec {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.5rem 1rem;
  background: var(--gold-dim, rgba(255,215,0,0.1));
  border: 1px solid rgba(255,215,0,0.15);
  border-radius: var(--radius-full, 9999px);
  font-family: var(--font-heading);
  font-size: var(--text-xs, 0.75rem);
  color: var(--gold);
  letter-spacing: 0.1em;
  text-transform: uppercase;
  width: fit-content;
}

.feature-panel__title {
  font-family: var(--font-heading);
  font-size: clamp(2rem, 4vw, 3rem);
  font-weight: 700;
  color: var(--white);
  line-height: 1.1;
}

.feature-panel__title span { color: var(--gold); }

.feature-panel__desc {
  font-size: var(--text-lg, 1.125rem);
  color: var(--white-dim, rgba(255,255,255,0.7));
  line-height: 1.7;
}

/* Progress dots */
.feature-progress {
  position: fixed;
  right: 2rem;
  top: 50%;
  transform: translateY(-50%);
  display: flex;
  flex-direction: column;
  gap: 1rem;
  z-index: 10;
  opacity: 0;
  transition: opacity 0.4s;
}

.feature-progress.visible { opacity: 1; }

.feature-progress__dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: rgba(255,215,0,0.2);
  transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
}

.feature-progress__dot.active {
  background: var(--gold);
  box-shadow: 0 0 12px rgba(255,215,0,0.6);
  transform: scale(1.3);
}

@media (max-width: 768px) {
  .feature-panel__content {
    grid-template-columns: 1fr;
    gap: 2rem;
    text-align: center;
  }
  .feature-viz { 
    height: 250px; 
  }
  .feature-progress { 
    display: none; 
  }
  .feature-panel__spec {
    margin: 0 auto;
  }
}
`

const FEATURES = [
  {
    title: 'Extreme Strong Protection',
    titleHighlight: 'Protection',
    spec: '8-12 MIL THICKNESS',
    desc: 'Perlindungan maksimal dengan material ultra-kuat. Menyerap benturan kerikil, mencegah goresan dalam, dan menjaga cat asli kendaraan Anda tetap utuh dalam kondisi jalan paling ekstrem sekalipun.',
    videoUrl: 'https://steinppf.com/assets/video/GIF%20PROTECTION2(1).mp4',
  },
  {
    title: 'True Self Healing',
    titleHighlight: 'Healing',
    spec: 'HEAT ACTIVATED',
    desc: 'Teknologi revolusioner yang mampu memperbaiki dirinya sendiri. Goresan halus dan swirl marks akan menghilang secara otomatis saat permukaan PPF terkena paparan sinar matahari atau panas mesin.',
    videoUrl: 'https://steinppf.com/assets/video/GIF%20SELF%20HEALING%203(1).mp4',
  },
  {
    title: 'True Anti Gravity',
    titleHighlight: 'Gravity',
    spec: 'SUPER HYDROPHOBIC',
    desc: 'Efek daun talas tingkat lanjut menolak air, lumpur, dan noda kimia secara instan. Kotoran tidak akan mudah menempel, membuat proses pencucian mobil menjadi jauh lebih cepat dan mudah.',
    videoUrl: 'https://steinppf.com/assets/video/GIF%20CHEMICAL(1).mp4',
  },
  {
    title: 'Superb Mirror Gloss',
    titleHighlight: 'Gloss',
    spec: 'OPTICAL CLARITY',
    desc: 'Tidak hanya melindungi, Stein PPF memiliki tingkat kejernihan optik tertinggi yang anti-menguning (anti-yellowing). Meningkatkan kedalaman warna asli cat dan memberikan pantulan cermin yang memukau setiap hari.',
    videoUrl: 'https://steinppf.com/assets/video/MIRROR%20GLOSS2(1).mp4',
  },
]

function Viz({ videoUrl }) {
  return (
    <div className="feature-viz">
      <video
        src={videoUrl}
        className="feature-video"
        autoPlay
        loop
        muted
        playsInline
      />
    </div>
  )
}

export default function Features() {
  const sectionRef = useRef(null)
  const [activeIndex, setActiveIndex] = useState(0)
  const [progressVisible, setProgressVisible] = useState(false)

  useEffect(() => {
    const style = document.createElement('style')
    style.textContent = css
    document.head.appendChild(style)

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top top',
        end: 'bottom bottom',
        onUpdate: (self) => {
          setActiveIndex(Math.min(3, Math.floor(self.progress * 4)))
        },
        onEnter: () => setProgressVisible(true),
        onLeave: () => setProgressVisible(false),
        onEnterBack: () => setProgressVisible(true),
        onLeaveBack: () => setProgressVisible(false),
      })
    }, sectionRef)

    return () => {
      style.remove()
      ctx.revert()
    }
  }, [])

  return (
    <section ref={sectionRef} className="features features__section" id="features">
      <div className="features__sticky">
        {FEATURES.map((feat, i) => (
          <div key={i} className={`feature-panel ${activeIndex === i ? 'active' : ''}`}>
            <div className="feature-panel__content">
              <Viz videoUrl={feat.videoUrl} />

              <div className="feature-panel__info">
                {/* The Badge replaces Feature 01 and is now at the top */}
                <div className="feature-panel__spec">★ {feat.spec}</div>

                <h2 className="feature-panel__title">
                  {feat.title.replace(feat.titleHighlight, '').trim()}{' '}
                  <span>{feat.titleHighlight}</span>
                </h2>

                <p className="feature-panel__desc">{feat.desc}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className={`feature-progress ${progressVisible ? 'visible' : ''}`}>
        {FEATURES.map((_, i) => (
          <div key={i} className={`feature-progress__dot ${activeIndex === i ? 'active' : ''}`} />
        ))}
      </div>
    </section>
  )
}