import { MessageCircle } from 'lucide-react';
import { BRAND_CONFIG, buildWhatsAppUrl } from '../config/brand';
import { InstagramIcon } from './InstagramIcon';
import { CornerChainSwag, GoldChainCircleWrap } from './BoutiqueGraphics';
import { PictureImage } from './PictureImage';
import { Reveal } from './Reveal';

export function AboutSection() {
  const studioEnquiryUrl = buildWhatsAppUrl(
    'Hello Heaven Eleven, I would love to learn more about your custom handmade gifts.'
  );

  return (
    <section id="about" className="py-16 sm:py-24 bg-[#EADBD2]/35 border-y border-[#EADBD2]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Brand Emblem Showcase Wrapped in Orbiting Gold Chain */}
          <Reveal className="lg:col-span-5 flex justify-center">
            <div className="relative w-full max-w-sm bg-[#FFF9F5] border border-[#C6A15B]/60 p-8 sm:p-10 flex flex-col items-center text-center shadow-sm overflow-hidden">
              <CornerChainSwag position="top-left" />
              <CornerChainSwag position="bottom-right" />

              <GoldChainCircleWrap sizeClass="w-52 h-52 sm:w-60 sm:h-60">
                  <PictureImage
                    src={BRAND_CONFIG.logoPath}
                    alt="Official Heaven Eleven circular blush pink and champagne gold emblem"
                    loading="lazy"
                    width={240}
                    height={240}
                    sizes="(max-width: 640px) 208px, 240px"
                    className="w-full h-full object-cover"
                  />
              </GoldChainCircleWrap>

              <p className="font-serif text-2xl text-[#713D46] mt-5 tracking-wide">
                {BRAND_CONFIG.name}
              </p>
              <p className="text-xs uppercase tracking-[0.2em] text-[#765B60] mt-1">
                {BRAND_CONFIG.tagline}
              </p>
            </div>
          </Reveal>

          {/* Honest Brand Introduction */}
          <Reveal delayMs={120} className="lg:col-span-7 space-y-6">
            <div>
              <span className="text-[11px] uppercase tracking-[0.22em] text-[#85662B] font-semibold">
                Our Story
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium text-[#3B2328] mt-2">
                About Heaven Eleven
              </h2>
            </div>

            <div className="space-y-4 text-base text-[#765B60] leading-relaxed">
              <p>
                Heaven Eleven is a Pondicherry-based online customised gifting brand founded by Janani, dedicated to
                turning cherished moments into lasting keepsakes. Explore personalised gifts,
                resin frames, botanical resin chains, alphabet keychains, chocolate bouquets,
                and Polaroid arrangements, thoughtfully created for special occasions.
              </p>
              <p>
                Because the most meaningful gifts are never one-size-fits-all, each piece is made to
                order around your story — whether that means preserving special blooms, wrapping
                favourite chocolates in pastel ribbon, or inscribing names and dates in gold script.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 pt-4 border-t border-[#EADBD2]">
              <div>
                <h3 className="font-serif text-lg font-medium text-[#713D46]">Bespoke by Design</h3>
                <p className="text-xs text-[#765B60] mt-1 leading-relaxed">
                  Custom palettes, inscriptions, and photograph layouts tailored to your occasion.
                </p>
              </div>
              <div>
                <h3 className="font-serif text-lg font-medium text-[#713D46]">Thoughtful Craft</h3>
                <p className="text-xs text-[#765B60] mt-1 leading-relaxed">
                  Carefully finished pieces packaged with signature Heaven Eleven presentation.
                </p>
              </div>
              <div>
                <h3 className="font-serif text-lg font-medium text-[#713D46]">Personal Guidance</h3>
                <p className="text-xs text-[#765B60] mt-1 leading-relaxed">
                  Personalised online enquiries and ordering through WhatsApp, with courier delivery.
                </p>
              </div>
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-4">
              <a
                href={BRAND_CONFIG.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-[#C6A15B] text-[#713D46] text-xs uppercase tracking-[0.14em] font-medium hover:bg-[#F7D5D2]/35 transition-colors"
              >
                <InstagramIcon className="w-4 h-4" />
                <span>Visit {BRAND_CONFIG.instagramHandle}</span>
              </a>
              <a
                href={studioEnquiryUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#713D46] text-[#FFF9F5] text-xs uppercase tracking-[0.14em] font-medium hover:bg-[#5b2f37] transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-[#F7D5D2]" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
