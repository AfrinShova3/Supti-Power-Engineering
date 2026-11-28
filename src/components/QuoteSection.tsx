import { useEffect, useState, type FormEvent } from 'react';
import { Phone, Mail, MapPin, CheckCircle2, AlertCircle } from 'lucide-react';
import type { CapacityValue, ServiceValue } from '../data/powerData';

export interface QuotePrefill {
  capacity?: CapacityValue | '';
  service?: ServiceValue | '';
  details?: string;
  timestamp?: number;
}

interface QuoteSectionProps {
  prefill?: QuotePrefill;
}

interface FormState {
  fullName: string;
  companyName: string;
  phone: string;
  email: string;
  location: string;
  capacity: CapacityValue | '';
  service: ServiceValue | '';
  details: string;
}

interface FormErrors {
  fullName?: string;
  companyName?: string;
  phone?: string;
  email?: string;
}

export function QuoteSection({ prefill }: QuoteSectionProps) {
  const [form, setForm] = useState<FormState>({
    fullName: '',
    companyName: '',
    phone: '',
    email: '',
    location: '',
    capacity: '',
    service: '',
    details: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [prefillBanner, setPrefillBanner] = useState<string | null>(null);

  useEffect(() => {
    if (!prefill || !prefill.timestamp) return;
    setForm((prev) => ({
      ...prev,
      capacity: prefill.capacity !== undefined ? prefill.capacity : prev.capacity,
      service: prefill.service !== undefined ? prefill.service : prev.service,
      details: prefill.details ? prefill.details : prev.details,
    }));
    setSubmittedRef(null);

    const parts: string[] = [];
    if (prefill.capacity) parts.push(`${prefill.capacity} kVA`);
    if (prefill.service) parts.push(prefill.service.toUpperCase());
    if (parts.length > 0) {
      setPrefillBanner(`Pre-selected configuration: ${parts.join(' · ')}`);
    }
  }, [prefill]);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!form.fullName.trim() || form.fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    if (!form.companyName.trim()) {
      nextErrors.companyName = 'Please enter your company or organization name.';
    }
    const phoneDigits = form.phone.replace(/[^\d+]/g, '');
    if (phoneDigits.length < 8) {
      nextErrors.phone = 'Enter a valid phone number (at least 8 digits).';
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(form.email.trim())) {
      nextErrors.email = 'Enter a valid corporate or personal email address.';
    }
    return nextErrors;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    setSubmitting(true);

    window.setTimeout(() => {
      const code = `SPE-${new Date().getFullYear()}-${String(
        Math.floor(1000 + Math.random() * 9000)
      )}`;
      setSubmittedRef(code);
      setSubmitting(false);
    }, 250);
  };

  const handleReset = () => {
    setForm({
      fullName: '',
      companyName: '',
      phone: '',
      email: '',
      location: '',
      capacity: '',
      service: '',
      details: '',
    });
    setErrors({});
    setSubmittedRef(null);
    setPrefillBanner(null);
  };

  return (
    <section
      id="quote-form"
      className="bg-light-surface-container-low py-16 lg:py-20"
    >
      <div className="max-w-7xl mx-auto px-gutter-md lg:px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
        {/* Left CTA Column */}
        <div className="lg:col-span-5 flex flex-col gap-gutter-lg">
          <div className="flex flex-col gap-gutter-sm">
            <span className="font-label text-[12px] leading-4 font-semibold text-light-secondary uppercase tracking-wider">
              Direct Engineering Desk
            </span>
            <h2 className="font-headline text-[28px] leading-[34px] tracking-[-0.25px] lg:text-[36px] lg:leading-[44px] lg:tracking-[-0.5px] font-bold text-light-primary text-balance">
              Need a Reliable Power Solution for Your Business?
            </h2>
            <p className="font-body text-[16px] leading-[26px] text-light-on-surface-variant text-pretty">
              Talk to our team for generator sales, rental, installation and
              maintenance services.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-gutter-md">
            <a
              href="#quotation-fields"
              className="inline-flex items-center justify-center px-6 py-3 rounded-sm bg-industrial-orange text-on-industrial-orange font-label text-[14px] leading-5 font-semibold hover:bg-light-secondary hover:text-light-on-secondary transition-colors duration-150 whitespace-nowrap"
            >
              Request a Quote
            </a>
            <a
              href="tel:+8801700000000"
              className="inline-flex items-center justify-center px-6 py-3 rounded-sm border border-light-primary bg-light-surface text-light-primary font-label text-[14px] leading-5 font-semibold hover:bg-light-surface-container transition-colors duration-150 whitespace-nowrap"
            >
              Contact Our Team
            </a>
          </div>

          <div className="p-gutter-lg rounded bg-light-surface border border-light-outline-variant flex flex-col gap-gutter-md">
            <div className="flex items-start gap-gutter-md">
              <Phone
                className="w-5 h-5 text-industrial-orange mt-0.5 shrink-0"
                aria-hidden="true"
              />
              <div>
                <p className="font-label text-[14px] leading-5 font-semibold text-light-primary">
                  Sales &amp; Service Hotline
                </p>
                <p className="font-body text-[14px] leading-[22px] text-light-on-surface-variant tabular-nums">
                  +880 1700-000000
                </p>
              </div>
            </div>

            <div className="flex items-start gap-gutter-md">
              <Mail
                className="w-5 h-5 text-industrial-orange mt-0.5 shrink-0"
                aria-hidden="true"
              />
              <div>
                <p className="font-label text-[14px] leading-5 font-semibold text-light-primary">
                  Corporate Email
                </p>
                <p className="font-body text-[14px] leading-[22px] text-light-on-surface-variant">
                  info@suptipower-bd.com
                </p>
              </div>
            </div>

            <div className="flex items-start gap-gutter-md">
              <MapPin
                className="w-5 h-5 text-industrial-orange mt-0.5 shrink-0"
                aria-hidden="true"
              />
              <div>
                <p className="font-label text-[14px] leading-5 font-semibold text-light-primary">
                  Head Office
                </p>
                <p className="font-body text-[14px] leading-[22px] text-light-on-surface-variant">
                  Commercial Area, Dhaka, Bangladesh
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Quotation Form */}
        <div
          id="quotation-fields"
          className="lg:col-span-7 bg-light-surface border border-light-outline-variant rounded p-gutter-lg lg:p-gutter-xl"
        >
          <h3 className="font-headline text-[24px] leading-[32px] tracking-[-0.25px] font-semibold text-light-primary mb-2">
            Request a Project Quotation
          </h3>
          <p className="font-body text-[14px] leading-[22px] text-light-on-surface-variant mb-6">
            Share your site requirements and required capacity. Our engineers
            will respond with a tailored proposal.
          </p>

          {prefillBanner && !submittedRef && (
            <div className="mb-5 px-4 py-2.5 rounded-sm bg-light-surface-container border border-light-outline-variant flex items-center justify-between gap-3">
              <span className="font-label text-[13px] font-semibold text-light-primary">
                {prefillBanner}
              </span>
              <button
                type="button"
                onClick={() => setPrefillBanner(null)}
                className="text-[12px] font-label font-semibold text-light-on-surface-variant hover:text-light-primary cursor-pointer"
              >
                Dismiss
              </button>
            </div>
          )}

          {submittedRef ? (
            <div className="p-6 rounded bg-light-surface-container-low border border-success/40 flex flex-col gap-4">
              <div className="flex items-start gap-3">
                <CheckCircle2
                  className="w-6 h-6 text-success shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div className="flex flex-col gap-1">
                  <h4 className="font-headline text-[18px] font-semibold text-light-primary">
                    Quotation Request Received
                  </h4>
                  <p className="font-body text-[14px] leading-[22px] text-light-on-surface-variant">
                    Thank you, {form.fullName}. Our engineering desk has logged
                    your request for{' '}
                    <span className="font-semibold text-light-primary">
                      {form.companyName}
                    </span>{' '}
                    and will contact you shortly on{' '}
                    <span className="tabular-nums font-semibold text-light-primary">
                      {form.phone}
                    </span>
                    .
                  </p>
                </div>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-4 pt-3 border-t border-light-outline-variant">
                <div className="font-mono text-[13px] font-semibold text-light-primary tabular-nums">
                  Reference ID: {submittedRef}
                </div>
                <button
                  type="button"
                  onClick={handleReset}
                  className="px-4 py-2 rounded-sm border border-light-primary text-light-primary font-label text-[13px] font-semibold hover:bg-light-surface-container transition-colors cursor-pointer"
                >
                  Submit Another Request
                </button>
              </div>
            </div>
          ) : (
            <form
              noValidate
              onSubmit={handleSubmit}
              className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md"
            >
              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-[14px] leading-5 font-semibold text-light-primary">
                  Full Name
                </span>
                <input
                  type="text"
                  required
                  value={form.fullName}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, fullName: e.target.value }))
                  }
                  placeholder="Your full name"
                  className={`w-full rounded-sm border bg-light-surface px-4 py-2.5 font-body text-[14px] text-light-on-surface placeholder:text-light-outline focus:outline-none focus:ring-1 ${
                    errors.fullName
                      ? 'border-light-error focus:border-light-error focus:ring-light-error'
                      : 'border-light-outline-variant focus:border-light-primary focus:ring-light-primary'
                  }`}
                />
                {errors.fullName && (
                  <span className="inline-flex items-center gap-1 text-[12px] font-label font-semibold text-light-error">
                    <AlertCircle className="w-3.5 h-3.5" aria-hidden="true" />
                    {errors.fullName}
                  </span>
                )}
              </label>

              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-[14px] leading-5 font-semibold text-light-primary">
                  Company Name
                </span>
                <input
                  type="text"
                  required
                  value={form.companyName}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, companyName: e.target.value }))
                  }
                  placeholder="Company or organization"
                  className={`w-full rounded-sm border bg-light-surface px-4 py-2.5 font-body text-[14px] text-light-on-surface placeholder:text-light-outline focus:outline-none focus:ring-1 ${
                    errors.companyName
                      ? 'border-light-error focus:border-light-error focus:ring-light-error'
                      : 'border-light-outline-variant focus:border-light-primary focus:ring-light-primary'
                  }`}
                />
                {errors.companyName && (
                  <span className="inline-flex items-center gap-1 text-[12px] font-label font-semibold text-light-error">
                    <AlertCircle className="w-3.5 h-3.5" aria-hidden="true" />
                    {errors.companyName}
                  </span>
                )}
              </label>

              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-[14px] leading-5 font-semibold text-light-primary">
                  Phone Number
                </span>
                <input
                  type="tel"
                  required
                  inputMode="tel"
                  value={form.phone}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, phone: e.target.value }))
                  }
                  placeholder="+880 1XXX-XXXXXX"
                  className={`w-full rounded-sm border bg-light-surface px-4 py-2.5 font-body text-[14px] text-light-on-surface placeholder:text-light-outline focus:outline-none focus:ring-1 ${
                    errors.phone
                      ? 'border-light-error focus:border-light-error focus:ring-light-error'
                      : 'border-light-outline-variant focus:border-light-primary focus:ring-light-primary'
                  }`}
                />
                {errors.phone && (
                  <span className="inline-flex items-center gap-1 text-[12px] font-label font-semibold text-light-error">
                    <AlertCircle className="w-3.5 h-3.5" aria-hidden="true" />
                    {errors.phone}
                  </span>
                )}
              </label>

              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-[14px] leading-5 font-semibold text-light-primary">
                  Email Address
                </span>
                <input
                  type="email"
                  required
                  inputMode="email"
                  value={form.email}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, email: e.target.value }))
                  }
                  placeholder="name@company.com"
                  className={`w-full rounded-sm border bg-light-surface px-4 py-2.5 font-body text-[14px] text-light-on-surface placeholder:text-light-outline focus:outline-none focus:ring-1 ${
                    errors.email
                      ? 'border-light-error focus:border-light-error focus:ring-light-error'
                      : 'border-light-outline-variant focus:border-light-primary focus:ring-light-primary'
                  }`}
                />
                {errors.email && (
                  <span className="inline-flex items-center gap-1 text-[12px] font-label font-semibold text-light-error">
                    <AlertCircle className="w-3.5 h-3.5" aria-hidden="true" />
                    {errors.email}
                  </span>
                )}
              </label>

              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-[14px] leading-5 font-semibold text-light-primary">
                  Business Location
                </span>
                <input
                  type="text"
                  value={form.location}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, location: e.target.value }))
                  }
                  placeholder="e.g., Gazipur, Dhaka, Chattogram"
                  className="w-full rounded-sm border border-light-outline-variant bg-light-surface px-4 py-2.5 font-body text-[14px] text-light-on-surface placeholder:text-light-outline focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none"
                />
              </label>

              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-[14px] leading-5 font-semibold text-light-primary">
                  Generator Capacity Required
                </span>
                <select
                  value={form.capacity}
                  onChange={(e) =>
                    setForm((prev) => ({
                      ...prev,
                      capacity: e.target.value as CapacityValue | '',
                    }))
                  }
                  className="w-full rounded-sm border border-light-outline-variant bg-light-surface px-4 py-2.5 font-body text-[14px] text-light-on-surface focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none"
                >
                  <option value="">Select kVA range</option>
                  <option value="5-20">5–20 kVA</option>
                  <option value="25-60">25–60 kVA</option>
                  <option value="80-150">80–150 kVA</option>
                  <option value="200-500">200–500 kVA</option>
                  <option value="500-1000">500–1000 kVA</option>
                  <option value="1000+">1000+ kVA</option>
                </select>
              </label>

              <label className="md:col-span-2 flex flex-col gap-gutter-xs">
                <span className="font-label text-[14px] leading-5 font-semibold text-light-primary">
                  Service Required
                </span>
                <select
                  value={form.service}
                  onChange={(e) =>
                    setForm((prev) => ({
                      ...prev,
                      service: e.target.value as ServiceValue | '',
                    }))
                  }
                  className="w-full rounded-sm border border-light-outline-variant bg-light-surface px-4 py-2.5 font-body text-[14px] text-light-on-surface focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none"
                >
                  <option value="">Select service type</option>
                  <option value="purchase">Generator Purchase</option>
                  <option value="rental">Generator Rental</option>
                  <option value="installation">Installation</option>
                  <option value="repair">Repair &amp; Servicing</option>
                  <option value="amc">Maintenance Contract</option>
                  <option value="parts">Spare Parts</option>
                </select>
              </label>

              <label className="md:col-span-2 flex flex-col gap-gutter-xs">
                <span className="font-label text-[14px] leading-5 font-semibold text-light-primary">
                  Project Details / Message
                </span>
                <textarea
                  rows={3}
                  value={form.details}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, details: e.target.value }))
                  }
                  placeholder="Tell us about your site load, installation timeline, or servicing needs..."
                  className="w-full rounded-sm border border-light-outline-variant bg-light-surface px-4 py-2.5 font-body text-[14px] text-light-on-surface placeholder:text-light-outline focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none"
                />
              </label>

              <div className="md:col-span-2 flex flex-wrap items-center justify-between gap-gutter-md pt-2">
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center justify-center px-6 py-3 rounded-sm bg-industrial-orange text-on-industrial-orange font-label text-[14px] leading-5 font-semibold hover:bg-light-secondary hover:text-light-on-secondary transition-colors duration-150 disabled:opacity-60 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
                >
                  {submitting ? 'Submitting Request...' : 'Submit Request'}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
