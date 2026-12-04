import { useState } from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { FIRM_CONTACT, PROOF_METRICS } from '../data/firmData';
import {
  useAnimatedCounter,
  useMagnetic,
  useRevealOnScroll,
} from '../hooks/useMotionEngine';
import { ArchitecturalCanvas } from './ArchitecturalCanvas';

interface HeroSectionProps {
  onBookConsultation: (presetService?: string) => void;
}

function MetricCell({
  numericTarget,
  prefix,
  suffix,
  label,
  detail,
  isVisible,
  delayMs,
}: {
  numericTarget: number;
  prefix: string;
  suffix: string;
  label: string;
  detail: string;
  isVisible: boolean;
  delayMs: number;
}) {
  const animatedVal = useAnimatedCounter(numericTarget, isVisible, 1200);
  const formatted =
    numericTarget >= 1000 ? animatedVal.toLocaleString('en-IN') : String(animatedVal);

  return (
    <div
      className={`kbk-reveal flex flex-col justify-between border-t border-[#E8D590]/16 pt-6 lg:border-t-0 lg:border-l lg:pl-7 lg:pt-1 first:border-t-0 first:lg:border-l-0 first:lg:pl-0 ${
        isVisible ? 'is-visible' : ''
      }`}
      style={{ transitionDelay: `${delayMs}ms` }}
    >
      <div className="font-mono text-3xl font-medium tracking-tight text-[#E8D590] tabular-nums sm:text-[2.1rem]">
        {prefix}
        {formatted}
        {suffix}
      </div>
      <div className="mt-2.5">
        <p className="text-sm font-semibold text-[#ECE8DF]">{label}</p>
        <p className="mt-1 text-xs leading-relaxed text-[#A59F93]">{detail}</p>
      </div>
    </div>
  );
}

export function HeroSection({ onBookConsultation }: HeroSectionProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const primaryMagnetic = useMagnetic<HTMLButtonElement>(0.2);
  const secondaryMagnetic = useMagnetic<HTMLAnchorElement>(0.16);
  const metricsReveal = useRevealOnScroll<HTMLDivElement>(0.15);

  return (
    <section
      id="hero"
      className="relative overflow-hidden bg-[#0F1012] pt-24 pb-16 lg:pt-28 lg:pb-24"
    >
      {/* Interactive HTML5 Canvas Architectural Lattice */}
      <ArchitecturalCanvas />

      {/* Subtle warm radial depth behind portrait side */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-[560px] w-[560px] rounded-full bg-[#D4B45E]/[0.06] blur-[120px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-10">
        {/* Main 2-Column Split Grid — balanced editorial alignment */}
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Editorial Proposition Column */}
          <div className="flex flex-col justify-center lg:col-span-7">
            {/* Unboxed Editorial Kicker (Zero-Pill Discipline) */}
            <div className="kbk-fade-rise flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-medium tracking-wide text-[#D4B45E]">
              <span>CA Intermediate Article Assistant</span>
              <span aria-hidden="true" className="text-[#E8D590]/40">
                ·
              </span>
              <span>AI-Driven Financial Professional</span>
            </div>

            <div
              aria-hidden="true"
              className="kbk-line-draw mt-4 mb-6 h-px w-24 bg-gradient-to-r from-[#E8D590] to-transparent"
              style={{ animationDelay: '0.15s' }}
            />

            {/* Masked Line-by-Line Hero Display Headline */}
            <h1 className="font-editorial text-[clamp(2.45rem,4.3vw,3.95rem)] font-medium leading-[1.06] tracking-[-0.015em] text-[#E8D590]">
              <span className="block overflow-hidden pb-1">
                <span className="kbk-line-reveal" style={{ animationDelay: '0.08s' }}>
                  Institutional-Grade
                </span>
              </span>
              <span className="block overflow-hidden pb-1">
                <span className="kbk-line-reveal" style={{ animationDelay: '0.18s' }}>
                  Financial Expertise.
                </span>
              </span>
              <span className="block overflow-hidden pb-1">
                <span
                  className="kbk-line-reveal text-[#ECE8DF]"
                  style={{ animationDelay: '0.28s' }}
                >
                  Powered by AI Automation.
                </span>
              </span>
              <span className="block overflow-hidden pb-1">
                <span className="kbk-line-reveal" style={{ animationDelay: '0.38s' }}>
                  Rooted in CA Discipline.
                </span>
              </span>
            </h1>

            {/* Concrete Firm Value Proposition */}
            <p
              className="kbk-fade-rise mt-6 max-w-[60ch] text-base leading-[1.7] text-[#C4BFB4]"
              style={{ animationDelay: '0.42s' }}
            >
              KbK &amp; Consultants delivers elite financial advisory, precision taxation, and
              comprehensive auditing services. By blending cutting-edge Generative AI workflows with
              traditional Chartered Accountancy training, we bring unmatched velocity, clarity, and
              compliance to corporate portfolios.
            </p>

            {/* Primary & Secondary Actions */}
            <div
              className="kbk-fade-rise mt-9 flex flex-wrap items-center gap-4"
              style={{ animationDelay: '0.52s' }}
            >
              <button
                ref={primaryMagnetic.ref}
                onMouseMove={primaryMagnetic.onMouseMove}
                onMouseLeave={primaryMagnetic.onMouseLeave}
                onClick={() => onBookConsultation()}
                className="kbk-gold-btn inline-flex min-h-[48px] cursor-pointer items-center gap-2.5 rounded-sm px-7 py-3.5 text-sm font-semibold tracking-wide whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E8D590] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0F1012]"
              >
                <span>Book a Firm Consultation</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </button>

              <a
                ref={secondaryMagnetic.ref}
                onMouseMove={secondaryMagnetic.onMouseMove}
                onMouseLeave={secondaryMagnetic.onMouseLeave}
                href={FIRM_CONTACT.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center gap-2 rounded-sm border border-[#E8D590]/35 bg-[#15171B]/60 px-6 py-3.5 text-sm font-medium text-[#E8D590] transition-colors duration-200 hover:border-[#E8D590] hover:bg-[#E8D590]/10 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E8D590]"
              >
                <span>Connect on LinkedIn</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>

            {/* Quiet Regional Trust Line (Unboxed Metadata) */}
            <div
              className="kbk-fade-rise mt-8 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#8D887D]"
              style={{ animationDelay: '0.62s' }}
            >
              <span>Based in {FIRM_CONTACT.location}</span>
              <span aria-hidden="true">·</span>
              <span>Statutory Audits, Taxation &amp; MCA</span>
              <span aria-hidden="true">·</span>
              <span>SEBI (NISM) Certified</span>
            </div>
          </div>

          {/* Right Studio Portrait Column — Compact, well-proportioned executive portrait */}
          <div className="flex justify-center lg:col-span-5 lg:justify-end">
            <div className="relative aspect-[3/4] w-full max-w-[280px] overflow-hidden rounded-sm border border-[#E8D590]/20 bg-[#15171B] sm:max-w-[310px] lg:max-w-[340px]">
              {/* Subtle corner architectural crosshairs */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-3 left-3 z-20 h-3.5 w-3.5 border-t border-l border-[#E8D590]/55"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute right-3 bottom-3 z-20 h-3.5 w-3.5 border-r border-b border-[#E8D590]/55"
              />

              {!imgFailed ? (
                <img
                  src={FIRM_CONTACT.portraitUrl}
                  alt="Kaushik Karena, Principal at KbK & Consultants — CA Intermediate Article Assistant and AI-Driven Financial Professional"
                  referrerPolicy="no-referrer"
                  onError={() => setImgFailed(true)}
                  className="kbk-portrait-reveal h-full w-full object-cover object-top"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#1C1F26] via-[#14161A] to-[#0F1012] p-8 text-center">
                  <span className="font-editorial text-5xl text-[#E8D590]">KK</span>
                  <p className="mt-3 text-sm font-medium text-[#ECE8DF]">
                    {FIRM_CONTACT.principalName}
                  </p>
                  <p className="mt-1 text-xs text-[#A59F93]">{FIRM_CONTACT.firmName}</p>
                </div>
              )}

              {/* Measured bottom contrast scrim for portrait caption */}
              <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 bg-gradient-to-t from-[#0F1012]/95 via-[#0F1012]/55 to-transparent px-5 pt-16 pb-4">
                <p className="font-editorial text-lg font-medium text-[#ECE8DF]">
                  {FIRM_CONTACT.principalName}
                </p>
                <p className="mt-0.5 text-xs text-[#D4B45E]">
                  {FIRM_CONTACT.firmName} · Rajkot, Gujarat
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Institutional Proof Strip below Hero Split */}
        <div
          ref={metricsReveal.ref}
          className="mt-14 border-y border-[#E8D590]/14 bg-[#131519]/75 px-6 py-8 backdrop-blur-sm lg:mt-20 lg:px-10"
        >
          <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0">
            {PROOF_METRICS.map((metric, idx) => (
              <MetricCell
                key={metric.id}
                numericTarget={metric.numericTarget}
                prefix={metric.prefix}
                suffix={metric.suffix}
                label={metric.label}
                detail={metric.detail}
                isVisible={metricsReveal.visible}
                delayMs={idx * 95}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
