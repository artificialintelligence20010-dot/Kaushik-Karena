import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { FIRM_CONTACT } from '../data/firmData';
import { useMagnetic } from '../hooks/useMotionEngine';

interface NavbarProps {
  scrollProgress: number;
  isScrolled: boolean;
  activeSection: string;
  onBookConsultation: (presetService?: string) => void;
}

const NAV_ITEMS = [
  { id: 'why-kbk', label: 'Why KbK' },
  { id: 'core-services', label: 'Services' },
  { id: 'specialized', label: 'Specialized' },
  { id: 'technology', label: 'Technology' },
  { id: 'contact', label: 'Contact' },
];

export function Navbar({
  scrollProgress,
  isScrolled,
  activeSection,
  onBookConsultation,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const ctaMagnetic = useMagnetic<HTMLButtonElement>(0.2);

  const handleNavClick = (id: string) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        isScrolled
          ? 'bg-[#0F1012]/90 backdrop-blur-md border-b border-[#E8D590]/14'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-6 lg:h-[72px] lg:px-10">
        {/* Zone 1: Single text element wordmark */}
        <a
          href="#hero"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('hero');
          }}
          className="font-editorial text-2xl font-semibold tracking-tight text-[#E8D590] transition-opacity duration-200 hover:opacity-90 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E8D590]/70 rounded-sm"
        >
          {FIRM_CONTACT.firmName}
        </a>

        {/* Zone 2: 5 concise single-line text navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#A59F93]"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                data-active={isActive}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.id);
                }}
                className={`kbk-nav-link py-1 transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E8D590]/70 rounded-sm ${
                  isActive ? 'text-[#E8D590]' : 'hover:text-[#ECE8DF]'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary CTA button (+ mobile menu button on small viewports) */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            ref={ctaMagnetic.ref}
            onMouseMove={ctaMagnetic.onMouseMove}
            onMouseLeave={ctaMagnetic.onMouseLeave}
            onClick={() => onBookConsultation()}
            className="kbk-gold-btn hidden sm:inline-flex cursor-pointer items-center justify-center rounded-sm px-5 py-2.5 text-xs font-semibold tracking-wide whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E8D590] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0F1012]"
          >
            Book Consultation
          </button>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-sm border border-[#E8D590]/20 text-[#ECE8DF] transition-colors hover:border-[#E8D590]/50 hover:text-[#E8D590] md:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* GPU-composited reading progress hairline */}
      <div
        aria-hidden="true"
        className="h-[2px] w-full origin-left bg-gradient-to-r from-[#A68232] via-[#E8D590] to-[#D4B45E] transition-transform duration-75 ease-out"
        style={{ transform: `scaleX(${scrollProgress})` }}
      />

      {/* Mobile navigation drawer */}
      <div
        className={`md:hidden overflow-hidden border-b border-[#E8D590]/14 bg-[#131519]/98 backdrop-blur-xl transition-all duration-300 ease-out ${
          mobileOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0 border-b-0'
        }`}
      >
        <div className="flex flex-col gap-1 px-6 py-5">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={(e) => {
                e.preventDefault();
                handleNavClick(item.id);
              }}
              className={`py-2.5 text-sm font-medium transition-colors ${
                activeSection === item.id ? 'text-[#E8D590]' : 'text-[#ECE8DF]/85 hover:text-[#E8D590]'
              }`}
            >
              {item.label}
            </a>
          ))}
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onBookConsultation();
            }}
            className="kbk-gold-btn mt-3 inline-flex w-full cursor-pointer items-center justify-center rounded-sm px-5 py-3 text-sm font-semibold"
          >
            Book a Firm Consultation
          </button>
        </div>
      </div>
    </header>
  );
}
