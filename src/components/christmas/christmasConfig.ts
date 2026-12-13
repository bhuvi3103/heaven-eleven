import { useEffect, useState } from 'react';

/**
 * Seasonal feature switch for Heaven Eleven Christmas 2026 Experience.
 * Set `CHRISTMAS_EXPERIENCE_ENABLED` to `false` after the holiday season
 * to cleanly disable all Christmas decorations, animations, and promo prompts.
 */
export const CHRISTMAS_EXPERIENCE_ENABLED = true;

export const CHRISTMAS_PROMO_CODE = 'RESCUER';
export const CHRISTMAS_DISCOUNT_LABEL = '5% OFF';

export const CHRISTMAS_STORAGE_KEYS = {
  seenSession: 'h11_christmas_2026_seen',
  unlockedOffer: 'h11_christmas_2026_offer_unlocked',
  badgeDismissed: 'h11_christmas_2026_badge_dismissed',
} as const;

/**
 * Tracks the bottom edge (px) of the sticky <header> so hanging Christmas
 * decorations and Santa's flight lane sit directly underneath the navbar
 * across all mobile, tablet, and desktop widths without occlusion.
 */
export function useHeaderBottomOffset(defaultPx = 114): number {
  const [topOffset, setTopOffset] = useState(defaultPx);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const updateOffset = () => {
      const header = document.querySelector('header');
      if (header) {
        const rect = header.getBoundingClientRect();
        setTopOffset(Math.max(0, Math.round(rect.bottom)));
      }
    };

    updateOffset();
    window.addEventListener('resize', updateOffset, { passive: true });
    window.addEventListener('scroll', updateOffset, { passive: true });

    const headerEl = document.querySelector('header');
    let observer: ResizeObserver | undefined;
    if (headerEl && typeof ResizeObserver !== 'undefined') {
      observer = new ResizeObserver(updateOffset);
      observer.observe(headerEl);
    }

    return () => {
      window.removeEventListener('resize', updateOffset);
      window.removeEventListener('scroll', updateOffset);
      observer?.disconnect();
    };
  }, []);

  return topOffset;
}
