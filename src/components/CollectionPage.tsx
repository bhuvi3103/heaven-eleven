import { ArrowLeft, ChevronRight, MessageCircle, Sparkles } from 'lucide-react';
import { MouseEvent } from 'react';
import { BRAND_CONFIG, buildWhatsAppUrl } from '../config/brand';
import {
  COLLECTIONS,
  CollectionInfo,
  PRODUCTS,
  Product,
  RESIN_COLLECTION_CATEGORIES,
  getCollectionPath,
} from '../data/products';
import { CornerChainSwag } from './BoutiqueGraphics';
import { ProductCard } from './ProductCard';

interface CollectionPageProps {
  collection: CollectionInfo;
  onNavigate: (path: string) => void;
  onSelectProduct: (product: Product) => void;
}

const PIPE_CLEANER_FAQS = [
  {
    question: 'Where can I order pipe cleaner flowers in Pondicherry?',
    answer:
      'You can browse Heaven Eleven’s Pipe Cleaner Flowers collection online and message us on WhatsApp to check current availability, pricing, and ordering details for Pondicherry.',
  },
  {
    question: 'What types of pipe cleaner floral creations are available?',
    answer:
      'Our collection includes handmade pipe cleaner flower bouquets such as our Purple Bunny Pipe Cleaner Bouquet and Pink Pipe Cleaner Flower Bouquet, alongside pastel pipe cleaner flower accessories and handmade bow and cherry keychains.',
  },
  {
    question: 'Are pipe cleaner flower bouquets good for birthdays and celebrations?',
    answer:
      'Yes. Handmade pipe cleaner bouquets stay vibrant without wilting, making them thoughtful floral gifts for birthdays, celebrations, and special occasions.',
  },
  {
    question: 'How can I check price and availability for a pipe cleaner flower bouquet?',
    answer:
      'Select your preferred design and contact Heaven Eleven on WhatsApp (+91 99449 81323) to confirm availability, pricing, and ordering details.',
  },
];

export function CollectionPage({
  collection,
  onNavigate,
  onSelectProduct,
}: CollectionPageProps) {
  const isResinArtHub = collection.id === 'Resin Art';
  const isResinCategory = RESIN_COLLECTION_CATEGORIES.includes(collection.id);
  const collectionProducts = isResinArtHub
    ? PRODUCTS.filter((product) => RESIN_COLLECTION_CATEGORIES.includes(product.category))
    : PRODUCTS.filter((product) => product.category === collection.id);
  const otherCollections = COLLECTIONS.filter((item) => item.id !== collection.id);
  const resinSubCollections = COLLECTIONS.filter(
    (item) => RESIN_COLLECTION_CATEGORIES.includes(item.id) && item.id !== 'Resin Art'
  );
  const isPipeCleanerCollection = collection.id === 'Pipe Cleaner Flowers';

  const whatsappCollectionUrl = buildWhatsAppUrl(
    `Hello Heaven Eleven, I would like to enquire about your ${collection.name} collection.`
  );

  const handleLinkClick = (event: MouseEvent<HTMLAnchorElement>, path: string) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) {
      return;
    }
    event.preventDefault();
    onNavigate(path);
  };

  return (
    <div className="bg-[#FFF9F5]">
      {/* Breadcrumb & Collection Hero */}
      <section className="relative overflow-hidden border-b border-[#EADBD2] bg-[#F7D5D2]/20 py-12 sm:py-16">
        <CornerChainSwag position="top-left" />
        <CornerChainSwag position="bottom-right" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="mb-6">
            <ol className="flex flex-wrap items-center gap-2 text-xs text-[#765B60]">
              <li>
                <a
                  href="/"
                  onClick={(e) => handleLinkClick(e, '/')}
                  className="hover:text-[#713D46] underline decoration-[#C6A15B]/50 underline-offset-4"
                >
                  Home
                </a>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="w-3.5 h-3.5 text-[#C6A15B]" />
              </li>
              <li>
                <a
                  href="/#collections"
                  onClick={(e) => handleLinkClick(e, '/#collections')}
                  className="hover:text-[#713D46] underline decoration-[#C6A15B]/50 underline-offset-4"
                >
                  Collections
                </a>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="w-3.5 h-3.5 text-[#C6A15B]" />
              </li>
              <li aria-current="page" className="text-[#713D46] font-medium">
                {collection.name}
              </li>
            </ol>
          </nav>

          <div className="max-w-3xl space-y-5">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FFF9F5] border border-[#C6A15B]/50 text-[#713D46]">
              <Sparkles className="w-3.5 h-3.5 text-[#C6A15B]" />
              <span className="text-[11px] uppercase tracking-[0.2em] font-medium">
                {BRAND_CONFIG.name} · {collection.subtitle}
              </span>
            </div>

            <h1 className="font-serif text-4xl sm:text-5xl font-medium text-[#3B2328] leading-tight">
              {collection.name}
            </h1>

            <p className="text-base sm:text-lg text-[#765B60] leading-relaxed">
              {isPipeCleanerCollection ? (
                collection.description
              ) : (
                <>
                  {collection.description} Explore ready-stock creations from {BRAND_CONFIG.name}.
                  Contact us on WhatsApp to check personalisation options and delivery details.
                </>
              )}
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href={whatsappCollectionUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#713D46] text-[#FFF9F5] text-xs uppercase tracking-[0.14em] font-medium hover:bg-[#5b2f37] transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-[#F7D5D2]" />
                <span>Enquire via WhatsApp</span>
              </a>
              <a
                href="/#custom-orders"
                onClick={(e) => handleLinkClick(e, '/#custom-orders')}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-[#C6A15B] bg-[#FFF9F5] text-[#713D46] text-xs uppercase tracking-[0.14em] font-medium hover:bg-[#F7D5D2]/35 transition-colors"
              >
                <span>Request Custom Order</span>
              </a>
              {isResinCategory && (
                <a
                  href="/resin-art-pondicherry"
                  onClick={(e) => handleLinkClick(e, '/resin-art-pondicherry')}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-[#EADBD2] bg-[#FFF9F5] text-[#3B2328] text-xs uppercase tracking-[0.14em] font-medium hover:border-[#C6A15B] transition-colors"
                >
                  <span>Resin Art Pondicherry Guide</span>
                </a>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Collection Products */}
      <section className="py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-4 mb-10">
            <h2 className="font-serif text-2xl sm:text-3xl font-medium text-[#3B2328]">
              Creations in {collection.name}
            </h2>
            <a
              href="/#catalogue"
              onClick={(e) => handleLinkClick(e, '/#catalogue')}
              className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.14em] font-semibold text-[#713D46] hover:text-[#3B2328]"
            >
              <ArrowLeft className="w-3.5 h-3.5 text-[#C6A15B]" />
              <span>Full Catalogue</span>
            </a>
          </div>

          {isResinArtHub && (
            <div className="flex flex-wrap items-center gap-2.5 mb-8">
              <span className="text-[11px] uppercase tracking-[0.16em] text-[#765B60] font-semibold mr-1">
                Browse Resin Categories:
              </span>
              {resinSubCollections.map((sub) => (
                <a
                  key={sub.id}
                  href={getCollectionPath(sub.id)}
                  onClick={(e) => handleLinkClick(e, getCollectionPath(sub.id))}
                  className="px-4 py-2 rounded-full border border-[#EADBD2] bg-[#FFF9F5] text-xs font-medium text-[#713D46] hover:border-[#C6A15B] hover:bg-[#F7D5D2]/30 transition-colors"
                >
                  {sub.name}
                </a>
              ))}
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {collectionProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onSelectProduct={onSelectProduct}
                onNavigate={onNavigate}
              />
            ))}
          </div>
        </div>
      </section>

      {isPipeCleanerCollection && (
        <>
          {/* Pondicherry Editorial Overview */}
          <section className="py-14 sm:py-20 bg-[#F7D5D2]/20 border-t border-[#EADBD2]">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
              <p className="text-[11px] uppercase tracking-[0.2em] text-[#C6A15B] font-semibold">
                Handmade Floral Gifts Pondicherry
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#3B2328]">
                Pipe Cleaner Flowers &amp; Bouquets in Pondicherry
              </h2>
              <div className="space-y-4 text-sm sm:text-base text-[#765B60] leading-relaxed">
                <p>
                  Looking for Pipe Cleaner Flowers in Pondicherry? Heaven Eleven curates colourful
                  pipe cleaner flower bouquets and pastel floral accessories designed as lasting
                  keepsakes for birthdays, celebrations, and meaningful moments.
                </p>
                <p>
                  Each pipe cleaner flower bouquet pairs soft chenille blooms with boutique paper
                  wrapping and ribbon accents. You can also explore our{' '}
                  <a
                    href={getCollectionPath('Handmade Bouquets')}
                    onClick={(e) => handleLinkClick(e, getCollectionPath('Handmade Bouquets'))}
                    className="text-[#713D46] underline decoration-[#C6A15B]/70 underline-offset-4 hover:text-[#3B2328]"
                  >
                    Handmade Bouquets
                  </a>
                  ,{' '}
                  <a
                    href={getCollectionPath('Chocolate Bouquets')}
                    onClick={(e) => handleLinkClick(e, getCollectionPath('Chocolate Bouquets'))}
                    className="text-[#713D46] underline decoration-[#C6A15B]/70 underline-offset-4 hover:text-[#3B2328]"
                  >
                    Chocolate Bouquets
                  </a>
                  , and{' '}
                  <a
                    href="/customised-gifts-pondicherry"
                    onClick={(e) => handleLinkClick(e, '/customised-gifts-pondicherry')}
                    className="text-[#713D46] underline decoration-[#C6A15B]/70 underline-offset-4 hover:text-[#3B2328]"
                  >
                    Customised Gifts in Pondicherry
                  </a>{' '}
                  for more celebration gift ideas.
                </p>
              </div>
            </div>
          </section>

          {/* Pipe Cleaner Flowers FAQs */}
          <section className="py-14 sm:py-20 bg-[#FFF9F5] border-t border-[#EADBD2]">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
              <p className="text-[11px] uppercase tracking-[0.2em] text-[#C6A15B] font-semibold mb-3">
                Frequently asked questions
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#3B2328] mb-8">
                Pipe Cleaner Bouquets Pondicherry – FAQs
              </h2>

              <div className="divide-y divide-[#EADBD2] border-y border-[#EADBD2]">
                {PIPE_CLEANER_FAQS.map((faq) => (
                  <details key={faq.question} className="group py-5">
                    <summary className="cursor-pointer list-none flex items-center justify-between gap-4 font-medium text-[#3B2328]">
                      <span>{faq.question}</span>
                      <span className="text-[#C6A15B] text-xl transition-transform group-open:rotate-45">
                        +
                      </span>
                    </summary>
                    <p className="mt-3 pr-8 text-sm text-[#765B60] leading-relaxed">
                      {faq.answer}
                    </p>
                  </details>
                ))}
              </div>
            </div>
          </section>
        </>
      )}

      {/* Internal Links to Other Collections */}
      <section className="py-12 sm:py-16 bg-[#EADBD2]/30 border-t border-[#EADBD2]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-serif text-2xl sm:text-3xl font-medium text-[#3B2328] mb-6">
            Explore More {BRAND_CONFIG.name} Collections
          </h2>
          <div className="flex flex-wrap gap-3">
            {otherCollections.map((item) => (
              <a
                key={item.id}
                href={getCollectionPath(item.id)}
                onClick={(e) => handleLinkClick(e, getCollectionPath(item.id))}
                className="px-5 py-2.5 rounded-full border border-[#EADBD2] bg-[#FFF9F5] text-xs sm:text-sm font-medium text-[#713D46] hover:border-[#C6A15B] hover:bg-[#F7D5D2]/30 transition-colors"
              >
                {item.name}
              </a>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
