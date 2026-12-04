import { useEffect, useState } from 'react';
import type { FormEvent } from 'react';
import {
  Phone,
  Mail,
  Linkedin,
  MessageCircle,
  Copy,
  Check,
  FileText,
  ArrowUpRight,
} from 'lucide-react';
import { CORE_SERVICES, FIRM_CONTACT, SPECIALIZED_SERVICES, TECH_PLATFORMS } from '../data/firmData';
import { useMagnetic, useRevealOnScroll } from '../hooks/useMotionEngine';

interface ContactSectionProps {
  selectedService: string;
  onClearSelectedService: () => void;
}

const SERVICE_OPTIONS = [
  'General Firm Consultation',
  ...CORE_SERVICES.map((s) => s.title),
  ...SPECIALIZED_SERVICES.map((s) => s.title),
  ...TECH_PLATFORMS.map((p) => p.title),
];

export function ContactSection({
  selectedService,
  onClearSelectedService,
}: ContactSectionProps) {
  const [name, setName] = useState('');
  const [organization, setOrganization] = useState('');
  const [contactInfo, setContactInfo] = useState('');
  const [service, setService] = useState(selectedService || 'General Firm Consultation');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [copiedField, setCopiedField] = useState<'phone' | 'email' | null>(null);

  const whatsappMagnetic = useMagnetic<HTMLAnchorElement>(0.18);
  const submitMagnetic = useMagnetic<HTMLButtonElement>(0.18);

  const headerReveal = useRevealOnScroll<HTMLDivElement>(0.15);
  const gridReveal = useRevealOnScroll<HTMLDivElement>(0.1);

  useEffect(() => {
    if (selectedService) {
      setService(selectedService);
      setSubmitted(false);
    }
  }, [selectedService]);

  const handleCopy = async (text: string, field: 'phone' | 'email') => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedField(field);
      window.setTimeout(() => setCopiedField(null), 2000);
    } catch {
      // Fallback if clipboard API unavailable inside sandbox
      setCopiedField(field);
      window.setTimeout(() => setCopiedField(null), 2000);
    }
  };

  const buildWhatsAppUrl = (customText?: string) => {
    const body =
      customText ??
      `Hello Kaushik, I would like to book a firm consultation with KbK & Consultants regarding ${service}.`;
    return `https://wa.me/${FIRM_CONTACT.whatsappNumber}?text=${encodeURIComponent(body)}`;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError('');

    const trimmedName = name.trim();
    const trimmedContact = contactInfo.trim();

    if (trimmedName.length < 2) {
      setError('Please enter your full name.');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phoneDigits = trimmedContact.replace(/\D/g, '');
    if (!emailRegex.test(trimmedContact) && phoneDigits.length < 10) {
      setError('Please enter a valid email address or 10-digit phone number.');
      return;
    }

    setSubmitted(true);
  };

  const composedBrief = `Hello Kaushik, I am ${name.trim()}${
    organization.trim() ? ` from ${organization.trim()}` : ''
  }. I would like to schedule a consultation with KbK & Consultants regarding ${service}. Contact: ${contactInfo.trim()}.${
    message.trim() ? ` Notes: ${message.trim()}` : ''
  }`;

  return (
    <section
      id="contact"
      className="relative border-t border-[#E8D590]/10 bg-[#121317] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Heading */}
        <div
          ref={headerReveal.ref}
          className={`kbk-reveal max-w-3xl ${headerReveal.visible ? 'is-visible' : ''}`}
        >
          <p className="text-xs font-medium tracking-wide text-[#D4B45E]">Get in Touch</p>
          <h2 className="mt-3 font-editorial text-[clamp(2.1rem,3.6vw,3.3rem)] font-medium leading-[1.1] text-[#E8D590]">
            Ready to Partner with KbK &amp; Consultants?
          </h2>
          <p className="mt-4 max-w-[66ch] text-base leading-relaxed text-[#A59F93]">
            Based in {FIRM_CONTACT.location}—providing institutional-grade precision to
            corporations, small business firms, and high-net-worth portfolios region-wide.
          </p>
        </div>

        {/* 2-Column Split: Direct Channels + Consultation Form */}
        <div
          ref={gridReveal.ref}
          className="mt-12 grid grid-cols-1 items-stretch gap-8 lg:mt-14 lg:grid-cols-12"
        >
          {/* Left: Direct Channels & WhatsApp Dispatch */}
          <div
            className={`kbk-reveal flex flex-col justify-between rounded-sm border border-[#E8D590]/14 bg-[#15171B] p-7 lg:col-span-5 lg:p-9 ${
              gridReveal.visible ? 'is-visible' : ''
            }`}
          >
            <div>
              <h3 className="font-editorial text-2xl font-medium text-[#ECE8DF]">
                Direct Practice Channels
              </h3>
              <p className="mt-2 text-sm text-[#A59F93]">
                Connect directly with {FIRM_CONTACT.principalName} for confidential advisory,
                audits, or tax representation.
              </p>

              <div className="mt-7 divide-y divide-[#E8D590]/12 border-y border-[#E8D590]/12">
                {/* Direct Hotline */}
                <div className="flex items-center justify-between gap-4 py-4">
                  <div className="flex items-start gap-3.5 min-w-0">
                    <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#D4B45E]" />
                    <div className="min-w-0">
                      <p className="text-xs text-[#9E998E]">Direct Hotline</p>
                      <a
                        href={FIRM_CONTACT.phoneHref}
                        className="mt-0.5 block font-mono text-sm font-medium text-[#ECE8DF] transition-colors hover:text-[#E8D590] tabular-nums"
                      >
                        {FIRM_CONTACT.phoneDisplay}
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy(FIRM_CONTACT.phoneDisplay, 'phone')}
                    aria-label="Copy phone number"
                    className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-sm border border-[#E8D590]/18 text-[#A59F93] transition-colors hover:border-[#E8D590]/50 hover:text-[#E8D590]"
                  >
                    {copiedField === 'phone' ? (
                      <Check className="h-4 w-4 text-[#E8D590]" />
                    ) : (
                      <Copy className="h-4 w-4" />
                    )}
                  </button>
                </div>

                {/* Secure Email */}
                <div className="flex items-center justify-between gap-4 py-4">
                  <div className="flex items-start gap-3.5 min-w-0">
                    <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#D4B45E]" />
                    <div className="min-w-0">
                      <p className="text-xs text-[#9E998E]">Secure Email</p>
                      <a
                        href={FIRM_CONTACT.emailHref}
                        className="mt-0.5 block truncate text-sm font-medium text-[#ECE8DF] transition-colors hover:text-[#E8D590]"
                      >
                        {FIRM_CONTACT.email}
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy(FIRM_CONTACT.email, 'email')}
                    aria-label="Copy email address"
                    className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-sm border border-[#E8D590]/18 text-[#A59F93] transition-colors hover:border-[#E8D590]/50 hover:text-[#E8D590]"
                  >
                    {copiedField === 'email' ? (
                      <Check className="h-4 w-4 text-[#E8D590]" />
                    ) : (
                      <Copy className="h-4 w-4" />
                    )}
                  </button>
                </div>

                {/* LinkedIn */}
                <div className="flex items-center justify-between gap-4 py-4">
                  <div className="flex items-start gap-3.5 min-w-0">
                    <Linkedin className="mt-0.5 h-4 w-4 shrink-0 text-[#D4B45E]" />
                    <div className="min-w-0">
                      <p className="text-xs text-[#9E998E]">LinkedIn Professional URL</p>
                      <a
                        href={FIRM_CONTACT.linkedinUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-0.5 block truncate text-sm font-medium text-[#E8D590] underline decoration-[#E8D590]/35 underline-offset-4 transition-colors hover:decoration-[#E8D590]"
                      >
                        {FIRM_CONTACT.linkedinDisplay}
                      </a>
                    </div>
                  </div>
                  <a
                    href={FIRM_CONTACT.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Open LinkedIn profile"
                    className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-sm border border-[#E8D590]/18 text-[#A59F93] transition-colors hover:border-[#E8D590]/50 hover:text-[#E8D590]"
                  >
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </div>

            <div className="mt-8 space-y-3">
              <a
                ref={whatsappMagnetic.ref}
                onMouseMove={whatsappMagnetic.onMouseMove}
                onMouseLeave={whatsappMagnetic.onMouseLeave}
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="kbk-gold-btn inline-flex min-h-[48px] w-full items-center justify-center gap-2.5 rounded-sm px-6 py-3.5 text-sm font-semibold whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E8D590]"
              >
                <MessageCircle className="h-4 w-4 shrink-0" />
                <span>Chat via WhatsApp for a Firm Consultation</span>
              </a>

              <a
                href={FIRM_CONTACT.profilePdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-sm border border-[#E8D590]/22 bg-[#121418] px-5 py-2.5 text-xs font-medium text-[#C9C4B9] transition-colors hover:border-[#E8D590]/50 hover:text-[#E8D590] whitespace-nowrap"
              >
                <FileText className="h-3.5 w-3.5 shrink-0 text-[#D4B45E]" />
                <span>View Firm Presentation Deck (PDF)</span>
              </a>
            </div>
          </div>

          {/* Right: Structured Consultation Request Form */}
          <div
            className={`kbk-reveal rounded-sm border border-[#E8D590]/14 bg-[#15171B] p-7 lg:col-span-7 lg:p-9 ${
              gridReveal.visible ? 'is-visible' : ''
            }`}
            style={{ transitionDelay: '110ms' }}
          >
            <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#E8D590]/14 pb-5">
              <div>
                <h3 className="font-editorial text-2xl font-medium text-[#ECE8DF]">
                  Schedule a Firm Consultation
                </h3>
                <p className="mt-1 text-sm text-[#A59F93]">
                  Share your mandate details to prepare an immediate WhatsApp or email briefing.
                </p>
              </div>
              {selectedService && (
                <button
                  type="button"
                  onClick={() => {
                    onClearSelectedService();
                    setService('General Firm Consultation');
                  }}
                  className="cursor-pointer text-xs text-[#A59F93] underline underline-offset-4 hover:text-[#E8D590]"
                >
                  Reset service selection
                </button>
              )}
            </div>

            {submitted ? (
              <div className="kbk-fade-rise mt-7 rounded-sm border border-[#E8D590]/35 bg-[#191C22] p-6 sm:p-7">
                <p className="text-xs font-medium tracking-wide text-[#E8D590]">
                  Consultation Brief Ready
                </p>
                <h4 className="mt-2 font-editorial text-2xl font-medium text-[#ECE8DF]">
                  Thank you, {name.trim()}.
                </h4>
                <p className="mt-2.5 text-sm leading-relaxed text-[#C2BDB2]">
                  Your consultation inquiry for <strong className="text-[#ECE8DF]">{service}</strong>{' '}
                  has been validated and formatted. Send it directly to {FIRM_CONTACT.principalName}{' '}
                  via WhatsApp or Email for priority scheduling.
                </p>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <a
                    href={buildWhatsAppUrl(composedBrief)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="kbk-gold-btn inline-flex min-h-[44px] items-center gap-2 rounded-sm px-5 py-2.5 text-xs font-semibold whitespace-nowrap"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>Send Brief via WhatsApp</span>
                  </a>

                  <a
                    href={`mailto:${FIRM_CONTACT.email}?subject=${encodeURIComponent(
                      `Firm Consultation Request — ${service}`
                    )}&body=${encodeURIComponent(composedBrief)}`}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-sm border border-[#E8D590]/35 px-5 py-2.5 text-xs font-medium text-[#E8D590] transition-colors hover:bg-[#E8D590]/10 whitespace-nowrap"
                  >
                    <Mail className="h-4 w-4" />
                    <span>Send via Email</span>
                  </a>

                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setName('');
                      setOrganization('');
                      setContactInfo('');
                      setMessage('');
                    }}
                    className="cursor-pointer px-3 py-2 text-xs text-[#A59F93] hover:text-[#ECE8DF]"
                  >
                    Edit Inquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="kbk-name" className="block text-xs font-medium text-[#C9C4B9]">
                      Full Name <span className="text-[#E8D590]">*</span>
                    </label>
                    <input
                      id="kbk-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g., Rajesh Mehta"
                      className="mt-2 block w-full rounded-sm border border-[#E8D590]/18 bg-[#0F1012] px-4 py-3 text-sm text-[#ECE8DF] placeholder-[#6B675E] transition-colors focus:border-[#E8D590] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label htmlFor="kbk-org" className="block text-xs font-medium text-[#C9C4B9]">
                      Company or Firm Name
                    </label>
                    <input
                      id="kbk-org"
                      type="text"
                      value={organization}
                      onChange={(e) => setOrganization(e.target.value)}
                      placeholder="e.g., Sovereign Alloys Pvt. Ltd."
                      className="mt-2 block w-full rounded-sm border border-[#E8D590]/18 bg-[#0F1012] px-4 py-3 text-sm text-[#ECE8DF] placeholder-[#6B675E] transition-colors focus:border-[#E8D590] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="kbk-contact"
                      className="block text-xs font-medium text-[#C9C4B9]"
                    >
                      Email or Mobile Number <span className="text-[#E8D590]">*</span>
                    </label>
                    <input
                      id="kbk-contact"
                      type="text"
                      required
                      value={contactInfo}
                      onChange={(e) => setContactInfo(e.target.value)}
                      placeholder="+91 98XXX XXXXX or email"
                      className="mt-2 block w-full rounded-sm border border-[#E8D590]/18 bg-[#0F1012] px-4 py-3 text-sm text-[#ECE8DF] placeholder-[#6B675E] transition-colors focus:border-[#E8D590] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="kbk-service"
                      className="block text-xs font-medium text-[#C9C4B9]"
                    >
                      Mandate / Practice Area
                    </label>
                    <select
                      id="kbk-service"
                      value={service}
                      onChange={(e) => setService(e.target.value)}
                      className="mt-2 block w-full rounded-sm border border-[#E8D590]/18 bg-[#0F1012] px-4 py-3 text-sm text-[#ECE8DF] transition-colors focus:border-[#E8D590] focus:outline-none"
                    >
                      {SERVICE_OPTIONS.map((option) => (
                        <option key={option} value={option} className="bg-[#15171B] text-[#ECE8DF]">
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="kbk-notes" className="block text-xs font-medium text-[#C9C4B9]">
                    Brief Overview (Optional)
                  </label>
                  <textarea
                    id="kbk-notes"
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share notice deadlines, audit scope, TRQ quota timelines, or ERP migration goals..."
                    className="mt-2 block w-full resize-none rounded-sm border border-[#E8D590]/18 bg-[#0F1012] px-4 py-3 text-sm text-[#ECE8DF] placeholder-[#6B675E] transition-colors focus:border-[#E8D590] focus:outline-none"
                  />
                </div>

                {error && (
                  <p
                    role="alert"
                    className="rounded-sm border border-amber-400/40 bg-amber-400/10 px-4 py-2.5 text-xs font-medium text-amber-200"
                  >
                    {error}
                  </p>
                )}

                <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                  <p className="text-xs text-[#8D887D]">
                    Strict client confidentiality maintained on every inquiry.
                  </p>
                  <button
                    ref={submitMagnetic.ref}
                    onMouseMove={submitMagnetic.onMouseMove}
                    onMouseLeave={submitMagnetic.onMouseLeave}
                    type="submit"
                    className="kbk-gold-btn inline-flex min-h-[46px] cursor-pointer items-center justify-center rounded-sm px-7 py-3 text-sm font-semibold whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E8D590]"
                  >
                    Prepare Consultation Brief
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
