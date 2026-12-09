import { MouseEvent } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { GALLERY_ITEMS, Product, getProductPath } from '../data/products';
import { PictureImage } from './PictureImage';
import { Reveal } from './Reveal';

interface GallerySectionProps {
  onSelectProduct: (product: Product) => void;
  onNavigate?: (path: string) => void;
}

export function GallerySection({ onSelectProduct, onNavigate }: GallerySectionProps) {
  const handleItemClick = (event: MouseEvent<HTMLAnchorElement>, product: Product) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) {
      return;
    }
    event.preventDefault();
    if (onNavigate) {
      onNavigate(getProductPath(product.id));
    } else {
      onSelectProduct(product);
    }
  };

  return (
    <section id="gallery" className="py-16 sm:py-24 bg-[#FFF9F5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-14">
            <div className="max-w-2xl">
              <span className="text-[11px] uppercase tracking-[0.22em] text-[#85662B] font-semibold">
                Studio Showcase
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium text-[#3B2328] mt-2">
                Creations Gallery
              </h2>
            </div>
            <p className="text-sm sm:text-base text-[#765B60] max-w-md leading-relaxed">
              Explore our signature resin art, pressed floral jewellery, keychains, resin frames,
              pipe cleaner creations, and chocolate bouquets — select any piece to view details or
              customise.
            </p>
          </div>
        </Reveal>

        {/* Curated Editorial Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {GALLERY_ITEMS.map((item, idx) => (
            <Reveal key={item.id} delayMs={Math.min((idx % 3) * 80, 240)}>
              <a
                href={getProductPath(item.id)}
                onClick={(e) => handleItemClick(e, item)}
                className="group relative block w-full text-left border border-[#EADBD2] bg-[#FFF9F5] p-3 hover:border-[#C6A15B] transition-all duration-300 hover:-translate-y-1 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#85662B] focus-visible:ring-offset-2"
              >
                <div className="relative aspect-[4/5] overflow-hidden bg-[#EADBD2]/25">
                  <PictureImage
                    src={item.image}
                    alt={item.imageAlt}
                    loading="lazy"
                    className={`w-full h-full ${item.imageFitClass ?? 'object-cover'} ${item.imagePosition ?? 'object-center'} ${item.imageScaleClass ?? ''} transition-transform duration-700 ease-out group-hover:scale-[1.06]`}
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#3B2328]/85 via-[#3B2328]/40 to-transparent p-5 pt-16 flex items-end justify-between gap-3">
                    <div>
                      <span className="text-[10px] uppercase tracking-[0.18em] text-[#F7D5D2] block">
                        {item.category}
                      </span>
                      <span className="font-serif text-lg sm:text-xl text-[#FFF9F5] leading-snug block mt-0.5">
                        {item.name}
                      </span>
                    </div>
                    <span className="w-8 h-8 rounded-full bg-[#FFF9F5]/90 text-[#713D46] flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                      <ArrowUpRight className="w-4 h-4" />
                    </span>
                  </div>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
