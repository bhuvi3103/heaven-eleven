import { ComponentType, Suspense, lazy, useCallback, useEffect, useState } from 'react';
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
import { ChainSectionDivider, SpecialtyMarquee } from './components/BoutiqueGraphics';
import type { CollectionPage as CollectionPageComponent } from './components/CollectionPage';
import type { ResinArtPondicherryPage as ResinArtPondicherryPageComponent } from './components/ResinArtPondicherryPage';
import type { CustomisedGiftsPondicherryPage as CustomisedGiftsPondicherryPageComponent } from './components/CustomisedGiftsPondicherryPage';
import type { ProductPage as ProductPageComponent } from './components/ProductPage';
import type { NotFoundPage as NotFoundPageComponent } from './components/NotFoundPage';
import type { ProductDetailModal as ProductDetailModalComponent } from './components/ProductDetailModal';
import { PRODUCTS, Product, ProductCategory, getCollectionPath } from './data/products';
import { applyClientSeo, normalizePathname, resolveRoute } from './seo/metadata';
import { CHRISTMAS_EXPERIENCE_ENABLED } from './components/christmas/christmasConfig';
import { setChristmasPromoClientReady } from './config/brand';

const LazyChristmasExperience = lazy(() =>
  import('./components/christmas/ChristmasExperience').then((m) => ({
    default: m.ChristmasExperience,
  }))
);

const LazyCollectionPage = lazy(() =>
  import('./components/CollectionPage').then((m) => ({ default: m.CollectionPage }))
);
const LazyResinArtPondicherryPage = lazy(() =>
  import('./components/ResinArtPondicherryPage').then((m) => ({
    default: m.ResinArtPondicherryPage,
  }))
);
const LazyCustomisedGiftsPondicherryPage = lazy(() =>
  import('./components/CustomisedGiftsPondicherryPage').then((m) => ({
    default: m.CustomisedGiftsPondicherryPage,
  }))
);
const LazyProductPage = lazy(() =>
  import('./components/ProductPage').then((m) => ({ default: m.ProductPage }))
);
const LazyNotFoundPage = lazy(() =>
  import('./components/NotFoundPage').then((m) => ({ default: m.NotFoundPage }))
);
const LazyProductDetailModal = lazy(() =>
  import('./components/ProductDetailModal').then((m) => ({ default: m.ProductDetailModal }))
);

export interface SsrRouteComponents {
  CollectionPage?: typeof CollectionPageComponent;
  ResinArtPondicherryPage?: typeof ResinArtPondicherryPageComponent;
  CustomisedGiftsPondicherryPage?: typeof CustomisedGiftsPondicherryPageComponent;
  ProductPage?: typeof ProductPageComponent;
  NotFoundPage?: typeof NotFoundPageComponent;
  ProductDetailModal?: typeof ProductDetailModalComponent;
}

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
  ssrComponents?: SsrRouteComponents;
}

export function App({ initialPath, ssrComponents }: AppProps) {
  const CollectionView = (ssrComponents?.CollectionPage ?? LazyCollectionPage) as ComponentType<
    Parameters<typeof CollectionPageComponent>[0]
  >;
  const ResinLandingView = (ssrComponents?.ResinArtPondicherryPage ??
    LazyResinArtPondicherryPage) as ComponentType<
    Parameters<typeof ResinArtPondicherryPageComponent>[0]
  >;
  const CustomGiftsLandingView = (ssrComponents?.CustomisedGiftsPondicherryPage ??
    LazyCustomisedGiftsPondicherryPage) as ComponentType<
    Parameters<typeof CustomisedGiftsPondicherryPageComponent>[0]
  >;
  const ProductView = (ssrComponents?.ProductPage ?? LazyProductPage) as ComponentType<
    Parameters<typeof ProductPageComponent>[0]
  >;
  const NotFoundView = (ssrComponents?.NotFoundPage ?? LazyNotFoundPage) as ComponentType<
    Parameters<typeof NotFoundPageComponent>[0]
  >;
  const ModalView = (ssrComponents?.ProductDetailModal ?? LazyProductDetailModal) as ComponentType<
    Parameters<typeof ProductDetailModalComponent>[0]
  >;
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
  const [clientMounted, setClientMounted] = useState(false);
  const [promoRefreshTick, setPromoRefreshTick] = useState(0);

  const route = resolveRoute(currentPath);

  useEffect(() => {
    setChristmasPromoClientReady(true);
    setClientMounted(true);
    setPromoRefreshTick((tick) => tick + 1);
  }, []);

  const handleChristmasPromoUnlocked = useCallback(() => {
    setChristmasPromoClientReady(true);
    setPromoRefreshTick((tick) => tick + 1);
  }, []);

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
    <div
      className="min-h-screen flex flex-col bg-[#FFF9F5] text-[#3B2328]"
      data-ssr-path={route.pathname}
      data-promo-tick={promoRefreshTick}
    >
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
          <Suspense fallback={<div className="min-h-[60vh] bg-[#FFF9F5]" />}>
            <CollectionView
              collection={route.collection}
              onNavigate={navigate}
              onSelectProduct={openProductDetail}
            />
          </Suspense>
        )}

        {route.type === 'resin-art-pondicherry' && (
          <Suspense fallback={<div className="min-h-[60vh] bg-[#FFF9F5]" />}>
            <ResinLandingView
              onNavigate={navigate}
              onSelectProduct={openProductDetail}
            />
          </Suspense>
        )}

        {route.type === 'customised-gifts-pondicherry' && (
          <Suspense fallback={<div className="min-h-[60vh] bg-[#FFF9F5]" />}>
            <CustomGiftsLandingView
              onNavigate={navigate}
              onSelectProduct={openProductDetail}
            />
          </Suspense>
        )}

        {route.type === 'product' && (
          <Suspense fallback={<div className="min-h-[60vh] bg-[#FFF9F5]" />}>
            <ProductView
              product={route.product}
              collection={route.collection}
              onNavigate={navigate}
              onSelectProduct={openProductDetail}
            />
          </Suspense>
        )}

        {route.type === 'not-found' && (
          <Suspense fallback={<div className="min-h-[40vh] bg-[#FFF9F5]" />}>
            <NotFoundView onNavigate={navigate} />
          </Suspense>
        )}
      </main>

      <Footer
        onSelectCategory={navigateToCatalogueCategory}
        onNavigate={navigate}
      />

      {selectedProduct && (
        <Suspense fallback={null}>
          <ModalView
            product={selectedProduct}
            onClose={closeProductDetail}
            onStartCustomOrder={navigateToCustomOrder}
          />
        </Suspense>
      )}

      {CHRISTMAS_EXPERIENCE_ENABLED && clientMounted && (
        <Suspense fallback={null}>
          <LazyChristmasExperience
            onPromoUnlocked={handleChristmasPromoUnlocked}
            activeProductContext={
              selectedProduct
                ? { productName: selectedProduct.name, category: selectedProduct.category }
                : route.type === 'product'
                  ? { productName: route.product.name, category: route.product.category }
                  : undefined
            }
          />
        </Suspense>
      )}
    </div>
  );
}

export default App;
