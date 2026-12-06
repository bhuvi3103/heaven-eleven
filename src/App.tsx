import { useEffect, useState } from 'react';
import { AnnouncementBar } from './components/AnnouncementBar';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { CollectionsSection } from './components/CollectionsSection';
import { BestSellersSection } from './components/BestSellersSection';
import { CategoryFilter, ProductCatalogue } from './components/ProductCatalogue';
import { AboutSection } from './components/AboutSection';
import { GallerySection } from './components/GallerySection';
import { CustomOrderSection } from './components/CustomOrderSection';
import { Footer } from './components/Footer';
import { ProductDetailModal } from './components/ProductDetailModal';
import { ChainSectionDivider, SpecialtyMarquee } from './components/BoutiqueGraphics';
import { PRODUCTS, Product, ProductCategory } from './data/products';

function getProductFromHash(): Product | null {
  if (typeof window === 'undefined') return null;
  const hash = window.location.hash;
  if (!hash.startsWith('#product=')) return null;
  try {
    const id = decodeURIComponent(hash.slice('#product='.length));
    if (!/^[a-z0-9-]{1,80}$/.test(id)) return null;
    return PRODUCTS.find((item) => item.id === id) ?? null;
  } catch {
    return null;
  }
}

export function App() {
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(() =>
    getProductFromHash()
  );
  const [customOrderCategory, setCustomOrderCategory] =
    useState<ProductCategory>('Customised Gifts');

  useEffect(() => {
    const handleHashChange = () => {
      setSelectedProduct(getProductFromHash());
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const openProductDetail = (product: Product) => {
    setSelectedProduct(product);
    window.history.replaceState(null, '', `#product=${encodeURIComponent(product.id)}`);
  };

  const closeProductDetail = () => {
    setSelectedProduct(null);
    if (window.location.hash.startsWith('#product=')) {
      window.history.replaceState(null, '', window.location.pathname + window.location.search);
    }
  };

  const navigateToCatalogueCategory = (category: ProductCategory) => {
    setActiveCategory(category);
    setSearchQuery('');
    const el = document.getElementById('catalogue');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const navigateToCustomOrder = (category: ProductCategory) => {
    setCustomOrderCategory(category);
    const el = document.getElementById('custom-orders');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FFF9F5] text-[#3B2328]">
      <AnnouncementBar />
      <Navbar />

      <main className="flex-1">
        <HeroSection />
        <SpecialtyMarquee />
        <CollectionsSection onExploreCollection={navigateToCatalogueCategory} />
        <ChainSectionDivider label="Signature Selection" />
        <BestSellersSection onSelectProduct={openProductDetail} />
        <ProductCatalogue
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          onSelectProduct={openProductDetail}
        />
        <AboutSection />
        <ChainSectionDivider label="Handcrafted Moments" />
        <GallerySection onSelectProduct={openProductDetail} />
        <CustomOrderSection preselectedCategory={customOrderCategory} />
      </main>

      <Footer onSelectCategory={navigateToCatalogueCategory} />

      <ProductDetailModal
        product={selectedProduct}
        onClose={closeProductDetail}
        onStartCustomOrder={navigateToCustomOrder}
      />
    </div>
  );
}

export default App;
