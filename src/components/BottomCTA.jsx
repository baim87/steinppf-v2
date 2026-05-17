import React from 'react'
import { orderWa } from '../utils/analytics'

const css = `
.bottom-cta {
  position: fixed;
  bottom: 0;
  left: 0;
  width: 100%;
  z-index: 900;
  display: flex;
  gap: 0;
  padding: 0;
}

.bottom-cta__btn {
  flex: 1;
  padding: 1rem;
  font-family: var(--font-heading);
  font-size: 0.85rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  text-align: center;
  transition: all 0.3s var(--ease-out-expo);
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  text-decoration: none;
  cursor: pointer;
}

.bottom-cta__btn--wa {
  background: var(--gold);
  color: var(--black);
}

.bottom-cta__btn--wa:hover {
  background: var(--gold-light);
}

.bottom-cta__btn--call {
  background: var(--black);
  color: var(--gold);
  border-top: 1px solid rgba(255, 215, 0, 0.2);
}

.bottom-cta__btn--call:hover {
  background: rgba(20,20,20,1);
}
`

export default function BottomCTA() {
  React.useEffect(() => {
    const style = document.createElement('style')
    style.textContent = css
    document.head.appendChild(style)
    return () => style.remove()
  }, [])

  return (
    <div className="bottom-cta">
      <a
        href="https://mauorder.online/telp-cs-steinppf"
        className="bottom-cta__btn bottom-cta__btn--call"
      >
        Call Now
      </a>
      <a
        href="#"
        className="bottom-cta__btn bottom-cta__btn--wa"
        onClick={(e) => { e.preventDefault(); orderWa() }}
      >
        Whatsapp Now
      </a>
    </div>
  )
}
