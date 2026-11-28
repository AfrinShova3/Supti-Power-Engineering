import {
  Headset,
  BadgeCheck,
  HardHat,
  Users,
  SlidersHorizontal,
  Handshake,
} from 'lucide-react';
import { WHY_CHOOSE_ITEMS } from '../data/powerData';

const WHY_ICONS = {
  Headset,
  BadgeCheck,
  HardHat,
  Users,
  SlidersHorizontal,
  Handshake,
};

export function WhyChooseUsSection() {
  return (
    <section className="bg-light-primary text-light-on-primary py-16 lg:py-20">
      <div className="max-w-7xl mx-auto px-gutter-md lg:px-page-margin flex flex-col gap-gutter-xl">
        <div className="flex flex-col gap-gutter-sm max-w-2xl">
          <span className="font-label text-[12px] leading-4 font-semibold text-industrial-orange uppercase tracking-wider">
            Engineering Discipline
          </span>
          <h2 className="font-headline text-[28px] leading-[34px] tracking-[-0.25px] lg:text-[36px] lg:leading-[44px] lg:tracking-[-0.5px] font-bold text-light-on-primary text-balance">
            Why Businesses Choose Supti Power Engineering
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg">
          {WHY_CHOOSE_ITEMS.map((item) => {
            const Icon = WHY_ICONS[item.iconName];
            return (
              <div
                key={item.id}
                className="p-gutter-lg rounded bg-light-primary-container border border-light-tertiary flex items-start gap-gutter-md"
              >
                <Icon
                  className="w-6 h-6 text-industrial-orange shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div className="flex flex-col gap-gutter-xs">
                  <h3 className="font-headline text-[18px] leading-[26px] font-semibold text-light-on-primary tracking-[0.01em]">
                    {item.title}
                  </h3>
                  <p className="font-body text-[14px] leading-[22px] text-light-on-primary-container text-pretty">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
