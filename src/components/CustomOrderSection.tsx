import { FormEvent, useEffect, useState } from 'react';
import { Check, Copy, ExternalLink, MessageCircle, Sparkles } from 'lucide-react';
import { COLLECTIONS, ProductCategory } from '../data/products';
import {
  BRAND_CONFIG,
  INPUT_LIMITS,
  buildCustomOrderWhatsAppUrl,
  isSafeWhatsAppUrl,
  sanitizeUserInput,
} from '../config/brand';
import { CornerChainSwag } from './BoutiqueGraphics';
import { Reveal } from './Reveal';

interface CustomOrderSectionProps {
  preselectedCategory: ProductCategory;
}

const OCCASIONS = [
  'Birthday',
  'Anniversary',
  'Wedding / Engagement',
  'Housewarming',
  'Festive Gifting',
  'Return Gifts / Events',
  'Just Because',
  'Other',
];

export function CustomOrderSection({ preselectedCategory }: CustomOrderSectionProps) {
  const [customerName, setCustomerName] = useState('');
  const [category, setCategory] = useState<ProductCategory>(preselectedCategory);
  const [occasion, setOccasion] = useState('Birthday');
  const [deliveryDate, setDeliveryDate] = useState('');
  const [requirements, setRequirements] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [submittedEnquiry, setSubmittedEnquiry] = useState<{
    url: string;
    message: string;
  } | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setCategory(preselectedCategory);
  }, [preselectedCategory]);

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();

    const cleanName = sanitizeUserInput(customerName, INPUT_LIMITS.customerName);
    const cleanRequirements = sanitizeUserInput(requirements, INPUT_LIMITS.requirements, {
      allowNewlines: true,
    });

    if (!cleanName) {
      setErrorMessage('Please enter your name so we can personalise your enquiry.');
      return;
    }

    if (!cleanRequirements) {
      setErrorMessage('Please share a brief note about your customisation requirements.');
      return;
    }

    const validCategory = COLLECTIONS.some((item) => item.id === category)
      ? category
      : 'Customised Gifts';
    const validOccasion = OCCASIONS.includes(occasion) ? occasion : 'Other';
    const validDate =
      !deliveryDate || /^\d{4}-\d{2}-\d{2}$/.test(deliveryDate) ? deliveryDate : '';

    setErrorMessage('');
    const result = buildCustomOrderWhatsAppUrl({
      customerName: cleanName,
      category: validCategory,
      occasion: validOccasion,
      deliveryDate: validDate,
      requirements: cleanRequirements,
    });

    if (!isSafeWhatsAppUrl(result.url)) {
      setErrorMessage('Unable to construct a valid WhatsApp link. Please contact us directly.');
      return;
    }

    setSubmittedEnquiry(result);
    window.open(result.url, '_blank', 'noopener,noreferrer');
  };

  const handleCopyMessage = async () => {
    if (!submittedEnquiry) return;
    try {
      await navigator.clipboard.writeText(submittedEnquiry.message);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="custom-orders"
      className="py-16 sm:py-24 bg-[#F7D5D2]/30 border-t border-[#EADBD2]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Editorial Intro */}
          <Reveal className="lg:col-span-5 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FFF9F5] border border-[#C6A15B]/50 text-[#713D46]">
              <Sparkles className="w-3.5 h-3.5 text-[#C6A15B]" />
              <span className="text-[11px] uppercase tracking-[0.2em] font-medium">
                Bespoke Personalisation
              </span>
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium text-[#3B2328] leading-tight">
              Made Especially for You.
            </h2>

            <p className="text-base text-[#765B60] leading-relaxed">
              Have a particular colour palette, photograph, name engraving, or celebration date in
              mind? Share your preferences below and we will open a pre-filled WhatsApp chat so we
              can craft your gift together.
            </p>

            <div className="bg-[#FFF9F5] border border-[#EADBD2] p-6 space-y-4">
              <h3 className="font-serif text-xl text-[#713D46]">How Custom Ordering Works</h3>
              <ol className="space-y-3 text-sm text-[#765B60]">
                <li className="flex gap-3">
                  <span className="font-serif text-base font-semibold text-[#85662B]">01.</span>
                  <span>Choose your gift category, occasion, and preferred delivery date.</span>
                </li>
                <li className="flex gap-3">
                  <span className="font-serif text-base font-semibold text-[#85662B]">02.</span>
                  <span>Describe names, colours, florals, or photo ideas you wish to include.</span>
                </li>
                <li className="flex gap-3">
                  <span className="font-serif text-base font-semibold text-[#85662B]">03.</span>
                  <span>
                    Send the generated enquiry on WhatsApp ({BRAND_CONFIG.whatsappDisplay}) to confirm pricing, photos, and timeline.
                  </span>
                </li>
              </ol>
            </div>
          </Reveal>

          {/* Right Custom Order Form */}
          <Reveal delayMs={120} className="relative lg:col-span-7 bg-[#FFF9F5] border border-[#C6A15B]/60 p-6 sm:p-8 lg:p-10 shadow-sm overflow-hidden">
            <CornerChainSwag position="top-left" />
            <CornerChainSwag position="bottom-right" />
            <form onSubmit={handleSubmit} className="relative z-10 space-y-5" noValidate>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="custom-name"
                    className="block text-xs uppercase tracking-[0.14em] text-[#713D46] font-semibold mb-2"
                  >
                    Your Name <span className="text-[#85662B]">*</span>
                  </label>
                  <input
                    id="custom-name"
                    type="text"
                    required
                    maxLength={INPUT_LIMITS.customerName}
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="Enter your name"
                    className="w-full px-4 py-3 bg-[#FFF9F5] border border-[#EADBD2] text-sm text-[#3B2328] placeholder:text-[#765B60] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#85662B] focus:border-[#85662B]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="custom-category"
                    className="block text-xs uppercase tracking-[0.14em] text-[#713D46] font-semibold mb-2"
                  >
                    Product Category <span className="text-[#85662B]">*</span>
                  </label>
                  <select
                    id="custom-category"
                    value={category}
                    onChange={(e) => setCategory(e.target.value as ProductCategory)}
                    className="w-full px-4 py-3 bg-[#FFF9F5] border border-[#EADBD2] text-sm text-[#3B2328] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#85662B] focus:border-[#85662B]"
                  >
                    {COLLECTIONS.map((item) => (
                      <option key={item.id} value={item.id}>
                        {item.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="custom-occasion"
                    className="block text-xs uppercase tracking-[0.14em] text-[#713D46] font-semibold mb-2"
                  >
                    Occasion
                  </label>
                  <select
                    id="custom-occasion"
                    value={occasion}
                    onChange={(e) => setOccasion(e.target.value)}
                    className="w-full px-4 py-3 bg-[#FFF9F5] border border-[#EADBD2] text-sm text-[#3B2328] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#85662B] focus:border-[#85662B]"
                  >
                    {OCCASIONS.map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="custom-date"
                    className="block text-xs uppercase tracking-[0.14em] text-[#713D46] font-semibold mb-2"
                  >
                    Preferred Delivery Date
                  </label>
                  <input
                    id="custom-date"
                    type="date"
                    value={deliveryDate}
                    onChange={(e) => setDeliveryDate(e.target.value)}
                    className="w-full px-4 py-3 bg-[#FFF9F5] border border-[#EADBD2] text-sm text-[#3B2328] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#85662B] focus:border-[#85662B]"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="custom-requirements"
                  className="block text-xs uppercase tracking-[0.14em] text-[#713D46] font-semibold mb-2"
                >
                  Customisation Requirements <span className="text-[#85662B]">*</span>
                </label>
                <textarea
                  id="custom-requirements"
                  rows={4}
                  required
                  maxLength={INPUT_LIMITS.requirements}
                  value={requirements}
                  onChange={(e) => setRequirements(e.target.value)}
                  placeholder="Share preferred colours, names/dates to include, whether you will send photos, or any design inspiration..."
                  className="w-full px-4 py-3 bg-[#FFF9F5] border border-[#EADBD2] text-sm text-[#3B2328] placeholder:text-[#765B60] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#85662B] focus:border-[#85662B]"
                />
                <div className="mt-1.5 flex items-center justify-between text-[11px] text-[#765B60]">
                  <span>No personal data is stored on this site — sent directly via WhatsApp.</span>
                  <span>
                    {requirements.length}/{INPUT_LIMITS.requirements}
                  </span>
                </div>
              </div>

              {errorMessage && (
                <p role="alert" className="text-xs font-medium text-[#713D46] bg-[#F7D5D2]/50 px-4 py-2.5 border border-[#713D46]/20">
                  {errorMessage}
                </p>
              )}

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2.5 py-4 px-7 rounded-full bg-[#713D46] text-[#FFF9F5] text-sm font-medium tracking-wide hover:bg-[#5b2f37] transition-colors cursor-pointer"
              >
                <MessageCircle className="w-4 h-4 text-[#F7D5D2]" />
                <span>Send Custom Enquiry on WhatsApp</span>
              </button>
            </form>

            {submittedEnquiry && (
              <div className="mt-6 p-5 bg-[#EADBD2]/30 border border-[#C6A15B]/50 space-y-3">
                <p className="text-xs uppercase tracking-[0.14em] text-[#713D46] font-semibold">
                  Enquiry Prepared for WhatsApp
                </p>
                <pre className="text-xs text-[#3B2328] whitespace-pre-wrap font-sans bg-[#FFF9F5] p-3.5 border border-[#EADBD2]">
                  {submittedEnquiry.message}
                </pre>
                <div className="flex flex-wrap gap-3">
                  <a
                    href={submittedEnquiry.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#713D46] text-[#FFF9F5] text-xs font-medium hover:bg-[#5b2f37] transition-colors"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    <span>Open WhatsApp</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyMessage}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-[#C6A15B] text-[#713D46] text-xs font-medium hover:bg-[#F7D5D2]/30 transition-colors cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check className="w-3.5 h-3.5" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copy Message</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            )}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
