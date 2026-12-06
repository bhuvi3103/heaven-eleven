import { MouseEvent } from 'react';
import { ArrowLeft, MessageCircle } from 'lucide-react';
import { BRAND_CONFIG, buildWhatsAppUrl } from '../config/brand';
import { COLLECTIONS, getCollectionPath } from '../data/products';

interface NotFoundPageProps {
  onNavigate: (path: string) => void;
}

export function NotFoundPage({ onNavigate }: NotFoundPageProps) {
  const whatsappUrl = buildWhatsAppUrl(
    'Hello Heaven Eleven, I was looking for a gift on your website and would love some help.'
  );

  const handleLinkClick = (event: MouseEvent<HTMLAnchorElement>, path: string) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) {
      return;
    }
    event.preventDefault();
    onNavigate(path);
  };

  return (
    <section className="py-20 sm:py-28 bg-[#FFF9F5]">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
        <p className="text-xs uppercase tracking-[0.22em] text-[#C6A15B] font-semibold">
          {BRAND_CONFIG.name} · 404
        </p>
        <h1 className="font-serif text-4xl sm:text-5xl font-medium text-[#3B2328]">
          Page Not Found
        </h1>
        <p className="text-base text-[#765B60] leading-relaxed">
          We could not find the page you were looking for. Explore our handcrafted resin art,
          bouquets, resin keychains, and customised gifts below.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <a
            href="/"
            onClick={(e) => handleLinkClick(e, '/')}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#713D46] text-[#FFF9F5] text-xs uppercase tracking-[0.14em] font-medium hover:bg-[#5b2f37] transition-colors"
          >
            <ArrowLeft className="w-4 h-4 text-[#F7D5D2]" />
            <span>Back to Home</span>
          </a>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-[#C6A15B] text-[#713D46] text-xs uppercase tracking-[0.14em] font-medium hover:bg-[#F7D5D2]/35 transition-colors"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Order on WhatsApp</span>
          </a>
        </div>

        <div className="pt-8 border-t border-[#EADBD2]">
          <p className="text-xs uppercase tracking-[0.18em] text-[#765B60] mb-4">
            Browse Collections
          </p>
          <div className="flex flex-wrap justify-center gap-2.5">
            {COLLECTIONS.map((collection) => (
              <a
                key={collection.id}
                href={getCollectionPath(collection.id)}
                onClick={(e) => handleLinkClick(e, getCollectionPath(collection.id))}
                className="px-4 py-2 rounded-full border border-[#EADBD2] bg-[#FFF9F5] text-xs font-medium text-[#713D46] hover:border-[#C6A15B]"
              >
                {collection.name}
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
