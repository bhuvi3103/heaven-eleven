import { useEffect, useState } from 'react';
import { Check, MessageCircle, Sparkles, X } from 'lucide-react';
import { Product } from '../data/products';
import { INPUT_LIMITS, buildProductWhatsAppUrl } from '../config/brand';
import { ProductVisual } from './ProductVisual';

interface ProductDetailModalProps {
  product: Product | null;
  onClose: () => void;
  onStartCustomOrder: (category: Product['category']) => void;
}

export function ProductDetailModal({
  product,
  onClose,
  onStartCustomOrder,
}: ProductDetailModalProps) {
  const [customNote, setCustomNote] = useState('');

  useEffect(() => {
    setCustomNote('');
  }, [product?.id]);

  useEffect(() => {
    if (!product) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [product, onClose]);

  if (!product) return null;

  const whatsappUrl = buildProductWhatsAppUrl({
    productName: product.name,
    category: product.category,
    customNote,
  });

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-[#3B2328]/60 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl max-h-[92vh] overflow-y-auto bg-[#FFF9F5] border border-[#C6A15B]/70 shadow-2xl animate-modal-enter"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close product details"
          className="sticky top-3 float-right mr-3 mt-3 z-10 w-10 h-10 rounded-full bg-[#FFF9F5] border border-[#EADBD2] text-[#713D46] flex items-center justify-center hover:border-[#C6A15B] hover:bg-[#F7D5D2]/40 transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-12">
          {/* Large Product Photograph */}
          <div className="md:col-span-6 bg-[#F7D5D2]/20 p-5 sm:p-7 flex items-center justify-center border-b md:border-b-0 md:border-r border-[#EADBD2]">
            <div className="w-full max-w-md border border-[#EADBD2] bg-[#FFF9F5] p-2">
              <ProductVisual
                image={product.image}
                alt={product.imageAlt}
                imagePosition={product.imagePosition}
                imageScaleClass={product.imageScaleClass}
                imageFitClass={product.imageFitClass}
                aspectClass="aspect-[4/5]"
                sizes="(max-width: 640px) 92vw, 448px"
              />
            </div>
          </div>

          {/* Product Details */}
          <div className="md:col-span-6 p-6 sm:p-8 flex flex-col justify-between gap-6">
            <div className="space-y-5">
              <div>
                <span className="text-[11px] uppercase tracking-[0.2em] text-[#85662B] font-semibold">
                  {product.category}
                </span>
                <h2
                  id="product-modal-title"
                  className="font-serif text-2xl sm:text-3xl font-medium text-[#3B2328] mt-1.5 leading-tight"
                >
                  {product.name}
                </h2>
                <p className="mt-2.5 text-base font-medium text-[#713D46]">
                  {product.price ? product.price : 'Price quoted on WhatsApp per customisation'}
                </p>
              </div>

              <p className="text-sm text-[#765B60] leading-relaxed">{product.fullDescription}</p>

              {/* Available Customisation Details */}
              <div className="pt-4 border-t border-[#EADBD2]">
                <h3 className="text-xs uppercase tracking-[0.16em] text-[#713D46] font-semibold mb-3">
                  Available Customisation
                </h3>
                <ul className="space-y-2">
                  {product.customisationDetails.map((detail) => (
                    <li key={detail} className="flex items-start gap-2.5 text-sm text-[#3B2328]">
                      <Check className="w-4 h-4 text-[#C6A15B] shrink-0 mt-0.5" />
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Specifications */}
              <div className="pt-4 border-t border-[#EADBD2]">
                <h3 className="text-xs uppercase tracking-[0.16em] text-[#713D46] font-semibold mb-3">
                  Details &amp; Craft Notes
                </h3>
                <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  {product.specifications.map((spec) => (
                    <div key={spec.label} className="bg-[#EADBD2]/25 p-3 border border-[#EADBD2]/80">
                      <dt className="uppercase tracking-[0.12em] text-[#765B60]">{spec.label}</dt>
                      <dd className="text-[#3B2328] font-medium mt-1">{spec.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>

              {/* Optional Personalisation Note */}
              <div className="pt-2">
                <label
                  htmlFor="modal-custom-note"
                  className="block text-xs uppercase tracking-[0.14em] text-[#713D46] font-semibold mb-2"
                >
                  Customisation Note (Optional)
                </label>
                <textarea
                  id="modal-custom-note"
                  rows={2}
                  maxLength={INPUT_LIMITS.customNote}
                  value={customNote}
                  onChange={(e) => setCustomNote(e.target.value)}
                  placeholder="Share names, dates, colour tones, or occasion details..."
                  className="w-full px-3.5 py-2.5 text-sm bg-[#FFF9F5] border border-[#EADBD2] text-[#3B2328] placeholder:text-[#765B60] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#85662B] focus:border-[#85662B]"
                />
              </div>
            </div>

            {/* Action Buttons */}
            <div className="space-y-3 pt-4 border-t border-[#EADBD2]">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2.5 py-3.5 px-6 rounded-full bg-[#713D46] text-[#FFF9F5] text-sm font-medium tracking-wide hover:bg-[#5b2f37] transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-[#F7D5D2]" />
                <span>Order via WhatsApp</span>
              </a>

              <button
                type="button"
                onClick={() => {
                  onClose();
                  onStartCustomOrder(product.category);
                }}
                className="w-full inline-flex items-center justify-center gap-2 py-3 px-6 rounded-full border border-[#C6A15B] text-[#713D46] text-xs uppercase tracking-[0.14em] font-medium hover:bg-[#F7D5D2]/30 transition-colors cursor-pointer"
              >
                <Sparkles className="w-3.5 h-3.5 text-[#C6A15B]" />
                <span>Request Full Custom Brief</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
