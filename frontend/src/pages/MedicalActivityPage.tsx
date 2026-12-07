import React, { useEffect, useState } from 'react';
import { CalendarDays, X, ChevronLeft, ChevronRight } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

/*
 * Medical activity posts.
 * To add a new activity: put its photos in /public/image/medical activity/
 * (or a subfolder) and add a new object at the TOP of this list.
 */
type Activity = {
  id: string;
  date: string; // YYYY-MM-DD
  dateKm: string;
  department: string;
  departmentKm: string;
  title: string;
  titleKm: string;
  description: string;
  descriptionKm: string;
  images: string[];
};

const folder = '/image/medical activity';

const activities: Activity[] = [
  {
    id: 'hcc-tace-right-hepatectomy',
    date: '2026-12-03',
    dateKm: '០៣ ធ្នូ ២០២៦',
    department: 'Multidisciplinary Team (MDT)',
    departmentKm: 'ក្រុមការងារអន្តរឯកទេស (MDT)',
    title: 'Successful Treatment of a Large Liver Cancer with TACE and Right Hepatectomy',
    titleKm: 'ការព្យាបាលដុំសាច់មហារីកថ្លើមធំដោយជោគជ័យ តាមរយៈ TACE និងការវះកាត់ថ្លើមខាងស្តាំ',
    description:
      'A 29-year-old female patient was found to have a large liver cancer (hepatocellular carcinoma, HCC) in the right lobe, measuring up to 125 x 104 x 153 mm.\n\nAfter careful examination and follow-up at Luang Mè Hospital, the medical team held a multidisciplinary team (MDT) meeting and agreed on a careful, step-by-step treatment plan:\n1. First step: the patient was referred to the Interventional Radiology team for transarterial chemoembolization (TACE), which delivers chemotherapy and blocks the blood vessels feeding the tumour. After 2 sessions the result was very good, and the tumour shrank to 84 x 114 x 133 mm.\n2. Once the tumour had shrunk, the MDT met again to reassess and decided to perform major surgery to remove the right side of the liver (right hepatectomy). The operation was carried out meticulously and completed successfully.\n3. After surgery, the patient was transferred to the Intensive Care Unit (ICU) for recovery and monitoring, receiving attentive care from our doctors and nurses.',
    descriptionKm:
      'អ្នកជំងឺភេទស្រី អាយុ ២៩ ឆ្នាំ ម្នាក់ ត្រូវបានរកឃើញថាមានដុំសាច់មហារីកថ្លើម (HCC) នៅផ្នែកខាងស្តាំ មានទំហំធំរហូតដល់ ១២៥ x ១០៤ x ១៥៣ ម.ម ។\n\nក្រោយពីបានទទួលការពិនិត្យ និងតាមដានយ៉ាងយកចិត្តទុកដាក់ នៅមន្ទីរពេទ្យ ហ្លួង ម៉ែ ក្រុមគ្រូពេទ្យបានរៀបចំកិច្ចប្រជុំពិភាក្សាអន្តរឯកទេស (MDT)និងបានសម្រេច​រៀបចំផែនការព្យាបាលជាជំហានៗយ៉ាងយកចិត្តទុកដាក់ ដូចខាងក្រោម៖\n១-ជាជំហានដំបូង៖ អ្នកជំងឺត្រូវបានបញ្ជូនទៅទទួលការព្យាបាល​ពីក្រុមគ្រូពេទ្យ​អន្តរាគមន៍វិទ្យុសាស្ត្រ (Interventional Radiology) ដោយវិធីសាស្ត្របាញ់ថ្នាំ និងឆ្នុក​សរសៃឈាមចិញ្ចឹមដុំសាច់ (TACE-Transarterial Chemoembolization) ចំនួន ២ លើក ដោយទទួលបានលទ្ធផលល្អប្រសើរ ដែលដុំសាច់បានរួមតូចមកត្រឹមទំហំ ៨៤ x ១១៤ x ១៣៣ ម.ម ។\n២-បន្ទាប់ពីដុំសាច់មានការថយចុះទំហំ ក្រុមការងារ MDT បានប្រជុំ​វាយតម្លៃ​ឡើងវិញ និងបានសម្រេចចិត្តធ្វើការវះកាត់ធំ កាត់យកថ្លើមផ្នែកខាងស្តាំ (Right Hepatectomy) ចេញ ប្រកបដោយភាពផ្ចិតផ្ចង់ដោយបញ្ចប់ទៅដោយជោគជ័យ។\n៣-បន្ទាប់ពីការវះកាត់ អ្នកជំងឺត្រូវបានបញ្ជូនទៅសម្រាកព្យាបាល និងតាមដាន នៅផ្នែក​សង្គ្រោះជំងឺធ្ងន់ (ICU) ដោយទទួលបានការថែទាំ យ៉ាងយកចិត្តដាក់​ពីសំណាក់​លោកគ្រូ-អ្នកគ្រូពេទ្យ។',
    images: ['a1', 'a2', 'a3', 'a4', 'a5', 'a6', 'a7', 'a8'].map((n) => `${folder}/${n}.jpg`),
  },
  {
    id: 'liver-cyst-ethanol-sclerotherapy',
    date: '2025-11-19',
    dateKm: '១៩ វិច្ឆិកា ២០២៥',
    department: 'Medical Imaging and Interventional Radiology',
    departmentKm: 'ផ្នែករូបភាពវេជ្ជសាស្ត្រ និងអន្តរាគមន៍វិទ្យុសាស្រ្ត',
    title: 'Ultrasound-Guided Percutaneous Ethanol Sclerotherapy for a Large Liver Cyst',
    titleKm: 'ការព្យាបាលដុំគីសទឹកធំនៅថ្លើម ដោយចាក់អេតាណុលអមដោយអេកូ',
    description:
      'The interventional radiology team at Luang Mè Hospital treated a patient with a large fluid-filled cyst on the liver. Using ultrasound to guide a needle into the cyst, the team then injected ethanol to destroy the cyst\'s inner lining (percutaneous ethanol sclerotherapy under ultrasound guidance).\n' +
      'Goals: relieve pain and avoid open or laparoscopic surgery.\n' +
      'Benefits: no long hospital stay, a wound only the size of a pen tip, and high effectiveness for simple cysts.',
    descriptionKm:
      'ក្រុមគ្រូពេទ្យអន្តរាគមន៍រូបភាពវេជ្ជសាស្រ្តនៃមន្ទីរពេទ្យហ្លួងម៉ែបានធ្វើការព្យាបាលលើអ្នកជំងឺដែលមានបញ្ហា ដុំគីសទឹកធំមួយនៅនឹងថ្លើម ដោយបច្ចេកទេស ប្រើ ultrasound ដើម្បីនាំផ្លូវម្ជុលចាក់ចូលក្នុងគីស រួចបញ្ចូលសារជាតិអេតាណុល (ethanol) ដើម្បីកំទេចផ្ទៃខាងក្នុងគីស (Percutaneous ethanol sclerotherapy under ultrasound guided)។\n' +
      'គោលបំណង: បង្រ្កាបការឈឺចាប់, ជៀសវាងការវះកាត់ open/laparoscopic។\n' +
      'អត្ថប្រយោជន៍: មិនចាំបាច់គេងមន្ទីរពេទ្យយូរ, មានមុខរបួសតូចប៉ុនចុងប៊ិច និងមានប្រសិទ្ធភាពខ្ពស់សម្រាប់ simple cysts។',
    images: [1, 2, 3, 4, 5, 6].map((n) => `${folder}/${n}.jpg`),
  },
  {
    id: 'bilateral-ureterolithotripsy',
    date: '2025-10-02',
    dateKm: '០២ តុលា ២០២៥',
    department: 'Urology Team',
    departmentKm: 'ក្រុមគ្រូពេទ្យឯកទេសតម្រងនោម',
    title: 'Bilateral Ureteroscopic Laser Lithotripsy with JJ Stents',
    titleKm: 'ការឆ្លុះបំបែកក្រួសតម្រងនោមទាំងសងខាង',
    description:
      'The kidney specialist team at Luang Mè Hospital performed endoscopic stone fragmentation on both sides (bilateral ureterolithotripsy + JJ stents), supported by modern equipment including a Karl Storz ureteroscope, a high-power 140 W Holmium laser for breaking stones, and a German Siemens C-arm for real-time imaging.',
    descriptionKm:
      'ក្រុមគ្រូពេទ្យឯកទេសតម្រងនោមនៃមន្ទីរពេទ្យ ហ្លួង ម៉ែ បានធ្វើការឆ្លុះបំបែកក្រួសទាំងសងខាង( Bilateral ureterolithotripsy+ JJ stents) ដោយមានជំនួយពីបរិក្ខារទំនើបៗ ដូចជា ម៉ាស៊ីនឆ្លុះចាប់ក្រួស... (Karl Storz Ureteroscope...) ម៉ាស៊ីនបំបែកក្រួសកម្លាំងខ្លាំង (laser Holmium 140Wt) និងម៉ាស៊ីនតាមដានរូបភាព C-arm Siemens អាល្លឺម៉ង់',
    images: ['e1', 'e2', 'e3', 'e4', 'e6'].map((n) => `${folder}/${n}.jpg`),
  },
];

const formatDate = (iso: string) =>
  new Date(`${iso}T00:00:00`).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });

export const MedicalActivityPage: React.FC = () => {
  const { isKhmer } = useLanguage();
  const [viewer, setViewer] = useState<{ images: string[]; index: number } | null>(null);

  useEffect(() => {
    if (!viewer) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setViewer(null);
      if (e.key === 'ArrowRight') setViewer((v) => v && { ...v, index: (v.index + 1) % v.images.length });
      if (e.key === 'ArrowLeft')
        setViewer((v) => v && { ...v, index: (v.index - 1 + v.images.length) % v.images.length });
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [viewer]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      {/* Header */}
      <div className="text-center space-y-3 max-w-2xl mx-auto">
        <h1 className={`text-3xl sm:text-4xl font-extrabold text-[#0F4C8A] ${isKhmer ? 'font-khmer' : 'font-serif'}`}>
          {isKhmer ? 'សកម្មភាពវេជ្ជសាស្ត្រ' : 'Medical Activity'}
        </h1>
        <p className={`text-sm text-slate-600 ${isKhmer ? 'font-khmer' : ''}`}>
          {isKhmer
            ? 'ព័ត៌មានថ្មីៗអំពីសកម្មភាពព្យាបាល និងការងាររបស់ក្រុមគ្រូពេទ្យមន្ទីរពេទ្យ ហ្លួង ម៉ែ'
            : 'The latest updates on treatments and clinical work by the Luang Mè Hospital medical team.'}
        </p>
      </div>

      {/* Activity posts — glass cards over soft colour shapes */}
      <div className="relative">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute -left-10 top-4 h-72 w-72 rounded-full bg-[#0F4C8A]/30 blur-3xl" />
          <div className="absolute right-0 top-1/4 h-80 w-80 rounded-full bg-sky-400/30 blur-3xl" />
          <div className="absolute left-1/3 top-1/2 h-80 w-80 rounded-full bg-indigo-400/25 blur-3xl" />
          <div className="absolute bottom-0 right-1/4 h-72 w-72 rounded-full bg-cyan-300/30 blur-3xl" />
          <div className="absolute bottom-10 left-10 h-64 w-64 rounded-full bg-blue-300/30 blur-3xl" />
        </div>
      <div className="relative space-y-12">
        {[...activities].sort((x, y) => y.date.localeCompare(x.date)).map((a) => (
          <article
            key={a.id}
            className="rounded-3xl border border-white/80 bg-white/45 shadow-lg shadow-slate-300/40 ring-1 ring-slate-900/5 backdrop-blur-xl overflow-hidden"
          >
            <div className="p-6 sm:p-8 space-y-4">
              <div className="flex flex-wrap items-center gap-3 text-xs font-medium">
                <span className="inline-flex items-center gap-1.5 text-slate-500">
                  <CalendarDays className="w-4 h-4" />
                  <span className={isKhmer ? 'font-khmer' : ''}>{isKhmer ? a.dateKm : formatDate(a.date)}</span>
                </span>
                <span
                  className={`rounded-full bg-white/70 text-[#0F4C8A] border border-white px-3 py-1 ${isKhmer ? 'font-khmer' : ''}`}
                >
                  {isKhmer ? a.departmentKm : a.department}
                </span>
              </div>
              <h2
                className={`text-xl sm:text-2xl font-bold text-[#0F4C8A] leading-snug ${isKhmer ? 'font-khmer' : ''}`}
              >
                {isKhmer ? a.titleKm : a.title}
              </h2>
              <p className={`text-gray-700 leading-relaxed whitespace-pre-line ${isKhmer ? 'font-khmer' : ''}`}>
                {isKhmer ? a.descriptionKm : a.description}
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-2 px-2 pb-2 sm:px-4 sm:pb-4">
              {a.images.map((src, i) => (
                <button
                  key={src}
                  type="button"
                  onClick={() => setViewer({ images: a.images, index: i })}
                  className="group relative overflow-hidden rounded-2xl bg-slate-900 aspect-[4/3]"
                  aria-label={`${isKhmer ? 'មើលរូបភាព' : 'View photo'} ${i + 1}`}
                >
                  <img
                    src={encodeURI(src)}
                    alt={`${isKhmer ? a.titleKm : a.title} – ${i + 1}`}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </button>
              ))}
            </div>
          </article>
        ))}
      </div>
      </div>

      {/* Photo viewer */}
      {viewer && (
        <div
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
          onClick={() => setViewer(null)}
          role="dialog"
          aria-modal="true"
        >
          <button
            type="button"
            className="absolute top-4 right-4 w-11 h-11 rounded-full bg-white/10 text-white flex items-center justify-center hover:bg-white/20"
            aria-label={isKhmer ? 'បិទ' : 'Close'}
            onClick={() => setViewer(null)}
          >
            <X className="w-6 h-6" />
          </button>
          {viewer.images.length > 1 && (
            <>
              <button
                type="button"
                className="absolute left-4 w-11 h-11 rounded-full bg-white/10 text-white flex items-center justify-center hover:bg-white/20"
                aria-label={isKhmer ? 'មុន' : 'Previous'}
                onClick={(e) => {
                  e.stopPropagation();
                  setViewer({ ...viewer, index: (viewer.index - 1 + viewer.images.length) % viewer.images.length });
                }}
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
              <button
                type="button"
                className="absolute right-4 w-11 h-11 rounded-full bg-white/10 text-white flex items-center justify-center hover:bg-white/20"
                aria-label={isKhmer ? 'បន្ទាប់' : 'Next'}
                onClick={(e) => {
                  e.stopPropagation();
                  setViewer({ ...viewer, index: (viewer.index + 1) % viewer.images.length });
                }}
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </>
          )}
          <img
            src={encodeURI(viewer.images[viewer.index])}
            alt=""
            className="max-h-[88vh] max-w-[90vw] object-contain rounded-lg"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </div>
  );
};

export default MedicalActivityPage;
