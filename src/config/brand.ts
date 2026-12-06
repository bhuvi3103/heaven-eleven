/**
 * Central Brand & WhatsApp Ordering Configuration for Heaven Eleven.
 *
 * Update `whatsappNumber` below before deploying if your business number changes:
 * Use country code + phone number with digits only (7-15 digits, no '+', spaces, or dashes).
 */
export const BRAND_CONFIG = {
  name: 'Heaven Eleven',
  monogram: 'H11',
  tagline: 'Little Creations. Endless Memories.',
  subTagline:
    'Heaven Eleven is an online customised gifting brand managed by Janani, offering personalised gifts, resin art, keychains, frames and bouquets with online ordering and courier delivery.',
  siteUrl: 'https://www.heaveneleven.in',
  siteDomain: 'www.heaveneleven.in',
  seoTitle: 'Heaven Eleven | Customised Gifts, Resin Art & Bouquets',
  seoDescription:
    'Heaven Eleven is an online customised gifting store managed by Janani, offering personalised gifts, resin art, keychains, frames and bouquets with courier delivery.',
  logoPath: '/images/heaven-eleven-logo.jpg',
  instagramHandle: '@heaven_.eleven',
  instagramUrl: 'https://www.instagram.com/heaven_.eleven/',

  /**
   * Official Heaven Eleven WhatsApp Business number (+91 99449 81323).
   * Format: country code + number, digits only.
   */
  whatsappNumber: '919944981323',
  whatsappDisplay: '+91 99449 81323',
} as const;

export const INPUT_LIMITS = {
  customerName: 80,
  customNote: 300,
  requirements: 600,
  searchQuery: 100,
  whatsappMessage: 1500,
} as const;

/**
 * Strips unsafe ASCII control characters (keeping newlines only when explicitly allowed)
 * and enforces a maximum character length.
 */
export function sanitizeUserInput(
  value: string,
  maxLength: number,
  options: { allowNewlines?: boolean } = {}
): string {
  const controlPattern = options.allowNewlines
    ? /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g
    : /[\u0000-\u001F\u007F]/g;

  return value.replace(controlPattern, '').trim().slice(0, maxLength);
}

/**
 * Validates that a generated URL strictly targets https://wa.me/<digits>.
 */
export function isSafeWhatsAppUrl(url: string): boolean {
  try {
    const parsed = new URL(url);
    return (
      parsed.protocol === 'https:' &&
      parsed.hostname === 'wa.me' &&
      /^\/\d{7,15}$/.test(parsed.pathname)
    );
  } catch {
    return false;
  }
}

/**
 * Generates a pre-filled WhatsApp ordering URL for a product or general enquiry.
 */
export function buildWhatsAppUrl(message: string): string {
  const digitsOnly = BRAND_CONFIG.whatsappNumber.replace(/\D/g, '');
  if (!/^\d{7,15}$/.test(digitsOnly)) {
    throw new Error('Invalid WhatsApp Business phone configuration.');
  }
  const safeMessage = sanitizeUserInput(message, INPUT_LIMITS.whatsappMessage, {
    allowNewlines: true,
  });
  return `https://wa.me/${digitsOnly}?text=${encodeURIComponent(safeMessage)}`;
}

/**
 * Generates a formatted WhatsApp enquiry message for a specific product.
 */
export function buildProductWhatsAppUrl(params: {
  productName: string;
  category: string;
  customNote?: string;
}): string {
  const safeName = sanitizeUserInput(params.productName, 120);
  const safeCategory = sanitizeUserInput(params.category, 60);
  const safeNote = params.customNote
    ? sanitizeUserInput(params.customNote, INPUT_LIMITS.customNote, { allowNewlines: true })
    : '';

  const lines = [
    `Hello Heaven Eleven,`,
    `I would like to enquire about ordering:`,
    `• Product: ${safeName}`,
    `• Category: ${safeCategory}`,
  ];

  if (safeNote) {
    lines.push(`• Customisation / Enquiry: ${safeNote}`);
  } else {
    lines.push(`• Enquiry: Please share pricing, customisation options, and availability.`);
  }

  return buildWhatsAppUrl(lines.join('\n'));
}

/**
 * Generates a formatted WhatsApp enquiry message for a bespoke custom gift order.
 */
export function buildCustomOrderWhatsAppUrl(params: {
  customerName: string;
  category: string;
  occasion: string;
  deliveryDate: string;
  requirements: string;
}): { url: string; message: string } {
  const safeName = sanitizeUserInput(params.customerName, INPUT_LIMITS.customerName);
  const safeCategory = sanitizeUserInput(params.category, 60);
  const safeOccasion = sanitizeUserInput(params.occasion, 60) || 'Not specified';
  const safeDate = /^\d{4}-\d{2}-\d{2}$/.test(params.deliveryDate)
    ? params.deliveryDate
    : 'Flexible';
  const safeRequirements = sanitizeUserInput(params.requirements, INPUT_LIMITS.requirements, {
    allowNewlines: true,
  });

  const lines = [
    `Hello Heaven Eleven,`,
    `I would like to place a custom gift enquiry:`,
    ``,
    `• Name: ${safeName}`,
    `• Product Category: ${safeCategory}`,
    `• Occasion: ${safeOccasion}`,
    `• Preferred Delivery Date: ${safeDate}`,
    `• Customisation Requirements: ${safeRequirements}`,
  ];

  const message = lines.join('\n');
  return {
    url: buildWhatsAppUrl(message),
    message,
  };
}
