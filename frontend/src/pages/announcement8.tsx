import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, CalendarDays, Clock3, Eye, Newspaper } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const article = {
  title: 'Her Majesty the Queen Mother grants royal gifts to patients at Luang Me Hospital',
  titleKm: 'សម្តេចព្រះមហាក្សត្រី ព្រះវររាជមាតាជាតិខ្មែរ ប្រោសព្រះរាជទាននូវព្រះរាជអំណោយដ៏ថ្លៃថ្លា ដល់អ្នកជំងឺដែលកំពុងសម្រាកព្យាបាលនៅមន្ទីរពេទ្យ ហ្លួង ម៉ែ',
  date: 'ថ្ងៃទី២៨ ខែវិច្ឆិកា ឆ្នាំ២០២៦',
  category: 'Humanity',
  categoryKm: 'មនុស្សធម៌',
  image: '/image/News8/1.jpg',
};

const gallery = [
  '/image/News8/1.jpg',
  ...[2766, 2767, 2768, 2769].map((n) => `/image/News8/photo_2026-11-28_17-58-49_${n}.jpg`),
  ...[2770, 2771, 2772, 2773, 2774].map((n) => `/image/News8/photo_2026-11-28_17-58-50_${n}.jpg`),
];

const bodyParagraphs = [
  'We express our profound gratitude to Her Majesty the Queen Mother of Cambodia, and will always remember her kindness, for graciously granting royal gifts to the patients receiving inpatient care at the hospital: 30 cases of large bottles of purified water and 264 gift kits.',
  'Each kit contained 2 cans of orange juice, 2 bottles of purified water, 10 packs of noodles, 1 kilogram of rice, 1 sarong and 1 krama. The gifts show Her Majesty’s care for her children, grandchildren and great-grandchildren who are in hospital, and her wish that they recover quickly and return home.',
];

const bodyParagraphsKm = [
  'ទូលព្រះបង្គំជាខ្ញុំទាំងអស់គ្នា សូមព្រះបរមរាជានុញ្ញាត ថ្លែងអំណរ​ព្រះរាជគុណ និងចងចាំជានិច្ចនូវព្រះរាជគុណូបការៈដ៏ថ្លៃថ្លារបស់ សម្តេចព្រះមហាក្សត្រី ព្រះវររាជមាតាជាតិខ្មែរ ជាទីគោរព​សក្ការៈ​ដ៏ខ្ពង់ខ្ពស់បំផុត ដែលព្រះអង្គសព្វព្រះរាជហឫទ័យ​ប្រោសព្រះរាជទាន​នូវព្រះរាជអំណោយដ៏ថ្លៃថ្លា ជា ទឹកបរិសុទ្ធដបធំ ចំនួន ៣០កេស និងឃីត ចំនួន ២៦៤ កញ្ចប់ (ក្នុងមួយឃីតមានទឹកក្រូច ២កំប៉ុង, ទឹកបរិសុទ្ធ ២ដប, មី ១០កញ្ចប់, អង្ករ ១គីឡូក្រាម, សារុង ១ និងក្រមា ១) ដល់អ្នកជំងឺដែលកំពុងសម្រាកព្យាបាលនៅមន្ទីរពេទ្យ ដែលនេះបានបង្ហាញពីព្រះទ័យយកចិត្តទុកដាក់ចំពោះកូន ចៅ ចៅទួត របស់ព្រះអង្គ ដែលកំពុងសម្រាកព្យាបាលជំងឺ ឱ្យឆាប់បានជាសះស្បើយ និងត្រលប់ទៅគេហដ្ឋានវិញ ។',
];

export const AnnouncementPageEight: React.FC = () => {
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
