import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { TECH_PLATFORMS, WORKFLOW_STAGES } from '../data/firmData';
import { useRevealOnScroll } from '../hooks/useMotionEngine';

interface TechnologySectionProps {
  onSelectServiceForInquiry: (serviceName: string) => void;
}

export function TechnologySection({ onSelectServiceForInquiry }: TechnologySectionProps) {
  const [selectedPlatformId, setSelectedPlatformId] = useState(TECH_PLATFORMS[0].id);
  const [workflowMode, setWorkflowMode] = useState<'ai' | 'traditional'>('ai');

  const headerReveal = useRevealOnScroll<HTMLDivElement>(0.15);
  const contentReveal = useRevealOnScroll<HTMLDivElement>(0.12);

  const selectedPlatform =
    TECH_PLATFORMS.find((p) => p.id === selectedPlatformId) ?? TECH_PLATFORMS[0];

  return (
    <section
      id="technology"
      className="relative border-t border-[#E8D590]/10 bg-[#0F1012] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Header */}
        <div
          ref={headerReveal.ref}
          className={`kbk-reveal max-w-3xl ${headerReveal.visible ? 'is-visible' : ''}`}
        >
          <p className="text-xs font-medium tracking-wide text-[#D4B45E]">
            Technology &amp; ERP Infrastructure
          </p>
          <h2 className="mt-3 font-editorial text-[clamp(2rem,3.4vw,3.1rem)] font-medium leading-[1.12] text-[#E8D590]">
            Digital-First Accounting Operations
          </h2>
          <p className="mt-3.5 max-w-[65ch] text-base leading-relaxed text-[#A59F93]">
            Deep fluency across enterprise accounting ERPs, bullion retail ledgers, and certified
            Generative AI prompting—transforming raw unstructured vouchers into executive clarity.
          </p>
        </div>

        {/* Interactive Split: Platform Architecture Selector + Live Workflow Velocity Visualizer */}
        <div
          ref={contentReveal.ref}
          className="mt-12 grid grid-cols-1 items-stretch gap-8 lg:mt-14 lg:grid-cols-12"
        >
          {/* Left: Interactive 4-Platform Stack Selector */}
          <div
            className={`kbk-reveal flex flex-col justify-between rounded-sm border border-[#E8D590]/14 bg-[#15171B] p-6 sm:p-8 lg:col-span-6 ${
              contentReveal.visible ? 'is-visible' : ''
            }`}
          >
            <div>
              <p className="text-xs font-medium tracking-wide text-[#A59F93]">
                Select an Infrastructure Stack
              </p>

              <div
                role="tablist"
                aria-label="Accounting ERP and automation stacks"
                className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2"
              >
                {TECH_PLATFORMS.map((platform, idx) => {
                  const active = platform.id === selectedPlatform.id;
                  return (
                    <button
                      key={platform.id}
                      role="tab"
                      aria-selected={active}
                      type="button"
                      onClick={() => setSelectedPlatformId(platform.id)}
                      className={`group flex cursor-pointer flex-col items-start rounded-sm border px-4 py-3.5 text-left transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E8D590]/60 ${
                        active
                          ? 'border-[#E8D590]/60 bg-[#1D2027]'
                          : 'border-[#E8D590]/12 bg-[#121418] hover:border-[#E8D590]/30'
                      }`}
                    >
                      <span className="font-mono text-[11px] text-[#D4B45E] tabular-nums">
                        0{idx + 1}
                      </span>
                      <span
                        className={`mt-1 text-sm font-semibold transition-colors ${
                          active ? 'text-[#E8D590]' : 'text-[#ECE8DF] group-hover:text-[#E8D590]'
                        }`}
                      >
                        {platform.title}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Active Platform Detail Panel (animated key transition) */}
              <div
                key={selectedPlatform.id}
                className="kbk-fade-rise mt-7 border-t border-[#E8D590]/14 pt-6"
              >
                <p className="text-xs font-medium text-[#D4B45E]">{selectedPlatform.subtitle}</p>
                <h3 className="mt-1.5 font-editorial text-2xl font-medium text-[#ECE8DF] sm:text-3xl">
                  {selectedPlatform.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#C2BDB2]">
                  {selectedPlatform.description}
                </p>

                <ul className="mt-5 space-y-2.5">
                  {selectedPlatform.capabilities.map((cap) => (
                    <li key={cap} className="flex items-start gap-2.5 text-sm text-[#D6D1C6]">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#E8D590]"
                      />
                      <span>{cap}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-8 border-t border-[#E8D590]/12 pt-5">
              <button
                type="button"
                onClick={() => onSelectServiceForInquiry(selectedPlatform.title)}
                className="inline-flex cursor-pointer items-center gap-2 text-xs font-semibold text-[#E8D590] transition-colors hover:text-[#F6E9BC] whitespace-nowrap"
              >
                <span>Deploy {selectedPlatform.title} for your firm</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          {/* Right: Interactive AI Automation vs Traditional Turnaround Visualizer */}
          <div
            className={`kbk-reveal flex flex-col justify-between rounded-sm border border-[#E8D590]/14 bg-[#15171B] p-6 sm:p-8 lg:col-span-6 ${
              contentReveal.visible ? 'is-visible' : ''
            }`}
            style={{ transitionDelay: '110ms' }}
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E8D590]/14 pb-5">
                <div>
                  <p className="text-xs font-medium text-[#D4B45E]">
                    Workflow Velocity Comparison
                  </p>
                  <h3 className="mt-1 font-editorial text-2xl font-medium text-[#ECE8DF]">
                    CA Discipline + Generative AI
                  </h3>
                </div>

                {/* Segmented Control Toggle */}
                <div
                  role="tablist"
                  aria-label="Compare AI workflow against traditional manual workflow"
                  className="inline-flex items-center gap-1 rounded-sm border border-[#E8D590]/18 bg-[#0F1012] p-1"
                >
                  <button
                    role="tab"
                    aria-selected={workflowMode === 'ai'}
                    type="button"
                    onClick={() => setWorkflowMode('ai')}
                    className={`cursor-pointer rounded-sm px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                      workflowMode === 'ai'
                        ? 'bg-[#E8D590] text-[#111215] font-semibold'
                        : 'text-[#A59F93] hover:text-[#ECE8DF]'
                    }`}
                  >
                    KbK AI Workflow
                  </button>
                  <button
                    role="tab"
                    aria-selected={workflowMode === 'traditional'}
                    type="button"
                    onClick={() => setWorkflowMode('traditional')}
                    className={`cursor-pointer rounded-sm px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                      workflowMode === 'traditional'
                        ? 'bg-[#E8D590] text-[#111215] font-semibold'
                        : 'text-[#A59F93] hover:text-[#ECE8DF]'
                    }`}
                  >
                    Manual Ledger
                  </button>
                </div>
              </div>

              {/* Animated Stage Bars (GPU scaleX transition) */}
              <div className="mt-6 space-y-6">
                {WORKFLOW_STAGES.map((stage) => {
                  const pct =
                    workflowMode === 'ai' ? stage.aiWidth : stage.traditionalWidth;
                  const timeLabel =
                    workflowMode === 'ai' ? stage.aiTime : stage.traditionalTime;

                  return (
                    <div key={stage.step} className="space-y-2">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <div className="flex items-baseline gap-2.5">
                          <span className="font-mono text-xs text-[#D4B45E] tabular-nums">
                            {stage.step}
                          </span>
                          <span className="text-sm font-semibold text-[#ECE8DF]">
                            {stage.name}
                          </span>
                        </div>
                        <span className="font-mono text-xs text-[#E8D590] tabular-nums">
                          {timeLabel}
                        </span>
                      </div>

                      {/* Track & GPU scaleX fill */}
                      <div className="h-2 w-full overflow-hidden rounded-full bg-[#0F1012] border border-[#E8D590]/10">
                        <div
                          className={`h-full w-full origin-left rounded-full transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                            workflowMode === 'ai'
                              ? 'bg-gradient-to-r from-[#B58D35] via-[#E8D590] to-[#F3E2A5]'
                              : 'bg-[#5B5852]'
                          }`}
                          style={{ transform: `scaleX(${pct / 100})` }}
                        />
                      </div>

                      <p className="text-xs leading-relaxed text-[#9E998E]">{stage.detail}</p>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-[#E8D590]/12 pt-5 text-xs">
              <span className="text-[#A59F93]">
                {workflowMode === 'ai'
                  ? 'Typical cycle: under 1 hour with verified CA sign-off'
                  : 'Typical cycle: 13–17 hours of manual spreadsheet work'}
              </span>
              <span className="font-mono font-medium text-[#E8D590] tabular-nums">
                {workflowMode === 'ai' ? 'Zero Unstructured Clutter' : 'High Discrepancy Risk'}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
