import { useState } from 'react';
import { Calculator, FileText } from 'lucide-react';
import {
  GENERATOR_CATEGORIES,
  type CapacityValue,
  type GeneratorCategory,
  type ProductTierFilter,
} from '../data/powerData';
import { ResilientImage } from './ResilientImage';

interface ProductsSectionProps {
  onSelectQuoteCapacity: (capacity: CapacityValue) => void;
  onViewSpecs: (generator: GeneratorCategory) => void;
  onOpenCalculator: () => void;
}

const FILTER_TABS: { id: ProductTierFilter; label: string }[] = [
  { id: 'all', label: 'All Ranges' },
  { id: 'commercial', label: 'Commercial (5–60 kVA)' },
  { id: 'mid-size', label: 'Mid-Size (80–500 kVA)' },
  { id: 'heavy', label: 'Heavy Plant (500–1000+ kVA)' },
];

export function ProductsSection({
  onSelectQuoteCapacity,
  onViewSpecs,
  onOpenCalculator,
}: ProductsSectionProps) {
  const [activeFilter, setActiveFilter] = useState<ProductTierFilter>('all');

  const visibleGenerators =
    activeFilter === 'all'
      ? GENERATOR_CATEGORIES
      : GENERATOR_CATEGORIES.filter((item) => item.tierFilter === activeFilter);

  return (
    <section
      id="products"
      className="bg-light-surface py-16 lg:py-20 border-b border-light-outline-variant"
    >
      <div className="max-w-7xl mx-auto px-gutter-md lg:px-page-margin flex flex-col gap-gutter-xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md">
          <div className="flex flex-col gap-gutter-sm max-w-2xl">
            <span className="font-label text-[12px] leading-4 font-semibold text-light-secondary uppercase tracking-wider">
              Generator Product Catalogue
            </span>
            <h2 className="font-headline text-[28px] leading-[34px] tracking-[-0.25px] lg:text-[36px] lg:leading-[44px] lg:tracking-[-0.5px] font-bold text-light-primary text-balance">
              Diesel Generator Capacity Ranges
            </h2>
          </div>
          <p className="font-body text-[14px] leading-[22px] text-light-on-surface-variant max-w-md text-pretty">
            Illustrative capacity categories for 50Hz standby and prime power
            applications. Request a technical datasheet and formal quotation for
            your exact load.
          </p>
        </div>

        {/* Interactive Filter Tabs + Load Estimator Trigger */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div
            role="tablist"
            aria-label="Filter diesel generators by capacity tier"
            className="flex flex-wrap items-center gap-1 p-1 bg-light-surface-container-low border border-light-outline-variant rounded-sm"
          >
            {FILTER_TABS.map((tab) => {
              const isSelected = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  type="button"
                  aria-selected={isSelected}
                  onClick={() => setActiveFilter(tab.id)}
                  className={`px-3.5 py-2 text-[13px] font-label font-semibold rounded-sm transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary ${
                    isSelected
                      ? 'bg-light-primary text-light-on-primary shadow-xs'
                      : 'text-light-on-surface-variant hover:text-light-primary'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={onOpenCalculator}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-sm border border-light-primary bg-light-surface text-light-primary font-label text-[13px] font-semibold hover:bg-light-surface-container transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
          >
            <Calculator className="w-4 h-4 text-industrial-orange" aria-hidden="true" />
            <span>Calculate Required kVA</span>
          </button>
        </div>

        {/* Capacity Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg items-stretch">
          {visibleGenerators.map((gen) => (
            <article
              key={gen.id}
              className="bg-light-surface border border-light-outline-variant rounded overflow-hidden flex flex-col h-full"
            >
              <div className="bg-light-surface-container-low border-b border-light-outline-variant relative">
                <ResilientImage
                  src={gen.imageSrc}
                  alt={gen.imageAlt}
                  className="w-full aspect-[4/3] object-cover"
                  fallbackLabel={`${gen.rangeLabel} Diesel Generator`}
                />
                <span className="absolute top-3 left-3 font-mono text-[14px] leading-5 tracking-[0.2px] font-semibold px-3 py-1 rounded-sm bg-light-primary text-light-on-primary tabular-nums">
                  {gen.rangeLabel}
                </span>
              </div>

              <div className="p-gutter-lg flex flex-col gap-gutter-sm flex-1">
                <span className="font-label text-[12px] leading-4 font-semibold text-light-secondary uppercase tracking-wider">
                  {gen.categoryTag}
                </span>
                <h3 className="font-headline text-[18px] leading-[26px] font-semibold text-light-primary">
                  {gen.title}
                </h3>
                <p className="font-body text-[14px] leading-[22px] text-light-on-surface-variant text-pretty">
                  {gen.description}
                </p>
              </div>

              <footer className="px-gutter-lg pb-gutter-lg pt-gutter-xs flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => onSelectQuoteCapacity(gen.id)}
                  className="flex-1 inline-flex items-center justify-center px-4 py-2.5 rounded-sm bg-industrial-orange text-on-industrial-orange font-label text-[14px] leading-5 font-semibold hover:bg-light-secondary hover:text-light-on-secondary transition-colors duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
                >
                  Get a Quote
                </button>
                <button
                  type="button"
                  onClick={() => onViewSpecs(gen)}
                  aria-label={`View technical specifications for ${gen.rangeLabel}`}
                  className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-sm border border-light-outline-variant bg-light-surface text-light-primary font-label text-[13px] font-semibold hover:bg-light-surface-container-low hover:border-light-primary transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
                >
                  <FileText className="w-4 h-4" aria-hidden="true" />
                  <span>Specs</span>
                </button>
              </footer>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
