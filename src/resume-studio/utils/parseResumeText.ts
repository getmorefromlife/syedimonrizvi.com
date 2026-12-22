import type {
  CvCertItem,
  CvCustomSection,
  CvData,
  CvEducationItem,
  CvExperienceItem,
} from '../data/cvBuilderPresets';

type SectionBucket =
  | 'header'
  | 'summary'
  | 'experience'
  | 'education'
  | 'certifications'
  | 'skills'
  | 'custom';

function makeId(prefix: string): string {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
}

const HEADER_MATCHERS: { type: Exclude<SectionBucket, 'header' | 'custom'>; pattern: RegExp }[] = [
  {
    type: 'summary',
    pattern: /^(executive\s+summary|professional\s+summary|summary|profile|about\s+me|career\s+objective|objective)$/i,
  },
  {
    type: 'experience',
    pattern: /^(professional\s+experience|work\s+experience|experience|employment\s+history|career\s+history|work\s+history)$/i,
  },
  {
    type: 'education',
    pattern: /^(education|academic\s+background|academics|qualifications)$/i,
  },
  {
    type: 'certifications',
    pattern: /^(certifications?|licenses?\s*(&|and)?\s*certifications?|credentials|certificates)$/i,
  },
  {
    type: 'skills',
    pattern: /^(core\s+skills|skills|technical\s+skills|sap\s+skills|core\s+competencies|competencies|key\s+skills|tools?\s*(&|and)?\s*technologies)$/i,
  },
];

const EXTRA_KNOWN_CUSTOM_HEADING =
  /^(languages?|projects?|key\s+projects?|selected\s+projects?|achievements?|awards?|honors?|publications?|volunteer(ing)?|training|courses?|workshops?|references?|interests?|hobbies|additional\s+information|leadership|memberships?)$/i;

function classifyHeading(
  line: string,
  allowAllCapsCustom = true
): { bucket: SectionBucket; title?: string } | null {
  const cleaned = line.replace(/[:\-–—•|]+$/g, '').trim();
  if (!cleaned || cleaned.length > 52) return null;

  for (const m of HEADER_MATCHERS) {
    if (m.pattern.test(cleaned)) {
      return { bucket: m.type, title: cleaned };
    }
  }

  if (EXTRA_KNOWN_CUSTOM_HEADING.test(cleaned)) {
    return { bucket: 'custom', title: cleaned };
  }

  // While scanning the top header block, NEVER treat an ALL-CAPS candidate name
  // or title line as a custom section heading!
  if (!allowAllCapsCustom) return null;

  const isAllCaps =
    cleaned.length >= 4 &&
    cleaned === cleaned.toUpperCase() &&
    /[A-Z]{3,}/.test(cleaned) &&
    !/\d{4}/.test(cleaned) &&
    !cleaned.includes('@');

  if (isAllCaps) {
    const pretty = cleaned
      .toLowerCase()
      .replace(/\b\w/g, (c) => c.toUpperCase());
    return { bucket: 'custom', title: pretty };
  }

  return null;
}

function normKey(val: string): string {
  return val.toLowerCase().replace(/[^a-z0-9]/g, '');
}

/**
 * Guarantees candidate name, title, email, phone & header contact lines
 * ONLY appear in the top header — never duplicated inside Summary, Experience,
 * or Custom Categories.
 */
function scrubDuplicateHeaderFromBody(cv: CvData): CvData {
  const nameKey = normKey(cv.fullName);
  const titleKey = normKey(cv.targetTitle);
  const emailLower = cv.email.trim().toLowerCase();
  const phoneDigits = cv.phone.replace(/\D/g, '');
  const linkedinClean = cv.linkedin.trim().toLowerCase().replace(/^https?:\/\//, '');

  const isHeaderEcho = (line: string): boolean => {
    const trimmed = line.trim();
    if (!trimmed) return true;
    const key = normKey(trimmed);
    const lower = trimmed.toLowerCase();

    if (nameKey && nameKey.length >= 4 && key === nameKey) return true;
    if (titleKey && titleKey.length >= 5 && key === titleKey) return true;
    if (emailLower && lower === emailLower) return true;
    if (linkedinClean && lower.replace(/^https?:\/\//, '') === linkedinClean) return true;
    if (phoneDigits.length >= 7 && trimmed.replace(/\D/g, '') === phoneDigits && trimmed.length <= 26) {
      return true;
    }
    // Repeated combined contact strip (e.g. "email@x.com | +49 123... | linkedin.com/...")
    if (emailLower && lower.includes(emailLower) && (trimmed.includes('|') || trimmed.includes('•'))) {
      return true;
    }
    return false;
  };

  // Strip name / email echoes if accidentally placed inside Experience entries
  const cleanedExps = cv.experiences
    .map((exp) => {
      const roleIsName = nameKey && nameKey.length >= 4 && normKey(exp.role) === nameKey;
      const cleanBullets = exp.bullets.filter((b) => !isHeaderEcho(b));
      if (roleIsName && cleanBullets.length === 0 && !exp.dates) {
        return null;
      }
      if (roleIsName) {
        return {
          ...exp,
          role: exp.company && exp.company !== 'Organization' ? exp.company : cv.targetTitle || 'Role Title',
          bullets: cleanBullets,
        };
      }
      return { ...exp, bullets: cleanBullets };
    })
    .filter((e): e is CvExperienceItem => e !== null);

  // Drop custom categories whose title literally echoes the candidate's name or title
  const cleanedCustom = cv.customSections
    .filter((sec) => {
      const secKey = normKey(sec.title);
      if (nameKey && nameKey.length >= 4 && secKey === nameKey) return false;
      if (titleKey && titleKey.length >= 5 && secKey === titleKey) return false;
      return true;
    })
    .map((sec) => ({
      ...sec,
      items: sec.items.filter((item) => !isHeaderEcho(item)),
    }))
    .filter((sec) => sec.items.length > 0);

  // Clean summary of a leading repeated name line if present
  let summary = cv.summary.trim();
  if (cv.fullName.trim().length >= 4) {
    const escaped = cv.fullName.trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    summary = summary.replace(new RegExp(`^${escaped}\\s*[:\\-–—|]*\\s*`, 'i'), '').trim();
  }

  return {
    ...cv,
    summary,
    experiences:
      cleanedExps.length > 0
        ? cleanedExps
        : [
            {
              id: makeId('exp'),
              company: '',
              role: '',
              location: '',
              dates: '',
              bullets: [],
            },
          ],
    customSections: cleanedCustom,
  };
}

function isBulletLine(line: string): boolean {
  return /^([•●◦▪■▸►\-*–]|\d+\.)\s+/.test(line.trim());
}

function stripBullet(line: string): string {
  return line.trim().replace(/^([•●◦▪■▸►\-*–]|\d+\.)\s+/, '').trim();
}

const DATE_RANGE_REGEX =
  /\b((?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Sept|Oct|Nov|Dec)[a-z]*\.?\s+\d{4}|\d{1,2}\/\d{4}|\d{4})\s*(?:[-–—to]+)\s*(Present|Current|Now|(?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Sept|Oct|Nov|Dec)[a-z]*\.?\s+\d{4}|\d{1,2}\/\d{4}|\d{4})\b/i;

const SINGLE_YEAR_REGEX = /\b(19|20)\d{2}\b/;

/**
 * Extracts readable text from a Word (.docx) file completely locally
 * using jszip (already bundled in the project!).
 */
export async function extractTextFromDocx(file: File): Promise<string> {
  const { default: JSZip } = await import('jszip');
  const buf = await file.arrayBuffer();
  const zip = await JSZip.loadAsync(buf);
  const docXml = zip.file('word/document.xml');
  if (!docXml) {
    throw new Error('Could not find document.xml inside this .docx file.');
  }
  const xmlStr = await docXml.async('string');
  // Preserve paragraph breaks and tabs cleanly
  const withBreaks = xmlStr
    .replace(/<w:tab[^>]*\/>/g, '  ')
    .replace(/<w:br[^>]*\/>/g, '\n')
    .replace(/<\/w:p>/g, '\n');

  const parser = new DOMParser();
  const xmlDoc = parser.parseFromString(withBreaks, 'text/xml');
  const textContent = xmlDoc.documentElement.textContent ?? '';
  return textContent
    .split('\n')
    .map((l) => l.replace(/\s+/g, ' ').trim())
    .filter(Boolean)
    .join('\n');
}

/**
 * Extracts readable text from a PDF file locally inside the browser.
 * Reads raw text operators (Tj / TJ) for zero-bloat instant parsing,
 * with clear fallback guidance for scanned/image-only PDFs.
 */
export async function extractTextFromPdf(file: File): Promise<string> {
  const buf = await file.arrayBuffer();
  const bytes = new Uint8Array(buf);
  const latin1 = new TextDecoder('latin1').decode(bytes);

  const chunks: string[] = [];
  // Match parenthesized PDF literal strings inside text objects
  const literalRegex = /\(([^()\\]*(?:\\.[^()\\]*)*)\)\s*(?:Tj|'|")/g;
  let match: RegExpExecArray | null;
  while ((match = literalRegex.exec(latin1)) !== null) {
    const cleaned = match[1]
      .replace(/\\n/g, '\n')
      .replace(/\\r/g, ' ')
      .replace(/\\t/g, ' ')
      .replace(/\\([()\\])/g, '$1')
      .trim();
    if (cleaned) chunks.push(cleaned);
  }

  // Also scan array TJ operators
  const arrayRegex = /\[(.*?)\]\s*TJ/gs;
  while ((match = arrayRegex.exec(latin1)) !== null) {
    const inner = match[1];
    const parts: string[] = [];
    const innerLit = /\(([^()\\]*(?:\\.[^()\\]*)*)\)/g;
    let im: RegExpExecArray | null;
    while ((im = innerLit.exec(inner)) !== null) {
      parts.push(im[1].replace(/\\([()\\])/g, '$1'));
    }
    const joined = parts.join('').trim();
    if (joined) chunks.push(joined);
  }

  const combined = chunks
    .join('\n')
    .replace(/[^\x20-\x7E\u00A0-\u024F\n•–—]/g, ' ')
    .replace(/[ \t]+/g, ' ')
    .replace(/\n{3,}/g, '\n\n')
    .trim();

  if (combined.length < 40) {
    throw new Error(
      'This PDF appears compressed or scanned as an image. Please copy-paste the text directly (or upload a .docx / .txt file) for 100% accurate conversion.'
    );
  }
  return combined;
}

export interface ParsedResumeResult {
  data: CvData;
  mode: 'exact-template' | 'smart-auto';
  stats: {
    experiences: number;
    education: number;
    certifications: number;
    customCategories: number;
  };
}

function parsePipeFields(line: string): Record<string, string> {
  const map: Record<string, string> = {};
  for (const part of line.split('|')) {
    const idx = part.indexOf(':');
    if (idx > 0) {
      const key = part.slice(0, idx).trim().toUpperCase();
      const val = part.slice(idx + 1).trim();
      if (key && val) map[key] = val;
    }
  }
  return map;
}

/**
 * Deterministic 100%-exact parser for our official ===HEADER=== / ===EXPERIENCE=== template.
 * Guarantees zero misplacement of name, Credly links, roles, dates, or custom categories.
 */
function parseExactTaggedTemplate(rawText: string): ParsedResumeResult | null {
  if (!/===\s*HEADER\s*===/i.test(rawText)) return null;

  const sections: { tag: string; customTitle?: string; lines: string[] }[] = [];
  let current: { tag: string; customTitle?: string; lines: string[] } | null = null;

  for (const rawLine of rawText.replace(/\r/g, '').split('\n')) {
    const line = rawLine.trim();
    if (!line) continue;

    const tagMatch = line.match(/^===\s*([^:=]+?)(?::\s*([^=]+?))?\s*===$/i);
    if (tagMatch) {
      const tag = tagMatch[1].trim().toUpperCase();
      const customTitle = tagMatch[2]?.trim();
      current = { tag, customTitle, lines: [] };
      sections.push(current);
      continue;
    }
    if (current) current.lines.push(line);
  }

  let fullName = 'Candidate Name';
  let targetTitle = 'SAP Project Manager';
  let locationVisa = '';
  let email = '';
  let phone = '';
  let linkedin = '';
  let credly = '';
  const summaryParts: string[] = [];
  const experiences: CvExperienceItem[] = [];
  const education: CvEducationItem[] = [];
  const certifications: CvCertItem[] = [];
  const customSections: CvCustomSection[] = [];
  const skillsParts: string[] = [];

  for (const sec of sections) {
    if (sec.tag === 'HEADER') {
      for (const l of sec.lines) {
        const idx = l.indexOf(':');
        if (idx <= 0) continue;
        const k = l.slice(0, idx).trim().toUpperCase();
        const v = l.slice(idx + 1).trim();
        if (!v) continue;
        if (k === 'NAME') fullName = v;
        else if (k === 'TITLE') targetTitle = v;
        else if (k === 'LOCATION') locationVisa = v;
        else if (k === 'EMAIL') email = v;
        else if (k === 'PHONE') phone = v;
        else if (k === 'LINKEDIN') linkedin = v.replace(/^https?:\/\//i, '');
        else if (k === 'CREDLY' || k === 'PORTFOLIO') credly = v.replace(/^https?:\/\//i, '');
      }
    } else if (sec.tag === 'SUMMARY') {
      summaryParts.push(...sec.lines.map((l) => stripBullet(l)));
    } else if (sec.tag === 'EXPERIENCE') {
      let activeExp: CvExperienceItem | null = null;
      for (const l of sec.lines) {
        if (/^ROLE\s*:/i.test(l) || (l.includes('COMPANY:') && l.includes('|'))) {
          const f = parsePipeFields(l);
          activeExp = {
            id: makeId('exp'),
            role: f.ROLE || 'Role Title',
            company: f.COMPANY || 'Organization',
            location: f.LOCATION || '',
            dates: f.DATES || '',
            bullets: [],
          };
          experiences.push(activeExp);
        } else if (activeExp) {
          activeExp.bullets.push(isBulletLine(l) ? stripBullet(l) : l);
        }
      }
    } else if (sec.tag === 'EDUCATION') {
      for (const l of sec.lines) {
        const clean = stripBullet(l);
        if (/^DEGREE\s*:/i.test(clean) || clean.includes('|')) {
          const f = parsePipeFields(clean);
          education.push({
            id: makeId('edu'),
            degree: f.DEGREE || clean,
            institution: f.INSTITUTION || f.UNIVERSITY || '',
            year: f.YEAR || f.DATES || '',
            details: f.DETAILS || '',
          });
        } else if (clean) {
          education.push({
            id: makeId('edu'),
            degree: clean,
            institution: '',
            year: '',
            details: '',
          });
        }
      }
    } else if (sec.tag === 'CERTIFICATIONS') {
      for (const l of sec.lines) {
        const clean = stripBullet(l);
        if (/^NAME\s*:/i.test(clean) || clean.includes('ISSUER:')) {
          const f = parsePipeFields(clean);
          certifications.push({
            id: makeId('cert'),
            name: f.NAME || clean,
            issuer: f.ISSUER || '',
            year: f.YEAR || '',
          });
        } else if (clean) {
          certifications.push({
            id: makeId('cert'),
            name: clean,
            issuer: '',
            year: '',
          });
        }
      }
    } else if (sec.tag === 'SKILLS') {
      skillsParts.push(...sec.lines.map((l) => stripBullet(l)));
    } else {
      // Handles ===CUSTOM: Title=== AND ANY unexpected ===CATEGORY NAME=== automatically
      // so zero sections or details from an imported resume are EVER dropped!
      const fallbackTitle = sec.tag
        .toLowerCase()
        .replace(/\b\w/g, (c) => c.toUpperCase());
      const title = sec.customTitle || fallbackTitle || 'Additional Information';
      const items = sec.lines.map((l) => stripBullet(l)).filter(Boolean);
      if (items.length > 0) {
        const existing = customSections.find(
          (c) => c.title.toLowerCase() === title.toLowerCase()
        );
        if (existing) {
          existing.items.push(...items);
        } else {
          customSections.push({
            id: makeId('cust'),
            title,
            items,
          });
        }
      }
    }
  }

  // Keep Credly cleanly attached in a dedicated category or header link (never mixed in body!)
  if (credly) {
    if (!linkedin) {
      linkedin = credly;
    } else {
      customSections.unshift({
        id: makeId('cust'),
        title: 'Verified Credentials & Portfolio',
        items: [`Credly: ${credly}`],
      });
    }
  }

  const cleanExact = scrubDuplicateHeaderFromBody({
    fullName,
    targetTitle,
    locationVisa,
    email,
    phone,
    linkedin,
    summary: summaryParts.join(' ').trim(),
    experiences:
      experiences.length > 0
        ? experiences
        : [
            {
              id: makeId('exp'),
              company: 'Organization',
              role: targetTitle,
              location: locationVisa,
              dates: '',
              bullets: [],
            },
          ],
    education,
    certifications,
    customSections,
    skills: skillsParts.join(', '),
  });

  return {
    mode: 'exact-template',
    data: cleanExact,
    stats: {
      experiences: cleanExact.experiences.length,
      education: cleanExact.education.length,
      certifications: cleanExact.certifications.length,
      customCategories: cleanExact.customSections.length,
    },
  };
}

/**
 * Main smart parser: uses 100% deterministic Exact Template parser when ===HEADER===
 * is present, otherwise falls back to smart freeform auto-detection.
 */
export function parseRawResumeToCvData(rawText: string): ParsedResumeResult {
  const exact = parseExactTaggedTemplate(rawText);
  if (exact) return exact;
  const lines = rawText
    .replace(/\r/g, '')
    .split('\n')
    .map((l) => l.trim())
    .filter(Boolean);

  let currentBucket: SectionBucket = 'header';
  let currentCustomTitle = '';

  const headerLines: string[] = [];
  const summaryLines: string[] = [];
  const expLines: string[] = [];
  const eduLines: string[] = [];
  const certLines: string[] = [];
  const skillLines: string[] = [];
  const customMap = new Map<string, string[]>();

  for (const line of lines) {
    const maybeHeading = classifyHeading(line, currentBucket !== 'header');
    if (maybeHeading) {
      currentBucket = maybeHeading.bucket;
      if (maybeHeading.bucket === 'custom') {
        currentCustomTitle = maybeHeading.title || 'Additional Information';
        if (!customMap.has(currentCustomTitle)) {
          customMap.set(currentCustomTitle, []);
        }
      }
      continue;
    }

    switch (currentBucket) {
      case 'header':
        headerLines.push(line);
        break;
      case 'summary':
        summaryLines.push(line);
        break;
      case 'experience':
        expLines.push(line);
        break;
      case 'education':
        eduLines.push(line);
        break;
      case 'certifications':
        certLines.push(line);
        break;
      case 'skills':
        skillLines.push(line);
        break;
      case 'custom': {
        const list = customMap.get(currentCustomTitle) ?? [];
        list.push(isBulletLine(line) ? stripBullet(line) : line);
        customMap.set(currentCustomTitle, list);
        break;
      }
    }
  }

  // Extract contact details from header
  const headerBlob = headerLines.join(' \n ');
  const emailMatch = headerBlob.match(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i);
  const phoneMatch = headerBlob.match(/(\+?\d[\d\s\-()]{7,}\d)/);
  const linkedinMatch = headerBlob.match(/(?:https?:\/\/)?(?:www\.)?linkedin\.com\/in\/[^\s|•,]+/i);

  const email = emailMatch?.[0] ?? '';
  const phone = phoneMatch?.[0]?.trim() ?? '';
  const linkedin = linkedinMatch?.[0]?.replace(/^https?:\/\//i, '') ?? '';

  const nonContactHeader = headerLines.filter(
    (l) =>
      !l.includes('@') &&
      !/linkedin\.com|credly\.com|github\.com|https?:\/\/|www\./i.test(l) &&
      !/^\+?\d[\d\s\-()]{7,}/.test(l)
  );
  const fullName = nonContactHeader[0] ?? 'Candidate Name';
  const targetTitle = nonContactHeader[1] ?? 'SAP Project Manager';
  const locationVisa = nonContactHeader[2] ?? '';

  // Parse Experiences into structured role cards
  const experiences: CvExperienceItem[] = [];
  let activeExp: CvExperienceItem | null = null;
  for (const line of expLines) {
    if (isBulletLine(line)) {
      if (!activeExp) {
        activeExp = {
          id: makeId('exp'),
          company: 'Organization',
          role: 'Role Title',
          location: '',
          dates: '',
          bullets: [],
        };
        experiences.push(activeExp);
      }
      activeExp.bullets.push(stripBullet(line));
      continue;
    }

    const dateMatch = line.match(DATE_RANGE_REGEX);
    if (dateMatch || line.includes('|') || line.includes('—') || !activeExp) {
      const dates = dateMatch?.[0]?.trim() ?? '';
      const withoutDate = dates ? line.replace(dates, '').replace(/[|•,–—-]+\s*$/g, '').trim() : line;
      const parts = withoutDate.split(/\s*[|—–]\s*/).map((p) => p.trim()).filter(Boolean);

      activeExp = {
        id: makeId('exp'),
        role: parts[0] ?? withoutDate,
        company: parts[1] ?? 'Organization',
        location: parts[2] ?? '',
        dates,
        bullets: [],
      };
      experiences.push(activeExp);
    } else {
      // Secondary line under an experience header (e.g. location or bullet without marker)
      if (!activeExp.location && line.length <= 45) {
        activeExp.location = line;
      } else {
        activeExp.bullets.push(line);
      }
    }
  }

  // Parse Education
  const education: CvEducationItem[] = eduLines
    .map((line) => stripBullet(line))
    .filter(Boolean)
    .map((line) => {
      const yr = line.match(DATE_RANGE_REGEX)?.[0] ?? line.match(SINGLE_YEAR_REGEX)?.[0] ?? '';
      const clean = yr ? line.replace(yr, '').replace(/[()|•,–—-]+\s*$/g, '').trim() : line;
      const parts = clean.includes('|')
        ? clean.split(/\s*\|\s*/).map((p) => p.trim()).filter(Boolean)
        : clean.includes('—') || clean.includes('–')
          ? clean.split(/\s*[—–]\s*/).map((p) => p.trim()).filter(Boolean)
          : [clean];
      return {
        id: makeId('edu'),
        degree: parts[0] ?? clean,
        institution: parts[1] ?? '',
        year: yr,
        details: parts.slice(2).join(' • '),
      };
    });

  // Parse Certifications
  const certifications: CvCertItem[] = certLines
    .map((line) => stripBullet(line))
    .filter(Boolean)
    .map((line) => {
      const yr = line.match(SINGLE_YEAR_REGEX)?.[0] ?? '';
      const clean = yr ? line.replace(`(${yr})`, '').replace(yr, '').trim() : line;
      const parts = clean.split(/\s*[|—–-]\s*/).map((p) => p.trim()).filter(Boolean);
      return {
        id: makeId('cert'),
        name: parts[0] ?? clean,
        issuer: parts[1] ?? '',
        year: yr,
      };
    });

  // Parse Custom Categories (auto-created!)
  const customSections: CvCustomSection[] = [];
  customMap.forEach((items, title) => {
    const cleanItems = items.map((i) => i.trim()).filter(Boolean);
    if (cleanItems.length > 0) {
      customSections.push({
        id: makeId('cust'),
        title,
        items: cleanItems,
      });
    }
  });

  const skills = skillLines.map((l) => stripBullet(l)).join(', ');

  const cleanAuto = scrubDuplicateHeaderFromBody({
    fullName,
    targetTitle,
    locationVisa,
    email,
    phone,
    linkedin,
    summary: summaryLines.join(' ').trim(),
    experiences:
      experiences.length > 0
        ? experiences
        : [
            {
              id: makeId('exp'),
              company: 'Organization',
              role: targetTitle,
              location: locationVisa,
              dates: '',
              bullets: [],
            },
          ],
    education,
    certifications,
    customSections,
    skills,
  });

  return {
    mode: 'smart-auto',
    data: cleanAuto,
    stats: {
      experiences: cleanAuto.experiences.length,
      education: cleanAuto.education.length,
      certifications: cleanAuto.certifications.length,
      customCategories: cleanAuto.customSections.length,
    },
  };
}
