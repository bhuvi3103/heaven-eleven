export type ProductCategory =
  | 'Resin Art'
  | 'Resin Chains'
  | 'Resin Keychains'
  | 'Resin Bracelets'
  | 'Resin Earrings'
  | 'Resin Frames'
  | 'Chocolate Bouquets'
  | 'Handmade Bouquets'
  | 'Pipe Cleaner Flowers'
  | 'Customised Gifts';

export const RESIN_COLLECTION_CATEGORIES: ProductCategory[] = [
  'Resin Art',
  'Resin Chains',
  'Resin Keychains',
  'Resin Bracelets',
  'Resin Earrings',
  'Resin Frames',
];

export interface CollectionInfo {
  id: ProductCategory;
  slug: string;
  /** Optional custom route path when the collection URL does not use `/collections/${slug}`. */
  path?: string;
  name: ProductCategory;
  subtitle: string;
  description: string;
  seoTitle: string;
  seoDescription: string;
  coverImage: string;
  coverAlt: string;
  imagePosition?: string;
  imageScaleClass?: string;
}

export interface Product {
  id: string;
  name: string;
  category: ProductCategory;
  tags?: string[];
  /**
   * Leave `undefined` if pricing varies by customisation or is quoted via WhatsApp.
   * Example when ready: '₹1,299'
   */
  price?: string;
  image: string;
  imageAlt: string;
  imagePosition?: string;
  imageScaleClass?: string;
  imageFitClass?: string;
  shortDescription: string;
  fullDescription: string;
  customisationDetails: string[];
  specifications: {
    label: string;
    value: string;
  }[];
  featured?: boolean;
}

export const COLLECTIONS: CollectionInfo[] = [
  {
    id: 'Resin Art',
    slug: 'resin-art',
    name: 'Resin Art',
    subtitle: 'Hand-Poured Keepsakes',
    description:
      'Ocean-wave plaques and coastal shell pieces poured by hand in luminous resin.',
    seoTitle: 'Resin Art | Heaven Eleven Handcrafted Resin Keepsakes',
    seoDescription:
      'Explore handcrafted Heaven Eleven resin art including ocean wave seashell plaques. Personalised and ordered via WhatsApp.',
    coverImage: '/images/ocean-wave-resin-plaque.jpg',
    coverAlt:
      'Round ocean-themed resin art plaque on wooden easel with cobalt waves, seashells, pearls, pebbles, and sand lettering',
  },
  {
    id: 'Resin Chains',
    slug: 'resin-chains',
    name: 'Resin Chains',
    subtitle: 'Wearable Botanicals',
    description:
      'Delicate gold-toned pendants and lockets preserving real pressed flowers and champagne gold flakes.',
    seoTitle: 'Resin Chains & Botanical Pendants | Heaven Eleven',
    seoDescription:
    'Discover Heaven Eleven pressed flower resin chains and gold-flake botanical pendant necklaces, available in ready stock. Enquire via WhatsApp.',
    coverImage: '/images/resin-chain-botanical.jpg',
    coverAlt: 'Heaven Eleven oval pressed floral resin chain pendant on velvet bust',
  },
  {
    id: 'Resin Keychains',
    slug: 'resin-keychains',
    name: 'Resin Keychains',
    subtitle: 'Initials & Floral Charms',
    description:
      'Custom alphabet initials and charm keychains filled with preserved blooms, shimmer, and gold hardware.',
    seoTitle: 'Resin Keychains in Pondicherry | Custom Initial & Floral Keychains – Heaven Eleven',
    seoDescription:
      'Shop personalised resin keychains in Pondicherry at Heaven Eleven with real pressed flowers, alphabet initials, and gold-leaf flakes. Customised and ordered via WhatsApp.',
    coverImage: '/images/resin-keychain-floral.jpg',
    coverAlt: 'Heaven Eleven custom pressed floral alphabet resin keychains',
  },
  {
    id: 'Resin Bracelets',
    slug: 'resin-bracelets',
    name: 'Resin Bracelets',
    subtitle: 'Delicate Wrist Keepsakes',
    description:
      'Handcrafted resin bracelets preserving real pressed flowers, gold-leaf flakes, and minimalist charm accents for everyday wear and gifting.',
    seoTitle: 'Resin Bracelets in Pondicherry | Handmade Resin Jewellery – Heaven Eleven',
    seoDescription:
      'Explore handmade resin bracelets in Pondicherry at Heaven Eleven, featuring pressed floral bezels and gold-flake resin charms. Enquire via WhatsApp.',
    coverImage: '/images/pressed-floral-gold-chain-resin-bracelets.jpg',
    coverAlt:
      'Five delicate gold-chain resin charm bracelets featuring sky-blue pressed flowers, smoky swirl, and crescent moon gold-flake charms',
  },
  {
    id: 'Resin Earrings',
    slug: 'resin-earrings',
    name: 'Resin Earrings',
    subtitle: 'Floral Statement Drops',
    description:
      'Circular filigree resin drop earrings preserving pressed daisies, crimson rose petals, and gold-leaf flakes with pearl and bead accents.',
    seoTitle: 'Resin Earrings in Pondicherry | Handmade Resin Jewellery – Heaven Eleven',
    seoDescription:
      'Shop handmade resin earrings in Pondicherry at Heaven Eleven, crafted with pressed daisies, rose petals, gold flakes, and pearl or bead drops. Enquire via WhatsApp.',
    coverImage: '/images/pressed-daisy-gold-filigree-resin-earrings.jpg',
    coverAlt:
      'Circular antique-gold filigree resin drop earrings with pressed white daisies, pink and orange blooms, gold flakes, and white pearl drops',
  },
  {
    id: 'Resin Frames',
    slug: 'resin-frames',
    name: 'Resin Frames',
    subtitle: 'Framed Memories',
    description:
      'Preserved floral photo frames and tabletop keepsakes designed to hold your dearest memories.',
    seoTitle: 'Resin Photo Frames & Tabletop Keepsakes | Heaven Eleven',
    seoDescription:
      'Explore Heaven Eleven preserved floral resin photo frames, available in ready stock. Enquire via WhatsApp.',
    coverImage: '/images/resin-photo-frame.jpg',
    coverAlt: 'Heaven Eleven clear resin photo frame with preserved blush roses and gold leaf',
  },
  {
    id: 'Chocolate Bouquets',
    slug: 'chocolate-bouquets',
    name: 'Chocolate Bouquets',
    subtitle: 'Sweet Luxury Wraps',
    description:
      'Hand-wrapped Ferrero Rocher and Dairy Milk chocolate bouquets styled with florals and satin ribbons.',
    seoTitle: 'Chocolate Bouquets | Heaven Eleven Ferrero Rocher & Dairy Milk Gifts',
    seoDescription:
      'Order bespoke Heaven Eleven chocolate bouquets crafted with Ferrero Rocher, Dairy Milk, pastel florals, and satin ribbon bows via WhatsApp.',
    coverImage: '/images/ferrero-rocher-bouquet.jpg',
    coverAlt: 'Heaven Eleven Ferrero Rocher chocolate bouquet with purple florals and ribbon',
    imageScaleClass: 'scale-[1.06]',
  },
  {
    id: 'Handmade Bouquets',
    slug: 'handmade-bouquets',
    name: 'Handmade Bouquets',
    subtitle: 'Forever Floral Stories',
    description:
      'Everlasting handcrafted blush rose bouquets paired with pampas accents and personalised Polaroid prints.',
    seoTitle: 'Handmade Bouquets & Polaroid Floral Gifts | Heaven Eleven',
    seoDescription:
      'Discover Heaven Eleven handmade bouquets featuring everlasting blush roses, pampas accents, and personalised Polaroid photos. Order via WhatsApp.',
    coverImage: '/images/polaroid-floral-bouquet.jpg',
    coverAlt: 'Heaven Eleven handmade blush floral bouquet with personalised Polaroid memories',
  },
  {
    id: 'Pipe Cleaner Flowers',
    slug: 'pipe-cleaner-flowers',
    path: '/pipe-cleaner-flowers-pondicherry',
    name: 'Pipe Cleaner Flowers',
    subtitle: 'Everlasting Chenille Blooms',
    description:
      'Discover beautiful handmade pipe cleaner flower bouquets and charming floral creations at Heaven Eleven. Explore colourful arrangements and thoughtful gifts for birthdays, celebrations and special occasions. Contact us on WhatsApp for availability and ordering details.',
    seoTitle: 'Pipe Cleaner Flowers Pondicherry | Handmade Flower Bouquets – Heaven Eleven',
    seoDescription:
      'Discover handmade pipe cleaner flower bouquets and pastel floral accessories in Pondicherry at Heaven Eleven. Browse colourful floral gifts and enquire on WhatsApp.',
    coverImage: '/images/pink-pipe-cleaner-flower-bouquet.jpg',
    coverAlt:
      'Handmade pink pipe cleaner flower bouquet with a pink lily, white daisies, green foliage, pastel pink wrap, and sheer pink bow',
  },
  {
    id: 'Customised Gifts',
    slug: 'customised-gifts',
    name: 'Customised Gifts',
    subtitle: 'Tailored For Milestones',
    description:
    'Explore personalised couple plaques, custom date keepsakes, and ready-stock gifts for meaningful moments and memories.',
    seoTitle: 'Customised Gifts | Heaven Eleven Personalised Resin & Keepsake Gifts',
    seoDescription:
      'Explore Heaven Eleven customised gifts including personalised couple photo resin plaques, custom date keepsakes, and bespoke gifting ordered via WhatsApp.',
    coverImage: '/images/couple-keepsake-resin-plaque.jpg',
    coverAlt: 'Heaven Eleven customised couple photo and dried floral resin plaque',
  },
];

export const PRODUCTS: Product[] = [
  {
    id: 'couple-photo-floral-resin-plaque',
    name: 'Customised Couple Photo & Floral Resin Plaque',
    category: 'Customised Gifts',
    tags: ['Anniversary', 'Wedding', 'Resin Keepsake'],
    price: undefined,
    image: '/images/couple-keepsake-resin-plaque.jpg',
    imageAlt:
      'Circular white and gold-leaf resin plaque with couple photo, dried bouquet, and personalised names and date on a wooden easel',
    shortDescription:
      'Hand-poured white marble resin plaque with gold-leaf edges, your photograph, a miniature dried floral bouquet, and custom names.',
    fullDescription:
      'Designed as a lasting centrepiece for weddings, engagements, and anniversaries. This circular resin keepsake pairs a luminous white backdrop and metallic gold-leaf rim with an embedded couple photograph, a pearl-tied miniature dried bouquet, and bespoke gold script lettering, complete with a natural wooden display easel.',
    customisationDetails: [
      'Custom photograph of your choice embedded in clear resin',
      'Personalised names and special milestone date in gold script',
      'Choice of dried floral accent palette',
      'Includes wooden tabletop display easel',
    ],
    specifications: [
      { label: 'Finish', value: 'High-gloss resin with metallic gold-leaf border' },
      { label: 'Display', value: 'Natural wooden easel stand included' },
      { label: 'Dimensions', value: 'Available on enquiry (customisable sizes)' },
      { label: 'Crafting Time', value: 'Confirmed on WhatsApp based on customisation' },
      { label: 'Availability', value: 'Ready stock' },
    ],
    featured: true,
  },
  {
    id: 'ferrero-rocher-chocolate-bouquet',
    name: 'Ferrero Rocher & Floral Luxury Bouquet',
    category: 'Chocolate Bouquets',
    tags: ['Ferrero Rocher', 'Celebration', 'Chocolate Bouquet'],
    price: undefined,
    image: '/images/ferrero-rocher-bouquet.jpg',
    imageAlt:
      'Hand-wrapped pastel bouquet arranged with Ferrero Rocher chocolates, purple baby breath florals, and a deep purple satin bow',
    imageScaleClass: 'scale-[1.06]',
    shortDescription:
      'Golden Ferrero Rocher chocolates nestled inside pastel-wrapped baby’s breath florals and finished with a rich satin ribbon bow.',
    fullDescription:
      'An indulgent celebration bouquet pairing golden Ferrero Rocher chocolates with lush pastel baby’s breath, textured botanical accents, patterned boutique wrapping paper, and a lustrous satin bow. Ideal for birthdays, anniversaries, and romantic surprises.',
    customisationDetails: [
      'Custom chocolate count and bouquet sizing',
      'Choice of blush, lavender, or champagne-toned wrapping paper',
      'Satin ribbon colour and personalised gift tag message',
      'Optional Polaroid photo or occasion topper',
    ],
    specifications: [
      { label: 'Chocolates', value: 'Ferrero Rocher arrangement (count customisable)' },
      { label: 'Wrapping', value: 'Multi-layer boutique paper & satin bow' },
      { label: 'Occasions', value: 'Birthdays, anniversaries & milestone gifting' },
      { label: 'Availability', value: 'Ready stock' },
    ],
    featured: true,
  },
  {
    id: 'dairy-milk-floral-chocolate-bouquet',
    name: 'Dairy Milk & Lavender Rose Chocolate Bouquet',
    category: 'Chocolate Bouquets',
    tags: ['Dairy Milk', 'Chocolate Day', 'Birthday'],
    price: undefined,
    image: '/images/dairy-milk-bouquet.jpg',
    imageAlt:
      'Lavender-wrapped chocolate bouquet featuring Dairy Milk bars, purple roses, white ruffled paper, and an ivory satin bow',
    shortDescription:
      'Lavender-wrapped chocolate bouquet featuring Dairy Milk bars, crafted purple roses, crisp ivory inner ruffles, and a custom occasion card.',
    fullDescription:
      'Thoughtfully layered with Dairy Milk chocolate bars, sculpted lavender roses, delicate baby’s breath sprigs, pleated white inner wrapping, and an ivory satin bow. Complete with a custom occasion message card tucked neatly at the crown.',
    customisationDetails: [
      'Choice of Dairy Milk or mixed chocolate bar assortment',
      'Custom occasion card message (Birthday, Chocolate Day, Congratulations)',
      'Choice of lavender, blush pink, or ivory wrap theme',
      'Optional fairy-light gift styling on request',
    ],
    specifications: [
      { label: 'Chocolates', value: 'Dairy Milk assortment (customisable count)' },
      { label: 'Florals', value: 'Crafted lavender roses & baby’s breath accents' },
      { label: 'Message Card', value: 'Personalised card included' },
      { label: 'Availability', value: 'Ready stock' },
    ],
    featured: false,
  },
  {
    id: 'pressed-floral-oval-resin-chain',
    name: 'Pressed Rose & Gold-Flake Oval Resin Chain',
    category: 'Resin Chains',
    tags: ['Resin Necklace', 'Pressed Flowers', 'Jewellery'],
    price: undefined,
    image: '/images/resin-chain-botanical.jpg',
    imageAlt:
      'Delicate gold chain necklace with an oval clear resin pendant preserving blush pink petals and champagne gold flakes on a cream bust',
    shortDescription:
      'Delicate gold-toned chain carrying a crystal-clear oval resin pendant filled with pressed blush petals and subtle gold flakes.',
    fullDescription:
      'An understated heirloom pendant preserving soft blush botanical petals and fine champagne gold flakes inside a smooth oval resin cabochon, suspended from a fine gold-toned chain for everyday wear or heartfelt gifting.',
    customisationDetails: [
      'Choice of pressed flower shades (blush pink, lavender, ivory, or teal)',
      'Optional tiny initial or gold foil density preference',
      'Gold or rose-gold chain tone options',
      'Delivered on Heaven Eleven signature gift packaging',
    ],
    specifications: [
      { label: 'Pendant', value: 'Oval clear resin with preserved botanicals' },
      { label: 'Chain', value: 'Delicate gold-toned link chain' },
      { label: 'Packaging', value: 'Heaven Eleven branded jewellery card' },
      { label: 'Crafting Time', value: 'Confirmed on WhatsApp' },
      { label: 'Availability', value: 'Ready stock' },
    ],
    featured: true,
  },
  {
    id: 'pressed-floral-triangle-resin-pendant',
    name: 'Pressed Floral Triangle Resin Chain Pendant',
    category: 'Resin Chains',
    tags: ['Resin Jewellery', 'Pressed Flowers', 'Gift Carded'],
    price: undefined,
    image: '/images/pressed-floral-resin-pendant.jpg',
    imageAlt:
      'Gold triangle bezel pendant with real pressed pink and purple flowers in clear resin on a Heaven Eleven kraft card',
    shortDescription:
      'Real pressed blooms preserved inside a gold-toned geometric pendant on a matching chain, presented on Heaven Eleven signature packaging.',
    fullDescription:
      'Wearable botanical art crafted by suspending delicate dried rose-pink and plum blossoms in crystal-clear resin within a gold triangle bezel. Finished with a matching gold-toned chain and presented on Heaven Eleven’s blush-sealed kraft jewellery card.',
    customisationDetails: [
      'Choice of pressed floral colours and botanical arrangement',
      'Geometric bezel shape preferences on enquiry',
      'Includes Heaven Eleven branded presentation card',
    ],
    specifications: [
      { label: 'Materials', value: 'Clear resin, real pressed botanicals & gold-toned metal' },
      { label: 'Packaging', value: 'Heaven Eleven kraft card with official H11 seal' },
      { label: 'Chain Length', value: 'Available on enquiry' },
      { label: 'Crafting Time', value: 'Confirmed on WhatsApp' },
      { label: 'Availability', value: 'Ready stock' },
    ],
    featured: false,
  },
  {
    id: 'custom-alphabet-floral-resin-keychains',
    name: 'Pressed Floral & Gold-Flake Alphabet Keychains',
    category: 'Resin Keychains',
    tags: ['Initial Keychain', 'Return Gifts', 'Personalised'],
    price: undefined,
    image: '/images/resin-keychain-floral.jpg',
    imageAlt:
      'Clear handmade resin alphabet letter H and A keychains filled with pressed pink flowers and gold foil flakes with gold clasps',
    shortDescription:
      'Custom alphabet initial keychains cast in clear resin with pressed pink baby’s breath, champagne gold foil, and sturdy gold clasps.',
    fullDescription:
    'Personalised resin alphabet keychains featuring real preserved pink blossoms and gleaming gold leaf flakes, finished with a smooth gloss coat and durable gold keyring clasps. Ideal for couple sets, everyday accessories, or curated return gifts.',
    customisationDetails: [
      'Any alphabet initial (A–Z) or custom heart/circle charm mould',
      'Choice of floral colour, shimmer, or translucent tint',
      'Optional name vinyl lettering or tassel accent',
      'Available individually, as couple pairs, or bulk event sets',
    ],
    specifications: [
      { label: 'Moulds', value: 'Full A–Z alphabet & geometric shapes' },
      { label: 'Hardware', value: 'Gold-toned keyring & lobster clasp' },
      { label: 'Inlays', value: 'Real pressed blooms & metallic gold flakes' },
      { label: 'Crafting Time', value: 'Confirmed on WhatsApp' },
      { label: 'Availability', value: 'Ready stock' },
    ],
    featured: false,
  },
  {
    id: 'preserved-floral-resin-photo-frame',
    name: 'Preserved Rose & Gold-Leaf Resin Photo Frame',
    category: 'Resin Frames',
    tags: ['Photo Frame', 'Anniversary', 'Preserved Florals'],
    price: undefined,
    image: '/images/resin-photo-frame.jpg',
    imageAlt:
      'Clear rectangular handmade resin photo frame inlaid with pressed blush pink roses, white gypsophila flowers, and gold leaf flakes',
    shortDescription:
      'Crystal-clear handmade resin photo frame inlaid with preserved blush pink roses, white gypsophila, and gold leaf borders.',
    fullDescription:
      'A luminous tabletop photo frame cast in clear resin with preserved blush pink roses, delicate white baby’s breath, and organic gold-leaf flakes framing your favourite memory. Crafted to preserve both special photographs and floral beauty side by side.',
    customisationDetails: [
      'Optional embedded or replaceable photo slot layout',
      'Choice of preserved floral shades and gold-flake border',
      'Custom names, dates, or short quote engraving along the frame',
      'Gift-wrapped with protective cushioning for shipping',
    ],
    specifications: [
      { label: 'Material', value: 'Crystal-clear UV-resistant resin & dried blooms' },
      { label: 'Accents', value: 'Champagne gold leaf flakes' },
      { label: 'Sizing', value: 'Available on enquiry (portrait or landscape)' },
      { label: 'Crafting Time', value: 'Confirmed on WhatsApp' },
      { label: 'Availability', value: 'Ready stock' },
    ],
    featured: false,
  },
  {
    id: 'polaroid-floral-keepsake-bouquet',
    name: 'Personalised Polaroid & Blush Rose Bouquet',
    category: 'Handmade Bouquets',
    tags: ['Birthday', 'Memories', 'Keepsake Bouquet'],
    price: undefined,
    image: '/images/polaroid-floral-bouquet.jpg',
    imageAlt:
      'Handmade blush pink bouquet with crafted roses, pampas accents, personalised Polaroid photos, gold carriage topper, and white satin bow',
    shortDescription:
      'Blush-wrapped handmade bouquet combining delicate crafted roses, dried pampas accents, custom Polaroid prints, and a celebration topper.',
    fullDescription:
      'A keepsake bouquet crafted to stay fresh long after the celebration. Soft blush roses and airy pampas grass are hand-wrapped in pastel paper with a crisp white satin ribbon bow, elevated with custom-printed Polaroid memory sticks and a personalised celebration plaque.',
    customisationDetails: [
      'Selection of your favourite Polaroid-style photographs',
      'Personalised name and occasion topper message',
      'Choice of blush pink, cream, or custom pastel wrapping',
      'Satin ribbon bow and floral colour preferences',
    ],
    specifications: [
      { label: 'Arrangement', value: 'Handcrafted everlasting blooms & dried plumes' },
      { label: 'Personalisation', value: 'Photo prints & custom message plaque' },
      { label: 'Size', value: 'Confirmed on enquiry' },
      { label: 'Crafting Time', value: 'Confirmed on WhatsApp per delivery date' },
      { label: 'Availability', value: 'Ready stock' },
    ],
    featured: false,
  },
  {
    id: 'ocean-wave-seashell-resin-art',
    name: 'Ocean Wave & Seashell Resin Easel Art',
    category: 'Resin Art',
    tags: ['Coastal', 'Decor', 'Easel Art'],
    price: undefined,
    image: '/images/ocean-wave-resin-plaque.jpg',
    imageAlt:
      'Round ocean-themed resin art plaque on wooden easel with cobalt waves, seashells, pearls, pebbles, and sand lettering',
    shortDescription:
      'Layered turquoise and cobalt ocean waves meeting textured sand, real seashells, pebbles, pearls, and a subtle custom message.',
    fullDescription:
      'Inspired by serene coastlines, this round resin art piece captures multi-layered ocean waves curling over a sandy shore embellished with natural seashells, smooth stones, faux pearls, and moss details. Displayed on a wooden easel, it can be personalised with a short message written in the sand.',
    customisationDetails: [
      'Custom short word or initials written in the textured sand',
      'Natural seashells, pebbles, and pearl embellishments',
      'Wooden easel stand included for tabletop display',
      'Optional gift-box packaging with handwritten note',
    ],
    specifications: [
      { label: 'Medium', value: 'Multi-layer tinted epoxy resin & natural shells' },
      { label: 'Display', value: 'Wooden easel stand included' },
      { label: 'Dimensions', value: 'Available on enquiry' },
      { label: 'Crafting Time', value: 'Confirmed on WhatsApp' },
      { label: 'Availability', value: 'Ready stock' },
    ],
    featured: false,
  },
  {
    id: 'purple-bunny-pipe-cleaner-bouquet',
    name: 'Purple Bunny Pipe Cleaner Bouquet',
    category: 'Pipe Cleaner Flowers',
    tags: ['Pipe Cleaner Flowers', 'Bunny Bouquet', 'Floral Gift'],
    price: undefined,
    image: '/images/purple-bunny-pipe-cleaner-bouquet.jpg',
    imageAlt:
      'Handmade purple pipe cleaner flower bouquet featuring two white bunny characters, three lavender tulips, a purple lily, white daisies, pastel lilac wrapping, and a purple satin ribbon',
    shortDescription:
      'Handmade lavender and purple pipe cleaner bouquet arranged with two white bunny characters, three tulips, a central purple bloom, and pastel lilac wrapping.',
    fullDescription:
      'A charming handmade pipe cleaner flower bouquet featuring two cute white bunny characters with pink-lined ears and ribbon bows alongside three lavender tulips, a vibrant six-petal purple central flower, and two white daisies. Finished in layered pastel lilac and white wrapping with a purple satin ribbon.',
    customisationDetails: [
      'Contact us on WhatsApp to confirm availability and ordering details',
      'Enquire directly for pricing and gifting guidance',
      'Share your preferred occasion and delivery timeline when messaging',
    ],
    specifications: [
      { label: 'Arrangement', value: 'Pipe cleaner tulips, central purple flower, daisies & bunny accents' },
      { label: 'Presentation', value: 'Pastel lilac & white wrap with purple satin ribbon' },
      { label: 'Availability', value: 'Contact us to order' },
      { label: 'Ordering', value: 'Enquire via WhatsApp for details' },
    ],
    featured: false,
  },
  {
    id: 'pastel-pipe-cleaner-flower-accessories',
    name: 'Pastel Pipe Cleaner Flower Accessories',
    category: 'Pipe Cleaner Flowers',
    tags: ['Pipe Cleaner Flowers', 'Pastel Accessories', 'Pearl Loop'],
    price: undefined,
    image: '/images/pastel-pipe-cleaner-flower-accessories.jpg',
    imageAlt:
      'Pastel pink, peach, lavender, mint green, and sky blue handmade pipe cleaner tulip bud accessories with tiny pearl details and cream pearl-beaded loops',
    shortDescription:
      'Handmade pastel pipe cleaner flower bud accessories in soft pink, peach, lavender, mint, and blue tones with tiny pearl accents and beaded loops.',
    fullDescription:
      'Charming handmade pipe cleaner floral bud accessories crafted in soft pastel shades of blush pink, peach, lavender, mint green, and sky blue. Each floral piece features green leaf accents, tiny faux pearl details along the petals, and a cream pearl-beaded loop strap.',
    customisationDetails: [
      'Contact us on WhatsApp to confirm colour availability and ordering details',
      'Enquire directly for pricing and set options',
      'Share your occasion or gifting requirements when messaging',
    ],
    specifications: [
      { label: 'Design', value: 'Pastel pipe cleaner flower buds with green leaf accents' },
      { label: 'Strap Detail', value: 'Cream pearl-beaded loop' },
      { label: 'Availability', value: 'Contact us to order' },
      { label: 'Ordering', value: 'Enquire via WhatsApp for details' },
    ],
    featured: false,
  },
  {
    id: 'pink-pipe-cleaner-flower-bouquet',
    name: 'Pink Pipe Cleaner Flower Bouquet',
    category: 'Pipe Cleaner Flowers',
    tags: ['Pipe Cleaner Flowers', 'Pink Bouquet', 'Handmade Flower Bouquet'],
    price: undefined,
    image: '/images/pink-pipe-cleaner-flower-bouquet.jpg',
    imageAlt:
      'Handmade pink pipe cleaner flower bouquet with a six-petal pink lily, three white daisies, green foliage stems, pastel pink wrap, and a sheer pink ribbon bow',
    shortDescription:
      'Handmade pink pipe cleaner bouquet showcasing a sculpted pink lily, three white daisies, and green foliage wrapped in soft pastel pink paper.',
    fullDescription:
      'An everlasting handmade pipe cleaner flower bouquet centred around a six-petal pink lily with yellow-tipped stamens, paired with three white daisies and textured green foliage stems. Wrapped in soft blush-pink paper with white textured mesh, lacy trim, and a sheer pink ribbon bow.',
    customisationDetails: [
      'Contact us on WhatsApp to confirm availability and ordering details',
      'Enquire directly for pricing and gifting guidance',
      'Share your occasion and preferred delivery timeline when messaging',
    ],
    specifications: [
      { label: 'Arrangement', value: 'Pink lily centrepiece, three white daisies & green foliage' },
      { label: 'Presentation', value: 'Pastel pink wrap, white mesh & sheer pink bow' },
      { label: 'Availability', value: 'Contact us to order' },
      { label: 'Ordering', value: 'Enquire via WhatsApp for details' },
    ],
    featured: false,
  },
  {
    id: 'pressed-daisy-gold-filigree-resin-earrings',
    name: 'Pressed Daisy & Pearl Gold Filigree Resin Earrings',
    category: 'Resin Earrings',
    tags: ['Resin Earrings', 'Pressed Flowers', 'Pearl Drops'],
    price: undefined,
    image: '/images/pressed-daisy-gold-filigree-resin-earrings.jpg',
    imageAlt:
      'Pair of circular antique-gold-toned filigree resin drop earrings with pressed white daisies, pink and orange blooms, baby’s breath, gold flakes, and white pearl drops',
    shortDescription:
      'Antique-gold-toned circular filigree drop earrings with clear resin centres preserving pressed daisies, colourful florals, gold flakes, and pearl drops.',
    fullDescription:
      'A statement pair of circular antique-gold-toned filigree drop earrings featuring crystal-clear resin centres filled with pressed white daisies, delicate pink and orange blooms, baby’s breath sprigs, and shimmering gold-leaf flakes. Finished with circular filigree studs and a cascading row of white pearl drops along the lower rim.',
    customisationDetails: [
      'Contact us on WhatsApp to confirm current availability and ordering details',
      'Enquire directly for pricing and gifting guidance',
      'Share your occasion or preferred delivery timeline when messaging',
    ],
    specifications: [
      { label: 'Style', value: 'Circular filigree stud-and-drop resin earrings' },
      { label: 'Design', value: 'Clear resin with pressed daisies, florals & gold flakes' },
      { label: 'Finish & Accents', value: 'Antique-gold-toned metalwork & white pearl drops' },
      { label: 'Availability', value: 'Contact us to order' },
      { label: 'Ordering', value: 'Enquire via WhatsApp for details' },
    ],
    featured: true,
  },
  {
    id: 'crimson-rose-silver-filigree-resin-earrings',
    name: 'Crimson Rose Petal Silver Filigree Resin Earrings',
    category: 'Resin Earrings',
    tags: ['Resin Earrings', 'Rose Petals', 'Oxidised Silver'],
    price: undefined,
    image: '/images/crimson-rose-silver-filigree-resin-earrings.jpg',
    imageAlt:
      'Pair of circular oxidised silver-toned filigree resin drop earrings filled with deep crimson rose petals, gold flakes, and silver bead drops',
    imageFitClass: 'object-contain',
    shortDescription:
      'Oxidised silver-toned circular filigree drop earrings featuring deep crimson pressed rose petals, gold flakes, and silver bead drops.',
    fullDescription:
      'Bold and timeless circular oxidised silver-toned filigree drop earrings showcasing deep crimson-red pressed rose petals suspended in clear resin with flecks of gold leaf. Completed with patterned circular studs and delicate silver bead drops bordering the lower edge.',
    customisationDetails: [
      'Contact us on WhatsApp to confirm current availability and ordering details',
      'Enquire directly for pricing and gifting guidance',
      'Share your occasion or preferred delivery timeline when messaging',
    ],
    specifications: [
      { label: 'Style', value: 'Circular filigree stud-and-drop resin earrings' },
      { label: 'Design', value: 'Clear resin with deep crimson rose petals & gold flakes' },
      { label: 'Finish & Accents', value: 'Oxidised silver-toned filigree & silver bead drops' },
      { label: 'Availability', value: 'Contact us to order' },
      { label: 'Ordering', value: 'Enquire via WhatsApp for details' },
    ],
    featured: false,
  },
  {
    id: 'peach-shimmer-daisy-resin-earrings',
    name: 'Peach Shimmer Daisy Silver Filigree Resin Earrings',
    category: 'Resin Earrings',
    tags: ['Resin Earrings', 'Daisy', 'Pastel Drops'],
    price: undefined,
    image: '/images/peach-shimmer-daisy-resin-earrings.jpg',
    imageAlt:
      'Pair of circular oxidised silver-toned filigree resin drop earrings with shimmering peach-pink resin, a central white pressed daisy, and peach teardrop bead drops',
    shortDescription:
      'Oxidised silver-toned circular filigree drop earrings with shimmering peach-pink resin, a central white daisy, and peach teardrop beads.',
    fullDescription:
      'Soft, luminous circular oxidised silver-toned filigree drop earrings crafted with pearlescent peach-pink resin enclosing a whole pressed white daisy at the centre. Detailed with patterned circular studs and a row of translucent peach-blush teardrop bead drops.',
    customisationDetails: [
      'Contact us on WhatsApp to confirm current availability and ordering details',
      'Enquire directly for pricing and gifting guidance',
      'Share your occasion or preferred delivery timeline when messaging',
    ],
    specifications: [
      { label: 'Style', value: 'Circular filigree stud-and-drop resin earrings' },
      { label: 'Design', value: 'Shimmering peach-pink resin with central pressed white daisy' },
      { label: 'Finish & Accents', value: 'Oxidised silver-toned filigree & peach teardrop bead drops' },
      { label: 'Availability', value: 'Contact us to order' },
      { label: 'Ordering', value: 'Enquire via WhatsApp for details' },
    ],
    featured: false,
  },
  {
    id: 'botanical-curved-bar-resin-bracelets',
    name: 'Pressed Floral Curved-Bar Resin Bracelets',
    category: 'Resin Bracelets',
    tags: ['Resin Bracelets', 'Pressed Flowers', 'Minimalist Jewellery'],
    price: undefined,
    image: '/images/botanical-curved-bar-resin-bracelets.jpg',
    imageAlt:
      'Two curved metallic bar resin bracelets in gold and silver tones featuring black-backed circular bezels with white baby’s breath and yellow pressed petals',
    shortDescription:
      'Curved metallic bar bracelets in gold and silver tones with black-backed circular resin bezels preserving white baby’s breath or yellow blooms.',
    fullDescription:
      'Sleek curved bar resin bracelets pairing structured metallic wrist bars and adjustable extender chains with round black-backed resin centrepieces. Available in two distinct botanical designs: a gold-toned bracelet preserving delicate white baby’s breath clusters and a silver-toned bracelet framing vibrant yellow flower petals.',
    customisationDetails: [
      'Enquire on WhatsApp for available finishes (gold-toned or silver-toned)',
      'Contact us to confirm pricing, current stock, and ordering details',
      'Share your preferred style and delivery timeline when messaging',
    ],
    specifications: [
      { label: 'Style', value: 'Curved metallic bar bracelet with lobster clasp & extender chain' },
      { label: 'Designs', value: 'White baby’s breath (gold-toned) & yellow petals (silver-toned)' },
      { label: 'Centrepiece', value: 'Round black-backed botanical resin bezel' },
      { label: 'Availability', value: 'Contact us to order' },
      { label: 'Ordering', value: 'Enquire via WhatsApp for details' },
    ],
    featured: false,
  },
  {
    id: 'pressed-floral-gold-chain-resin-bracelets',
    name: 'Pressed Floral & Moon Charm Gold-Chain Resin Bracelets',
    category: 'Resin Bracelets',
    tags: ['Resin Bracelets', 'Gold Chain', 'Botanical Charms'],
    price: undefined,
    image: '/images/pressed-floral-gold-chain-resin-bracelets.jpg',
    imageAlt:
      'Five delicate gold-chain resin charm bracelets featuring sky-blue pressed flowers, smoky black swirl, and crescent moon gold-flake charms in round, hexagon, and heart bezels',
    shortDescription:
      'Dainty gold-chain resin charm bracelets featuring sky-blue pressed flowers, smoky ink swirls, and crescent moon gold-flake charms.',
    fullDescription:
      'Delicate gold-toned link-chain bracelets centred around miniature geometric and celestial resin charms. Featured designs include round, hexagon, and heart bezels preserving sky-blue flowers with gold-leaf flakes, alongside a smoky black-and-clear hexagon charm and a black-and-gold crescent moon charm.',
    customisationDetails: [
      'Enquire on WhatsApp to check available charm shapes and designs',
      'Contact us to confirm pricing, stock availability, and gifting options',
      'Share your preferred charm motif and delivery timeline when messaging',
    ],
    specifications: [
      { label: 'Style', value: 'Delicate gold-toned link chain bracelet with resin charm' },
      { label: 'Charm Shapes', value: 'Round, hexagon, crescent moon & heart designs' },
      { label: 'Details', value: 'Sky-blue pressed flowers, smoky swirl & gold-leaf flakes' },
      { label: 'Availability', value: 'Contact us to order' },
      { label: 'Ordering', value: 'Enquire via WhatsApp for details' },
    ],
    featured: true,
  },
  {
    id: 'pipe-cleaner-bow-keychains',
    name: 'Pipe Cleaner Bow Keychains',
    category: 'Pipe Cleaner Flowers',
    tags: ['Keychains', 'Pipe Cleaner', 'Bow Charm'],
    price: undefined,
    image: '/images/pipe-cleaner-bow-keychains.jpg',
    imageAlt:
      'Four handmade fuzzy pipe cleaner bow keychains in purple, sky blue, pastel pink, and red with white pearl centres and silver keyrings',
    imageFitClass: 'object-contain',
    shortDescription:
      'Handmade fuzzy pipe cleaner bow keychains with curly ribbon tails, white pearl centres, and silver keyrings in purple, blue, pink, and red.',
    fullDescription:
      'Playful handmade bow keychains crafted from soft fuzzy pipe cleaners with spiralled ribbon tails and a dainty white pearl bead tucked at the centre of each bow. Fitted onto silver-toned link chains and split keyrings, showcased in purple, sky blue, pastel pink, and bright red shades.',
    customisationDetails: [
      'Enquire on WhatsApp to check available colour options (purple, sky blue, pastel pink, red)',
      'Contact us directly for pricing, bulk return-gift enquiries, and ordering details',
      'Share your occasion and preferred delivery timeline when messaging',
    ],
    specifications: [
      { label: 'Craft', value: 'Handmade fuzzy pipe cleaner bow with curly tails & pearl centre' },
      { label: 'Colours Shown', value: 'Purple, sky blue, pastel pink & red' },
      { label: 'Hardware', value: 'Silver-toned split keyring with link chain' },
      { label: 'Availability', value: 'Contact us to order' },
      { label: 'Ordering', value: 'Enquire via WhatsApp for details' },
    ],
    featured: true,
  },
  {
    id: 'pipe-cleaner-cherry-keychains',
    name: 'Pipe Cleaner Cherry Keychains',
    category: 'Pipe Cleaner Flowers',
    tags: ['Keychains', 'Pipe Cleaner', 'Cherry Charm'],
    price: undefined,
    image: '/images/pipe-cleaner-cherry-keychains.jpg',
    imageAlt:
      'Five handmade pipe cleaner cherry keychains in crimson, pink, purple, sky blue, and yellow with green leaf bows, pearl accents, and silver keyrings',
    shortDescription:
      'Cute handmade pipe cleaner cherry keychains topped with green leaf bows, pearl centres, and silver keyrings in five vibrant shades.',
    fullDescription:
      'Charming handmade double-cherry keychains sculpted from coiled fuzzy pipe cleaners and topped with a green leaf bow accented by a small white pearl bead. Attached to silver-toned split keyrings, available in cheerful crimson-pink, pastel pink, lavender purple, sky blue, and sunny yellow.',
    customisationDetails: [
      'Enquire on WhatsApp to check available colour shades (crimson, pink, purple, blue, yellow)',
      'Contact us directly for pricing, return-gift orders, and availability',
      'Share your occasion and preferred delivery timeline when messaging',
    ],
    specifications: [
      { label: 'Craft', value: 'Handmade coiled pipe cleaner cherries with green bow & pearl accent' },
      { label: 'Colours Shown', value: 'Crimson, pastel pink, lavender purple, sky blue & yellow' },
      { label: 'Hardware', value: 'Silver-toned split keyring with link chain' },
      { label: 'Availability', value: 'Contact us to order' },
      { label: 'Ordering', value: 'Enquire via WhatsApp for details' },
    ],
    featured: false,
  },
];

export const GALLERY_ITEMS = PRODUCTS;

export function getCollectionBySlug(slug: string): CollectionInfo | undefined {
  return COLLECTIONS.find((collection) => collection.slug === slug);
}

export function getCollectionByCategory(category: ProductCategory): CollectionInfo | undefined {
  return COLLECTIONS.find((collection) => collection.id === category);
}

export function getCollectionPath(category: ProductCategory): string {
  const collection = getCollectionByCategory(category);
  return collection ? (collection.path ?? `/collections/${collection.slug}`) : '/#collections';
}

export function getProductById(id: string): Product | undefined {
  return PRODUCTS.find((product) => product.id === id);
}

export function getProductPath(productId: string): string {
  return `/products/${productId}`;
}

export function getWebpPath(imagePath: string): string {
  return imagePath.replace(/\.jpe?g$/i, '.webp');
}
