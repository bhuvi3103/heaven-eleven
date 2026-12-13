import { useMemo } from 'react';
import { Gift, Sparkles } from 'lucide-react';
import { CHRISTMAS_PROMO_CODE, useHeaderBottomOffset } from './christmasConfig';

interface ChristmasDecorationsProps {
  visible: boolean;
  offerUnlocked?: boolean;
  onOpenOffer?: () => void;
}

interface SnowflakeItem {
  id: number;
  leftPercent: number;
  size: number;
  durationSec: number;
  delaySec: number;
  desktopOnly: boolean;
}

const SNOWFLAKES: SnowflakeItem[] = [
  { id: 1, leftPercent: 5, size: 11, durationSec: 15, delaySec: 0.4, desktopOnly: false },
  { id: 2, leftPercent: 14, size: 8, durationSec: 18, delaySec: 3.1, desktopOnly: true },
  { id: 3, leftPercent: 24, size: 11, durationSec: 16, delaySec: 5.8, desktopOnly: false },
  { id: 4, leftPercent: 34, size: 9, durationSec: 19, delaySec: 2.0, desktopOnly: true },
  { id: 5, leftPercent: 45, size: 10, durationSec: 15.5, delaySec: 7.2, desktopOnly: false },
  { id: 6, leftPercent: 56, size: 8, durationSec: 17.5, delaySec: 1.4, desktopOnly: true },
  { id: 7, leftPercent: 66, size: 11, durationSec: 16.5, delaySec: 4.5, desktopOnly: false },
  { id: 8, leftPercent: 76, size: 9, durationSec: 18.5, delaySec: 6.8, desktopOnly: true },
  { id: 9, leftPercent: 86, size: 10, durationSec: 15, delaySec: 2.9, desktopOnly: false },
  { id: 10, leftPercent: 95, size: 9, durationSec: 17, delaySec: 8.4, desktopOnly: false },
];

/**
 * Full-width lush festive Christmas hanging canopy with pine garlands,
 * twinkling warm fairy lights, swinging bells, glass baubles, candy canes,
 * golden stars, and a boutique Festive Sale hanging medallion below the sticky navbar.
 */
export function ChristmasDecorations({
  visible,
  offerUnlocked = false,
  onOpenOffer,
}: ChristmasDecorationsProps) {
  const snowflakes = useMemo(() => SNOWFLAKES, []);
  const headerBottom = useHeaderBottomOffset(114);

  if (!visible) return null;

  return (
    <div
      className="pointer-events-none fixed inset-0 z-30 overflow-hidden xmas-fade-in"
      aria-hidden={!onOpenOffer}
    >
      {/* Full-Width Hanging Festive Garland & Ornaments Canopy (right below sticky navbar) */}
      <div
        className="absolute left-0 right-0 transition-[top] duration-150"
        style={{ top: `${headerBottom}px` }}
      >
        {/* Full-Width Evergreen Swag Garland + Fairy Lights + Hanging Ornaments */}
        <svg
          viewBox="0 0 1440 124"
          preserveAspectRatio="none"
          className="hidden md:block w-full h-[96px] lg:h-[112px] drop-shadow-[0_3px_6px_rgba(59,35,40,0.12)]"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="festiveGold" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#F6E5B6" />
              <stop offset="50%" stopColor="#C6A15B" />
              <stop offset="100%" stopColor="#8E6926" />
            </linearGradient>
            <linearGradient id="festiveRed" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#DE4350" />
              <stop offset="55%" stopColor="#B11B29" />
              <stop offset="100%" stopColor="#771019" />
            </linearGradient>
            <linearGradient id="festiveBlush" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FFF9F5" />
              <stop offset="55%" stopColor="#F7D5D2" />
              <stop offset="100%" stopColor="#D99B97" />
            </linearGradient>
            <radialGradient id="fairyBulbGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#FFF7D6" stopOpacity="1" />
              <stop offset="55%" stopColor="#F2CE74" stopOpacity="0.65" />
              <stop offset="100%" stopColor="#C6A15B" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* Layered Evergreen Swags Across Entire Screen Width */}
          <path
            d="M0,4 Q120,34 240,10 T480,10 T720,14 T960,10 T1200,10 T1440,4"
            fill="none"
            stroke="#3B5B41"
            strokeWidth="7"
            strokeLinecap="round"
            opacity="0.88"
          />
          <path
            d="M0,6 Q120,36 240,12 T480,12 T720,16 T960,12 T1200,12 T1440,6"
            fill="none"
            stroke="#567C5B"
            strokeWidth="3.5"
            strokeDasharray="6 4"
            strokeLinecap="round"
            opacity="0.85"
          />
          <path
            d="M0,10 Q120,40 240,16 T480,16 T720,20 T960,16 T1200,16 T1440,10"
            fill="none"
            stroke="url(#festiveGold)"
            strokeWidth="1.6"
            strokeDasharray="4 6"
            opacity="0.9"
          />

          {/* Twinkling Warm Fairy Light Bulbs Along the Garland */}
          {[
            { x: 55, y: 17, d: '0s' },
            { x: 145, y: 24, d: '0.6s' },
            { x: 245, y: 12, d: '1.1s' },
            { x: 360, y: 23, d: '0.3s' },
            { x: 475, y: 12, d: '0.9s' },
            { x: 595, y: 21, d: '0.2s' },
            { x: 845, y: 21, d: '0.7s' },
            { x: 965, y: 12, d: '1.3s' },
            { x: 1085, y: 23, d: '0.4s' },
            { x: 1200, y: 12, d: '1.0s' },
            { x: 1300, y: 24, d: '0.5s' },
            { x: 1388, y: 17, d: '1.2s' },
          ].map((bulb, i) => (
            <g
              key={i}
              className="xmas-star-twinkle"
              style={{ animationDelay: bulb.d, transformOrigin: `${bulb.x}px ${bulb.y}px` }}
            >
              <circle cx={bulb.x} cy={bulb.y} r="9" fill="url(#fairyBulbGlow)" />
              <circle cx={bulb.x} cy={bulb.y} r="3.2" fill="#FFFDF2" />
            </g>
          ))}

          {/* Holly Berry Accents */}
          {[
            [95, 22],
            [240, 12],
            [480, 12],
            [960, 12],
            [1200, 12],
            [1345, 22],
          ].map(([hx, hy], idx) => (
            <g key={idx}>
              <circle cx={hx - 3} cy={hy} r="2.8" fill="#B11B29" />
              <circle cx={hx + 3} cy={hy + 1.5} r="2.6" fill="#B11B29" />
              <circle cx={hx} cy={hy - 3.5} r="2.4" fill="#DE4350" />
            </g>
          ))}

          {/* ORNAMENT 1 (Left): Swinging Golden Bell + Crimson Bow */}
          <g className="xmas-bell-swing" style={{ transformOrigin: '62px 17px' }}>
            <line x1="62" y1="17" x2="62" y2="48" stroke="#C6A15B" strokeWidth="1.4" />
            <path d="M51,68 C51,54 55,47 62,47 C69,47 73,54 73,68 L77,73 L47,73 Z" fill="url(#festiveGold)" />
            <circle cx="62" cy="76" r="3.2" fill="#B11B29" />
            <path d="M62,46 C55,39 49,43 54,48 Z M62,46 C69,39 75,43 70,48 Z" fill="#B11B29" />
          </g>

          {/* ORNAMENT 2: Twinkling Champagne Star */}
          <g className="xmas-star-twinkle" style={{ transformOrigin: '132px 62px' }}>
            <line x1="132" y1="22" x2="132" y2="50" stroke="#C6A15B" strokeWidth="1.2" />
            <path
              d="M132 48 L135.5 57.2 L145.2 58 L137.8 64.2 L140.1 73.8 L132 68.5 L123.9 73.8 L126.2 64.2 L118.8 58 L128.5 57.2 Z"
              fill="url(#festiveGold)"
            />
          </g>

          {/* ORNAMENT 3: Crimson & Gold Striped Glass Bauble */}
          <g className="xmas-bell-swing-alt" style={{ transformOrigin: '205px 18px' }}>
            <line x1="205" y1="18" x2="205" y2="48" stroke="#C6A15B" strokeWidth="1.3" />
            <rect x="200" y="46" width="10" height="5" rx="1.5" fill="#C6A15B" />
            <circle cx="205" cy="64" r="14" fill="url(#festiveRed)" />
            <path d="M193,61 Q205,67 217,61" fill="none" stroke="#F6E5B6" strokeWidth="1.6" />
            <path d="M195,69 Q205,74 215,69" fill="none" stroke="#F6E5B6" strokeWidth="1.2" opacity="0.8" />
          </g>

          {/* ORNAMENT 4: Blush Pink Pearl Bauble */}
          <g className="xmas-bell-swing" style={{ transformOrigin: '295px 16px', animationDelay: '0.6s' }}>
            <line x1="295" y1="16" x2="295" y2="39" stroke="#C6A15B" strokeWidth="1.2" />
            <rect x="291" y="38" width="8" height="4" rx="1" fill="#C6A15B" />
            <circle cx="295" cy="52" r="11" fill="url(#festiveBlush)" stroke="#C6A15B" strokeWidth="1" />
            <circle cx="295" cy="52" r="2.8" fill="#B11B29" />
          </g>

          {/* ORNAMENT 5: Candy Cane Accent */}
          <g className="xmas-bell-swing-alt" style={{ transformOrigin: '385px 22px', animationDelay: '0.3s' }}>
            <line x1="385" y1="22" x2="385" y2="40" stroke="#C6A15B" strokeWidth="1.2" />
            <path
              d="M385,74 L385,48 C385,41 395,41 395,48"
              fill="none"
              stroke="#FFF9F5"
              strokeWidth="6.5"
              strokeLinecap="round"
            />
            <path
              d="M385,74 L385,48 C385,41 395,41 395,48"
              fill="none"
              stroke="#B11B29"
              strokeWidth="6.5"
              strokeDasharray="4.5 4.5"
              strokeLinecap="round"
            />
          </g>

          {/* ORNAMENT 6: Mid-Left Gold Star */}
          <g className="xmas-star-twinkle" style={{ transformOrigin: '470px 44px', animationDelay: '1.1s' }}>
            <line x1="470" y1="12" x2="470" y2="34" stroke="#C6A15B" strokeWidth="1.1" />
            <path
              d="M470 33 L472.6 40.4 L480 43 L472.6 45.6 L470 53 L467.4 45.6 L460 43 L467.4 40.4 Z"
              fill="url(#festiveGold)"
            />
          </g>

          {/* ORNAMENT 7: Mid-Left Small Crimson Bauble */}
          <g className="xmas-bell-swing" style={{ transformOrigin: '555px 18px', animationDelay: '0.9s' }}>
            <line x1="555" y1="18" x2="555" y2="42" stroke="#C6A15B" strokeWidth="1.2" />
            <circle cx="555" cy="52" r="10" fill="url(#festiveRed)" />
            <circle cx="552" cy="48" r="2.2" fill="#FFF9F5" opacity="0.6" />
          </g>

          {/* ORNAMENT 8: Mid-Right Small Blush Bauble */}
          <g className="xmas-bell-swing-alt" style={{ transformOrigin: '885px 18px', animationDelay: '0.4s' }}>
            <line x1="885" y1="18" x2="885" y2="42" stroke="#C6A15B" strokeWidth="1.2" />
            <circle cx="885" cy="52" r="10" fill="url(#festiveBlush)" stroke="#C6A15B" strokeWidth="1" />
            <circle cx="885" cy="52" r="2.5" fill="#B11B29" />
          </g>

          {/* ORNAMENT 9: Mid-Right Gold Star */}
          <g className="xmas-star-twinkle" style={{ transformOrigin: '970px 44px', animationDelay: '0.5s' }}>
            <line x1="970" y1="12" x2="970" y2="34" stroke="#C6A15B" strokeWidth="1.1" />
            <path
              d="M970 33 L972.6 40.4 L980 43 L972.6 45.6 L970 53 L967.4 45.6 L960 43 L967.4 40.4 Z"
              fill="url(#festiveGold)"
            />
          </g>

          {/* ORNAMENT 10: Right-Side Candy Cane */}
          <g className="xmas-bell-swing" style={{ transformOrigin: '1055px 22px', animationDelay: '0.7s' }}>
            <line x1="1055" y1="22" x2="1055" y2="40" stroke="#C6A15B" strokeWidth="1.2" />
            <path
              d="M1055,74 L1055,48 C1055,41 1045,41 1045,48"
              fill="none"
              stroke="#FFF9F5"
              strokeWidth="6.5"
              strokeLinecap="round"
            />
            <path
              d="M1055,74 L1055,48 C1055,41 1045,41 1045,48"
              fill="none"
              stroke="#B11B29"
              strokeWidth="6.5"
              strokeDasharray="4.5 4.5"
              strokeLinecap="round"
            />
          </g>

          {/* ORNAMENT 11: Blush Pearl Bauble */}
          <g className="xmas-bell-swing-alt" style={{ transformOrigin: '1145px 16px', animationDelay: '1.2s' }}>
            <line x1="1145" y1="16" x2="1145" y2="39" stroke="#C6A15B" strokeWidth="1.2" />
            <rect x="1141" y="38" width="8" height="4" rx="1" fill="#C6A15B" />
            <circle cx="1145" cy="52" r="11" fill="url(#festiveBlush)" stroke="#C6A15B" strokeWidth="1" />
          </g>

          {/* ORNAMENT 12: Crimson & Gold Striped Bauble */}
          <g className="xmas-bell-swing" style={{ transformOrigin: '1235px 18px', animationDelay: '0.2s' }}>
            <line x1="1235" y1="18" x2="1235" y2="48" stroke="#C6A15B" strokeWidth="1.3" />
            <rect x="1230" y="46" width="10" height="5" rx="1.5" fill="#C6A15B" />
            <circle cx="1235" cy="64" r="14" fill="url(#festiveRed)" />
            <path d="M1223,61 Q1235,67 1247,61" fill="none" stroke="#F6E5B6" strokeWidth="1.6" />
          </g>

          {/* ORNAMENT 13: Twinkling Champagne Star */}
          <g className="xmas-star-twinkle" style={{ transformOrigin: '1308px 62px', animationDelay: '0.8s' }}>
            <line x1="1308" y1="22" x2="1308" y2="50" stroke="#C6A15B" strokeWidth="1.2" />
            <path
              d="M1308 48 L1311.5 57.2 L1321.2 58 L1313.8 64.2 L1316.1 73.8 L1308 68.5 L1299.9 73.8 L1302.2 64.2 L1294.8 58 L1304.5 57.2 Z"
              fill="url(#festiveGold)"
            />
          </g>

          {/* ORNAMENT 14 (Right): Swinging Golden Bell + Crimson Bow */}
          <g className="xmas-bell-swing-alt" style={{ transformOrigin: '1378px 17px', animationDelay: '0.5s' }}>
            <line x1="1378" y1="17" x2="1378" y2="48" stroke="#C6A15B" strokeWidth="1.4" />
            <path d="M1367,68 C1367,54 1371,47 1378,47 C1385,47 1389,54 1389,68 L1393,73 L1363,73 Z" fill="url(#festiveGold)" />
            <circle cx="1378" cy="76" r="3.2" fill="#B11B29" />
            <path d="M1378,46 C1371,39 1365,43 1370,48 Z M1378,46 C1385,39 1391,43 1386,48 Z" fill="#B11B29" />
          </g>
        </svg>

        {/* Mobile & Tablet Responsive Lush Hanging Garland */}
        <svg
          viewBox="0 0 420 74"
          preserveAspectRatio="none"
          className="md:hidden w-full h-[64px] drop-shadow-[0_2px_4px_rgba(59,35,40,0.12)]"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="mobGold" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#F6E5B6" />
              <stop offset="50%" stopColor="#C6A15B" />
              <stop offset="100%" stopColor="#8E6926" />
            </linearGradient>
            <linearGradient id="mobRed" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#DE4350" />
              <stop offset="100%" stopColor="#8E1420" />
            </linearGradient>
          </defs>
          <path
            d="M0,4 Q70,22 140,8 T280,8 T420,4"
            fill="none"
            stroke="#3B5B41"
            strokeWidth="5"
            strokeLinecap="round"
            opacity="0.88"
          />
          <path
            d="M0,8 Q70,26 140,12 T280,12 T420,8"
            fill="none"
            stroke="url(#mobGold)"
            strokeWidth="1.2"
            strokeDasharray="3 4"
          />
          {[32, 92, 165, 255, 328, 388].map((bx, i) => (
            <circle
              key={i}
              cx={bx}
              cy={i % 2 === 0 ? 12 : 16}
              r="2.6"
              fill="#FFF6C9"
              className="xmas-star-twinkle"
              style={{ animationDelay: `${i * 0.35}s` }}
            />
          ))}
          {/* Left Bell */}
          <g className="xmas-bell-swing" style={{ transformOrigin: '36px 12px' }}>
            <line x1="36" y1="12" x2="36" y2="31" stroke="#C6A15B" strokeWidth="1.1" />
            <path d="M29,44 C29,35 32,31 36,31 C40,31 43,35 43,44 L46,47 L26,47 Z" fill="url(#mobGold)" />
            <circle cx="36" cy="49" r="2.2" fill="#B11B29" />
          </g>
          {/* Left Bauble */}
          <g className="xmas-bell-swing-alt" style={{ transformOrigin: '86px 15px' }}>
            <line x1="86" y1="15" x2="86" y2="30" stroke="#C6A15B" strokeWidth="1" />
            <circle cx="86" cy="39" r="8.5" fill="url(#mobRed)" />
          </g>
          {/* Star */}
          <g className="xmas-star-twinkle" style={{ transformOrigin: '132px 35px' }}>
            <line x1="132" y1="10" x2="132" y2="27" stroke="#C6A15B" strokeWidth="1" />
            <path d="M132 26 L134 31.5 L140 32 L135.5 35.5 L137 41.5 L132 38 L127 41.5 L128.5 35.5 L124 32 L130 31.5 Z" fill="url(#mobGold)" />
          </g>
          {/* Right Star */}
          <g className="xmas-star-twinkle" style={{ transformOrigin: '288px 35px', animationDelay: '0.8s' }}>
            <line x1="288" y1="10" x2="288" y2="27" stroke="#C6A15B" strokeWidth="1" />
            <path d="M288 26 L290 31.5 L296 32 L291.5 35.5 L293 41.5 L288 38 L283 41.5 L284.5 35.5 L280 32 L286 31.5 Z" fill="url(#mobGold)" />
          </g>
          {/* Right Bauble */}
          <g className="xmas-bell-swing" style={{ transformOrigin: '334px 15px' }}>
            <line x1="334" y1="15" x2="334" y2="30" stroke="#C6A15B" strokeWidth="1" />
            <circle cx="334" cy="39" r="8.5" fill="url(#mobRed)" />
          </g>
          {/* Right Bell */}
          <g className="xmas-bell-swing-alt" style={{ transformOrigin: '384px 12px' }}>
            <line x1="384" y1="12" x2="384" y2="31" stroke="#C6A15B" strokeWidth="1.1" />
            <path d="M377,44 C377,35 380,31 384,31 C388,31 391,35 391,44 L394,47 L374,47 Z" fill="url(#mobGold)" />
            <circle cx="384" cy="49" r="2.2" fill="#B11B29" />
          </g>
        </svg>

        {/* Stunning Hanging Boutique Festive Sale Ribbon Tag (Center of Garland) */}
        <div className="flex justify-center -mt-[42px] sm:-mt-[46px] md:-mt-[96px] lg:-mt-[106px]">
          <button
            type="button"
            onClick={onOpenOffer}
            className="pointer-events-auto group relative inline-flex items-center gap-2 px-4 sm:px-5 py-1.5 sm:py-2 rounded-full bg-gradient-to-r from-[#8E1420] via-[#B11B29] to-[#8E1420] text-[#FFF9F5] border border-[#F6E5B6] shadow-[0_6px_18px_rgba(113,61,70,0.28)] hover:shadow-[0_8px_22px_rgba(177,27,41,0.38)] hover:scale-[1.02] transition-all duration-300 cursor-pointer"
          >
            <Gift className="w-3.5 h-3.5 text-[#F6E5B6] shrink-0" />
            <span className="text-[10px] sm:text-xs font-semibold tracking-[0.14em] uppercase whitespace-nowrap">
              {offerUnlocked
                ? `Christmas Sale · 5% OFF · Code: ${CHRISTMAS_PROMO_CODE}`
                : 'Christmas Festive Sale · 5% OFF Gift'}
            </span>
            <Sparkles className="w-3 h-3 text-[#F6E5B6] shrink-0 animate-gold-pulse" />
          </button>
        </div>
      </div>

      {/* Gentle Drifting Crystalline Snowflakes */}
      {snowflakes.map((flake) => (
        <svg
          key={flake.id}
          viewBox="0 0 24 24"
          style={
            {
              left: `${flake.leftPercent}%`,
              width: `${flake.size}px`,
              height: `${flake.size}px`,
              '--snow-duration': `${flake.durationSec}s`,
              '--snow-delay': `${flake.delaySec}s`,
            } as React.CSSProperties
          }
          className={`absolute -top-6 text-[#C6A15B] opacity-0 xmas-snowflake ${
            flake.desktopOnly ? 'hidden md:block' : 'block'
          }`}
        >
          <path
            d="M12 2v20M2 12h20M4.9 4.9l14.2 14.2M19.1 4.9L4.9 19.1"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <circle cx="12" cy="12" r="2.2" fill="#FFF9F5" />
        </svg>
      ))}
    </div>
  );
}
