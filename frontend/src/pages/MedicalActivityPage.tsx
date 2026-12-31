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
    id: 'esd-large-colon-polyp',
    date: '2026-01-14',
    dateKm: '១៤ មករា ២០២៦',
    department: 'Endoscopy Department',
    departmentKm: 'ផ្នែកអង់ដូស្កុបពី',
    title: 'Successful Removal of a Large Colon Polyp by Endoscopic Submucosal Dissection (ESD)',
    titleKm: 'ការកាត់ដុំសាច់ ប៉ូលីប ធំ (Polyp) នៅក្នុងពោះវៀនធំ តាមបច្ចេកទេស ESD ដោយជោគជ័យ',
    description:
      'The specialist gastroenterology team at Luang Mè Hospital successfully removed a large polyp from a patient’s colon using endoscopic submucosal dissection (ESD), avoiding open abdominal surgery.\n\n' +
      'Please come and consult our specialist doctors for more information about better treatment.',
    descriptionKm:
      'ក្រុមគ្រូពេទ្យឯកទេសក្រពះពោះវៀន នៃមន្ទីរពេទ្យ ហ្លួង ម៉ែ បានធ្វើការកាត់ដុំសាច់ ប៉ូលីប ធំ (Polyp) នៅក្នុងពោះវៀនធំ តាមបច្ចេកទេស ESD (Endoscopic Submucosal Dissection) ជូនអ្នកជំងឺប្រកបដោយជោគជ័យ ដោយចៀសវះបើកពោះបាន ។\n\n' +
      'សូមមកធ្វើការប្រឹក្សាយោបល់ ជាមួយក្រុមគ្រូពេទ្យឯកទេសនៃមន្ទីរពេទ្យ ដើម្បីទទួលបានព័ត៌មានបន្ថែមសម្រាប់ការព្យាបាលឲ្យកាន់តែល្អប្រសើរ ។',
    // The team photo comes first; the removed polyp (1029) comes last.
    images: [1028, 1030, 1031, 1032, 1033, 1034, 1035, 1029].map(
      (n) => `${folder}/medical9/photo_2026-01-14_08-32-36_${n}.jpg`,
    ),
  },
  {
    id: 'eus-pancreatic-cyst-drainage',
    date: '2026-01-19',
    dateKm: '១៩ មករា ២០២៦',
    department: 'Endoscopy & Anesthesiology',
    departmentKm: 'ផ្នែកអង់ដូស្កុបពី និងផ្នែកសណ្តំ',
    title: 'Successful EUS-Guided Drainage of a Large Pancreatic Cyst with Double Pigtail Plastic Stents',
    titleKm: 'ការបង្ហូរគីសទឹកនៅលំពែង ដោយជោគជ័យ តាមបច្ចេកទេសអេកូអង់ដូស្កុបពី (EUS) និងដាក់ Double pigtail plastic stent',
    description:
      'The specialist gastroenterology team of the Endoscopy Department and the anesthesiology team at Luang Mè Hospital worked together to successfully drain a pancreatic cyst measuring 138 × 91 × 103 mm. Using endoscopic ultrasound (EUS), they drained it through a needle (fine needle aspiration, FNA) and placed double pigtail plastic stents.\n\n' +
      'Please come and consult our specialist doctors for more information about better treatment.',
    descriptionKm:
      'ក្រុមគ្រូពេទ្យឯកទេសក្រពះពោះវៀន ផ្នែកអង់ដូស្កុបពី និងក្រុមគ្រូពេទ្យផ្នែកសណ្តំ នៃមន្ទីរពេទ្យ ហ្លួង ម៉ែ បានសហការគ្នាក្នុងការ បង្ហូរគីសទឹកនៅលំពែងទំហំ 138 × 91 × 103 mm តាមរយៈការចោះម្ជុលបង្ហូរ (Fine needle aspiration = FNA) និងដាក់ Double pigtail plastic stent (បំពង់ ស្ទែនជ័រ) ដោយប្រើប្រាស់បច្ចេកទេស អេកូអង់ដូស្កុបពី (EUS) ប្រកបដោយជោគជ័យ។\n\n' +
      'សូមមកធ្វើការប្រឹក្សាយោបល់ ជាមួយក្រុមគ្រូពេទ្យឯកទេសនៃមន្ទីរពេទ្យ ដើម្បីទទួលបានព័ត៌មានបន្ថែមសម្រាប់ការព្យាបាលឲ្យកាន់តែល្អប្រសើរ ។',
    images: [
      ...[1066, 1067, 1068, 1069, 1070, 1071, 1072, 1073, 1074].map(
        (n) => `${folder}/medical8/photo_2026-01-20_09-11-36_${n}.jpg`,
      ),
      `${folder}/medical8/photo_2026-01-20_09-11-37_1075.jpg`,
    ],
  },
  {
    id: 'laparoscopic-right-hemicolectomy',
    date: '2026-01-28',
    dateKm: '២៨ មករា ២០២៦',
    department: 'Surgical Team',
    departmentKm: 'ក្រុមគ្រូពេទ្យឯកទេសវះកាត់',
    title: 'Successful Laparoscopic-Assisted Right Hemicolectomy for a Large Colon Cancer',
    titleKm: 'ការវះកាត់យកដុំសាច់មហារីកដ៏ធំ នៅពោះវៀនធំផ្នែកខាងស្តាំ ដោយវិធីចោះ (Laparoscopic-assisted right hemicolectomy)',
    description:
      'The specialist surgical team at Luang Mè Hospital successfully removed a large cancerous tumor from the right side of the colon using keyhole surgery (laparoscopic-assisted right hemicolectomy).',
    descriptionKm:
      'ក្រុមគ្រូពេទ្យឯកទេសវះកាត់ នៃមន្ទីរពេទ្យ ហ្លួង ម៉ែ បានធ្វើការព្យាបាលវះកាត់ យកដុំសាច់មហារីកដ៏ធំ នៅពោះវៀនធំផ្នែកខាងស្តាំ ដោយវិធីចោះ (Laparoscopic-assisted right hemicolectomy) ប្រកបដោយជោគជ័យ ។',
    // The team photo comes first; the clinical close-ups (1091, 1095) come last.
    images: [1092, 1093, 1094, 1090, 1091, 1095].map(
      (n) => `${folder}/medical7/photo_2026-01-30_21-21-10_${n}.jpg`,
    ),
  },
  {
    id: 'giant-phyllodes-tumor-mastectomy',
    date: '2026-02-22',
    dateKm: '២២ កុម្ភៈ ២០២៦',
    department: 'Gynecology Team',
    departmentKm: 'ក្រុមវេជ្ជបណ្ឌិតឯកទេសរោគស្ត្រី',
    title: 'Successful Mastectomy for a Giant Malignant Phyllodes Tumor of the Right Breast',
    titleKm: 'ការវះកាត់យកសុដន់ខាងស្តាំទាំងមូល (Right mastectomy) ដោយជោគជ័យ លើអ្នកជំងឺមានដុំសាច់កាចដ៏ធំ (Malignant giant phyllodes tumor)',
    description:
      'The specialist gynecology doctors at Luang Mè Hospital operated on a woman with a giant malignant tumor of the right breast that had become an ulcerated, foul-smelling wound (necrotic malignant giant phyllodes tumor of the right breast). It caused her severe pain, heavy loss of blood cells and an infection that had entered the bloodstream. After the successful removal of the whole right breast (right mastectomy), which weighed nearly 11 kg, the patient continued to be closely monitored in the Intensive Care Unit (ICU).\n\n' +
      'Please come and consult our specialist doctors for more information about better treatment.',
    descriptionKm:
      'ក្រុមវេជ្ជបណ្ឌិតឯកទេសរោគស្រ្តីនៃមន្ទីរពេទ្យ ហ្លួង ម៉ែ បានធ្វើការវះកាត់ជូនស្រ្តីដែលមានដុំសាច់កាចដ៏ធំ និងកររោគជាដំបៅរលួយពោរពេញដោយក្លឹនអសោចនៅសុដន់ខាងស្តាំ (Necrotic malignant giant phyllodes tumor of the right breast) ដែលធ្វើឱ្យអ្នកជំងឺមានការឈឺចាប់ខ្លាំង និងបាត់បង់គ្រាប់ឈាមច្រើន ព្រមទាំងមានឆ្លងមេរោគចូលទៅក្នុងឈាម ។  ក្រោយការវះកាត់យកសុដន់ខាងស្តាំទាំងមូល (Right mastectomy) ដោយជោគជ័យ ដែលមានទម្ងន់រហូតដល់ជិត ១១គីឡូក្រាម អ្នកជំងឺត្រូវបានតាមដានយ៉ាងយកចិត្តទុកដាក់បន្ត នៅផ្នែកប្រពោធនកម្ម(ICU) ។\n\n' +
      'សូមមកធ្វើការប្រឹក្សាយោបល់ ជាមួយក្រុមគ្រូពេទ្យឯកទេសនៃមន្ទីរពេទ្យ ដើម្បីទទួលបានព័ត៌មានបន្ថែមសម្រាប់ការព្យាបាលឲ្យកាន់តែល្អប្រសើរ ។',
    // The team photo comes first; the clinical close-ups (1151, 1146) come last.
    images: [1147, 1148, 1149, 1150, 1152, 1153, 1151, 1146].map(
      (n) => `${folder}/medical6/photo_2026-02-22_14-02-49_${n}.jpg`,
    ),
  },
  {
    id: 'giant-ovarian-cyst-10kg',
    date: '2026-02-26',
    dateKm: '២៦ កុម្ភៈ ២០២៦',
    department: 'Gynecology Team',
    departmentKm: 'ក្រុមវេជ្ជបណ្ឌិតឯកទេសរោគស្ត្រី',
    title: 'Successful Surgery to Remove a Giant 10 kg Ovarian Cyst',
    titleKm: 'ការវះកាត់គីសដៃស្បូនយ៉ាងធំ ទម្ងន់ ១០kg ប្រកបដោយជោគជ័យ',
    description:
      'The specialist gynecology doctors at Luang Mè Hospital successfully operated on a 44-year-old patient with a giant ovarian cyst weighing 10 kg (one fifth of the patient\'s body weight).\n\n' +
      'Please come and consult our specialist doctors for more information about better treatment.',
    descriptionKm:
      'ក្រុមវេជ្ជបណ្ឌិតឯកទេសរោគស្រ្តីនៃមន្ទីរពេទ្យ ហ្លួង ម៉ែ បានធ្វើការវះកាត់ករណី គីសដៃស្បូនយ៉ាងធំដែលមានទម្ងន់ ១០kg (១/៥ នៃទម្ងន់អ្នកជំងឺ) ជូនអ្នកជំងឺអាយុ ៤៤ឆ្នាំ ប្រកបដោយជោគជ័យ។\n\n' +
      'សូមមកធ្វើការប្រឹក្សាយោបល់ ជាមួយក្រុមគ្រូពេទ្យឯកទេសនៃមន្ទីរពេទ្យ ដើម្បីទទួលបានព័ត៌មានបន្ថែមសម្រាប់ការព្យាបាលឲ្យកាន់តែល្អប្រសើរ ។',
    images: [1155, 1156, 1157, 1158, 1159, 1160].map(
      (n) => `${folder}/medical5/photo_2026-02-26_09-05-42_${n}.jpg`,
    ),
  },
  {
    id: 'external-ptbd-biliary-drainage',
    date: '2026-02-27',
    dateKm: '២៧ កុម្ភៈ ២០២៦',
    department: 'Medical Imaging and Interventional Radiology',
    departmentKm: 'ផ្នែករូបភាពវេជ្ជសាស្ត្រ និងអន្តរាគមន៍វិទ្យុសាស្ត្រ',
    title: 'External PTBD (Percutaneous Transhepatic Biliary Drainage) for a Bile Duct Blocked by Stomach Cancer',
    titleKm: 'ការព្យាបាលការកកស្ទះទឹកប្រមាត់ លើអ្នកជំងឺមហារីកក្រពះ តាមវិធីសាស្ត្រ External PTBD (Percutaneous Transhepatic Biliary Drainage)',
    description:
      'The interventional radiology team at Luang Mè Hospital treated a patient with stomach cancer that had spread and was pressing on the bile duct, using a puncture technique that drains the bile outside the body through only a small wound.\n\n' +
      'External PTBD (Percutaneous Transhepatic Biliary Drainage) is a method of placing a tube through the skin and liver to drain bile outside the body, in order to relieve a bile duct blockage.',
    descriptionKm:
      'ក្រុមគ្រូពេទ្យឯកទេសអន្តរាគមន៍រូបភាពវេជ្ជសាស្រ្តនៃមន្ទីរពេទ្យ ហ្លួង ម៉ែ បានព្យាបាលអ្នកជំងឺមហារីកក្រពះ រួចរីករាលដាលនៅសង្កត់លើផ្លូវទឹកប្រមាត់ តាមវិធីសាស្រ្តចោះបង្ហូរចេញមកក្រៅដោយមានស្នាមរបួសតូច។\n\n' +
      'External PTBD (Percutaneous Transhepatic Biliary Drainage) គឺជាវិធីសាស្ត្រដាក់បំពង់បង្ហូរទឹកប្រមាត់ចេញក្រៅរាងកាយ តាមរយៈស្បែក និងថ្លើម ដើម្បីបន្ធូរការកកស្ទះទឹកប្រមាត់ ។',
    images: [1161, 1162, 1163, 1164, 1165, 1166, 1167, 1168, 1169].map(
      (n) => `${folder}/medical4/photo_2026-02-27_19-18-25_${n}.jpg`,
    ),
  },
  {
    id: 'microdochectomy-nipple-discharge',
    date: '2026-03-01',
    dateKm: '០១ មីនា ២០២៦',
    department: 'Gynecology Team',
    departmentKm: 'ក្រុមវេជ្ជបណ្ឌិតឯកទេសរោគស្ត្រី',
    title: 'Microdochectomy for Abnormal (Pathologic) Nipple Discharge',
    titleKm: 'ការវះកាត់យកបំពង់បង្ហូរទឹកដោះមួយខ្សែ (Microdochectomy) ជូនស្ត្រីដែលមានការហូរទឹកតាមក្បាលសុដន់ខុសប្រក្រតី',
    description:
      'The specialist gynecology doctors at Luang Mè Hospital operated on a woman with abnormal nipple discharge (pathologic nipple discharge), removing the single suspicious milk duct (microdochectomy).\n\n' +
      'The incision, about 2-3 cm long at the outer edge of the areola (periareolar incision), leaves little visible scar once healed.\n\n' +
      'Abnormal nipple discharge (about 5-20% of cases may be caused by breast cancer) has features such as:\n' +
      '- Comes out on its own, without squeezing\n' +
      '- Comes from only one opening on the nipple\n' +
      '- Occurs in only one breast\n' +
      '- Is bloody, clear and watery, or brown.',
    descriptionKm:
      'ក្រុមវេជ្ជបណ្ឌិតឯកទេសរោគស្រ្តីនៃមន្ទីរពេទ្យ ហ្លួង ម៉ែ បានធ្វើការវះកាត់ជូនស្រ្តីដែលមានការហូរទឹកតាមក្បាលសុដន់ខុសប្រក្រតី (Pathologic nipple discharge)ដោយវះកាត់យកបំពង់បង្ហូរទឹកដោះមួយខ្សែដែលសង្ស័យ (Microdochectomy) ។\n\n' +
      'ស្នាមវះកាត់ប្រហែល២-៣សម នៅតំបន់ខាងក្រៅគល់ក្បាលសុដន់(periareolar incision) មិនសូវឃើញមានស្នាមក្រោយពេលជាសះស្បើយ ។\n\n' +
      'ការហូរទឹកពីចុងក្បាលសុដន់ដែលមិនធម្មតា(ប្រហែល ៥-២០% អាចបង្កដោយដុំមហារីកសុដន់) មានលក្ខណៈដូចជា៖\n' +
      '-ចេញដោយឯកឯង មិនចាំបាច់សង្កត់\n' +
      '-ចេញពីរន្ធតែមួយលើក្បាលសុដន់\n' +
      '-កើតនៅសុដន់ខាងតែមួយ\n' +
      '-ពណ៌ឈាម ទឹកថ្លាៗ ឬពណ៌ត្នោត ។',
    images: [1171, 1172, 1173].map(
      (n) => `${folder}/medical3/photo_2026-03-01_17-51-58_${n}.jpg`,
    ),
  },
  {
    id: 'residual-rectal-net-eid',
    date: '2026-03-24',
    dateKm: '២៤ មីនា ២០២៦',
    department: 'Endoscopy Department',
    departmentKm: 'ផ្នែកអង់ដូស្កុប',
    title: 'Successful Removal of a Residual Rectal Neuroendocrine Tumor (NET) by Endoscopic Intermuscular Dissection (EID)',
    titleKm: 'ការកាត់ដុំសាច់ Neuroendocrine tumor (NET) នៅតំបន់បាតពោះវៀនធំ (Rectum) ដោយជោគជ័យ តាមវិធីសាស្ត្រ EID (Endoscopic Intermuscular Dissection)',
    description:
      'The specialist gastroenterology team of the Endoscopy Department at Luang Mè Hospital removed a tumor in the rectum of a patient referred from Siem Reap province. The tumor had come back about 2 months after an earlier removal.\n\n' +
      'It was a neuroendocrine tumor (NET), a type that arises from abnormal cells of the nervous and endocrine systems. This was a residual rectal NET with severe fibrosis (hard scar tissue) after the earlier treatment by EMR (Endoscopic Mucosal Resection).\n\n' +
      'The team successfully removed the tumor using EID (Endoscopic Intermuscular Dissection), a technique that cuts down to the muscle layer of the bowel wall through an endoscope, with no need for open abdominal surgery.',
    descriptionKm:
      'ក្រុមគ្រូពេទ្យឯកទេសក្រពះពោះវៀន នៃផ្នែកអង់ដូស្កុប (Endoscopy Department) នៅមន្ទីរពេទ្យ ហ្លួង ម៉ែ បានអនុវត្តការព្យាបាលដោយកាត់ដុំសាច់ នៅតំបន់បាតពោះវៀនធំ (Rectum) លើអ្នកជំងឺម្នាក់ ដែលត្រូវបានបញ្ជូនមកពីខេត្តសៀមរាប ។  ដុំសាច់នេះបានកើតឡើងវិញ បន្ទាប់ពីការកាត់ចេញមុននេះ ប្រហែល ២ ខែ ។\n\n' +
      'វាជាប្រភេទដុំសាច់ដែលកើតឡើងពីភាពមិនប្រក្រតីនៃកោសិកាប្រព័ន្ធប្រសាទ និងកោសិកាអង់ដូក្រីន (Neuroendocrine tumor - NET) ដែលនៅសល់ (Residual Rectum NET) និងមានសភាពជាលិកាស្នាមរឹងខ្លាំង (severe fibrosis) បន្ទាប់ពីការព្យាបាលដោយវិធី EMR (Endoscopic Mucosal Resection) មុននេះ ។\n\n' +
      'ក្រុមគ្រូពេទ្យឯកទេសបានធ្វើការកាត់ដុំសាច់ដោយប្រើវិធីសាស្ត្រ EID (Endoscopic Intermuscular Dissection) ដែលជាបច្ចេកទេសកាត់ដល់ស្រទាប់សាច់ដុំរបស់ជញ្ជាំងពោះវៀន តាមរយៈអង់ដូស្កុប ប្រកបដោយជោគជ័យ ដោយមិនចាំបាច់វះកាត់បើកពោះឡើយ ។',
    images: [1380, 1381, 1382, 1383, 1384, 1385, 1386].map(
      (n) => `${folder}/medical2/photo_2026-03-24_07-42-24_${n}.jpg`,
    ),
  },
  {
    id: 'tace-hcc-biplane-angiography',
    date: '2026-05-21',
    dateKm: '២១ ឧសភា ២០២៦',
    department: 'Medical Imaging and Interventional Radiology',
    departmentKm: 'ផ្នែករូបភាពវេជ្ជសាស្ត្រ និងអន្តរាគមន៍វិទ្យុសាស្ត្រ',
    title: 'Successful TACE Treatment for Liver Cancer (HCC) Using Biplane Angiography',
    titleKm: 'ការព្យាបាលជំងឺមហារីកថ្លើមប្រភេទ HCC ដោយជោគជ័យ តាមបច្ចេកទេស TACE ដោយប្រើប្រាស់ម៉ាស៊ីន Biplane Angiography',
    description:
      'The specialist radiology team of the Department of Medical Imaging and Interventional Radiology at Luang Mè Hospital successfully performed TACE (Transarterial Chemoembolization), using a Biplane Angiography system, for a patient with HCC (Hepatocellular Carcinoma), a type of liver cancer.\n\n' +
      'TACE delivers chemotherapy through the blood vessels directly into the liver tumour and blocks the vessels that supply it with blood. This slows the growth of the cancer cells and helps make treatment more effective. It does not require major surgery, and helps patients feel better quickly.\n\n' +
      'Please come and consult our specialist doctors for more information about better treatment.',
    descriptionKm:
      'ក្រុមគ្រូពេទ្យឯកទេសវិទ្យុសាស្ត្រ ផ្នែករូបភាពវេជ្ជសាស្ត្រ និងអន្តរាគមន៍វិទ្យុសាស្ត្រ (Department of Medical Imaging and Interventional Radiology) នៃមន្ទីរពេទ្យ  ហ្លួង ម៉ែ បាន​ធ្វើការព្យាបាលដោយ បច្ចេកទេស TACE ( Transarterial Chemoembolization) ដោយជោគជ័យ ដោយប្រើប្រាស់ម៉ាស៊ីន Biplane Angiography សម្រាប់អ្នកជំងឺមហារីកថ្លើមប្រភេទ HCC (Hepatocellular Carcinoma) ។\n\n' +
      'TACE គឺជាវិធីសាស្ត្រ ព្យាបាលដោយបញ្ចូលថ្នាំគីមី​តាមសរសៃឈាមចូលទៅកាន់ដុំមហារីកថ្លើមដោយផ្ទាល់ ហើយបិទសរសៃឈាមដែលផ្គត់ផ្គង់ឈាមទៅដុំមហារីក ដើម្បីកាត់បន្ថយការលូតលាស់របស់កោសិកាមហារីក និងជួយបង្កើនប្រសិទ្ធភាពនៃការព្យាបាល និងជាវិធីសាស្ត្រ​ដែលមិនចាំបាច់វះកាត់ធំ ព្រមទាំងឲ្យអ្នកជំងឺបានធូរស្បើយឆាប់រហ័ស ។\n\n' +
      'សូមមកធ្វើការប្រឹក្សាយោបល់ ជាមួយក្រុមគ្រូពេទ្យឯកទេសនៃមន្ទីរពេទ្យ ដើម្បីទទួលបានព័ត៌មានបន្ថែមសម្រាប់ការព្យាបាលឲ្យកាន់តែល្អប្រសើរ ។',
    images: [1645, 1646, 1647, 1648, 1649, 1650, 1651, 1652].map(
      (n) => `${folder}/medical1/photo_2026-05-22_20-24-11_${n}.jpg`,
    ),
  },
  {
    id: 'oncology-mdt-meeting-2026-09-18',
    date: '2026-09-18',
    dateKm: '១៨ កញ្ញា ២០២៦',
    department: 'Oncology Multidisciplinary Team (MDT)',
    departmentKm: 'ក្រុមការងារពហុឯកទេស ជំងឺមហារីក (MDT)',
    title: 'Weekly Oncology Multidisciplinary Team (MDT) Case Meeting',
    titleKm: 'កិច្ចប្រជុំក្រុមការងារពហុឯកទេស ជំងឺមហារីក (MDT) លើករណីជំងឺប្រចាំសប្តាហ៍',
    description:
      'On Friday, 18 September 2026, the advisory professor and the leadership of Luang Mè Hospital led the weekly Oncology Multidisciplinary Team (MDT) case meeting. Taking part were Professor Georges Noël, Medical Director and oncologist at the Institut de Cancérologie Strasbourg Europe (ICANS), together with specialist doctors from every related department.\n\n' +
      'The team discussed each case in detail and gave careful recommendations on radiotherapy, cancer medicines, cancer surgery and gynaecological cancers, with the aim of setting the direction and next steps of each patient\'s Treatment Plan so that care is of high quality, safe and effective.',
    descriptionKm:
      'នៅថ្ងៃសុក្រ ៧កើត ខែភទ្របទ ឆ្នាំមមី អដ្ឋស័ក ព.ស ២៥៧០ ត្រូវនឹងថ្ងៃទី១៨ ខែកញ្ញា ឆ្នាំ២០២៦ លោកសាស្ត្រាចារ្យទីប្រឹក្សា និងថ្នាក់ដឹកនាំ​មន្ទីរពេទ្យ បានអញ្ជេីញដឹកនាំ​កិច្ចប្រជុំក្រុមការងារពហុឯកទេស ជំងឺមហារីក (MDT) លើករណីជំងឺ​ប្រចាំ​សប្តាហ៍ ដោយមានការចូលរួមពីលោកសាស្ត្រាចារ្យ Goerges Noël នាយកវេជ្ជសាស្ត្រ និងជាវេជ្ជបណ្ឌិតឯកទេសជំងឺមហារីក នៃ INSTITUT PUBLIC DECANCEROLOGIE STRAUSS EUROPE ព្រមទាំងក្រុមគ្រូពេទ្យឯកទេសគ្រប់ផ្នែកដែលពាក់ព័ន្ធ ដេីម្បីពិភាក្សា និងផ្ដល់យោបល់យ៉ាងល្អិតល្អន់ លេីការព្យាបាលដោយកាំរស្មី ឱសថព្យាបាលមហារីក ការវះកាត់​មហារីក និងមហារីករោគស្ត្រី ក្នុងគោលបំណងសម្រេចឱ្យបាននូវទិសដៅ និងផែនការបន្តលើការព្យាបាល (Treatment Plan) ឱ្យបានប្រសើរ ប្រកបដោយគុណភាព សុវត្ថិភាព និងសក្ដិសិទ្ធភាព ។',
    images: Array.from({ length: 11 }, (_, i) => `${folder}/d${i + 1}.jpg`),
  },
  {
    id: 'percutaneous-intrahepatic-bile-duct-stones',
    date: '2026-12-07',
    dateKm: '០៧ ធ្នូ ២០២៦',
    department: 'Interventional Radiology & Urology',
    departmentKm: 'ក្រុមការងារ Interventional Radiology និង Urology',
    title: 'Percutaneous Extraction of Multiple Intrahepatic Bile Duct Stones',
    titleKm: 'ការចាប់បំបែកក្រួសជាច្រើនក្នុងបំពង់ទឹកប្រមាត់ក្នុងថ្លើម តាមរយៈវិធីសាស្ត្រចាក់ចូលពីក្រៅ',
    description:
      'The Interventional Radiology (IR) and Urology teams at Luang Mè Hospital worked together to successfully perform an advanced procedure: Percutaneous Extraction of Multiple Intrahepatic Bile Duct Stones.\n\n' +
      'The interventional radiology team punctured through the skin into the bile duct and dilated the access route (guided by C-arm and ultrasound), then the urology team entered to capture and break up the stones inside the liver (using a nephroscope, flexible ureteroscope and laser).\n\n' +
      'The stones were removed successfully and safely, with little pain and a tiny wound only the size of a chopstick tip. This achievement shows the skill, cooperation and teamwork between the Interventional Radiology and Urology teams in providing minimally invasive treatment to patients.',
    descriptionKm:
      'ក្រុមការងារ Interventional Radiology (IR) និង Urology នៃមន្ទីរពេទ្យ ហ្លួង ម៉ែ បានសហការគ្នាអនុវត្តដោយជោគជ័យ នូវនីតិវិធីកម្រិតខ្ពស់មួយ គឺ ៖ ការចាប់បំបែកក្រួសជាច្រើនក្នុងបំពង់ទឹកប្រមាត់ក្នុងថ្លើម តាមរយៈវិធីសាស្ត្រ ចាក់ចូលពីក្រៅ (Percutaneous Extraction of Multiple Intrahepatic Bile Duct Stones) ។\n\n' +
      'ការចាក់ម្ជុលតាមស្បែក ទៅរកផ្លូវទឹកប្រមាត់ និងពង្រីក ដោយក្រុមគ្រូពេទ្យ​អន្តរាគមន៍រូបភាព​វេជ្ជសាស្ត្រ ( ដោយមានជំនួយ C-arm និងអេកូ និង ការចូលទៅចាប់ និងបំបែកក្រួសក្នុងថ្លើម ដោយក្រុមគ្រូពេទ្យតម្រងនោម (ដោយប្រើ: nephroscope, flexible ureteroscope and laser)\n\n' +
      'ក្រុមការងារបានអនុវត្តការយកក្រួសចេញដោយជោគជ័យ និងមានសុវត្ថិភាពខ្ពស់ ឈឺចាប់តិចតួច មុខរបួសតូច ប៉ុនចុងចង្កឹះ ។ សមិទ្ធផលនេះបង្ហាញពី សមត្ថភាព កិច្ចសហការ និងការងារជាក្រុម រវាងក្រុម Interventional Radiology និង Urology ក្នុងការផ្តល់នូវការព្យាបាលបែប Minimally Invasive ដល់អ្នកជំងឺ ។',
    images: ['b1', 'b2', 'b3', 'b4', 'b5', 'b6', 'b7', 'b8'].map((n) => `${folder}/${n}.jpg`),
  },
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
