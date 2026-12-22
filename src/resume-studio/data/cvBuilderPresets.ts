export type MarketPresetId = 'eu-germany' | 'uk-contract' | 'us-remote' | 'pk-gulf';

export interface CvExperienceItem {
  id: string;
  company: string;
  role: string;
  location: string;
  dates: string;
  hidden?: boolean;
  bullets: string[];
}

export interface CvCertItem {
  id: string;
  name: string;
  issuer: string;
  year: string;
  hidden?: boolean;
}

export interface CvEducationItem {
  id: string;
  degree: string;
  institution: string;
  year: string;
  details?: string;
  hidden?: boolean;
}

export interface CvCustomSection {
  id: string;
  title: string;
  items: string[];
  hidden?: boolean;
}

export interface CvData {
  fullName: string;
  targetTitle: string;
  locationVisa: string;
  email: string;
  phone: string;
  linkedin: string;
  summary: string;
  experiences: CvExperienceItem[];
  education: CvEducationItem[];
  certifications: CvCertItem[];
  customSections: CvCustomSection[];
  skills: string;
}

export interface BulletBankItem {
  id: string;
  tag: string;
  text: string;
}

export const SAP_PM_BULLET_BANK: BulletBankItem[] = [
  {
    id: 'bb-cleancore',
    tag: 'Clean Core BTP',
    text: 'Enforced 3-tier Clean Core governance (Key-User → ABAP Cloud → SAP BTP side-by-side APIs), reducing custom Z-code debt by 72% and protecting automated S/4HANA upgrades.',
  },
  {
    id: 'bb-acdoca',
    tag: 'ACDOCA Close',
    text: 'Governed S/4HANA FI/CO Universal Journal (ACDOCA) readiness and Lean-Kanban Hypercare war room, cutting P1 Month-End Close defect MTTR from 5 days to <48 hours (60% faster).',
  },
  {
    id: 'bb-cloudalm',
    tag: 'Cloud ALM 2027',
    text: 'Established SAP Cloud ALM as the single Q-Gate, Requirements-to-Features, and UAT source of truth with bi-directional Jira & ServiceNow sync ahead of the 2027 SolMan sunset.',
  },
  {
    id: 'bb-fittostd',
    tag: 'Fit-to-Standard',
    text: 'Facilitated Fit-to-Standard Fiori workshops across SD, MM, and FI/CO, achieving 85%+ standard Best Practice adoption and formal WRICEF Architecture Board sign-off.',
  },
  {
    id: 'bb-cutover',
    tag: '72h Cutover',
    text: 'Directed 2 Mock Loads, Dress Rehearsal, and a minute-by-minute 72-hour weekend Cutover Runbook via Migration Cockpit (LTMC), reconciling AR/AP/Inventory/GL Trial Balances to exact $0.00 variance.',
  },
  {
    id: 'bb-o2c-p2p',
    tag: 'O2C / P2P SIT',
    text: 'Owned end-to-end SIT across Order-to-Cash (VA01 → VL02N/PGI → VF01/VKOA) and Procure-to-Pay (ME21N → MIGO 101 → MIRO 3-Way Match), eliminating cross-module handoff defects before UAT.',
  },
  {
    id: 'bb-retrofit',
    tag: 'Dual-Landscape Retrofit',
    text: 'Enforced dual-landscape transport discipline (D0/Q0/P0 vs. D1/Q1/P1) with automated Cloud ALM Retrofit, Downgrade Protection, and zero unapproved direct PRD edits.',
  },
  {
    id: 'bb-grc',
    tag: 'GRC & SoD',
    text: 'Embedded SAP Security/GRC Segregation of Duties (SoD) risk scans prior to UAT, delivering least-privilege PFCG roles with zero critical Big-4 audit findings at Go-Live.',
  },
  {
    id: 'bb-walkme',
    tag: 'WalkMe / OCM',
    text: 'Accelerated end-user Fiori adoption using WalkMe guided walkthroughs and super-user clinics, achieving 94% training completion pre-Go-Live and cutting Day-1 helpdesk tickets by 55%.',
  },
  {
    id: 'bb-rise',
    tag: 'RISE / GROW & AI',
    text: 'Advised executive sponsors on RISE vs. GROW commercial scope, Digital Access API licensing exposure, and Joule AI data-readiness roadmap inside SAP Business Suite 2026.',
  },
];

export const MARKET_PRESET_LABELS: Record<MarketPresetId, { en: string; ur: string; badge: string }> = {
  'eu-germany': {
    en: 'Germany / EU (Walldorf ATS)',
    ur: 'جرمنی / یورپ (Walldorf معیار)',
    badge: 'EU Visa',
  },
  'uk-contract': {
    en: 'UK Day-Rate Contract',
    ur: 'برطانیہ ڈی ریٹ کنٹریکٹ',
    badge: 'UK / IR35',
  },
  'us-remote': {
    en: 'US / Global Remote',
    ur: 'امریکہ / گلوبل ریموٹ',
    badge: 'US / ROI',
  },
  'pk-gulf': {
    en: 'Pakistan & Gulf Delivery Hubs',
    ur: 'پاکستان اور گلف ہبز',
    badge: 'GCC / PK',
  },
};

export const CV_MARKET_PRESETS: Record<MarketPresetId, CvData> = {
  'eu-germany': {
    fullName: 'Candidate Name',
    targetTitle: 'SAP S/4HANA Project Manager | SAP Activate, Clean Core & Cloud ALM',
    locationVisa: 'City, Country • Open to Relocation (EU Blue Card / Visa Sponsorship)',
    email: 'candidate.name@example.com',
    phone: '+00 000 000 0000',
    linkedin: 'linkedin.com/in/candidate-profile',
    summary:
      'Delivery-focused SAP Project Manager specializing in SAP S/4HANA Cloud transformations under SAP Activate methodology. Proven track record enforcing Fit-to-Standard Clean Core governance, Cloud ALM lifecycle tracking ahead of the 2027 SolMan sunset, GoBD/DSGVO-compliant cutovers, and zero-variance FI/CO/SD/MM go-lives.',
    experiences: [
      {
        id: 'exp-1',
        company: 'Enterprise Retail & Distribution Program',
        role: 'SAP Project Manager (S/4HANA Delivery & Integration)',
        location: 'Remote / EU & Global',
        dates: '2022 – Present',
        bullets: [
          'Enforced 3-tier Clean Core governance (Key-User → ABAP Cloud → SAP BTP side-by-side APIs), reducing custom Z-code debt by 72% and protecting automated S/4HANA upgrades.',
          'Established SAP Cloud ALM as the single Q-Gate, Requirements-to-Features, and UAT source of truth with bi-directional Jira & ServiceNow sync ahead of the 2027 SolMan sunset.',
          'Embedded GoBD/DSGVO masking & SAP GRC Segregation of Duties (SoD) scans prior to UAT, passing Big-4 compliance audits with zero critical findings.',
        ],
      },
      {
        id: 'exp-2',
        company: 'Industrial Operations Group',
        role: 'IT & ERP Transformation Project Manager',
        location: 'Regional Hub',
        dates: '2018 – 2022',
        bullets: [
          'Facilitated Fit-to-Standard Fiori workshops across SD, MM, and FI/CO, achieving 85%+ standard Best Practice adoption and formal WRICEF Architecture Board sign-off.',
          'Directed 2 Mock Loads, Dress Rehearsal, and a 72-hour weekend Cutover Runbook via Migration Cockpit (LTMC), reconciling Trial Balances to exact $0.00 variance.',
        ],
      },
    ],
    education: [
      { id: 'edu-1', degree: 'MBA — Strategy, Finance & Operations', institution: 'Accredited Business School', year: '2016 – 2018', details: 'ERP Governance & Financial Analysis' },
      { id: 'edu-2', degree: 'Bachelor of Science (Computer / Business Systems)', institution: 'University Name', year: '2012 – 2016' },
    ],
    certifications: [
      { id: 'cert-1', name: 'SAP Certified Associate – Project Manager (C_ACT)', issuer: 'SAP (Target / Active)', year: '2026' },
      { id: 'cert-2', name: 'Project Management Professional (PMP)', issuer: 'PMI', year: '2022' },
      { id: 'cert-3', name: 'Professional Scrum Master II (PSM II) & PAL I', issuer: 'Scrum.org', year: '2024' },
    ],
    customSections: [
      { id: 'cust-eu-lang', title: 'Languages & Work Authorization', items: ['English — Fluent / C1 (Business & Technical Delivery)', 'German — A2 (Actively progressing toward B1)', 'EU Blue Card Eligible — Ready to relocate to Germany / EU'] },
    ],
    skills:
      'SAP Activate (6 Phases & Q-Gates), SAP Cloud ALM, RISE/GROW with SAP, Clean Core (3-Tier / BTP), S/4HANA FI/CO (ACDOCA), SD (O2C/VKOA), MM (P2P/OBYC), SAP Signavio, LeanIX, WalkMe, Tricentis, Migration Cockpit (LTMC), GoBD / DSGVO (GDPR), GRC/SoD, Retrofit, Agile/Scrum & Kanban Hypercare',
  },
  'uk-contract': {
    fullName: 'Candidate Name',
    targetTitle: 'Interim SAP S/4HANA Delivery Manager | RISE, Signavio & Cutover Lead',
    locationVisa: 'City, UK / Remote Contract Ready (Day-Rate / Inside or Outside IR35)',
    email: 'candidate.name@example.com',
    phone: '+00 000 000 0000',
    linkedin: 'linkedin.com/in/candidate-profile',
    summary:
      'Hands-on SAP Programme & Delivery Manager combining PMP / PRINCE2-aligned stage-gate governance and Agile-in-Activate execution. Delivered multi-stream S/4HANA Cloud transitions with tight System Integrator (SI) accountability, zero-variance cutovers, and measurable Hypercare SLA compression.',
    experiences: [
      {
        id: 'exp-1',
        company: 'Tier-1 Transformation Programme',
        role: 'SAP Delivery Manager (S/4HANA Cutover & Hypercare)',
        location: 'London / Hybrid Remote',
        dates: '2022 – Present',
        bullets: [
          'Governed S/4HANA FI/CO Universal Journal (ACDOCA) readiness and Lean-Kanban Hypercare war room, cutting P1 Month-End Close defect MTTR from 5 days to <48 hours (60% faster).',
          'Enforced dual-landscape transport discipline (D0/Q0/P0 vs. D1/Q1/P1) with automated Cloud ALM Retrofit, Downgrade Protection, and zero unapproved direct PRD edits.',
          'Managed System Integrator (SI) milestone sign-offs, SteerCo RAG reporting, and RAID escalation logs across FI/CO, SD, MM, Basis, and Integration leads.',
        ],
      },
    ],
    education: [
      { id: 'edu-1', degree: 'MBA — Strategy & Finance', institution: 'Accredited Business School', year: '2016 – 2018' },
    ],
    certifications: [
      { id: 'cert-1', name: 'PMP • PRINCE2-Aligned Stage-Gate Governance', issuer: 'PMI', year: '2022' },
      { id: 'cert-2', name: 'SAP Activate Project Manager (C_ACT)', issuer: 'SAP', year: '2026' },
      { id: 'cert-3', name: 'PSM II & PAL I (Agile-in-Activate)', issuer: 'Scrum.org', year: '2024' },
    ],
    customSections: [
      { id: 'cust-uk-avail', title: 'Engagement Availability', items: ['Available for UK/EU Day-Rate Contracts (Remote or Hybrid)', 'Experienced in multi-partner SI governance & IR35-compliant deliverables'] },
    ],
    skills:
      'RISE with SAP, SAP Activate Q-Gates, SI Vendor Governance, SteerCo RAG & RAID, Cutover & Dress Rehearsal, Cloud ALM, SAP Signavio, LeanIX, FI/CO/SD/MM Integration, OData/CPI/IDocs, GRC/SoD, Hypercare & AMS Handover',
  },
  'us-remote': {
    fullName: 'Candidate Name',
    targetTitle: 'SAP S/4HANA Project Manager | Clean Core, Multi-Cloud & AI Business Suite',
    locationVisa: 'City, Country • US / Global Remote (Flexible EST/CST Overlap)',
    email: 'candidate.name@example.com',
    phone: '+00 000 000 0000',
    linkedin: 'linkedin.com/in/candidate-profile',
    summary:
      'ROI-driven SAP Project Manager turning complex S/4HANA Cloud implementations into predictable business outcomes. Expert in decoupled B2B/BTP integrations, Agile-in-Activate sprints, Digital Access licensing protection, and Joule AI-ready Clean Core delivery.',
    experiences: [
      {
        id: 'exp-1',
        company: 'North America Distribution Transformation',
        role: 'SAP Project Manager (S/4HANA & B2B Portal Integration)',
        location: 'Remote (US Overlap)',
        dates: '2022 – Present',
        bullets: [
          'Advised executive sponsors on RISE vs. GROW commercial scope, Digital Access API licensing exposure, and Joule AI data-readiness roadmap inside SAP Business Suite 2026.',
          'Owned end-to-end SIT across Order-to-Cash (VA01 → VL02N/PGI → VF01/VKOA) and Procure-to-Pay (ME21N → MIGO 101 → MIRO 3-Way Match), eliminating cross-module defects pre-UAT.',
          'Accelerated end-user Fiori adoption using WalkMe guided walkthroughs, achieving 94% training completion pre-Go-Live and cutting Day-1 helpdesk tickets by 55%.',
        ],
      },
    ],
    education: [
      { id: 'edu-1', degree: 'MBA — Strategy & Finance', institution: 'Accredited Business School', year: '2016 – 2018' },
    ],
    certifications: [
      { id: 'cert-1', name: 'Project Management Professional (PMP)', issuer: 'PMI', year: '2022' },
      { id: 'cert-2', name: 'SAP Certified Associate – Project Manager (C_ACT)', issuer: 'SAP', year: '2026' },
      { id: 'cert-3', name: 'MBA (Strategy & Finance) • PSM II • PAL I', issuer: 'Accredited', year: '2024' },
    ],
    customSections: [
      { id: 'cust-us-proj', title: 'Key S/4HANA Transformation Highlights', items: ['Led decoupled React/.NET B2B portal integration syncing 500k annual orders via OData APIs', 'Compressed FI/CO P1 Month-End Close defect MTTR by 60% via Lean-Kanban Hypercare'] },
    ],
    skills:
      'SAP S/4HANA Cloud, RISE/GROW with SAP, Joule AI Readiness, SAP BDC, Clean Core Tier 1–3, SAP BTP / REST / OData APIs, Integration Suite (CPI), Cloud ALM + Jira, Migration Cockpit, FI/CO (ACDOCA), SD, MM, Lean-Kanban Hypercare',
  },
  'pk-gulf': {
    fullName: 'Candidate Name',
    targetTitle: 'SAP Project Manager | S/4HANA Rollouts (GCC, UAE, KSA & South Asia)',
    locationVisa: 'City, Country • Relocation & Remote Ready',
    email: 'candidate.name@example.com',
    phone: '+00 000 000 0000',
    linkedin: 'linkedin.com/in/candidate-profile',
    summary:
      'Results-oriented SAP Project Manager experienced in governing cross-border S/4HANA implementations, ECC-to-S/4 transitions, and enterprise delivery hubs across GCC, UAE, KSA, and South Asia. Strong command of FI/CO, SD, MM, Clean Core, VAT/ZATCA readiness, and stakeholder alignment.',
    experiences: [
      {
        id: 'exp-1',
        company: 'GCC & Pakistan Enterprise Delivery Hub',
        role: 'SAP Project Manager (S/4HANA Cloud & Hypercare Lead)',
        location: 'Karachi / Dubai / Riyadh (Hybrid)',
        dates: '2022 – Present',
        bullets: [
          'Directed 2 Mock Loads, Dress Rehearsal, and a minute-by-minute 72-hour weekend Cutover Runbook via Migration Cockpit (LTMC), reconciling AR/AP/Inventory/GL Trial Balances to exact $0.00 variance.',
          'Governed S/4HANA FI/CO Universal Journal (ACDOCA) readiness and Lean-Kanban Hypercare war room, cutting P1 Month-End Close defect MTTR from 5 days to <48 hours (60% faster).',
          'Facilitated Fit-to-Standard Fiori workshops across SD, MM, and FI/CO, achieving 85%+ standard Best Practice adoption and formal WRICEF Architecture Board sign-off.',
        ],
      },
    ],
    education: [
      { id: 'edu-1', degree: 'MBA — Finance & Management', institution: 'Accredited Business School', year: '2016 – 2018' },
    ],
    certifications: [
      { id: 'cert-1', name: 'Project Management Professional (PMP)', issuer: 'PMI', year: '2022' },
      { id: 'cert-2', name: 'SAP Certified Associate – Project Manager (C_ACT)', issuer: 'SAP', year: '2026' },
      { id: 'cert-3', name: 'PSM II & PAL I', issuer: 'Scrum.org', year: '2024' },
    ],
    customSections: [
      { id: 'cust-pk-lang', title: 'Languages & Mobility', items: ['English (Fluent) • Urdu (Native)', 'Available for Karachi / Dubai / Riyadh hybrid or full relocation'] },
    ],
    skills:
      'SAP Activate, Greenfield / Brownfield / SDT, S/4HANA FI/CO, SD (O2C), MM (P2P), SAP Cloud ALM, RISE / GROW with SAP, Clean Core & BTP, Migration Cockpit (LTMC), GRC/SoD, Multi-Entity Consolidation, GCC VAT / E-Invoicing Readiness',
  },
};
