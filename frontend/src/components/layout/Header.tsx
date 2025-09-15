// components/layout/Header.tsx
'use client'
import { useState, useEffect } from 'react'
import Link from 'next/link'
import { useHydrationSafeTranslation } from '@/hooks/useHydrationSafeTranslation'

const Header = () => {
  const [isSearchOpen, setIsSearchOpen] = useState(false)
  const [isServicesOpen, setIsServicesOpen] = useState(false)
  const { t, i18n, isHydrated } = useHydrationSafeTranslation()

  useEffect(() => {
    document.documentElement.lang = i18n.language;
    document.documentElement.dir = i18n.language === 'ar' ? 'rtl' : 'ltr';
  }, [i18n.language]);

  const handleLanguageChange = () => {
    const newLang = i18n.language === 'en' ? 'ar' : 'en';
    i18n.changeLanguage(newLang);
  };

  // Services data - this would come from Strapi in a real implementation
  const servicesData = [
    {
      category: 'Column 1',
      services: [
        'services.legal-consultation-services',
        'services.foreign-investment-services',
        'services.contracts',
        'services.notarization',
        'services.insurance'
      ]
    },
    {
      category: 'Column 2',
      services: [
        'services.defense-in-all-cases',
        'services.banks-and-financial-institutions',
        'services.corporate-governance-services',
        'services.companies-liquidation',
        'services.internal-regulations-for-companies'
      ]
    },
    {
      category: 'Column 3',
      services: [
        'services.services-for-companies-and-institutions',
        'services.arbitration',
        'services.intellectual-property',
        'services.corporate-restructuring-and-reorganization'
      ]
    },
    {
      category: 'Column 4',
      services: [
        'services.establishing-national-and-foreign-companies',
        'services.commercial-agencies',
        'services.supporting-vision-2030',
        'services.estates'
      ]
    }
  ]

  return (
    <>
      <nav className="absolute top-0 left-0 right-0 z-50 bg-black/20 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo - Appears inline with nav links only when dropdown is open */}
            <div className="flex-shrink-0">
              {isServicesOpen && (
                <img 
                  src="/logo.png" 
                  alt="Logo" 
                  className="h-12 w-auto"
                />
              )}
            </div>

            {/* Navigation Links */}
            <div className="hidden md:block">
              <div className="ml-10 flex items-baseline space-x-8">
                <Link
                  href="/about"
                  className="text-white hover:text-amber-200 px-3 py-2 text-sm font-medium transition-colors"
                >
                  {t('header.about')}
                </Link>
                
                {/* Services Dropdown */}
                <div className="relative">
                  <button
                    onClick={() => setIsServicesOpen(!isServicesOpen)}
                    onMouseEnter={() => setIsServicesOpen(true)}
                    className="text-white hover:text-amber-200 px-3 py-2 text-sm font-medium transition-colors flex items-center"
                  >
                    {t('header.services')}
                    <svg 
                      className={`w-4 h-4 ml-1 transition-transform ${isServicesOpen ? 'rotate-180' : ''}`}
                      fill="none" 
                      stroke="currentColor" 
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>
                </div>

                <Link
                  href="/team"
                  className="text-white hover:text-amber-200 px-3 py-2 text-sm font-medium transition-colors"
                >
                  {t('header.team')}
                </Link>
                <Link
                  href="/blog"
                  className="text-white hover:text-amber-200 px-3 py-2 text-sm font-medium transition-colors"
                >
                  {t('header.blogs')}
                </Link>
                <Link
                  href="/contact"
                  className="text-white hover:text-amber-200 px-3 py-2 text-sm font-medium transition-colors"
                >
                  {t('header.contact')}
                </Link>
              </div>
            </div>

            {/* Right Side - Language, Book Appointment */}
            <div className="flex items-center space-x-4">
              {/* Language Toggle */}
              <div className="text-white text-sm flex items-center">
                <button onClick={handleLanguageChange} className="hover:text-amber-200 transition-colors flex items-center">
                  {isHydrated ? (i18n.language === 'en' ? 'العربية' : 'English') : '...'}
                </button>
              </div>

              {/* Book Appointment Button */}
              <button className="bg-transparent border border-white text-white px-4 py-2 text-sm rounded hover:bg-white hover:text-amber-900 transition-all duration-300">
                {t('header.appointment')}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Services Dropdown Overlay - Static position, 60% of hero section height */}
      {isServicesOpen && (
        <div 
          className="absolute top-0 left-0 right-0 z-40 bg-amber-900/95 backdrop-blur-sm"
          style={{ height: '60vh' }}
          onMouseLeave={() => setIsServicesOpen(false)}
        >
          {/* Dropdown Content */}
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-8">
            {/* Services Grid */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              {servicesData.map((column, columnIndex) => (
                <div key={columnIndex} className="space-y-4">
                  {column.services.map((service, serviceIndex) => (
                    <Link
                      key={serviceIndex}
                      href={`/services/${service.toLowerCase().replace(/\s+/g, '-').replace(/[^\w-]/g, '')}`}
                      className="block text-white hover:text-amber-200 transition-colors text-sm leading-relaxed"
                      onClick={() => setIsServicesOpen(false)}
                    >
                      {t(service)}
                    </Link>
                  ))}
                </div>
              ))}
            </div>
            
            {/* Read More Button */}
            <div className="mt-8">
              <Link
                href="/services"
                className="inline-block bg-white text-amber-900 px-6 py-3 text-sm font-medium rounded hover:bg-amber-100 transition-all duration-300"
                onClick={() => setIsServicesOpen(false)}
              >
                {t('header.readMore')}
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* Search Overlay (if needed later) */}
      {isSearchOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 flex items-start justify-center pt-20">
          <div className="bg-white rounded-lg p-6 w-full max-w-2xl mx-4">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-semibold text-gray-900">{t('common.search')}</h3>
              <button 
                onClick={() => setIsSearchOpen(false)}
                className="text-gray-500 hover:text-gray-700"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            <input
              type="text"
              placeholder={t('common.searchPlaceholder')}
              className="w-full p-3 border border-gray-300 rounded focus:outline-none focus:border-amber-500"
              autoFocus
            />
          </div>
        </div>
      )}
    </>
  )
}

export default Header
