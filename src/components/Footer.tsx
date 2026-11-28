export function Footer() {
  return (
    <footer className="bg-light-primary text-light-on-primary pt-16 pb-24">
      <div className="max-w-7xl mx-auto px-gutter-md lg:px-page-margin">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter-xl pb-12 border-b border-light-primary-container">
          {/* Brand Column */}
          <div className="flex flex-col gap-gutter-md">
            <div className="flex items-center gap-gutter-sm">
              <div className="w-9 h-9 rounded-sm bg-light-primary-container flex items-center justify-center shrink-0">
                <svg
                  width="20"
                  height="20"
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
              <div>
                <p className="font-headline text-[18px] leading-none font-semibold text-light-on-primary">
                  SUPTI POWER ENGINEERING
                </p>
              </div>
            </div>
            <p className="font-label text-[12px] leading-4 font-semibold text-industrial-orange uppercase tracking-wider">
              Reliable Power. Reliable Performance.
            </p>
            <p className="font-body text-[14px] leading-[22px] text-light-on-primary-container">
              Industrial and commercial diesel generator sales, rental,
              installation, and maintenance solutions across Bangladesh.
            </p>
          </div>

          {/* Quick Links */}
          <div className="flex flex-col gap-gutter-sm">
            <h4 className="font-headline text-[18px] leading-[26px] font-semibold text-light-on-primary mb-2">
              Quick Links
            </h4>
            <a
              href="#top"
              className="font-body text-[14px] leading-[22px] text-light-on-primary-container hover:text-industrial-orange transition-colors"
            >
              Home
            </a>
            <a
              href="#about"
              className="font-body text-[14px] leading-[22px] text-light-on-primary-container hover:text-industrial-orange transition-colors"
            >
              About Us
            </a>
            <a
              href="#products"
              className="font-body text-[14px] leading-[22px] text-light-on-primary-container hover:text-industrial-orange transition-colors"
            >
              Generator Catalogue
            </a>
            <a
              href="#industries"
              className="font-body text-[14px] leading-[22px] text-light-on-primary-container hover:text-industrial-orange transition-colors"
            >
              Industries &amp; Projects
            </a>
            <a
              href="#quote-form"
              className="font-body text-[14px] leading-[22px] text-light-on-primary-container hover:text-industrial-orange transition-colors"
            >
              Contact &amp; Quote
            </a>
          </div>

          {/* Services */}
          <div className="flex flex-col gap-gutter-sm">
            <h4 className="font-headline text-[18px] leading-[26px] font-semibold text-light-on-primary mb-2">
              Products &amp; Services
            </h4>
            <a
              href="#services"
              className="font-body text-[14px] leading-[22px] text-light-on-primary-container hover:text-industrial-orange transition-colors"
            >
              Generator Sales &amp; Supply
            </a>
            <a
              href="#services"
              className="font-body text-[14px] leading-[22px] text-light-on-primary-container hover:text-industrial-orange transition-colors"
            >
              Generator Rental
            </a>
            <a
              href="#services"
              className="font-body text-[14px] leading-[22px] text-light-on-primary-container hover:text-industrial-orange transition-colors"
            >
              Installation &amp; Commissioning
            </a>
            <a
              href="#services"
              className="font-body text-[14px] leading-[22px] text-light-on-primary-container hover:text-industrial-orange transition-colors"
            >
              Servicing &amp; Spare Parts
            </a>
            <a
              href="#services"
              className="font-body text-[14px] leading-[22px] text-light-on-primary-container hover:text-industrial-orange transition-colors"
            >
              Annual Maintenance (AMC)
            </a>
          </div>

          {/* Contact & Social */}
          <div className="flex flex-col gap-gutter-sm">
            <h4 className="font-headline text-[18px] leading-[26px] font-semibold text-light-on-primary mb-2">
              Contact Us
            </h4>
            <p className="font-body text-[14px] leading-[22px] text-light-on-primary-container">
              Commercial Area, Dhaka, Bangladesh
            </p>
            <a
              href="tel:+8801700000000"
              className="font-body text-[14px] leading-[22px] text-light-on-primary-container hover:text-industrial-orange tabular-nums"
            >
              +880 1700-000000
            </a>
            <a
              href="mailto:info@suptipower-bd.com"
              className="font-body text-[14px] leading-[22px] text-light-on-primary-container hover:text-industrial-orange"
            >
              info@suptipower-bd.com
            </a>
            <div className="flex items-center gap-gutter-md pt-2">
              <a
                href="#quote-form"
                aria-label="Facebook"
                className="w-9 h-9 rounded-sm bg-light-primary-container flex items-center justify-center text-light-on-primary hover:bg-industrial-orange hover:text-on-industrial-orange transition-colors duration-150"
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
                </svg>
              </a>
              <a
                href="#quote-form"
                aria-label="LinkedIn"
                className="w-9 h-9 rounded-sm bg-light-primary-container flex items-center justify-center text-light-on-primary hover:bg-industrial-orange hover:text-on-industrial-orange transition-colors duration-150"
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M6.94 5a2 2 0 1 1-4-.002 2 2 0 0 1 4 .002zM7 8.48H3V21h4V8.48zm6.32 0H9.34V21h3.94v-6.57c0-3.66 4.77-4 4.77 0V21H22v-7.93c0-6.17-7.06-5.94-8.72-2.91l.04-1.68z" />
                </svg>
              </a>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-gutter-sm">
          <p className="font-body text-[12px] leading-4 text-light-on-primary-container">
            © 2026 SUPTI POWER ENGINEERING. All rights reserved.
          </p>
          <p className="font-body text-[12px] leading-4 text-light-on-primary-container">
            Dhaka, Bangladesh
          </p>
        </div>
      </div>
    </footer>
  );
}
