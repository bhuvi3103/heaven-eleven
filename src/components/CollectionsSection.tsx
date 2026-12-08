import { MouseEvent } from 'react';
import { ArrowRight } from 'lucide-react';
import { COLLECTIONS, ProductCategory, getCollectionPath } from '../data/products';
import { ProductVisual } from './ProductVisual';
import { CornerChainSwag } from './BoutiqueGraphics';
import { Reveal } from './Reveal';

interface CollectionsSectionProps {
  onExploreCollection: (category: ProductCategory) => void;
  onNavigate?: (path: string) => void;
}

export function CollectionsSection({
  onExploreCollection,
  onNavigate,
}: CollectionsSectionProps) {
  const handleCollectionLink = (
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
      onExploreCollection(category);
    }
  };

  return (
    <section id="collections" className="py-16 sm:py-24 bg-[#FFF9F5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-14">
            <div className="max-w-2xl">
              <span className="text-[11px] uppercase tracking-[0.22em] text-[#C6A15B] font-semibold">
                Curated Categories
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium text-[#3B2328] mt-2">
                Our Signature Collections
              </h2>
            </div>
            <p className="text-sm sm:text-base text-[#765B60] max-w-md leading-relaxed">
              Ten thoughtful gifting lines crafted by hand — from pressed botanical resin jewellery,
              keychains and frames to pipe cleaner flowers, luxury chocolate bouquets, and custom
              keepsakes.
            </p>
          </div>
        </Reveal>

        {/* Editorial Collection Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-6 lg:gap-7">
          {COLLECTIONS.map((collection, index) => {
            const colSpanClass = 'lg:col-span-3';
            const collectionPath = getCollectionPath(collection.id);
            return (
              <Reveal
                key={collection.id}
                delayMs={Math.min(index * 70, 350)}
                className={`${colSpanClass} flex`}
              >
                <article className="group relative w-full bg-[#FFF9F5] border border-[#EADBD2] hover:border-[#C6A15B] transition-all duration-300 hover:-translate-y-1 hover:shadow-md flex flex-col overflow-hidden">
                  {/* Subtle gold chain corner wrap revealed on hover */}
                  <div className="opacity-0 group-hover:opacity-90 transition-opacity duration-500">
                    <CornerChainSwag position="top-left" />
                  </div>

                  <a
                    href={collectionPath}
                    onClick={(e) => handleCollectionLink(e, collection.id)}
                    className="p-3 pb-0 block"
                    aria-label={`Explore ${collection.name} collection`}
                  >
                    <ProductVisual
                      image={collection.coverImage}
                      alt={collection.coverAlt}
                      imagePosition={collection.imagePosition}
                      imageScaleClass={collection.imageScaleClass}
                      aspectClass="aspect-[4/5]"
                    />
                  </a>

                  <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <span className="text-[10px] uppercase tracking-[0.2em] text-[#C6A15B] font-semibold">
                        {collection.subtitle}
                      </span>
                      <h3 className="font-serif text-2xl font-medium text-[#3B2328] mt-1">
                        <a
                          href={collectionPath}
                          onClick={(e) => handleCollectionLink(e, collection.id)}
                          className="hover:text-[#713D46] transition-colors"
                        >
                          {collection.name}
                        </a>
                      </h3>
                      <p className="text-sm text-[#765B60] leading-relaxed mt-2">
                        {collection.description}
                      </p>
                    </div>

                    <div className="pt-4 mt-5 border-t border-[#EADBD2]/80">
                      <a
                        href={collectionPath}
                        onClick={(e) => handleCollectionLink(e, collection.id)}
                        className="w-full inline-flex items-center justify-between text-xs uppercase tracking-[0.14em] font-semibold text-[#713D46] hover:text-[#3B2328] transition-colors"
                      >
                        <span>Explore Collection</span>
                        <ArrowRight className="w-4 h-4 text-[#C6A15B] transition-transform duration-300 group-hover:translate-x-1" />
                      </a>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
