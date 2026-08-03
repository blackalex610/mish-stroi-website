import React from 'react';
import { Star } from 'lucide-react';
import type { ReviewItem } from '../../types';

interface ReviewSliderProps {
  reviews: ReviewItem[];
}

const duplicatedReviews = (reviews: ReviewItem[]) => [...reviews, ...reviews];

export const Component: React.FC<ReviewSliderProps> = ({ reviews }) => (
  <div className="relative flex min-h-[22rem] w-full items-center overflow-hidden bg-[#182326] py-8">
    <style>{`
      @keyframes review-scroll {
        0% { transform: translateX(0); }
        100% { transform: translateX(-50%); }
      }

      .review-scroll { animation: review-scroll 90s linear infinite; }
      .review-scroll:hover { animation-play-state: paused; }
      .review-card { transition: transform 0.3s ease, background-color 0.3s ease; }
      .review-card:hover { transform: translateY(-5px); background-color: #fffaf2; }

      @media (prefers-reduced-motion: reduce) {
        .review-scroll { animation-play-state: paused; }
      }
    `}</style>

    <div className="absolute inset-0 bg-gradient-to-b from-[#182326]/20 via-transparent to-[#182326]/40" />
    <div className="relative z-10 w-full [mask-image:linear-gradient(90deg,transparent,black_8%,black_92%,transparent)]">
      <div className="review-scroll flex w-max gap-4 sm:gap-6">
        {duplicatedReviews(reviews).map((review, index) => (
          <article
            key={`${review.id}-${index}`}
            className="review-card flex min-h-[18rem] w-[min(82vw,23rem)] shrink-0 flex-col justify-between rounded-[1.5rem] bg-white p-5 text-[#182326] shadow-2xl sm:w-[23rem] sm:p-6"
          >
            <div>
              <div className="mb-4 flex items-center justify-between gap-3">
                <div className="flex gap-0.5 text-[#d7612b]" aria-label={`${review.rating} от 5 звезди`}>
                  {[1, 2, 3, 4, 5].map((star) => <Star key={star} className="h-3.5 w-3.5 fill-current" />)}
                </div>
                <span className="text-[10px] font-bold uppercase tracking-[0.12em] text-[#7b817f]">{review.date}</span>
              </div>
              <p className="mb-3 text-[10px] font-black uppercase tracking-[0.14em] text-[#d7612b]">{review.serviceUsed}</p>
              <p className="text-sm font-medium leading-relaxed tracking-[-0.01em]">“{review.text}”</p>
            </div>
            <div className="mt-5 border-t border-[#182326]/10 pt-4">
              <p className="text-[10px] font-black uppercase tracking-[0.14em]">{review.author}</p>
              <p className="mt-1 text-[11px] text-[#7b817f]">{review.location}</p>
            </div>
          </article>
        ))}
      </div>
    </div>
  </div>
);

Component.displayName = 'ReviewSlider';

export default Component;
