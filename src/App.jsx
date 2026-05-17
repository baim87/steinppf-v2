import React, { useEffect, useRef, useState, useCallback } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import { getUserLocation } from './utils/analytics'

// Sections
import Loader from './components/Loader'
import CustomCursor from './components/CustomCursor'
import Navbar from './components/Navbar'
import Hero from './sections/Hero'
import Philosophy from './sections/Philosophy'
import Features from './sections/Features'
import Vehicles from './sections/Vehicles'
import Portfolio from './sections/Portfolio'
import Pricing from './sections/Pricing'
import Demo from './sections/Demo'
import Warranty from './sections/Warranty'
import PublicFigures from './sections/PublicFigures'
import Locations from './sections/Locations'
import VideoList from './sections/VideoList'
import Financing from './sections/Financing'
import OnGuard from './sections/OnGuard'
import Footer from './sections/Footer'
import BottomCTA from './components/BottomCTA'

gsap.registerPlugin(ScrollTrigger)

export default function App() {
  const [isLoading, setIsLoading] = useState(true)
  const lenisRef = useRef(null)

  useEffect(() => {
    // Initialize Lenis smooth scroll
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      smoothWheel: true,
    })
    lenisRef.current = lenis

    // Sync Lenis with GSAP ScrollTrigger
    lenis.on('scroll', ScrollTrigger.update)
    gsap.ticker.add((time) => {
      lenis.raf(time * 1000)
    })
    gsap.ticker.lagSmoothing(0)

    // Get user location for analytics
    getUserLocation()

    // Simulate loading
    const timer = setTimeout(() => {
      setIsLoading(false)
      document.body.classList.remove('is-loading')
    }, 2800)

    return () => {
      clearTimeout(timer)
      lenis.destroy()
      gsap.ticker.remove(lenis.raf)
    }
  }, [])

  // Refresh ScrollTrigger after loading completes
  useEffect(() => {
    if (!isLoading) {
      ScrollTrigger.refresh()
    }
  }, [isLoading])

  return (
    <>
      <Loader isLoading={isLoading} />
      <CustomCursor />
      <div className="film-grain" aria-hidden="true" />

      {!isLoading && (
        <>
          <Navbar />
          <main>
            <Hero />
            <Philosophy />
            <Features />
            <Vehicles />
            <Portfolio />
            <Pricing />
            <Demo />
            <Warranty />
            <PublicFigures />
            <Locations />
            <VideoList />
            <Financing />
            <OnGuard />
          </main>
          <Footer />
          <BottomCTA />
        </>
      )}
    </>
  )
}
