import { useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { GalleryMediaItem } from '../../data/mediaGalleryData';

interface MediaLightboxProps {
  items: GalleryMediaItem[];
  selectedIndex: number;
  isOpen: boolean;
  onClose: () => void;
  onSelect: (index: number) => void;
}

export function MediaLightbox({ items, selectedIndex, isOpen, onClose, onSelect }: MediaLightboxProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const returnFocusRef = useRef<HTMLElement | null>(null);
  const selectedItem = items[selectedIndex];

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen && !dialog.open) {
      returnFocusRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
      dialog.showModal();
    } else if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.body.style.overflow = previousOverflow;
      videoRef.current?.pause();
      videoRef.current?.load();
    };
  }, [isOpen, selectedIndex]);

  useEffect(() => {
    if (!isOpen || selectedItem?.type !== 'video') return;
    const video = videoRef.current;
    if (!video) return;

    video.muted = true;
    void video.play().catch(() => undefined);
  }, [isOpen, selectedIndex, selectedItem?.type]);

  const closeAndRestoreFocus = () => {
    videoRef.current?.pause();
    onClose();
    requestAnimationFrame(() => returnFocusRef.current?.focus());
  };

  const selectPrevious = () => onSelect(Math.max(0, selectedIndex - 1));
  const selectNext = () => onSelect(Math.min(items.length - 1, selectedIndex + 1));

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (!isOpen) return;
      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        selectPrevious();
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        selectNext();
      } else if (event.key === 'Escape') {
        event.preventDefault();
        closeAndRestoreFocus();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  });

  if (!selectedItem) return null;

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="media-lightbox-title"
      aria-describedby="media-lightbox-description"
      className="m-0 h-full max-h-none w-full max-w-none border-0 bg-[#182326]/95 p-0 text-[#f1eee8] backdrop:bg-[#182326]/95"
      onClose={closeAndRestoreFocus}
      onClick={(event) => {
        if (event.target === event.currentTarget) closeAndRestoreFocus();
      }}
    >
      <div className="flex h-[100svh] min-h-[420px] flex-col p-4 sm:p-6 lg:p-8">
        <header className="flex items-center justify-between gap-4">
          <div>
            <p className="text-[10px] font-black uppercase tracking-[0.22em] text-[#f08a50]">Миш Строй · Галерия</p>
            <h2 id="media-lightbox-title" className="mt-1 text-lg font-black tracking-[-0.03em] sm:text-2xl">{selectedItem.title}</h2>
            <p id="media-lightbox-description" className="sr-only">Преглед на {selectedItem.alt}. Използвайте стрелките за смяна на медия.</p>
          </div>
          <button type="button" onClick={closeAndRestoreFocus} className="rounded-full border border-white/20 p-3 text-white transition hover:border-[#f08a50] hover:text-[#f08a50] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#f08a50]" aria-label="Затвори галерията">
            <X className="h-5 w-5" />
          </button>
        </header>

        <div className="relative flex min-h-0 flex-1 items-center justify-center py-5 sm:py-8" onClick={(event) => event.stopPropagation()}>
          {selectedItem.type === 'video' ? (
            <video ref={videoRef} key={selectedItem.id} src={selectedItem.src} className="max-h-full max-w-full rounded-2xl object-contain shadow-2xl" controls playsInline muted aria-label={selectedItem.alt} />
          ) : (
            <img key={selectedItem.id} src={selectedItem.src} alt={selectedItem.alt} className="max-h-full max-w-full rounded-2xl object-contain shadow-2xl" />
          )}

          <button type="button" onClick={selectPrevious} disabled={selectedIndex === 0} className="absolute left-0 rounded-full border border-white/20 bg-[#182326]/80 p-3 text-white shadow-xl backdrop-blur transition hover:border-[#f08a50] hover:text-[#f08a50] disabled:cursor-not-allowed disabled:opacity-30 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#f08a50] sm:left-3 sm:p-4" aria-label="Предишна медия">
            <ChevronLeft className="h-6 w-6" />
          </button>
          <button type="button" onClick={selectNext} disabled={selectedIndex === items.length - 1} className="absolute right-0 rounded-full border border-white/20 bg-[#182326]/80 p-3 text-white shadow-xl backdrop-blur transition hover:border-[#f08a50] hover:text-[#f08a50] disabled:cursor-not-allowed disabled:opacity-30 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#f08a50] sm:right-3 sm:p-4" aria-label="Следваща медия">
            <ChevronRight className="h-6 w-6" />
          </button>
        </div>

        <footer className="flex items-center justify-between gap-4 border-t border-white/10 pt-4 text-xs text-white/60">
          <span>{selectedIndex + 1} / {items.length}</span>
          <span className="hidden sm:block">← → за навигация · Esc за затваряне</span>
          <span className="sm:hidden">Плъзнете с бутоните</span>
        </footer>
      </div>
    </dialog>
  );
}
