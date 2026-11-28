import { Calculator, Zap } from 'lucide-react';
import { ASSETS } from '../data/powerData';
import { ResilientImage } from './ResilientImage';

interface HeroSectionProps {
  onOpenCalculator: () => void;
}

export function HeroSection({ onOpenCalculator }: HeroSectionProps) {
  return (
    <section className="relative bg-light-primary overflow-hidden">
      <div className="absolute inset-0">
        <ResilientImage
          src={ASSETS.heroGenerator}
          alt="Industrial diesel generator inside a modern commercial power room"
          className="w-full h-full object-cover object-center"
          fallbackLabel="Industrial Diesel Generator Power Room"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-light-primary via-light-primary/90 to-light-primary/50" />
      </div>

      <div className="relative max-w-7xl mx-auto px-gutter-md lg:px-page-margin py-20 lg:py-28">
        <div className="max-w-2xl flex flex-col gap-gutter-lg">
          <div className="inline-flex items-center gap-gutter-sm self-start px-3 py-1.5 rounded-sm bg-light-primary-container border border-light-tertiary">
            <Zap
              className="w-3.5 h-3.5 text-industrial-orange shrink-0"
              aria-hidden="true"
            />
            <span className="font-label text-[12px] leading-4 tracking-[0.4px] font-semibold text-light-on-primary-container uppercase">
              Dhaka &amp; Nationwide Industrial Power
            </span>
          </div>

          <h1 className="font-display text-[32px] leading-[38px] tracking-[-0.5px] lg:text-[52px] lg:leading-[60px] lg:tracking-[-0.75px] font-bold text-light-on-primary text-balance">
            Powering Your Business with Reliable Energy Solutions
          </h1>

          <p className="font-body text-[16px] leading-[26px] font-normal text-light-on-primary-container text-pretty max-w-prose">
            Complete generator solutions for industries, commercial buildings,
            hospitals and businesses across Bangladesh.
          </p>

          <div className="flex flex-wrap items-center gap-gutter-md pt-2">
            <a
              href="#quote-form"
              className="inline-flex items-center justify-center px-6 py-3 rounded-sm bg-industrial-orange text-on-industrial-orange font-label text-[14px] leading-5 font-semibold hover:bg-light-secondary hover:text-light-on-secondary transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-on-primary"
            >
              Request a Quote
            </a>
            <a
              href="#services"
              className="inline-flex items-center justify-center px-6 py-3 rounded-sm border border-light-on-primary-container bg-light-primary/60 text-light-on-primary font-label text-[14px] leading-5 font-semibold hover:bg-light-primary-container transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-industrial-orange"
            >
              Explore Our Services
            </a>
            <button
              type="button"
              onClick={onOpenCalculator}
              className="inline-flex items-center gap-2 px-4 py-3 rounded-sm text-light-on-primary-container hover:text-industrial-orange font-label text-[14px] leading-5 font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-industrial-orange"
            >
              <Calculator className="w-4 h-4 text-industrial-orange" aria-hidden="true" />
              <span>kVA Load Estimator</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
