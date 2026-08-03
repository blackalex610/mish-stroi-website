import React, { useRef, useState } from 'react';
import { useCinematicMotion } from './hooks/useCinematicMotion';
import { Calendar, Phone } from 'lucide-react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { GallerySection } from './components/GallerySection';
import { TrustSection } from './components/TrustSection';
import { ContactFooter } from './components/ContactFooter';

export default function App() {
  const [isInspectionModalOpen, setIsInspectionModalOpen] = useState(false);
  const [inspectionModalServiceName, setInspectionModalServiceName] = useState('');
  const [inspectionModalNotes, setInspectionModalNotes] = useState('');
  const motionRoot = useRef<HTMLDivElement>(null);
  useCinematicMotion(motionRoot);

  const handleOpenInspectionModal = (serviceName = '', notes = '') => {
    setInspectionModalServiceName(serviceName);
    setInspectionModalNotes(notes);
    setIsInspectionModalOpen(true);
  };

  return (
    <div ref={motionRoot} className="min-h-screen overflow-x-hidden bg-[#f1eee8] text-[#182326] selection:bg-[#e87538] selection:text-white">
      <Header onOpenInspectionModal={() => handleOpenInspectionModal()} />

      <main className="pb-20 md:pb-0">
        <Hero onOpenInspectionModal={() => handleOpenInspectionModal()} />
        <GallerySection
          onOpenInspectionModal={() => handleOpenInspectionModal()}
        />
        <TrustSection />
        <ContactFooter onOpenInspectionModal={() => handleOpenInspectionModal()} />
      </main>

      {isInspectionModalOpen && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-[#182326]/80 p-4 backdrop-blur-md" role="dialog" aria-modal="true" aria-labelledby="inspection-title" onClick={() => setIsInspectionModalOpen(false)}>
          <div className="w-full max-w-lg rounded-[2rem] bg-[#f1eee8] p-7 text-[#182326] shadow-2xl sm:p-9" onClick={(event) => event.stopPropagation()}>
            <div className="mb-7 flex items-start justify-between gap-6"><div><p className="text-[10px] font-black uppercase tracking-[0.2em] text-[#d7612b]">Миш Строй · Стара Загора</p><h2 id="inspection-title" className="mt-3 text-3xl font-black tracking-[-0.05em]">Безплатен оглед</h2></div><button onClick={() => setIsInspectionModalOpen(false)} className="rounded-full border border-[#182326]/15 px-3 py-2 text-xs font-bold" aria-label="Затвори">Затвори</button></div>
            <p className="text-sm leading-relaxed text-[#59615f]">Свържете се с нас, за да уговорим удобен час. Огледът е безплатен за Стара Загора и региона.</p>
            {inspectionModalServiceName && <p className="mt-4 rounded-2xl bg-white px-4 py-3 text-sm font-bold">Услуга: {inspectionModalServiceName}</p>}
            {inspectionModalNotes && <p className="mt-2 rounded-2xl bg-white px-4 py-3 text-sm text-[#59615f]">{inspectionModalNotes}</p>}
            <a href="tel:+359885271342" className="mt-7 flex items-center justify-center rounded-full bg-[#e87538] px-5 py-4 text-sm font-black uppercase tracking-[0.12em] text-white transition hover:bg-[#f18a50]">Обади се: 088 527 1342</a>
          </div>
        </div>
      )}

      <div className="fixed bottom-0 left-0 right-0 z-40 flex items-center gap-2 border-t border-white/10 bg-[#182326]/95 p-3 shadow-2xl backdrop-blur-md md:hidden">
        <a href="tel:+359885271342" className="flex flex-1 items-center justify-center gap-2 rounded-full bg-[#e87538] px-3 py-3 text-center text-xs font-black uppercase tracking-[0.12em] text-white">
          <Phone className="h-4 w-4" />
          Обади се
        </a>
        <button onClick={() => handleOpenInspectionModal()} className="rounded-full border border-white/15 bg-white/10 p-3 text-white" aria-label="Заяви безплатен оглед">
          <Calendar className="h-4 w-4 text-[#e87538]" />
        </button>
      </div>
    </div>
  );
}
