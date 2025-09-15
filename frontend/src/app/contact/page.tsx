// app/contact/page.tsx
'use client';

import { useHydrationSafeTranslation } from '@/hooks/useHydrationSafeTranslation';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';

const ContactPage = () => {
  const { t } = useHydrationSafeTranslation();

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 text-white py-16">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              {t('contact.title')}
            </h1>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              {t('contact.description') || 'Get in touch with our expert legal team. We\'re here to help you with all your legal needs.'}
            </p>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Information */}
          <div>
            <div className="mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                {t('contact.infoTitle')}
              </h2>
              <p className="text-gray-600 text-lg leading-relaxed">
                Our experienced legal team is ready to assist you. Contact us today to schedule your consultation.
              </p>
            </div>

            <div className="space-y-8">
              {/* Address */}
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0 w-12 h-12 bg-amber-100 rounded-lg flex items-center justify-center">
                  <MapPin className="w-6 h-6 text-amber-600" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    {t('contact.address')}
                  </h3>
                  <p className="text-gray-600">
                    {t('contact.addressValue')}
                  </p>
                </div>
              </div>

              {/* Phone */}
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0 w-12 h-12 bg-amber-100 rounded-lg flex items-center justify-center">
                  <Phone className="w-6 h-6 text-amber-600" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    {t('contact.phone')}
                  </h3>
                  <p className="text-gray-600">
                    {t('contact.phoneValue')}
                  </p>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0 w-12 h-12 bg-amber-100 rounded-lg flex items-center justify-center">
                  <Mail className="w-6 h-6 text-amber-600" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    {t('contact.email')}
                  </h3>
                  <p className="text-gray-600">
                    {t('contact.emailValue')}
                  </p>
                </div>
              </div>

              {/* Office Hours */}
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0 w-12 h-12 bg-amber-100 rounded-lg flex items-center justify-center">
                  <Clock className="w-6 h-6 text-amber-600" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    {t('contact.hours') || 'Office Hours'}
                  </h3>
                  <div className="text-gray-600 space-y-1">
                    <p>Sunday - Thursday: 9:00 AM - 6:00 PM</p>
                    <p>Friday - Saturday: Closed</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Map or Additional Info */}
          <div>
            <div className="bg-white rounded-2xl shadow-lg p-8 h-full">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">
                {t('contact.location') || 'Our Location'}
              </h3>
              
              {/* Placeholder for map */}
              <div className="bg-gray-200 rounded-lg h-64 mb-6 flex items-center justify-center">
                <p className="text-gray-500">Map Integration</p>
              </div>

              <div className="space-y-4">
                <h4 className="text-lg font-semibold text-gray-900">
                  {t('contact.directions') || 'Getting Here'}
                </h4>
                <p className="text-gray-600">
                  Located in the heart of Business Bay, our office is easily accessible by metro, taxi, or car. 
                  Parking is available in the building.
                </p>
                
                <div className="border-t pt-4">
                  <h4 className="text-lg font-semibold text-gray-900 mb-2">
                    {t('contact.emergency') || 'Emergency Contact'}
                  </h4>
                  <p className="text-gray-600">
                    For urgent legal matters outside office hours, please call our emergency line:
                  </p>
                  <p className="text-amber-600 font-semibold">+971 50 123 4567</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;
