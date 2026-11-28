import { CheckCircle2 } from 'lucide-react';
import { ASSETS } from '../data/powerData';
import { ResilientImage } from './ResilientImage';

const HIGHLIGHTS = [
  'Generator Sales & Supply',
  'Installation & Commissioning',
  'Maintenance & Repair',
  'Generator Rental Solutions',
];

export function AboutSection() {
  return (
    <section
      id="about"
      className="bg-light-surface py-16 lg:py-20 border-b border-light-outline-variant"
    >
      <div className="max-w-7xl mx-auto px-gutter-md lg:px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
        <div className="lg:col-span-6 flex flex-col gap-gutter-lg">
          <div className="flex flex-col gap-gutter-sm">
            <span className="font-label text-[12px] leading-4 font-semibold text-light-secondary uppercase tracking-wider">
              Supti Power Engineering
            </span>
            <h2 className="font-headline text-[28px] leading-[34px] tracking-[-0.25px] lg:text-[36px] lg:leading-[44px] lg:tracking-[-0.5px] font-bold text-light-primary text-balance">
              Your Trusted Partner for Power Solutions
            </h2>
          </div>

          <p className="font-body text-[16px] leading-[26px] text-light-on-surface-variant text-pretty max-w-prose">
            Based in Dhaka, Bangladesh, SUPTI POWER ENGINEERING delivers
            dependable diesel power generation systems for mission-critical
            facilities. From load assessment and equipment supply to turnkey
            installation and long-term maintenance, our engineering team keeps
            your operations running without interruption.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md pt-2">
            {HIGHLIGHTS.map((item) => (
              <div
                key={item}
                className="flex items-center gap-gutter-sm p-gutter-md rounded-sm bg-light-surface-container-low border border-light-outline-variant"
              >
                <CheckCircle2
                  className="w-5 h-5 text-industrial-orange shrink-0"
                  aria-hidden="true"
                />
                <span className="font-label text-[14px] leading-5 font-semibold text-light-primary">
                  {item}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="rounded overflow-hidden border border-light-outline-variant bg-light-surface-container-low">
            <ResilientImage
              src={ASSETS.companyIntro}
              alt="Field engineers inspecting an industrial diesel generator control panel"
              className="w-full aspect-[4/3] object-cover"
              fallbackLabel="Field Engineering Inspection Team"
              variant="facility"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
