import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import App, { SsrRouteComponents } from './App';
import { CollectionPage } from './components/CollectionPage';
import { ResinArtPondicherryPage } from './components/ResinArtPondicherryPage';
import { CustomisedGiftsPondicherryPage } from './components/CustomisedGiftsPondicherryPage';
import { ProductPage } from './components/ProductPage';
import { NotFoundPage } from './components/NotFoundPage';
import { ProductDetailModal } from './components/ProductDetailModal';
import { BRAND_CONFIG } from './config/brand';
import { COLLECTIONS, PRODUCTS, getCollectionPath, getProductPath } from './data/products';
import { getRouteSeo, renderSeoHeadTags } from './seo/metadata';

const ssrComponents: SsrRouteComponents = {
  CollectionPage,
  ResinArtPondicherryPage,
  CustomisedGiftsPondicherryPage,
  ProductPage,
  NotFoundPage,
  ProductDetailModal,
};

export interface SitemapEntry {
  loc: string;
  changefreq: 'weekly' | 'monthly';
  priority: string;
}

export const SITEMAP_ENTRIES: SitemapEntry[] = [
  {
    loc: `${BRAND_CONFIG.siteUrl}/`,
    changefreq: 'weekly',
    priority: '1.0',
  },
  {
    loc: `${BRAND_CONFIG.siteUrl}/resin-art-pondicherry`,
    changefreq: 'weekly',
    priority: '0.9',
  },
  {
    loc: `${BRAND_CONFIG.siteUrl}/customised-gifts-pondicherry`,
    changefreq: 'weekly',
    priority: '0.9',
  },
  ...COLLECTIONS.map((collection) => ({
    loc: `${BRAND_CONFIG.siteUrl}${getCollectionPath(collection.id)}`,
    changefreq: 'weekly' as const,
    priority: '0.8',
  })),
  ...PRODUCTS.map((product) => ({
    loc: `${BRAND_CONFIG.siteUrl}${getProductPath(product.id)}`,
    changefreq: 'monthly' as const,
    priority: '0.7',
  })),
];

export const PRERENDER_PATHS: string[] = [
  '/',
  '/resin-art-pondicherry',
  '/customised-gifts-pondicherry',
  ...COLLECTIONS.map((collection) => getCollectionPath(collection.id)),
  ...PRODUCTS.map((product) => getProductPath(product.id)),
  '/404',
];

export function renderRoute(pathname: string): {
  appHtml: string;
  headTags: string;
  seo: ReturnType<typeof getRouteSeo>;
} {
  const seo = getRouteSeo(pathname);
  const appHtml = renderToString(
    <StrictMode>
      <App initialPath={pathname} ssrComponents={ssrComponents} />
    </StrictMode>
  );
  const headTags = renderSeoHeadTags(seo);
  return { appHtml, headTags, seo };
}
