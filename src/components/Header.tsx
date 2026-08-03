import React, { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, Phone, Star, X } from 'lucide-react';
import { COMPANY_INFO } from '../data/companyData';
import designerLogo from '../../Designer.png';

interface HeaderProps {
  onOpenInspectionModal: () => void;
}

const navItems = [
  { label: 'Нашата работа', href: '#projects' },
  { label: 'Отзиви', href: '#reviews' },
  { label: 'Контакти', href: '#contact' },
];

export const Header: React.FC<HeaderProps> = ({ onOpenInspectionModal }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 32);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const closeMenu = () => setMobileMenuOpen(false);

  return (
    <header data-site-header className="fixed inset-x-0 top-0 z-50 px-4 pt-2 sm:px-6 lg:px-10">
      <nav className={`mx-auto flex max-w-[1440px] items-center justify-between rounded-full border px-3 py-2 text-white transition-all duration-500 ${isScrolled ? 'border-white/20 bg-white/[0.06] shadow-xl shadow-black/10 backdrop-blur-xl' : 'border-transparent bg-transparent'}`} aria-label="Основна навигация">
        <a href="#top" className="flex min-w-0 items-center gap-3 rounded-full px-2 py-1 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#e87538]" onClick={closeMenu}>
          <img src={designerLogo} alt="Миш Строй — ремонт на покриви и безшевни улуци" className="h-10 w-10 rounded-full object-cover ring-1 ring-white/30 sm:h-11 sm:w-11" />
          <span className="hidden text-[11px] font-bold uppercase tracking-[0.18em] text-white/85 sm:block">Миш Строй</span>
        </a>

        <div className="hidden items-center gap-7 lg:flex">
          {navItems.map((item) => <a key={item.href} href={item.href} className="text-[11px] font-bold uppercase tracking-[0.18em] text-white transition-colors drop-shadow-[0_1px_8px_rgba(0,0,0,.35)] hover:text-[#f08a50] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#e87538]">{item.label}</a>)}
        </div>

        <div className="flex items-center gap-2">
          <a href={`tel:${COMPANY_INFO.phoneHref}`} className="hidden items-center gap-2 rounded-full border border-white/20 px-4 py-2 text-[11px] font-bold tracking-[0.12em] text-white/85 transition hover:border-[#e87538] hover:text-[#e87538] sm:flex">
            <Phone className="h-3.5 w-3.5" />
            {COMPANY_INFO.phone}
          </a>
          <button onClick={onOpenInspectionModal} className="hidden items-center gap-2 rounded-full bg-[#e87538] px-4 py-2.5 text-[10px] font-black uppercase tracking-[0.16em] text-white transition hover:-translate-y-0.5 hover:bg-[#f18a50] sm:flex">
            Оглед <ArrowUpRight className="h-3.5 w-3.5" />
          </button>
          <button className="rounded-full border border-white/20 p-2 text-white lg:hidden" onClick={() => setMobileMenuOpen((open) => !open)} aria-expanded={mobileMenuOpen} aria-controls="mobile-navigation" aria-label={mobileMenuOpen ? 'Затвори меню' : 'Отвори меню'}>
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {mobileMenuOpen && <div id="mobile-navigation" className="mx-auto mt-2 max-w-[1440px] rounded-3xl border border-white/15 bg-white/[0.08] p-5 text-white shadow-2xl backdrop-blur-xl lg:hidden">
        <div className="grid gap-1">
          {navItems.map((item) => <a key={item.href} href={item.href} onClick={closeMenu} className="rounded-xl px-3 py-3 text-sm font-bold uppercase tracking-[0.14em] text-white/80 hover:bg-white/10 hover:text-[#e87538]">{item.label}</a>)}
        </div>
        <div className="mt-4 border-t border-white/10 pt-4">
          <a href={`tel:${COMPANY_INFO.phoneHref}`} onClick={closeMenu} className="flex items-center gap-2 px-3 py-2 text-sm font-bold text-[#e87538]"><Phone className="h-4 w-4" /> {COMPANY_INFO.phone}</a>
          <button onClick={() => { closeMenu(); onOpenInspectionModal(); }} className="mt-2 flex w-full items-center justify-center gap-2 rounded-full bg-[#e87538] px-4 py-3 text-xs font-black uppercase tracking-[0.14em]">Заяви безплатен оглед <ArrowUpRight className="h-4 w-4" /></button>
        </div>
      </div>}
    </header>
  );
};
