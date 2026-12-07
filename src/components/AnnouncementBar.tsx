import { BRAND_CONFIG, buildWhatsAppUrl } from '../config/brand';

export function AnnouncementBar() {
  const quickOrderUrl = buildWhatsAppUrl(
    'Hello Heaven Eleven, I would like to enquire about ordering a handmade gift.'
  );

  return (
    <div className="bg-[#713D46] text-[#FFF9F5] border-b border-[#C6A15B]/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-[11px] sm:text-xs tracking-[0.14em] uppercase">
        <span>Handcrafted Gifts · Ready Stock</span>
        <span className="text-[#C6A15B]" aria-hidden="true">
          ✦
        </span>
        <a
          href={quickOrderUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-[#F7D5D2] transition-colors underline decoration-[#C6A15B]/60 underline-offset-4"
        >
          WhatsApp {BRAND_CONFIG.whatsappDisplay}
        </a>
        <span className="hidden sm:inline text-[#C6A15B]" aria-hidden="true">
          ✦
        </span>
        <a
          href={BRAND_CONFIG.instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="hidden sm:inline underline decoration-[#C6A15B]/60 underline-offset-4 hover:text-[#F7D5D2] transition-colors"
        >
          Instagram {BRAND_CONFIG.instagramHandle}
        </a>
      </div>
    </div>
  );
}
