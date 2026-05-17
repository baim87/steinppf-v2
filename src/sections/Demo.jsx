import React, { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

const css = `
.demo {
  position: relative;
  height: 600vh;
  background: var(--black);
}

.demo__sticky {
  position: sticky;
  top: 0;
  height: 100vh;
  width: 100%;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
}

.demo__header {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  z-index: 10;
  text-align: center;
  padding-top: 1rem;
  pointer-events: none;
}

.demo__title {
  font-family: var(--font-heading);
  font-size: var(--text-3xl);
  font-weight: 700;
  color: var(--gold);
  text-shadow: 0 0 40px rgba(255,215,0,0.2);
  opacity: 1;
  transition: opacity 0.5s;
}

.demo__title.hidden { opacity: 0; }

.demo__video-wrap {
  position: absolute;
  border-radius: var(--radius-lg);
  overflow: hidden;
  border: 1px solid rgba(255,215,0,0.1);
  box-shadow: 0 10px 40px rgba(0,0,0,0.4);
}

.demo__video-wrap video {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.demo__video-label {
  position: absolute;
  bottom: 1rem;
  left: 1rem;
  right: 1rem;
  font-family: var(--font-heading);
  font-size: var(--text-sm);
  font-weight: 600;
  color: var(--white);
  background: rgba(0,0,0,0.6);
  backdrop-filter: blur(8px);
  padding: 0.5rem 1rem;
  border-radius: var(--radius-md);
  text-align: center;
  transition: opacity 0.4s;
  pointer-events: none;
}

@media (max-width: 768px) {
  .demo__title { font-size: var(--text-xl); }
  .demo__video-label { font-size: var(--text-xs); }
}
`

export default function Demo() {
  const sectionRef = useRef(null)
  const wrap1Ref = useRef(null)
  const wrap2Ref = useRef(null)
  const titleRef = useRef(null)

  useEffect(() => {
    const style = document.createElement('style')
    style.textContent = css
    document.head.appendChild(style)

    const ctx = gsap.context(() => {
      const section = sectionRef.current
      const wrap1 = wrap1Ref.current
      const wrap2 = wrap2Ref.current
      const title = titleRef.current

      ScrollTrigger.create({
        trigger: section,
        start: 'top top',
        end: 'bottom bottom',
        scrub: true,
        onUpdate: (self) => {
          const p = self.progress
          const vw = window.innerWidth
          const vh = window.innerHeight
          const mob = vw <= 768

          /*
           * 9:16 portrait sizing
           *
           * DESKTOP — two cards side by side
           *   card height = 78% of vh, width = height * (9/16)
           *   gap between cards = 20px
           *
           * MOBILE — two cards side by side (smaller)
           *   card height = 65% of vh, width = height * (9/16)
           *   gap = 12px
           */
          const cardH = mob ? vh * 0.65 : vh * 0.78
          const cardW = cardH * (9 / 16)
          const gap = mob ? 12 : 20
          const totalW = cardW * 2 + gap
          const startX = (vw - totalW) / 2   // left edge of left card
          const centerY = (vh - cardH) / 2

          /* Full-screen sizes for phase 2/3/4 */
          // Fit full portrait into viewport: letterbox or pillarbox
          const fsH = vh
          const fsW = fsH * (9 / 16)          // pillarbox — keep ratio
          const fsX = (vw - fsW) / 2           // centered horizontally

          const r = 12

          if (p < 0.15) {
            /* Phase 0 — side by side */
            wrap1.style.cssText = `left:${startX}px;top:${centerY}px;width:${cardW}px;height:${cardH}px;opacity:1;border-radius:${r}px;`
            wrap2.style.cssText = `left:${startX + cardW + gap}px;top:${centerY}px;width:${cardW}px;height:${cardH}px;opacity:1;border-radius:${r}px;`
            title.classList.remove('hidden')

          } else if (p < 0.40) {
            /* Phase 1 — left grows to full, right fades */
            const t = (p - 0.15) / 0.25
            const w = cardW + (fsW - cardW) * t
            const h = cardH + (fsH - cardH) * t
            const x = startX + (fsX - startX) * t
            const y = centerY * (1 - t)
            const br = r * (1 - t)
            wrap1.style.cssText = `left:${x}px;top:${y}px;width:${w}px;height:${h}px;opacity:1;border-radius:${br}px;`
            wrap2.style.cssText = `left:${startX + cardW + gap}px;top:${centerY}px;width:${cardW}px;height:${cardH}px;opacity:${1 - t};border-radius:${r}px;`
            title.classList.add('hidden')

          } else if (p < 0.60) {
            /* Phase 2 — hold left fullscreen */
            wrap1.style.cssText = `left:${fsX}px;top:0;width:${fsW}px;height:${fsH}px;opacity:1;border-radius:0;`
            wrap2.style.cssText = `left:${vw}px;top:0;width:${fsW}px;height:${fsH}px;opacity:0;border-radius:0;`

          } else if (p < 0.85) {
            /* Phase 3 — left slides out left, right slides in from right */
            const t = (p - 0.60) / 0.25
            wrap1.style.cssText = `left:${fsX - (fsX + fsW) * t}px;top:0;width:${fsW}px;height:${fsH}px;opacity:${1 - t};border-radius:0;`
            wrap2.style.cssText = `left:${fsX + (vw - fsX) * (1 - t)}px;top:0;width:${fsW}px;height:${fsH}px;opacity:${t};border-radius:0;`

          } else {
            /* Phase 4 — hold right */
            wrap1.style.cssText = `left:${-(fsX + fsW)}px;top:0;width:${fsW}px;height:${fsH}px;opacity:0;border-radius:0;`
            wrap2.style.cssText = `left:${fsX}px;top:0;width:${fsW}px;height:${fsH}px;opacity:1;border-radius:0;`
          }
        },
      })
    }, sectionRef)

    return () => { style.remove(); ctx.revert() }
  }, [])

  return (
    <section ref={sectionRef} className="demo" id="demo">
      <div className="demo__sticky">
        <div className="demo__header">
          <h2 ref={titleRef} className="demo__title">DARE TO SHOW YOU A DEMO</h2>
        </div>

        <div ref={wrap1Ref} className="demo__video-wrap">
          <video autoPlay muted loop playsInline controls>
            <source src="https://steinppf.com/assets/video/kenalan.mp4" type="video/mp4" />
          </video>
          <div className="demo__video-label">Kenalan Sama SteinPPF</div>
        </div>

        <div ref={wrap2Ref} className="demo__video-wrap">
          <video autoPlay muted loop playsInline controls>
            <source src="https://steinppf.com/assets/video/final%20porsche%20yt.mp4" type="video/mp4" />
          </video>
          <div className="demo__video-label">Extreme Test</div>
        </div>
      </div>
    </section>
  )
}