import { useState } from 'react';
import { ChevronDown, ArrowRight } from 'lucide-react';
import { CORE_SERVICES, type ServiceDetail } from '../data/firmData';
import { useRevealOnScroll, useSpotlightTilt } from '../hooks/useMotionEngine';

interface CoreServicesSectionProps {
  onSelectServiceForInquiry: (serviceName: string) => void;
}

type CategoryFilter = 'all' | 'corporate' | 'taxation';

function ServiceRow({
  service,
  isExpanded,
  onToggle,
  onInquire,
}: {
  service: ServiceDetail;
  isExpanded: boolean;
  onToggle: () => void;
  onInquire: () => void;
}) {
  return (
    <div className="border-b border-[#E8D590]/12 last:border-b-0">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isExpanded}
        className="group flex w-full cursor-pointer items-start justify-between gap-4 py-5 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E8D590]/60 rounded-sm"
      >
        <div className="pr-2">
          <h4 className="text-base font-semibold text-[#ECE8DF] transition-colors duration-200 group-hover:text-[#E8D590]">
            {service.title}
          </h4>
          <p className="mt-1.5 text-sm leading-relaxed text-[#A59F93]">{service.summary}</p>
        </div>
        <span
          className={`mt-1 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-sm border border-[#E8D590]/18 text-[#D4B45E] transition-transform duration-300 ease-out group-hover:border-[#E8D590]/50 ${
            isExpanded ? 'rotate-180 bg-[#E8D590]/10' : ''
          }`}
        >
          <ChevronDown className="h-4 w-4" />
        </span>
      </button>

      {/* Smooth CSS Grid Accordion */}
      <div className="kbk-accordion-panel" data-open={isExpanded}>
        <div className="kbk-accordion-inner">
          <div className="pb-5 pl-0 sm:pl-1">
            <p className="text-xs font-medium tracking-wide text-[#D4B45E]/90">
              Key Deliverables &amp; Engagement Scope
            </p>
            <ul className="mt-2.5 space-y-2">
              {service.deliverables.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-[#C9C4B9]">
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#D4B45E]"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <button
              type="button"
              onClick={onInquire}
              className="mt-4 inline-flex cursor-pointer items-center gap-1.5 text-xs font-semibold text-[#E8D590] transition-colors hover:text-[#F6E9BC] whitespace-nowrap"
            >
              <span>Inquire about {service.title}</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function PracticeColumn({
  indexLabel,
  title,
  subtitle,
  services,
  expandedId,
  onToggle,
  onInquire,
  isVisible,
  delayMs,
}: {
  indexLabel: string;
  title: string;
  subtitle: string;
  services: ServiceDetail[];
  expandedId: string | null;
  onToggle: (id: string) => void;
  onInquire: (title: string) => void;
  isVisible: boolean;
  delayMs: number;
}) {
  const spotlight = useSpotlightTilt<HTMLDivElement>(1.4);

  return (
    <div
      className={`kbk-reveal-scale ${isVisible ? 'is-visible' : ''}`}
      style={{ transitionDelay: `${delayMs}ms` }}
    >
      <div
        ref={spotlight.ref}
        onMouseMove={spotlight.onMouseMove}
        onMouseLeave={spotlight.onMouseLeave}
        className="kbk-spotlight-card h-full rounded-sm p-7 lg:p-9"
      >
        <div className="relative z-10">
          <div className="flex items-center justify-between gap-4 border-b border-[#E8D590]/20 pb-5">
            <div>
              <p className="text-xs font-medium text-[#D4B45E]">{indexLabel}</p>
              <h3 className="mt-1.5 font-editorial text-2xl font-medium text-[#ECE8DF] sm:text-3xl">
                {title}
              </h3>
              <p className="mt-1 text-xs text-[#9E998E]">{subtitle}</p>
            </div>
          </div>

          <div className="mt-2">
            {services.map((service) => (
              <ServiceRow
                key={service.id}
                service={service}
                isExpanded={expandedId === service.id}
                onToggle={() => onToggle(service.id)}
                onInquire={() => onInquire(service.title)}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export function CoreServicesSection({ onSelectServiceForInquiry }: CoreServicesSectionProps) {
  const [filter, setFilter] = useState<CategoryFilter>('all');
  const [expandedId, setExpandedId] = useState<string | null>('statutory-bank-audits');

  const headerReveal = useRevealOnScroll<HTMLDivElement>(0.15);
  const gridReveal = useRevealOnScroll<HTMLDivElement>(0.1);

  const corporateServices = CORE_SERVICES.filter((s) => s.category === 'corporate');
  const taxationServices = CORE_SERVICES.filter((s) => s.category === 'taxation');

  const handleToggle = (id: string) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  const showCorporate = filter === 'all' || filter === 'corporate';
  const showTaxation = filter === 'all' || filter === 'taxation';

  return (
    <section
      id="core-services"
      className="relative border-t border-[#E8D590]/10 bg-[#0F1012] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Header + Interactive Filter Controls */}
        <div
          ref={headerReveal.ref}
          className={`kbk-reveal flex flex-col justify-between gap-8 lg:flex-row lg:items-end ${
            headerReveal.visible ? 'is-visible' : ''
          }`}
        >
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-wide text-[#D4B45E]">
              Core Financial Services
            </p>
            <h2 className="mt-3 font-editorial text-[clamp(2rem,3.4vw,3.1rem)] font-medium leading-[1.12] text-[#E8D590]">
              Regulatory Excellence at Institutional Scale
            </h2>
            <p className="mt-3.5 text-base leading-relaxed text-[#A59F93]">
              Comprehensive solutions engineered for regulatory excellence and institutional-scale
              precision. Select any service below to inspect deliverables.
            </p>
          </div>

          {/* Interactive Practice Filter Bar */}
          <div
            role="tablist"
            aria-label="Filter core practice areas"
            className="inline-flex w-fit flex-wrap items-center gap-1 rounded-sm border border-[#E8D590]/16 bg-[#15171B] p-1"
          >
            {(
              [
                { key: 'all', label: 'All Practice Areas' },
                { key: 'corporate', label: 'Corporate & Audit' },
                { key: 'taxation', label: 'Tax & Litigation' },
              ] as const
            ).map((tab) => {
              const active = filter === tab.key;
              return (
                <button
                  key={tab.key}
                  role="tab"
                  aria-selected={active}
                  type="button"
                  onClick={() => setFilter(tab.key)}
                  className={`cursor-pointer rounded-sm px-4 py-2 text-xs font-medium transition-colors duration-200 whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-[#E8D590] text-[#111215] font-semibold'
                      : 'text-[#A59F93] hover:text-[#ECE8DF]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Service Columns */}
        <div
          ref={gridReveal.ref}
          className={`mt-12 grid grid-cols-1 gap-7 lg:mt-14 ${
            filter === 'all' ? 'lg:grid-cols-2' : 'lg:grid-cols-1 max-w-3xl'
          }`}
        >
          {showCorporate && (
            <PracticeColumn
              indexLabel="01. Assurance & Corporate Law"
              title="Corporate Advisory, MCA & Auditing"
              subtitle="Audits, ROC governance, incorporation, and entity restructuring"
              services={corporateServices}
              expandedId={expandedId}
              onToggle={handleToggle}
              onInquire={onSelectServiceForInquiry}
              isVisible={gridReveal.visible}
              delayMs={0}
            />
          )}

          {showTaxation && (
            <PracticeColumn
              indexLabel="02. Direct & Indirect Tax"
              title="Taxation & Litigation Support"
              subtitle="Scrutiny replies, GST compliance, CIT(A) / ITAT appeals, and TDS/TCS"
              services={taxationServices}
              expandedId={expandedId}
              onToggle={handleToggle}
              onInquire={onSelectServiceForInquiry}
              isVisible={gridReveal.visible}
              delayMs={120}
            />
          )}
        </div>
      </div>
    </section>
  );
}
