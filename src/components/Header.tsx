import { useState } from 'react';
import { MapPin, Phone, MessageSquare, Menu, X } from 'lucide-react';

interface HeaderProps {
  activeSection: string;
  onOpenWhatsApp: () => void;
  onSelectSection?: (sectionId: string) => void;
}

const NAV_ITEMS = [
  { id: 'top', label: 'Home', href: '#top' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'products', label: 'Products', href: '#products' },
  { id: 'services', label: 'Services', href: '#services' },
  { id: 'industries', label: 'Projects', href: '#industries' },
  { id: 'quote-form', label: 'Contact', href: '#quote-form' },
];

export function Header({
  activeSection,
  onOpenWhatsApp,
  onSelectSection,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (id: string) => {
    setMobileMenuOpen(false);
    onSelectSection?.(id);
  };

  return (
    <>
      {/* Top Contact Utility Bar (scrolls naturally so sticky header stays compact on mobile) */}
      <div className="bg-light-primary text-light-on-primary border-b border-light-primary-container">
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-page-margin py-2 flex flex-wrap items-center justify-between gap-gutter-sm">
          <div className="flex items-center gap-gutter-sm">
            <MapPin
              className="w-4 h-4 text-industrial-orange shrink-0"
              aria-hidden="true"
            />
            <span className="font-label text-[12px] leading-4 tracking-[0.4px] font-semibold text-light-on-primary-container">
              Dhaka, Bangladesh — Industrial &amp; Commercial Power Division
            </span>
          </div>
          <div className="flex items-center gap-gutter-lg">
            <a
              href="tel:+8801700000000"
              className="inline-flex items-center gap-gutter-xs font-label text-[12px] leading-4 tracking-[0.4px] font-semibold text-light-on-primary hover:text-industrial-orange transition-colors duration-150 whitespace-nowrap shrink-0"
            >
              <Phone className="w-3.5 h-3.5" aria-hidden="true" />
              <span className="tabular-nums">+880 1700-000000</span>
            </a>
            <button
              type="button"
              onClick={onOpenWhatsApp}
              className="inline-flex items-center gap-gutter-xs font-label text-[12px] leading-4 tracking-[0.4px] font-semibold text-industrial-orange hover:text-light-on-primary transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <MessageSquare className="w-3.5 h-3.5" aria-hidden="true" />
              <span>WhatsApp Support</span>
            </button>
          </div>
        </div>
      </div>

      {/* Sticky 3-Zone Header */}
      <header className="sticky top-0 z-50 bg-light-surface border-b border-light-outline-variant shadow-sm">
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-page-margin h-16 lg:h-20 flex items-center justify-between gap-8">
          {/* Zone 1: Brand Logo */}
          <a
            href="#top"
            onClick={() => handleNavClick('top')}
            className="flex items-center gap-3 shrink-0 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary rounded-sm"
          >
            <div className="w-9 h-9 lg:w-10 lg:h-10 rounded-sm bg-light-primary flex items-center justify-center shrink-0">
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M13 2L4 14H11L10 22L20 10H13L13 2Z"
                  fill="#F28C28"
                />
              </svg>
            </div>
            <div className="flex flex-col">
              <span className="font-headline text-[17px] lg:text-[18px] font-semibold text-light-primary tracking-tight leading-none">
                SUPTI POWER
              </span>
              <span className="font-label text-[11px] lg:text-[12px] font-semibold text-light-on-surface-variant tracking-wider uppercase mt-0.5 leading-none">
                ENGINEERING
              </span>
            </div>
          </a>

          {/* Zone 2: Desktop Navigation Links */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-7"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={() => handleNavClick(item.id)}
                  className={`font-label text-[14px] leading-5 font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 pb-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary rounded-sm ${
                    isActive
                      ? 'text-light-primary border-b-2 border-industrial-orange'
                      : 'text-light-on-surface-variant hover:text-light-primary border-b-2 border-transparent'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* Zone 3: Primary Action + Mobile Trigger */}
          <div className="flex items-center gap-3 shrink-0">
            <a
              href="#quote-form"
              onClick={() => handleNavClick('quote-form')}
              className="hidden sm:inline-flex items-center justify-center px-6 py-3 rounded-sm bg-industrial-orange text-on-industrial-orange font-label text-[14px] leading-5 font-semibold hover:bg-light-secondary hover:text-light-on-secondary transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
            >
              Request a Quote
            </a>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={
                mobileMenuOpen
                  ? 'Close navigation menu'
                  : 'Open navigation menu'
              }
              aria-expanded={mobileMenuOpen}
              className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-sm border border-light-outline-variant bg-light-surface text-light-primary hover:bg-light-surface-container-low transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5" aria-hidden="true" />
              ) : (
                <Menu className="w-5 h-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-light-outline-variant bg-light-surface px-gutter-md py-gutter-md">
            <nav
              className="flex flex-col gap-gutter-sm"
              aria-label="Mobile Navigation"
            >
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={item.href}
                    onClick={() => handleNavClick(item.id)}
                    className={`px-3 py-2.5 rounded-sm font-label text-[14px] font-semibold transition-colors ${
                      isActive
                        ? 'bg-light-surface-container-low text-light-primary'
                        : 'text-light-on-surface-variant hover:bg-light-surface-container-low hover:text-light-primary'
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}
              <a
                href="#quote-form"
                onClick={() => handleNavClick('quote-form')}
                className="mt-2 inline-flex items-center justify-center px-6 py-3 rounded-sm bg-industrial-orange text-on-industrial-orange font-label text-[14px] font-semibold"
              >
                Request a Quote
              </a>
            </nav>
          </div>
        )}
      </header>
    </>
  );
}
