import { useEffect, useState } from 'react';
import { Gift, X } from 'lucide-react';
import '../../styles/christmas.css';
import {
  CHRISTMAS_EXPERIENCE_ENABLED,
  CHRISTMAS_PROMO_CODE,
  CHRISTMAS_STORAGE_KEYS,
} from './christmasConfig';
import { ChristmasDecorations } from './ChristmasDecorations';
import { SantaSleighAnimation, SantaStage } from './SantaSleighAnimation';
import { ChristmasGift } from './ChristmasGift';
import { ChristmasOffer } from './ChristmasOffer';

interface ChristmasExperienceProps {
  activeProductContext?: {
    productName: string;
    category: string;
  };
  onPromoUnlocked?: () => void;
}

function readStorageFlag(key: string): boolean {
  try {
    return window.sessionStorage.getItem(key) === '1';
  } catch {
    return false;
  }
}

function writeStorageFlag(key: string, value: '1' | '0') {
  try {
    window.sessionStorage.setItem(key, value);
  } catch {
    // Ignore storage access errors in restricted browsing contexts
  }
}

/**
 * Self-contained Christmas 2026 interactive experience controller.
 * Starts Santa's wavy left-to-right entrance right at the beginning of the
 * session while keeping browsing unobstructed and honoring sessionStorage.
 */
export function ChristmasExperience({
  activeProductContext,
  onPromoUnlocked,
}: ChristmasExperienceProps) {
  const [stage, setStage] = useState<SantaStage>('idle');
  const [showOffer, setShowOffer] = useState(false);
  const [offerUnlocked, setOfferUnlocked] = useState(false);
  const [badgeDismissed, setBadgeDismissed] = useState(false);

  useEffect(() => {
    if (!CHRISTMAS_EXPERIENCE_ENABLED || typeof window === 'undefined') return;

    const alreadySeen = readStorageFlag(CHRISTMAS_STORAGE_KEYS.seenSession);
    const unlocked = readStorageFlag(CHRISTMAS_STORAGE_KEYS.unlockedOffer);
    const dismissed = readStorageFlag(CHRISTMAS_STORAGE_KEYS.badgeDismissed);

    setOfferUnlocked(unlocked);
    setBadgeDismissed(dismissed);
    if (unlocked) {
      onPromoUnlocked?.();
    }

    // Show hanging Christmas decorations gently right after initial settle
    const decoTimer = window.setTimeout(() => {
      setStage((prev) => (prev === 'idle' ? 'decorations' : prev));
    }, 500);

    if (alreadySeen) {
      return () => {
        window.clearTimeout(decoTimer);
      };
    }

    const prefersReducedMotion =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      const reducedTimer = window.setTimeout(() => {
        setStage('gift-ready');
        writeStorageFlag(CHRISTMAS_STORAGE_KEYS.seenSession, '1');
      }, 900);

      return () => {
        window.clearTimeout(decoTimer);
        window.clearTimeout(reducedTimer);
      };
    }

    // Immediate entrance timeline:
    // 0.5s: upper-edge festive decorations fade in
    // 0.7s–7.9s: Santa APNG sleigh enters from left edge, flies on sine-wave path across top, exits right
    // 7.9s–9.6s: "HO HO HO! MERRY CHRISTMAS!" greeting + gift descends toward screen center
    // 9.6s+: Clickable gift box waits at center of screen
    const timers: number[] = [
      decoTimer,
      window.setTimeout(() => setStage('flying'), 700),
      window.setTimeout(() => setStage('delivering'), 7900),
      window.setTimeout(() => {
        setStage('gift-ready');
        writeStorageFlag(CHRISTMAS_STORAGE_KEYS.seenSession, '1');
      }, 9600),
    ];

    return () => {
      timers.forEach((timerId) => window.clearTimeout(timerId));
    };
  }, [onPromoUnlocked]);

  if (!CHRISTMAS_EXPERIENCE_ENABLED) return null;

  const handleSkipOrDismissGift = () => {
    writeStorageFlag(CHRISTMAS_STORAGE_KEYS.seenSession, '1');
    setStage('decorations');
  };

  const handleGiftUnwrapped = () => {
    writeStorageFlag(CHRISTMAS_STORAGE_KEYS.seenSession, '1');
    writeStorageFlag(CHRISTMAS_STORAGE_KEYS.unlockedOffer, '1');
    writeStorageFlag(CHRISTMAS_STORAGE_KEYS.badgeDismissed, '0');
    setOfferUnlocked(true);
    setBadgeDismissed(false);
    setStage('decorations');
    setShowOffer(true);
    onPromoUnlocked?.();
  };

  const handleDismissBadge = () => {
    writeStorageFlag(CHRISTMAS_STORAGE_KEYS.badgeDismissed, '1');
    setBadgeDismissed(true);
  };

  const decorationsVisible = stage !== 'idle';
  const showGiftPrompt = stage === 'gift-ready' && !showOffer;
  const showFloatingCodeBadge =
    offerUnlocked && !showOffer && !showGiftPrompt && !badgeDismissed;

  return (
    <>
      <ChristmasDecorations
        visible={decorationsVisible}
        offerUnlocked={offerUnlocked}
        onOpenOffer={() => {
          if (offerUnlocked) {
            setShowOffer(true);
          } else {
            setStage('gift-ready');
          }
        }}
      />

      <SantaSleighAnimation stage={stage} onSkip={handleSkipOrDismissGift} />

      {showGiftPrompt && (
        <ChristmasGift
          onUnwrapped={handleGiftUnwrapped}
          onClose={handleSkipOrDismissGift}
        />
      )}

      {showOffer && (
        <ChristmasOffer
          onClose={() => setShowOffer(false)}
          activeProductContext={activeProductContext}
        />
      )}

      {showFloatingCodeBadge && (
        <div className="fixed bottom-4 right-4 z-40 flex items-center bg-[#FFF9F5] border border-[#C6A15B] shadow-md rounded-full pl-3.5 pr-1.5 py-1.5 gap-2 xmas-fade-in">
          <button
            type="button"
            onClick={() => setShowOffer(true)}
            className="inline-flex items-center gap-2 text-xs font-medium text-[#713D46] hover:text-[#A61C2B] transition-colors cursor-pointer"
          >
            <Gift className="w-3.5 h-3.5 text-[#A61C2B] shrink-0" />
            <span>
              5% OFF Code: <strong className="tracking-wider">{CHRISTMAS_PROMO_CODE}</strong>
            </span>
          </button>
          <button
            type="button"
            onClick={handleDismissBadge}
            aria-label="Hide Christmas promo badge"
            className="w-6 h-6 rounded-full flex items-center justify-center text-[#765B60] hover:bg-[#F7D5D2]/50 transition-colors cursor-pointer"
          >
            <X className="w-3 h-3" />
          </button>
        </div>
      )}
    </>
  );
}
