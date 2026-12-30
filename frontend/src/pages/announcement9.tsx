import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, CalendarDays, Clock3, Eye, Newspaper } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const article = {
  title: 'Luang Me Hospital Board of Directors holds its fourth meeting of 2026',
  titleKm: 'ក្រុមប្រឹក្សាភិបាលនៃមន្ទីរពេទ្យ ហ្លួង ម៉ែ បានរៀបចំកិច្ចប្រជុំលើកទី៤ ឆ្នាំ២០២៦',
  date: 'ថ្ងៃទី២៨ ខែធ្នូ ឆ្នាំ២០២៦',
  category: 'Conference',
  categoryKm: 'កិច្ចប្រជុំ',
  image: '/image/news9/photo_2026-12-28_15-08-21_2820.jpg',
};

const gallery = [2820, 2821, 2822, 2823, 2824, 2825, 2826, 2827, 2828, 2829].map(
  (n) => `/image/news9/photo_2026-12-28_15-08-21_${n}.jpg`,
);

const bodyParagraphs = [
  'On Monday, 28 December 2026, the Board of Directors of Luang Me Hospital held its fourth meeting of 2026, chaired by H.E. Ngov Kang, Chairman of the Board.',
  'The meeting was attended by members of the Board, the budget controller assigned to the hospital, and the hospital’s leadership. It reviewed the hospital’s progress, the financial report for the fourth quarter of 2026, and the direction of work for 2027.',
];

const bodyParagraphsKm = [
  'នាថ្ងៃចន្ទ ៤រោច ខែមិគសិរ ឆ្នាំមមី អដ្ឋស័ក ព.ស.២៥៧០ ត្រូវនឹងថ្ងៃទី២៨ ខែធ្នូ ឆ្នាំ២០២៦ ក្រុមប្រឹក្សាភិបាលនៃមន្ទីរពេទ្យ ហ្លួង ម៉ែ បានរៀបចំកិច្ចប្រជុំលើកទី៤  ឆ្នាំ២០២៦ ក្រោមអធិបតីភាព​ឯកឧត្តម ង៉ូវ កាង ប្រធានក្រុមប្រឹក្សាភិបាល និងដោយមានការអញ្ជើញចូលរួមពី ឯកឧត្តម លោកជំទាវ សមាជិក សមាជិកា​ក្រុមប្រឹក្សាភិបាល មន្ត្រីត្រួតពិនិត្យថវិកាប្រចាំមន្ទីរពេទ្យ និងថ្នាក់ដឹកនាំ​របស់​មន្ទីរពេទ្យ ដើម្បីពិនិត្យវឌ្ឍនភាពមន្ទីរពេទ្យ របាយការណ៍​ហិរញ្ញវត្ថុត្រីមាសទី៤ ឆ្នាំ២០២៦ និងទិសដៅការងារ​សម្រាប់ ឆ្នាំ២០២៧ ។',
];

export const AnnouncementPageNine: React.FC = () => {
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
          <img src={article.image} alt={headline} className="h-full w-full object-cover object-[50%_78%]" />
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
