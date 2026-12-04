import { FIRM_CONTACT } from '../data/firmData';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[#E8D590]/14 bg-[#0B0C0E] py-12">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
          <div>
            <a
              href="#hero"
              className="font-editorial text-2xl font-semibold tracking-tight text-[#E8D590]"
            >
              {FIRM_CONTACT.firmName}
            </a>
            <p className="mt-1.5 text-xs text-[#8D887D]">
              {FIRM_CONTACT.principalName} · {FIRM_CONTACT.location}
            </p>
          </div>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-[#A59F93]"
          >
            <a href="#why-kbk" className="transition-colors hover:text-[#E8D590] whitespace-nowrap">
              Why KbK
            </a>
            <a
              href="#core-services"
              className="transition-colors hover:text-[#E8D590] whitespace-nowrap"
            >
              Core Services
            </a>
            <a
              href="#specialized"
              className="transition-colors hover:text-[#E8D590] whitespace-nowrap"
            >
              Specialized
            </a>
            <a
              href="#technology"
              className="transition-colors hover:text-[#E8D590] whitespace-nowrap"
            >
              Technology
            </a>
            <a href="#contact" className="transition-colors hover:text-[#E8D590] whitespace-nowrap">
              Contact
            </a>
            <a
              href={FIRM_CONTACT.profilePdfUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-[#E8D590] whitespace-nowrap"
            >
              Firm Profile PDF
            </a>
          </nav>
        </div>

        <div className="mt-8 flex flex-col justify-between gap-3 border-t border-[#E8D590]/10 pt-6 text-xs text-[#736F66] sm:flex-row sm:items-center">
          <p>
            © {year} {FIRM_CONTACT.firmName}. All rights reserved.
          </p>
          <p>
            Financial Advisory · Taxation &amp; Litigation · Statutory Auditing · AI-Driven CA
            Workflows
          </p>
        </div>
      </div>
    </footer>
  );
}
