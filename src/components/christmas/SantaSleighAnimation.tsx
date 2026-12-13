import { X } from 'lucide-react';
import { useHeaderBottomOffset } from './christmasConfig';

export type SantaStage =
  | 'idle'
  | 'decorations'
  | 'flying'
  | 'delivering'
  | 'gift-ready';

interface SantaSleighAnimationProps {
  stage: SantaStage;
  onSkip: () => void;
}

const TRAILING_SPARKLES = [
  { top: '34%', left: '-44px', size: 14, delay: '0s' },
  { top: '52%', left: '-72px', size: 11, delay: '0.35s' },
  { top: '68%', left: '-34px', size: 12, delay: '0.7s' },
  { top: '42%', left: '-104px', size: 10, delay: '0.5s' },
  { top: '62%', left: '-92px', size: 13, delay: '0.95s' },
];

/**
 * Animated Santa sleigh entrance using `/images/heaven_eleven_santa_sleigh.apng`.
 * Enters from outside the left edge, flies horizontally across the upper portion
 * of the viewport below the navbar on a smooth sine-wave path with golden sparkles
 * trailing behind, exits cleanly to the right, and sends the gift toward screen center.
 */
export function SantaSleighAnimation({ stage, onSkip }: SantaSleighAnimationProps) {
  const headerBottom = useHeaderBottomOffset(114);

  if (stage !== 'flying' && stage !== 'delivering') return null;

  return (
    <div
      className="pointer-events-none fixed inset-x-0 z-40 overflow-hidden"
      style={{ top: `${headerBottom}px` }}
      aria-live="polite"
    >
      {/* Non-blocking Skip Control */}
      <div className="max-w-7xl mx-auto px-4 pt-2 flex justify-end">
        <button
          type="button"
          onClick={onSkip}
          className="pointer-events-auto inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FFF9F5] border border-[#C6A15B]/75 text-[#713D46] text-[11px] font-medium tracking-wide shadow-sm hover:bg-[#F7D5D2]/60 transition-colors cursor-pointer"
          aria-label="Skip Christmas arrival animation"
        >
          <span>Skip</span>
          <X className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Stage 1: Left-to-Right Wavy Sleigh Flight Across Upper Viewport */}
      {stage === 'flying' && (
        <div className="relative h-32 sm:h-44 md:h-48 lg:h-52 w-full">
          <div className="absolute left-0 top-2 xmas-sleigh-cross-x">
            <div className="relative xmas-sleigh-sine-y flex items-center">
              {/* Subtle Golden Sparkles Trailing Behind Sleigh */}
              <div className="hidden sm:block pointer-events-none" aria-hidden="true">
                {TRAILING_SPARKLES.map((sp, idx) => (
                  <svg
                    key={idx}
                    viewBox="0 0 24 24"
                    style={{
                      top: sp.top,
                      left: sp.left,
                      width: `${sp.size}px`,
                      height: `${sp.size}px`,
                      animationDelay: sp.delay,
                    }}
                    className="absolute text-[#C6A15B] xmas-sparkle drop-shadow-[0_0_4px_rgba(246,229,182,0.9)]"
                  >
                    <path
                      d="M12 2L14.2 9.8L22 12L14.2 14.2L12 22L9.8 14.2L2 12L9.8 9.8L12 2Z"
                      fill="currentColor"
                    />
                  </svg>
                ))}
                <div
                  className="absolute -left-24 top-1/2 -translate-y-1/2 w-28 h-8 rounded-full bg-gradient-to-r from-transparent via-[#F6E5B6]/45 to-[#C6A15B]/30 blur-md"
                />
              </div>

              {/* Supplied Animated APNG Asset (Aspect Ratio & Transparency Preserved) */}
              <img
                src="/images/heaven_eleven_santa_sleigh.apng"
                alt="Santa Claus riding a gift-loaded Christmas sleigh pulled by flying reindeer"
                width={508}
                height={272}
                className="w-[230px] sm:w-[320px] md:w-[390px] lg:w-[430px] h-auto max-w-[90vw] object-contain select-none drop-shadow-[0_12px_20px_rgba(59,35,40,0.24)]"
              />
            </div>
          </div>
        </div>
      )}

      {/* Stage 2: Greeting + Special Gift Separating Toward Center */}
      {stage === 'delivering' && (
        <div className="fixed inset-0 z-40 pointer-events-none flex flex-col items-center justify-center px-4">
          {/* Festive Greeting Bubble */}
          <div className="mb-8 bg-[#FFF9F5] border-2 border-[#C6A15B] px-5 py-2.5 rounded-2xl shadow-lg text-center xmas-fade-in">
            <p className="font-serif text-base sm:text-xl font-semibold tracking-[0.06em] text-[#713D46]">
              HO HO HO! MERRY CHRISTMAS!
            </p>
          </div>

          {/* Separating Red & Gold Gift Descending Cleanly Below Greeting */}
          <div className="relative h-36 w-full flex justify-center">
            <div className="absolute left-1/2 xmas-gift-drop-center">
              <svg
                viewBox="0 0 96 96"
                className="w-20 h-20 sm:w-24 sm:h-24 drop-shadow-[0_14px_24px_rgba(113,61,70,0.28)]"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id="sepGiftRed" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#D63644" />
                    <stop offset="100%" stopColor="#8F1520" />
                  </linearGradient>
                  <linearGradient id="sepGiftGold" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#F5E2AF" />
                    <stop offset="50%" stopColor="#C6A15B" />
                    <stop offset="100%" stopColor="#946D28" />
                  </linearGradient>
                </defs>
                <rect x="18" y="32" width="60" height="48" rx="5" fill="url(#sepGiftRed)" />
                <rect
                  x="14"
                  y="23"
                  width="68"
                  height="13"
                  rx="3.5"
                  fill="#B7202E"
                  stroke="#F5E2AF"
                  strokeWidth="1"
                />
                <rect x="43" y="23" width="10" height="57" fill="url(#sepGiftGold)" />
                <rect x="18" y="51" width="60" height="9" fill="url(#sepGiftGold)" />
                <path
                  d="M48,24 C37,9 23,15 29,24 C33,28 43,25 48,24 Z"
                  fill="url(#sepGiftGold)"
                />
                <path
                  d="M48,24 C59,9 73,15 67,24 C63,28 53,25 48,24 Z"
                  fill="url(#sepGiftGold)"
                />
                <circle cx="48" cy="24" r="4.5" fill="#F5E2AF" />
              </svg>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
