import React, { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

const css = `
.video-list {
  position: relative;
  min-height: 80vh;
  background: var(--black-light);
  padding: var(--space-xl) var(--space-md);
  overflow: hidden;
}

.video-list__header {
  text-align: center;
  margin-bottom: 4rem;
}

.video-list__label {
  font-family: var(--font-heading);
  font-size: var(--text-xs);
  text-transform: uppercase;
  letter-spacing: 0.3em;
  color: var(--gold);
  margin-bottom: 1rem;
  opacity: 0;
}

.video-list__title {
  font-family: var(--font-heading);
  font-size: var(--text-3xl);
  font-weight: 700;
  color: var(--white);
  opacity: 0;
}

.video-list__grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 2rem;
  max-width: 1200px;
  margin: 0 auto;
}

.video-card {
  position: relative;
  border-radius: var(--radius-lg);
  overflow: hidden;
  border: 1px solid rgba(255, 215, 0, 0.08);
  background: rgba(255, 255, 255, 0.02);
  opacity: 0;
  transform: translateY(40px) rotate(var(--rotate, 0deg));
  transition: all 0.5s var(--ease-out-expo);
}

.video-card:nth-child(1) { --rotate: -2deg; }
.video-card:nth-child(2) { --rotate: 1deg; }
.video-card:nth-child(3) { --rotate: -1deg; }

.video-card.aligned {
  transform: translateY(0) rotate(0deg) !important;
}

.video-card:hover {
  border-color: rgba(255, 215, 0, 0.25);
  transform: translateY(-8px) rotate(0deg) scale(1.02) !important;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.5);
}

.video-card__thumb {
  position: relative;
  width: 100%;
  aspect-ratio: 16/9;
  background: var(--black);
  overflow: hidden;
}

.video-card__thumb img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.5s var(--ease-out-expo);
}

.video-card:hover .video-card__thumb img {
  transform: scale(1.05);
}

.video-card__play {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 56px;
  height: 56px;
  border-radius: 50%;
  background: var(--gold);
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--black);
  font-size: 1.2rem;
  transition: all 0.3s var(--ease-out-expo);
  box-shadow: 0 0 30px rgba(255, 215, 0, 0.3);
}

.video-card:hover .video-card__play {
  transform: translate(-50%, -50%) scale(1.15);
}

.video-card__label {
  padding: 1rem;
  font-family: var(--font-heading);
  font-size: var(--text-sm);
  color: var(--white-dim);
  text-align: center;
}

/* Modal */
.video-modal {
  position: fixed;
  inset: 0;
  z-index: 2000;
  background: rgba(0, 0, 0, 0.95);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 2rem;
  opacity: 0;
  visibility: hidden;
  transition: all 0.4s;
}

.video-modal.open {
  opacity: 1;
  visibility: visible;
}

.video-modal__content {
  width: 100%;
  max-width: 900px;
  position: relative;
}

.video-modal__close {
  position: absolute;
  top: -2.5rem;
  right: 0;
  color: var(--white);
  font-size: 1.5rem;
  background: none;
  border: none;
}

.video-modal iframe {
  width: 100%;
  aspect-ratio: 16/9;
  border: none;
  border-radius: var(--radius-lg);
}

@media (max-width: 768px) {
  .video-list__grid {
    grid-template-columns: 1fr;
  }
}
`

const VIDEOS = [
  { id: '3CtNvCLtlrU', title: 'Kenalan Yuk Sama SteinPPF', thumb: `https://i.ytimg.com/vi/3CtNvCLtlrU/sddefault.jpg` },
  { id: 'FpVo07N9QCc', title: 'SteinPPF Protection Demo', thumb: `https://img.youtube.com/vi/FpVo07N9QCc/maxresdefault.jpg` },
  { id: '5vPHqjF8dVM', title: 'SteinPPF Installation', thumb: `https://img.youtube.com/vi/5vPHqjF8dVM/maxresdefault.jpg` },
]

export default function VideoList() {
  const sectionRef = useRef(null)
  const [activeVideo, setActiveVideo] = useState(null)

  useEffect(() => {
    const style = document.createElement('style')
    style.textContent = css
    document.head.appendChild(style)

    const ctx = gsap.context(() => {
      gsap.to('.video-list__label', {
        opacity: 1,
        scrollTrigger: { trigger: '.video-list__label', start: 'top 85%', toggleActions: 'play none none reverse' },
        duration: 1,
      })

      gsap.to('.video-list__title', {
        opacity: 1,
        scrollTrigger: { trigger: '.video-list__title', start: 'top 85%', toggleActions: 'play none none reverse' },
        duration: 1,
        delay: 0.2,
      })

      // Cards float then align
      gsap.utils.toArray('.video-card').forEach((el, i) => {
        gsap.to(el, {
          opacity: 1,
          y: 0,
          rotation: 0,
          scrollTrigger: { trigger: el, start: 'top 90%', toggleActions: 'play none none reverse' },
          duration: 1,
          delay: i * 0.15,
          ease: 'power3.out',
          onComplete: () => el.classList.add('aligned'),
        })
      })
    }, sectionRef)

    return () => { style.remove(); ctx.revert() }
  }, [])

  return (
    <section ref={sectionRef} className="video-list" id="videoList">
      <div className="video-list__header">
        <div className="video-list__label">Watch & Learn</div>
        <h2 className="video-list__title">VIDEO LIST</h2>
      </div>

      <div className="video-list__grid">
        {VIDEOS.map((video, i) => (
          <div key={i} className="video-card" onClick={() => setActiveVideo(video.id)}>
            <div className="video-card__thumb">
              <img src={video.thumb} alt={video.title} loading="lazy" />
              <div className="video-card__play">▶</div>
            </div>
            <div className="video-card__label">{video.title}</div>
          </div>
        ))}
      </div>

      {/* Video Modal */}
      <div className={`video-modal ${activeVideo ? 'open' : ''}`} onClick={() => setActiveVideo(null)}>
        <div className="video-modal__content" onClick={e => e.stopPropagation()}>
          <button className="video-modal__close" onClick={() => setActiveVideo(null)}>✕</button>
          {activeVideo && (
            <iframe
              src={`https://www.youtube.com/embed/${activeVideo}?autoplay=1`}
              title="Video"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          )}
        </div>
      </div>
    </section>
  )
}
