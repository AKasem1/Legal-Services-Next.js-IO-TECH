// components/sections/ClientTestimonials.tsx
'use client'
import { useState } from 'react'
import { useHydrationSafeTranslation } from '@/hooks/useHydrationSafeTranslation'

interface Testimonial {
  id: number
  name: string
  position: string
  company: string
  testimonial: string
  image: string
}

const ClientTestimonials = ({ testimonials }: { testimonials: Testimonial[] }) => {
  const [currentTestimonial, setCurrentTestimonial] = useState(0)
  const { t, i18n } = useHydrationSafeTranslation()

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % testimonials.length)
  }

  const prevTestimonial = () => {
    setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }

  const currentData = testimonials[currentTestimonial] || {
    name: t('testimonials.default.name'),
    position: t('testimonials.default.position'),
    company: t('testimonials.default.company'),
    testimonial: t('testimonials.default.testimonial'),
    image: "/api/placeholder/200/200"
  }

  return (
    <section className="py-20 bg-amber-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-8">
            {t('testimonials.title')}
          </h2>
          <p className="text-lg text-amber-100 max-w-3xl leading-relaxed">
            {t('testimonials.description')}
          </p>
        </div>

        {/* Testimonial Content */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Client Photo */}
          <div className="lg:col-span-4">
            <div className="relative">
              <div className="w-80 h-80 mx-auto lg:mx-0 rounded-lg overflow-hidden">
                <img
                  src={currentData.image}
                  alt={currentData.name}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* Testimonial Text */}
          <div className="lg:col-span-8">
            <div className="text-white">
              <blockquote className="text-xl md:text-2xl font-light leading-relaxed mb-8 italic">
                "{currentData.testimonial}"
              </blockquote>
              
              <div className="mb-8">
                <h4 className="text-2xl font-bold mb-2">
                  {currentData.name}
                </h4>
                <p className="text-amber-200">
                  {currentData.position}/{currentData.company}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <div className="flex justify-end mt-12 space-x-4">
          <button
            onClick={prevTestimonial}
            className="w-12 h-12 rounded-full bg-amber-800 hover:bg-amber-700 flex items-center justify-center text-white transition-colors"
          >
            <svg className={`w-6 h-6 ${i18n.language === 'ar' ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          
          <button
            onClick={nextTestimonial}
            className="w-12 h-12 rounded-full bg-white hover:bg-gray-100 flex items-center justify-center text-amber-900 transition-colors"
          >
            <svg className={`w-6 h-6 ${i18n.language === 'ar' ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  )
}

export default ClientTestimonials
