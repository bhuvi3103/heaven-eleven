import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import './index.css';
import App, { SsrRouteComponents } from './App';
import { normalizePathname, resolveRoute } from './seo/metadata';

async function preloadInitialRouteComponents(): Promise<SsrRouteComponents | undefined> {
  const route = resolveRoute(normalizePathname(window.location.pathname));
  const components: SsrRouteComponents = {};
  let hasLoaded = false;

  if (route.type === 'collection') {
    const mod = await import('./components/CollectionPage');
    components.CollectionPage = mod.CollectionPage;
    hasLoaded = true;
  } else if (route.type === 'resin-art-pondicherry') {
    const mod = await import('./components/ResinArtPondicherryPage');
    components.ResinArtPondicherryPage = mod.ResinArtPondicherryPage;
    hasLoaded = true;
  } else if (route.type === 'customised-gifts-pondicherry') {
    const mod = await import('./components/CustomisedGiftsPondicherryPage');
    components.CustomisedGiftsPondicherryPage = mod.CustomisedGiftsPondicherryPage;
    hasLoaded = true;
  } else if (route.type === 'product') {
    const mod = await import('./components/ProductPage');
    components.ProductPage = mod.ProductPage;
    hasLoaded = true;
  } else if (route.type === 'not-found') {
    const mod = await import('./components/NotFoundPage');
    components.NotFoundPage = mod.NotFoundPage;
    hasLoaded = true;
  }

  if (window.location.hash.startsWith('#product=')) {
    const mod = await import('./components/ProductDetailModal');
    components.ProductDetailModal = mod.ProductDetailModal;
    hasLoaded = true;
  }

  return hasLoaded ? components : undefined;
}

async function mountApp() {
  const rootEl = document.getElementById('root')!;
  const ssrChild = rootEl.firstElementChild;
  const ssrPath = ssrChild?.getAttribute('data-ssr-path');
  const currentPath = normalizePathname(window.location.pathname);
  const canHydrate = Boolean(ssrChild && ssrPath === currentPath);
  const ssrComponents = canHydrate ? await preloadInitialRouteComponents() : undefined;

  const app = (
    <StrictMode>
      <App ssrComponents={ssrComponents} />
    </StrictMode>
  );

  if (canHydrate) {
    hydrateRoot(rootEl, app);
  } else {
    createRoot(rootEl).render(app);
  }
}

void mountApp();
