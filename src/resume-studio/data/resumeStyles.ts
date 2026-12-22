export type ResumeFontId =
  | 'helvetica'
  | 'inter'
  | 'lato'
  | 'times'
  | 'merriweather'
  | 'courier';

export type ResumeAccentId = 'sap-blue' | 'charcoal' | 'emerald' | 'monochrome';
export type ResumeDensityId = 'compact' | 'balanced' | 'spacious';
export type ResumeFontSizeId = 'small' | 'medium' | 'large';
export type ResumeTemplateId = 'classic' | 'modern' | 'minimalist';
export type ResumeSectionKey =
  | 'summary'
  | 'experiences'
  | 'education'
  | 'certifications'
  | 'custom'
  | 'skills';

export interface ResumeStyleConfig {
  font: ResumeFontId;
  accent: ResumeAccentId;
  density: ResumeDensityId;
  fontSize: ResumeFontSizeId;
  template: ResumeTemplateId;
  sectionOrder: ResumeSectionKey[];
  showPhoto: boolean;
  photoDataUrl?: string;
}

export const DEFAULT_SECTION_ORDER: ResumeSectionKey[] = [
  'summary',
  'experiences',
  'education',
  'certifications',
  'custom',
  'skills',
];

export const DEFAULT_RESUME_STYLE: ResumeStyleConfig = {
  font: 'helvetica',
  accent: 'sap-blue',
  density: 'balanced',
  fontSize: 'medium',
  template: 'classic',
  sectionOrder: DEFAULT_SECTION_ORDER,
  showPhoto: false,
};

export interface FontMeta {
  id: ResumeFontId;
  label: string;
  noteEn: string;
  cssFamily: string;
  pdfFamily: 'helvetica' | 'times' | 'courier';
}

export const RESUME_FONTS: FontMeta[] = [
  {
    id: 'helvetica',
    label: 'Helvetica',
    noteEn: 'Clean Vector Sans',
    cssFamily: 'Helvetica, Arial, sans-serif',
    pdfFamily: 'helvetica',
  },
  {
    id: 'inter',
    label: 'Inter',
    noteEn: 'Modern Tech Sans',
    cssFamily: '"Inter", system-ui, -apple-system, sans-serif',
    pdfFamily: 'helvetica',
  },
  {
    id: 'lato',
    label: 'Lato',
    noteEn: 'Corporate Friendly',
    cssFamily: '"Lato", Helvetica, Arial, sans-serif',
    pdfFamily: 'helvetica',
  },
  {
    id: 'times',
    label: 'Times',
    noteEn: 'Classic Vector Serif',
    cssFamily: '"Times New Roman", Times, Georgia, serif',
    pdfFamily: 'times',
  },
  {
    id: 'merriweather',
    label: 'Merriweather',
    noteEn: 'Executive Editorial',
    cssFamily: '"Merriweather", Georgia, "Times New Roman", serif',
    pdfFamily: 'times',
  },
  {
    id: 'courier',
    label: 'Courier',
    noteEn: 'Technical Mono',
    cssFamily: '"Courier New", Courier, monospace',
    pdfFamily: 'courier',
  },
];

export interface AccentMeta {
  id: ResumeAccentId;
  labelEn: string;
  labelUr: string;
  hex: string;
  rgb: [number, number, number];
  swatchClass: string;
}

export const RESUME_ACCENTS: AccentMeta[] = [
  {
    id: 'sap-blue',
    labelEn: 'SAP Blue',
    labelUr: 'SAP نیلا',
    hex: '#0057C2',
    rgb: [0, 87, 194],
    swatchClass: 'bg-[#0057C2]',
  },
  {
    id: 'charcoal',
    labelEn: 'Charcoal',
    labelUr: 'چارکول',
    hex: '#1E293B',
    rgb: [30, 41, 59],
    swatchClass: 'bg-slate-800',
  },
  {
    id: 'emerald',
    labelEn: 'Emerald',
    labelUr: 'زمرد سبز',
    hex: '#047857',
    rgb: [4, 120, 87],
    swatchClass: 'bg-emerald-700',
  },
  {
    id: 'monochrome',
    labelEn: 'Monochrome',
    labelUr: 'خالص سیاہ',
    hex: '#0F172A',
    rgb: [15, 23, 42],
    swatchClass: 'bg-slate-950',
  },
];

export const RESUME_TEMPLATES: {
  id: ResumeTemplateId;
  labelEn: string;
  labelUr: string;
  descEn: string;
}[] = [
  { id: 'classic', labelEn: 'Classic Line', labelUr: 'کلاسک لائن', descEn: 'Crisp rules, timeless' },
  { id: 'modern', labelEn: 'Modern Accent', labelUr: 'جدید ایکسنٹ', descEn: 'Colored left bars' },
  { id: 'minimalist', labelEn: 'Minimalist', labelUr: 'سادہ ایگزیکٹو', descEn: 'Centered header' },
];

export const RESUME_SECTION_LABELS: Record<
  ResumeSectionKey,
  { en: string; ur: string }
> = {
  summary: { en: 'Executive Summary', ur: 'ایگزیکٹو خلاصہ' },
  experiences: { en: 'Professional Experience', ur: 'پیشہ ورانہ تجربہ' },
  education: { en: 'Education', ur: 'تعلیم' },
  certifications: { en: 'Certifications', ur: 'سرٹیفیکیشنز' },
  custom: { en: 'Custom Categories', ur: 'اپنی کیٹیگریز' },
  skills: { en: 'Core SAP & Delivery Skills', ur: 'اہم SAP مہارتیں' },
};

export const DENSITY_METRICS: Record<
  ResumeDensityId,
  {
    labelEn: string;
    labelUr: string;
    pdfMargin: number;
    pdfGap: number;
    pdfLineMult: number;
    previewPadClass: string;
    previewSpaceClass: string;
  }
> = {
  compact: {
    labelEn: 'Compact',
    labelUr: 'مختصر',
    pdfMargin: 32,
    pdfGap: 5,
    pdfLineMult: 1.24,
    previewPadClass: 'p-5 sm:p-7',
    previewSpaceClass: 'space-y-2.5',
  },
  balanced: {
    labelEn: 'Balanced',
    labelUr: 'متوازن',
    pdfMargin: 42,
    pdfGap: 8,
    pdfLineMult: 1.35,
    previewPadClass: 'p-7 sm:p-10',
    previewSpaceClass: 'space-y-4',
  },
  spacious: {
    labelEn: 'Spacious',
    labelUr: 'کشادہ',
    pdfMargin: 52,
    pdfGap: 12,
    pdfLineMult: 1.46,
    previewPadClass: 'p-9 sm:p-12',
    previewSpaceClass: 'space-y-5',
  },
};

export const FONT_SIZE_METRICS: Record<
  ResumeFontSizeId,
  {
    labelEn: string;
    labelUr: string;
    scale: number;
    previewBaseClass: string;
  }
> = {
  small: { labelEn: 'Small', labelUr: 'چھوٹا', scale: 0.9, previewBaseClass: 'text-[11.5px]' },
  medium: { labelEn: 'Medium', labelUr: 'درمیانہ', scale: 1.0, previewBaseClass: 'text-[12.5px]' },
  large: { labelEn: 'Large', labelUr: 'بڑا', scale: 1.1, previewBaseClass: 'text-[13.5px]' },
};

/**
 * Dynamically estimates whether the current resume fits on 1 page or spills over.
 */
export function estimateResumePages(
  charCount: number,
  expCount: number,
  bulletCount: number,
  pageSize: 'A4' | 'Letter',
  orientation: 'portrait' | 'landscape',
  style: ResumeStyleConfig
): { pages: number; fillPct: number } {
  const baseCapacity =
    pageSize === 'A4'
      ? orientation === 'portrait'
        ? 3300
        : 2700
      : orientation === 'portrait'
        ? 3100
        : 2600;
  const densityMult =
    style.density === 'compact' ? 1.2 : style.density === 'spacious' ? 0.82 : 1.0;
  const fontMult =
    style.fontSize === 'small' ? 1.16 : style.fontSize === 'large' ? 0.86 : 1.0;

  const effectiveLoad = charCount + expCount * 140 + bulletCount * 45 + (style.showPhoto && style.photoDataUrl ? 220 : 0);
  const pageCap = baseCapacity * densityMult * fontMult;
  const ratio = effectiveLoad / pageCap;
  const pages = Math.max(1, Math.ceil(ratio));
  const fillPct = Math.min(100, Math.round(ratio * 100));
  return { pages, fillPct };
}
