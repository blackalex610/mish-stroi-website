import React from 'react';
import { ArrowUpRight, Clock3, MapPin, Phone } from 'lucide-react';
import { COMPANY_INFO } from '../data/companyData';

interface ContactFooterProps {
  onOpenInspectionModal: () => void;
}

const mapQuery = encodeURIComponent('бул. "Свети Патриарх Евтимий" 128, 6000 Стара Загора, Bulgaria');

export const ContactFooter: React.FC<ContactFooterProps> = ({ onOpenInspectionModal }) => (
  <section id="contact" className="chapter contact-chapter overflow-hidden bg-[#182326] text-white lg:flex lg:min-h-[100svh] lg:flex-col">
    <div className="mx-auto grid w-full max-w-[1440px] items-stretch gap-0 lg:min-h-0 lg:flex-1 lg:grid-cols-2">
      <div data-motion="contact-panel" className="flex flex-col justify-center px-6 py-10 sm:px-10 sm:py-12 lg:px-16 lg:py-8">
        <div className="mb-4 flex items-center gap-3 text-[10px] font-black uppercase tracking-[0.24em] text-[#f08a50]"><span className="h-px w-10 bg-[#f08a50]" /> Контакти</div>
        <h2 className="max-w-xl text-[clamp(2.8rem,6vw,6.4rem)] font-black leading-[0.86] tracking-[-0.08em]">Нека покривът<br /><span className="text-[#f08a50]">започне оттук.</span></h2>
        <p className="mt-4 max-w-md text-sm leading-relaxed text-white/60 sm:text-base">Разкажете ни какво се случва. Ще направим оглед, ще изясним решението и ще дадем ясна следваща стъпка.</p>
        <div className="mt-5 flex flex-col gap-2">
          <a href={`tel:+359885271342`} className="flex items-center gap-4 text-lg font-bold transition hover:text-[#f08a50]"><Phone className="h-5 w-5 text-[#f08a50]" /> {COMPANY_INFO.phoneFormatted}</a>
          <div className="flex items-start gap-4 text-sm text-white/60"><MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#f08a50]" /> {COMPANY_INFO.address}</div>
          <div className="flex items-center gap-4 text-sm text-white/60"><Clock3 className="h-5 w-5 text-[#f08a50]" /> {COMPANY_INFO.hours}</div>
        </div>
        <button onClick={onOpenInspectionModal} className="mt-5 inline-flex w-fit items-center gap-3 rounded-full bg-[#e87538] px-5 py-3 text-xs font-black uppercase tracking-[0.14em] transition hover:-translate-y-1 hover:bg-[#f18a50]">Заяви безплатен оглед <ArrowUpRight className="h-4 w-4" /></button>
      </div>

      <div className="min-h-[260px] border-t border-[#0b1518] bg-[#0b1518] p-2 shadow-[0_18px_45px_rgba(0,0,0,0.28)] lg:min-h-0 lg:border-l lg:border-t-0 lg:p-3">
        <iframe title="Локация на Миш Строй в Стара Загора" src={`https://www.google.com/maps?q=${mapQuery}&output=embed`} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="block h-full min-h-[244px] w-full rounded-lg border border-[#26383b] grayscale-[.3] lg:min-h-0" />
      </div>
    </div>

    <footer className="border-t border-white/10 px-6 py-5 sm:px-10 lg:px-16">
      <div className="mx-auto flex max-w-[1440px] flex-col justify-between gap-5 text-xs text-white/45 sm:flex-row sm:items-center">
        <div><p className="font-bold uppercase tracking-[0.16em] text-white/75">{COMPANY_INFO.fullBusinessName}</p><p className="mt-2">Професионален ремонт на покриви и безшевни олуци в Стара Загора и региона.</p></div>
        <div className="flex gap-5 font-bold uppercase tracking-[0.12em]"><a href="#projects" className="hover:text-[#f08a50]">Нашата работа</a><a href="#reviews" className="hover:text-[#f08a50]">Отзиви</a><a href="#top" className="hover:text-[#f08a50]">Начало</a></div>
      </div>
    </footer>
  </section>
);