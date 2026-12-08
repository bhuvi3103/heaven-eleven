import { MessageCircle, Sparkles, ChevronRight } from 'lucide-react';
import { BRAND_CONFIG, buildWhatsAppUrl } from '../config/brand';
import {
  PRODUCTS,
  Product,
  RESIN_COLLECTION_CATEGORIES,
  getCollectionPath,
} from '../data/products';
import { ProductCard } from './ProductCard';
import { CornerChainSwag } from './BoutiqueGraphics';

interface ResinArtPondicherryPageProps {
  onNavigate: (path: string) => void;
  onSelectProduct: (product: Product) => void;
}

const resinCategories = RESIN_COLLECTION_CATEGORIES;

const faqs = [
  {
    question: 'Where can I order customised resin art in Pondicherry?',
    answer:
      'You can explore the resin creations on the Heaven Eleven website and enquire through WhatsApp. Share your preferred design, colours and personalisation requirements to discuss your order.',
  },
  {
    question: 'Does Heaven Eleven deliver resin gifts in Pondicherry?',
    answer:
      'Yes. Heaven Eleven accepts online orders for delivery in Pondicherry. Contact us through WhatsApp to discuss your product and delivery requirements.',
  },
  {
    question: 'Can I personalise resin keychains and frames?',
    answer:
      'Selected resin creations can be personalised. Depending on the design, you can enquire about names, initials, photographs, colours and other custom details.',
  },
  {
    question: 'How can I check the price of a resin art piece?',
    answer:
      'Prices depend on the design and customisation requested. Select a product and contact Heaven Eleven through WhatsApp for a quotation.',
  },
  {
    question: 'What types of handmade resin jewellery and gifts are available?',
    answer:
      'Explore pressed-floral resin chains, resin bracelets, resin earrings, alphabet keychains, preserved-flower photo frames, couple photo resin plaques and decorative resin art. Contact Heaven Eleven to confirm availability and personalisation options.',
  },
  {
    question: 'Can I order resin gifts online?',
    answer:
      'Yes. Heaven Eleven is an online customised gifting brand. You can browse the catalogue, discuss your requirements through WhatsApp and arrange courier delivery.',
  },
];

export function ResinArtPondicherryPage({
  onNavigate,
  onSelectProduct,
}: ResinArtPondicherryPageProps) {
  const resinProducts = PRODUCTS.filter((product) =>
    resinCategories.includes(product.category as (typeof resinCategories)[number])
  );

  const enquiryUrl = buildWhatsAppUrl(
    'Hello Heaven Eleven! I am looking for customised resin art and gifts in Pondicherry. Could you share the available designs and details?'
  );

  return (
    <div className="bg-[#FFF9F5]">
      <section className="relative overflow-hidden border-b border-[#EADBD2] bg-[#F7D5D2]/20 py-14 sm:py-20">
        <CornerChainSwag position="top-left" />
        <CornerChainSwag position="bottom-right" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="mb-8">
            <ol className="flex flex-wrap items-center gap-2 text-xs text-[#765B60]">
              <li>
                <a href="/" className="hover:text-[#713D46] underline underline-offset-4">
                  Home
                </a>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="w-3.5 h-3.5 text-[#C6A15B]" />
              </li>
              <li aria-current="page" className="font-medium text-[#713D46]">
                Resin Art in Pondicherry
              </li>
            </ol>
          </nav>

          <div className="max-w-3xl space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FFF9F5] border border-[#C6A15B]/50 text-[#713D46]">
              <Sparkles className="w-3.5 h-3.5 text-[#C6A15B]" />
              <span className="text-[11px] uppercase tracking-[0.2em] font-medium">
                {BRAND_CONFIG.name} · Pondicherry
              </span>
            </div>

            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-medium text-[#3B2328] leading-tight">
              Customised Resin Art &amp; Gifts in Pondicherry
            </h1>

            <p className="text-base sm:text-lg text-[#765B60] leading-relaxed">
              Looking for customised resin gifts or handmade resin jewellery in Pondicherry? Explore
              Heaven Eleven’s resin art, pressed-flower chains, resin bracelets, resin earrings,
              alphabet keychains, personalised photo frames and keepsakes. Browse the designs online
              and contact us to discuss your gifting requirements.
            </p>

            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href="#resin-creations"
                className="inline-flex items-center justify-center px-6 py-3 rounded-full bg-[#713D46] text-[#FFF9F5] text-xs uppercase tracking-[0.14em] font-medium hover:bg-[#5b2f37] transition-colors"
              >
                Explore Resin Creations
              </a>
              <a
                href={enquiryUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-[#C6A15B] bg-[#FFF9F5] text-[#713D46] text-xs uppercase tracking-[0.14em] font-medium hover:bg-[#F7D5D2]/35 transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                Enquire on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>

      <section id="resin-creations" className="py-14 sm:py-20 scroll-mt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#C6A15B] font-semibold mb-3">
              Explore the collection
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#3B2328]">
              Resin Creations by Heaven Eleven
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#765B60] leading-relaxed">
              Discover ocean-wave seashell art, pressed-flower resin bracelets, filigree resin
              earrings, botanical pendants, floral alphabet keychains and preserved-flower photo
              frames. Explore our current product collection and enquire about availability and
              personalisation options.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {resinProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onSelectProduct={onSelectProduct}
                onNavigate={onNavigate}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="py-14 sm:py-20 bg-[#EADBD2]/30 border-y border-[#EADBD2]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#C6A15B] font-semibold mb-3">
              Personalised gifting
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#3B2328]">
              Find a Resin Gift That Holds a Memory
            </h2>
            <p className="mt-4 text-sm sm:text-base text-[#765B60] leading-relaxed">
              Explore personalised resin gifts and handmade resin jewellery for birthdays,
              anniversaries and meaningful celebrations. Our collection includes pressed-floral
              resin chains, resin bracelets, resin earrings, alphabet keychains, preserved-rose photo
              frames, couple photo plaques and decorative coastal resin art. Contact Heaven Eleven to
              discuss available designs and customisation possibilities.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-10">
            {resinCategories.map((category) => (
              <a
                key={category}
                href={getCollectionPath(category)}
                onClick={(event) => {
                  if (
                    event.metaKey ||
                    event.ctrlKey ||
                    event.shiftKey ||
                    event.altKey ||
                    event.button !== 0
                  ) return;
                  event.preventDefault();
                  onNavigate(getCollectionPath(category));
                }}
                className="p-5 bg-[#FFF9F5] border border-[#EADBD2] hover:border-[#C6A15B] transition-colors"
              >
                <span className="font-serif text-xl text-[#3B2328]">{category}</span>
                <span className="block mt-2 text-xs text-[#765B60]">
                  Explore collection →
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="py-14 sm:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-[11px] uppercase tracking-[0.2em] text-[#C6A15B] font-semibold mb-3">
            Online ordering
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#3B2328]">
            Ordering Resin Art in Pondicherry
          </h2>
          <div className="mt-5 space-y-4 text-sm sm:text-base text-[#765B60] leading-relaxed">
            <p>
              Heaven Eleven is an online customised gifting brand offering resin
              creations for customers in Pondicherry. Browse the products on our
              website, select a design and send your enquiry through WhatsApp.
              You can discuss product details and personalisation online.
            </p>
            <p>
              Share any preferred names, initials, colours, photographs or
              personalisation ideas. Product pricing and crafting details can
              be confirmed during your enquiry.
            </p>
            <p>
              Heaven Eleven accepts online orders for delivery within Pondicherry.
              Contact us to discuss your selected product, order requirements and
              suitable delivery arrangements.
            </p>
          </div>

          <a
            href={enquiryUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 mt-7 px-6 py-3 rounded-full bg-[#713D46] text-[#FFF9F5] text-xs uppercase tracking-[0.14em] font-medium hover:bg-[#5b2f37] transition-colors"
          >
            <MessageCircle className="w-4 h-4" />
            Discuss Your Custom Order
          </a>
        </div>
      </section>

      <section className="py-14 sm:py-20 bg-[#F7D5D2]/20 border-t border-[#EADBD2]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-[11px] uppercase tracking-[0.2em] text-[#C6A15B] font-semibold mb-3">
            Frequently asked questions
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#3B2328] mb-8">
            Resin Art FAQs
          </h2>

          <div className="divide-y divide-[#EADBD2] border-y border-[#EADBD2]">
            {faqs.map((faq) => (
              <details key={faq.question} className="group py-5">
                <summary className="cursor-pointer list-none flex items-center justify-between gap-4 font-medium text-[#3B2328]">
                  <span>{faq.question}</span>
                  <span className="text-[#C6A15B] text-xl transition-transform group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="mt-3 pr-8 text-sm text-[#765B60] leading-relaxed">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export default ResinArtPondicherryPage;
