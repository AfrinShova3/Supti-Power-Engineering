import {
  Factory,
  Hospital,
  Building2,
  Store,
  Construction,
  Briefcase,
} from 'lucide-react';
import { INDUSTRIES, type CapacityValue } from '../data/powerData';
import { ResilientImage } from './ResilientImage';

interface IndustriesSectionProps {
  onSelectIndustryQuote: (capacity: CapacityValue, note: string) => void;
}

const INDUSTRY_ICONS = {
  Factory,
  Hospital,
  Building2,
  Store,
  Construction,
  Briefcase,
};

const INDUSTRY_CAPACITY_MAP: Record<string, CapacityValue> = {
  manufacturing: '500-1000',
  healthcare: '80-150',
  commercial: '200-500',
  malls: '200-500',
  construction: '25-60',
  corporate: '25-60',
};

export function IndustriesSection({
  onSelectIndustryQuote,
}: IndustriesSectionProps) {
  const featuredIndustries = INDUSTRIES.slice(0, 3);
  const secondaryIndustries = INDUSTRIES.slice(3);

  return (
    <section
      id="industries"
      className="bg-light-surface-container-low py-16 lg:py-20 border-b border-light-outline-variant"
    >
      <div className="max-w-7xl mx-auto px-gutter-md lg:px-page-margin flex flex-col gap-gutter-xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md">
          <div className="flex flex-col gap-gutter-sm max-w-2xl">
            <span className="font-label text-[12px] leading-4 font-semibold text-light-secondary uppercase tracking-wider">
              Sectors Supported
            </span>
            <h2 className="font-headline text-[28px] leading-[34px] tracking-[-0.25px] lg:text-[36px] lg:leading-[44px] lg:tracking-[-0.5px] font-bold text-light-primary text-balance">
              Industries We Serve Across Bangladesh
            </h2>
          </div>
          <p className="font-body text-[14px] leading-[22px] text-light-on-surface-variant max-w-md text-pretty">
            Select any sector below to pre-configure a generator quotation with
            typical capacity requirements for that facility type.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg">
          {featuredIndustries.map((item) => {
            const Icon = INDUSTRY_ICONS[item.iconName];
            return (
              <button
                key={item.id}
                type="button"
                onClick={() =>
                  onSelectIndustryQuote(
                    INDUSTRY_CAPACITY_MAP[item.id] || '200-500',
                    `Sector: ${item.title} (Typical requirement ${item.typicalRange}).`
                  )
                }
                className="group text-left bg-light-surface border border-light-outline-variant rounded overflow-hidden hover:border-light-primary transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
              >
                <div className="overflow-hidden border-b border-light-outline-variant bg-light-surface-container-low">
                  <ResilientImage
                    src={item.imageSrc || ''}
                    alt={item.imageAlt || item.title}
                    className="w-full aspect-[4/3] object-cover group-hover:scale-[1.02] transition-transform duration-200"
                    fallbackLabel={`${item.title} · ${item.typicalRange}`}
                    variant="facility"
                  />
                </div>
                <div className="p-gutter-lg flex items-center justify-between gap-gutter-sm">
                  <div className="flex items-center gap-gutter-sm">
                    <Icon
                      className="w-5 h-5 text-industrial-orange shrink-0"
                      aria-hidden="true"
                    />
                    <h3 className="font-headline text-[18px] leading-[26px] font-semibold text-light-primary">
                      {item.title}
                    </h3>
                  </div>
                  <span className="font-mono text-[12px] text-light-on-surface-variant tabular-nums shrink-0">
                    {item.typicalRange}
                  </span>
                </div>
              </button>
            );
          })}

          {secondaryIndustries.map((item) => {
            const Icon = INDUSTRY_ICONS[item.iconName];
            return (
              <button
                key={item.id}
                type="button"
                onClick={() =>
                  onSelectIndustryQuote(
                    INDUSTRY_CAPACITY_MAP[item.id] || '80-150',
                    `Sector: ${item.title} (Typical requirement ${item.typicalRange}).`
                  )
                }
                className="text-left bg-light-surface border border-light-outline-variant rounded p-gutter-lg flex items-center gap-gutter-md hover:border-light-primary transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
              >
                <div className="w-12 h-12 rounded-sm bg-light-surface-container-low flex items-center justify-center text-light-primary shrink-0">
                  <Icon className="w-6 h-6" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-headline text-[18px] leading-[26px] font-semibold text-light-primary">
                    {item.title}
                  </h3>
                  <p className="font-body text-[14px] leading-[22px] text-light-on-surface-variant">
                    {item.description}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
