import { ArrowRight } from 'lucide-react';
import { FIRM_CONTACT, SPECIALIZED_SERVICES, type SpecializedService } from '../data/firmData';
import { useRevealOnScroll, useSpotlightTilt } from '../hooks/useMotionEngine';

interface SpecializedServicesSectionProps {
  onSelectServiceForInquiry: (serviceName: string) => void;
}

function SpecializedCard({
  service,
  featured,
  isVisible,
  delayMs,
  onInquire,
}: {
  service: SpecializedService;
  featured?: boolean;
  isVisible: boolean;
  delayMs: number;
  onInquire: () => void;
}) {
  const tilt = useSpotlightTilt<HTMLDivElement>(featured ? 1.5 : 2.1);

  return (
    <div
      className={`kbk-reveal-scale h-full ${isVisible ? 'is-visible' : ''}`}
      style={{ transitionDelay: `${delayMs}ms` }}
    >
      <div
        ref={tilt.ref}
        onMouseMove={tilt.onMouseMove}
        onMouseLeave={tilt.onMouseLeave}
        className={`kbk-spotlight-card group relative flex h-full flex-col justify-between rounded-sm ${
          featured ? 'p-8 lg:p-11' : 'p-7 lg:p-8'
        }`}
      >
        {/* Subtle faceted obsidian-gold texture on featured TRQ bullion card */}
        {featured && (
          <>
            <img
              src={FIRM_CONTACT.facetTextureUrl}
              alt=""
              aria-hidden="true"
              referrerPolicy="no-referrer"
              className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-[0.16] transition-transform duration-700 ease-out group-hover:scale-105"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[#131519]/92 via-[#131519]/82 to-[#0F1012]/96"
            />
          </>
        )}

        <div className="relative z-10">
          <div className="flex items-baseline justify-between gap-4 border-b border-[#E8D590]/16 pb-4">
            <span className="font-mono text-xs font-medium tracking-wider text-[#D4B45E] tabular-nums">
              {service.number}
            </span>
            <span className="text-xs text-[#9E998E]">{service.focus}</span>
          </div>

          <h3
            className={`mt-6 font-editorial font-medium text-[#ECE8DF] transition-colors duration-200 group-hover:text-[#E8D590] ${
              featured ? 'text-3xl sm:text-4xl leading-[1.12]' : 'text-2xl leading-[1.18]'
            }`}
          >
            {service.title}
          </h3>

          <p
            className={`mt-4 leading-[1.7] text-[#BDB8AC] ${
              featured ? 'max-w-[56ch] text-base' : 'text-sm'
            }`}
          >
            {service.description}
          </p>

          <ul className={`mt-6 space-y-2.5 border-t border-[#E8D590]/10 pt-5`}>
            {service.highlights.map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-sm text-[#CFCAC0]">
                <span
                  aria-hidden="true"
                  className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#E8D590]"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="relative z-10 mt-8 pt-2">
          <button
            type="button"
            onClick={onInquire}
            className="inline-flex cursor-pointer items-center gap-2 text-xs font-semibold tracking-wide text-[#E8D590] transition-colors hover:text-[#F6E9BC] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E8D590]/60 rounded-sm"
          >
            <span>Request Advisory on {service.title}</span>
            <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
          </button>
        </div>
      </div>
    </div>
  );
}

export function SpecializedServicesSection({
  onSelectServiceForInquiry,
}: SpecializedServicesSectionProps) {
  const headerReveal = useRevealOnScroll<HTMLDivElement>(0.15);
  const gridReveal = useRevealOnScroll<HTMLDivElement>(0.1);

  const [demat, trqGold, investment] = SPECIALIZED_SERVICES;

  return (
    <section
      id="specialized"
      className="relative border-t border-[#E8D590]/10 bg-[#121317] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Section Heading */}
        <div
          ref={headerReveal.ref}
          className={`kbk-reveal max-w-3xl ${headerReveal.visible ? 'is-visible' : ''}`}
        >
          <p className="text-xs font-medium tracking-wide text-[#D4B45E]">Specialized Services</p>
          <h2 className="mt-3 font-editorial text-[clamp(2rem,3.4vw,3.1rem)] font-medium leading-[1.12] text-[#E8D590]">
            Trading Accounts &amp; International Commodity Import Quotas
          </h2>
          <p className="mt-3.5 max-w-[64ch] text-base leading-relaxed text-[#A59F93]">
            Niche advisory desks engineered for capital market investors, bullion importers, and
            high-volume equity portfolios requiring flawless regulatory and banking alignment.
          </p>
        </div>

        {/* Asymmetric Bento Hierarchy: Featured TRQ Gold Mandate + 2 Complementary Desks */}
        <div
          ref={gridReveal.ref}
          className="mt-12 grid grid-cols-1 gap-7 lg:mt-14 lg:grid-cols-12"
        >
          <div className="lg:col-span-7">
            <SpecializedCard
              service={trqGold}
              featured
              isVisible={gridReveal.visible}
              delayMs={0}
              onInquire={() => onSelectServiceForInquiry(trqGold.title)}
            />
          </div>

          <div className="flex flex-col gap-7 lg:col-span-5">
            <SpecializedCard
              service={demat}
              isVisible={gridReveal.visible}
              delayMs={110}
              onInquire={() => onSelectServiceForInquiry(demat.title)}
            />
            <SpecializedCard
              service={investment}
              isVisible={gridReveal.visible}
              delayMs={210}
              onInquire={() => onSelectServiceForInquiry(investment.title)}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
