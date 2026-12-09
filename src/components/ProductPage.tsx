import { MouseEvent, useState } from 'react';
import { ArrowLeft, Check, ChevronRight, MessageCircle, Sparkles } from 'lucide-react';
import { BRAND_CONFIG, INPUT_LIMITS, buildProductWhatsAppUrl } from '../config/brand';
import {
  CollectionInfo,
  PRODUCTS,
  Product,
  RESIN_COLLECTION_CATEGORIES,
  getCollectionPath,
} from '../data/products';
import { ProductVisual } from './ProductVisual';
import { ProductCard } from './ProductCard';

interface ProductPageProps {
  product: Product;
  collection: CollectionInfo;
  onNavigate: (path: string) => void;
  onSelectProduct: (product: Product) => void;
}

export function ProductPage({
  product,
  collection,
  onNavigate,
  onSelectProduct,
}: ProductPageProps) {
  const [customNote, setCustomNote] = useState('');

  const whatsappUrl = buildProductWhatsAppUrl({
    productName: product.name,
    category: product.category,
    customNote,
  });

  const isResinProduct = RESIN_COLLECTION_CATEGORIES.includes(product.category);
  const relatedProducts = PRODUCTS.filter((item) => item.id !== product.id)
    .sort((a, b) => {
      const score = (item: Product) => {
        if (item.category === product.category) return 2;
        if (isResinProduct && RESIN_COLLECTION_CATEGORIES.includes(item.category)) return 1;
        return 0;
      };
      return score(b) - score(a);
    })
    .slice(0, 3);

  const handleLinkClick = (event: MouseEvent<HTMLAnchorElement>, path: string) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) {
      return;
    }
    event.preventDefault();
    onNavigate(path);
  };

  return (
    <div className="bg-[#FFF9F5]">
      <section className="py-10 sm:py-16 border-b border-[#EADBD2]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="mb-8">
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
                  href={getCollectionPath(collection.id)}
                  onClick={(e) => handleLinkClick(e, getCollectionPath(collection.id))}
                  className="hover:text-[#713D46] underline decoration-[#C6A15B]/50 underline-offset-4"
                >
                  {collection.name}
                </a>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="w-3.5 h-3.5 text-[#C6A15B]" />
              </li>
              <li aria-current="page" className="text-[#713D46] font-medium">
                {product.name}
              </li>
            </ol>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Product Photograph */}
            <div className="lg:col-span-6 bg-[#F7D5D2]/20 border border-[#EADBD2] p-5 sm:p-8">
              <div className="border border-[#EADBD2] bg-[#FFF9F5] p-2.5 max-w-lg mx-auto">
                <ProductVisual
                  image={product.image}
                  alt={product.imageAlt}
                  imagePosition={product.imagePosition}
                  imageScaleClass={product.imageScaleClass}
                  imageFitClass={product.imageFitClass}
                  aspectClass="aspect-[4/5]"
                  loading="eager"
                  fetchPriority="high"
                  sizes="(max-width: 640px) 92vw, 512px"
                />
              </div>
            </div>

            {/* Product Details */}
            <div className="lg:col-span-6 space-y-6">
              <div>
                <a
                  href={getCollectionPath(collection.id)}
                  onClick={(e) => handleLinkClick(e, getCollectionPath(collection.id))}
                  className="text-[11px] uppercase tracking-[0.2em] text-[#85662B] font-semibold hover:text-[#713D46]"
                >
                  {BRAND_CONFIG.name} · {product.category}
                </a>
                <h1 className="font-serif text-3xl sm:text-4xl lg:text-[2.6rem] font-medium text-[#3B2328] mt-2 leading-tight">
                  {product.name}
                </h1>
                <p className="mt-3 text-base font-medium text-[#713D46]">
                  {product.price ? product.price : 'Price quoted on WhatsApp per customisation'}
                </p>
              </div>

              <p className="text-base text-[#765B60] leading-relaxed">{product.fullDescription}</p>

              <div className="pt-4 border-t border-[#EADBD2]">
                <h2 className="text-xs uppercase tracking-[0.16em] text-[#713D46] font-semibold mb-3">
                  Available Customisation
                </h2>
                <ul className="space-y-2">
                  {product.customisationDetails.map((detail) => (
                    <li key={detail} className="flex items-start gap-2.5 text-sm text-[#3B2328]">
                      <Check className="w-4 h-4 text-[#C6A15B] shrink-0 mt-0.5" />
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 border-t border-[#EADBD2]">
                <h2 className="text-xs uppercase tracking-[0.16em] text-[#713D46] font-semibold mb-3">
                  Details &amp; Craft Notes
                </h2>
                <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  {product.specifications.map((spec) => (
                    <div key={spec.label} className="bg-[#EADBD2]/25 p-3 border border-[#EADBD2]/80">
                      <dt className="uppercase tracking-[0.12em] text-[#765B60]">{spec.label}</dt>
                      <dd className="text-[#3B2328] font-medium mt-1">{spec.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div className="pt-2">
                <label
                  htmlFor="product-page-custom-note"
                  className="block text-xs uppercase tracking-[0.14em] text-[#713D46] font-semibold mb-2"
                >
                  Customisation Note (Optional)
                </label>
                <textarea
                  id="product-page-custom-note"
                  rows={2}
                  maxLength={INPUT_LIMITS.customNote}
                  value={customNote}
                  onChange={(e) => setCustomNote(e.target.value)}
                  placeholder="Share names, dates, colour tones, or occasion details..."
                  className="w-full px-3.5 py-2.5 text-sm bg-[#FFF9F5] border border-[#EADBD2] text-[#3B2328] placeholder:text-[#765B60] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#85662B] focus:border-[#85662B]"
                />
              </div>

              <div className="space-y-3 pt-2">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2.5 py-3.5 px-6 rounded-full bg-[#713D46] text-[#FFF9F5] text-sm font-medium tracking-wide hover:bg-[#5b2f37] transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-[#F7D5D2]" />
                  <span>Order via WhatsApp</span>
                </a>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <a
                    href="/#custom-orders"
                    onClick={(e) => handleLinkClick(e, '/#custom-orders')}
                    className="inline-flex items-center justify-center gap-2 py-3 px-5 rounded-full border border-[#C6A15B] text-[#713D46] text-xs uppercase tracking-[0.14em] font-medium hover:bg-[#F7D5D2]/30 transition-colors"
                  >
                    <Sparkles className="w-3.5 h-3.5 text-[#C6A15B]" />
                    <span>Custom Order Form</span>
                  </a>
                  <a
                    href={getCollectionPath(collection.id)}
                    onClick={(e) => handleLinkClick(e, getCollectionPath(collection.id))}
                    className="inline-flex items-center justify-center gap-2 py-3 px-5 rounded-full border border-[#EADBD2] text-[#3B2328] text-xs uppercase tracking-[0.14em] font-medium hover:border-[#C6A15B] transition-colors"
                  >
                    <ArrowLeft className="w-3.5 h-3.5 text-[#713D46]" />
                    <span>Back to {collection.name}</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related Creations */}
      <section className="py-14 sm:py-20 bg-[#EADBD2]/25">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10">
            <h2 className="font-serif text-2xl sm:text-3xl font-medium text-[#3B2328]">
              More Handcrafted Creations
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {relatedProducts.map((item) => (
              <ProductCard
                key={item.id}
                product={item}
                onSelectProduct={onSelectProduct}
                onNavigate={onNavigate}
              />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
