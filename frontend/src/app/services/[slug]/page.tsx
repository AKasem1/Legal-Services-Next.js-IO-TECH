// app/services/[slug]/page.tsx
'use client';

import { use } from 'react';
import Link from 'next/link';
import { ArrowLeft, Phone, Mail, Calendar } from 'lucide-react';
import { useHydrationSafeTranslation } from '@/hooks/useHydrationSafeTranslation';

interface ServiceContent {
  title: string;
  description: string;
  imageUrl: string;
}

export default function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params);
  const { t, isHydrated } = useHydrationSafeTranslation();

  // Show loading skeleton during hydration
  if (!isHydrated) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="container mx-auto px-4 py-8">
          <div className="animate-pulse">
            <div className="h-8 bg-gray-200 rounded w-32 mb-6"></div>
            <div className="h-12 bg-gray-200 rounded w-3/4 mb-4"></div>
            <div className="h-80 bg-gray-200 rounded mb-8"></div>
            <div className="space-y-4">
              <div className="h-4 bg-gray-200 rounded w-full"></div>
              <div className="h-4 bg-gray-200 rounded w-5/6"></div>
              <div className="h-4 bg-gray-200 rounded w-4/6"></div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Compute service data directly during render (no useEffect needed)
  const titleKey = `services.${slug.replace(/-/g, '_')}`;
  const descriptionKey = `services.${slug.replace(/-/g, '_')}_description`;
  
  const service: ServiceContent = {
    title: t(titleKey) || slug.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase()),
    description: t(descriptionKey) || 'Service description coming soon.',
    imageUrl: `/api/placeholder/1200/600`,
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="relative bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 text-white">
        <div className="container mx-auto px-4 py-16">
          {/* Back Button */}
          <Link 
            href="/" 
            className="inline-flex items-center text-amber-300 hover:text-amber-400 transition-colors mb-8 group"
          >
            <ArrowLeft className="w-5 h-5 mr-2 group-hover:-translate-x-1 transition-transform" />
            {t('common.back') || 'Back to Home'}
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
                {service.title}
              </h1>
              <p className="text-xl text-gray-300 mb-8 leading-relaxed">
                {service.description}
              </p>
              
              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4">
                <Link 
                  href="/contact"
                  className="bg-amber-500 hover:bg-amber-600 text-white px-8 py-3 rounded-lg font-semibold transition-colors text-center inline-flex items-center justify-center"
                >
                  <Calendar className="w-5 h-5 mr-2" />
                  {t('header.appointment') || 'Book Appointment'}
                </Link>
                <Link 
                  href="/contact"
                  className="border-2 border-amber-500 text-amber-500 hover:bg-amber-500 hover:text-white px-8 py-3 rounded-lg font-semibold transition-colors text-center inline-flex items-center justify-center"
                >
                  <Phone className="w-5 h-5 mr-2" />
                  {t('contact.title') || 'Contact Us'}
                </Link>
              </div>
            </div>

            <div className="relative">
              <img 
                src={service.imageUrl} 
                alt={service.title}
                className="rounded-2xl shadow-2xl w-full h-96 object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent rounded-2xl"></div>
            </div>
          </div>
        </div>
      </div>

      {/* Content Section */}
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Main Content */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                {service.description || 'Service Overview'}
              </h2>
              <div className="prose prose-lg max-w-none text-gray-600 leading-relaxed">
                <p className="mb-4">{service.description}</p>
                <p className="mb-4">
                  Our experienced legal team provides comprehensive support tailored to your specific needs. 
                  We understand the complexities of legal matters and are committed to delivering exceptional results.
                </p>
                <p>
                  With years of expertise in this field, we ensure that all legal requirements are met while 
                  protecting your interests throughout the process.
                </p>
              </div>
            </div>

            {/* Features */}
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">
                {t('services.features') || 'Key Features'}
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {[
                  'Expert Legal Guidance',
                  'Comprehensive Documentation', 
                  'Timely Delivery',
                  'Ongoing Support'
                ].map((feature, index) => (
                  <div key={index} className="flex items-center">
                    <div className="w-2 h-2 bg-amber-500 rounded-full mr-3"></div>
                    <span className="text-gray-700">{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-lg p-8 sticky top-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">
                {t('services.contact') || 'Get Started'}
              </h3>
              
              <div className="space-y-4 mb-8">
                <div className="flex items-center text-gray-600">
                  <Phone className="w-5 h-5 mr-3 text-amber-500" />
                  <span>{t('contact.phoneValue') || '+971 4 123 4567'}</span>
                </div>
                <div className="flex items-center text-gray-600">
                  <Mail className="w-5 h-5 mr-3 text-amber-500" />
                  <span>{t('contact.emailValue') || 'info@alsafarpartners.com'}</span>
                </div>
              </div>

              <Link 
                href="/contact"
                className="w-full bg-amber-500 hover:bg-amber-600 text-white py-3 px-6 rounded-lg font-semibold transition-colors text-center block"
              >
                {t('header.appointment') || 'Book Consultation'}
              </Link>

              <p className="text-sm text-gray-500 mt-4 text-center">
                {t('services.consultation') || 'Free initial consultation available'}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
