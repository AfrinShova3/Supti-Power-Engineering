import {
  Zap,
  Truck,
  Cog,
  Wrench,
  Package,
  ShieldCheck,
  ArrowRight,
} from 'lucide-react';
import { SERVICES, type ServiceItem } from '../data/powerData';

interface ServicesSectionProps {
  onSelectService: (service: ServiceItem) => void;
}

const SERVICE_ICONS = {
  Zap,
  Truck,
  Cog,
  Wrench,
  Package,
  ShieldCheck,
};

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  return (
    <section
      id="services"
      className="bg-light-surface-container-low py-16 lg:py-20 border-b border-light-outline-variant"
    >
      <div className="max-w-7xl mx-auto px-gutter-md lg:px-page-margin flex flex-col gap-gutter-xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md">
          <div className="flex flex-col gap-gutter-sm max-w-2xl">
            <span className="font-label text-[12px] leading-4 font-semibold text-light-secondary uppercase tracking-wider">
              End-to-End Capabilities
            </span>
            <h2 className="font-headline text-[28px] leading-[34px] tracking-[-0.25px] lg:text-[36px] lg:leading-[44px] lg:tracking-[-0.5px] font-bold text-light-primary text-balance">
              Our Engineering Services
            </h2>
          </div>
          <p className="font-body text-[14px] leading-[22px] text-light-on-surface-variant max-w-md text-pretty">
            Comprehensive lifecycle support for commercial and industrial backup
            power systems across Bangladesh.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg items-stretch">
          {SERVICES.map((service) => {
            const Icon = SERVICE_ICONS[service.iconName];
            return (
              <button
                key={service.id}
                type="button"
                onClick={() => onSelectService(service)}
                className="group text-left bg-light-surface border border-light-outline-variant rounded p-gutter-lg flex flex-col justify-between gap-gutter-lg hover:border-light-primary transition-colors duration-150 h-full cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
              >
                <div className="flex flex-col gap-gutter-md">
                  <div className="w-12 h-12 rounded-sm bg-light-surface-container-low flex items-center justify-center text-light-primary">
                    <Icon className="w-6 h-6" aria-hidden="true" />
                  </div>
                  <h3 className="font-headline text-[18px] leading-[26px] font-semibold text-light-primary">
                    {service.title}
                  </h3>
                  <p className="font-body text-[14px] leading-[22px] text-light-on-surface-variant text-pretty">
                    {service.summary}
                  </p>
                </div>
                <div className="flex items-center gap-gutter-xs text-light-primary font-label text-[14px] leading-5 font-semibold">
                  <span>Learn More</span>
                  <ArrowRight
                    className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-150"
                    aria-hidden="true"
                  />
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
