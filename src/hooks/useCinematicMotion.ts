import { RefObject } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger);

export function useCinematicMotion(root: RefObject<HTMLElement | null>) {
  useGSAP(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const lenis = new Lenis({ autoRaf: false, smoothWheel: true });
    const onLenisScroll = () => ScrollTrigger.update();
    const onFrame = (time: number) => lenis.raf(time * 1000);

    lenis.on('scroll', onLenisScroll);
    gsap.ticker.add(onFrame);

    const context = gsap.context(() => {
      gsap.from('[data-motion="hero-title"]', { opacity: 0, y: 40, duration: 1.1, ease: 'power3.out' });
      gsap.from('[data-motion="hero-media"]', { scale: 1.08, opacity: 0.35, duration: 1.5, ease: 'power3.out' });

      gsap.utils.toArray<HTMLElement>('[data-motion="gallery-image"]').forEach((image) => {
        gsap.to(image, {
          yPercent: -7,
          ease: 'none',
          scrollTrigger: {
            trigger: image,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        });
      });

      gsap.utils.toArray<HTMLElement>('[data-motion="contact-panel"]').forEach((element) => {
        gsap.from(element, {
          opacity: 0,
          y: 28,
          duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: { trigger: element, start: 'top 88%', once: true },
        });
      });
    }, root);

    return () => {
      context.revert();
      gsap.ticker.remove(onFrame);
      lenis.off('scroll', onLenisScroll);
      lenis.destroy();
    };
  }, { scope: root });
}
