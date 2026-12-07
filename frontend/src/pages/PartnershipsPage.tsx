import React from 'react';
import { Partnership } from '../types';
import { partnerships } from '../data/catalog';
import { useLanguage } from '../contexts/LanguageContext';
import { EmptyState } from '../components/EmptyState';
import { Building2, Globe2, GraduationCap } from 'lucide-react';

const getCountryLabel = (country: string, isKhmer: boolean) => {
  const map: Record<string, { en: string; km: string }> = {
    Cambodia: { en: 'Cambodia', km: 'កម្ពុជា' },
    International: { en: 'International', km: 'អន្តរជាតិ' },
    Australia: { en: 'Australia', km: 'អូស្ត្រាលី' },
    France: { en: 'France', km: 'បារាំង' },
    'South Korea': { en: 'South Korea', km: 'កូរ៉េ' },
    China: { en: 'China', km: 'ចិន' },
  };

  const value = map[country] ?? { en: country, km: country };
  return isKhmer ? value.km : value.en;
};

export const PartnershipsPage: React.FC = () => {
  const { isKhmer } = useLanguage();

  const data = partnerships;

  const nationalPartners = data.filter((part) => part.country === 'Cambodia');

  const internationalPartners = data.filter((part) => part.country !== 'Cambodia');

  const renderCard = (part: Partnership) => {
    // Partner names stay in English.
    return (
    <div
      key={part.id}
      className="group rounded-[28px] glass p-5 transition duration-200 hover:-translate-y-1 hover:"
    >
      <div className="mb-4 flex items-center justify-between gap-3">
        <div className="flex h-14 w-14 items-center justify-center overflow-hidden rounded-2xl border border-slate-200 bg-slate-50">
          {part.image ? (
            <img src={part.image} alt={part.name} className="h-full w-full object-cover" />
          ) : (
            <span className="text-2xl">{part.icon || '🏥'}</span>
          )}
        </div>
      </div>

      <div>
        <h3 className="text-lg font-bold text-[#0F4C8A] group-hover:text-[#0F4C8A]">
          {part.name}
        </h3>
        <p className="mt-1 text-xs font-semibold uppercase tracking-[0.12em] text-slate-500">
          {getCountryLabel(part.country, isKhmer)}
        </p>
      </div>
    </div>
    );
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      <div className="text-center space-y-3 max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-2 rounded-full border border-[#0F4C8A]/20 bg-[#0F4C8A]/5 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-[#0F4C8A]">
          <Building2 className="h-3.5 w-3.5" />
          {isKhmer ? 'ដៃគូកិច្ចសហប្រតិបត្តិការទាំងអស់' : 'Our Partnerships'}
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-[#0F4C8A] font-serif">
          {isKhmer ? 'កិច្ចសហប្រតិបត្តិការក្នុង និងអន្តរជាតិ' : 'National and International Partnerships'}
        </h1>
        <p className="text-sm text-slate-600">
          {isKhmer
            ? 'មន្ទីរពេទ្យថ្នាក់ជាតិឯកទេសព្យាបាលជំងឺមហារីក'
            : 'The National Cancer Hospital'}
        </p>
      </div>

      {data.length === 0 ? (
        <EmptyState title={isKhmer ? 'មិនមានទិន្នន័យដៃគូ' : 'No partnerships listed'} />
      ) : (
        <div className="space-y-10">
          <section className="rounded-[30px] glass p-6 md:p-8">
            <div className="mb-6 flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#0F4C8A]/10 text-[#0F4C8A]">
                <GraduationCap className="h-5 w-5" />
              </div>
              <h2 className="text-2xl font-bold text-[#0F4C8A]">
                {isKhmer ? 'ដៃគូក្នុង​ជាតិ' : 'National Partnerships'}
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
              {nationalPartners.length > 0 ? nationalPartners.map(renderCard) : <p className="text-slate-500">{isKhmer ? 'មិនមានដៃគូក្នុងស្រុក' : 'No national partnerships available.'}</p>}
            </div>
          </section>

          <section className="rounded-[30px] glass p-6 md:p-8">
            <div className="mb-6 flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#0F4C8A]/10 text-[#0F4C8A]">
                <Globe2 className="h-5 w-5" />
              </div>
              <h2 className="text-2xl font-bold text-[#0F4C8A]">
                {isKhmer ? 'កិច្ចសហប្រតិបត្តិការអន្តរជាតិ' : 'International Partnerships'}
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5">
              {internationalPartners.length > 0 ? internationalPartners.map(renderCard) : <p className="text-slate-500">{isKhmer ? 'មិនមានដៃគូអន្តរជាតិ' : 'No international partnerships available.'}</p>}
            </div>
          </section>
        </div>
      )}
    </div>
  );
};
