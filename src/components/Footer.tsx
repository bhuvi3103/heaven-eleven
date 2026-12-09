import { MouseEvent } from 'react';
import { MessageCircle } from 'lucide-react';
import { BRAND_CONFIG, buildWhatsAppUrl } from '../config/brand';
import { COLLECTIONS, ProductCategory, getCollectionPath } from '../data/products';
import { InstagramIcon } from './InstagramIcon';
import { PictureImage } from './PictureImage';

interface FooterProps {
  onSelectCategory: (category: ProductCategory) => void;
  onNavigate?: (path: string) => void;
}

export function Footer({ onSelectCategory, onNavigate }: FooterProps) {
  const whatsappHref = buildWhatsAppUrl(
    'Hello Heaven Eleven, I would like to place an order or ask about a custom gift.'
  );

  const handleCollectionClick = (
    event: MouseEvent<HTMLAnchorElement>,
    category: ProductCategory
  ) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) {
      return;
    }
    event.preventDefault();
    if (onNavigate) {
      onNavigate(getCollectionPath(category));
    } else {
      onSelectCategory(category);
    }
  };

  return (
    <footer className="bg-[#713D46] text-[#FFF9F5] border-t border-[#C6A15B]/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[#FFF9F5]/15">
          {/* Brand Summary */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3.5">
              <div className="w-12 h-12 rounded-full overflow-hidden border border-[#C6A15B] bg-[#F7D5D2] shrink-0">
                <PictureImage
                  src={BRAND_CONFIG.logoPath}
                  alt="Heaven Eleven Official Emblem"
                  loading="lazy"
                  width={48}
                  height={48}
                  sizes="48px"
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <p className="font-serif text-2xl tracking-[0.06em] text-[#FFF9F5]">
                  HEAVEN ELEVEN
                </p>
                <p className="text-[11px] uppercase tracking-[0.2em] text-[#F7D5D2]">
                  {BRAND_CONFIG.tagline}
                </p>
              </div>
            </div>
            <p className="text-sm text-[#EADBD2] leading-relaxed max-w-sm">
              {BRAND_CONFIG.subTagline}
            </p>
          </div>

          {/* Collections Links */}
          <div className="md:col-span-3 space-y-3.5">
            <h2 className="text-xs uppercase tracking-[0.18em] text-[#E3C68D] font-semibold">
  Explore &amp; Collections
</h2>
           <div className="space-y-2 text-sm text-[#EADBD2]">
  <a
    href="/resin-art-pondicherry"
    className="block hover:text-[#F7D5D2] transition-colors"
  >
    Resin Art in Pondicherry
  </a>
  <a
    href="/customised-gifts-pondicherry"
    className="block hover:text-[#F7D5D2] transition-colors"
  >
    Customised Gifts in Pondicherry
  </a>
</div>
            <ul className="grid grid-cols-1 gap-2 text-sm text-[#EADBD2]">
              {COLLECTIONS.map((collection) => (
                <li key={collection.id}>
                  <a
                    href={getCollectionPath(collection.id)}
                    onClick={(e) => handleCollectionClick(e, collection.id)}
                    className="hover:text-[#F7D5D2] transition-colors text-left"
                  >
                    {collection.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Direct Ordering & Social */}
          <div className="md:col-span-4 space-y-4">
            <h2 className="text-xs uppercase tracking-[0.18em] text-[#E3C68D] font-semibold">
              Order &amp; Connect
            </h2>
            <p className="text-sm text-[#EADBD2] leading-relaxed">
              Our creations are available in ready stock. Message us on WhatsApp at{' '}
              <span className="text-[#FFF9F5] font-medium">{BRAND_CONFIG.whatsappDisplay}</span>{' '}
              for pricing, customisation, and delivery dates.
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#FFF9F5] text-[#713D46] text-xs font-semibold uppercase tracking-wider hover:bg-[#F7D5D2] transition-colors"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>WhatsApp Order</span>
              </a>
              <a
                href={BRAND_CONFIG.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#C6A15B]/70 text-[#FFF9F5] text-xs font-medium uppercase tracking-wider hover:bg-[#FFF9F5]/10 transition-colors"
              >
                <InstagramIcon className="w-3.5 h-3.5 text-[#F7D5D2]" />
                <span>{BRAND_CONFIG.instagramHandle}</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Legal Row */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#EADBD2]/80">
          <p suppressHydrationWarning>&copy; {new Date().getFullYear()} Heaven Eleven. All rights reserved.</p>
          <p className="tracking-wide">Handmade &amp; Personalised Gifting Studio</p>
        </div>
      </div>
    </footer>
  );
}
