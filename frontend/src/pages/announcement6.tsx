import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, CalendarDays, Clock3, Eye, Newspaper } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const article = {
  title: 'Luang Me Hospital and Duke-NUS Academic Medical Centre host a live EUS-FNB workshop',
  titleKm: 'សិក្ខាសាលាវេជ្ជសាស្ត្រ «មូលដ្ឋានគ្រឹះនៃវិធីចោះច្រឹបយកជាលិកា នាំផ្លូវដោយបច្ចេកវិទ្យាអេកូអង់ដូស្កុបពី (EUS-FNB)» ជាមួយការ Live ផ្ទាល់ពីបន្ទប់ប្រតិបត្តិការ',
  date: 'ថ្ងៃទី២៨-២៩ ខែសីហា ឆ្នាំ២០២៦',
  category: 'Training',
  categoryKm: 'បណ្តុះបណ្តាល',
  image: '/image/new6/a1.jpg',
};

const gallery = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 26].map(
  (n) => `/image/new6/a${n}.jpg`,
);

const bodyParagraphs = [
  'On Friday and Saturday, 28–29 August 2026, Luang Me Hospital, in collaboration with the Duke-NUS Academic Medical Centre (Singapore), held a medical workshop featuring, for the first time in Cambodia, live broadcasts of each case straight from the operating room to participants in the conference hall. The topic was "First Principles in Endoscopic Ultrasound-Guided Fine Needle Biopsy (EUS-FNB)".',
  'The workshop was taught by Professor Christopher Khor Jen Lock of Singapore General Hospital, for endoscopy specialists from Luang Me Hospital and other national hospitals, as well as gastroenterology and hepatology residents from the University of Health Sciences.',
  'The workshop also included hands-on practice with patients.',
];

const bodyParagraphsKm = [
  'នៅថ្ងៃសុក្រ-សៅរ៍ ១៥កើត-១រោច ខែស្រាពណ៍ ឆ្នាំមមី អដ្ឋស័ក ព.ស.២៥៧០ ត្រូវនឹងថ្ងៃទី២៨-២៩ ខែសីហា ឆ្នាំ២០២៦ មន្ទីរពេទ្យ ហ្លួង ម៉ែ សហការជាមួយ Duke National University Singapore Academic Center បានរៀបចំសិក្ខាសាលាវេជ្ជសាស្ត្រ ជាមួយការ Live ផ្ទាល់ជាក់ស្តែងលើកដំបូងក្នុងប្រទេស ពីបន្ទប់ប្រតិបត្តិការ លើករណីនីមួយៗដល់សិក្ខាកាម​ក្នុងសាលប្រជុំ ក្រោមប្រធានបទ «មូលដ្ឋានគ្រឹះនៃវិធីចោះច្រឹបយកជាលិកា នាំផ្លូវ ដោយ​បច្ចេកវិទ្យា​អេកូអង់ដូស្កុបពី (First Principles in Endoscopic Ultrasound-Guided Fine Needle Biopsy, EUS-FNB ) ដោយមានលោកសាស្ត្រាចារ្យ CHRISTOPHER JEN LOCK KHOR មកពីមន្ទីរពេទ្យសាកលវិទ្យាល័យ Singapore General Hospital នៃប្រទេសសឹង្ហបុរី ជាគ្រូឧទ្ទេស ជូនដល់គ្រូពេទ្យឯកទេស​ផ្នែកអង់ដូស្កុបពី នៃមន្ទីរពេទ្យ ហ្លួង ម៉ែ និងមន្ទីរពេទ្យថ្នាក់ជាតិផ្សេងទៀត ព្រមទាំង​និស្សិតឯកទេស ក្រពះ ពោះវៀន និងថ្លើម នៃសាកលវិទ្យាល័យ​វិទ្យាសាស្ត្រ​សុខាភិបាល ផងដែរ ។',
  'សិក្ខាសាលានេះ បញ្ចូលការអនុវត្តផ្ទាល់​ជាក់ស្តែងជាមួយអ្នកជំងឺ ផងដែរ ។',
];

export const AnnouncementPageSix: React.FC = () => {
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