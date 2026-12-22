import type { CvData } from './cvBuilderPresets';

export type CoverLetterRoleId =
  | 'general-pro'
  | 'sap-pm'
  | 'rise-program'
  | 'cloud-alm'
  | 'software-tech'
  | 'finance-audit'
  | 'operations-supply'
  | 'marketing-sales'
  | 'fresh-grad'
  | 'short-recruiter';

export interface CoverLetterTemplate {
  id: CoverLetterRoleId;
  labelEn: string;
  labelUr: string;
  badge: string;
  subjectTemplate: string;
  bodyTemplate: string;
}

export interface JobContextInfo {
  targetRole: string;
  companyName: string;
  hiringManager: string;
  recruiterEmail: string;
  matchedKeywords: string[];
}

export const KNOWN_SAP_JD_KEYWORDS: string[] = [
  'S/4HANA', 'RISE with SAP', 'GROW with SAP', 'Clean Core', 'Cloud ALM',
  'SAP Activate', 'Fit-to-Standard', 'BTP', 'ABAP Cloud', 'ACDOCA', 'FI/CO',
  'SD', 'MM', 'PP', 'EWM', 'TM', 'SuccessFactors', 'Ariba', 'Signavio',
  'LeanIX', 'WalkMe', 'Joule', 'Tricentis', 'WRICEF', 'Cutover', 'Hypercare',
  'Data Migration', 'SIT', 'UAT', 'GRC', 'SoD', 'PMP', 'Agile', 'Scrum',
  'PRINCE2', 'Q-Gate', 'Stakeholder Management', 'RAID', 'React', 'TypeScript',
  'Python', 'AWS', 'SQL', 'Power BI', 'Budget', 'Forecasting', 'Compliance',
  'Supply Chain', 'Procurement', 'Logistics', 'CRM', 'SEO', 'Sales',
];

export const COVER_LETTER_TEMPLATES: CoverLetterTemplate[] = [
  {
    id: 'general-pro',
    labelEn: 'General Professional / Executive',
    labelUr: 'جنرل پروفیشنل / ایگزیکٹو',
    badge: 'Universal',
    subjectTemplate: 'Application: {TargetRole} — {FullName}',
    bodyTemplate: `Dear {HiringManager},

I am writing to apply for the {TargetRole} position at {CompanyName}. I bring a proven track record of delivering measurable outcomes, aligning cross-functional stakeholders, and maintaining high quality under tight deadlines.

Key highlights from my background:
• {TopAchievement1}
• {TopAchievement2}

Core strengths matching this role: {KeywordLine}
Credentials: {Certifications}

Please find my ATS-formatted Resume attached. I would welcome the opportunity to discuss how my experience can support {CompanyName}'s priorities.

Best regards,
{FullName}
{ContactFooter}`,
  },
  {
    id: 'sap-pm',
    labelEn: 'SAP S/4HANA Project Manager',
    labelUr: 'SAP S/4HANA پروجیکٹ مینیجر',
    badge: 'Core PM',
    subjectTemplate: 'Application: {TargetRole} — {FullName} ({CertShort})',
    bodyTemplate: `Dear {HiringManager},

I am writing to express my strong interest in the {TargetRole} position at {CompanyName}. With hands-on delivery leadership across SAP S/4HANA implementations, SAP Activate governance, and cross-functional team orchestration, I bring a disciplined focus on Clean Core compliance, on-time Cutover, and measurable business outcomes.

Highlights directly relevant to this role include:
• {TopAchievement1}
• {TopAchievement2}

Core strengths & alignment: {KeywordLine}
Key credentials: {Certifications}

I would welcome the opportunity to discuss how my structured governance across Discover through Run can support {CompanyName}'s upcoming SAP milestones. Please find my formatted ATS Resume attached for your review.

Best regards,
{FullName}
{ContactFooter}`,
  },
  {
    id: 'rise-program',
    labelEn: 'RISE / GROW Program Manager',
    labelUr: 'RISE / GROW پروگرام مینیجر',
    badge: 'Executive',
    subjectTemplate: '{TargetRole} Application — {FullName} | RISE & Clean Core',
    bodyTemplate: `Dear {HiringManager},

I am excited to apply for the {TargetRole} opportunity at {CompanyName}. Leading modern SAP transformations under RISE with SAP and GROW with SAP requires balancing board-level commercial stewardship, FUE/licensing awareness, and strict Clean Core architecture—areas where I have consistently delivered clarity and control.

Selected transformation impact:
• {TopAchievement1}
• {TopAchievement2}

Focus areas matching your brief: {KeywordLine}
Credentials: {Certifications}

My formatted ATS Resume is attached. I look forward to speaking about how I can help {CompanyName} accelerate value realization with predictable cost, scope, and upgrade-safe delivery.

Kind regards,
{FullName}
{ContactFooter}`,
  },
  {
    id: 'cloud-alm',
    labelEn: 'Cloud ALM & Clean Core Lead',
    labelUr: 'Cloud ALM اور Clean Core لیڈ',
    badge: '2027 Ready',
    subjectTemplate: 'Application for {TargetRole} — {FullName} (Cloud ALM / Clean Core)',
    bodyTemplate: `Dear {HiringManager},

I am applying for the {TargetRole} role at {CompanyName}. With the 2027 Solution Manager sunset driving urgent transitions, I specialize in establishing SAP Cloud ALM as the single delivery source of truth while enforcing 3-tier Clean Core governance (Key-User, ABAP Cloud, and SAP BTP side-by-side).

Relevant delivery outcomes:
• {TopAchievement1}
• {TopAchievement2}

Technical & governance alignment: {KeywordLine}
Certifications: {Certifications}

I have attached my ATS-formatted Resume detailing my experience with Fit-to-Standard workshops, Q-Gate quality control, and automated testing readiness. I would appreciate the chance to connect.

Sincerely,
{FullName}
{ContactFooter}`,
  },
  {
    id: 'software-tech',
    labelEn: 'Software / IT / Engineering Lead',
    labelUr: 'سافٹ ویئر / IT / انجینئرنگ لیڈ',
    badge: 'Tech',
    subjectTemplate: '{TargetRole} Application — {FullName}',
    bodyTemplate: `Dear {HiringManager},

I am eager to apply for the {TargetRole} role at {CompanyName}. I combine clean architectural thinking with pragmatic execution, helping engineering and product teams ship reliable, scalable software on schedule.

Selected engineering & delivery highlights:
• {TopAchievement1}
• {TopAchievement2}

Technical alignment: {KeywordLine}
Credentials: {Certifications}

My ATS Resume is attached. I would be glad to discuss how I can contribute immediately to {CompanyName}'s technical roadmap.

Best regards,
{FullName}
{ContactFooter}`,
  },
  {
    id: 'finance-audit',
    labelEn: 'Finance / Accounting / Audit',
    labelUr: 'فنانس / اکاؤنٹنگ / آڈٹ',
    badge: 'Finance',
    subjectTemplate: 'Application for {TargetRole} — {FullName}',
    bodyTemplate: `Dear {HiringManager},

Please accept my application for the {TargetRole} opportunity at {CompanyName}. I bring strong financial rigor, audit-ready controls, and clear executive reporting across complex business operations.

Relevant achievements:
• {TopAchievement1}
• {TopAchievement2}

Key focus areas: {KeywordLine}
Credentials: {Certifications}

Thank you for your consideration. My formatted Resume is attached, and I welcome the chance to speak with your team.

Sincerely,
{FullName}
{ContactFooter}`,
  },
  {
    id: 'operations-supply',
    labelEn: 'Operations / Supply Chain / Logistics',
    labelUr: 'آپریشنز / سپلائی چین / لاجسٹکس',
    badge: 'Ops',
    subjectTemplate: '{TargetRole} — {FullName} | Application',
    bodyTemplate: `Dear {HiringManager},

I am writing to apply for the {TargetRole} position at {CompanyName}. My focus is building resilient processes that eliminate bottlenecks, improve turnaround times, and protect service levels across global teams.

Impact highlights:
• {TopAchievement1}
• {TopAchievement2}

Relevant expertise: {KeywordLine}
Credentials: {Certifications}

I have attached my ATS Resume for review and look forward to discussing how I can add immediate operational value to {CompanyName}.

Best regards,
{FullName}
{ContactFooter}`,
  },
  {
    id: 'marketing-sales',
    labelEn: 'Marketing / Sales / Business Dev',
    labelUr: 'مارکیٹنگ / سیلز / بزنس ڈیویلپمنٹ',
    badge: 'Growth',
    subjectTemplate: '{TargetRole} Application — {FullName}',
    bodyTemplate: `Dear {HiringManager},

I am excited to submit my application for the {TargetRole} role at {CompanyName}. I thrive on turning clear market positioning into measurable pipeline growth, stronger customer retention, and repeatable revenue systems.

Selected wins:
• {TopAchievement1}
• {TopAchievement2}

Core strengths: {KeywordLine}
Credentials: {Certifications}

Please find my formatted Resume attached. I would love to share a few concrete ideas tailored to {CompanyName}.

Warm regards,
{FullName}
{ContactFooter}`,
  },
  {
    id: 'fresh-grad',
    labelEn: 'Fresh Graduate / Entry-Level',
    labelUr: 'فریش گریجویٹ / اینٹری لیول',
    badge: 'Starter',
    subjectTemplate: 'Application: {TargetRole} — {FullName}',
    bodyTemplate: `Dear {HiringManager},

I am writing to express my enthusiasm for the {TargetRole} position at {CompanyName}. As a motivated and fast-learning professional, I am eager to contribute strong analytical discipline, reliability, and practical project skills to your team.

Highlights from my academic & project experience:
• {TopAchievement1}
• {TopAchievement2}

Key skills: {KeywordLine}
Credentials: {Certifications}

My Resume is attached for your review. Thank you for considering my application—I would be grateful for an opportunity to speak with you.

Sincerely,
{FullName}
{ContactFooter}`,
  },
  {
    id: 'short-recruiter',
    labelEn: 'Short Recruiter / Quick Email',
    labelUr: 'مختصر ریکروٹر ای میل',
    badge: 'Fast Pitch',
    subjectTemplate: '{TargetRole} — {FullName} | Available to Discuss',
    bodyTemplate: `Hi {HiringManager},

I noticed the {TargetRole} opening at {CompanyName} and wanted to share my profile directly.

Quick snapshot:
• {TopAchievement1}
• Key alignment: {KeywordLine}
• Credentials: {Certifications}

I have attached my latest ATS-formatted Resume. If this aligns with what your team needs, I am happy to jump on a brief introductory call this week.

Best regards,
{FullName}
{ContactFooter}`,
  },
];

export function extractJobContextFromText(jdText: string): {
  recruiterEmail: string;
  companyName: string;
  targetRole: string;
  matchedKeywords: string[];
} {
  const emailMatch = jdText.match(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/);
  const recruiterEmail = emailMatch ? emailMatch[0] : '';

  const companyMatch = jdText.match(/(?:company|client|organization|at)\s*[:\-]\s*([^\n,|]{2,48})/i);
  const companyName = companyMatch ? companyMatch[1].trim() : '';

  const roleMatch = jdText.match(/(?:role|position|title|hiring for|looking for)\s*[:\-]?\s*([^\n,|]{3,60})/i);
  const targetRole = roleMatch ? roleMatch[1].trim() : '';

  const lower = jdText.toLowerCase();
  const matchedKeywords = KNOWN_SAP_JD_KEYWORDS.filter((kw) =>
    lower.includes(kw.toLowerCase())
  ).slice(0, 8);

  return { recruiterEmail, companyName, targetRole, matchedKeywords };
}

export function generateCoverLetter(
  cv: CvData,
  template: CoverLetterTemplate,
  job: JobContextInfo
): { subject: string; body: string } {
  const visibleExps = cv.experiences.filter((e) => !e.hidden);
  const allBullets = visibleExps
    .flatMap((e) => e.bullets)
    .map((b) => b.trim())
    .filter(Boolean);

  const top1 =
    allBullets[0] ||
    'Delivered cross-functional milestones on schedule with disciplined scope, quality, and stakeholder governance.';
  const top2 =
    allBullets[1] ||
    'Improved execution speed and transparency through structured processes, clear ownership, and proactive risk tracking.';

  const activeCerts = cv.certifications.filter((c) => !c.hidden);
  const certList =
    activeCerts.map((c) => c.name).filter(Boolean).join(', ') ||
    'Relevant Industry Credentials & Training';
  const certShort = activeCerts[0]?.name || 'Application';

  const contactFooter = [cv.email, cv.phone, cv.linkedin].filter(Boolean).join(' | ');
  const keywordLine =
    job.matchedKeywords.length > 0
      ? job.matchedKeywords.join(', ')
      : cv.skills
          .split(/[•,|]/)
          .map((s) => s.trim())
          .filter(Boolean)
          .slice(0, 6)
          .join(', ') || 'Program Delivery, Stakeholder Management, Quality Assurance';

  const replacements: Record<string, string> = {
    '{FullName}': cv.fullName.trim() || 'Candidate Name',
    '{TargetRole}': job.targetRole.trim() || cv.targetTitle.trim() || 'Project Manager',
    '{CompanyName}': job.companyName.trim() || 'your organization',
    '{HiringManager}': job.hiringManager.trim() || 'Hiring Manager',
    '{TopAchievement1}': top1,
    '{TopAchievement2}': top2,
    '{Certifications}': certList,
    '{CertShort}': certShort,
    '{KeywordLine}': keywordLine,
    '{ContactFooter}': contactFooter,
  };

  let subject = template.subjectTemplate;
  let body = template.bodyTemplate;
  for (const [token, value] of Object.entries(replacements)) {
    subject = subject.split(token).join(value);
    body = body.split(token).join(value);
  }

  return { subject, body };
}

export function buildGmailComposeUrl(to: string, subject: string, body: string): string {
  const params = new URLSearchParams({
    view: 'cm',
    fs: '1',
    to: to.trim(),
    su: subject,
    body,
  });
  return `https://mail.google.com/mail/?${params.toString()}`;
}

export function buildMailtoUrl(to: string, subject: string, body: string): string {
  const encodedTo = encodeURIComponent(to.trim());
  const params = new URLSearchParams({ subject, body });
  return `mailto:${encodedTo}?${params.toString().replace(/\+/g, '%20')}`;
}

export const AI_STANDARD_RESUME_TEMPLATE = `Rewrite my resume STRICTLY in the EXACT tagged format below so it imports with 100% zero errors.
Rules:
- Keep every ===TAG=== line EXACTLY as written (uppercase).
- Do NOT add markdown stars (**), extra intros, or comments before ===HEADER===.
- Do NOT put my name, email, LinkedIn, or Credly links inside Experience or Summary.
- If I have extra categories (Languages, Projects, Awards, Publications, Volunteering, Training, etc.) NOT listed in the template, DO NOT drop or merge them — keep EVERY single detail inside its own ===CUSTOM: Original Section Name=== block.

===HEADER===
NAME: Your Full Name
TITLE: Target Job Title (e.g., Senior Project Manager)
LOCATION: City, Country (Work Permit / Visa if applicable)
EMAIL: you@example.com
PHONE: +00 000 000 0000
LINKEDIN: linkedin.com/in/yourprofile
CREDLY: credly.com/users/yourprofile

===SUMMARY===
A concise 3-4 line executive summary tailored to the target role.

===EXPERIENCE===
ROLE: Job Title | COMPANY: Company Name | LOCATION: City, Country | DATES: Jan 2022 – Present
- Quantified achievement bullet with action verb and result.
- Another strong achievement bullet.

ROLE: Previous Job Title | COMPANY: Previous Company | LOCATION: City, Country | DATES: Jan 2019 – Dec 2021
- Quantified achievement bullet.

===EDUCATION===
DEGREE: Degree Name | INSTITUTION: University Name | YEAR: 2018 | DETAILS: Optional Honors / GPA

===CERTIFICATIONS===
NAME: Certification Name | ISSUER: Issuing Body | YEAR: 2025

===SKILLS===
Skill 1, Skill 2, Skill 3, Skill 4, Skill 5

===CUSTOM: Languages===
- English (Fluent)
- Urdu (Native)`;
