export interface PillarItem {
  number: string;
  title: string;
  description: string;
  credential: string;
}

export interface ServiceDetail {
  id: string;
  title: string;
  summary: string;
  deliverables: string[];
  category: 'corporate' | 'taxation';
}

export interface SpecializedService {
  id: string;
  number: string;
  title: string;
  focus: string;
  description: string;
  highlights: string[];
}

export interface TechPlatform {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  capabilities: string[];
}

const BASE = import.meta.env.BASE_URL;

export const FIRM_CONTACT = {
  firmName: 'KbK & Consultants',
  principalName: 'Kaushik Karena',
  role: 'CA Intermediate Article Assistant & AI-Driven Financial Professional',
  location: 'Rajkot, Gujarat, India',
  phoneDisplay: '+91 93285 53151',
  phoneHref: 'tel:+919328553151',
  whatsappNumber: '919328553151',
  email: 'kaushikkarena2956@gmail.com',
  emailHref: 'mailto:kaushikkarena2956@gmail.com',
  linkedinDisplay: 'linkedin.com/in/kaushik-karena-7a5313349',
  linkedinUrl: 'https://www.linkedin.com/in/kaushik-karena-7a5313349',
  profilePdfUrl: `${BASE}assets/aistudio/Institutional-Grade-Financial-Expertise-Powered-by-AI-Automation-Rooted-in-CA-Discipline_2985bc2a.pdf`,
  portraitUrl: `${BASE}assets/kaushik-portrait.jpg`,
  facetTextureUrl: `${BASE}assets/obsidian-gold-facet.jpg`,
};

export const PROOF_METRICS = [
  {
    id: 'portfolio-scale',
    numericTarget: 1000,
    prefix: '₹',
    suffix: '+ Cr',
    label: 'Corporate Portfolio Audit Exposure',
    detail: 'Audit verification & financial reporting precision',
  },
  {
    id: 'first-attempt',
    numericTarget: 1,
    prefix: '',
    suffix: 'st Attempt',
    label: 'CA Intermediate (Both Groups)',
    detail: 'Mastery of Indian accounting & regulatory frameworks',
  },
  {
    id: 'sebi-nism',
    numericTarget: 100,
    prefix: '',
    suffix: '%',
    label: 'SEBI (NISM) Certified Discipline',
    detail: 'Capital markets & investor protection compliance',
  },
  {
    id: 'erp-ecosystems',
    numericTarget: 4,
    prefix: '0',
    suffix: ' Stacks',
    label: 'Enterprise ERP & AI Workflows',
    detail: 'Tally, Miracle, Profit NX, Ornate NX & AI Prompting',
  },
];

export const WHY_CHOOSE_PILLARS: PillarItem[] = [
  {
    number: '01',
    title: 'First-Attempt Excellence',
    credential: 'CA Intermediate · Both Groups',
    description:
      'Cleared CA Intermediate (Both Groups) in the very first attempt—reflecting intense technical discipline, sharp analytical skills, and a complete mastery of complex Indian accounting and regulatory frameworks.',
  },
  {
    number: '02',
    title: 'Scale & Trust',
    credential: '₹1,000+ Crore Client Portfolios',
    description:
      'Trusted with rigorous audit verification and financial reporting workflows for premier corporate client portfolios valued over ₹1,000 Crores, delivering zero-error precision at an institutional scale.',
  },
  {
    number: '03',
    title: 'AI-Driven Innovation',
    credential: 'Certified Generative AI Prompting',
    description:
      'Fully certified in Generative AI prompting methodologies to instantly clean messy, unstructured data ledgers, accelerating traditional audit and data verification speeds significantly.',
  },
  {
    number: '04',
    title: 'SEBI-Certified Insight',
    credential: 'SEBI (NISM) Capital Markets',
    description:
      'Certified by SEBI (NISM) in capital market fundamentals and investor protection frameworks, ensuring your business investments remain robustly insulated and fully compliant.',
  },
];

export const CORE_SERVICES: ServiceDetail[] = [
  {
    id: 'statutory-bank-audits',
    category: 'corporate',
    title: 'Statutory & Bank Audits',
    summary: 'Early discrepancy detection and zero structural errors.',
    deliverables: [
      'Comprehensive ledger scrutiny and internal control testing',
      'Bank concurrent, revenue, and stock audit verifications',
      'Board-ready statutory audit schedules and compliance notes',
    ],
  },
  {
    id: 'mca-compliance',
    category: 'corporate',
    title: 'MCA Compliance & Filings',
    summary: 'Full-cycle ROC submissions, annual returns, and registers.',
    deliverables: [
      'AOC-4, MGT-7, and event-based ROC filings without late penalties',
      'Statutory register maintenance and director KYC compliance',
      'Secretarial calendar monitoring for active corporate entities',
    ],
  },
  {
    id: 'company-registrations',
    category: 'corporate',
    title: 'New Company Registrations',
    summary: 'Legally sound setup of Pvt Ltd, LLP, and OPC entities.',
    deliverables: [
      'Entity structure advisory tailored to tax and equity objectives',
      'SPICe+ incorporation, MOA/AOA drafting, PAN, TAN, and GST setup',
      'Post-incorporation commencement and banking documentation',
    ],
  },
  {
    id: 'partnership-conversion',
    category: 'corporate',
    title: 'Partnership to Pvt Ltd Conversion',
    summary: 'Restructuring to unlock funding and limited liability.',
    deliverables: [
      'Capital gains neutral conversion roadmap under statutory rules',
      'Asset, liability, and contract continuity documentation',
      'Equity cap-table structuring for institutional readiness',
    ],
  },
  {
    id: 'income-tax-notices',
    category: 'taxation',
    title: 'Income Tax Notice Replies',
    summary: 'Legal drafting and representation for scrutiny and assessment notices.',
    deliverables: [
      'Structured point-by-point legal submissions on the Income Tax portal',
      'Reconciliation of AIS, TIS, Form 26AS, and financial statements',
      'Evidence compilation for faceless assessment proceedings',
    ],
  },
  {
    id: 'gst-notices-compliance',
    category: 'taxation',
    title: 'GST Notice Replies & Compliance',
    summary: 'Show-cause notices, reconciliations, and monthly return filing.',
    deliverables: [
      'Automated GSTR-2B vs. purchase register ITC matching',
      'Drafting replies to DRC-01, ASMT-10, and show-cause notices',
      'Timely GSTR-1, GSTR-3B, and annual GSTR-9 / 9C filings',
    ],
  },
  {
    id: 'departmental-appeals',
    category: 'taxation',
    title: 'Departmental Appeals',
    summary: 'Representation before CIT(A) and the ITAT.',
    deliverables: [
      'Statement of Facts and Grounds of Appeal drafting',
      'Case law research and judicial precedent alignment',
      'End-to-end appellate submission tracking and hearing support',
    ],
  },
  {
    id: 'corporate-tax-tds',
    category: 'taxation',
    title: 'Corporate Tax & TDS/TCS',
    summary: 'Tax planning and reconciliations that eliminate compliance gaps.',
    deliverables: [
      'Advance tax estimation and effective tax-rate optimization',
      'Quarterly 24Q, 26Q, 27Q, and TCS return filing with TRACES checks',
      'Automated vendor deduction verification to prevent disallowances',
    ],
  },
];

export const SPECIALIZED_SERVICES: SpecializedService[] = [
  {
    id: 'demat-trading',
    number: '01',
    title: 'Demat & Trading Account Opening',
    focus: 'Broker Onboarding & Equity Structuring',
    description:
      'Onboarding and strategic alignment for setting up compliant trading and Demat structures with top-tier brokers like Globe Capital.',
    highlights: [
      'Corporate, HUF, and HNI Demat architecture setup',
      'Direct coordination with top-tier brokerage desks including Globe Capital',
      'SEBI-aligned documentation and compliance readiness',
    ],
  },
  {
    id: 'trq-gold-import',
    number: '02',
    title: 'TRQ Gold Import Assistance',
    focus: 'International Commodity Import Quotas',
    description:
      'Advanced advisory for importing gold under the Tariff Rate Quota (TRQ) mechanism, managing quota banking approvals, and streamlining landing compliance costs.',
    highlights: [
      'Tariff Rate Quota (TRQ) eligibility and documentation advisory',
      'Quota banking approvals, customs alignment, and bullion compliance',
      'Landing cost optimization and regulatory reconciliation',
    ],
  },
  {
    id: 'investment-accounting',
    number: '03',
    title: 'Investment Accounting & Reconciliation',
    focus: 'Equity & Capital Market Portfolios',
    description:
      'Pristine, automated reconciliation structures built for intricate equity and stock market portfolios to maintain highly organized accounting ledgers.',
    highlights: [
      'Automated contract-note ingestion and FIFO / capital gains schedules',
      'Intraday, F&O, dividend, and corporate action ledger alignment',
      'Audit-ready portfolio statements for tax filing and board review',
    ],
  },
];

export const TECH_PLATFORMS: TechPlatform[] = [
  {
    id: 'tally-miracle',
    title: 'Tally & Miracle Platforms',
    subtitle: 'Core Accounting & Digitized Compliance',
    description:
      'Secure bookkeeping, payroll, and digitized compliance on Tally and Miracle.',
    capabilities: [
      'Structured voucher controls & GST-ready ledger taxonomy',
      'Automated payroll processing and statutory deductions',
      'Multi-entity consolidation with audit trail integrity',
    ],
  },
  {
    id: 'profit-ornate',
    title: 'Profit NX & Ornate NX',
    subtitle: 'SME Enterprise Resource Planning',
    description:
      'Secure ERP operations for growing SMEs with financial transparency.',
    capabilities: [
      'Inventory-to-ledger synchronization across branches',
      'Real-time receivables, payables, and cash-flow visibility',
      'Role-based financial controls for growing operations',
    ],
  },
  {
    id: 'jewelers-software',
    title: 'Premium Retail Jewelers Software',
    subtitle: 'Bullion Valuation & Hallmark Audits',
    description:
      'Valuation bookkeeping and hallmark ledger checks for jewellery retail.',
    capabilities: [
      'Fine-weight gold & karigar metal balance reconciliations',
      'HUID / hallmark stock ledger verification and audit checks',
      'Precision bullion valuation aligned with statutory standards',
    ],
  },
  {
    id: 'data-automation',
    title: 'Advanced Data Automation',
    subtitle: 'Generative AI & Financial Modeling',
    description:
      'Excel modeling and AI prompting that turn raw data into financial slides.',
    capabilities: [
      'Unstructured bank & ERP data cleansing via Generative AI workflows',
      'Dynamic Excel reconciliation models with error-flagging formulas',
      'Executive-ready financial presentations and board review packs',
    ],
  },
];

export const WORKFLOW_STAGES = [
  {
    step: '01',
    name: 'Unstructured Data Ingestion',
    traditionalTime: '6–8 hrs manual entry',
    aiTime: '12 mins structured parsing',
    traditionalWidth: 92,
    aiWidth: 16,
    detail: 'Raw bank statements, broker contract notes, and multi-ERP exports normalized cleanly.',
  },
  {
    step: '02',
    name: 'GST & Ledger Reconciliation',
    traditionalTime: '4–5 hrs line-by-line check',
    aiTime: '18 mins automated variance flags',
    traditionalWidth: 84,
    aiWidth: 22,
    detail: 'Cross-matching GSTR-2B, TDS 26AS, and Tally / Profit NX books with zero missed discrepancies.',
  },
  {
    step: '03',
    name: 'CA Review & Board Reporting',
    traditionalTime: '3–4 hrs formatting slides',
    aiTime: '25 mins executive-ready pack',
    traditionalWidth: 74,
    aiWidth: 26,
    detail: 'CA Intermediate discipline validates every schedule before delivering crisp executive financials.',
  },
];
