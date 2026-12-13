import { useEffect, useState } from 'react';
import { Sparkles, X } from 'lucide-react';

interface ChristmasGiftProps {
  onUnwrapped: () => void;
  onClose: () => void;
}

const BURST_PARTICLES = [
  { tx: '-88px', ty: '-74px', delay: '0ms', size: 12 },
  { tx: '-44px', ty: '-105px', delay: '60ms', size: 10 },
  { tx: '0px', ty: '-118px', delay: '30ms', size: 14 },
  { tx: '48px', ty: '-102px', delay: '80ms', size: 11 },
  { tx: '90px', ty: '-72px', delay: '40ms', size: 12 },
  { tx: '-98px', ty: '-18px', delay: '90ms', size: 9 },
  { tx: '102px', ty: '-22px', delay: '70ms', size: 9 },
  { tx: '-62px', ty: '42px', delay: '110ms', size: 10 },
  { tx: '66px', ty: '44px', delay: '100ms', size: 10 },
];

/**
 * Interactive Christmas red-and-gold gift box waiting for the visitor to click/tap.
 * Animates ribbon loosening, golden bow lifting, lid opening, and golden particle
 * burst before revealing the promotional offer.
 */
export function ChristmasGift({ onUnwrapped, onClose }: ChristmasGiftProps) {
  const [openingStep, setOpeningStep] = useState<'idle' | 'loosening' | 'opened'>('idle');

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  const handleOpenGift = () => {
    if (openingStep !== 'idle') return;
    setOpeningStep('loosening');

    window.setTimeout(() => {
      setOpeningStep('opened');
    }, 320);

    window.setTimeout(() => {
      onUnwrapped();
    }, 1050);
  };

  const isLoosening = openingStep === 'loosening' || openingStep === 'opened';
  const isOpened = openingStep === 'opened';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#3B2328]/45 backdrop-blur-[2px] xmas-fade-in"
      role="region"
      aria-label="Christmas gift surprise"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-sm bg-[#FFF9F5] border-2 border-[#C6A15B] p-6 sm:p-7 shadow-[0_24px_60px_rgba(59,35,40,0.34)] text-center"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close Christmas gift surprise"
          className="absolute top-3 right-3 w-8 h-8 rounded-full border border-[#EADBD2] text-[#713D46] flex items-center justify-center hover:border-[#C6A15B] hover:bg-[#F7D5D2]/40 transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Header Copy */}
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F7D5D2]/65 border border-[#C6A15B]/50 text-[#713D46] mb-2">
          <Sparkles className="w-3 h-3 text-[#C6A15B]" />
          <span className="text-[10px] uppercase tracking-[0.18em] font-semibold">
            HO HO HO! MERRY CHRISTMAS!
          </span>
        </div>

        <h2 className="font-serif text-xl sm:text-2xl font-medium text-[#3B2328] leading-snug">
          Santa has a special gift for you!
        </h2>
        <p className="text-xs sm:text-sm text-[#765B60] mt-1">
          Tap the gift to unwrap your Christmas surprise.
        </p>

        {/* Interactive Gift Box Stage */}
        <div className="relative mt-4 mb-1 flex items-center justify-center">
          {/* Magical Golden Particles Burst on Open */}
          {isOpened && (
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              {BURST_PARTICLES.map((particle, idx) => (
                <svg
                  key={idx}
                  viewBox="0 0 24 24"
                  style={
                    {
                      width: `${particle.size}px`,
                      height: `${particle.size}px`,
                      '--tx': particle.tx,
                      '--ty': particle.ty,
                      animationDelay: particle.delay,
                    } as React.CSSProperties
                  }
                  className="absolute text-[#C6A15B] xmas-particle-burst"
                  aria-hidden="true"
                >
                  <path
                    d="M12 2L14.2 9.8L22 12L14.2 14.2L12 22L9.8 14.2L2 12L9.8 9.8L12 2Z"
                    fill="currentColor"
                  />
                </svg>
              ))}
            </div>
          )}

          <button
            type="button"
            onClick={handleOpenGift}
            disabled={openingStep !== 'idle'}
            aria-label="Tap the gift to unwrap your Christmas surprise"
            className={`group relative p-3 rounded-2xl focus:outline-none cursor-pointer transition-transform duration-300 ${
              openingStep === 'idle' ? 'xmas-gift-idle hover:scale-105' : ''
            }`}
          >
            {/* Subtle Ambient Golden Glow */}
            <div
              className="absolute inset-3 rounded-full bg-[#C6A15B]/25 blur-xl transition-opacity duration-500 group-hover:opacity-100 opacity-70"
              aria-hidden="true"
            />

            <svg
              viewBox="0 0 180 165"
              className="relative w-36 h-32 sm:w-40 sm:h-36 drop-shadow-[0_12px_18px_rgba(113,61,70,0.22)]"
            >
              <defs>
                <linearGradient id="boxRedMain" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#D4303F" />
                  <stop offset="55%" stopColor="#A91B28" />
                  <stop offset="100%" stopColor="#771019" />
                </linearGradient>
                <linearGradient id="boxGoldRibbon" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#F5E3B3" />
                  <stop offset="45%" stopColor="#C6A15B" />
                  <stop offset="100%" stopColor="#8F6A25" />
                </linearGradient>
              </defs>

              {/* Ambient golden sparkles around box */}
              <path
                d="M22 48 L24 53 L29 55 L24 57 L22 62 L20 57 L15 55 L20 53 Z"
                fill="#C6A15B"
                className="xmas-sparkle"
              />
              <path
                d="M158 52 L160 57 L165 59 L160 61 L158 66 L156 61 L151 59 L156 57 Z"
                fill="#C6A15B"
                className="xmas-sparkle"
                style={{ animationDelay: '0.7s' }}
              />

              {/* Box Base */}
              <rect x="34" y="64" width="112" height="84" rx="6" fill="url(#boxRedMain)" />
              {/* Inner golden glow visible when lid lifts */}
              <rect
                x="40"
                y="64"
                width="100"
                height="12"
                fill="#F5E3B3"
                opacity={isOpened ? 0.9 : 0}
                style={{ transition: 'opacity 350ms ease-out' }}
              />

              {/* Vertical & Horizontal Golden Ribbons (loosen on click) */}
              <rect
                x="81"
                y="64"
                width="18"
                height="84"
                fill="url(#boxGoldRibbon)"
                style={{
                  transform: isLoosening ? 'scaleY(0.86) translateY(8px)' : 'scaleY(1)',
                  transformOrigin: '90px 148px',
                  transition: 'transform 350ms ease-out',
                }}
              />
              <rect
                x="34"
                y="101"
                width="112"
                height="15"
                fill="url(#boxGoldRibbon)"
                style={{
                  opacity: isLoosening ? 0.65 : 1,
                  transform: isLoosening ? 'scaleX(1.06)' : 'scaleX(1)',
                  transformOrigin: '90px 108px',
                  transition: 'transform 350ms ease-out, opacity 350ms ease-out',
                }}
              />

              {/* Box Lid + Decorative Golden Bow (tilts and opens upward) */}
              <g
                style={{
                  transform: isOpened
                    ? 'translate3d(18px, -36px, 0) rotate(22deg)'
                    : isLoosening
                      ? 'translate3d(0px, -6px, 0) rotate(-3deg)'
                      : 'translate3d(0px, 0px, 0)',
                  transformOrigin: '148px 62px',
                  transition: 'transform 520ms cubic-bezier(0.22, 1, 0.36, 1)',
                }}
              >
                <rect
                  x="28"
                  y="48"
                  width="124"
                  height="22"
                  rx="4"
                  fill="#BD212F"
                  stroke="#F5E3B3"
                  strokeWidth="1"
                />
                <rect x="81" y="48" width="18" height="22" fill="url(#boxGoldRibbon)" />

                {/* Large Decorative Golden Bow */}
                <g
                  style={{
                    transform: isLoosening ? 'translateY(-6px) scale(1.08)' : 'translateY(0) scale(1)',
                    transformOrigin: '90px 46px',
                    transition: 'transform 350ms ease-out',
                  }}
                >
                  {/* Bow Tails */}
                  <path d="M88,48 L70,62 L78,64 L90,50 Z" fill="#A67E33" />
                  <path d="M92,48 L110,62 L102,64 L90,50 Z" fill="#A67E33" />
                  {/* Left & Right Bow Loops */}
                  <path
                    d="M90,46 C73,20 46,28 56,44 C61,51 80,48 90,46 Z"
                    fill="url(#boxGoldRibbon)"
                    stroke="#8F6A25"
                    strokeWidth="0.9"
                  />
                  <path
                    d="M90,46 C107,20 134,28 124,44 C119,51 100,48 90,46 Z"
                    fill="url(#boxGoldRibbon)"
                    stroke="#8F6A25"
                    strokeWidth="0.9"
                  />
                  {/* Bow Knot */}
                  <circle cx="90" cy="46" r="7" fill="#F5E3B3" stroke="#9B7530" strokeWidth="1.2" />
                </g>
              </g>
            </svg>
          </button>
        </div>

        <button
          type="button"
          onClick={handleOpenGift}
          disabled={openingStep !== 'idle'}
          className="mt-1 inline-flex items-center justify-center px-6 py-2.5 rounded-full bg-[#A61C2B] text-[#FFF9F5] text-xs font-semibold uppercase tracking-[0.14em] hover:bg-[#8A1421] transition-colors cursor-pointer disabled:opacity-70"
        >
          {openingStep === 'idle' ? 'Tap to Open Gift' : 'Unwrapping...'}
        </button>
      </div>
    </div>
  );
}
