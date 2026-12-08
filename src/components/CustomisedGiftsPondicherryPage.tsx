import { MessageCircle, Sparkles, ChevronRight, Gift, Heart, PackageCheck } from 'lucide-react';
import { BRAND_CONFIG, buildWhatsAppUrl } from '../config/brand';
import { PRODUCTS, Product, ProductCategory, getCollectionPath } from '../data/products';
import { ProductCard } from './ProductCard';
import { CornerChainSwag } from './BoutiqueGraphics';

interface CustomisedGiftsPondicherryPageProps {
  onNavigate: (path: string) => void;
  onSelectProduct: (product: Product) => void;
}

const giftCategories: ProductCategory[] = [
  'Customised Gifts',
  'Pipe Cleaner Flowers',
  'Handmade Bouquets',
  'Chocolate Bouquets',
  'Resin Frames',
  'Resin Keychains',
  'Resin Bracelets',
  'Resin Earrings',
  'Resin Chains',
  'Resin Art',
];

const faqs = [
  {
    question: 'Where can I find customised gifts in Pondicherry?',
    answer:
      'Explore the Heaven Eleven online catalogue for personalised resin keepsakes, photo frames, handmade bouquets, chocolate bouquets and more. Browse the designs and contact us through WhatsApp to discuss your requirements.',
  },
  {
    question: 'What types of personalised gifts are available?',
    answer:
      'Our catalogue includes couple photo resin plaques, pressed-floral jewellery, alphabet keychains, preserved-flower photo frames, Polaroid bouquets, Ferrero Rocher bouquets and Dairy Milk chocolate bouquets.',
  },
  {
    question: 'Can I customise a gift with a name, photo or message?',
    answer:
      'Selected products offer personalisation such as names, initials, photographs, dates, floral colours, wrapping themes and message cards. Options depend on the product design and can be discussed through WhatsApp.',
  },
  {
    question: 'Does Heaven Eleven accept online gift orders in Pondicherry?',
    answer:
      'Yes. Heaven Eleven is an online customised gifting brand. You can browse the website, select a product and contact us through WhatsApp to discuss your order.',
  },
  {
    question: 'Is delivery available in Pondicherry?',
    answer:
      'Heaven Eleven accepts online orders for delivery within Pondicherry. Contact us with your selected product and requirements to discuss suitable delivery arrangements.',
  },
  {
    question: 'How can I know the price and availability of a gift?',
    answer:
      'Pricing and availability may vary depending on the product and personalisation. Send us your preferred design through WhatsApp to confirm the current details and receive a quotation.',
  },
];

const occasions = [
  {
    title: 'Birthdays',
    description: 'Personalised Polaroid bouquets, chocolate bouquets and thoughtful keepsakes.',
    icon: Gift,
  },
  {
    title: 'Anniversaries',
    description: 'Couple photo plaques, preserved-flower frames and memory-inspired gifts.',
    icon: Heart,
  },
  {
    title: 'Weddings & Engagements',
    description: 'Custom couple keepsakes featuring photographs, names and special dates.',
    icon: Sparkles,
  },
  {
    title: 'Celebrations & Return Gifts',
    description: 'Alphabet keychains, floral resin creations and personalised gift ideas.',
    icon: PackageCheck,
  },
];

export function CustomisedGiftsPondicherryPage({
  onNavigate,
  onSelectProduct,
}: CustomisedGiftsPondicherryPageProps) {
  const enquiryUrl = buildWhatsAppUrl(
    'Hello Heaven Eleven! I am looking for customised gifts in Pondicherry. Could you share the available designs, personalisation options and order details?'
  );

  const navigateToCollection = (category: ProductCategory) => {
    onNavigate(getCollectionPath(category));
  };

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
                Customised Gifts in Pondicherry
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
              Customised Gifts in Pondicherry for Every Special Moment
            </h1>

            <p className="text-base sm:text-lg text-[#765B60] leading-relaxed">
              Looking for personalised gifts in Pondicherry? Discover thoughtful
              creations at Heaven Eleven, from handmade bouquets and chocolate
              bouquets to resin photo frames, floral keychains and personalised
              keepsakes. Explore our online collection and find something meaningful
              for every celebration.
            </p>

            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href="#gift-collection"
                className="inline-flex items-center justify-center px-6 py-3 rounded-full bg-[#713D46] text-[#FFF9F5] text-xs uppercase tracking-[0.14em] font-medium hover:bg-[#5b2f37] transition-colors"
              >
                Explore Gift Collection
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

      <section id="gift-collection" className="py-14 sm:py-20 scroll-mt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#C6A15B] font-semibold mb-3">
              The Heaven Eleven collection
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#3B2328]">
              Thoughtful Gifts, Made Personal
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#765B60] leading-relaxed">
              Explore our collection of personalised gifts, handcrafted resin
              creations, floral arrangements and chocolate bouquets. Each design
              has its own personalisation possibilities. Contact us to check current
              availability and discuss your preferred details.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {PRODUCTS.map((product) => (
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
              Browse by collection
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#3B2328]">
              Find a Gift That Feels Just Right
            </h2>
            <p className="mt-4 text-sm sm:text-base text-[#765B60] leading-relaxed">
              From sweet surprises to lasting keepsakes, browse the Heaven Eleven
              collections to discover different styles of customised gifting.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-10">
            {giftCategories.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => navigateToCollection(category)}
                className="p-5 text-left bg-[#FFF9F5] border border-[#EADBD2] hover:border-[#C6A15B] transition-colors"
              >
                <span className="font-serif text-xl text-[#3B2328]">{category}</span>
                <span className="block mt-2 text-xs text-[#765B60]">
                  Explore collection →
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-10">
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#C6A15B] font-semibold mb-3">
              Gifts for every occasion
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#3B2328]">
              Make Every Celebration More Meaningful
            </h2>
            <p className="mt-4 text-sm sm:text-base text-[#765B60] leading-relaxed">
              The best gifts carry a personal touch. Explore designs that can be
              personalised for the people and milestones that matter to you.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {occasions.map(({ title, description, icon: Icon }) => (
              <div
                key={title}
                className="flex gap-4 p-6 bg-white border border-[#EADBD2]"
              >
                <div className="shrink-0 w-11 h-11 rounded-full bg-[#F7D5D2]/35 flex items-center justify-center">
                  <Icon className="w-5 h-5 text-[#A87563]" />
                </div>
                <div>
                  <h3 className="font-serif text-xl text-[#3B2328]">{title}</h3>
                  <p className="mt-2 text-sm text-[#765B60] leading-relaxed">
                    {description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-14 sm:py-20 bg-[#EADBD2]/30 border-y border-[#EADBD2]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-[11px] uppercase tracking-[0.2em] text-[#C6A15B] font-semibold mb-3">
            Simple online ordering
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#3B2328]">
            Order Customised Gifts Online in Pondicherry
          </h2>

          <div className="mt-5 space-y-4 text-sm sm:text-base text-[#765B60] leading-relaxed">
            <p>
              Heaven Eleven is an online customised gifting brand offering
              personalised creations for customers in Pondicherry. Browse the
              website, explore the available designs and choose a gift that suits
              your occasion.
            </p>
            <p>
              Send your product enquiry through WhatsApp. You can discuss available
              personalisation options such as photographs, names, initials, dates,
              colours and message cards, depending on the selected design.
            </p>
            <p>
              Heaven Eleven accepts online orders for delivery within Pondicherry.
              Contact us to confirm product availability, pricing, order details
              and suitable delivery arrangements before placing your order.
            </p>
          </div>

          <a
            href={enquiryUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 mt-7 px-6 py-3 rounded-full bg-[#713D46] text-[#FFF9F5] text-xs uppercase tracking-[0.14em] font-medium hover:bg-[#5b2f37] transition-colors"
          >
            <MessageCircle className="w-4 h-4" />
            Discuss Your Gift
          </a>
        </div>
      </section>

      <section className="py-14 sm:py-20 bg-[#F7D5D2]/20 border-t border-[#EADBD2]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-[11px] uppercase tracking-[0.2em] text-[#C6A15B] font-semibold mb-3">
            Frequently asked questions
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#3B2328] mb-8">
            Customised Gifts in Pondicherry – FAQs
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

export default CustomisedGiftsPondicherryPage;
