import { MouseEvent, useState } from 'react';
import { Menu, MessageCircle, X } from 'lucide-react';
import { BRAND_CONFIG, buildWhatsAppUrl } from '../config/brand';
import { InstagramIcon } from './InstagramIcon';
import { PictureImage } from './PictureImage';

const NAV_LINKS = [
  { label: 'Collections', href: '/#collections' },
  { label: 'Catalogue', href: '/#catalogue' },
  { label: 'Custom Orders', href: '/#custom-orders' },
  { label: 'Gallery', href: '/#gallery' },
  { label: 'About', href: '/#about' },
  { label: 'Customised Gifts', href: '/customised-gifts-pondicherry' },
];

interface NavbarProps {
  onNavigate?: (path: string) => void;
}

export function Navbar({ onNavigate }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const generalWhatsAppUrl = buildWhatsAppUrl(
    'Hello Heaven Eleven, I would like to enquire about your handmade gifts.'
  );

  const handleNavClick = (event: MouseEvent<HTMLAnchorElement>, href: string) => {
    if (!onNavigate || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) {
      return;
    }
    event.preventDefault();
    setMobileOpen(false);
    onNavigate(href);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#FFF9F5]/95 backdrop-blur-sm border-b border-[#EADBD2]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="h-20 flex items-center justify-between gap-4 lg:gap-6">
          {/* Brand Logo */}
          <a
            href="/"
            onClick={(e) => handleNavClick(e, '/')}
            className="flex items-center gap-2.5 sm:gap-3.5 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#85662B] focus-visible:ring-offset-2 rounded-sm min-w-0 lg:shrink-0"
          >
            <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full overflow-hidden border border-[#C6A15B]/60 bg-[#F7D5D2] shrink-0 transition-transform duration-300 group-hover:scale-[1.03]">
              <PictureImage
                src={BRAND_CONFIG.logoPath}
                alt="Heaven Eleven Official Logo"
                loading="eager"
                width={48}
                height={48}
                sizes="48px"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex flex-col min-w-0">
              <span className="font-serif text-base sm:text-xl lg:text-2xl font-semibold tracking-[0.05em] sm:tracking-[0.06em] text-[#713D46] leading-none whitespace-nowrap">
                HEAVEN ELEVEN
              </span>
              <span className="text-[9px] sm:text-[10px] tracking-[0.16em] sm:tracking-[0.22em] uppercase text-[#765B60] mt-1 whitespace-nowrap">
                Handmade Gifting
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-5 xl:gap-7" aria-label="Primary Navigation">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="text-xs xl:text-sm font-medium tracking-wide text-[#3B2328] hover:text-[#713D46] transition-colors whitespace-nowrap relative after:content-[''] after:absolute after:left-0 after:-bottom-1 after:w-0 after:h-[1px] after:bg-[#C6A15B] hover:after:w-full after:transition-all after:duration-300"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden lg:flex items-center gap-3 shrink-0">
            <a
              href={BRAND_CONFIG.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-full border border-[#EADBD2] text-[#713D46] hover:border-[#C6A15B] hover:bg-[#F7D5D2]/30 transition-colors"
              aria-label="Follow Heaven Eleven on Instagram"
              title={`Instagram ${BRAND_CONFIG.instagramHandle}`}
            >
              <InstagramIcon className="w-4 h-4" />
            </a>
            <a
              href={generalWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#713D46] text-[#FFF9F5] text-xs font-medium tracking-[0.08em] uppercase hover:bg-[#5b2f37] transition-colors border border-[#713D46] whitespace-nowrap shrink-0"
            >
              <MessageCircle className="w-3.5 h-3.5 text-[#F7D5D2]" />
              <span>Order on WhatsApp</span>
            </a>
          </div>

          {/* Mobile & Tablet Actions */}
          <div className="flex lg:hidden items-center gap-2 shrink-0">
            <a
              href={generalWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 sm:px-4 py-2 rounded-full bg-[#713D46] text-[#FFF9F5] text-xs font-medium whitespace-nowrap"
              aria-label="Order on WhatsApp"
            >
              <MessageCircle className="w-3.5 h-3.5 text-[#F7D5D2]" />
              <span>WhatsApp</span>
            </a>
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="p-2 rounded-full border border-[#EADBD2] text-[#713D46] hover:bg-[#F7D5D2]/30 transition-colors"
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-[#EADBD2] bg-[#FFF9F5]">
          <nav
            className="max-w-7xl mx-auto px-4 py-5 flex flex-col gap-3"
            aria-label="Mobile Navigation"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="py-2.5 px-2 text-base font-serif tracking-wide text-[#3B2328] hover:text-[#713D46] border-b border-[#EADBD2]/60 last:border-b-0"
              >
                {link.label}
              </a>
            ))}
            <div className="pt-3 flex items-center gap-3">
              <a
                href={BRAND_CONFIG.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-full border border-[#EADBD2] text-[#713D46] text-xs font-medium uppercase tracking-wider"
              >
                <InstagramIcon className="w-4 h-4" />
                <span>{BRAND_CONFIG.instagramHandle}</span>
              </a>
              <a
                href={generalWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-full bg-[#713D46] text-[#FFF9F5] text-xs font-medium uppercase tracking-wider"
              >
                <MessageCircle className="w-4 h-4 text-[#F7D5D2]" />
                <span>WhatsApp</span>
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
