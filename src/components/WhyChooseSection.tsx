import { WHY_CHOOSE_PILLARS, type PillarItem } from '../data/firmData';
import { useRevealOnScroll, useSpotlightTilt } from '../hooks/useMotionEngine';

function PillarCard({
  pillar,
  isVisible,
  delayMs,
}: {
  pillar: PillarItem;
  isVisible: boolean;
  delayMs: number;
}) {
  const tilt = useSpotlightTilt<HTMLDivElement>(2.6);

  return (
    <div
      className={`kbk-reveal-scale ${isVisible ? 'is-visible' : ''}`}
      style={{ transitionDelay: `${delayMs}ms` }}
    >
      <div
        ref={tilt.ref}
        onMouseMove={tilt.onMouseMove}
        onMouseLeave={tilt.onMouseLeave}
        className="kbk-spotlight-card group flex h-full flex-col justify-between rounded-sm p-7 lg:p-8"
      >
        <div className="relative z-10">
          <div className="flex items-baseline justify-between gap-4 border-b border-[#E8D590]/12 pb-5">
            <span className="font-editorial text-5xl font-normal leading-none text-[#E8D590]/85 transition-colors duration-300 group-hover:text-[#E8D590] tabular-nums">
              {pillar.number}
            </span>
            <span className="text-right text-[11px] font-medium tracking-wide text-[#A59F93]">
              {pillar.credential}
            </span>
          </div>

          <h3 className="mt-6 font-editorial text-2xl font-medium text-[#ECE8DF] transition-colors duration-200 group-hover:text-[#E8D590]">
            {pillar.title}
          </h3>

          <p className="mt-3.5 text-sm leading-[1.7] text-[#B5B0A5]">{pillar.description}</p>
        </div>

        {/* Animated hairline accent along bottom edge on hover */}
        <div
          aria-hidden="true"
          className="relative z-10 mt-7 h-px w-full overflow-hidden bg-[#E8D590]/10"
        >
          <div className="h-full w-full origin-left scale-x-0 bg-gradient-to-r from-[#E8D590] to-[#A68232] transition-transform duration-500 ease-out group-hover:scale-x-100" />
        </div>
      </div>
    </div>
  );
}

export function WhyChooseSection() {
  const headerReveal = useRevealOnScroll<HTMLDivElement>(0.15);
  const gridReveal = useRevealOnScroll<HTMLDivElement>(0.1);

  return (
    <section id="why-kbk" className="relative border-t border-[#E8D590]/10 bg-[#121317] py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Section Header */}
        <div
          ref={headerReveal.ref}
          className={`kbk-reveal max-w-3xl ${headerReveal.visible ? 'is-visible' : ''}`}
        >
          <p className="text-xs font-medium tracking-wide text-[#D4B45E]">
            Why Choose KbK &amp; Consultants
          </p>
          <h2 className="mt-3 font-editorial text-[clamp(2rem,3.4vw,3.1rem)] font-medium leading-[1.12] text-[#E8D590]">
            Proven Excellence. Modern Innovation. Trusted Results.
          </h2>
          <p className="mt-4 max-w-[64ch] text-base leading-relaxed text-[#A59F93]">
            Chartered Accountancy rigor meets modern Generative AI precision—built for corporate
            leadership teams that demand verifiable accuracy without delays.
          </p>
        </div>

        {/* 4-Pillar Spotlight Grid */}
        <div
          ref={gridReveal.ref}
          className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:mt-14 lg:grid-cols-4"
        >
          {WHY_CHOOSE_PILLARS.map((pillar, index) => (
            <PillarCard
              key={pillar.number}
              pillar={pillar}
              isVisible={gridReveal.visible}
              delayMs={index * 100}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
