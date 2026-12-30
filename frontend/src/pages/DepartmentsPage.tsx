import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Department } from '../types';
import { departments } from '../data/catalog';
import { useLanguage } from '../contexts/LanguageContext';
import { Search } from '../components/Search';
import { EmptyState } from '../components/EmptyState';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const departmentImageMap: Record<string, string> = {
  OPD: '/image/departments/opd.jpg',
  EMERGENCY: '/image/departments/ED2.jpg',
  RADIOLOGY: '/image/departments/Radiology.JPG',
  ONCOLOGY: '/image/departments/oncology.jpg',
  LAB: '/image/departments/lab.JPG',
  ANESTHESIA: '/image/departments/recovery-room.jpg',
  GYNECOLOGY: '/image/departments/gynecology.png',
  SURGERY: '/image/departments/surgical-1.jpg',
  ICU: '/image/departments/ICU.jpg',
  PHARMACY: '/image/departments/pharmacy1.jpg',
  SOCIAL_SERVICES: '/image/departments/Nssf.jpg',
  ENDOSCOPY: '/image/departments/endoscpy.jpg',
  REHABILITATION: '/image/departments/ICU.jpg',

};

const getDepartmentImage = (dept: Department) => {
  const code = dept.code ?? '';
  return departmentImageMap[code] ?? dept.image ?? '/image/departments/emergency-care.jpg';
};

const getDepartmentName = (dept: Department, isKhmer: boolean) => {
  const normalizedName = dept.name?.toLowerCase() ?? '';
  if (normalizedName.includes('rehabilitation services') || normalizedName.includes('intensive care unit')) {
    return isKhmer ? 'ផ្នែកប្រពោធនកម្ម និងសណ្ដំ' : 'Intensive Care Unit - ICU';
  }

  if (isKhmer && dept.nameKm) return dept.nameKm;
  return dept.name || 'Department';
};

const getDepartmentDescription = (dept: Department, isKhmer: boolean) => {
  const normalizedName = dept.name?.toLowerCase() ?? '';
  if (normalizedName.includes('rehabilitation services') || normalizedName.includes('intensive care unit')) {
    return isKhmer
      ? 'ផ្តល់ការតាមដានជាបន្តបន្ទាប់ និងឧបករណ៍ជួយរស់ទំនើប សម្រាប់អ្នកជំងឺដែលស្ថិតក្នុងស្ថានភាពធ្ងន់ធ្ងរ និងត្រូវការថែទាំពិសេស។'
      : 'Provides continuous monitoring, advanced life-support systems, and specialized care for critically ill patients.';
  }

  if (isKhmer && dept.descKm) return dept.descKm;
  return dept.description || 'Department information is currently unavailable.';
};

/** Fades its card up once, the first time it scrolls into view. */
const RevealCard: React.FC<{ delay: number; children: React.ReactNode }> = ({ delay, children }) => {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setVisible(true);
        observer.disconnect();
      },
      { threshold: 0.1 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`dept-reveal h-full ${visible ? 'is-visible' : ''}`}
      style={{ animationDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
};

export const DepartmentsPage: React.FC = () => {
  const { isKhmer } = useLanguage();
  const [searchTerm, setSearchTerm] = useState('');

  const departmentsToRender = useMemo(() => {
    const normalizedQuery = searchTerm.trim().toLowerCase();

    return [...departments]
      .sort((a, b) => {
        const getPriority = (dept: Department) => {
          const label = `${dept.name ?? ''} ${dept.nameKm ?? ''}`.toLowerCase();
          return label.includes('oncology') || label.includes('radiotherapy') ? -1 : 0;
        };

        return getPriority(a) - getPriority(b);
      })
      .filter((dept) => {
        if (!normalizedQuery) return true;

        const searchableText = [
          dept.name,
          dept.nameKm,
          dept.code?.replace(/_/g, ' '),
          dept.description,
          dept.descKm,
          dept.head,
        ]
          .filter(Boolean)
          .join(' ')
          .toLowerCase();

        return searchableText.includes(normalizedQuery);
      });
  }, [searchTerm]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      {/* Header */}
      <div className="text-center space-y-3 max-w-2xl mx-auto">
        <h1 className="dept-enter text-3xl sm:text-4xl font-extrabold text-[#0F4C8A] font-serif">
          {isKhmer ? 'ផ្នែកព្យាបាលទាំងអស់' : 'Medical Departments'}
        </h1>
        <p className="dept-enter text-sm text-slate-600" style={{ animationDelay: '100ms' }}>
          {isKhmer
            ? 'មន្ទីរពេទ្យ ហ្លួងម៉ែ មានផ្នែកព្យាបាលឯកទេសជាច្រើន ប្រកបដោយសម្ភារៈទំនើប និងគ្រូពេទ្យជំនាញ'
            : 'Comprehensive clinical specialties equipped with modern diagnostic & treatment technology.'}
        </p>
      </div>

      {/* Search Filter Bar */}
      <div className="dept-enter max-w-md mx-auto" style={{ animationDelay: '200ms' }}>
        <Search
          value={searchTerm}
          onChange={setSearchTerm}
          placeholder={isKhmer ? 'ស្វែងរកផ្នែកព្យាបាល...' : 'Search department by name or service...'}
        />
      </div>

      {/* Content */}
      {departmentsToRender.length === 0 ? (
        <EmptyState
          title={isKhmer ? 'មិនរកឃើញផ្នែកព្យាបាល' : 'No departments found'}
          description={isKhmer ? 'សូមសាកល្បងស្វែងរកពាក្យគន្លឹះផ្សេងទៀត' : 'Try searching with a different term.'}
        />
      ) : (
        <div className="relative">
          {/* Soft colour shapes so the glass cards have something to blur */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
            <div className="absolute -left-10 top-[2%] h-80 w-80 rounded-full bg-[#0F4C8A]/25 blur-3xl" />
            <div className="absolute right-0 top-[12%] h-80 w-80 rounded-full bg-indigo-400/25 blur-3xl" />
            <div className="absolute left-1/3 top-[30%] h-96 w-96 rounded-full bg-sky-400/25 blur-3xl" />
            <div className="absolute -right-10 top-[50%] h-80 w-80 rounded-full bg-cyan-300/30 blur-3xl" />
            <div className="absolute left-0 top-[66%] h-80 w-80 rounded-full bg-blue-300/30 blur-3xl" />
            <div className="absolute bottom-0 right-1/4 h-80 w-80 rounded-full bg-sky-300/30 blur-3xl" />
          </div>
        <div className="relative grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {departmentsToRender.map((dept, index) => (
            <RevealCard key={dept.id} delay={(index % 3) * 100}>
            <div
              className="group flex h-full flex-col justify-between overflow-hidden rounded-3xl border border-white/80 bg-white/45 shadow-[0_12px_24px_-6px_rgba(15,76,138,0.2)] ring-1 ring-slate-900/5 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:bg-white/70 hover:shadow-[0_20px_36px_-8px_rgba(15,76,138,0.3)]"
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={getDepartmentImage(dept)}
                  alt={getDepartmentName(dept, isKhmer)}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0F4C8A]/50 via-[#0F4C8A]/10 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
              </div>
              <div className="p-6 space-y-4 flex-1">
                <div>
                  <h3 className="text-lg font-bold text-[#0F4C8A] group-hover:text-[#0F4C8A] transition-colors">
                    {getDepartmentName(dept, isKhmer)}
                  </h3>
                  {dept.head && (
                    <p className="text-xs text-slate-500 font-medium mt-0.5">
                      {isKhmer ? 'ប្រធានផ្នែក:' : 'Head:'} {dept.head.replace(/^Dr\.\s*/, 'Dr. Specialist ')}
                    </p>
                  )}
                </div>
                <p className="text-xs text-[#0F4C8A] leading-relaxed whitespace-pre-line">
                  {getDepartmentDescription(dept, isKhmer)}
                </p>
              </div>
              <div className="px-6 py-4 bg-white/30 border-t border-white/60">
                <Link
                  to={
                    dept.code === 'ONCOLOGY'
                      ? '/oncology'
                      : dept.code === 'GYNECOLOGIC_ONCOLOGY'
                      ? '/gynecologic'
                      : dept.code === 'SURGICAL_ONCOLOGY'
                      ? '/surgery'
                      : dept.code === 'OPD'
                      ? '/opd'
                      : dept.code === 'EMERGENCY'
                      ? '/emergency'
                      : dept.code === 'RADIOLOGY'
                      ? '/radiology'
                      : dept.code === 'LAB'
                      ? '/laboratory'
                      : dept.code === 'ANATOMICAL_PATHOLOGY'
                      ? '/pathology'
                      : dept.code === 'ENDOSCOPY'
                      ? '/endoscopy'
                      : dept.code === 'ICU'
                      ? '/icu'
                      : dept.code === 'PHARMACY'
                      ? '/pharmacy'
                      : dept.code === 'SOCIAL_SERVICES'
                      ? '/social-services'
                      : `/doctors?departmentId=${dept.id}`
                  }
                  className="text-xs font-bold text-[#0F4C8A] hover:underline flex items-center gap-1"
                >
                  <span>
                    {dept.code === 'ONCOLOGY' || dept.code === 'GYNECOLOGIC_ONCOLOGY' || dept.code === 'SURGICAL_ONCOLOGY' || dept.code === 'OPD' || dept.code === 'EMERGENCY' || dept.code === 'RADIOLOGY' || dept.code === 'LAB' || dept.code === 'ANATOMICAL_PATHOLOGY' || dept.code === 'ENDOSCOPY' || dept.code === 'ICU' || dept.code === 'PHARMACY' || dept.code === 'SOCIAL_SERVICES'
                      ? isKhmer
                        ? 'មើលផ្នែក'
                        : 'View Department'
                      : isKhmer
                      ? 'មើលគ្រូពេទ្យក្នុងផ្នែកនេះ'
                      : 'View Specialists'}
                  </span>
                  <ArrowRight className="w-3 h-3 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </div>
            </div>
            </RevealCard>
          ))}
        </div>
        </div>
      )}
    </div>
  );
};
