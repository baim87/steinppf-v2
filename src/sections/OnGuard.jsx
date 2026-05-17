import React, { useEffect, useRef, useState, useCallback } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { orderWa } from '../utils/analytics'

const css = `
.onguard {
  position: relative;
  background: var(--black);
  overflow: hidden;
}

/* ── Hero ── */
.onguard__hero {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: var(--space-xl) var(--space-md);
  text-align: center;
  position: relative;
}

.onguard__hero-bg {
  position: absolute;
  inset: 0;
  background: radial-gradient(ellipse at 50% 30%, rgba(255,215,0,0.05) 0%, transparent 60%);
}

.onguard__hero-content {
  position: relative;
  z-index: 2;
  max-width: 800px;
}

.onguard__badge {
  display: inline-block;
  padding: 0.4rem 1.2rem;
  font-family: var(--font-heading);
  font-size: var(--text-xs);
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.2em;
  color: var(--gold);
  border: 1px solid rgba(255,215,0,0.3);
  border-radius: var(--radius-full);
  margin-bottom: 2rem;
  opacity: 0;
}

.onguard__title {
  font-family: var(--font-heading);
  font-size: var(--text-3xl);
  font-weight: 700;
  color: var(--white);
  margin-bottom: 1rem;
  opacity: 0;
}

.onguard__desc {
  font-size: var(--text-lg);
  color: var(--white-dim);
  max-width: 600px;
  margin: 0 auto 3rem;
  opacity: 0;
}

.onguard__illustration {
  width: 200px;
  height: 120px;
  margin: 0 auto 3rem;
  opacity: 0;
  filter: drop-shadow(0 0 20px rgba(255,215,0,0.1));
}

.onguard__illustration svg { width: 100%; height: 100%; }

.onguard__illustration path,
.onguard__illustration rect,
.onguard__illustration circle,
.onguard__illustration line {
  stroke: var(--gold);
  stroke-width: 1.5;
  fill: none;
  vector-effect: non-scaling-stroke;
}

/* ════════════════════════════════════════════
   DESKTOP PRODUCT GRID
   ════════════════════════════════════════════ */
.onguard__products {
  padding: var(--space-lg) var(--space-md);
}

.onguard__products-grid {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 1.25rem;
  max-width: 1100px;
  margin: 0 auto;
}

.product-card {
  background: rgba(255,255,255,0.02);
  border: 1px solid rgba(255,215,0,0.08);
  border-radius: var(--radius-xl);
  padding: 1.5rem 1.25rem;
  text-align: center;
  opacity: 0;
  transform: translateY(30px);
  transition: border-color 0.5s, box-shadow 0.5s, transform 0.5s var(--ease-out-expo);
  display: flex;
  flex-direction: column;
  align-items: center;
}

.product-card:hover {
  border-color: rgba(255,215,0,0.25);
  transform: translateY(-8px) !important;
  box-shadow: 0 20px 60px rgba(0,0,0,0.4), 0 0 40px rgba(255,215,0,0.05);
}

/* Product image area */
.product-card__img-wrap {
  width: 80px;
  overflow: hidden;
  margin: 0 auto 1.25rem;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 2rem;
  flex-shrink: 0;
}

.product-card__img-wrap img {
  width: 100%;
  height: 100%;
  object-fit: contain;
  display: block;
}

.product-card__name {
  font-family: var(--font-heading);
  font-size: 0.8rem;
  font-weight: 600;
  color: var(--white);
  margin-bottom: 0.5rem;
  line-height: 1.3;
}

.product-card__price {
  font-family: var(--font-heading);
  font-size: var(--text-sm);
  font-weight: 700;
  color: var(--gold);
  margin-bottom: 1.25rem;
}

/* ════════════════════════════════════════════
   MOBILE CIRCULAR CAROUSEL
   Only shown on ≤768px. Desktop grid is hidden.
   ════════════════════════════════════════════ */
.products-carousel {
  display: none;
  flex-direction: column;
  align-items: center;
  padding: 2rem 0 3rem;
  user-select: none;
  -webkit-user-select: none;
}

/* Stage — clips the left/right overflow of side cards */
.carousel-stage {
  position: relative;
  width: 100%;
  height: 300px;
  overflow: hidden;
}

/* Individual circle cards */
.carousel-item {
  position: absolute;
  top: 50%;
  left: 50%;
  width: 200px;
  height: 200px;
  overflow: hidden;
  cursor: pointer;
  will-change: transform, opacity, box-shadow;
  transition:
    transform 0.55s cubic-bezier(0.34, 1.36, 0.64, 1),
    opacity   0.45s ease,
    box-shadow 0.45s ease,
    z-index   0s;
}

/* ── Positions ── */
/* Center (active) */
.carousel-item[data-pos="0"] {
  transform: translate(-50%, -50%) scale(1);
  opacity: 1;
  z-index: 3;
}

/* Left -1 */
.carousel-item[data-pos="-1"] {
  transform: translate(calc(-50% - 148px), -50%) scale(0.68);
  opacity: 0.55;
  z-index: 2;
  // box-shadow: 0 0 0 1px rgba(255,215,0,0.2);
}

/* Right +1 */
.carousel-item[data-pos="1"] {
  transform: translate(calc(-50% + 148px), -50%) scale(0.68);
  opacity: 0.55;
  z-index: 2;
  // box-shadow: 0 0 0 1px rgba(255,215,0,0.2);
}

/* Far left -2 */
.carousel-item[data-pos="-2"] {
  transform: translate(calc(-50% - 260px), -50%) scale(0.46);
  opacity: 0;
  z-index: 1;
}

/* Far right +2 */
.carousel-item[data-pos="2"] {
  transform: translate(calc(-50% + 260px), -50%) scale(0.46);
  opacity: 0;
  z-index: 1;
}

/* Hidden */
.carousel-item[data-pos="hidden"] {
  opacity: 0;
  z-index: 0;
  pointer-events: none;
}

/* Circle image */
.carousel-item__img {
  width: 100%;
  height: 100%;
  object-fit: contain;
  display: block;
}

/* Fallback / placeholder when no image yet */
.carousel-item__placeholder {
  width: 100%;
  height: 100%;
  background: rgba(255,215,0,0.05);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 3rem;
}

/* Overlay with name — only on active */
.carousel-item__overlay {
  position: absolute;
  inset: 0;
  border-radius: 50%;
  background: linear-gradient(180deg, transparent 40%, rgba(0,0,0,0.75) 100%);
  display: flex;
  align-items: flex-end;
  justify-content: center;
  padding-bottom: 1.4rem;
  opacity: 0;
  transition: opacity 0.4s;
}

.carousel-item[data-pos="0"] .carousel-item__overlay {
  opacity: 1;
}

.carousel-item__overlay-name {
  font-family: var(--font-heading);
  font-size: 0.7rem;
  font-weight: 700;
  color: var(--white);
  text-align: center;
  letter-spacing: 0.05em;
  line-height: 1.3;
  padding: 0 0.5rem;
}

/* Info panel below the stage */
.carousel-info {
  text-align: center;
  margin-top: 1.5rem;
  padding: 0 1.5rem;
  min-height: 120px;
}

.carousel-info__name {
  font-family: var(--font-heading);
  font-size: var(--text-lg);
  font-weight: 700;
  color: var(--white);
  margin-bottom: 0.4rem;
  transition: opacity 0.3s;
}

.carousel-info__price {
  font-family: var(--font-heading);
  font-size: var(--text-xl);
  font-weight: 700;
  color: var(--gold);
  margin-bottom: 1.25rem;
  transition: opacity 0.3s;
}

/* Dot indicators */
.carousel-dots {
  display: flex;
  gap: 6px;
  justify-content: center;
  margin-bottom: 1.5rem;
}

.carousel-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: rgba(255,215,0,0.2);
  transition: all 0.3s;
  cursor: pointer;
}

.carousel-dot.active {
  width: 20px;
  border-radius: 3px;
  background: var(--gold);
}

/* Arrow nav */
.carousel-arrows {
  display: flex;
  gap: 1rem;
  justify-content: center;
  margin-top: 0.5rem;
}

.carousel-arrow {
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

.carousel-arrow:hover,
.carousel-arrow:active {
  background: rgba(255,215,0,0.15);
  border-color: var(--gold);
}

/* ════════════════════════════════════════════
   FEATURE SECTIONS  (unchanged)
   ════════════════════════════════════════════ */
.onguard__features { position: relative; }

.dashcam-feature {
  min-height: 80vh;
  display: flex;
  align-items: center;
  padding: var(--space-lg) var(--space-md);
  position: relative;
  overflow: hidden;
}

.dashcam-feature:nth-child(even) .dashcam-feature__inner {
  flex-direction: row-reverse;
}

.dashcam-feature__inner {
  display: flex;
  gap: 4rem;
  align-items: center;
  max-width: 1200px;
  margin: 0 auto;
  width: 100%;
}

.dashcam-feature__media {
  flex: 1;
  position: relative;
  border-radius: var(--radius-lg);
  overflow: hidden;
  border: 1px solid rgba(255,215,0,0.1);
}

.dashcam-feature__media video {
  width: 100%;
  aspect-ratio: 16/9;
  object-fit: cover;
  display: block;
}

.dashcam-feature__info {
  flex: 1;
  opacity: 0;
  transform: translateY(30px);
}

.dashcam-feature__number {
  font-family: var(--font-heading);
  font-size: var(--text-5xl);
  font-weight: 700;
  color: rgba(255,215,0,0.08);
  line-height: 1;
  margin-bottom: -1rem;
}

.dashcam-feature__name {
  font-family: var(--font-heading);
  font-size: var(--text-2xl);
  font-weight: 700;
  color: var(--white);
  margin-bottom: 1rem;
}

.dashcam-feature__desc {
  font-size: var(--text-lg);
  color: var(--white-dim);
  line-height: 1.8;
}

.dashcam-feature__divider {
  width: 40px;
  height: 2px;
  background: var(--gold);
  margin-top: 1.5rem;
}

.onguard__cta {
  padding: var(--space-xl) var(--space-md);
  text-align: center;
}

/* ════════════════════════════════════════════
   RESPONSIVE
   ════════════════════════════════════════════ */
@media (max-width: 1024px) {
  .onguard__products-grid {
    grid-template-columns: repeat(3, 1fr);
  }
}

@media (max-width: 768px) {
  .onguard__title { font-size: var(--text-xl); }

  /* Hide desktop grid, show carousel */
  .onguard__products-grid { display: none; }
  .products-carousel      { display: flex; }

  .dashcam-feature__inner,
  .dashcam-feature:nth-child(even) .dashcam-feature__inner {
    flex-direction: column;
    gap: 2rem;
  }

  .dashcam-feature__number { font-size: var(--text-3xl); }
}
`

// ── Updated product list ──────────────────────────────────────────────────────
const PRODUCTS = [
  {
    name: 'X1',
    price: 'Rp 832.000',
    image: 'https://onguard-tech.com/storage/files/45/onguard%20x1.png',
  },
  {
    name: 'Vision Pro (4K+1K)',
    price: 'Rp 2.784.000',
    image: 'https://onguard-tech.com/storage/files/45/vision%20pro.png',
  },
  {
    name: 'Vision Pro (4K+4K)',
    price: 'Rp 3.250.000',
    image: 'https://onguard-tech.com/storage/files/45/vision%20pro.png',
  },
  {
    name: 'Guard Pro 2 Kamera',
    price: 'Rp 3.056.000',
    image: 'https://staging.shop.onguard.markindogroup.com/storage/files/1/products/Guard%202%20Pro.png',
  },
  {
    name: 'Guard Pro 3 Kamera',
    price: 'Rp 3.500.000',
    image: 'https://staging.shop.onguard.markindogroup.com/storage/files/1/products/Guard%203%20Pro.png',
  },
]

const FEATURES_DATA = [
  {
    number: '01',
    name: 'HDR (High Dynamic Range)',
    desc: 'Memberikan kejernihan gambar yang unggul, akurasi warna yang ditingkatkan, dan menyeimbangkan cahaya pada rekaman dalam kondisi terang.',
    video: 'https://onguard-tech.com/frontend/videos/Hdr-Siang.webm',
  },
  {
    number: '02',
    name: 'Super Night Vision',
    desc: 'Memberikan visibilitas optimal dalam kondisi cahaya rendah, menangkap detail penting bahkan dalam gelap dengan kualitas gambar yang tetap tajam.',
    video: 'https://onguard-tech.com/frontend/videos/Night-Vision.webm',
  },
  {
    number: '03',
    name: 'GPS & Route Tracking',
    desc: 'Seluruh koordinat perjalanan Anda dapat diakses kembali melalui aplikasi, menjadikan perjalanan Anda lebih aman dan transparan.',
    video: 'https://onguard-tech.com/frontend/videos/Maps.mp4',
  },
  {
    number: '04',
    name: '24H Parking Monitor & Timelapse',
    desc: 'Tetap merekam video saat kondisi terparkir ataupun mesin kendaraan mati. Otomatis kompres setiap 15 menit menjadi 1 menit selama mode parkir untuk menghemat ruang kartu memori dan memungkinkan pemutaran yang lebih cepat sehingga Anda bisa langsung menangkap kejadian penting.',
    video: 'https://onguard-tech.com/frontend/videos/24-hours-parking.webm',
  },
  {
    number: '05',
    name: 'G-Sensor Emergency Locking',
    desc: 'Menyediakan peta pelacakan rute berkendara Anda serta fitur seperti waktu, kecepatan dan koordinat saat insiden terjadi serta melacak lokasi pasti jika terjadi kecelakaan.',
    video: 'https://onguard-tech.com/frontend/videos/G-Sensor.webm',
  },
  {
    number: '06',
    name: 'In App Control',
    desc: 'Otomatis merekam saat terjadi guncangan dan menyimpannya di file khusus sehingga Anda tidak perlu khawatir file terhapus, menyimpan bukti nyata adanya kejadian tidak terduga.',
    video: 'https://onguard-tech.com/frontend/videos/Aps-Kontrol.webm',
  },
]

// ── Circular Carousel (mobile only) ──────────────────────────────────────────
function ProductCarousel() {
  const [active, setActive] = useState(0)
  const [isAnimating, setIsAnimating] = useState(false)
  const touchStartX = useRef(0)
  const touchStartY = useRef(0)
  const total = PRODUCTS.length

  const go = useCallback((nextIdx) => {
    if (isAnimating) return
    setIsAnimating(true)
    setActive((nextIdx + total) % total)
    setTimeout(() => setIsAnimating(false), 550)
  }, [isAnimating, total])

  const prev = () => go(active - 1)
  const next = () => go(active + 1)

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX
    touchStartY.current = e.touches[0].clientY
  }

  const handleTouchEnd = (e) => {
    const dx = touchStartX.current - e.changedTouches[0].clientX
    const dy = Math.abs(touchStartY.current - e.changedTouches[0].clientY)
    // Only swipe horizontally (ignore vertical scroll)
    if (Math.abs(dx) > 40 && dy < 60) {
      dx > 0 ? next() : prev()
    }
  }

  // Map each product index → visual position relative to active
  function getPos(i) {
    let rel = i - active
    // Wrap around
    if (rel > Math.floor(total / 2)) rel -= total
    if (rel < -Math.floor(total / 2)) rel += total
    if (Math.abs(rel) > 2) return 'hidden'
    return String(rel) // "-2", "-1", "0", "1", "2"
  }

  return (
    <div className="products-carousel">
      {/* Circle cards */}
      <div
        className="carousel-stage"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        {PRODUCTS.map((product, i) => {
          const pos = getPos(i)
          return (
            <div
              key={i}
              className="carousel-item"
              data-pos={pos}
              onClick={() => pos !== '0' && go(i)}
            >
              {/* Image or placeholder */}
              {product.image
                ? <img className="carousel-item__img" src={product.image} alt={product.name} />
                : (
                  <div className="carousel-item__placeholder">
                    {product.icon}
                  </div>
                )
              }

              {/* Name overlay — visible only on active */}
              <div className="carousel-item__overlay">
                <span className="carousel-item__overlay-name">{product.name}</span>
              </div>
            </div>
          )
        })}
      </div>

      {/* Info panel */}
      <div className="carousel-info">
        <div className="carousel-info__name">{PRODUCTS[active].name}</div>
        <div className="carousel-info__price">{PRODUCTS[active].price}</div>

        {/* Dots */}
        <div className="carousel-dots">
          {PRODUCTS.map((_, i) => (
            <div
              key={i}
              className={`carousel-dot${i === active ? ' active' : ''}`}
              onClick={() => go(i)}
            />
          ))}
        </div>

        {/* Order button */}
        <button
          className="btn-outline"
          style={{ fontSize: '0.7rem', minWidth: '160px' }}
          onClick={orderWa}
        >
          Order Now
        </button>
      </div>

      {/* Arrow nav */}
      <div className="carousel-arrows">
        <button className="carousel-arrow" onClick={prev} aria-label="Previous">‹</button>
        <button className="carousel-arrow" onClick={next} aria-label="Next">›</button>
      </div>
    </div>
  )
}

// ── Main component ────────────────────────────────────────────────────────────
export default function OnGuard() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const style = document.createElement('style')
    style.textContent = css
    document.head.appendChild(style)

    const ctx = gsap.context(() => {
      gsap.registerPlugin(ScrollTrigger)

      const heroTl = gsap.timeline({
        scrollTrigger: {
          trigger: '.onguard__hero',
          start: 'top 60%',
          toggleActions: 'play none none reverse',
        },
      })

      heroTl
        .to('.onguard__badge', { opacity: 1, duration: 0.8 })
        .to('.onguard__title', { opacity: 1, y: 0, duration: 0.8 }, '-=0.4')
        .to('.onguard__desc', { opacity: 1, duration: 0.8 }, '-=0.4')
        .to('.onguard__illustration', { opacity: 0.7, duration: 1 }, '-=0.4')

      gsap.utils.toArray('.product-card').forEach((el, i) => {
        gsap.to(el, {
          opacity: 1, y: 0,
          scrollTrigger: { trigger: el, start: 'top 90%', toggleActions: 'play none none reverse' },
          duration: 0.8, delay: i * 0.12, ease: 'power3.out',
        })
      })

      gsap.utils.toArray('.dashcam-feature__info').forEach((el) => {
        gsap.to(el, {
          opacity: 1, y: 0,
          scrollTrigger: { trigger: el, start: 'top 80%', toggleActions: 'play none none reverse' },
          duration: 1, ease: 'power3.out',
        })
      })
    }, sectionRef)

    return () => { style.remove(); ctx.revert() }
  }, [])

  return (
    <section ref={sectionRef} className="onguard" id="onguard">

      {/* Hero */}
      <div className="onguard__hero">
        <div className="onguard__hero-bg" />
        <div className="onguard__hero-content">
          <div className="onguard__badge">Next Gen Smart Dashcam</div>
          <h2 className="onguard__title" style={{ transform: 'translateY(20px)' }}>
            Other Product You might Like
          </h2>
          <p className="onguard__desc">
            Semua dashcam OnGuard sudah dilengkapi fitur-fitur berikut untuk
            menunjang proteksi penuh di dalam satu dashcam.
          </p>
          <div className="onguard__illustration">
            <svg viewBox="0 0 200 120" xmlns="http://www.w3.org/2000/svg">
              <rect x="40" y="35" width="120" height="50" rx="8" />
              <rect x="50" y="42" width="60" height="36" rx="3" style={{ opacity: 0.4 }} />
              <circle cx="145" cy="60" r="14" />
              <circle cx="145" cy="60" r="8" style={{ opacity: 0.5 }} />
              <circle cx="145" cy="60" r="3" style={{ fill: 'var(--gold)', stroke: 'none', opacity: 0.4 }} />
              <line x1="100" y1="35" x2="100" y2="15" />
              <rect x="85" y="8" width="30" height="10" rx="3" />
              <circle cx="55" cy="80" r="2" style={{ fill: '#e94560', stroke: 'none', opacity: 0.6 }} />
            </svg>
          </div>
        </div>
      </div>

      {/* ── Products ── */}
      <div className="onguard__products">

        {/* Desktop: 5-column grid */}
        <div className="onguard__products-grid">
          {PRODUCTS.map((product, i) => (
            <div key={i} className="product-card">
              <div className="product-card__img-wrap">
                {product.image
                  ? <img src={product.image} alt={product.name} />
                  : product.icon
                }
              </div>
              <h3 className="product-card__name">{product.name}</h3>
              <div className="product-card__price">{product.price}</div>
              <button
                className="btn-outline"
                style={{ width: '100%', fontSize: '0.68rem' }}
                onClick={orderWa}
              >
                Order Now
              </button>
            </div>
          ))}
        </div>

        {/* Mobile: circular carousel */}
        <ProductCarousel />
      </div>

      {/* ── Feature sections ── */}
      <div className="onguard__features">
        {FEATURES_DATA.map((feat, i) => (
          <div key={i} className="dashcam-feature">
            <div className="dashcam-feature__inner">
              <div className="dashcam-feature__media">
                <video autoPlay muted loop playsInline>
                  <source src={feat.video} type="video/webm" />
                </video>
              </div>
              <div className="dashcam-feature__info">
                <div className="dashcam-feature__number">{feat.number}</div>
                <h3 className="dashcam-feature__name">{feat.name}</h3>
                <p className="dashcam-feature__desc">{feat.desc}</p>
                <div className="dashcam-feature__divider" />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* CTA */}
      <div className="onguard__cta">
        <button className="btn-primary magnetic" onClick={orderWa}>
          ✦ Shop OnGuard Dash Cams
        </button>
      </div>
    </section>
  )
}