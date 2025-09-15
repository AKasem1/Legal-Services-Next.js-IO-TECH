// components/sections/HeroSection.tsx
'use client'
import { useState, useEffect } from 'react'
import { useHydrationSafeTranslation } from '@/hooks/useHydrationSafeTranslation'
import Link from 'next/link'

export interface HeroSlide {
  id: number
  title: string
  description: string
  backgroundImage: string
  ctaText: string
  ctaLink: string
}

const HeroSection = ({ slides = [] }: { slides?: HeroSlide[] }) => {
  const [isClient, setIsClient] = useState(false)
  const [currentSlide, setCurrentSlide] = useState(0)
  const [isAutoSliding, setIsAutoSliding] = useState(true)
  const { t } = useHydrationSafeTranslation()

  // Set client-side flag on mount
  useEffect(() => {
    setIsClient(true)
  }, [])

  // Auto-slide functionality
  useEffect(() => {
    if (!isClient || slides.length <= 1 || !isAutoSliding) return

    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length)
    }, 5000) // Auto-slide every 5 seconds

    return () => clearInterval(timer)
  }, [isClient, slides.length, isAutoSliding])

  // Pause auto-slide when user interacts with navigation
  const handleNavigation = (slideIndex: number) => {
    setCurrentSlide(slideIndex)
    setIsAutoSliding(false)
    // Re-enable auto-slide after 10 seconds of inactivity
    setTimeout(() => setIsAutoSliding(true), 10000)
  }

  // Default slide with translations
  const defaultSlide: HeroSlide = {
    id: 0,
    title: t('hero.title') || 'Expert Legal Solutions',
    description: t('hero.description') || 'Professional legal services tailored to your needs',
    backgroundImage: "/hero-bg.jpg",
    ctaText: t('hero.cta') || 'Get Started',
    ctaLink: "/contact"
  }

  const currentSlideData = isClient && slides.length > 0 ? slides[currentSlide] : defaultSlide

  // Show loading state on server
  if (!isClient) {
    return (
      <section className="relative h-screen bg-amber-100">
        <div className="absolute inset-0 bg-amber-50 animate-pulse"></div>
      </section>
    )
  }

  return (
    <section className="relative h-screen overflow-hidden bg-amber-900">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0">
        {currentSlideData.backgroundImage && (
          <div
            className="w-full h-full bg-cover bg-center bg-no-repeat transition-opacity duration-1000"
            style={{ backgroundImage: `url(${currentSlideData.backgroundImage})` }}
          />
        )}
        <div className="absolute inset-0 bg-amber-900/70" />
      </div>

      {/* Content */}
      <div className="relative z-10 flex items-center h-full">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left Side - Text Content */}
            <div className="text-white text-center lg:text-left">
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-6 leading-tight">
                {currentSlideData.title}
              </h1>
              <p className="text-lg md:text-xl mb-8 leading-relaxed opacity-90 max-w-2xl mx-auto lg:mx-0">
                {currentSlideData.description}
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Link 
                  href={currentSlideData.ctaLink}
                  className="bg-amber-600 hover:bg-amber-700 text-white px-8 py-4 text-lg font-semibold rounded-lg transition-all duration-300 transform hover:scale-105 text-center"
                >
                  {currentSlideData.ctaText}
                </Link>
                <Link 
                  href="/services"
                  className="bg-white/10 hover:bg-white/20 text-white border border-white/20 px-8 py-4 text-lg font-semibold rounded-lg transition-all duration-300 transform hover:scale-105 text-center"
                >
                  {t('hero.learnMore') || 'Learn More'}
                </Link>
              </div>
            </div>

            {/* Right Side - Optional Image */}
            <div className="hidden lg:flex justify-center">
              <div className="relative">
                <div className="w-full max-w-md h-96 bg-amber-800/30 backdrop-blur-sm rounded-2xl overflow-hidden border-2 border-amber-500/20 shadow-2xl">
                  <img
                    src="/hero-image.png"
                    alt="Legal Services"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Navigation Arrows - Only show if multiple slides */}
        {slides.length > 1 && (
          <>
            <button
              onClick={() => handleNavigation(currentSlide > 0 ? currentSlide - 1 : slides.length - 1)}
              className="absolute left-4 md:left-8 top-1/2 transform -translate-y-1/2 text-white hover:text-amber-300 transition-colors p-2 bg-black/20 rounded-full backdrop-blur-sm"
              aria-label="Previous slide"
            >
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>

            <button
              onClick={() => handleNavigation((currentSlide + 1) % slides.length)}
              className="absolute right-4 md:right-8 top-1/2 transform -translate-y-1/2 text-white hover:text-amber-300 transition-colors p-2 bg-black/20 rounded-full backdrop-blur-sm"
              aria-label="Next slide"
            >
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </>
        )}

        {/* Slide Indicators - Only show if multiple slides */}
        {slides.length > 1 && (
          <div className="absolute left-1/2 -translate-x-1/2 bottom-8 flex space-x-3">
            {slides.map((_, index) => (
              <button
                key={index}
                onClick={() => handleNavigation(index)}
                className={`w-3 h-3 rounded-full transition-all ${
                  index === currentSlide ? 'bg-amber-500 w-8' : 'bg-white/50 hover:bg-white/75'
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  )
}

export default HeroSection
