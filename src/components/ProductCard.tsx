import { MouseEvent } from 'react';
import { Eye, MessageCircle } from 'lucide-react';
import { Product, getCollectionPath, getProductPath } from '../data/products';
import { buildProductWhatsAppUrl } from '../config/brand';
import { ProductVisual } from './ProductVisual';
import { CornerChainSwag } from './BoutiqueGraphics';

interface ProductCardProps {
  product: Product;
  onSelectProduct: (product: Product) => void;
  onNavigate?: (path: string) => void;
}

export function ProductCard({ product, onSelectProduct, onNavigate }: ProductCardProps) {
  const whatsappHref = buildProductWhatsAppUrl({
    productName: product.name,
    category: product.category,
  });

  const productPath = getProductPath(product.id);
  const collectionPath = getCollectionPath(product.category);

  const handleLinkClick = (event: MouseEvent<HTMLAnchorElement>, path: string) => {
    if (!onNavigate || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) {
      return;
    }
    event.preventDefault();
    onNavigate(path);
  };

  return (
    <article className="group relative bg-[#FFF9F5] border border-[#EADBD2] hover:border-[#C6A15B] transition-all duration-300 hover:-translate-y-1 hover:shadow-md flex flex-col overflow-hidden">
      {/* Subtle gold chain corner accent on hover */}
      <div className="opacity-0 group-hover:opacity-90 transition-opacity duration-500 z-10 pointer-events-none">
        <CornerChainSwag position="bottom-right" />
      </div>

      {/* Product Photo */}
      <a
        href={productPath}
        onClick={(e) => handleLinkClick(e, productPath)}
        className="block w-full text-left p-3 pb-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#85662B] focus-visible:ring-inset"
        aria-label={`View ${product.name}`}
      >
        <ProductVisual
          image={product.image}
          alt={product.imageAlt}
          imagePosition={product.imagePosition}
          imageScaleClass={product.imageScaleClass}
          imageFitClass={product.imageFitClass}
          aspectClass="aspect-[4/5]"
        />
      </a>

      {/* Card Body */}
      <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between gap-5">
        <div>
          <div className="flex items-center justify-between gap-2">
            <a
              href={collectionPath}
              onClick={(e) => handleLinkClick(e, collectionPath)}
              className="text-[10px] uppercase tracking-[0.18em] text-[#85662B] font-semibold hover:text-[#713D46] transition-colors"
            >
              {product.category}
            </a>
            {product.featured && (
              <span className="text-[10px] uppercase tracking-[0.12em] px-2.5 py-0.5 rounded-full bg-[#F7D5D2]/65 text-[#713D46] font-medium">
                Signature
              </span>
            )}
          </div>

          <h3 className="font-serif text-xl sm:text-[1.35rem] font-medium text-[#3B2328] mt-1.5 leading-snug">
            <a
              href={productPath}
              onClick={(e) => handleLinkClick(e, productPath)}
              className="text-left hover:text-[#713D46] transition-colors"
            >
              {product.name}
            </a>
          </h3>

          <p className="text-sm text-[#765B60] mt-2 line-clamp-2 leading-relaxed">
            {product.shortDescription}
          </p>

          <p className="mt-3 text-sm font-medium text-[#713D46]">
            {product.price ? product.price : 'Price available on WhatsApp'}
          </p>
        </div>

        {/* Card Actions */}
        <div className="grid grid-cols-2 gap-2.5 pt-4 border-t border-[#EADBD2]/80 relative z-20">
          <button
            type="button"
            onClick={() => onSelectProduct(product)}
            className="inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-full border border-[#EADBD2] text-[#3B2328] text-xs font-medium hover:border-[#C6A15B] hover:bg-[#F7D5D2]/25 transition-colors cursor-pointer"
          >
            <Eye className="w-3.5 h-3.5 text-[#713D46]" />
            <span>View Details</span>
          </button>

          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-full bg-[#713D46] text-[#FFF9F5] text-xs font-medium hover:bg-[#5b2f37] transition-colors"
          >
            <MessageCircle className="w-3.5 h-3.5 text-[#F7D5D2]" />
            <span>Order</span>
          </a>
        </div>
      </div>
    </article>
  );
}
