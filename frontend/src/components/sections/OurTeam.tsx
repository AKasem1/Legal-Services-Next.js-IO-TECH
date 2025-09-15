// components/sections/OurTeam.tsx
'use client'
import { useState, useEffect } from 'react'
import { useHydrationSafeTranslation } from '@/hooks/useHydrationSafeTranslation'

export interface TeamMember {
  id: number
  name: string
  position: string
  image?: string
  phone?: string
  whatsapp?: string
  email?: string
}

const OurTeam = ({ teamMembers = [] }: { teamMembers?: TeamMember[] }) => {
  const [isClient, setIsClient] = useState(false)
  const { t } = useHydrationSafeTranslation()

  useEffect(() => {
    setIsClient(true)
  }, [])

  // Default team members if none provided
  const defaultMembers: TeamMember[] = [
    {
      id: 1,
      name: 'John Doe',
      position: 'Senior Lawyer',
      image: '/api/placeholder/400x500',
      whatsapp: '+1234567890',
      phone: '+1234567890',
      email: 'john@example.com'
    },
    {
      id: 2,
      name: 'Jane Smith',
      position: 'Legal Consultant',
      image: '/api/placeholder/400x500',
      whatsapp: '+1234567890',
      phone: '+1234567890',
      email: 'jane@example.com'
    },
    {
      id: 3,
      name: 'Michael Johnson',
      position: 'Corporate Lawyer',
      image: '/api/placeholder/400x500',
      whatsapp: '+1234567890',
      phone: '+1234567890',
      email: 'michael@example.com'
    }
  ]
  
  const displayMembers = teamMembers.length > 0 ? teamMembers : defaultMembers

  if (!isClient) {
    return (
      <section className="py-20 bg-amber-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="h-12 bg-amber-100 rounded w-1/4 mx-auto mb-6"></div>
            <div className="h-6 bg-amber-100 rounded w-1/2 mx-auto"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[1, 2, 3].map((i) => (
              <div key={i} className="bg-white rounded-lg shadow-lg overflow-hidden">
                <div className="h-80 bg-amber-100"></div>
                <div className="p-6">
                  <div className="h-6 bg-amber-100 rounded w-3/4 mb-2"></div>
                  <div className="h-4 bg-amber-100 rounded w-1/2"></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className="py-20 bg-amber-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-amber-900 mb-6">
            {t('team.title')}
          </h2>
          <p className="text-lg text-amber-800 max-w-3xl mx-auto leading-relaxed">
            {t('team.description')}
          </p>
        </div>

        {/* Team Members Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {displayMembers.map((member) => (
            <div key={member.id} className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
              {/* Member Photo */}
              <div className="relative h-80 overflow-hidden">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
                {/* Social Media Icons Overlay */}
                <div className="absolute bottom-4 left-0 right-0 flex justify-center space-x-4">
                  {member.whatsapp && (
                    <a
                      href={`https://wa.me/${member.whatsapp}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-green-500 text-white p-2 rounded-full hover:bg-green-600 transition-colors duration-300"
                      aria-label={`Contact ${member.name} on WhatsApp`}
                    >
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M17.498 14.382a.754.754 0 0 0-1.006.333c-.518.947-.674 1.058-.978.96-.24-.077-.543-.133-1.028-.51-1.69-1.308-2.47-2.363-2.75-2.676-.23-.26-.018-.4.173-.525.44-.29.88-.6.88-1.157 0-.34-.226-.66-.343-.774-.096-.1-.23-.13-.33-.13h-.01c-.28 0-1.13.09-1.84.88-.57.64-.87 1.52-.87 2.38 0 .86.3 1.68.87 2.38.57.7 3.76 3.7 8.77 2.18.41-.12.64-.49.64-.9v-1.05c0-.33-.24-.74-.55-.91l-1.54-.78z"/>
                        <path d="M17.34 8.3c-.23-.12-.7-.17-1.01-.03-.31.14-.5.39-.95.64-.18.1-.38.05-.52-.1-.14-.14-.35-.41-.43-.6-.08-.2-.1-.37 0-.54.08-.17.37-.8.5-1.09.13-.29.01-.54-.08-.62l-.26-.23c-.18-.16-.45-.19-.68-.1-.23.1-.65.32-1.25.95-.47.5-.72.97-.9 1.38-.09.2-.08.47.01.67.1.2.23.43.34.58.12.15.25.32.36.5.12.18.25.37.34.56.1.2.14.42.1.63-.04.2-.24 1.14 1.23.67 1.47-.47 2.43-1.64 2.74-1.95.31-.31.56-.66.7-1.07.14-.4.15-.84.04-1.25-.1-.41-.4-.76-.73-.96z"/>
                        <path d="M12 2.04c-5.52 0-10 4.49-10 10 0 1.78.47 3.45 1.29 4.9l-1.29 4.9 5.01-1.23c1.38.75 2.93 1.19 4.56 1.19 5.51 0 10-4.49 10-10 0-5.51-4.49-10-10-10zm5.21 15.39c-.25.24-1.32 1.26-3.21 1.26-1.42 0-2.58-.38-3.6-.79-.21-.09-.45-.13-.68-.13-.3 0-.6.06-.89.19l-1.65.84c-.29.15-.58.06-.74-.2-.16-.26-.09-.58.14-.8l.44-.44c.1-.1.15-.23.12-.37-.03-.14-.12-.26-.24-.34l-.44-.3c-.12-.08-.18-.23-.14-.37.04-.14.16-.24.3-.28l1.27-.32c.25-.06.47-.19.63-.37.16-.18.25-.41.25-.66v-1.01c0-.24-.09-.48-.25-.66-.16-.18-.38-.31-.63-.37l-2.18-.55c-.22-.06-.43 0-.58.15-.15.15-.2.36-.14.57.06.2.2.37.4.45l1.66.83c.15.07.24.22.24.39v1.24c0 .15-.09.3-.24.39l-1.66.83c-.2.1-.33.25-.4.45-.07.2-.01.42.14.57.15.15.36.21.57.15l2.18-.55c.25-.06.47-.19.63-.37.16-.18.25-.41.25-.66v-1.68c0-.15.09-.3.24-.39l1.67-.83c.2-.1.33-.25.4-.45.07-.2.01-.42-.14-.57-.15-.15-.36-.21-.57-.15l-1.67.55c-.25.08-.47.21-.63.39-.16.18-.25.41-.25.66v2.23c0 .15.09.3.24.39l.44.22c.12.06.26.1.4.1.19 0 .39-.06.55-.19.16-.12.7-.58 1.4-1.16 2.12-1.78 2.27-1.94 2.5-2.14.23-.2.45-.17.6-.1.14.07.23.22.23.38 0 .11-.03.23-.09.33-.06.11-1.09 1.74-1.39 2.19-.3.45-.24.6.15.9.4.3.8.6 1.2.9.4.3.7.5 1.1.9.4.4.8.8 1.1 1.3.3.5.5 1 .5 1.1 0 .08-.04.16-.1.23z"/>
                      </svg>
                    </a>
                  )}
                  {member.phone && (
                    <a
                      href={`tel:${member.phone}`}
                      className="bg-blue-500 text-white p-2 rounded-full hover:bg-blue-600 transition-colors duration-300"
                      aria-label={`Call ${member.name}`}
                    >
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                      </svg>
                    </a>
                  )}
                </div>
              </div>
              
              {/* Member Info */}
              <div className="p-6 text-center">
                <h3 className="text-xl font-bold text-amber-900 mb-1">{member.name}</h3>
                <p className="text-amber-700">{member.position}</p>
                {member.phone && (
                  <a 
                    href={`tel:${member.phone}`} 
                    className="mt-4 inline-block text-amber-600 hover:text-amber-800 transition-colors duration-300"
                  >
                    {member.phone}
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
        
        {/* View All Button */}
        <div className="text-center mt-12">
          <a
            href="/about/team"
            className="inline-block bg-amber-600 hover:bg-amber-700 text-white font-semibold px-8 py-3 rounded-full transition-colors duration-300 transform hover:scale-105"
          >
            {t('team.viewAll')}
          </a>
        </div>
      </div>
    </section>
  )
}

export default OurTeam
