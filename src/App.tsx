import { useCallback, useEffect, useState } from 'react';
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
import { CollectionPage } from './components/CollectionPage';
import { ResinArtPondicherryPage } from './components/ResinArtPondicherryPage';
import { CustomisedGiftsPondicherryPage } from './components/CustomisedGiftsPondicherryPage';
import { ProductPage } from './components/ProductPage';
import { NotFoundPage } from './components/NotFoundPage';
import { PRODUCTS, Product, ProductCategory, getCollectionPath } from './data/products';
import { applyClientSeo, normalizePathname, resolveRoute } from './seo/metadata';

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

interface AppProps {
  initialPath?: string;
}

export function App({ initialPath }: AppProps) {
  const [currentPath, setCurrentPath] = useState<string>(() => {
    if (initialPath !== undefined) return normalizePathname(initialPath);
    if (typeof window !== 'undefined') return normalizePathname(window.location.pathname);
    return '/';
  });
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(() =>
    getProductFromHash()
  );
  const [customOrderCategory, setCustomOrderCategory] =
    useState<ProductCategory>('Customised Gifts');

  const route = resolveRoute(currentPath);

  useEffect(() => {
    applyClientSeo(currentPath);
  }, [currentPath]);

  useEffect(() => {
    const handleHashChange = () => {
      setSelectedProduct(getProductFromHash());
    };
    const handlePopState = () => {
      setCurrentPath(normalizePathname(window.location.pathname));
      setSelectedProduct(getProductFromHash());
    };
    window.addEventListener('hashchange', handleHashChange);
    window.addEventListener('popstate', handlePopState);
    return () => {
      window.removeEventListener('hashchange', handleHashChange);
      window.removeEventListener('popstate', handlePopState);
    };
  }, []);

  const navigate = useCallback((target: string) => {
    const [rawPath, hashPart] = target.split('#');
    const nextPath = normalizePathname(rawPath || '/');
    const fullUrl = hashPart ? `${nextPath}#${hashPart}` : nextPath;

    setSelectedProduct(null);

    if (typeof window !== 'undefined') {
      const currentFull = `${normalizePathname(window.location.pathname)}${window.location.hash}`;
      if (currentFull !== fullUrl) {
        window.history.pushState(null, '', fullUrl);
      }
      setCurrentPath(nextPath);

      if (hashPart) {
        window.setTimeout(() => {
          const el = document.getElementById(hashPart);
          if (el) {
            el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        }, 40);
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    } else {
      setCurrentPath(nextPath);
    }
  }, []);

  const openProductDetail = (product: Product) => {
    setSelectedProduct(product);
    if (typeof window !== 'undefined') {
      window.history.replaceState(null, '', `#product=${encodeURIComponent(product.id)}`);
    }
  };

  const closeProductDetail = () => {
    setSelectedProduct(null);
    if (typeof window !== 'undefined' && window.location.hash.startsWith('#product=')) {
      window.history.replaceState(null, '', window.location.pathname + window.location.search);
    }
  };

  const navigateToCatalogueCategory = (category: ProductCategory) => {
    if (route.type !== 'home') {
      navigate(getCollectionPath(category));
      return;
    }
    setActiveCategory(category);
    setSearchQuery('');
    const el = document.getElementById('catalogue');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const navigateToCustomOrder = (category: ProductCategory) => {
    setCustomOrderCategory(category);
    if (route.type !== 'home') {
      navigate('/#custom-orders');
      return;
    }
    const el = document.getElementById('custom-orders');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FFF9F5] text-[#3B2328]">
      <AnnouncementBar />
      <Navbar onNavigate={navigate} />

      <main className="flex-1">
        {route.type === 'home' && (
          <>
            <HeroSection />
            <SpecialtyMarquee />
            <CollectionsSection
              onExploreCollection={navigateToCatalogueCategory}
              onNavigate={navigate}
            />
            <ChainSectionDivider label="Signature Selection" />
            <BestSellersSection
              onSelectProduct={openProductDetail}
              onNavigate={navigate}
            />
            <ProductCatalogue
              activeCategory={activeCategory}
              onCategoryChange={setActiveCategory}
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
              onSelectProduct={openProductDetail}
              onNavigate={navigate}
            />
            <AboutSection />
            <ChainSectionDivider label="Handcrafted Moments" />
            <GallerySection
              onSelectProduct={openProductDetail}
              onNavigate={navigate}
            />
            <CustomOrderSection preselectedCategory={customOrderCategory} />
          </>
        )}

        {route.type === 'collection' && (
          <CollectionPage
            collection={route.collection}
            onNavigate={navigate}
            onSelectProduct={openProductDetail}
          />
        )}

        {route.type === 'resin-art-pondicherry' && (
          <ResinArtPondicherryPage
            onNavigate={navigate}
            onSelectProduct={openProductDetail}
          />
        )}

        {route.type === 'customised-gifts-pondicherry' && (
          <CustomisedGiftsPondicherryPage
            onNavigate={navigate}
            onSelectProduct={openProductDetail}
          />
        )}

        {route.type === 'product' && (
          <ProductPage
            product={route.product}
            collection={route.collection}
            onNavigate={navigate}
            onSelectProduct={openProductDetail}
          />
        )}

        {route.type === 'not-found' && <NotFoundPage onNavigate={navigate} />}
      </main>

      <Footer
        onSelectCategory={navigateToCatalogueCategory}
        onNavigate={navigate}
      />

      <ProductDetailModal
        product={selectedProduct}
        onClose={closeProductDetail}
        onStartCustomOrder={navigateToCustomOrder}
      />
    </div>
  );
}

export default App;
