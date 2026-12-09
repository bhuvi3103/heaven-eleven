import { PRODUCTS, Product } from '../data/products';
import { ProductCard } from './ProductCard';
import { Reveal } from './Reveal';

interface BestSellersSectionProps {
  onSelectProduct: (product: Product) => void;
  onNavigate?: (path: string) => void;
}

export function BestSellersSection({ onSelectProduct, onNavigate }: BestSellersSectionProps) {
  const bestSellers = PRODUCTS.filter((product) => product.featured);

  return (
    <section className="py-16 sm:py-24 bg-[#EADBD2]/30 border-y border-[#EADBD2]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-14">
            <span className="text-[11px] uppercase tracking-[0.22em] text-[#85662B] font-semibold">
              Most Loved Keepsakes
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium text-[#3B2328] mt-2">
              Best-Selling Creations
            </h2>
            <p className="text-sm sm:text-base text-[#765B60] mt-3 leading-relaxed">
              Signature handcrafted designs created for birthdays, anniversaries, and heartfelt
              celebrations.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {bestSellers.map((product, index) => (
            <Reveal key={product.id} delayMs={index * 100}>
              <ProductCard
                product={product}
                onSelectProduct={onSelectProduct}
                onNavigate={onNavigate}
              />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
