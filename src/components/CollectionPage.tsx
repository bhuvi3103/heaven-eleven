import { ArrowLeft, ChevronRight, MessageCircle, Sparkles } from 'lucide-react';
import { MouseEvent } from 'react';
import { BRAND_CONFIG, buildWhatsAppUrl } from '../config/brand';
import {
  COLLECTIONS,
  CollectionInfo,
  PRODUCTS,
  Product,
  getCollectionPath,
} from '../data/products';
import { CornerChainSwag } from './BoutiqueGraphics';
import { ProductCard } from './ProductCard';

interface CollectionPageProps {
  collection: CollectionInfo;
  onNavigate: (path: string) => void;
  onSelectProduct: (product: Product) => void;
}

export function CollectionPage({
  collection,
  onNavigate,
  onSelectProduct,
}: CollectionPageProps) {
  const collectionProducts = PRODUCTS.filter((product) => product.category === collection.id);
  const otherCollections = COLLECTIONS.filter((item) => item.id !== collection.id);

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
              {collection.description} Every piece in our {collection.name.toLowerCase()} collection
              is handcrafted to order by {BRAND_CONFIG.name} and personalised through direct WhatsApp
              consultation.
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
