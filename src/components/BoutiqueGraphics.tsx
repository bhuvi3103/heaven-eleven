import { ReactNode } from 'react';

/**
 * Metallic champagne-gold interlocking chain-link circle that wraps around
 * circular emblems and seals with subtle watchmaker-style rotation.
 */
export function GoldChainCircleWrap({
  children,
  sizeClass = 'w-28 h-28',
}: {
  children: ReactNode;
  sizeClass?: string;
}) {
  return (
    <div className={`relative inline-flex items-center justify-center ${sizeClass}`}>
      {/* Outer rotating chain-link ring */}
      <svg
        viewBox="0 0 200 200"
        className="absolute inset-0 w-full h-full animate-chain-orbit pointer-events-none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="goldChainGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#EBD6A7" />
            <stop offset="45%" stopColor="#C6A15B" />
            <stop offset="100%" stopColor="#8E6B2E" />
          </linearGradient>
        </defs>
        {/* Outer fine wire */}
        <circle
          cx="100"
          cy="100"
          r="95"
          fill="none"
          stroke="url(#goldChainGrad)"
          strokeWidth="1"
          strokeDasharray="3 5"
          opacity="0.7"
        />
        {/* Interlocking chain links around circumference */}
        {Array.from({ length: 24 }).map((_, i) => {
          const angle = (i * 360) / 24;
          return (
            <g key={i} transform={`rotate(${angle} 100 100)`}>
              <rect
                x="96.5"
                y="4.5"
                width="7"
                height="13"
                rx="3.5"
                fill="none"
                stroke="url(#goldChainGrad)"
                strokeWidth="1.6"
              />
              <circle cx="100" cy="18.5" r="1.4" fill="#C6A15B" />
            </g>
          );
        })}
      </svg>

      {/* Inner counter-rotating beaded filigree ring */}
      <svg
        viewBox="0 0 200 200"
        className="absolute inset-[7%] w-[86%] h-[86%] animate-chain-orbit-reverse pointer-events-none"
        aria-hidden="true"
      >
        <circle
          cx="100"
          cy="100"
          r="92"
          fill="none"
          stroke="#C6A15B"
          strokeWidth="1.1"
          strokeDasharray="1 8"
          strokeLinecap="round"
          opacity="0.85"
        />
        {/* 4-point brand sparkles at cardinal points */}
        {[0, 90, 180, 270].map((deg) => (
          <path
            key={deg}
            d="M100 2 L102 8 L108 10 L102 12 L100 18 L98 12 L92 10 L98 8 Z"
            fill="#C6A15B"
            transform={`rotate(${deg} 100 100)`}
          />
        ))}
      </svg>

      {/* Framed content */}
      <div className="relative z-10 w-[74%] h-[74%] rounded-full overflow-hidden border border-[#C6A15B] shadow-md bg-[#F7D5D2]">
        {children}
      </div>
    </div>
  );
}

/**
 * Draped champagne-gold chain swag & sparkle ornament used as a section divider.
 */
export function ChainSectionDivider({ label }: { label?: string }) {
  return (
    <div className="relative w-full py-4 flex items-center justify-center overflow-hidden select-none">
      <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 flex items-center gap-4">
        {/* Left Draped Chain */}
        <svg
          viewBox="0 0 400 28"
          preserveAspectRatio="none"
          className="flex-1 h-6 text-[#C6A15B]"
          aria-hidden="true"
        >
          <path
            d="M0,14 Q100,26 200,14 T400,14"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeDasharray="6 4"
            opacity="0.7"
          />
          <path
            d="M0,14 Q100,2 200,14 T400,14"
            fill="none"
            stroke="currentColor"
            strokeWidth="0.9"
            strokeDasharray="2 6"
            opacity="0.45"
          />
          {[40, 120, 200, 280, 360].map((cx) => (
            <circle key={cx} cx={cx} cy="14" r="2.2" fill="currentColor" opacity="0.8" />
          ))}
        </svg>

        {/* Center 4-point Sparkle Medallion */}
        <div className="flex items-center gap-2.5 shrink-0">
          <svg viewBox="0 0 24 24" className="w-4 h-4 text-[#C6A15B] animate-gold-pulse" aria-hidden="true">
            <path
              d="M12 2L14.2 9.8L22 12L14.2 14.2L12 22L9.8 14.2L2 12L9.8 9.8L12 2Z"
              fill="currentColor"
            />
          </svg>
          {label && (
            <span className="font-serif italic text-sm tracking-[0.12em] text-[#713D46]">
              {label}
            </span>
          )}
          <svg viewBox="0 0 24 24" className="w-4 h-4 text-[#C6A15B] animate-gold-pulse" aria-hidden="true">
            <path
              d="M12 2L14.2 9.8L22 12L14.2 14.2L12 22L9.8 14.2L2 12L9.8 9.8L12 2Z"
              fill="currentColor"
            />
          </svg>
        </div>

        {/* Right Draped Chain */}
        <svg
          viewBox="0 0 400 28"
          preserveAspectRatio="none"
          className="flex-1 h-6 text-[#C6A15B]"
          aria-hidden="true"
        >
          <path
            d="M0,14 Q100,26 200,14 T400,14"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeDasharray="6 4"
            opacity="0.7"
          />
          <path
            d="M0,14 Q100,2 200,14 T400,14"
            fill="none"
            stroke="currentColor"
            strokeWidth="0.9"
            strokeDasharray="2 6"
            opacity="0.45"
          />
          {[40, 120, 200, 280, 360].map((cx) => (
            <circle key={cx} cx={cx} cy="14" r="2.2" fill="currentColor" opacity="0.8" />
          ))}
        </svg>
      </div>
    </div>
  );
}

/**
 * Draped corner chain-wrap SVG accent for luxury editorial containers & cards.
 */
export function CornerChainSwag({ position = 'top-left' }: { position?: 'top-left' | 'bottom-right' }) {
  const rotation = position === 'bottom-right' ? 'rotate-180' : '';
  const posClass = position === 'bottom-right' ? 'bottom-0 right-0' : 'top-0 left-0';

  return (
    <svg
      viewBox="0 0 96 96"
      className={`absolute ${posClass} ${rotation} w-16 h-16 sm:w-20 sm:h-20 text-[#C6A15B] pointer-events-none transition-opacity duration-500`}
      aria-hidden="true"
    >
      <path
        d="M4,76 Q14,34 38,20 T76,4"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeDasharray="4 3"
        opacity="0.75"
      />
      <path
        d="M4,54 Q18,24 54,4"
        fill="none"
        stroke="currentColor"
        strokeWidth="1"
        strokeDasharray="2 4"
        opacity="0.55"
      />
      {/* Hanging chain charms */}
      <line x1="20" y1="30" x2="20" y2="48" stroke="currentColor" strokeWidth="0.9" opacity="0.7" />
      <circle cx="20" cy="50" r="2.3" fill="currentColor" opacity="0.85" />
      <line x1="34" y1="18" x2="34" y2="31" stroke="currentColor" strokeWidth="0.9" opacity="0.7" />
      <circle cx="34" cy="33" r="1.9" fill="currentColor" opacity="0.85" />
      <path d="M12 8 L13.5 11.5 L17 13 L13.5 14.5 L12 18 L10.5 14.5 L7 13 L10.5 11.5 Z" fill="currentColor" />
    </svg>
  );
}

const MARQUEE_ITEMS = [
  'Resin Art',
  'Resin Chains',
  'Resin Keychains',
  'Resin Bracelets',
  'Resin Earrings',
  'Resin Frames',
  'Chocolate Bouquets',
  'Handmade Bouquets',
  'Pipe Cleaner Flowers',
  'Customised Gifts',
];

/**
 * Smooth continuous luxury ticker bar highlighting Heaven Eleven craft lines.
 */
export function SpecialtyMarquee() {
  const repeated = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS, ...MARQUEE_ITEMS, ...MARQUEE_ITEMS];

  return (
    <div className="bg-[#EADBD2]/55 border-y border-[#C6A15B]/35 py-3.5 overflow-hidden select-none">
      <div className="animate-marquee items-center">
        {repeated.map((item, idx) => (
          <div key={`${item}-${idx}`} className="flex items-center shrink-0">
            <span className="font-serif italic text-base sm:text-lg tracking-[0.06em] text-[#713D46] px-6">
              {item}
            </span>
            <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 text-[#C6A15B] shrink-0" aria-hidden="true">
              <path
                d="M12 2L14.2 9.8L22 12L14.2 14.2L12 22L9.8 14.2L2 12L9.8 9.8L12 2Z"
                fill="currentColor"
              />
            </svg>
          </div>
        ))}
      </div>
    </div>
  );
}
