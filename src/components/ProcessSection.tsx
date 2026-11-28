import { PROCESS_STEPS } from '../data/powerData';

export function ProcessSection() {
  return (
    <section className="bg-light-surface py-16 lg:py-20 border-b border-light-outline-variant">
      <div className="max-w-7xl mx-auto px-gutter-md lg:px-page-margin flex flex-col gap-gutter-xl">
        <div className="flex flex-col gap-gutter-sm max-w-2xl">
          <span className="font-label text-[12px] leading-4 font-semibold text-light-secondary uppercase tracking-wider">
            How We Deliver
          </span>
          <h2 className="font-headline text-[28px] leading-[34px] tracking-[-0.25px] lg:text-[36px] lg:leading-[44px] lg:tracking-[-0.5px] font-bold text-light-primary text-balance">
            Our Work Process
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg">
          {PROCESS_STEPS.map((step) => (
            <div
              key={step.step}
              className="p-gutter-lg rounded bg-light-surface-container-low border border-light-outline-variant flex items-start gap-gutter-md"
            >
              <span className="font-mono text-[14px] leading-5 tracking-[0.2px] font-semibold px-2.5 py-1 rounded-sm bg-light-primary text-industrial-orange tabular-nums shrink-0">
                {step.step}
              </span>
              <div className="flex flex-col gap-gutter-xs">
                <h3 className="font-headline text-[18px] leading-[26px] font-semibold text-light-primary">
                  {step.title}
                </h3>
                <p className="font-body text-[14px] leading-[22px] text-light-on-surface-variant text-pretty">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
