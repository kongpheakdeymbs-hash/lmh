import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, CalendarDays, Clock3, Eye, Newspaper } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const article = {
  title: 'Luang Me Hospital renews its MoU with the Institut de Cancérologie Strasbourg Europe (ICANS)',
  titleKm: 'មន្ទីរពេទ្យ ហ្លួង ម៉ែ ចុះអនុស្សរណៈយោគយល់គ្នាជាថ្មីម្តងទៀត ជាមួយ INSTITUT PUBLIC DE CANCEROLOGIE STRAUSS EUROPE',
  date: 'ថ្ងៃទី១៨ ខែកញ្ញា ឆ្នាំ២០២៦',
  category: 'Training',
  categoryKm: 'បណ្តុះបណ្តាល',
  image: '/image/new7/9.jpg',
};

const gallery = [9, 1, 2, 3, 4, 5, 6, 7, 8, 10, 11, 12, 15, 16, 17, 18, 19, 20, 21].map((n) => `/image/new7/${n}.jpg`);

const bodyParagraphs = [
  'After nearly two years of cooperation in sending staff to France for training in radiotherapy, chemotherapy and nuclear medicine, on 18 September 2026 Luang Me Hospital held a ceremony to renew its Memorandum of Understanding with the Institut de Cancérologie Strasbourg Europe (ICANS), to continue training the hospital’s staff.',
  'At the same time, the hospital’s leadership met with a delegation from Korea University Anam Hospital to discuss training for the hospital’s staff.',
];

const bodyParagraphsKm = [
  'បន្ទាប់ពីកិច្ចសហការជាមួយគ្នារយៈពេលជិតពីរឆ្នាំ ក្នុងការបញ្ជូនបុគ្គលិក​ទៅទទួល​ការ​បណ្តុះបណ្តាល​នៅប្រទេសបារាំង លើបច្ចេកវិទ្យាព្យាបាលជំងឺ​មហារីកដោយកាំរស្មី ព្យាបាលដោយវេជ្ជសាស្រ្តគីមី និងវេជ្ជសាស្ត្រនុយក្លេអែរ នៅថ្ងៃ​ទី១៨ ខែកញ្ញា ឆ្នាំ២០២៦ មន្ទីរពេទ្យ ហ្លួង ម៉ែ បានរៀបចំ​ពិធីចុះ អនុស្សរណៈយោគយល់គ្នាជាថ្មីម្តងទៀត ជាមួយ INSTITUT PUBLIC DE CANCEROLOGIE STRAUSS EUROPE ដើម្បីបន្តការបណ្តុះបណ្តាលធនធានមនុស្ស របស់មន្ទីរពេទ្យ ។',
  'ជាមួយគ្នានេះផងដែរថ្នាក់ដឹកនាំមន្ទីរពេទ្យបានទទួលជួបពិភាក្សាការងារជាមួយនឹងគណៈប្រតិភូមកពី Korea University Anam Hospital ទៅលើការបណ្តុះបណ្តាលធនធានមនុស្សរបស់មន្ទីរពេទ្យ ។',
];

export const AnnouncementPageSeven: React.FC = () => {
  const { isKhmer } = useLanguage();
  const headline = isKhmer ? article.titleKm : article.title;
  const articleBody = isKhmer ? bodyParagraphsKm : bodyParagraphs;

  return (
    <main className="mx-auto max-w-5xl px-4 py-8 sm:px-6 md:py-12">
      <Link to="/news" className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-[#0F4C8A] hover:text-[#1D69C4]">
        <ArrowLeft className="h-4 w-4" />
        {isKhmer ? 'ត្រឡប់ទៅព័ត៌មាន' : 'Back to News'}
      </Link>

      <article className="overflow-hidden rounded-2xl glass">
        <div className="relative h-64 overflow-hidden bg-slate-100 md:h-[420px]">
          <img src={article.image} alt={headline} className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent" />
          <div className="absolute inset-x-5 bottom-5 flex flex-wrap items-center justify-between gap-3 text-white md:inset-x-8 md:bottom-8">
            <span className="rounded-full bg-[#D97706] px-3 py-1 text-xs font-semibold uppercase">
              {isKhmer ? article.categoryKm : article.category}
            </span>
            <span className="inline-flex items-center gap-2 text-sm">
              <CalendarDays className="h-4 w-4" />
              {article.date}
            </span>
          </div>
        </div>

        <div className="p-5 md:p-8">
          <div className="mb-5 flex flex-wrap items-center gap-4 text-sm text-slate-500">
            <span className="inline-flex items-center gap-2"><Newspaper className="h-4 w-4 text-[#0F4C8A]" />Loung Me Hospital</span>
            <span className="inline-flex items-center gap-2"><Eye className="h-4 w-4 text-[#D97706]" />{isKhmer ? 'ព័ត៌មានសាធារណៈ' : 'Public Update'}</span>
            <span className="inline-flex items-center gap-2"><Clock3 className="h-4 w-4" />{isKhmer ? 'អាន ២ នាទី' : '2 minutes read'}</span>
          </div>

          <h1 className="text-2xl font-bold leading-relaxed text-[#0F4C8A] md:text-3xl">{headline}</h1>

          <div className="mt-7 space-y-4 text-base leading-8 text-slate-700">
            {articleBody.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </div>

          <section className="mt-10" aria-labelledby="announcement-gallery-title">
            <div className="mb-4 flex items-center justify-between gap-4">
              <h2 id="announcement-gallery-title" className="text-xl font-bold text-[#0F4C8A]">
                {isKhmer ? 'រូបថត' : 'Gallery'}
              </h2>
              <span className="text-sm text-slate-500">{gallery.length} {isKhmer ? 'រូបថត' : 'photos'}</span>
            </div>
            <div className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4">
              {gallery.map((image, index) => (
                <img
                  key={image}
                  src={image}
                  alt={`${headline} ${index + 1}`}
                  loading="lazy"
                  className="aspect-[4/3] w-full rounded-lg border border-slate-200 bg-slate-100 object-cover"
                />
              ))}
            </div>
          </section>
        </div>
      </article>
    </main>
  );
};