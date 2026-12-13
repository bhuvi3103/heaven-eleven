import { useEffect, useState } from 'react';
import { Check, Copy, Gift, MessageCircle, Sparkles, X } from 'lucide-react';
import { buildChristmasOrderWhatsAppUrl } from '../../config/brand';
import { CHRISTMAS_PROMO_CODE } from './christmasConfig';

interface ChristmasOfferProps {
  onClose: () => void;
  activeProductContext?: {
    productName: string;
    category: string;
  };
}

/**
 * Festive Christmas 2026 promotional modal displaying the 5% discount code `RESCUER`
 * in Heaven Eleven's pastel pink, cream, champagne gold, and Christmas red palette.
 */
export function ChristmasOffer({ onClose, activeProductContext }: ChristmasOfferProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [onClose]);

  const handleCopyCode = async () => {
    try {
      await navigator.clipboard.writeText(CHRISTMAS_PROMO_CODE);
      setCopied(true);
    } catch {
      // Clipboard API fallback
      const input = document.createElement('input');
      input.value = CHRISTMAS_PROMO_CODE;
      document.body.appendChild(input);
      input.select();
      document.execCommand('copy');
      document.body.removeChild(input);
      setCopied(true);
    }

    window.setTimeout(() => {
      setCopied(false);
    }, 3000);
  };

  const orderNowUrl = buildChristmasOrderWhatsAppUrl(activeProductContext);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#3B2328]/60 backdrop-blur-[2px] xmas-fade-in"
      role="dialog"
      aria-modal="true"
      aria-labelledby="xmas-offer-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-md bg-[#FFF9F5] border-2 border-[#C6A15B] p-6 sm:p-8 shadow-2xl text-center overflow-hidden animate-modal-enter"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Subtle Pastel Pink Top Banner Accent */}
        <div
          className="absolute inset-x-0 top-0 h-2 bg-gradient-to-r from-[#A61C2B] via-[#C6A15B] to-[#A61C2B]"
          aria-hidden="true"
        />

        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close Christmas offer"
          className="absolute top-4 right-4 w-9 h-9 rounded-full border border-[#EADBD2] bg-[#FFF9F5] text-[#713D46] flex items-center justify-center hover:border-[#C6A15B] hover:bg-[#F7D5D2]/40 transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Gift Crest */}
        <div className="mx-auto w-14 h-14 rounded-full bg-[#F7D5D2]/60 border border-[#C6A15B] flex items-center justify-center mb-4">
          <Gift className="w-7 h-7 text-[#A61C2B]" />
        </div>

        <p className="text-[11px] uppercase tracking-[0.2em] text-[#A61C2B] font-semibold">
          YOU&apos;VE GOT A CHRISTMAS GIFT!
        </p>

        {/* Visually Prominent 5% OFF Headline */}
        <div className="mt-3 py-3 px-4 bg-[#F7D5D2]/35 border border-[#C6A15B]/50">
          <p
            id="xmas-offer-title"
            className="font-serif text-4xl sm:text-5xl font-semibold text-[#A61C2B] tracking-tight leading-none"
          >
            ENJOY 5% OFF
          </p>
          <p className="font-serif text-lg sm:text-xl text-[#3B2328] mt-1.5">
            Enjoy 5% OFF on your Heaven Eleven order!
          </p>
        </div>

        {/* Promo Code Box */}
        <div className="mt-5 p-4 bg-[#EADBD2]/30 border border-dashed border-[#C6A15B]">
          <span className="block text-[10px] uppercase tracking-[0.22em] text-[#765B60] font-semibold">
            Promo Code:
          </span>
          <p className="mt-1 font-serif text-2xl sm:text-3xl font-semibold tracking-[0.18em] text-[#713D46]">
            {CHRISTMAS_PROMO_CODE}
          </p>
          {copied && (
            <p
              role="status"
              className="mt-1.5 inline-flex items-center gap-1 text-xs font-medium text-[#3D6B4F]"
            >
              <Check className="w-3.5 h-3.5" />
              <span>Promo code copied!</span>
            </p>
          )}
        </div>

        {/* Supporting Copy */}
        <p className="mt-4 text-sm text-[#765B60] leading-relaxed">
          Make someone&apos;s Christmas a little more special with a gift from Heaven Eleven.
        </p>
        <p className="mt-1.5 text-[11px] text-[#765B60]/90">
          Share code <strong className="text-[#713D46]">{CHRISTMAS_PROMO_CODE}</strong> on WhatsApp
          to receive your 5% discount when confirming your order.
        </p>

        {/* Actions */}
        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
          <button
            type="button"
            onClick={handleCopyCode}
            className="inline-flex items-center justify-center gap-2 py-3 px-4 rounded-full border border-[#C6A15B] bg-[#FFF9F5] text-[#713D46] text-xs font-semibold uppercase tracking-[0.12em] hover:bg-[#F7D5D2]/40 transition-colors cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="w-4 h-4 text-[#3D6B4F]" />
                <span>Copied</span>
              </>
            ) : (
              <>
                <Copy className="w-4 h-4 text-[#C6A15B]" />
                <span>COPY CODE</span>
              </>
            )}
          </button>

          <a
            href={orderNowUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 py-3 px-4 rounded-full bg-[#A61C2B] text-[#FFF9F5] text-xs font-semibold uppercase tracking-[0.12em] hover:bg-[#8A1421] transition-colors"
          >
            <MessageCircle className="w-4 h-4 text-[#F7D5D2]" />
            <span>ORDER NOW</span>
          </a>
        </div>

        {/* Brand Signature */}
        <div className="mt-6 pt-4 border-t border-[#EADBD2] flex items-center justify-center gap-1.5 text-[10px] uppercase tracking-[0.16em] text-[#85662B] font-semibold">
          <Sparkles className="w-3 h-3 text-[#C6A15B] shrink-0" />
          <span>HEAVEN ELEVEN – A LITTLE MAGIC, WRAPPED WITH LOVE.</span>
        </div>
      </div>
    </div>
  );
}
