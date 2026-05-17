import React, { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

const css = `
.locations {
  position: relative;
  background: var(--black);
  padding: var(--space-xl) 0;
  padding-bottom: 6rem;
  overflow: hidden;
}

.locations__header {
  text-align: center;
  margin-bottom: 2rem;
  padding: 0 var(--space-md);
}

.locations__label {
  font-family: var(--font-heading);
  font-size: var(--text-xs);
  text-transform: uppercase;
  letter-spacing: 0.3em;
  color: var(--gold);
  margin-bottom: 1rem;
  opacity: 0;
}

.locations__title {
  font-family: var(--font-heading);
  font-size: var(--text-3xl);
  font-weight: 700;
  color: var(--white);
  opacity: 0;
}

.locations__subtitle {
  font-size: var(--text-base);
  color: var(--gray);
  margin-top: 0.5rem;
  opacity: 0;
}

/* ── Big overview map (Desktop only) ── */
.locations__big-map {
  display: block;
  width: 100%;
  max-width: 1200px;
  margin: 0 auto 3rem;
  padding: 0 var(--space-md);
  opacity: 0;
  transform: translateY(20px);
  position: relative;
}

#overview-leaflet-map {
  width: 100%;
  height: 460px;
  border-radius: var(--radius-lg);
  border: 1px solid rgba(255,215,0,0.12);
  box-shadow: 0 10px 40px rgba(0,0,0,0.5);
  display: block;
  z-index: 0;
}

/*
 * Boost tile brightness + contrast so white street labels
 * and district names read clearly on the dark basemap.
 */
#overview-leaflet-map .leaflet-tile-pane {
  filter: brightness(1.25) contrast(1.2) saturate(0.8);
}

/* ── Popup shell ── */
.leaflet-popup-content-wrapper {
  background: #0d0d0d !important;
  border: 1px solid rgba(255,215,0,0.3) !important;
  border-radius: 10px !important;
  box-shadow: 0 12px 40px rgba(0,0,0,0.7) !important;
  padding: 0 !important;
  overflow: hidden !important;
  min-width: 220px !important;
}

.leaflet-popup-tip-container {
  margin-top: -1px;
}

.leaflet-popup-tip {
  background: #0d0d0d !important;
  border: 1px solid rgba(255,215,0,0.2) !important;
}

.leaflet-popup-content {
  margin: 0 !important;
  width: auto !important;
}

/* ── Rich popup inner layout ── */
.lp {
  width: 240px;
}

.lp__img {
  width: 100%;
  height: 120px;
  object-fit: cover;
  display: block;
  border-bottom: 1px solid rgba(255,215,0,0.1);
}

.lp__body {
  padding: 12px 14px 14px;
}

.lp__badge {
  display: inline-block;
  font-size: 0.55rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.12em;
  color: #000;
  background: var(--gold);
  padding: 2px 8px;
  border-radius: 999px;
  margin-bottom: 6px;
}

.lp__name {
  font-family: var(--font-heading);
  font-size: 0.82rem;
  font-weight: 700;
  color: #fff;
  margin-bottom: 4px;
  line-height: 1.3;
}

.lp__address {
  font-size: 0.7rem;
  color: rgba(255,255,255,0.5);
  line-height: 1.5;
  margin-bottom: 10px;
}

.lp__actions {
  display: flex;
  gap: 6px;
}

.lp__btn {
  flex: 1;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 4px;
  padding: 5px 8px;
  font-size: 0.62rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  border-radius: 999px;
  text-decoration: none;
  transition: all 0.2s;
  cursor: pointer;
  border: none;
  white-space: nowrap;
}

.lp__btn--place {
  color: var(--gold);
  background: rgba(255,215,0,0.1);
  border: 1px solid rgba(255,215,0,0.25);
}

.lp__btn--place:hover {
  background: rgba(255,215,0,0.2);
}

.lp__btn--dir {
  color: #000;
  background: var(--gold);
}

.lp__btn--dir:hover {
  filter: brightness(1.1);
}

/* Leaflet attribution */
.leaflet-control-attribution {
  background: rgba(0,0,0,0.5) !important;
  color: rgba(255,255,255,0.3) !important;
  font-size: 9px !important;
}

.leaflet-control-attribution a {
  color: rgba(255,215,0,0.4) !important;
}

/* ── Workshop grid ── */
.locations__grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
  gap: 1.5rem;
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 var(--space-md);
}

.workshop-card {
  background: rgba(255,255,255,0.02);
  border: 1px solid rgba(255,215,0,0.08);
  border-radius: var(--radius-lg);
  overflow: hidden;
  opacity: 0;
  transform: translateY(20px);
  transition: border-color 0.4s, box-shadow 0.4s, transform 0.4s var(--ease-out-expo);
}

.workshop-card:hover {
  border-color: rgba(255,215,0,0.25);
  transform: translateY(-4px) !important;
  box-shadow: 0 10px 40px rgba(0,0,0,0.3);
}

.workshop-card__img-wrap {
  position: relative;
  overflow: hidden;
}

.workshop-card__img {
  width: 100%;
  height: 180px;
  object-fit: cover;
  display: block;
  transition: transform 0.6s var(--ease-out-expo);
}

.workshop-card:hover .workshop-card__img {
  transform: scale(1.05);
}

.workshop-card__overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(180deg, transparent 40%, rgba(0,0,0,0.8) 100%);
  display: flex;
  align-items: flex-end;
  padding: 1rem;
}

.workshop-card__name {
  font-family: var(--font-heading);
  font-size: var(--text-lg);
  font-weight: 700;
  color: var(--white);
}

.workshop-card__badge {
  position: absolute;
  top: 0.75rem;
  right: 0.75rem;
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  padding: 0.3rem 0.8rem;
  font-family: var(--font-heading);
  font-size: 0.6rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: var(--black);
  background: var(--gold);
  border-radius: var(--radius-full);
  box-shadow: 0 4px 12px var(--gold-glow);
  z-index: 3;
  animation: badgePulse 2s ease-in-out infinite;
}

@keyframes badgePulse {
  0%, 100% { box-shadow: 0 4px 12px var(--gold-glow); }
  50%       { box-shadow: 0 4px 24px rgba(255,215,0,0.4); }
}

.workshop-card__body {
  padding: 1.25rem;
}

.workshop-card__address {
  font-size: var(--text-sm);
  color: var(--gray);
  line-height: 1.6;
  margin-bottom: 1rem;
}

/* ── Mini map (mobile only) ── */
.workshop-card__mini-map-wrap {
  display: none;
  width: 100%;
  height: 150px;
  border-radius: var(--radius-md);
  overflow: hidden;
  margin-bottom: 1rem;
  border: 1px solid rgba(255,215,0,0.1);
}

.workshop-card__mini-map-wrap .leaflet-tile-pane {
  filter: brightness(1.25) contrast(1.2) saturate(0.8);
}

.workshop-card__mini-map {
  width: 100%;
  height: 100%;
}

/* ── Card action buttons ── */
.workshop-card__actions {
  display: flex;
  gap: 0.75rem;
  flex-wrap: wrap;
}

.workshop-card__btn {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  padding: 0.45rem 1rem;
  font-family: var(--font-heading);
  font-size: var(--text-xs);
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  border-radius: var(--radius-full);
  cursor: pointer;
  transition: all 0.3s;
  text-decoration: none;
}

.workshop-card__btn--map {
  color: var(--gold);
  background: var(--gold-dim);
  border: 1px solid rgba(255,215,0,0.2);
}

.workshop-card__btn--map:hover {
  background: rgba(255,215,0,0.15);
  border-color: var(--gold);
}

.workshop-card__btn--dir {
  color: var(--black);
  background: var(--gold);
  border: 1px solid var(--gold);
}

.workshop-card__btn--dir:hover {
  background: var(--gold-light);
  transform: translateY(-2px);
  box-shadow: 0 4px 16px var(--gold-glow);
}

.locations__loading {
  text-align: center;
  color: var(--gold);
  padding: 4rem 0;
  font-family: var(--font-heading);
  letter-spacing: 0.1em;
}

/* ── Responsive ── */
@media (max-width: 768px) {
  .locations__grid { grid-template-columns: 1fr; }
  .workshop-card__img { height: 150px; }

  .locations__big-map { display: none !important; }

  .workshop-card__mini-map-wrap { display: block !important; }
}
`

// ── Leaflet CDN loader ─────────────────────────────────────────────────────────
let leafletPromise = null

function loadLeaflet() {
  if (leafletPromise) return leafletPromise
  leafletPromise = new Promise((resolve, reject) => {
    if (window.L) { resolve(window.L); return }

    const link = document.createElement('link')
    link.rel = 'stylesheet'
    link.href = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css'
    document.head.appendChild(link)

    const script = document.createElement('script')
    script.src = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js'
    script.onload = () => resolve(window.L)
    script.onerror = reject
    document.head.appendChild(script)
  })
  return leafletPromise
}

// ── Gold SVG pin marker ────────────────────────────────────────────────────────
function makeGoldIcon(L, isNearest = false) {
  const w = isNearest ? 38 : 30
  const h = isNearest ? 50 : 40
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 38 50">
      <filter id="s"><feDropShadow dx="0" dy="2" stdDeviation="3" flood-color="rgba(0,0,0,0.5)"/></filter>
      <ellipse cx="19" cy="47" rx="7" ry="3" fill="rgba(0,0,0,0.3)"/>
      <path filter="url(#s)"
        d="M19 2C10.7 2 4 8.7 4 17c0 11 15 31 15 31S34 28 34 17C34 8.7 27.3 2 19 2z"
        fill="#FFD700" stroke="#b8860b" stroke-width="1.5"/>
      <circle cx="19" cy="17" r="6.5" fill="#0d0d0d" opacity="0.75"/>
      ${isNearest ? '<circle cx="19" cy="17" r="3" fill="#FFD700"/>' : ''}
    </svg>`
  return L.divIcon({
    html: svg,
    className: '',
    iconSize: [w, h],
    iconAnchor: [w / 2, h],
    popupAnchor: [0, -(h - 4)],
  })
}

// ── Dark basemap tile ──────────────────────────────────────────────────────────
// CartoDB Dark Matter — free, no API key.
const TILE_URL = 'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png'
const TILE_ATTR = '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; <a href="https://carto.com/">CARTO</a>'

// ── Build Google Maps direction URL ───────────────────────────────────────────
function dirUrl(branch) {
  return branch.lat && branch.lng
    ? `https://www.google.com/maps/dir/?api=1&destination=${branch.lat},${branch.lng}`
    : `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(branch.name + ' ' + branch.address)}`
}

// ── Build rich popup HTML (image + name + address + buttons) ──────────────────
function buildPopupHtml(branch, isNearest) {
  return `
    <div class="lp">
      <img class="lp__img" src="${branch.img}" alt="${branch.name}" loading="lazy" />
      <div class="lp__body">
        ${isNearest ? '<span class="lp__badge">📍 Nearest</span>' : ''}
        <div class="lp__name">${branch.name}</div>
        <div class="lp__address">${branch.address}</div>
        <div class="lp__actions">
          <a class="lp__btn lp__btn--place"
             href="${branch.googleBusiness}"
             target="_blank" rel="noopener noreferrer">
            ◆ View
          </a>
          <a class="lp__btn lp__btn--dir"
             href="${dirUrl(branch)}"
             target="_blank" rel="noopener noreferrer">
            ➤ Directions
          </a>
        </div>
      </div>
    </div>`
}

// ── Overview map hook ──────────────────────────────────────────────────────────
function useLeafletMap(containerId, branches, nearestIdx) {
  const mapRef = useRef(null)

  useEffect(() => {
    const valid = branches.filter(b => b.lat && b.lng)
    if (valid.length === 0) return

    loadLeaflet().then(L => {
      if (mapRef.current) { mapRef.current.remove(); mapRef.current = null }

      const el = document.getElementById(containerId)
      if (!el) return

      const lats = valid.map(b => b.lat)
      const lngs = valid.map(b => b.lng)
      const cLat = (Math.min(...lats) + Math.max(...lats)) / 2
      const cLng = (Math.min(...lngs) + Math.max(...lngs)) / 2

      const map = L.map(el, {
        center: [cLat, cLng],
        zoom: 11,
        zoomControl: true,
        scrollWheelZoom: false,
      })
      mapRef.current = map

      L.tileLayer(TILE_URL, { attribution: TILE_ATTR, subdomains: 'abcd', maxZoom: 19 }).addTo(map)

      valid.forEach((branch, i) => {
        const isNearest = i === nearestIdx
        L.marker([branch.lat, branch.lng], { icon: makeGoldIcon(L, isNearest) })
          .addTo(map)
          .bindPopup(buildPopupHtml(branch, isNearest), {
            maxWidth: 260,
            minWidth: 240,
            className: '',
          })
      })

      if (valid.length > 1) {
        map.fitBounds(L.latLngBounds(valid.map(b => [b.lat, b.lng])), { padding: [48, 48] })
      }
    })

    return () => { if (mapRef.current) { mapRef.current.remove(); mapRef.current = null } }
  }, [containerId, branches, nearestIdx])
}

// ── Mini map per card (mobile) ─────────────────────────────────────────────────
function MiniLeafletMap({ branch, isNearest }) {
  const id = `mini-map-${branch.id}`

  useEffect(() => {
    if (!branch.lat || !branch.lng) return

    loadLeaflet().then(L => {
      const el = document.getElementById(id)
      if (!el) return

      if (el._leafletInstance) { el._leafletInstance.remove(); el._leafletInstance = null }

      const map = L.map(el, {
        center: [branch.lat, branch.lng],
        zoom: 15,
        zoomControl: false,
        scrollWheelZoom: false,
        dragging: false,
        touchZoom: false,
        doubleClickZoom: false,
        attributionControl: false,
      })

      L.tileLayer(TILE_URL, { subdomains: 'abcd', maxZoom: 19 }).addTo(map)
      L.marker([branch.lat, branch.lng], { icon: makeGoldIcon(L, isNearest) }).addTo(map)

      el._leafletInstance = map
    })

    return () => {
      const el = document.getElementById(id)
      if (el?._leafletInstance) { el._leafletInstance.remove(); el._leafletInstance = null }
    }
  }, [branch, isNearest, id])

  return (
    <div className="workshop-card__mini-map-wrap">
      <div id={id} className="workshop-card__mini-map" />
    </div>
  )
}

// ── Haversine ─────────────────────────────────────────────────────────────────
function haversine(lat1, lon1, lat2, lon2) {
  const R = 6371, dLat = (lat2 - lat1) * Math.PI / 180, dLon = (lon2 - lon1) * Math.PI / 180
  const a = Math.sin(dLat / 2) ** 2 + Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) * Math.sin(dLon / 2) ** 2
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))
}

// ── Main component ────────────────────────────────────────────────────────────
export default function Locations() {
  const sectionRef = useRef(null)
  const [branches, setBranches] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [nearestIdx, setNearestIdx] = useState(-1)

  // Fetch
  useEffect(() => {
    fetch('https://markindogroup.com/api/branch')
      .then(r => r.json())
      .then(json => {
        if (json.success && json.data) {
          setBranches(json.data.map(item => ({
            id: item.id,
            name: item.name,
            img: item.photo,
            address: item.address,
            googleBusiness: item.google_business,   // ← "Show Map" button
            lat: parseFloat(item.latitude) || null,
            lng: parseFloat(item.longitude) || null,
          })))
        }
      })
      .catch(err => console.error('Failed to load branches:', err))
      .finally(() => setIsLoading(false))
  }, [])

  // Nearest
  useEffect(() => {
    if (!branches.length || !('geolocation' in navigator)) return
    navigator.geolocation.getCurrentPosition(
      ({ coords: { latitude, longitude } }) => {
        let min = Infinity, idx = -1
        branches.forEach((b, i) => {
          if (!b.lat || !b.lng) return
          const d = haversine(latitude, longitude, b.lat, b.lng)
          if (d < min) { min = d; idx = i }
        })
        if (idx !== -1) setNearestIdx(idx)
      },
      () => { }
    )
  }, [branches])

  // Styles
  useEffect(() => {
    const s = document.createElement('style')
    s.textContent = css
    document.head.appendChild(s)
    return () => s.remove()
  }, [])

  // Overview map
  useLeafletMap('overview-leaflet-map', branches, nearestIdx)

  // GSAP
  useEffect(() => {
    if (isLoading || !branches.length) return
    const ctx = gsap.context(() => {
      gsap.registerPlugin(ScrollTrigger)
        ;['.locations__label', '.locations__title', '.locations__subtitle'].forEach((sel, i) =>
          gsap.to(sel, {
            opacity: 1,
            scrollTrigger: { trigger: sel, start: 'top 85%', toggleActions: 'play none none reverse' },
            duration: 1, delay: i * 0.15,
          })
        )
      gsap.to('.locations__big-map', {
        opacity: 1, y: 0,
        scrollTrigger: { trigger: '.locations__big-map', start: 'top 85%', toggleActions: 'play none none reverse' },
        duration: 1,
      })
      gsap.utils.toArray('.workshop-card').forEach((el, i) =>
        gsap.to(el, {
          opacity: 1, y: 0,
          scrollTrigger: { trigger: el, start: 'top 90%', toggleActions: 'play none none reverse' },
          duration: 0.8, delay: i * 0.1, ease: 'power3.out',
        })
      )
    }, sectionRef)
    return () => ctx.revert()
  }, [isLoading, branches])

  return (
    <section ref={sectionRef} className="locations" id="locations">
      <div className="locations__header">
        <div className="locations__label">Our Workshops</div>
        <h2 className="locations__title">Lokasi Kami</h2>
        <p className="locations__subtitle">
          {branches.length > 0 ? `${branches.length} cabang di Jabodetabek` : 'Memuat lokasi...'}
        </p>
      </div>

      {isLoading ? (
        <div className="locations__loading">Loading workshops...</div>
      ) : (
        <>
          {/* Overview map — desktop only */}
          <div className="locations__big-map">
            <div id="overview-leaflet-map" />
          </div>

          {/* Branch cards */}
          <div className="locations__grid">
            {branches.map((branch, i) => (
              <div key={branch.id} className="workshop-card">
                <div className="workshop-card__img-wrap">
                  <img className="workshop-card__img" src={branch.img} alt={branch.name} loading="lazy" />
                  <div className="workshop-card__overlay">
                    <span className="workshop-card__name">{branch.name}</span>
                  </div>
                  {nearestIdx === i && (
                    <div className="workshop-card__badge">📍 Nearest</div>
                  )}
                </div>

                <div className="workshop-card__body">
                  <p className="workshop-card__address">{branch.address}</p>

                  {/* Mini map — mobile only */}
                  <MiniLeafletMap branch={branch} isNearest={nearestIdx === i} />

                  <div className="workshop-card__actions">
                    {/* Opens Google Maps place page */}
                    <a
                      className="workshop-card__btn workshop-card__btn--map"
                      href={branch.googleBusiness}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      ◆ Show Map
                    </a>

                    {/* Opens Google Maps navigation to branch coordinates */}
                    <a
                      className="workshop-card__btn workshop-card__btn--dir"
                      href={dirUrl(branch)}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      ➤ Get Direction
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </section>
  )
}