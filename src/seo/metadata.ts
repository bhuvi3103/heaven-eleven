import { BRAND_CONFIG } from '../config/brand';
import {
  COLLECTIONS,
  CollectionInfo,
  PRODUCTS,
  Product,
  RESIN_COLLECTION_CATEGORIES,
  getCollectionByCategory,
  getCollectionBySlug,
  getCollectionPath,
  getProductById,
  getProductPath,
  getWebpPath,
} from '../data/products';
import { IMAGE_MANIFEST } from '../data/imageManifest';

export type ResolvedRoute =
  | { type: 'home'; pathname: '/' }
  | { type: 'resin-art-pondicherry'; pathname: '/resin-art-pondicherry' }
  | { type: 'customised-gifts-pondicherry'; pathname: '/customised-gifts-pondicherry' }
  | { type: 'collection'; pathname: string; collection: CollectionInfo }
  | { type: 'product'; pathname: string; product: Product; collection: CollectionInfo }
  | { type: 'not-found'; pathname: string };

export interface RouteSeoData {
  title: string;
  description: string;
  canonicalUrl: string | null;
  robots: string;
  ogType: 'website' | 'product';
  ogImage: string;
  ogImageAlt: string;
  jsonLd: Record<string, unknown>[];
}

export function normalizePathname(pathname: string): string {
  const clean = pathname.split('?')[0].split('#')[0] || '/';
  if (clean === '/' || clean === '/index.html') return '/';
  return clean.replace(/\/+$/, '') || '/';
}

export function resolveRoute(pathname: string): ResolvedRoute {
  const normalized = normalizePathname(pathname);

  if (normalized === '/') {
    return { type: 'home', pathname: '/' };
  }

  if (normalized === '/resin-art-pondicherry') {
    return {
      type: 'resin-art-pondicherry',
      pathname: '/resin-art-pondicherry',
    };
  }

  if (normalized === '/customised-gifts-pondicherry') {
    return {
      type: 'customised-gifts-pondicherry',
      pathname: '/customised-gifts-pondicherry',
    };
  }

  const customCollection = COLLECTIONS.find((collection) => collection.path === normalized);
  if (customCollection) {
    return {
      type: 'collection',
      pathname: getCollectionPath(customCollection.id),
      collection: customCollection,
    };
  }

  if (normalized.startsWith('/collections/')) {
    const slug = normalized.slice('/collections/'.length);
    const collection = getCollectionBySlug(slug);
    if (collection && !collection.path) {
      return {
        type: 'collection',
        pathname: `/collections/${collection.slug}`,
        collection,
      };
    }
  }

  if (normalized.startsWith('/products/')) {
    const id = normalized.slice('/products/'.length);
    const product = getProductById(id);
    if (product) {
      const collection = getCollectionByCategory(product.category) ?? COLLECTIONS[0];
      return {
        type: 'product',
        pathname: getProductPath(product.id),
        product,
        collection,
      };
    }
  }

  return { type: 'not-found', pathname: normalized };
}

function buildOrganizationSchema(): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'OnlineStore',
    name: BRAND_CONFIG.name,
    url: `${BRAND_CONFIG.siteUrl}/`,
    logo: `${BRAND_CONFIG.siteUrl}${BRAND_CONFIG.logoPath}`,
    description: BRAND_CONFIG.seoDescription,
    founder: {
      '@type': 'Person',
      name: 'Janani',
    },
    sameAs: [BRAND_CONFIG.instagramUrl],
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: BRAND_CONFIG.whatsappDisplay,
      contactType: 'customer service',
    },
  };
}

function buildWebSiteSchema(): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: BRAND_CONFIG.name,
    url: `${BRAND_CONFIG.siteUrl}/`,
    inLanguage: 'en',
    description: BRAND_CONFIG.seoDescription,
  };
}

export function getRouteSeo(pathname: string): RouteSeoData {
  const route = resolveRoute(pathname);
  const indexRobots = 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1';

  if (route.type === 'home') {
    const homeUrl = `${BRAND_CONFIG.siteUrl}/`;
    const itemListSchema: Record<string, unknown> = {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name: 'Heaven Eleven Signature Collections',
      numberOfItems: COLLECTIONS.length,
      itemListElement: COLLECTIONS.map((collection, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: collection.name,
        url: `${BRAND_CONFIG.siteUrl}${getCollectionPath(collection.id)}`,
      })),
    };

    return {
      title: BRAND_CONFIG.seoTitle,
      description: BRAND_CONFIG.seoDescription,
      canonicalUrl: homeUrl,
      robots: indexRobots,
      ogType: 'website',
      ogImage: `${BRAND_CONFIG.siteUrl}${BRAND_CONFIG.logoPath}`,
      ogImageAlt: 'Heaven Eleven official emblem for customised gifts, resin art and bouquets',
      jsonLd: [buildOrganizationSchema(), buildWebSiteSchema(), itemListSchema],
    };
  }

  if (route.type === 'resin-art-pondicherry') {
    const pageUrl = `${BRAND_CONFIG.siteUrl}/resin-art-pondicherry`;
    const resinProducts = PRODUCTS.filter((product) =>
      RESIN_COLLECTION_CATEGORIES.includes(product.category)
    );

    const breadcrumbSchema: Record<string, unknown> = {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Home',
          item: `${BRAND_CONFIG.siteUrl}/`,
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'Resin Art in Pondicherry',
          item: pageUrl,
        },
      ],
    };

    const pageSchema: Record<string, unknown> = {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: 'Customised Resin Art & Gifts in Pondicherry',
      description:
        'Explore customised resin art, handmade resin jewellery, bracelets, earrings, chains, keychains and frames from Heaven Eleven in Pondicherry.',
      url: pageUrl,
      isPartOf: {
        '@type': 'WebSite',
        name: BRAND_CONFIG.name,
        url: `${BRAND_CONFIG.siteUrl}/`,
      },
      mainEntity: {
        '@type': 'ItemList',
        numberOfItems: resinProducts.length,
        itemListElement: resinProducts.map((product, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          name: product.name,
          url: `${BRAND_CONFIG.siteUrl}${getProductPath(product.id)}`,
        })),
      },
    };

    return {
      title: 'Resin Art & Handmade Resin Jewellery in Pondicherry | Heaven Eleven',
      description:
        'Explore customised resin art, resin bracelets, resin earrings, resin keychains, pressed-floral chains and photo frames in Pondicherry at Heaven Eleven.',
      canonicalUrl: pageUrl,
      robots: indexRobots,
      ogType: 'website',
      ogImage: `${BRAND_CONFIG.siteUrl}/images/ocean-wave-resin-plaque.jpg`,
      ogImageAlt: 'Ocean wave and seashell resin art by Heaven Eleven',
      jsonLd: [buildOrganizationSchema(), breadcrumbSchema, pageSchema],
    };
  }

  if (route.type === 'customised-gifts-pondicherry') {
    const pageUrl = `${BRAND_CONFIG.siteUrl}/customised-gifts-pondicherry`;

    const breadcrumbSchema: Record<string, unknown> = {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Home',
          item: `${BRAND_CONFIG.siteUrl}/`,
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'Customised Gifts in Pondicherry',
          item: pageUrl,
        },
      ],
    };

    const pageSchema: Record<string, unknown> = {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: 'Customised Gifts in Pondicherry | Heaven Eleven',
      description:
        'Explore personalised gifts in Pondicherry, from resin keepsakes and photo frames to handmade and chocolate bouquets. Browse online and enquire via WhatsApp.',
      url: pageUrl,
      isPartOf: {
        '@type': 'WebSite',
        name: BRAND_CONFIG.name,
        url: `${BRAND_CONFIG.siteUrl}/`,
      },
      mainEntity: {
        '@type': 'ItemList',
        numberOfItems: PRODUCTS.length,
        itemListElement: PRODUCTS.map((product, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          name: product.name,
          url: `${BRAND_CONFIG.siteUrl}${getProductPath(product.id)}`,
        })),
      },
    };

    return {
      title: 'Customised Gifts in Pondicherry | Heaven Eleven',
      description:
        'Explore personalised gifts in Pondicherry, from resin keepsakes and photo frames to handmade and chocolate bouquets. Browse online and enquire via WhatsApp.',
      canonicalUrl: pageUrl,
      robots: indexRobots,
      ogType: 'website',
      ogImage: `${BRAND_CONFIG.siteUrl}/images/couple-keepsake-resin-plaque.jpg`,
      ogImageAlt: 'Personalised couple photo and floral resin keepsake by Heaven Eleven',
      jsonLd: [buildOrganizationSchema(), breadcrumbSchema, pageSchema],
    };
  }

  if (route.type === 'collection') {
    const { collection } = route;
    const collectionUrl = `${BRAND_CONFIG.siteUrl}${getCollectionPath(collection.id)}`;
    const productsInCollection =
      collection.id === 'Resin Art'
        ? PRODUCTS.filter((p) => RESIN_COLLECTION_CATEGORIES.includes(p.category))
        : PRODUCTS.filter((p) => p.category === collection.id);

    const breadcrumbSchema: Record<string, unknown> = {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Home',
          item: `${BRAND_CONFIG.siteUrl}/`,
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: collection.name,
          item: collectionUrl,
        },
      ],
    };

    const collectionSchema: Record<string, unknown> = {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: `${collection.name} | ${BRAND_CONFIG.name}`,
      description: collection.seoDescription,
      url: collectionUrl,
      isPartOf: {
        '@type': 'WebSite',
        name: BRAND_CONFIG.name,
        url: `${BRAND_CONFIG.siteUrl}/`,
      },
      mainEntity: {
        '@type': 'ItemList',
        numberOfItems: productsInCollection.length,
        itemListElement: productsInCollection.map((product, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          name: product.name,
          url: `${BRAND_CONFIG.siteUrl}${getProductPath(product.id)}`,
        })),
      },
    };

    return {
      title: collection.seoTitle,
      description: collection.seoDescription,
      canonicalUrl: collectionUrl,
      robots: indexRobots,
      ogType: 'website',
      ogImage: `${BRAND_CONFIG.siteUrl}${collection.coverImage}`,
      ogImageAlt: collection.coverAlt,
      jsonLd: [buildOrganizationSchema(), breadcrumbSchema, collectionSchema],
    };
  }

  if (route.type === 'product') {
    const { product, collection } = route;
    const productUrl = `${BRAND_CONFIG.siteUrl}${getProductPath(product.id)}`;
    const collectionUrl = `${BRAND_CONFIG.siteUrl}${getCollectionPath(collection.id)}`;

    const breadcrumbSchema: Record<string, unknown> = {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Home',
          item: `${BRAND_CONFIG.siteUrl}/`,
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: collection.name,
          item: collectionUrl,
        },
        {
          '@type': 'ListItem',
          position: 3,
          name: product.name,
          item: productUrl,
        },
      ],
    };

    const productSchema: Record<string, unknown> = {
      '@context': 'https://schema.org',
      '@type': 'Product',
      name: product.name,
      description: product.fullDescription,
      image: [`${BRAND_CONFIG.siteUrl}${product.image}`],
      category: product.category,
      sku: product.id,
      url: productUrl,
      brand: {
        '@type': 'Brand',
        name: BRAND_CONFIG.name,
      },
    };


    const productMetaDescriptions: Record<string, string> = {
      'couple-photo-floral-resin-plaque':
        'Personalised couple photo resin plaque with preserved flowers and gold leaf. A romantic anniversary gift from Heaven Eleven, Pondicherry.',
      'ferrero-rocher-chocolate-bouquet':
        'Ferrero Rocher chocolate bouquet with pastel florals and satin ribbon. A luxury birthday or celebration gift from Heaven Eleven.',
      'dairy-milk-floral-chocolate-bouquet':
        'Dairy Milk chocolate bouquet with lavender wrapping and crafted roses. A sweet birthday gift from Heaven Eleven, Pondicherry.',
      'pressed-floral-oval-resin-chain':
        'Pressed flower resin necklace with blush petals and gold flakes. Discover this elegant floral pendant from Heaven Eleven.',
      'pressed-floral-triangle-resin-pendant':
        'Pressed flower resin pendant necklace in a gold-toned geometric design. A delicate floral jewellery gift from Heaven Eleven.',
      'custom-alphabet-floral-resin-keychains':
        'Personalised alphabet resin keychains with pressed flowers and gold foil. Unique initial gifts and return gifts from Heaven Eleven.',
      'preserved-floral-resin-photo-frame':
        'Floral resin photo frame with preserved blush roses, white flowers and gold leaf. A beautiful keepsake gift from Heaven Eleven.',
      'polaroid-floral-keepsake-bouquet':
        'Personalised Polaroid bouquet with blush roses and pampas accents. Preserve special memories with Heaven Eleven floral gifts.',
      'ocean-wave-seashell-resin-art':
        'Ocean wave resin art with real seashells, pearls and textured sand. Coastal-inspired home decor from Heaven Eleven, Pondicherry.',
      'purple-bunny-pipe-cleaner-bouquet':
        'Handmade purple bunny pipe cleaner flower bouquet with lavender tulips, white daisies and pastel lilac wrap from Heaven Eleven, Pondicherry.',
      'pastel-pipe-cleaner-flower-accessories':
        'Pastel handmade pipe cleaner flower bud accessories with pearl accents and beaded loops. Discover floral gifts at Heaven Eleven, Pondicherry.',
      'pink-pipe-cleaner-flower-bouquet':
        'Handmade pink pipe cleaner flower bouquet with a pink lily, white daisies and pastel pink wrap from Heaven Eleven, Pondicherry.',
      'pressed-daisy-gold-filigree-resin-earrings':
        'Circular antique-gold filigree resin earrings with pressed daisies, florals, gold flakes and pearl drops from Heaven Eleven in Pondicherry.',
      'crimson-rose-silver-filigree-resin-earrings':
        'Oxidised silver filigree resin earrings preserving deep crimson rose petals and gold flakes with silver bead drops at Heaven Eleven, Pondicherry.',
      'peach-shimmer-daisy-resin-earrings':
        'Peach shimmer daisy resin earrings in oxidised silver filigree with blush teardrop beads. Handmade resin jewellery in Pondicherry by Heaven Eleven.',
      'botanical-curved-bar-resin-bracelets':
        'Curved metallic bar resin bracelets in gold and silver tones with black-backed pressed floral bezels. Handmade resin bracelets in Pondicherry.',
      'pressed-floral-gold-chain-resin-bracelets':
        'Delicate gold-chain resin charm bracelets with blue pressed flowers, smoky swirl and crescent moon gold-flake charms from Heaven Eleven, Pondicherry.',
      'pipe-cleaner-bow-keychains':
        'Handmade fuzzy pipe cleaner bow keychains with pearl centres and silver keyrings in purple, blue, pink and red from Heaven Eleven, Pondicherry.',
      'pipe-cleaner-cherry-keychains':
        'Handmade pipe cleaner cherry keychains with green leaf bows and pearl accents in five shades from Heaven Eleven, Pondicherry.',
    };

    return {
      title: `${product.name} | ${BRAND_CONFIG.name}`,
      description: productMetaDescriptions[product.id] ?? product.shortDescription,
      canonicalUrl: productUrl,
      robots: indexRobots,
      ogType: 'product',
      ogImage: `${BRAND_CONFIG.siteUrl}${product.image}`,
      ogImageAlt: product.imageAlt,
      jsonLd: [buildOrganizationSchema(), breadcrumbSchema, productSchema],
    };
  }

  return {
    title: `Page Not Found | ${BRAND_CONFIG.name}`,
    description: `The requested page could not be found on ${BRAND_CONFIG.name}.`,
    canonicalUrl: null,
    robots: 'noindex, nofollow',
    ogType: 'website',
    ogImage: `${BRAND_CONFIG.siteUrl}${BRAND_CONFIG.logoPath}`,
    ogImageAlt: 'Heaven Eleven official emblem',
    jsonLd: [],
  };
}

function escapeHtmlAttr(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function escapeJsonLd(obj: Record<string, unknown>): string {
  return JSON.stringify(obj).replace(/</g, '\\u003c');
}

/**
 * Generates head meta, canonical, Open Graph, Twitter Card, and JSON-LD HTML tags for SSR/prerender.
 */
export function renderSeoHeadTags(seo: RouteSeoData): string {
  const tags: string[] = [
    `<title>${escapeHtmlAttr(seo.title)}</title>`,
    `<meta name="description" content="${escapeHtmlAttr(seo.description)}" />`,
    `<meta name="robots" content="${escapeHtmlAttr(seo.robots)}" />`,
  ];

  if (seo.canonicalUrl) {
    tags.push(`<link rel="canonical" href="${escapeHtmlAttr(seo.canonicalUrl)}" />`);
    tags.push(`<meta property="og:url" content="${escapeHtmlAttr(seo.canonicalUrl)}" />`);
  }

  tags.push(
    `<meta property="og:site_name" content="${escapeHtmlAttr(BRAND_CONFIG.name)}" />`,
    `<meta property="og:locale" content="en_IN" />`,
    `<meta property="og:title" content="${escapeHtmlAttr(seo.title)}" />`,
    `<meta property="og:description" content="${escapeHtmlAttr(seo.description)}" />`,
    `<meta property="og:type" content="${seo.ogType}" />`,
    `<meta property="og:image" content="${escapeHtmlAttr(seo.ogImage)}" />`,
    `<meta property="og:image:alt" content="${escapeHtmlAttr(seo.ogImageAlt)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${escapeHtmlAttr(seo.title)}" />`,
    `<meta name="twitter:description" content="${escapeHtmlAttr(seo.description)}" />`,
    `<meta name="twitter:image" content="${escapeHtmlAttr(seo.ogImage)}" />`,
    `<meta name="twitter:image:alt" content="${escapeHtmlAttr(seo.ogImageAlt)}" />`
  );

  if (seo.canonicalUrl === `${BRAND_CONFIG.siteUrl}/`) {
    tags.push(
      `<link rel="preload" as="image" type="image/webp" imagesrcset="/images/couple-keepsake-resin-plaque-320w.webp 320w, /images/couple-keepsake-resin-plaque-480w.webp 480w, /images/couple-keepsake-resin-plaque.webp 558w" imagesizes="(max-width: 640px) 44vw, 280px" fetchpriority="high" />`
    );
  } else if (seo.ogType === 'product' && seo.canonicalUrl) {
    const productPath = seo.ogImage.replace(BRAND_CONFIG.siteUrl, '');
    const webpPath = getWebpPath(productPath);
    const meta = IMAGE_MANIFEST[productPath];
    if (meta && webpPath !== productPath) {
      const srcset = meta.widths
        .map((w) =>
          w === meta.width
            ? `${webpPath} ${w}w`
            : `${webpPath.replace(/\.webp$/i, `-${w}w.webp`)} ${w}w`
        )
        .join(', ');
      tags.push(
        `<link rel="preload" as="image" type="image/webp" imagesrcset="${escapeHtmlAttr(srcset)}" imagesizes="(max-width: 640px) 92vw, 512px" fetchpriority="high" />`
      );
    }
  }

  for (const schema of seo.jsonLd) {
    tags.push(`<script type="application/ld+json" data-seo-ld="true">${escapeJsonLd(schema)}</script>`);
  }

  return tags.join('\n    ');
}

function upsertMeta(attrName: 'name' | 'property', attrValue: string, content: string) {
  let el = document.head.querySelector(`meta[${attrName}="${attrValue}"]`) as HTMLMetaElement | null;
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attrName, attrValue);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

/**
 * Synchronizes document head metadata and JSON-LD on client-side route transitions.
 */
export function applyClientSeo(pathname: string): void {
  if (typeof document === 'undefined') return;
  const seo = getRouteSeo(pathname);

  document.title = seo.title;
  upsertMeta('name', 'description', seo.description);
  upsertMeta('name', 'robots', seo.robots);
  upsertMeta('property', 'og:title', seo.title);
  upsertMeta('property', 'og:description', seo.description);
  upsertMeta('property', 'og:type', seo.ogType);
  upsertMeta('property', 'og:image', seo.ogImage);
  upsertMeta('property', 'og:image:alt', seo.ogImageAlt);
  upsertMeta('name', 'twitter:title', seo.title);
  upsertMeta('name', 'twitter:description', seo.description);
  upsertMeta('name', 'twitter:image', seo.ogImage);
  upsertMeta('name', 'twitter:image:alt', seo.ogImageAlt);

  let canonical = document.head.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
  if (seo.canonicalUrl) {
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = seo.canonicalUrl;
    upsertMeta('property', 'og:url', seo.canonicalUrl);
  } else {
    canonical?.remove();
    document.head.querySelector('meta[property="og:url"]')?.remove();
  }

  document.head.querySelectorAll('script[data-seo-ld="true"]').forEach((node) => node.remove());
  for (const schema of seo.jsonLd) {
    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.setAttribute('data-seo-ld', 'true');
    script.textContent = JSON.stringify(schema);
    document.head.appendChild(script);
  }
}
