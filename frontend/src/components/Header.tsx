import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';
import { useAuth } from '../contexts/AuthContext';
import { HospitalLogo } from './HospitalLogo';
import { Menu, X, LogOut, LayoutDashboard } from 'lucide-react';

export const Header: React.FC = () => {
  const { lang, setLang, isKhmer } = useLanguage();
  const { user, logout } = useAuth();
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // On the Home page the header sits on the cover photo, see-through with white
  // text, and turns into the usual light bar once the page is scrolled.
  const isHome = location.pathname === '/';
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [location.pathname]);
  const onCover = isHome && !scrolled && !mobileMenuOpen;

  const isActive = (path: string) => location.pathname === path;

  const navItems = [
    { path: '/', label: 'Home', labelKm: 'ទំព័រដើម' },
    { path: '/about', label: 'About Us', labelKm: 'អំពីយើង' },
    { path: '/departments', label: 'Departments', labelKm: 'ផ្នែកព្យាបាល' },
    { path: '/doctors', label: 'Doctors', labelKm: 'គ្រូពេទ្យ' },
    { path: '/medical-activity', label: 'Medical Activity', labelKm: 'សកម្មភាពវេជ្ជសាស្ត្រ' },
    { path: '/news', label: 'News & Events', labelKm: 'ព័ត៌មាន' },
    { path: '/partnerships', label: 'Partnerships', labelKm: 'ដៃគូ' },
  ];

  return (
    <header
      className={`sticky top-0 z-40 transition-colors duration-300 ${isHome ? '-mb-20 lg:-mb-24' : ''} ${
        onCover ? 'text-white' : 'glass-nav text-[#0F4C8A]'
      }`}
    >
      <div className="max-w-7xl 2xl:max-w-[92rem] mx-auto px-4 sm:px-6 lg:px-8 h-20 lg:h-24 flex items-center justify-between gap-4">
        {/* Brand Logo */}
        <Link to="/" className="flex items-center gap-3 group">
          <div className="flex h-14 w-14 xl:h-16 xl:w-16 shrink-0 items-center justify-center overflow-hidden">
            <HospitalLogo className="h-full w-full object-contain" />
          </div>
          <div className="leading-tight">
            {isKhmer ? (
              <div className="text-xl sm:text-2xl xl:text-3xl xl:leading-normal font-bold leading-normal whitespace-nowrap font-khmer">
                មន្ទីរពេទ្យ ហ្លួង ម៉ែ
              </div>
            ) : (
              <div className="text-xl sm:text-2xl 2xl:text-3xl font-extrabold tracking-tight uppercase whitespace-nowrap font-sans">
                LUANG MÈ HOSPITAL
              </div>
            )}
          </div>
        </Link>

        {/* Desktop Navigation Items */}
        <nav className="hidden xl:flex items-center gap-2">
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`px-3 py-2 2xl:px-4 2xl:py-2.5 rounded-xl 2xl:text-base font-bold whitespace-nowrap transition-all ${isKhmer ? 'text-base' : 'text-sm'} ${
                isActive(item.path)
                  ? 'bg-[#0f4c8a] text-white shadow-sm'
                  : onCover
                  ? 'text-white hover:bg-white/20'
                  : 'text-[#0F4C8A] hover:bg-white/60'
              }`}
            >
              {isKhmer ? item.labelKm : item.label}
            </Link>
          ))}
        </nav>

        <div className="ml-auto xl:ml-0 hidden sm:flex items-center gap-3">
          <div className="flex items-center gap-1.5 bg-white/70 ring-1 ring-white/60 backdrop-blur p-0.5 rounded-lg text-xs 2xl:text-sm">
            <button
              onClick={() => setLang('en')}
              className={`px-2 py-0.5 rounded font-medium transition-colors ${
                lang === 'en' ? 'bg-[#0f4c8a] text-white' : 'text-slate-600 hover:text-[#0F4C8A]'
              }`}
            >
              EN
            </button>
            <button
              onClick={() => setLang('km')}
              className={`px-2 py-0.5 rounded font-medium transition-colors ${
                lang === 'km' ? 'bg-[#0f4c8a] text-white' : 'text-slate-600 hover:text-[#0F4C8A]'
              }`}
            >
              ខ្មែរ
            </button>
          </div>

          {user && (
            <div className="flex items-center gap-3">
              <Link
                to="/admin"
                className={`flex items-center gap-1 text-xs font-semibold transition-colors ${
                  onCover ? 'text-white hover:text-white/80' : 'text-[#0f4c8a] hover:text-[#0d3f75]'
                }`}
              >
                <LayoutDashboard className="w-3.5 h-3.5" />
                {isKhmer ? 'ផ្ទាំងគ្រប់គ្រង' : 'Portal'}
              </Link>
              <button
                onClick={() => logout()}
                className={`flex items-center gap-1 text-xs transition-colors ${
                  onCover ? 'text-white hover:text-white/80' : 'text-slate-600 hover:text-[#0F4C8A]'
                }`}
              >
                <LogOut className="w-3.5 h-3.5" />
                {isKhmer ? 'ចាកចេញ' : 'Logout'}
              </button>
            </div>
          )}
        </div>

        {/* Mobile Hamburger Toggle */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className={`xl:hidden p-2 focus:outline-none ${onCover ? 'text-white' : 'text-slate-700 hover:text-[#0F4C8A]'}`}
          aria-label={isKhmer ? 'ម៉ឺនុយ' : 'Menu'}
          aria-expanded={mobileMenuOpen}
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="glass-nav xl:hidden px-4 pt-3 pb-6 space-y-2 animate-fadeIn">
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              onClick={() => setMobileMenuOpen(false)}
              className={`block px-4 py-2.5 rounded-xl text-sm font-bold transition-colors ${
                isActive(item.path)
                  ? 'bg-[#0f4c8a] text-white'
                  : 'text-[#0F4C8A] hover:bg-slate-100'
              }`}
            >
              {isKhmer ? item.labelKm : item.label}
            </Link>
          ))}

          <div className="pt-4 border-t border-slate-200" />
        </div>
      )}
    </header>
  );
};
