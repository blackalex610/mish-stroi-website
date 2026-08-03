import React from 'react';
import { motion, useReducedMotion, type Variants } from 'motion/react';
import { REVIEWS_DATA } from '../data/companyData';
import { Component as ReviewSlider } from './ui/image-auto-slider';

const revealVariants: Variants = {
  hidden: { opacity: 0, y: 16, filter: 'blur(3px)' },
  visible: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { type: 'spring', duration: 0.5, bounce: 0 } },
};

export const TrustSection: React.FC = () => {
  const reduceMotion = useReducedMotion();

  return (
    <section id="reviews" className="chapter trust-chapter relative min-h-0 overflow-hidden bg-[#182326] text-white">
      <div className="relative z-10 mx-auto max-w-[1440px] px-5 pb-10 pt-16 sm:px-8 lg:px-12 lg:pb-12 lg:pt-20">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <motion.div initial={reduceMotion ? false : 'hidden'} whileInView={reduceMotion ? undefined : 'visible'} viewport={{ once: true }} variants={revealVariants} className="mb-4 flex items-center gap-3 text-[10px] font-black uppercase tracking-[0.24em] text-[#f08a50]"><span className="h-px w-10 bg-[#f08a50]" /> Отзиви от Google</motion.div>
            <motion.h2 initial={reduceMotion ? false : 'hidden'} whileInView={reduceMotion ? undefined : 'visible'} viewport={{ once: true }} variants={revealVariants} className="max-w-4xl text-[clamp(2.8rem,6vw,6.3rem)] font-black leading-[0.88] tracking-[-0.075em]">Работа, която<br /><span className="text-white/45">говори сама.</span></motion.h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-white/55 sm:text-base lg:text-right">Истински думи от хора, които ни се довериха с покрива, улуците и дома си.</p>
        </div>
      </div>

      <div className="relative w-full overflow-hidden border-y border-white/10">
        <div className="px-5 pb-3 pt-4 text-[10px] font-black uppercase tracking-[0.18em] text-white/55 sm:px-8 lg:px-12">Реални отзиви · Google</div>
        <ReviewSlider reviews={REVIEWS_DATA} />
      </div>
    </section>
  );
};
