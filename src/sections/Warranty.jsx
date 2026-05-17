import React, { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { fetchWarrantyData } from '../utils/analytics'

const css = `
.warranty {
  position: relative;
  min-height: 80vh;
  background: linear-gradient(180deg, var(--black) 0%, var(--black-light) 100%);
  padding: var(--space-xl) var(--space-md);
  display: flex;
  align-items: center;
  justify-content: center;
}

.warranty__container {
  max-width: 600px;
  width: 100%;
  text-align: center;
}

.warranty__logo-row {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 1rem;
  margin-bottom: 2rem;
  opacity: 0;
}

.warranty__logo-row img {
  height: 36px;
  object-fit: contain;
}

.warranty__logo-row h2 {
  font-family: var(--font-heading);
  font-size: var(--text-2xl);
  font-weight: 700;
  color: var(--white);
}

.warranty__input-group {
  display: flex;
  gap: 0.75rem;
  margin-bottom: 2rem;
  opacity: 0;
}

.warranty__input {
  flex: 1;
  padding: 0.9rem 1.2rem;
  font-family: var(--font-body);
  font-size: var(--text-base);
  color: var(--white);
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 215, 0, 0.15);
  border-radius: var(--radius-lg);
  outline: none;
  transition: border-color 0.3s, box-shadow 0.3s;
}

.warranty__input:focus {
  border-color: var(--gold);
  box-shadow: 0 0 20px rgba(255, 215, 0, 0.1);
}

.warranty__input::placeholder {
  color: var(--gray);
}

.warranty__result {
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid rgba(255, 215, 0, 0.15);
  border-radius: var(--radius-xl);
  padding: 2rem;
  text-align: left;
  animation: fadeIn 0.5s ease;
}

@keyframes fadeIn {
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
}

.warranty__result-badge {
  display: inline-block;
  padding: 0.3rem 0.8rem;
  background: var(--gold);
  color: var(--black);
  font-family: var(--font-heading);
  font-size: var(--text-xs);
  font-weight: 600;
  border-radius: var(--radius-full);
  margin-bottom: 1rem;
}

.warranty__result-row {
  display: flex;
  justify-content: space-between;
  padding: 0.75rem 0;
  border-bottom: 1px solid rgba(255, 255, 255, 0.05);
}

.warranty__result-label {
  font-size: var(--text-sm);
  color: var(--gray);
}

.warranty__result-value {
  font-size: var(--text-sm);
  color: var(--white);
  font-weight: 500;
}

.warranty__success {
  text-align: center;
  padding-top: 1rem;
  font-size: var(--text-sm);
  color: var(--gold);
}

.warranty__error {
  text-align: center;
  padding: 1.5rem;
  color: #ef4444;
  font-size: var(--text-base);
  background: rgba(239, 68, 68, 0.05);
  border: 1px solid rgba(239, 68, 68, 0.15);
  border-radius: var(--radius-lg);
  animation: fadeIn 0.5s ease;
}
`

export default function Warranty() {
  const sectionRef = useRef(null)
  const [code, setCode] = useState('')
  const [result, setResult] = useState(null)
  const [error, setError] = useState(null)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    const style = document.createElement('style')
    style.textContent = css
    document.head.appendChild(style)

    const ctx = gsap.context(() => {
      gsap.to('.warranty__logo-row', {
        opacity: 1,
        scrollTrigger: { trigger: '.warranty__logo-row', start: 'top 85%', toggleActions: 'play none none reverse' },
        duration: 1,
      })

      gsap.to('.warranty__input-group', {
        opacity: 1,
        scrollTrigger: { trigger: '.warranty__input-group', start: 'top 90%', toggleActions: 'play none none reverse' },
        duration: 1,
        delay: 0.2,
      })
    }, sectionRef)

    return () => { style.remove(); ctx.revert() }
  }, [])

  const handleSubmit = async () => {
    if (!code.trim()) return
    setLoading(true)
    setError(null)
    setResult(null)

    const data = await fetchWarrantyData(code)
    setLoading(false)

    if (data.success) {
      setResult(data)
    } else {
      setError(data.message)
    }
  }

  return (
    <section ref={sectionRef} className="warranty" id="warranty">
      <div className="warranty__container">
        <div className="warranty__logo-row">
          <img src="https://markindogroup.com/assets/home/img/stein-logo.png" alt="Stein Guard" />
          <h2>e-Warranty</h2>
        </div>

        <div className="warranty__input-group">
          <input
            className="warranty__input"
            type="text"
            value={code}
            onChange={e => setCode(e.target.value)}
            placeholder="Input the warranty code here"
            onKeyDown={e => e.key === 'Enter' && handleSubmit()}
          />
          <button className="btn-primary" onClick={handleSubmit} disabled={loading}>
            {loading ? '...' : 'SUBMIT'}
          </button>
        </div>

        {result && (
          <div className="warranty__result">
            <div className="warranty__result-badge">#{result.invoice_no}</div>
            <div className="warranty__result-row">
              <span className="warranty__result-label">Customer</span>
              <span className="warranty__result-value">{result.name_customer}</span>
            </div>
            <div className="warranty__result-row">
              <span className="warranty__result-label">Phone</span>
              <span className="warranty__result-value">{result.phone_number}</span>
            </div>
            <div className="warranty__result-row">
              <span className="warranty__result-label">Vehicle</span>
              <span className="warranty__result-value">{result.mobil}</span>
            </div>
            <div className="warranty__result-row">
              <span className="warranty__result-label">Plate</span>
              <span className="warranty__result-value">{result.plat}</span>
            </div>
            <div className="warranty__result-row" style={{ borderBottom: 'none' }}>
              <span className="warranty__result-label">Packages</span>
              <span className="warranty__result-value">{result.packages.join(', ')}</span>
            </div>
            <div className="warranty__success">
              Warranty Anda sudah aktif. Terima kasih sudah menggunakan jasa Stein by{' '}
              <a href="https://markindogroup.com" target="_blank" rel="noopener noreferrer" style={{ textDecoration: 'underline' }}>
                Markindo Group
              </a>.
            </div>
          </div>
        )}

        {error && <div className="warranty__error">{error}</div>}
      </div>
    </section>
  )
}
