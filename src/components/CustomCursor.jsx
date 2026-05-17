import React, { useEffect, useRef, useState } from 'react'

const styles = {
  cursor: {
    position: 'fixed',
    width: '40px',
    height: '40px',
    borderRadius: '50%',
    border: '2px solid #FFD700',
    pointerEvents: 'none',
    zIndex: 99999,
    transform: 'translate(-50%, -50%)',
    transition: 'width 0.3s cubic-bezier(0.16, 1, 0.3, 1), height 0.3s cubic-bezier(0.16, 1, 0.3, 1), border-color 0.3s, background 0.3s, opacity 0.3s',
    mixBlendMode: 'difference',
    willChange: 'transform',
  },
  dot: {
    position: 'fixed',
    width: '6px',
    height: '6px',
    borderRadius: '50%',
    background: '#FFD700',
    pointerEvents: 'none',
    zIndex: 99999,
    transform: 'translate(-50%, -50%)',
    willChange: 'transform',
  },
}

export default function CustomCursor() {
  const cursorRef = useRef(null)
  const dotRef = useRef(null)
  const [isTouch, setIsTouch] = useState(false)

  useEffect(() => {
    // Detect touch device
    if (window.matchMedia('(pointer: coarse)').matches) {
      setIsTouch(true)
      return
    }

    let mouseX = 0, mouseY = 0
    let cursorX = 0, cursorY = 0

    const onMouseMove = (e) => {
      mouseX = e.clientX
      mouseY = e.clientY

      // Dot follows instantly
      if (dotRef.current) {
        dotRef.current.style.left = mouseX + 'px'
        dotRef.current.style.top = mouseY + 'px'
      }
    }

    const animate = () => {
      // Smooth follow for ring
      cursorX += (mouseX - cursorX) * 0.15
      cursorY += (mouseY - cursorY) * 0.15

      if (cursorRef.current) {
        cursorRef.current.style.left = cursorX + 'px'
        cursorRef.current.style.top = cursorY + 'px'
      }

      requestAnimationFrame(animate)
    }

    const onMouseEnterInteractive = () => {
      if (cursorRef.current) {
        cursorRef.current.style.width = '60px'
        cursorRef.current.style.height = '60px'
        cursorRef.current.style.borderColor = '#FFE44D'
        cursorRef.current.style.background = 'rgba(255, 215, 0, 0.08)'
      }
    }

    const onMouseLeaveInteractive = () => {
      if (cursorRef.current) {
        cursorRef.current.style.width = '40px'
        cursorRef.current.style.height = '40px'
        cursorRef.current.style.borderColor = '#FFD700'
        cursorRef.current.style.background = 'transparent'
      }
    }

    window.addEventListener('mousemove', onMouseMove)
    animate()

    // Observe interactive elements
    const observer = new MutationObserver(() => {
      document.querySelectorAll('a, button, [data-cursor="pointer"], input, .glass-card, .magnetic').forEach(el => {
        el.removeEventListener('mouseenter', onMouseEnterInteractive)
        el.removeEventListener('mouseleave', onMouseLeaveInteractive)
        el.addEventListener('mouseenter', onMouseEnterInteractive)
        el.addEventListener('mouseleave', onMouseLeaveInteractive)
      })
    })

    observer.observe(document.body, { childList: true, subtree: true })

    // Initial bind
    document.querySelectorAll('a, button, [data-cursor="pointer"], input, .glass-card, .magnetic').forEach(el => {
      el.addEventListener('mouseenter', onMouseEnterInteractive)
      el.addEventListener('mouseleave', onMouseLeaveInteractive)
    })

    return () => {
      window.removeEventListener('mousemove', onMouseMove)
      observer.disconnect()
    }
  }, [isTouch])

  if (isTouch) return null

  return (
    <>
      <div ref={cursorRef} style={styles.cursor} aria-hidden="true" />
      <div ref={dotRef} style={styles.dot} aria-hidden="true" />
    </>
  )
}
