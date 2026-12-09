import { Search } from 'lucide-react';
import { COLLECTIONS, PRODUCTS, Product, ProductCategory } from '../data/products';
import { INPUT_LIMITS } from '../config/brand';
import { ProductCard } from './ProductCard';

export type CategoryFilter = 'All' | ProductCategory;

interface ProductCatalogueProps {
  activeCategory: CategoryFilter;
  onCategoryChange: (category: CategoryFilter) => void;
  searchQuery: string;
  onSearchChange: (value: string) => void;
  onSelectProduct: (product: Product) => void;
  onNavigate?: (path: string) => void;
}

const FILTER_TABS: CategoryFilter[] = [
  'All',
  ...COLLECTIONS.map((collection) => collection.id),
];

export function ProductCatalogue({
  activeCategory,
  onCategoryChange,
  searchQuery,
  onSearchChange,
  onSelectProduct,
  onNavigate,
}: ProductCatalogueProps) {
  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredProducts = PRODUCTS.filter((product) => {
    const matchesCategory = activeCategory === 'All' || product.category === activeCategory;
    if (!matchesCategory) return false;

    if (!normalizedQuery) return true;
    const haystack = [
      product.name,
      product.category,
      product.shortDescription,
      ...(product.tags ?? []),
    ]
      .join(' ')
      .toLowerCase();

    return haystack.includes(normalizedQuery);
  });

  return (
    <section id="catalogue" className="py-16 sm:py-24 bg-[#FFF9F5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <span className="text-[11px] uppercase tracking-[0.22em] text-[#85662B] font-semibold">
              Handcrafted Catalogue
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium text-[#3B2328] mt-2">
              Explore Every Creation
            </h2>
          </div>

          {/* Search Input */}
          <div className="relative w-full lg:w-80">
            <Search className="w-4 h-4 text-[#765B60] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              maxLength={INPUT_LIMITS.searchQuery}
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value.slice(0, INPUT_LIMITS.searchQuery))}
              placeholder="Search resin art, bouquets, gifts..."
              aria-label="Search products"
              className="w-full pl-11 pr-4 py-2.5 rounded-full bg-[#FFF9F5] border border-[#EADBD2] text-sm text-[#3B2328] placeholder:text-[#765B60] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#85662B] focus:border-[#85662B] transition-colors"
            />
          </div>
        </div>

        {/* Category Filter Bar */}
        <div
          className="flex flex-wrap items-center gap-2.5 pb-8 mb-10 border-b border-[#EADBD2]"
          role="tablist"
          aria-label="Filter creations by category"
        >
          {FILTER_TABS.map((tab) => {
            const isActive = activeCategory === tab;
            return (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => onCategoryChange(tab)}
                className={`px-5 py-2 rounded-full text-xs sm:text-sm font-medium tracking-wide transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-[#713D46] text-[#FFF9F5] border border-[#713D46]'
                    : 'bg-[#FFF9F5] text-[#3B2328] border border-[#EADBD2] hover:border-[#C6A15B] hover:bg-[#F7D5D2]/25'
                }`}
              >
                {tab === 'All' ? 'All Creations' : tab}
              </button>
            );
          })}
        </div>

        {/* Product Grid */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onSelectProduct={onSelectProduct}
                onNavigate={onNavigate}
              />
            ))}
          </div>
        ) : (
          <div className="py-16 px-6 text-center border border-[#EADBD2] bg-[#F7D5D2]/15">
            <h3 className="font-serif text-2xl text-[#3B2328]">No matching creations found</h3>
            <p className="text-sm text-[#765B60] mt-2 max-w-md mx-auto">
              Try clearing your filter or request a bespoke piece tailored to your idea in our
              Custom Orders section below.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <button
                type="button"
                onClick={() => {
                  onCategoryChange('All');
                  onSearchChange('');
                }}
                className="px-5 py-2.5 rounded-full border border-[#C6A15B] text-[#713D46] text-xs font-medium uppercase tracking-wider hover:bg-[#F7D5D2]/30 transition-colors cursor-pointer"
              >
                Reset Filters
              </button>
              <a
                href="#custom-orders"
                className="px-5 py-2.5 rounded-full bg-[#713D46] text-[#FFF9F5] text-xs font-medium uppercase tracking-wider hover:bg-[#5b2f37] transition-colors"
              >
                Create Custom Gift
              </a>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
