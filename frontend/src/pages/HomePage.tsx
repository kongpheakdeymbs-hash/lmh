import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';
import {
  ArrowRight,
  PhoneCall,
  Stethoscope,
  Ambulance,
  ScanLine,
  Radiation,
  FlaskConical,
  Scissors,
  Pill,
  Microscope,
  HeartPulse,
  HeartHandshake,
  MapPin,
} from 'lucide-react';
import { SlideRevealText } from '../components/SlideRevealText';

const WomanIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <circle cx="12" cy="4.5" r="2.5" />
    <path d="M10 9h4l3 8H7l3-8z" />
    <path d="M10 17v5" />
    <path d="M14 17v5" />
  </svg>
);

const machineImages = [
  { src: '/image/machine/MRI.JPG', name: 'MRI' },
  { src: '/image/machine/CT-sim.png', name: 'CT Simulator' },
  { src: '/image/machine/cath-lab.jpg', name: 'Cath Lab' },
  { src: '/image/machine/ct-32.jpg', name: 'CT Scan 32-slice' },
  { src: '/image/machine/mano.png', name: 'Mammography' },
  { src: '/image/machine/x-ray.jpg', name: 'Digital X-ray' },
  { src: '/image/machine/Linac.jpg', name: 'LINAC' },
  { src: '/image/machine/machine1.jpg', name: 'Brachytherapy' },
  { src: '/image/machine/machine2.jpg', name: 'Medical equipment' },
  { src: '/image/machine/machine4.jpg', name: 'Endoscopy' },
  { src: '/image/machine/lab.png', name: 'Laboratory' },
];

const heroSlides = [
  '/image/cover4.jpg',
  '/image/cover5.jpg',
  '/image/cover6.jpg',
    '/image/cover7.jpg',
];

const HERO_INTERVAL = 6000;

export const HomePage: React.FC = () => {
  const { isKhmer } = useLanguage();

  // Auto-rotating hero cover slideshow (crossfade + Ken Burns zoom).
  const [activeSlide, setActiveSlide] = useState(0);
  useEffect(() => {
    const id = window.setInterval(
      () => setActiveSlide((i) => (i + 1) % heroSlides.length),
      HERO_INTERVAL,
    );
    return () => window.clearInterval(id);
  }, []);

  const featuredDepartments = [
    {
      title: isKhmer ? 'ផ្នែកពិគ្រោះជំងឺក្រៅ (OPD)' : 'Outpatient Department (OPD)',
      desc: isKhmer
        ? 'ផ្តល់សេវាពិគ្រោះ ពិនិត្យវិភាគរោគសញ្ញា និងព្យាបាលអ្នកជំងឺដែលមិនតម្រូវឱ្យសម្រាកគេងនៅមន្ទីរពេទ្យ'
        : 'Provides medical consultations, diagnostic evaluations, and treatments for patients who do not require overnight hospitalization.',
      image: '/image/image-department/opd.jpg',
      icon: Stethoscope,
      color: 'bg-[#EAF4FF] text-[#0F4C8A] border-[#C7DEF9]',
    },
    {
      title: isKhmer ? 'ផ្នែកសង្គ្រោះបន្ទាន់' : 'Emergency Department',
      desc: isKhmer
        ? 'ផ្តល់ការសង្គ្រោះ និងព្យាបាលបន្ទាន់ ២៤ ម៉ោងលើ ២៤ ម៉ោង សម្រាប់ករណីគ្រោះថ្នាក់ចៃដន្យ ជំងឺធ្ងន់ធ្ងរ ឬស្ថានភាពគំរាមកំហែងដល់អាយុជីវិត'
        : 'Delivers immediate 24/7 medical care for acute illnesses, severe trauma, and life-threatening conditions.',
      icon: Ambulance,
      image: '/image/image-department/Emergency.JPG',
      color: 'bg-[#FFF1F1] text-[#B42318] border-[#FECACA]',
    },
    {
      title: isKhmer ? 'ផ្នែករូបភាពវេជ្ជសាស្ត្រ និងអន្តរាគមន៍វិទ្យុសាស្រ្ត' : 'Medical Imaging and Interventional Radiology',
      desc: isKhmer
        ? 'ផ្តល់សេវាពិនិត្យរោគវិនិច្ឆ័យ និងព្យាបាលដោយបច្ចេកវិទ្យាទំនើប ផ្តោតសំខាន់លើការព្យាបាលជំងឺមហារីកតាមបច្ចេកទេសអន្តរាគមន៍វិទ្យុសាស្ត្រ។\nសេវាកម្ម៖ MRI 1.5T, CT, DSA Bi-plan, ម៉ាម៉ូក្រាម 3D, X-ray ឌីជីថល, អេកូ, TACE, MWA និង RFA'
        : 'Providing advanced diagnostic imaging and minimally invasive treatments through modern technology, with a special focus on Interventional Oncology.\nServices: 1.5T MRI, CT-scan, DSA Bi-plan, 3D Mammography, Digital X-ray, Ultrasound, TACE, MWA and RFA.',
      image: '/image/image-department/Radiology.JPG',
      icon: ScanLine,
      color: 'bg-emerald-50 text-emerald-600 border-emerald-200',
    },
    {
      title: isKhmer ? 'ផ្នែកជំងឺមហារីក និងព្យាបាលដោយកាំរស្មី' : 'Oncology & Radiotherapy',
      desc: isKhmer
        ? 'ជំនាញក្នុងការថែទាំ និងព្យាបាលជំងឺមហារីកគ្រប់ជ្រុងជ្រោយ រួមមានការព្យាបាលដោយគីមី ការបាញ់កាំរស្មី និងការថែទាំលើកកម្ពស់គុណភាពជីវិត'
        : 'Specializes in comprehensive cancer care, including systemic therapies, targeted radiation treatments, and supportive care.',
      icon: Radiation,
      image: '/image/image-department/Radiotherapy.jpg',
      color: 'bg-violet-50 text-violet-600 border-violet-200',
    },
    {
      title: isKhmer ? 'ផ្នែកមន្ទីរពិសោធន៍ (ឡាបូ)' : 'Laboratory Department',
      desc: isKhmer
        ? 'ធ្វើតេស្តវិភាគសំណាកឈាម ទឹករាវក្នុងរាងកាយ និងជាលិកា ដើម្បីជួយគ្រូពេទ្យធ្វើរោគវិនិច្ឆ័យ និងកំណត់វិធីព្យាបាលបានត្រឹមត្រូវ'
        : 'Performs clinical tests on blood, bodily fluids, and tissue samples to assist in precise disease diagnosis and management.',
      image: '/image/image-department/lab.JPG',
      icon: FlaskConical,
      color: 'bg-amber-50 text-amber-600 border-amber-200',
    },
    {
      title: isKhmer ? 'ផ្នែកវិភាគសាច់ និងកោសិកាវិទ្យា' : 'Anatomical Pathology and Cytology Unit',
      desc: isKhmer
        ? 'ពិនិត្យសំណាកជាលិកា និងកោសិកា ដើម្បីធ្វើរោគវិនិច្ឆ័យជំងឺមហារីក និងជំងឺផ្សេងៗបានច្បាស់លាស់ និងជួយកំណត់វិធីព្យាបាលដែលសមស្រប។'
        : 'Examines tissue and cell samples to accurately diagnose cancer and other diseases and guide the right treatment.',
      image: '/image/image-department/Anatomical.JPG',
      icon: Microscope,
      color: 'bg-sky-50 text-sky-600 border-sky-200',
    },
    {
      title: isKhmer ? 'ផ្នែករោគស្ត្រី' : 'Gynecological cancer surgery',
      desc: isKhmer
        ? 'ផ្តោតលើការថែទាំសុខភាពបន្តពូជរបស់ស្ត្រី ការពិនិត្យសុខភាពទូទៅ និងការព្យាបាលជំងឺផ្សេងៗដែលពាក់ព័ន្ធនឹងប្រព័ន្ធរោគស្ត្រី'
        : 'Focuses on female reproductive health, routine gynecological screenings, and surgical or medical treatment of pelvic conditions.',
      icon: WomanIcon,
      image: '/image/image-department/Gynecological.JPG',
      color: 'bg-pink-50 text-pink-600 border-pink-200',
    },
    {
      title: isKhmer ? 'ផ្នែកវះកាត់' : 'Cancer surgical department',
      desc: isKhmer
        ? 'ទទួលបន្ទុកធ្វើការវះកាត់តាមការគ្រោងទុក និងការវះកាត់បន្ទាន់លើឯកទេសជាច្រើន ដោយប្រើបច្ចេកទេសវះកាត់ចោះ ឬវះកាត់បើកចំហ'
        : 'Performs elective and urgent operative procedures across multiple specialties using minimally invasive and open techniques.',
      icon: Scissors,
      image: '/image/image-department/surgery.JPG',
      color: 'bg-cyan-50 text-cyan-700 border-cyan-200',
    },
    {
      title: isKhmer
        ? 'ផ្នែកគាំពាសុខមាលភាពសង្គម ធានារ៉ាប់រង និងសេវាកម្ម'
        : 'Social Welfare, Health Insurance, and Patient Services Department',
      desc: isKhmer
        ? 'សម្របសម្រួលការគាំទ្ររដ្ឋបាលដល់អ្នកជំងឺ គ្រប់គ្រងកម្មវិធីធានារ៉ាប់រងសុខភាពសាធារណៈ ដូចជា ប.ស.ស និងមូលនិធិសមធម៌សុខាភិបាល និងភ្ជាប់អ្នកជំងឺក្រីក្រទៅនឹងជំនួយហិរញ្ញវត្ថុ និងសុខុមាលភាពសង្គម។'
        : 'Coordinates patient administrative support, manages public health insurance schemes such as NSSF and Health Equity Funds, and connects vulnerable patients with financial and social welfare assistance.',
      image: '/image/image-department/Nssf.jpg',
      icon: HeartHandshake,
      color: 'bg-red-50 text-red-600 border-red-200',
    },
    {
      title: isKhmer ? 'ឱសថស្ថាន' : 'Pharmacy',
      desc: isKhmer
        ? 'ការផ្តល់ជូនឱសថមានគុណភាព ប្រសិទ្ធភាព និងសុវត្ថិភាព ព្រមទាំងការប្រឹក្សាយោបល់ប្រកបដោយក្រមសីលធម៌វិជ្ជាជីវៈ\nសុខភាពរបស់អ្នកគឺជាអាទិភាពរបស់យើង'
        : 'Committed to providing safe, effective, and high-quality medications alongside ethical, professional counseling.\nYour health is our priority.',
      image: '/image/image-department/pharmacy.jpg',
      icon: Pill,
      color: 'bg-[#F5F6F8] text-[#0F4C8A] border-[#E2E8F0]',
    },
    {
      title: isKhmer ? 'ផ្នែកអង់ដូស្គូពី' : 'Endoscopy Department',
      desc: isKhmer
        ? 'ផ្នែកអង់ដូស្គូបពី ផ្តល់ជូនសេវាពិនិត្យ និងព្យាបាលជំងឺក្រពះ ពោះវៀន ថ្លើម និងផ្លូវទឹកប្រមាត់ ប្រកបដោយសុវត្ថិភាព និងទំនុកចិត្ត។ យើងមានសេវាឆ្លុះក្រពះ និងពោះវៀនធំ ដើម្បីរកមើលដំបៅ ដុំសាច់ ឬមហារីកដំណាក់កាលដំបូង ព្រមទាំងសេវាជំនាញកម្រិតខ្ពស់ (ERCP និង EUS) សម្រាប់យកគ្រួសផ្លូវទឹកប្រមាត់ និងពិនិត្យដុំសាច់ជ្រៅៗ។ លើសពីនេះ យើងក៏មានសេវាធ្វើតេស្តដង្ហើមរកមេរោគក្រពះ និងពិនិត្យសុខភាពថ្លើមដោយម៉ាស៊ីន FibroScan ផងដែរ។'
        : 'Our Endoscopy Department offers safe, reliable care for stomach, intestinal, liver, and bile duct conditions. We provide gastroscopy and colonoscopy to check for ulcers, polyps, and early-stage cancer, along with advanced procedures (ERCP and EUS) to remove bile duct stones and examine deep lesions. We also offer H. pylori breath tests and FibroScan liver assessments.',
      image: '/image/image-department/Endoscopy.jpg',
      icon: Microscope,
      color: 'bg-teal-50 text-teal-600 border-teal-200',
    },
    {
      title: isKhmer ? 'ផ្នែកប្រពោធនកម្ម និងសណ្ដំ' : 'Intensive Care and Anesthesiology Department',
      desc: isKhmer
        ? 'ផ្តល់ការតាមដានជាបន្តបន្ទាប់ និងឧបករណ៍ជួយរស់ទំនើប សម្រាប់អ្នកជំងឺដែលស្ថិតក្នុងស្ថានភាពធ្ងន់ធ្ងរ និងត្រូវការថែទាំពិសេស'
        : 'Provides continuous monitoring, advanced life-support systems, and specialized care for critically ill patients.',
      image: '/image/image-department/ICU.JPG',
      icon: HeartPulse,
      color: 'bg-lime-50 text-lime-700 border-lime-200',
    },
  ];

  return (
    <div className="space-y-16 pb-16">
      {/* Hero Banner */}
      <section className="relative overflow-hidden bg-slate-900">
        <div className="relative aspect-[16/9] max-h-[85vh] min-h-[34rem] w-full">
          {/* Auto-rotating cover slideshow — each slide crossfades and slowly zooms */}
          {heroSlides.map((src, i) => (
            <img
              key={src}
              src={src}
              alt={isKhmer ? 'មន្ទីរពេទ្យ ហ្លួង ម៉ែ' : 'Luang Mè Hospital'}
              aria-hidden={i !== activeSlide}
              className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-[1200ms] ease-in-out ${
                i === activeSlide ? 'opacity-100 animate-kenburns' : 'opacity-0'
              }`}
            />
          ))}
          {/* Light, clean gradient — darkens only the lower-left for text legibility */}
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-950/10 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950/55 via-transparent to-transparent" />
          {/* Darker strip at the top so the header text stays readable on bright photos */}
          <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-slate-950/70 to-transparent" />

          <div className="relative z-10 mx-auto flex h-full max-w-7xl 2xl:max-w-[92rem] flex-col justify-end px-4 pb-24 sm:px-6 lg:px-8 lg:pb-28">
            <div className="max-w-4xl">
              <h1
                className={`font-extrabold text-white [text-shadow:0_2px_16px_rgba(2,6,23,0.45)] ${
                  isKhmer
                    ? 'font-khmer text-[clamp(1.6rem,7.4vw,2.25rem)] !leading-[1.6] sm:text-5xl lg:text-6xl'
                    : 'text-4xl !leading-[1.15] tracking-tight sm:text-5xl lg:text-6xl'
                }`}
              >
                <SlideRevealText
                  key={`l1-${isKhmer}`}
                  className="block"
                  text={isKhmer ? 'មន្ទីរពេទ្យថ្នាក់ជាតិ' : 'The National'}
                  delay={0.2}
                />
                <SlideRevealText
                  key={`l2-${isKhmer}`}
                  className={isKhmer ? 'block' : 'mt-1 block'}
                  text={isKhmer ? 'ឯកទេសព្យាបាលជំងឺមហារីក' : 'Cancer Hospital'}
                  delay={0.6}
                />
              </h1>

              {/* Call-to-action buttons */}
              <div className="mt-6 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:items-center sm:gap-4">
                <Link
                  to="/doctors"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#0F4C8A] px-6 py-3.5 text-sm font-bold text-white shadow-[0_18px_35px_rgba(15,76,138,0.2)] transition-all duration-200 hover:bg-[#0D3F75] hover:shadow-[0_18px_40px_rgba(15,76,138,0.6)]"
                >
                  {isKhmer ? 'ជួបគ្រូពេទ្យរបស់យើង' : 'Meet Our Doctors'}
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <a
                  href="tel:010228965"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/30 bg-white/10 px-6 py-3.5 text-sm font-bold text-white backdrop-blur-sm transition-all duration-200 hover:bg-white/20"
                >
                  <PhoneCall className="h-4 w-4" />
                  {isKhmer ? 'ទូរស័ព្ទ ០១០ ២២៨ ៩៦៥' : 'Call 010 228 965'}
                </a>
              </div>
            </div>
          </div>

          {/* Slide indicators */}
          <div className="absolute bottom-16 right-4 z-20 flex items-center gap-2 sm:right-6 lg:right-8">
            {heroSlides.map((src, i) => (
              <button
                key={src}
                type="button"
                onClick={() => setActiveSlide(i)}
                aria-label={`Show slide ${i + 1}`}
                aria-current={i === activeSlide}
                className={`h-2 rounded-full transition-all duration-300 ${
                  i === activeSlide ? 'w-7 bg-white' : 'w-2 bg-white/50 hover:bg-white/80'
                }`}
              />
            ))}
          </div>

          {/* Running text (ticker) along the bottom of the cover */}
          <div className="absolute inset-x-0 bottom-0 z-10 overflow-hidden border-t border-white/20 bg-slate-950/35 text-white backdrop-blur-sm">
            <div className="marquee-track flex w-max">
              {[0, 1].map((copy) => (
                <div
                  key={copy}
                  aria-hidden={copy === 1}
                  className={`flex shrink-0 items-center gap-10 py-2.5 pr-10 text-sm sm:text-base ${
                    isKhmer ? 'font-khmer' : 'font-medium'
                  }`}
                >
                  {[0, 1, 2].map((i) => (
                    <span key={i} className="inline-flex items-center gap-2 whitespace-nowrap">
                      <MapPin className="h-4 w-4 shrink-0" />
                      {isKhmer
                        ? 'មន្ទីរពេទ្យ ហ្លួង ម៉ែ មានទីតាំងមន្ទីរពេទ្យ៖ វិថី អ៊ុង ប៉ូគុណ (109), សង្កាត់ព្រៃសរ, ខណ្ឌដង្កោ, រាជធានីភ្នំពេញ'
                        : 'Luang Mè Hospital is located at: Ung Pokun Boulevard (109), Prey Sar Commune, Dangkao District, Phnom Penh'}
                    </span>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
      {/* Featured Medical Services */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Running strip of all machine images */}
        <div className="relative overflow-hidden py-5 [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)]">
          <div className="marquee-track flex w-max">
            {[0, 1].map((copy) => (
              <div key={copy} aria-hidden={copy === 1} className="flex shrink-0 gap-4 pr-4">
                {machineImages.map((m) => (
                  <img
                    key={m.src}
                    src={m.src}
                    alt={copy === 0 ? m.name : ''}
                    loading="lazy"
                    className="h-32 w-48 sm:h-40 sm:w-60 shrink-0 rounded-2xl object-cover border border-white/80 shadow-[0_12px_24px_-6px_rgba(15,76,138,0.2)]"
                  />
                ))}
              </div>
            ))}
          </div>
        </div>

        <div className="text-center space-y-3 max-w-2xl mx-auto">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#0F4C8A] font-serif">
            {isKhmer ? 'ផ្នែកនៃមន្ទីរពេទ្យ ហ្លួង ម៉ែ' : 'Department of Luang Mè hospital'}
          </h2>
          <div className="mx-auto h-1 w-12 rounded-full bg-[#0F4C8A]/80" />
          <p className="text-sm leading-relaxed text-slate-600">
            {isKhmer
              ? 'ផ្តល់ជូនសេវាព្យាបាលឯកទេស ជាមួយបរិក្ខារវេជ្ជសាស្ត្រទំនើប និងគ្រូពេទ្យជំនាញ'
              : 'Specialized healthcare services delivered by experienced doctors using advanced medical equipment.'}
          </p>
        </div>

        <div className="relative">
        <div className="relative grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredDepartments.map((dept, idx) => {
            const IconComp = dept.icon;
            return (
              <div
                key={idx}
                className="group flex flex-col justify-between space-y-4 rounded-2xl border border-white/80 bg-white/45 p-6 shadow-[0_12px_24px_-6px_rgba(15,76,138,0.2)] ring-1 ring-slate-900/5 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:bg-white/80 hover:shadow-[0_20px_36px_-8px_rgba(15,76,138,0.3)]"
              >
                <div className="space-y-4 text-center">
                  {dept.image ? (
                    <div className="-mx-2 -mt-2 overflow-hidden rounded-xl shadow-[0_10px_22px_-6px_rgba(15,76,138,0.4)] ring-1 ring-slate-900/5 transition-shadow duration-300 group-hover:shadow-[0_16px_30px_-8px_rgba(15,76,138,0.5)]">
                      <img
                        src={dept.image}
                        alt={dept.title}
                        loading="lazy"
                        className="h-40 w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                      />
                    </div>
                  ) : (
                    <div className={`mx-auto w-16 h-16 rounded-2xl flex items-center justify-center border shadow-sm transition-all duration-500 ease-out group-hover:-translate-y-1 group-hover:scale-110 group-hover:shadow-lg group/icon ${dept.color}`}>
                      <IconComp className="w-8 h-8 transition-transform duration-700 ease-out group-hover/icon:rotate-[360deg]" />
                    </div>
                  )}
                  <h3 className="text-lg font-bold text-[#0F4C8A] group-hover:text-[#0F4C8A] transition-colors">
                    {dept.title}
                  </h3>
                  <p className="text-xs text-[#0F4C8A] leading-relaxed whitespace-pre-line">{dept.desc}</p>
                </div>
                <Link
                  to="/departments"
                  className="inline-flex items-center justify-center gap-1.5 self-center text-xs font-bold text-[#0F4C8A] hover:underline pt-2"
                >
                  <span>{isKhmer ? 'ស្វែងយល់បន្ថែម' : 'Learn More'}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            );
          })}
        </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="text-center space-y-3 max-w-2xl mx-auto">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#0F4C8A] font-serif">
            {isKhmer ? 'ថ្នាក់ដឹកនាំនៃមន្ទីរពេទ្យ ហ្លួង ម៉ែ' : 'Our Leadership Board'}
          </h2>
          <div className="mx-auto h-1 w-12 rounded-full bg-[#0F4C8A]/80" />
          <p className="text-sm leading-relaxed text-slate-600">
            {isKhmer
              ? ''
              : ''}
          </p>
        </div>

        <div className="mx-auto flex max-w-[53rem] flex-wrap justify-center gap-x-6 gap-y-8 sm:gap-x-10 sm:gap-y-10 lg:gap-x-16 lg:gap-y-12">
          {[
            {
              name: 'Assistant Professor SOU SYPHANNA',
              khName: 'លោកសាស្ត្រ.ជំនួយ ស៊ូ ស៊ីផាណ្ណា',
              role: isKhmer ? 'នាយកមន្ទីរពេទ្យ' : 'Hospital Director',
              image: '/image/dr1.jpg',
            },
            {
              name: 'Assistant Professor TOUCH SOCHEAT',
              khName: 'លោកសាស្ត្រ.ជំនួយ ទូច សុជាតិ',
              role: isKhmer ? 'នាយករង' : 'Deputy Hospital Director',
              image: '/image/dr2.jpg',
            },
            {
              name: 'Assistant Professor THAY MENGKRY',
              khName: 'លោកសាស្ត្រ.ជំនួយ ថាយ ម៉េងគ្រី',
              role: isKhmer ? 'នាយករង' : 'Deputy Hospital Director',
              image: '/image/dr4.jpg',
            },
            {
              name: 'Dr Specialist CHHUN SOKHA',
              khName: 'លោកវេជ្ជ.ឯកទេស ឈុន សុខា',
              role: isKhmer ? 'នាយករង' : 'Deputy Hospital Director',
              image: '/image/dr3.jpg',
            },
            {
              name: 'Dr Specialist SEAB BEL',
              khName: 'លោកវេជ្ជ.ឯកទេស សៀប បែល',
              role: isKhmer ? 'ប្រធានការិយាល័យបច្ចេកទេស' : 'Chief of Technical Office ',
              image: '/image/dr5.jpg',
            },
            {
              name: 'Mr. OUN CHANKOSOL',
              khName: 'លោក អ៊ុន ច័ន្ទកុសល្យ',
              role: isKhmer ? 'ប្រធានការិយាល័យរដ្ឋបាល និងធនធានមនុស្ស' : 'Chief of Administration and Human Resources Office',
              image: '/image/dr7.jpg',

             
            },
            {
              name: 'Mrs. MA LATY',
              khName: 'លោកស្រី ម៉ា ឡាទី',
              role: isKhmer ? 'ប្រធានការិយាល័យហិរញ្ញវត្ថុ' : 'Chief of Finance Office',
              image: '/image/dr6.jpg',
            },
          ].map((director, index) => {
            const isLead = index === 0;
            const title = isKhmer ? (
              director.khName
            ) : [
                'Assistant Professor SOU SYPHANNA',
                'Assistant Professor THAY MENGKRY',
                'Dr Specialist CHHUN SOKHA',
              ].includes(director.name) ? (
              <>
                {director.name.startsWith('Dr Specialist ') ? 'Dr Specialist' : 'Assistant Professor'}
                <br />
                {director.name.startsWith('Dr Specialist ')
                  ? director.name.slice('Dr Specialist '.length)
                  : director.name.slice('Assistant Professor '.length)}
              </>
            ) : (
              director.name
            );
            return (
              <div
                key={director.name}
                className={isLead ? 'flex w-full justify-center sm:mb-2' : 'w-[calc(50%-12px)] sm:w-60'}
              >
                <div
                  className={`group flex h-full w-full flex-col overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-slate-200/70 ${
                    isLead ? 'max-w-[17rem]' : ''
                  }`}
                >
                  <div className="aspect-[4/5] w-full overflow-hidden bg-gradient-to-b from-slate-50 to-slate-100">
                    <img
                      src={director.image}
                      alt={director.name}
                      loading="lazy"
                      className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="flex flex-1 flex-col items-center px-4 pt-5 pb-6 text-center">
                    <h3 className={`flex min-h-[2.75rem] items-center justify-center font-bold leading-snug text-[#0F4C8A] transition-colors group-hover:text-[#0F4C8A] ${isLead ? 'text-lg' : 'text-base'}`}>
                      <span>{title}</span>
                    </h3>
                    <div className="my-3 h-px w-10 bg-slate-200" />
                    <p className="text-xs font-medium leading-relaxed text-[#0F4C8A]">{director.role}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section className="w-full px-0 py-4">
          <div className="w-full">
            <div className="relative h-[420px] w-full bg-slate-200">
              <iframe
                title="Luang Mè Hospital Map"
                src="https://www.google.com/maps?q=Luang%20Me%20Hospital%20Phnom%20Penh&z=14&output=embed"
                className="w-full h-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

            <div className="bg-gradient-to-br from-[#f4faff] to-white px-4 py-8 sm:px-6 lg:px-8">
              <div className="max-w-7xl mx-auto flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <div className="text-xs font-bold uppercase tracking-[0.18em] text-[#0F4C8A] mb-2">
                    {isKhmer ? 'ទីតាំង' : 'Location'}
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-extrabold text-[#0F4C8A] font-sans leading-tight">
                    {isKhmer ? 'មន្ទីរពេទ្យ ហ្លួង ម៉ែ' : 'Luang Mè Hospital'}
                  </h3>
                </div>

                <a
                  href="https://maps.app.goo.gl/EvoGywqRGCXcnHCP8"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex w-fit items-center justify-center rounded-xl bg-[#0F4C8A] px-5 py-3 text-sm font-bold text-white shadow-sm transition-all hover:bg-[#0D3F75]"
                >
                  {isKhmer ? 'មើលផែនទី' : 'Open Map'}
                </a>
              </div>
            </div>
          </div>
      </section>

      {/* Hospital Leadership Message */}
    </div>
  );
};
