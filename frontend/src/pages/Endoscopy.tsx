import React, { useEffect, useState } from 'react';
import { Facebook, Linkedin, Twitter, Send, ArrowUp } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const socialLinks = [
  { label: 'Facebook', icon: Facebook, href: 'https://www.facebook.com/share/18cm1Y6gjf/?mibextid=wwXIfr' },
  { label: 'LinkedIn', icon: Linkedin, href: 'https://www.linkedin.com/shareArticle?mini=true&url=https://www.loungmehospital.com/endoscopy' },
  { label: 'X', icon: Twitter, href: 'https://twitter.com/intent/tweet?text=Check%20out%20the%20Endoscopy%20Department&url=https://www.loungmehospital.com/endoscopy' },
  { label: 'Telegram', icon: Send, href: 'https://t.me/share/url?url=https://www.loungmehospital.com/endoscopy&text=Check%20out%20the%20Endoscopy%20Department' },
];

const services = [
  { km: 'សេវាឆ្លុះក្រពះ និងពោះវៀន', en: 'Gastroscopy and Colonoscopy' },
  { km: 'សេវាពិនិត្យក្នុងប្រព័ន្ធលំហូរទឹកប្រមាត់ លំពែង និងច្រឹបយកជាលិកាដើម្បីវិភាគ', en: 'Biliary tract and pancreatic examination, including diagnostic biopsy' },
  { km: 'សេវាអន្តរាគមន៍អង់ដូស្កូបពី (Interventional Endoscopy)', en: 'Interventional Endoscopic procedures' },
  { km: 'សេវាពិនិត្យដុំសាច់មហារីក តាមបចេ្ចកទេសឆ្លុះ ERCP', en: 'Tumor evaluation via Endoscopic Retrograde Cholangiopancreatography (ERCP)' },
  { km: 'សេវាពិនិត្យសុខភាពសាច់ថ្លើម ដោយម៉ាសុីន FibroScan', en: 'Liver stiffness and health assessment via FibroScan' },
  { km: 'សេវាពិនិត្យខ្យល់ដង្ហើមរកមេរោគក្រពះ Helicobacter Pylori', en: 'Urea Breath Test for Helicobacter pylori detection' },
];

export const EndoscopyPage: React.FC = () => {
  const { isKhmer } = useLanguage();
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowScrollTop(window.scrollY > 300);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <div>
      {/* 1. Hero / Header Section */}
      <section className="bg-[#F3F4F6]">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center max-w-7xl mx-auto px-6 py-12">
          {/* Left column */}
          <div className="space-y-5">
            <p className={`text-xs font-medium uppercase tracking-wider text-gray-500 ${isKhmer ? 'font-khmer' : ''}`}>
              <span>{isKhmer ? 'ព័ត៌មានពិសេស' : 'Featured'}</span>
              <span className="mx-1.5">|</span>
              <span>{isKhmer ? 'ការណែនាំ' : 'Instructions'}</span>
              <span className="mx-1.5">|</span>
              <span>{isKhmer ? 'ព័ត៌មាន' : 'News'}</span>
              <span className="mx-1.5">•</span>
              <span>{isKhmer ? '០៩ តុលា ២០២៦' : 'Oct 9, 2026'}</span>
            </p>

            <h1
              className={`text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-tight text-[#0F4C8A] ${
                isKhmer ? 'font-khmer' : 'uppercase'
              }`}
            >
              {isKhmer
                ? 'ផ្នែកអង់ដូស្កូបពី'
                : 'Endoscopy Department'}
            </h1>

            <p className={`text-base sm:text-lg text-gray-600 ${isKhmer ? 'font-khmer' : ''}`}>
              {isKhmer ? 'ទិដ្ឋភាពទូទៅនៃសេវាកម្មឯកទេស។' : 'Overview of Specialised Services.'}
            </p>

            {/* Social icons */}
            <div className="flex items-center gap-3 pt-2">
              {socialLinks.map(({ label, icon: Icon, href }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-10 h-10 rounded-full bg-slate-200/70 text-slate-600 flex items-center justify-center hover:bg-[#0F4C8A] hover:text-white transition-colors duration-300"
                >
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Right column — hero card */}
          <div className="relative rounded-3xl overflow-hidden glass">
            <img
              src="/image/departments/endoscpy.jpg"
              alt={isKhmer ? 'ផ្នែកអង់ដូស្កូបពី' : 'Endoscopy department'}
              className="w-full h-[320px] sm:h-[380px] object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-black/45 via-transparent to-black/55" />

            {/* Top header */}
            <div className="absolute top-0 inset-x-0 p-5">
              <h2
                className={`text-white text-lg sm:text-xl font-bold drop-shadow-md leading-snug ${
                  isKhmer ? 'font-khmer' : ''
                }`}
              >
                {isKhmer
                  ? 'ផ្នែកអង់ដូស្កូបពី'
                  : 'Endoscopy Department'}
              </h2>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Services Overview Section */}
      <section className="bg-white/55 backdrop-blur-xl">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center max-w-7xl mx-auto px-6 py-14">
          {/* Left — list */}
          <div className="space-y-6">
            <h3 className="text-2xl font-bold text-[#0F4C8A]">
              <span className="font-khmer block">សេវាកម្មសំខាន់ៗដែលយើងផ្តល់ជូន៖</span>
              <span className="block text-base font-semibold text-slate-500 mt-1">
                The key services we provide:
              </span>
            </h3>
            <ul className="list-disc pl-6 text-[#0F4C8A] text-lg font-medium space-y-4">
              {services.map((service) => (
                <li key={service.en}>
                  <span className="font-khmer block">{service.km}</span>
                  <span className="block text-sm font-normal text-slate-500 mt-0.5">
                    {service.en}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right — supportive photography */}
          <div className="rounded-3xl overflow-hidden border border-slate-200 shadow-sm bg-slate-100 min-h-[320px]">
            <img
              src="/image/departments/Endoscopy.jpg"
              alt={isKhmer ? 'ក្រុមគ្រូពេទ្យកំពុងធ្វើការឆ្លុះពិនិត្យ' : 'Endoscopy team performing a procedure'}
              className="w-full h-full min-h-[320px] object-cover"
            />
          </div>
        </div>
      </section>

      {/* 3. Equipment Section */}
      <section className="bg-[#F3F4F6]">
        <div className="max-w-7xl mx-auto px-6 py-14 space-y-8">
          <h3 className="text-2xl font-bold text-[#0F4C8A] text-center">
            <span className="font-khmer block">ឧបករណ៍ និងម៉ាស៊ីនទំនើប</span>
            <span className="block text-base font-semibold text-slate-500 mt-1">Our Endoscopy Equipment</span>
          </h3>
          <figure className="grid grid-cols-1 md:grid-cols-2 rounded-3xl overflow-hidden bg-white border border-slate-200 shadow-sm">
            <img
              src="/image/machine/machine4.jpg"
              alt={isKhmer ? 'បន្ទប់ឆ្លុះអង់ដូស្គូពី' : 'Endoscopy suite with video endoscopy systems'}
              loading="lazy"
              className="w-full h-72 md:h-full min-h-[300px] object-cover"
            />
            <figcaption className="p-8 flex flex-col justify-center space-y-4">
              <div>
                <span className="font-khmer block text-xl font-bold text-[#0F4C8A]">
                  បន្ទប់ឆ្លុះអង់ដូស្គូពី និងប្រព័ន្ធកាមេរ៉ាឆ្លុះវីដេអូ
                </span>
                <span className="block text-base font-semibold text-slate-500 mt-1">
                  Endoscopy Suite &amp; Video Endoscopy System
                </span>
              </div>
              <p className="text-gray-700 leading-relaxed">
                <span className="font-khmer block">
                  បន្ទប់ឆ្លុះទំនើប បំពាក់ដោយប្រព័ន្ធកាមេរ៉ាឆ្លុះវីដេអូកម្រិតច្បាស់ខ្ពស់ ម៉ាស៊ីនថតកាំរស្មីអ៊ិចចល័ត (C-arm) និងម៉ាស៊ីនសណ្តំ
                  សម្រាប់ពិនិត្យ យកសំណាកជាលិកា និងព្យាបាលជំងឺក្នុងប្រព័ន្ធរំលាយអាហារ ដោយសុវត្ថិភាព និងមិនចាំបាច់វះកាត់ធំ។
                </span>
                <span className="block text-sm text-slate-500 mt-2">
                  A modern procedure suite equipped with high-definition video endoscopy towers, a mobile C-arm X-ray and
                  anaesthesia support, for safe, minimally invasive examination, biopsy and treatment of digestive tract
                  conditions.
                </span>
              </p>
            </figcaption>
          </figure>
        </div>
      </section>

      {/* 4. Scroll to top */}
      {showScrollTop && (
        <button
          type="button"
          onClick={scrollToTop}
          aria-label={isKhmer ? 'ទៅកំពូល' : 'Scroll to top'}
          className="fixed bottom-6 right-6 z-50 w-12 h-12 rounded-xl bg-[#0F4C8A] text-white shadow-lg flex items-center justify-center hover:bg-[#0D3F75] transition-colors"
        >
          <ArrowUp className="w-5 h-5" />
        </button>
      )}
    </div>
  );
};

export default EndoscopyPage;
