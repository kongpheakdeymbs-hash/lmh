// Static catalog data for the public website.
//
// Departments, doctors, and partnerships used to be fetched from the backend
// API. The backend has been removed, so this file is the single source of
// truth. Edit here to update the Departments, Doctors, and Partnerships pages.

import { Department, Doctor, Partnership } from '../types';

export const departments: Department[] = [
  {
    id: 1,
    name: 'Outpatient Department (OPD)',
    nameKm: 'ផ្នែកពិគ្រោះជំងឺក្រៅ',
    code: 'OPD',
    head: 'Asst. Prof. Lam Kaovin',
    beds: 30,
    occupancy: 75,
    status: 'open',
    description:
      'Provides medical consultations, diagnostic evaluations, and treatments for patients who do not require overnight hospitalization.',
    descKm:
      'ផ្តល់សេវាពិគ្រោះ ពិនិត្យវិភាគរោគសញ្ញា និងព្យាបាលអ្នកជំងឺដែលមិនតម្រូវឱ្យសម្រាកគេងនៅមន្ទីរពេទ្យ។',
    image: '/image/departments/opd.jpg',
  },
  {
    id: 2,
    name: 'Emergency Department',
    nameKm: 'ផ្នែកសង្គ្រោះបន្ទាន់',
    code: 'EMERGENCY',
    head: 'Dr. Chuob Sambath',
    beds: 20,
    occupancy: 85,
    status: 'open',
    description:
      'Delivers immediate 24/7 medical care for acute illnesses, severe trauma, and life-threatening conditions.',
    descKm:
      'ផ្តល់ការសង្គ្រោះ និងព្យាបាលបន្ទាន់ ២៤ ម៉ោងលើ ២៤ ម៉ោង សម្រាប់ករណីគ្រោះថ្នាក់ចៃដន្យ ជំងឺធ្ងន់ធ្ងរ ឬស្ថានភាពគំរាមកំហែងដល់អាយុជីវិត។',
    image: '/image/departments/ED.JPG',
  },
  {
    id: 3,
    name: 'Medical Imaging and Interventional Radiology',
    nameKm: 'ផ្នែករូបភាពវេជ្ជសាស្ត្រ និងអន្តរាគមន៍វិទ្យុសាស្រ្ត',
    code: 'RADIOLOGY',
    head: 'Dr. Kong Raksmey',
    beds: 15,
    occupancy: 60,
    status: 'open',
    description:
      'Providing advanced diagnostic imaging and minimally invasive treatments through modern technology, with a special focus on Interventional Oncology.\nServices: Ultrasound, Digital X-ray, 3D Mammography, CT-scan, 1.5T MRI, DSA Bi-plan, TACE, MWA and RFA.',
    descKm:
      'ផ្តល់សេវាពិនិត្យរោគវិនិច្ឆ័យ និងព្យាបាលដោយបច្ចេកវិទ្យាទំនើប ផ្តោតសំខាន់លើការព្យាបាលជំងឺមហារីកតាមបច្ចេកទេសអន្តរាគមន៍វិទ្យុសាស្ត្រ។\nសេវាកម្ម៖ អេកូ, X-ray ឌីជីថល, ម៉ាម៉ូក្រាម 3D, CT, MRI 1.5T, DSA Bi-plan, TACE, MWA និង RFA',
    image: '/image/departments/Radiology.JPG',
  },
  {
    id: 4,
    name: 'Oncology & Radiotherapy',
    nameKm: 'ផ្នែកជំងឺមហារីក និងព្យាបាលដោយកាំរស្មី',
    code: 'ONCOLOGY',
    head: 'Dr. Kang Sonnarin',
    beds: 40,
    occupancy: 72,
    status: 'open',
    description:
      'Specializes in comprehensive cancer care, including systemic therapies, targeted radiation treatments, and supportive care.',
    descKm:
      'ជំនាញក្នុងការថែទាំ និងព្យាបាលជំងឺមហារីកគ្រប់ជ្រុងជ្រោយ រួមមានការព្យាបាលដោយគីមី ការបាញ់កាំរស្មី និងការថែទាំលើកកម្ពស់គុណភាពជីវិត។',
    image: '/image/departments/linac.jpg',
  },
  {
    id: 5,
    name: 'Laboratory Department',
    nameKm: 'ផ្នែកមន្ទីរពិសោធន៍ ',
    code: 'LAB',
    head: 'Mr. Penh Sakdo, M.Sc.',
    beds: 10,
    occupancy: 40,
    status: 'open',
    description:
      'Performs clinical tests on blood, bodily fluids, and tissue samples to assist in precise disease diagnosis and management.',
    descKm:
      'ធ្វើតេស្តវិភាគសំណាកឈាម ទឹករាវក្នុងរាងកាយ និងជាលិកា ដើម្បីជួយគ្រូពេទ្យធ្វើរោគវិនិច្ឆ័យ និងកំណត់វិធីព្យាបាលបានត្រឹមត្រូវ។',
    image: '/image/departments/lab.JPG',
  },
  {
    id: 6,
    name: 'Anatomical Pathology and Cytology Unit',
    nameKm: 'ផ្នែកអ៊ុយនីតេកាយវិភាគ និងកោសិកាវិទ្យា',
    code: 'ANATOMICAL_PATHOLOGY',
    beds: 0,
    occupancy: 0,
    status: 'open',
    description:
      'Examines tissue and cell samples to diagnose cancer and other diseases, and manages the mortuary unit.',
    descKm:
      'ពិនិត្យសំណាកជាលិកា និងកោសិកា ដើម្បីធ្វើរោគវិនិច្ឆ័យជំងឺមហារីក និងជំងឺផ្សេងៗ ព្រមទាំងគ្រប់គ្រងអង្គភាពរក្សាសព។',
    image: '/image/departments/lab1.JPG',
  },
  {
    id: 8,
    name: 'Gynecologic Oncology Surgery Department',
    nameKm: 'ផ្នែកវះកាត់មហារីករោគស្រ្តី',
    code: 'GYNECOLOGIC_ONCOLOGY',
    head: 'Dr. Chek Sokban',
    beds: 18,
    occupancy: 62,
    status: 'open',
    description:
      'Specializes in the surgical diagnosis, staging, and treatment of cancers affecting the female reproductive system, including ovarian, cervical, uterine, vaginal, and vulvar malignancies.',
    descKm:
      'ជំនាញក្នុងការធ្វើរោគវិនិច្ឆ័យ កំណត់ដំណាក់កាល និងវះកាត់ព្យាបាលជំងឺមហារីកនៃប្រព័ន្ធបន្តពូជស្ត្រី រួមមានមហារីកអូវែរ មាត់ស្បូន ស្បូន ទ្វារមាស និងប្រដាប់បន្តពូជខាងក្រៅ។',
    image: '/image/departments/gynecology.png',
  },
  {
    id: 9,
    name: 'Surgical Oncology Department',
    nameKm: 'ផ្នែកវះកាត់មហារីក',
    code: 'SURGICAL_ONCOLOGY',
    head: 'Dr. Chek Sokchea',
    beds: 30,
    occupancy: 90,
    status: 'open',
    description:
      'Specializes in the surgical management and resection of solid malignant tumors, including diagnostic biopsies, tumor removals, and reconstructive cancer surgeries.',
    descKm:
      'ជំនាញក្នុងការវះកាត់ និងកាត់ដុំសាច់មហារីករឹងចេញ រួមមានការយកជាលិកាធ្វើតេស្តរោគវិនិច្ឆ័យ ការវះកាត់យកដុំសាច់ចេញ និងការវះកាត់ស្ថាបនាឡើងវិញ។',
    image: '/image/departments/surgical-1.jpg',
  },
  {
    id: 10,
    name: 'Social Welfare, Health Insurance, and Patient Services Department',
    nameKm: 'ផ្នែកគាំពាសុខមាលភាពសង្គម ធានារ៉ាប់រង និងសេវាកម្ម',
    code: 'SOCIAL_SERVICES',
    head: 'Dr. Meas Thida',
    beds: 0,
    occupancy: 0,
    status: 'open',
    description:
      'Coordinates patient administrative support, manages public health insurance schemes such as NSSF and Health Equity Funds, and connects vulnerable patients with financial and social welfare assistance.',
    descKm:
      'សម្របសម្រួលការគាំទ្ររដ្ឋបាលដល់អ្នកជំងឺ គ្រប់គ្រងកម្មវិធីធានារ៉ាប់រងសុខភាពសាធារណៈ ដូចជា ប.ស.ស និងមូលនិធិសមធម៌សុខាភិបាល និងភ្ជាប់អ្នកជំងឺក្រីក្រទៅនឹងជំនួយហិរញ្ញវត្ថុ និងសុខុមាលភាពសង្គម។',
    image: '/image/departments/Nssf.jpg',
  },
  {
    id: 11,
    name: 'Pharmacy',
    nameKm: 'ឱសថស្ថាន',
    code: 'PHARMACY',
    head: 'Pharm. Nie Sreynich',
    beds: 0,
    occupancy: 0,
    status: 'open',
    description:
      'Committed to providing safe, effective, and high-quality medications alongside ethical, professional counseling.\nYour health is our priority.',
    descKm:
      'ការផ្តល់ជូនឱសថមានគុណភាព ប្រសិទ្ធភាព និងសុវត្ថិភាព ព្រមទាំងការប្រឹក្សាយោបល់ប្រកបដោយក្រមសីលធម៌វិជ្ជាជីវៈ\nសុខភាពរបស់អ្នកគឺជាអាទិភាពរបស់យើង',
    image: '/image/departments/pharmacy1.jpg',
  },
  {
    id: 12,
    name: 'Endoscopy Department',
    nameKm: 'ផ្នែកអង់ដូស្គូពី',
    code: 'ENDOSCOPY',
    head: 'Dr. Vong Vathanak',
    beds: 8,
    occupancy: 50,
    status: 'open',
    description:
      'Our Endoscopy Department offers safe, reliable care for stomach, intestinal, liver, and bile duct conditions. We provide gastroscopy and colonoscopy to check for ulcers, polyps, and early-stage cancer, along with advanced procedures (ERCP and EUS) to remove bile duct stones and examine deep lesions. We also offer H. pylori breath tests and FibroScan liver assessments.',
    descKm:
      'ផ្នែកអង់ដូស្គូបពី ផ្តល់ជូនសេវាពិនិត្យ និងព្យាបាលជំងឺក្រពះ ពោះវៀន ថ្លើម និងផ្លូវទឹកប្រមាត់ ប្រកបដោយសុវត្ថិភាព និងទំនុកចិត្ត។ យើងមានសេវាឆ្លុះក្រពះ និងពោះវៀនធំ ដើម្បីរកមើលដំបៅ ដុំសាច់ ឬមហារីកដំណាក់កាលដំបូង ព្រមទាំងសេវាជំនាញកម្រិតខ្ពស់ (ERCP និង EUS) សម្រាប់យកគ្រួសផ្លូវទឹកប្រមាត់ និងពិនិត្យដុំសាច់ជ្រៅៗ។ លើសពីនេះ យើងក៏មានសេវាធ្វើតេស្តដង្ហើមរកមេរោគក្រពះ និងពិនិត្យសុខភាពថ្លើមដោយម៉ាស៊ីន FibroScan ផងដែរ',
    image: '/image/departments/endoscpy.jpg',
  },
  {
    id: 13,
    name: 'Intensive Care and Anesthesiology Department',
    nameKm: 'ផ្នែកប្រពោធនកម្ម និងសណ្ដំ',
    code: 'ICU',
    head: 'Dr. Chheang Khor',
    beds: 10,
    occupancy: 55,
    status: 'open',
    description:
      'Provides continuous monitoring, advanced life-support systems, and specialized care for critically ill patients.',
    descKm:
      'ផ្តល់ការតាមដានជាបន្តបន្ទាប់ និងឧបករណ៍ជួយរស់ទំនើប សម្រាប់អ្នកជំងឺដែលស្ថិតក្នុងស្ថានភាពធ្ងន់ធ្ងរ និងត្រូវការថែទាំពិសេស។',
    image: '/image/departments/ICU.jpg',
  },
];

const departmentById = new Map(departments.map((d) => [d.id, d]));
const linkDept = (id: number) => {
  const d = departmentById.get(id);
  return d ? { id: d.id, name: d.name, nameKm: d.nameKm, code: d.code, beds: d.beds, occupancy: d.occupancy, status: d.status } : null;
};

export const doctors: Doctor[] = [
  {
    id: 1,
    name: 'Asst. Prof. Lam Kaovin',
    nameKm: 'លោកសាស្ត្រ.ជំនួយ ឡាំ កោវិន',
    specialty: 'Deputy Head of Technical Office and Head of Outpatient Department',
    specialtyKm: 'អនុប្រធានការិយាល័យបច្ចេកទេស និងជានាយផ្នែកពិគ្រោះជំងឺក្រៅ',
    skill: 'Specialist in General Surgery and Urology',
    skillKm: 'ឯកទេសវះកាត់ទូទៅ និងប្រព័ន្ធទឹកនោម',
    departmentId: 1,
    status: 'active',
    image: '/image/dr Lam Kaovin.jpg',
    department: linkDept(1),
  },
  {
    id: 2,
    name: 'Dr. Chheang Kho',
    nameKm: 'លោកវេជ្ជ.ឯកទេស ឈាង ឃោ',
    specialty: 'Head of Intensive Care Unit (ICU)',
    specialtyKm: 'នាយផ្នែកថែទាំអ្នកជំងឺកម្រិតធ្ងន់ (ICU)',
    skill: 'Specialist in Intensive Care, Anesthesia, and Emergency Medicine',
    skillKm: 'ឯកទេសថែទាំអ្នកជំងឺកម្រិតធ្ងន់ ការប្រើថ្នាំសន្លប់ និងវេជ្ជសាស្ត្រសង្គ្រោះបន្ទាន់',
    departmentId: 13,
    status: 'active',
    image: '/image/Dr. Chheang Kho.jpg',
    department: linkDept(13),
  },
  {
    id: 3,
    name: 'Dr. Kang Sonnarin',
    nameKm: 'លោកវេជ្ជ.ឯកទេស កាង សុន្នរិន',
    specialty: 'Head of Medical Oncology and Radiotherapy Department',
    specialtyKm: 'នាយផ្នែកជំងឺមហារីក និងព្យាបាលដោយកាំរស្មី',
    skill: 'Specialist in Oncology',
    skillKm: 'ឯកទេសជំងឺមហារីក',
    departmentId: 4,
    status: 'active',
    image: '/image/dr Kang Sonnarin.jpg',
    department: linkDept(4),
  },
  {
    id: 4,
    name: 'Dr. Chek Sokchea',
    nameKm: 'លោកវេជ្ជ.ឯកទេស ចឹក សុខជា',
    specialty: 'Head of Surgical Oncology Department',
    specialtyKm: 'នាយផ្នែកវះកាត់មហារីក',
    skill: 'Specialist in General Surgery',
    skillKm: 'ឯកទេសវះកាត់ទូទៅ',
    departmentId: 9,
    status: 'active',
    image: '/image/Dr. Chek Sokchea_.jpg',
    department: linkDept(9),
  },
  {
    id: 5,
    name: 'Dr. Chek Sokban',
    nameKm: 'លោកវេជ្ជ.ឯកទេស ចឹក សុខបាន',
    specialty: 'Head of Gynecologic Oncology Surgery Department',
    specialtyKm: 'នាយផ្នែកវះកាត់មហារីករោគស្រ្តី',
    skill: 'Specialist in Obstetrics and Gynecology',
    skillKm: 'ឯកទេសសម្ភព និងរោគស្ត្រី',
    departmentId: 8,
    status: 'active',
    image: '/image/dr sokban.jpg',
    department: linkDept(8),
  },
  {
    id: 6,
    name: 'Dr. Chuob Sambath',
    nameKm: 'លោកវេជ្ជ.ឯកទេស ជួប សម្បត្តិ',
    specialty: 'Head of Emergency Department',
    specialtyKm: 'នាយផ្នែកសង្គ្រោះបន្ទាន់',
    skill: 'Specialist in Intensive Care, Anesthesia, and Emergency Medicine',
    skillKm: 'ឯកទេសថែទាំអ្នកជំងឺកម្រិតធ្ងន់ ការប្រើថ្នាំសន្លប់ និងវេជ្ជសាស្ត្រសង្គ្រោះបន្ទាន់',
    departmentId: 2,
    status: 'active',
    image: '/image/chuob samboth.jpeg',
    department: linkDept(2),
  },
  {
    id: 7,
    name: 'Dr. Kong Raksmey',
    nameKm: 'លោកវេជ្ជ.ឯកទេស គង់ រស្មី',
    specialty: 'Head of Medical Imaging and Interventional Radiology Department',
    specialtyKm: 'នាយផ្នែកជំងឺមហារីក និងព្យាបាលដោយកាំរស្មី',
    skill: 'Specialist in Radiology and Medical Imaging',
    skillKm: 'ឯកទេសវិទ្យុសាស្ត្រ និងរូបភាពវេជ្ជសាស្ត្រ',
    departmentId: 3,
    status: 'active',
    image: '/image/dr kong reasmey.jpg',
    department: linkDept(3),
  },
  {
    id: 8,
    name: 'Mr. Penh Sakdo.',
    nameKm: 'លោកអនុបណ្ឌិត ពេញ សាក់ក្ដូ',
    specialty: 'Head of Clinical Laboratory Department',
    specialtyKm: 'នាយផ្នែកមន្ទីរពិសោធន៍',
    skill: 'Master of Science in Biomedical Sciences',
    skillKm: 'ឯកទេសវេជ្ជជីវសាស្ត្រ',
    departmentId: 5,
    status: 'active',
    image: '/image/dr.penh sakdo.jpg',
    department: linkDept(5),
  },
  {
    id: 9,
    name: 'Pharmacist.Nie Sreynich',
    nameKm: 'លោកស្រីឱសថការី និន ស្រីនិច',
    specialty: 'Head of Pharmacy Department',
    specialtyKm: 'ឱសថសាស្រ្ត',
    departmentId: 11,
    status: 'active',
    image: '/image/nin sreynich.jpg',
    department: linkDept(11),
  },
  {
    id: 10,
    name: 'Dr. Vong Vathanak',
    nameKm: 'លោកវេជ្ជ.ឯកទេស វង្ស វឌ្ឍនៈ',
    specialty: 'Head of Endoscopy Department',
    specialtyKm: 'នាយផ្នែកអង់ដូស្គូពី',
    skill: 'Specialist in Hepatology and Gastroenterology',
    skillKm: 'ឯកទេសជំងឺថ្លើម និងប្រព័ន្ធរំលាយអាហារ',
    departmentId: 12,
    status: 'active',
    image: '/image/dr vong vatanak.jpg',
    department: linkDept(12),
  },
  {
    id: 11,
    name: 'Dr. Meas Thida',
    nameKm: 'លោកស្រីវេជ្ជ.ឯកទេស មាស ធីតា',
    specialty: 'Head of Social Welfare, Insurance, and Patient Services Department',
    specialtyKm: 'នាយផ្នែកគាំពាសុខមាលភាពសង្គម ធានារ៉ាប់រង និងសេវាកម្ម',
    skill: 'General Practitioner (General Medical Doctor)',
    skillKm: 'គ្រូពេទ្យព្យាបាលជំងឺទូទៅ',
    departmentId: 10,
    status: 'active',
    image: '/image/Dr. Meas Thida.jpg',
    department: linkDept(10),
  },
  {
    id: 12,
    name: 'Dr. San Kimseang',
    nameKm: 'លោកវេជ្ជ.ឯកទេស សាន គឹមស៊ាង',
    specialty: 'Deputy Head of Anatomical Pathology and Mortuary Unit',
    specialtyKm: 'នាយរងផ្នែក អ៊ុុយនីតេកាយវិភាគរោគវិទ្យា និងជាលោកា',
    skill: 'Specialist in Anatomy and Pathology',
    skillKm: 'ឯកទេសកាយវិភាគវិទ្យា និងរោគវិទ្យា',
    departmentId: 6,
    status: 'active',
    image: '/image/dr.penh sakdo.jpg',
    department: linkDept(6),
  },
];

// Attach a doctor count to each department for the Departments page badge.
for (const dept of departments) {
  dept._count = { doctors: doctors.filter((doc) => doc.departmentId === dept.id).length };
}

export const partnerships: Partnership[] = [
  {
    id: 1,
    name: 'International Atomic Energy Agency (IAEA)',
    nameKm: 'ភ្នាក់ងារថាមពលបរមាណូអន្តរជាតិ (IAEA)',
    type: 'UN Agency',
    country: 'International',
    icon: '⚛️',
    description:
      'IAEA KAM6005 technical cooperation project for 2024-2027, supporting radiotherapy services and medical physics capacity.',
    descKm: 'កិច្ចសហការបំពាក់ឧបករណ៍ចាំងរស្មី ផ្ទេរបច្ចេកវិទ្យា និងបណ្តុះបណ្តាលធនធានមនុស្ស។',
    image: '/images/partnerships/international/IAEA-logo.jpg',
  },
  {
    id: 2,
    name: 'Physicien Medical Sans Frontières',
    nameKm: 'អ្នកជំនាញរូបវិទ្យាវេជ្ជសាស្ត្រគ្មានព្រំដែន',
    type: 'Medical Organization',
    country: 'International',
    icon: '🩺',
    description:
      'International medical physics collaboration supporting specialist knowledge exchange and cancer care.',
    descKm:
      'កិច្ចសហការអន្តរជាតិផ្នែករូបវិទ្យាវេជ្ជសាស្ត្រ គាំទ្រការផ្លាស់ប្តូរចំណេះដឹងឯកទេស និងការព្យាបាលជំងឺមហារីក។',
    image: '/images/partnerships/international/Physicien Medical.png',
  },
  {
    id: 3,
    name: 'Australian Aid: Australian Volunteer Program (AVI)',
    nameKm: 'ជំនួយអូស្ត្រាលី៖ កម្មវិធីស្ម័គ្រចិត្តអូស្ត្រាលី (AVI)',
    type: 'Volunteer Program',
    country: 'Australia',
    icon: '🇦🇺',
    description:
      'Australian volunteer program supporting healthcare training, hospital services, and professional development.',
    descKm:
      'កម្មវិធីស្ម័គ្រចិត្តអូស្ត្រាលី គាំទ្រការបណ្តុះបណ្តាលសុខាភិបាល សេវាមន្ទីរពេទ្យ និងការអភិវឌ្ឍវិជ្ជាជីវៈ។',
    image: '/images/partnerships/international/avi-logo.jpg',
  },
  {
    id: 4,
    name: 'The Association of the Church of Jesus Christ of Latter-Day Saints (Donation)',
    nameKm: 'សមាគមន៍ក្រុមជំនុំយេស៊ូគ្រីស្ទនៃពួកបរិសុទ្ធថ្ងៃចុងក្រោយ (ការបរិច្ចាគ)',
    type: 'Donation',
    country: 'International',
    icon: '🤝',
    description: 'Donation partnership supporting hospital services and patient care.',
    descKm: 'កិច្ចសហការបរិច្ចាគ គាំទ្រសេវាកម្មមន្ទីរពេទ្យ និងការថែទាំអ្នកជំងឺ។',
    image: '/images/partnerships/international/donation-logo.jpg',
  },
  {
    id: 5,
    name: 'Institut de Cancérologie de Strasbourg',
    nameKm: 'វិទ្យាស្ថានជំងឺមហារីក ស្ត្រាសបួរ',
    type: 'Cancer Institute',
    country: 'France',
    icon: '🏥',
    description:
      'International cancer care and medical collaboration with Institut de Cancérologie de Strasbourg.',
    descKm:
      'កិច្ចសហការព្យាបាលជំងឺមហារីក និងវេជ្ជសាស្ត្រអន្តរជាតិ ជាមួយវិទ្យាស្ថានជំងឺមហារីក ស្ត្រាសបួរ។',
    image: '/images/partnerships/international/icans-logo.jpg',
  },
  {
    id: 6,
    name: 'Institut Paoli-Calmettes Unicancer Marseille',
    nameKm: 'វិទ្យាស្ថាន ប៉ោលី-កាលម៉ែត យូនីខេនស័រ ម៉ាសេយ',
    type: 'Cancer Institute',
    country: 'France',
    icon: '🏥',
    description:
      'Cancer care and professional collaboration with Institut Paoli-Calmettes, Unicancer Marseille.',
    descKm:
      'កិច្ចសហការព្យាបាលជំងឺមហារីក និងវិជ្ជាជីវៈ ជាមួយវិទ្យាស្ថាន ប៉ោលី-កាលម៉ែត យូនីខេនស័រ ម៉ាសេយ។',
    image: '/images/partnerships/international/IPC-logo.jpg',
  },
  {
    id: 7,
    name: 'Korean University Anam Hospital',
    nameKm: 'មន្ទីរពេទ្យ អាណាម សាកលវិទ្យាល័យកូរ៉េ',
    type: 'Hospital',
    country: 'South Korea',
    icon: '🏥',
    description: 'Clinical exchange program, surgical consultation, and advanced telemedicine support.',
    descKm: 'កម្មវិធីផ្លាស់ប្តូរគ្លីនិក ការពិគ្រោះវះកាត់ និងការគាំទ្រពេទ្យពីចម្ងាយទំនើប។',
    image: '/images/partnerships/international/Korean University Anam Hospital.png',
  },
  {
    id: 8,
    name: 'Yunan Cancer Hospital (The Third Affiliated Hospital of Kunming Medical University)',
    nameKm: 'មន្ទីរពេទ្យជំងឺមហារីកយូណាន (មន្ទីរពេទ្យបង្គល់ទី៣ នៃសាកលវិទ្យាល័យវេជ្ជសាស្ត្រគុនមីង)',
    type: 'Cancer Hospital',
    country: 'China',
    icon: '🏥',
    description:
      'Cancer care and clinical collaboration with the Third Affiliated Hospital of Kunming Medical University.',
    descKm:
      'កិច្ចសហការព្យាបាលជំងឺមហារីក និងគ្លីនិក ជាមួយមន្ទីរពេទ្យបង្គល់ទី៣ នៃសាកលវិទ្យាល័យវេជ្ជសាស្ត្រគុនមីង។',
    image: '/images/partnerships/international/Yunan Cancer Hospital.jpg',
  },
  {
    id: 9,
    name: 'Norkot Tep Organization',
    nameKm: 'អង្គការណុកឃ្លាតេស',
    type: 'Organization',
    country: 'Cambodia',
    icon: '🤝',
    description:
      'Community health and social development partnership supporting outreach, education, and patient support initiatives.',
    descKm: 'កិច្ចសហការសុខភាពសង្គម និងអភិវឌ្ឍន៍សង្គមក្នុងការគាំទ្រ សាធារណៈ និងការថែទាំអ្នកជំងឺ។',
    image: '/images/partnerships/national/Nokor Tep Organization.png',
  },
  {
    id: 10,
    name: 'University of Health Sciences (UHS)',
    nameKm: 'សាកលវិទ្យាល័យវិទ្យាសាស្ត្រសុខាភិបាល',
    type: 'Academic',
    country: 'Cambodia',
    icon: '🎓',
    description:
      'Primary teaching hospital affiliation for medical students, clinical residents, and post-graduate specialists.',
    descKm: 'មន្ទីរពេទ្យបង្អែកសម្រាប់និស្សិតវេជ្ជសាស្ត្រ និងគ្រូពេទ្យកម្មសិក្សា។',
    image: '/images/partnerships/national/UHS_Cambodia_logo.png',
  },
  {
    id: 11,
    name: 'International University',
    nameKm: 'សាកលវិទ្យាល័យអន្តរជាតិ',
    type: 'Academic',
    country: 'Cambodia',
    icon: '🎓',
    description:
      'Academic collaboration for healthcare training, clinical mentoring, and interprofessional education programs.',
    descKm: 'កិច្ចសហការបណ្តុះបណ្តាលសុខាភិបាល និងការបណ្តុះបណ្តាលដោយគ្រូពេទ្យដែលមានបទពិសោធន៍។',
    image: '/images/partnerships/national/mou_iu.png',
  },
  {
    id: 12,
    name: 'Health Science Institute of RCAF',
    nameKm: 'វិទ្យាស្ថានវិទ្យាសាស្ត្រសុខាភិបាលនៃកងទ័ពជើងខ្មែរ',
    type: 'Academic',
    country: 'Cambodia',
    icon: '🩺',
    description:
      'Training and professional development partnership for military-related health services and public health capacity building.',
    descKm: 'កិច្ចសហការបណ្តុះបណ្តាល និងសាកលវិទ្យាល័យសម្រាប់សេវាសុខាភិបាល និងសុខភាពសាធារណៈ។',
    image: '/images/partnerships/national/Health Science Institute.png',
  },
  {
    id: 13,
    name: 'University of Puthisastra',
    nameKm: 'សាកលវិទ្យាល័យពុទ្ធិសាស្ត្រ',
    type: 'Academic',
    country: 'Cambodia',
    icon: '🎓',
    description:
      'Medical and health sciences educational collaboration focused on service learning and clinical practice development.',
    descKm: 'កិច្ចសហការសម្រាប់ការអប់រំវេជ្ជសាស្ត្រ និងការអនុវត្តគ្លីនិកក្នុងការអប់រំសុខភាព។',
    image: '/images/partnerships/national/University of Puthisastra.jpg',
  },
  {
    id: 14,
    name: 'CamTech University',
    nameKm: 'សាកលវិទ្យាល័យ CamTech',
    type: 'Academic',
    country: 'Cambodia',
    icon: '🎓',
    description:
      'Technology-enabled healthcare education and applied research collaboration for future medical professionals.',
    descKm: 'កិច្ចសហការសម្រាប់ការអប់រំ និងស្រាវជ្រាវវិទ្យាសាស្ត្រ សម្រាប់អ្នកជំនាញថែទាំសុខភាព។',
    image: '/images/partnerships/national/CamTech University.jpg',
  },
];
