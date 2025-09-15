import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';


i18n
  // detect user language
  // learn more: https://github.com/i18next/i18next-browser-languageDetector
  .use(LanguageDetector)
  // pass the i18n instance to react-i18next.
  .use(initReactI18next)
  // init i18next
  // for all options read: https://www.i18next.com/overview/configuration-options
  .init({
    debug: true,
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false, // not needed for react as it escapes by default
    },
    resources: {
      en: {
        translation: {
          header: {
            about: 'About Us',
            services: 'Services',
            team: 'Our Team',
            blogs: 'Blogs',
            contact: 'Contact Us',
            appointment: 'Book Appointment',
            readMore: 'Read More',
            searchPlaceholder: 'Search services, team members, or content...'
          },
          footer: {
            subscriptionTitle: 'Subscribe to our newsletter',
            emailInvalid: 'Invalid email address',
            emailRequired: 'Email is required',
            subscribing: 'Subscribing...',
            subscribe: 'Subscribe',
            subscriptionSuccess: 'Thank you for subscribing!',
            subscriptionError: 'An error occurred. Please try again.',
            emailExists: 'This email is already subscribed.',
            emailPlaceholder: 'Email',
            contacts: 'Contacts',
            about: 'About',
            strategy: 'Our Strategy',
            advantages: 'Our Advantages',
            socialResponsibility: 'Social Responsibility',
            services: 'Our Services',
            copyright: '© 2024. All rights reserved.'
          },
          team: {
            title: 'Meet Our Expert Team',
            description: 'We are a team of experienced professionals dedicated to providing the best service.'
          },
          testimonials: {
            title: 'What Our Clients Say',
            description: 'We are proud to have the trust of our clients.',
            default: {
              name: 'Mohammed Saif',
              position: 'CEO',
              company: 'Company',
              testimonial: 'With the help of the hospitable staff of Al Safar and Partners I was able to get my work done without any hassle. The help I received helped me a great deal to overcome the issues that I faced. I was always updated about my case and my queries never went unanswered.'
            }
          },
          hero: {
            title: 'Welcome to Our Company',
            description: 'We provide the best solutions for your business. Our team of experts is here to help you achieve your goals.',
            cta: 'Read More',
            learnMore: 'Learn More' 
          },
          common: {
            loading: 'Loading...',
            search: 'Search',
            searchPlaceholder: 'Search services, team members, or content...'
          },
          services: {
            'legal-consultation-services': 'Legal Consultation Services',
            'foreign-investment-services': 'Foreign Investment Services',
            'contracts': 'Contracts',
            'notarization': 'Notarization',
            'insurance': 'Insurance',
            'defense-in-all-cases': '...and Defense in All Cases',
            'banks-and-financial-institutions': 'Banks and Financial Institutions',
            'corporate-governance-services': 'Corporate Governance Services',
            'companies-liquidation': 'Companies Liquidation',
            'internal-regulations-for-companies': 'Internal Regulations for Companies',
            'services-for-companies-and-institutions': 'Services for Companies and Institutions',
            'arbitration': 'Arbitration',
            'intellectual-property': 'Intellectual Property',
            'corporate-restructuring-and-reorganization': 'Corporate Restructuring and Reorganization',
            'establishing-national-and-foreign-companies': 'Establishing National and Foreign Companies',
            'commercial-agencies': 'Commercial Agencies',
            'supporting-vision-2030': 'Supporting Vision 2030',
            'estates': 'Estates',
            'legal-consultation-services_description': '<p>Our expert legal team provides comprehensive consultation services to navigate complex legal landscapes.</p>',
            'foreign-investment-services_description': '<p>We assist foreign investors with all aspects of setting up and operating their business in the region.</p>',
            'contracts_description': '<p>Drafting, reviewing, and negotiating contracts to protect your interests.</p>',
            'notarization_description': '<p>Official notarization services for all your legal documents.</p>',
            'insurance_description': '<p>Advising on insurance policies and handling claims to ensure you are covered.</p>',
            'defense-in-all-cases_description': '<p>Representing and defending clients in all types of legal cases and disputes.</p>',
            'banks-and-financial-institutions_description': '<p>Specialized legal services for banks and financial institutions.</p>',
            'corporate-governance-services_description': '<p>Ensuring your company adheres to the best corporate governance practices.</p>',
            'companies-liquidation_description': '<p>Assisting with the legal process of company liquidation.</p>',
            'internal-regulations-for-companies_description': '<p>Developing and implementing internal regulations for companies.</p>',
            'services-for-companies-and-institutions_description': '<p>A wide range of legal services tailored for companies and institutions.</p>',
            'arbitration_description': '<p>Expert arbitration services to resolve disputes outside of court.</p>',
            'intellectual-property_description': '<p>Protecting your intellectual property rights, including trademarks and patents.</p>',
            'corporate-restructuring-and-reorganization_description': '<p>Legal guidance on corporate restructuring and reorganization.</p>',
            'establishing-national-and-foreign-companies_description': '<p>Assistance with the establishment of national and foreign companies.</p>',
            'commercial-agencies_description': '<p>Legal services related to commercial agencies and agreements.</p>',
            'supporting-vision-2030_description': '<p>Legal support for projects and initiatives aligned with Vision 2030.</p>',
            'estates_description': '<p>Comprehensive legal services for estate planning and management.</p>'
          },
          appointment: {
            title: 'Book an Appointment',
            name: 'Full Name',
            email: 'Email Address',
            phone: 'Phone Number',
            message: 'Message (Optional)',
            submit: 'Book Appointment',
            submitting: 'Booking...',
            success: 'Your appointment has been booked successfully!',
            nameRequired: 'Name is required',
            emailInvalid: 'Invalid email address',
            emailRequired: 'Email is required',
            phoneRequired: 'Phone number is required'
          },
          blog: {
            title: 'Our Blog',
            readMore: 'Read More',
            posts: {
              first: {
                title: 'The Importance of Legal Consultation',
                excerpt: 'Learn why legal consultation is crucial for your business and personal matters.',
                content: '<p>Legal consultation is a critical step for any business, regardless of its size. It helps in understanding the legal framework, ensuring compliance, and mitigating risks. This post delves into the various aspects of legal consultation and why you should not overlook it.</p><p>From contract reviews to dispute resolution, a legal expert can provide invaluable guidance. We will explore real-world scenarios where timely legal advice saved businesses from significant losses.</p>'
              },
              second: {
                title: 'Navigating Foreign Investment in the Region',
                excerpt: 'A guide to understanding the legal landscape for foreign investors.',
                content: '<p>Investing in a foreign country comes with its own set of challenges and opportunities. This guide provides a comprehensive overview of the legal requirements, cultural nuances, and strategic considerations for foreign investors looking to enter the regional market. We cover everything from company formation to intellectual property protection.</p>'
              },
              third: {
                title: 'Understanding Corporate Governance',
                excerpt: 'Key principles and best practices for effective corporate governance.',
                content: '<p>Effective corporate governance is the backbone of a successful and sustainable company. This article discusses the core principles of corporate governance, including transparency, accountability, and fairness. We also share best practices that can be implemented to enhance your company\'s governance structure.</p>'
              }
            }
          },
          contact: {
            title: 'Contact Us',
            infoTitle: 'Our Contact Information',
            address: 'Address',
            addressValue: '123 Business Bay, Dubai, UAE',
            phone: 'Phone',
            phoneValue: '+971 4 123 4567',
            email: 'Email',
            emailValue: 'info@alsafarpartners.com'
          }
        }
      },
      ar: {
        translation: {
          header: {
            about: 'من نحن',
            services: 'خدماتنا',
            team: 'فريقنا',
            blogs: 'المدونات',
            contact: 'اتصل بنا',
            appointment: 'احجز موعدًا',
            readMore: 'اقرأ المزيد'
          },
          footer: {
            subscriptionTitle: 'اشترك في نشرتنا الإخبارية',
            emailInvalid: 'بريد إلكتروني خاطئ',
            emailRequired: 'البريد الإلكتروني مطلوب',
            subscribing: 'جار الاشتراك...',
            subscribe: 'اشتراك',
            subscriptionSuccess: 'شكرا لاشتراكك!',
            subscriptionError: 'حدث خطأ. حاول مرة اخرى.',
            emailExists: 'هذا البريد الإلكتروني مشترك بالفعل.',
            emailPlaceholder: 'البريد الإلكتروني',
            contacts: 'جهات الاتصال',
            about: 'من نحن',
            strategy: 'استراتيجيتنا',
            advantages: 'مزايانا',
            socialResponsibility: 'المسؤولية الاجتماعية',
            services: 'خدماتنا',
            copyright: ' 2024. جميع الحقوق محفوظة.'
          },
          team: {
            title: 'تعرف على فريق الخبراء لدينا',
            description: 'نحن فريق من المهنيين ذوي الخبرة ملتزمون بتقديم أفضل خدمة.'
          },
          testimonials: {
            title: 'ماذا يقول عملاؤنا',
            description: 'نحن فخورون بثقة عملائنا.',
            default: {
              name: 'محمد سيف',
              position: 'الرئيس التنفيذي',
              company: 'الشركة',
              testimonial: 'بمساعدة فريق عمل السفر والشركاء المضياف، تمكنت من إنجاز عملي دون أي متاعب. المساعدة التي تلقيتها ساعدتني كثيرًا في التغلب على المشكلات التي واجهتها. كنت دائمًا على اطلاع دائم بقضيتي ولم تذهب استفساراتي دون إجابة.'
            }
          },
          hero: {
            title: 'مرحبًا بكم في شركتنا',
            description: 'نحن نقدم أفضل الحلول لعملك. فريق خبرائنا هنا لمساعدتك في تحقيق أهدافك.',
            cta: 'اقرأ المزيد',
            learnMore: 'اقرأ المزيد'
          },
          common: {
            loading: 'جار التحميل...',
            search: 'بحث',
            searchPlaceholder: 'ابحث عن الخدمات أو أعضاء الفريق أو المحتوى ...'
          },
          services: {
            'legal-consultation-services': 'خدمات الاستشارات القانونية',
            'foreign-investment-services': 'خدمات الاستثمار الأجنبي',
            'contracts': 'العقود',
            'notarization': 'التوثيق',
            'insurance': 'تأمين',
            'defense-in-all-cases': '... والدفاع في جميع القضايا',
            'banks-and-financial-institutions': 'البنوك والمؤسسات المالية',
            'corporate-governance-services': 'خدمات حوكمة الشركات',
            'companies-liquidation': 'تصفية الشركات',
            'internal-regulations-for-companies': 'اللوائح الداخلية للشركات',
            'services-for-companies-and-institutions': 'خدمات للشركات والمؤسسات',
            'arbitration': 'التحكيم',
            'intellectual-property': 'الملكية الفكرية',
            'corporate-restructuring-and-reorganization': 'إعادة هيكلة الشركات وإعادة تنظيمها',
            'establishing-national-and-foreign-companies': 'تأسيس شركات وطنية وأجنبية',
            'commercial-agencies': 'الوكالات التجارية',
            'supporting-vision-2030': 'دعم رؤية 2030',
            'estates': 'العقارات',
            'legal-consultation-services_description': '<p>يقدم فريقنا القانوني الخبير خدمات استشارية شاملة للتنقل في المشهد القانوني المعقد.</p>',
            'foreign-investment-services_description': '<p>نحن نساعد المستثمرين الأجانب في جميع جوانب تأسيس وتشغيل أعمالهم في المنطقة.</p>',
            'contracts_description': '<p>صياغة ومراجعة والتفاوض على العقود لحماية مصالحك.</p>',
            'notarization_description': '<p>خدمات التوثيق الرسمية لجميع مستنداتك القانونية.</p>',
            'insurance_description': '<p>تقديم المشورة بشأن بوالص التأمين والتعامل مع المطالبات لضمان تغطيتك.</p>',
            'defense-in-all-cases_description': '<p>تمثيل والدفاع عن العملاء في جميع أنواع القضايا والنزاعات القانونية.</p>',
            'banks-and-financial-institutions_description': '<p>خدمات قانونية متخصصة للبنوك والمؤسسات المالية.</p>',
            'corporate-governance-services_description': '<p>ضمان التزام شركتك بأفضل ممارسات حوكمة الشركات.</p>',
            'companies-liquidation_description': '<p>المساعدة في الإجراءات القانونية لتصفية الشركات.</p>',
            'internal-regulations-for-companies_description': '<p>تطوير وتنفيذ اللوائح الداخلية للشركات.</p>',
            'services-for-companies-and-institutions_description': '<p>مجموعة واسعة من الخدمات القانونية المصممة للشركات والمؤسسات.</p>',
            'arbitration_description': '<p>خدمات تحكيم متخصصة لحل النزاعات خارج المحكمة.</p>',
            'intellectual-property_description': '<p>حماية حقوق الملكية الفكرية الخاصة بك، بما في ذلك العلامات التجارية وبراءات الاختراع.</p>',
            'corporate-restructuring-and-reorganization_description': '<p>إرشادات قانونية بشأن إعادة هيكلة الشركات وإعادة تنظيمها.</p>',
            'establishing-national-and-foreign-companies_description': '<p>المساعدة في تأسيس الشركات الوطنية والأجنبية.</p>',
            'commercial-agencies_description': '<p>خدمات قانونية تتعلق بالوكالات والاتفاقيات التجارية.</p>',
            'supporting-vision-2030_description': '<p>دعم قانوني للمشاريع والمبادرات المتوافقة مع رؤية 2030.</p>',
            'estates_description': '<p>خدمات قانونية شاملة لتخطيط وإدارة العقارات.</p>'
          },
          appointment: {
            title: 'احجز موعدًا',
            name: 'الاسم الكامل',
            email: 'البريد الإلكتروني',
            phone: 'رقم الهاتف',
            message: 'رسالة (اختياري)',
            submit: 'احجز موعدًا',
            submitting: 'جار الحجز...',
            success: 'تم حجز موعدك بنجاح!',
            nameRequired: 'الاسم مطلوب',
            emailInvalid: 'بريد إلكتروني خاطئ',
            emailRequired: 'البريد الإلكتروني مطلوب',
            phoneRequired: 'رقم الهاتف مطلوب'
          },
          blog: {
            title: 'مدونتنا',
            readMore: 'اقرأ المزيد',
            posts: {
              first: {
                title: 'أهمية الاستشارات القانونية',
                excerpt: 'تعرف على سبب أهمية الاستشارات القانونية لعملك وشؤونك الشخصية.',
                content: '<p>تعتبر الاستشارات القانونية خطوة حاسمة لأي عمل تجاري، بغض النظر عن حجمه. فهي تساعد في فهم الإطار القانوني، وضمان الامتثال، وتخفيف المخاطر. يتعمق هذا المقال في الجوانب المختلفة للاستشارات القانونية ولماذا لا يجب عليك التغاضي عنها.</p><p>من مراجعات العقود إلى حل النزاعات، يمكن للخبير القانوني تقديم إرشادات لا تقدر بثمن. سوف نستكشف سيناريوهات من واقع الحياة حيث أنقذت المشورة القانونية في الوقت المناسب الشركات من خسائر كبيرة.</p>'
              },
              second: {
                title: 'التنقل في الاستثمار الأجنبي في المنطقة',
                excerpt: 'دليل لفهم المشهد القانوني للمستثمرين الأجانب.',
                content: '<p>الاستثمار في بلد أجنبي يأتي مع مجموعة من التحديات والفرص الخاصة به. يقدم هذا الدليل لمحة شاملة عن المتطلبات القانونية والفروق الثقافية والاعتبارات الاستراتيجية للمستثمرين الأجانب الذين يتطلعون إلى دخول السوق الإقليمية. نحن نغطي كل شيء من تكوين الشركة إلى حماية الملكية الفكرية.</p>'
              },
              third: {
                title: 'فهم حوكمة الشركات',
                excerpt: 'المبادئ الأساسية وأفضل الممارسات لحوكمة الشركات الفعالة.',
                content: '<p>تعد حوكمة الشركات الفعالة العمود الفقري لشركة ناجحة ومستدامة. يناقش هذا المقال المبادئ الأساسية لحوكمة الشركات، بما في ذلك الشفافية والمساءلة والعدالة. كما نشارك أفضل الممارسات التي يمكن تنفيذها لتعزيز هيكل حوكمة شركتك.</p>'
              }
            }
          },
          contact: {
            title: 'اتصل بنا',
            infoTitle: 'معلومات الاتصال الخاصة بنا',
            address: 'العنوان',
            addressValue: '123 الخليج التجاري، دبي، الإمارات العربية المتحدة',
            phone: 'الهاتف',
            phoneValue: '+971 4 123 4567',
            email: 'البريد الإلكتروني',
            emailValue: 'info@alsafarpartners.com'
          }
        }
      }
    }
  });

export default i18n;
