import React, { useEffect, useRef } from 'react'
import gsap from 'gsap'

const styles = {
  overlay: {
    position: 'fixed',
    inset: 0,
    zIndex: 10000,
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    background: '#0A0A0A',
    transition: 'opacity 0.8s cubic-bezier(0.16, 1, 0.3, 1), visibility 0.8s',
  },
  logo: {
    // 1. Updated sizing for an image instead of text
    width: 'clamp(150px, 20vw, 250px)',
    height: 'auto',
    objectFit: 'contain',
    marginBottom: '2rem',
    // 2. Kept the initial animation states
    opacity: 0,
    transform: 'translateY(20px)',
  },
  barContainer: {
    width: 'clamp(200px, 40vw, 400px)',
    height: '2px',
    background: 'rgba(255, 215, 0, 0.15)',
    borderRadius: '999px',
    overflow: 'hidden',
    opacity: 0,
  },
  bar: {
    width: '0%',
    height: '100%',
    background: 'linear-gradient(90deg, #FFD700, #FFE44D)',
    borderRadius: '999px',
  },
  tagline: {
    fontFamily: 'Inter, sans-serif',
    fontSize: '0.75rem',
    color: 'rgba(255, 215, 0, 0.4)',
    letterSpacing: '0.3em',
    textTransform: 'uppercase',
    marginTop: '1.5rem',
    opacity: 0,
  },
}

export default function Loader({ isLoading }) {
  const overlayRef = useRef(null)
  const logoRef = useRef(null)
  const barRef = useRef(null)
  const barContainerRef = useRef(null)
  const taglineRef = useRef(null)

  useEffect(() => {
    const tl = gsap.timeline()

    tl.to(logoRef.current, {
      opacity: 1,
      y: 0,
      duration: 0.8,
      ease: 'power3.out',
    })
      .to(barContainerRef.current, {
        opacity: 1,
        duration: 0.4,
      }, '-=0.3')
      .to(taglineRef.current, {
        opacity: 1,
        duration: 0.4,
      }, '-=0.2')
      .to(barRef.current, {
        width: '100%',
        duration: 1.8,
        ease: 'power2.inOut',
      }, '-=0.3')

    return () => tl.kill()
  }, [])

  useEffect(() => {
    if (!isLoading && overlayRef.current) {
      gsap.to(overlayRef.current, {
        opacity: 0,
        duration: 0.8,
        ease: 'power3.inOut',
        onComplete: () => {
          if (overlayRef.current) {
            overlayRef.current.style.visibility = 'hidden'
            overlayRef.current.style.pointerEvents = 'none'
          }
        },
      })
    }
  }, [isLoading])

  return (
    <div ref={overlayRef} style={styles.overlay} aria-label="Loading">
      {/* Changed from <div> to <img> */}
      <img
        ref={logoRef}
        style={styles.logo}
        src="https://markindogroup.com/assets/home/img/stein-logo.png"
        alt="Stein Paint Protection Film"
      />
      <div ref={barContainerRef} style={styles.barContainer}>
        <div ref={barRef} style={styles.bar} />
      </div>
      <div ref={taglineRef} style={styles.tagline}>
        #1 German&apos;s Paint Protection Film
      </div>
    </div>
  )
}