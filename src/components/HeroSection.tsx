import { ArrowRight, Sparkles } from 'lucide-react';
import { BRAND_CONFIG } from '../config/brand';
import { CornerChainSwag, GoldChainCircleWrap } from './BoutiqueGraphics';
import { PictureImage } from './PictureImage';

export function HeroSection() {
  return (
    <section
      id="top"
      className="relative overflow-hidden bg-[#FFF9F5]"
    >
      {/* Subtle luxury editorial backdrop bands */}
      <div
        className="pointer-events-none absolute top-0 right-0 w-full lg:w-[46%] h-full bg-[#F7D5D2]/22 border-l border-[#EADBD2]/60"
        aria-hidden="true"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-22">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Editorial Column */}
          <div className="lg:col-span-6 space-y-7 text-center lg:text-left">
            <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-[#F7D5D2]/50 border border-[#C6A15B]/50 text-[#713D46]">
              <Sparkles className="w-3.5 h-3.5 text-[#C6A15B] animate-gold-pulse" />
              <span className="text-[11px] uppercase tracking-[0.2em] font-medium">
                {BRAND_CONFIG.tagline}
              </span>
            </div>

            <h1 className="font-serif text-4xl sm:text-5xl lg:text-[3.65rem] font-medium tracking-tight text-[#3B2328] leading-[1.08]">
              Heaven Eleven
              <span className="block text-[#713D46] italic font-normal mt-1.5 text-3xl sm:text-4xl lg:text-[2.65rem]">
                Customised Gifts, Resin Art &amp; Bouquets
              </span>
            </h1>

            <p className="text-base sm:text-lg text-[#765B60] leading-relaxed max-w-xl mx-auto lg:mx-0">
              {BRAND_CONFIG.subTagline}
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center lg:justify-start gap-4 pt-2">
              <a
                href="#collections"
                className="group inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full bg-[#713D46] text-[#FFF9F5] text-sm font-medium tracking-wide hover:bg-[#5b2f37] transition-all duration-300 shadow-sm hover:shadow-md"
              >
                <span>Explore Collections</span>
                <ArrowRight className="w-4 h-4 text-[#F7D5D2] transition-transform duration-300 group-hover:translate-x-1" />
              </a>
              <a
                href="#custom-orders"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full border border-[#C6A15B] bg-[#FFF9F5]/80 text-[#713D46] text-sm font-medium tracking-wide hover:bg-[#F7D5D2]/40 transition-colors"
              >
                <span>Create Your Custom Gift</span>
              </a>
            </div>

            {/* Subtle Brand Pillars */}
            <div className="pt-6 border-t border-[#EADBD2] grid grid-cols-3 gap-4 max-w-lg mx-auto lg:mx-0 text-left">
              <div>
                <p className="font-serif text-lg font-semibold text-[#713D46]">Resin &amp; Floral</p>
                <p className="text-xs text-[#765B60] mt-0.5">Art, chains, frames &amp; keychains</p>
              </div>
              <div>
                <p className="font-serif text-lg font-semibold text-[#713D46]">Sweet Bouquets</p>
                <p className="text-xs text-[#765B60] mt-0.5">Chocolate &amp; Polaroid wraps</p>
              </div>
              <div>
                <p className="font-serif text-lg font-semibold text-[#713D46]">Direct Order</p>
                <p className="text-xs text-[#765B60] mt-0.5">Crafted via WhatsApp</p>
              </div>
            </div>
          </div>

          {/* Right Luxury Multi-Frame Stage with Chain-Wrap Graphics & Motion */}
          <div className="lg:col-span-6 relative">
            <div className="relative max-w-xl mx-auto lg:ml-auto bg-[#FFF9F5]/90 border border-[#C6A15B]/55 p-5 sm:p-7 shadow-sm">
              {/* Draped Champagne-Gold Chain Corner Wraps */}
              <CornerChainSwag position="top-left" />
              <CornerChainSwag position="bottom-right" />

              <div className="relative z-10 grid grid-cols-12 gap-4 items-center">
                {/* Primary Hero Portrait */}
                <div className="col-span-7 space-y-4">
                  <div className="border border-[#EADBD2] bg-[#FFF9F5] p-2 shadow-sm animate-float-slow">
                    <div className="aspect-[4/5] overflow-hidden">
                      <PictureImage
                        src="/images/couple-keepsake-resin-plaque.jpg"
                        alt="Customised couple photo and dried floral resin plaque by Heaven Eleven"
                        loading="eager"
                        fetchPriority="high"
                        width={558}
                        height={691}
                        sizes="(max-width: 640px) 44vw, 280px"
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>
                  <div className="border border-[#EADBD2] bg-[#FFF9F5] p-2 shadow-sm hidden sm:block">
                    <div className="aspect-[16/10] overflow-hidden">
                      <PictureImage
                        src="/images/resin-keychain-floral.jpg"
                        alt="Pressed floral custom alphabet resin keychains by Heaven Eleven"
                        loading="eager"
                        width={747}
                        height={1000}
                        sizes="(max-width: 640px) 44vw, 280px"
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>
                </div>

                {/* Secondary Staggered Portrait + Orbiting Gold Chain Seal */}
                <div className="col-span-5 space-y-4">
                  <div className="border border-[#EADBD2] bg-[#FFF9F5] p-2 flex flex-col items-center text-center">
                    <GoldChainCircleWrap sizeClass="w-24 h-24 sm:w-28 sm:h-28">
                      <PictureImage
                        src={BRAND_CONFIG.logoPath}
                        alt="Heaven Eleven Official Emblem framed in gold chain links"
                        loading="eager"
                        width={112}
                        height={112}
                        sizes="(max-width: 640px) 96px, 112px"
                        className="w-full h-full object-cover"
                      />
                    </GoldChainCircleWrap>
                    <span className="mt-1.5 font-serif text-[11px] tracking-[0.18em] uppercase text-[#713D46]">
                      H11 Atelier
                    </span>
                  </div>

                  <div className="border border-[#EADBD2] bg-[#FFF9F5] p-2 shadow-sm animate-float-alt">
                    <div className="aspect-[4/5] overflow-hidden">
                      <PictureImage
                        src="/images/ferrero-rocher-bouquet.jpg"
                        alt="Luxury Ferrero Rocher chocolate bouquet by Heaven Eleven"
                        loading="eager"
                        width={655}
                        height={798}
                        sizes="(max-width: 640px) 30vw, 200px"
                        className="w-full h-full object-cover scale-[1.06]"
                      />
                    </div>
                  </div>

                  <div className="border border-[#EADBD2] bg-[#FFF9F5] p-2 shadow-sm">
                    <div className="aspect-[4/3] overflow-hidden">
                      <PictureImage
                        src="/images/resin-chain-botanical.jpg"
                        alt="Pressed botanical resin chain pendant by Heaven Eleven"
                        loading="eager"
                        width={747}
                        height={1000}
                        sizes="(max-width: 640px) 30vw, 200px"
                        className="w-full h-full object-cover object-center"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
