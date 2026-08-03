import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, ChevronLeft, ChevronRight, Film, Image as ImageIcon, PlayCircle, Search, SlidersHorizontal } from 'lucide-react';
import { MEDIA_GALLERY, type GalleryMediaItem, type GalleryMediaType } from '../data/mediaGalleryData';
import { MediaLightbox } from './ui/media-lightbox';

interface GallerySectionProps {
  onOpenInspectionModal?: () => void;
}

type GalleryFilter = 'all' | GalleryMediaType;

const PAGE_SIZE_DESKTOP = 8;
const PAGE_SIZE_COMPACT = 6;

export function GallerySection({ onOpenInspectionModal }: GallerySectionProps) {
  const reduceMotion = useReducedMotion();
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<GalleryFilter>('all');
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(PAGE_SIZE_DESKTOP);
  const [transitionDirection, setTransitionDirection] = useState(1);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const cardRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const lastFocusedCardId = useRef<string | null>(null);

  useEffect(() => {
    const updatePageSize = () => setPageSize(window.matchMedia('(min-width: 640px)').matches ? PAGE_SIZE_DESKTOP : PAGE_SIZE_COMPACT);
    updatePageSize();
    window.addEventListener('resize', updatePageSize, { passive: true });
    return () => window.removeEventListener('resize', updatePageSize);
  }, []);

  const filteredItems = useMemo(() => {
    const normalizedQuery = query.trim().toLocaleLowerCase('bg-BG');
    return MEDIA_GALLERY.filter((item) => {
      if (filter !== 'all' && item.type !== filter) return false;
      if (!normalizedQuery) return true;
      return [item.title, item.alt, item.type, ...item.keywords].some((value) => value.toLocaleLowerCase('bg-BG').includes(normalizedQuery));
    });
  }, [filter, query]);

  const totalPages = Math.max(1, Math.ceil(filteredItems.length / pageSize));
  const safePage = Math.min(currentPage, totalPages);
  const pageItems = filteredItems.slice((safePage - 1) * pageSize, safePage * pageSize);

  useEffect(() => {
    setCurrentPage(1);
  }, [filter, query]);

  useEffect(() => {
    if (currentPage > totalPages) setCurrentPage(totalPages);
  }, [currentPage, totalPages]);

  useEffect(() => {
    if (selectedIndex === null && lastFocusedCardId.current) {
      cardRefs.current[lastFocusedCardId.current]?.focus();
      lastFocusedCardId.current = null;
    }
  }, [selectedIndex]);

  const changePage = (nextPage: number) => {
    const boundedPage = Math.min(totalPages, Math.max(1, nextPage));
    setTransitionDirection(boundedPage >= safePage ? 1 : -1);
    setCurrentPage(boundedPage);
  };

  const openLightbox = (item: GalleryMediaItem) => {
    lastFocusedCardId.current = item.id;
    setSelectedIndex(filteredItems.findIndex((candidate) => candidate.id === item.id));
  };

  const pageNumbers = Array.from({ length: totalPages }, (_, index) => index + 1).filter((page) => totalPages <= 5 || page === 1 || page === totalPages || Math.abs(page - safePage) <= 1);

  return (
    <section id="projects" className="chapter gallery-chapter relative overflow-hidden bg-[#f1eee8] px-5 py-14 sm:px-8 lg:px-12 lg:py-16">
      <div className="pointer-events-none absolute inset-0 opacity-[0.035] [background-image:radial-gradient(#182326_1px,transparent_1px)] [background-size:40px_40px]" />
      <div className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-col">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <motion.div initial={reduceMotion ? false : { opacity: 0, x: -14 }} whileInView={reduceMotion ? undefined : { opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.4 }} className="mb-4 flex items-center gap-3 text-[10px] font-black uppercase tracking-[0.24em] text-[#d7612b]"><span className="h-px w-10 bg-[#d7612b]" /> Нашата работа</motion.div>
            <motion.h2 initial={reduceMotion ? false : { opacity: 0, y: 18 }} whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }} className="text-[clamp(2.8rem,6vw,6.5rem)] font-black leading-[0.88] tracking-[-0.075em] text-[#182326]">Покриви,<br className="hidden sm:block" /> направени да <span className="text-[#7b817f]">останат.</span></motion.h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-[#59615f] sm:text-base lg:text-right">Разгледайте реални обекти на Миш Строй. Търсете по вид работа или преглеждайте снимките и видеото страница по страница.</p>
        </div>

        <div className="mt-8 flex flex-col gap-3 rounded-[1.5rem] border border-[#182326]/10 bg-white/55 p-3 shadow-sm backdrop-blur sm:flex-row sm:items-center sm:justify-between sm:rounded-full sm:p-2">
          <label className="flex min-w-0 flex-1 items-center gap-3 rounded-full bg-white px-4 py-3 text-[#59615f] focus-within:ring-2 focus-within:ring-[#e87538]/40">
            <Search className="h-4 w-4 shrink-0 text-[#e87538]" />
            <span className="sr-only">Търсене в галерията</span>
            <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Търсене в галерията" className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-[#7b817f]" />
          </label>
          <div className="flex items-center gap-2 overflow-x-auto px-1 pb-1 sm:pb-0">
            <SlidersHorizontal className="ml-2 h-4 w-4 shrink-0 text-[#7b817f]" aria-hidden="true" />
            {(['all', 'image', 'video'] as GalleryFilter[]).map((option) => {
              const isActive = filter === option;
              const label = option === 'all' ? 'Всички' : option === 'image' ? 'Снимки' : 'Видео';
              return <button key={option} type="button" onClick={() => setFilter(option)} className={`whitespace-nowrap rounded-full px-4 py-2 text-[10px] font-black uppercase tracking-[0.14em] transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#e87538] ${isActive ? 'bg-[#182326] text-white' : 'text-[#59615f] hover:bg-[#182326]/10'}`} aria-pressed={isActive}>{label}</button>;
            })}
          </div>
        </div>

        <div className="mt-5 min-h-[390px] sm:min-h-[430px]">
          {pageItems.length > 0 ? (
            <AnimatePresence mode="wait" initial={false} custom={transitionDirection}>
              <motion.div key={`${safePage}-${filter}-${query}`} custom={transitionDirection} variants={{ enter: (direction: number) => reduceMotion ? { opacity: 0 } : { opacity: 0, x: direction * 24 }, center: { opacity: 1, x: 0 }, exit: (direction: number) => reduceMotion ? { opacity: 0 } : { opacity: 0, x: direction * -24 } }} initial="enter" animate="center" exit="exit" transition={{ duration: reduceMotion ? 0.12 : 0.28, ease: 'easeOut' }} className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
                {pageItems.map((item, index) => <MediaCard key={item.id} item={item} index={(safePage - 1) * pageSize + index} onOpen={() => openLightbox(item)} buttonRef={(node) => { cardRefs.current[item.id] = node; }} />)}
              </motion.div>
            </AnimatePresence>
          ) : (
            <div className="flex min-h-[390px] items-center justify-center rounded-[1.5rem] border border-dashed border-[#182326]/20 bg-white/35 p-8 text-center">
              <div><Search className="mx-auto h-8 w-8 text-[#e87538]" /><h3 className="mt-4 text-xl font-black">Няма намерени резултати</h3><p className="mt-2 text-sm text-[#59615f]">Опитайте с друга дума или изчистете филтрите.</p><button type="button" onClick={() => { setQuery(''); setFilter('all'); }} className="mt-5 rounded-full bg-[#182326] px-5 py-3 text-[10px] font-black uppercase tracking-[0.15em] text-white">Покажи всички</button></div>
            </div>
          )}
        </div>

        <div className="mt-5 flex flex-col items-center justify-between gap-4 border-t border-[#182326]/10 pt-4 sm:flex-row">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#7b817f]">{filteredItems.length} {filteredItems.length === 1 ? 'резултат' : 'резултата'} · страница {safePage} от {totalPages}</p>
          <nav className="flex items-center gap-1" aria-label="Страници на галерията">
            <button type="button" onClick={() => changePage(safePage - 1)} disabled={safePage === 1} className="rounded-full p-2 text-[#182326] transition hover:bg-white disabled:cursor-not-allowed disabled:opacity-30 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#e87538]" aria-label="Предишна страница"><ChevronLeft className="h-5 w-5" /></button>
            {pageNumbers.map((page) => <button key={page} type="button" onClick={() => changePage(page)} aria-current={safePage === page ? 'page' : undefined} className={`min-w-9 rounded-full px-3 py-2 text-xs font-black transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#e87538] ${safePage === page ? 'bg-[#e87538] text-white' : 'text-[#59615f] hover:bg-white'}`}>{page}</button>)}
            <button type="button" onClick={() => changePage(safePage + 1)} disabled={safePage === totalPages} className="rounded-full p-2 text-[#182326] transition hover:bg-white disabled:cursor-not-allowed disabled:opacity-30 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#e87538]" aria-label="Следваща страница"><ChevronRight className="h-5 w-5" /></button>
          </nav>
        </div>

        <div className="mt-4 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#7b817f]">Реални обекти · Стара Загора и региона</span>
          <button type="button" onClick={onOpenInspectionModal} className="inline-flex items-center gap-2 rounded-full bg-[#e87538] px-5 py-3 text-[10px] font-black uppercase tracking-[0.16em] text-white transition hover:-translate-y-0.5 hover:bg-[#f18a50] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#182326]">Заяви безплатен оглед <ArrowUpRight className="h-4 w-4" /></button>
        </div>
      </div>

      <MediaLightbox items={filteredItems} selectedIndex={selectedIndex ?? 0} isOpen={selectedIndex !== null} onClose={() => setSelectedIndex(null)} onSelect={setSelectedIndex} />
    </section>
  );
}

interface MediaCardProps {
  item: GalleryMediaItem;
  index: number;
  onOpen: () => void;
  buttonRef: (node: HTMLButtonElement | null) => void;
}

function MediaCard({ item, index, onOpen, buttonRef }: MediaCardProps) {
  return (
    <motion.button type="button" ref={buttonRef} onClick={onOpen} whileHover={{ y: -3 }} transition={{ duration: 0.2 }} className="group relative overflow-hidden rounded-[1.25rem] bg-[#182326] text-left shadow-[0_14px_30px_rgba(24,35,38,0.12)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e87538]">
      <div className={`relative aspect-[4/3] overflow-hidden ${item.orientation === 'portrait' ? 'bg-[#d8d1c7]' : 'bg-[#c8c2b8]'}`}>
        <img src={item.src} alt="" loading={index < 4 ? 'eager' : 'lazy'} className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#182326]/85 via-transparent to-transparent" />
        {item.type === 'video' && <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full bg-[#e87538] px-2.5 py-1 text-[9px] font-black uppercase tracking-[0.12em] text-white"><PlayCircle className="h-3 w-3" /> Видео</span>}
        <span className="absolute bottom-3 left-3 right-3 flex items-end justify-between gap-2 text-white"><span><span className="block text-sm font-black tracking-[-0.03em]">{item.title}</span><span className="mt-1 block text-[10px] uppercase tracking-[0.14em] text-white/65">{item.type === 'video' ? 'Видео от обект' : 'Покривен обект'}</span></span>{item.type === 'video' ? <Film className="h-4 w-4 shrink-0 text-[#f08a50]" /> : <ImageIcon className="h-4 w-4 shrink-0 text-[#f08a50]" />}</span>
      </div>
    </motion.button>
  );
}
