import React from 'react';
import { ArrowDown, ArrowUpRight, MapPin, Phone, ShieldCheck, Star } from 'lucide-react';
import { COMPANY_INFO } from '../data/companyData';
import heroImg from '../assets/images/hero_roof_repair_1785605187694.jpg';

interface HeroProps {
  onOpenInspectionModal: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenInspectionModal }) => (
  <section id="top" className="chapter hero-chapter relative flex min-h-[max(100svh,680px)] items-end overflow-hidden bg-[#182326] text-white">
    <div data-motion="hero-media" className="absolute inset-0">
      <img src={heroImg} alt="Професионален ремонт на покрив в Стара Загора" className="h-full w-full object-cover object-center opacity-75" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#182326] via-[#182326]/70 to-[#182326]/10" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#182326] via-[#182326]/10 to-[#182326]/35" />
    </div>
    <div className="hero-drift absolute bottom-[-8%] right-[-4%] h-[46%] w-[52%] rounded-full bg-[#f08a50]/10 blur-3xl" />

    <div className="relative z-10 mx-auto grid w-full max-w-[1440px] items-end gap-10 px-6 pb-16 pt-36 sm:px-10 lg:grid-cols-[minmax(0,1fr)_360px] lg:px-16 lg:pb-20">
      <div className="max-w-4xl">
        <div className="mb-6 flex items-center gap-3 text-[10px] font-black uppercase tracking-[0.24em] text-[#f08a50]"><span className="h-px w-10 bg-[#f08a50]" /> Стара Загора · 24/7</div>
        <h1 data-motion="hero-title" className="max-w-4xl text-[clamp(3.3rem,9vw,8.8rem)] font-black leading-[0.86] tracking-[-0.07em]">Покрив,<br /><span className="text-[#f08a50]">който пази.</span></h1>
        <p className="mt-7 max-w-xl text-base leading-relaxed text-white/72 sm:text-lg">Ремонт на покриви и безшевни олуци с ясен процес, чист монтаж и писмена гаранция до 30 години.</p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
          <button onClick={onOpenInspectionModal} className="group inline-flex items-center justify-center gap-3 rounded-full bg-[#e87538] px-6 py-4 text-xs font-black uppercase tracking-[0.14em] text-white transition hover:-translate-y-1 hover:bg-[#f18a50]">Заяви безплатен оглед <ArrowUpRight className="h-4 w-4 transition group-hover:translate-x-1 group-hover:-translate-y-1" /></button>
          <a href={`tel:${COMPANY_INFO.phoneHref}`} className="inline-flex items-center justify-center gap-2 rounded-full border border-white/25 px-6 py-4 text-xs font-bold tracking-[0.12em] text-white/85 transition hover:border-[#f08a50] hover:text-[#f08a50]"><Phone className="h-4 w-4" /> {COMPANY_INFO.phone}</a>
        </div>
      </div>

      <div className="rounded-[2rem] border border-white/15 bg-[#182326]/45 p-5 backdrop-blur-md">
        <div className="flex items-center justify-between border-b border-white/10 pb-4"><span className="text-[10px] font-bold uppercase tracking-[0.16em] text-white/55">Google рейтинг</span><div className="flex gap-0.5 text-[#f7b955]" aria-label="5 от 5 звезди">{[1, 2, 3, 4, 5].map((star) => <Star key={star} className="h-3.5 w-3.5 fill-current" />)}</div></div>
        <div className="mt-5 flex items-end gap-3"><strong className="text-5xl font-black tracking-[-0.08em]">5.0</strong><span className="pb-1 text-xs text-white/55">{COMPANY_INFO.googleReviewCount} отзива</span></div>
        <div className="mt-5 flex gap-3 text-xs leading-relaxed text-white/62"><ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#f08a50]" /><span>Писмена гаранция и безплатен оглед в Стара Загора и региона.</span></div>
        <div className="mt-4 flex gap-3 text-xs leading-relaxed text-white/62"><MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#f08a50]" /><span>{COMPANY_INFO.address}</span></div>
      </div>
    </div>
    <a href="#projects" className="absolute bottom-6 left-1/2 z-10 hidden -translate-x-1/2 items-center gap-2 text-[9px] font-bold uppercase tracking-[0.22em] text-white/45 transition hover:text-white sm:flex">Разгледай <ArrowDown className="hero-drift h-3.5 w-3.5" /></a>
  </section>
);
