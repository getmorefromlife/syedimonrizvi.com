import { useEffect, useMemo, useRef, useState, type ChangeEvent, type FC, type ReactNode } from 'react';
import {
  ArrowDown,
  ArrowUp,
  Check,
  ClipboardCopy,
  Copy,
  Download,
  Eye,
  EyeOff,
  FileDown,
  FolderPlus,
  LayoutTemplate,
  Mail,
  Plus,
  RotateCcw,
  Sparkles,
  Trash2,
  Upload,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import {
  CV_MARKET_PRESETS,
  MARKET_PRESET_LABELS,
  SAP_PM_BULLET_BANK,
  type CvCertItem,
  type CvCustomSection,
  type CvData,
  type CvEducationItem,
  type CvExperienceItem,
  type MarketPresetId,
} from '../data/cvBuilderPresets';
import {
  DEFAULT_RESUME_STYLE,
  DEFAULT_SECTION_ORDER,
  DENSITY_METRICS,
  FONT_SIZE_METRICS,
  RESUME_ACCENTS,
  RESUME_FONTS,
  estimateResumePages,
  type ResumeSectionKey,
  type ResumeStyleConfig,
} from '../data/resumeStyles';
import {
  loadResumeVault,
  makeVaultId,
  saveResumeVault,
  type ResumeVaultState,
  type SavedCoverLetter,
  type SavedResumeRecord,
} from '../data/resumeVaultStore';
import { ResumeFolderVault } from './ResumeFolderVault';
import { CoverLetterStudio } from './CoverLetterStudio';
import { ResumeSmartImporter } from './ResumeSmartImporter';
import { AI_STANDARD_RESUME_TEMPLATE } from '../data/coverLetterTemplates';
import { COVER_LETTER_TEMPLATES, generateCoverLetter } from '../data/coverLetterTemplates';
import { downloadCoverLetterPdf } from '../utils/exportCoverLetterPdf';
import {
  WizardStepCoverLetter,
  WizardStepDownload,
  WizardStepStart,
  WizardStepperBar,
  type CoverLetterDraftState,
  type WizardStep,
} from './ResumeWizardPanels';
import { ResumeStyleBar } from './ResumeStyleBar';
import { ResumeQualityPanel } from './ResumeQualityPanel';

type PageSize = 'A4' | 'Letter';
type PageOrientation = 'portrait' | 'landscape';

const STORAGE_KEY = 'sap_pm_academy_ats_cv_v2';
const STYLE_STORAGE_KEY = 'sap_pm_academy_resume_style_v1';

function normalizeCv(raw: Partial<CvData>): CvData {
  const fallback = CV_MARKET_PRESETS['eu-germany'];
  return {
    fullName: raw.fullName ?? fallback.fullName,
    targetTitle: raw.targetTitle ?? fallback.targetTitle,
    locationVisa: raw.locationVisa ?? fallback.locationVisa,
    email: raw.email ?? fallback.email,
    phone: raw.phone ?? fallback.phone,
    linkedin: raw.linkedin ?? fallback.linkedin,
    summary: raw.summary ?? fallback.summary,
    experiences: Array.isArray(raw.experiences) ? raw.experiences : fallback.experiences,
    education: Array.isArray(raw.education) ? raw.education : fallback.education,
    certifications: Array.isArray(raw.certifications) ? raw.certifications : fallback.certifications,
    customSections: Array.isArray(raw.customSections) ? raw.customSections : fallback.customSections,
    skills: raw.skills ?? fallback.skills,
  };
}

function buildPlainTextCv(cv: CvData): string {
  const lines: string[] = [
    cv.fullName.toUpperCase(),
    cv.targetTitle,
    [cv.locationVisa, cv.email, cv.phone, cv.linkedin].filter(Boolean).join(' | '),
    '',
    'EXECUTIVE SUMMARY',
    cv.summary,
    '',
    'EXPERIENCE',
  ];

  cv.experiences
    .filter((e) => !e.hidden)
    .forEach((exp) => {
      lines.push(`${exp.role} — ${exp.company} (${exp.location}) | ${exp.dates}`);
      exp.bullets.forEach((b) => {
        if (b.trim()) lines.push(`• ${b.trim()}`);
      });
      lines.push('');
    });

  if (cv.education.some((e) => !e.hidden)) {
    lines.push('EDUCATION');
    cv.education
      .filter((e) => !e.hidden)
      .forEach((edu) => {
        lines.push(`${edu.degree} — ${edu.institution} (${edu.year})${edu.details ? ` | ${edu.details}` : ''}`);
      });
    lines.push('');
  }

  lines.push('CERTIFICATIONS');
  cv.certifications
    .filter((c) => !c.hidden)
    .forEach((c) => lines.push(`• ${c.name} — ${c.issuer} (${c.year})`));

  cv.customSections
    .filter((s) => !s.hidden)
    .forEach((sec) => {
      lines.push('', sec.title.toUpperCase());
      sec.items.forEach((item) => {
        if (item.trim()) lines.push(`• ${item.trim()}`);
      });
    });

  lines.push('', 'CORE SAP & DELIVERY SKILLS', cv.skills);
  return lines.join('\n');
}

function makeId(prefix: string): string {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
}

export const SapCvBuilder: FC = () => {
  const { isRtl } = useLanguage();
  const [preset, setPreset] = useState<MarketPresetId>('eu-germany');
  const [vault, setVault] = useState<ResumeVaultState>(() => {
    let seedCv: CvData = structuredClone(CV_MARKET_PRESETS['eu-germany']);
    let seedStyle: ResumeStyleConfig = DEFAULT_RESUME_STYLE;
    try {
      const rawCv = localStorage.getItem(STORAGE_KEY) ?? localStorage.getItem('sap_pm_academy_ats_cv_v1');
      if (rawCv) seedCv = normalizeCv(JSON.parse(rawCv) as Partial<CvData>);
      const rawStyle = localStorage.getItem(STYLE_STORAGE_KEY);
      if (rawStyle) {
        const parsed = JSON.parse(rawStyle) as Partial<ResumeStyleConfig>;
        seedStyle = {
          ...DEFAULT_RESUME_STYLE,
          ...parsed,
          sectionOrder:
            Array.isArray(parsed.sectionOrder) && parsed.sectionOrder.length === DEFAULT_SECTION_ORDER.length
              ? parsed.sectionOrder
              : DEFAULT_SECTION_ORDER,
        };
      }
    } catch {
      // Ignore storage errors
    }
    return loadResumeVault(seedCv, seedStyle);
  });

  const activeVaultRecord =
    vault.resumes.find((r) => r.id === vault.activeResumeId) ?? vault.resumes[0];

  const [pageSize, setPageSize] = useState<PageSize>(activeVaultRecord?.pageSize ?? 'A4');
  const [orientation, setOrientation] = useState<PageOrientation>(activeVaultRecord?.orientation ?? 'portrait');

  const [cv, setCv] = useState<CvData>(() =>
    activeVaultRecord ? structuredClone(activeVaultRecord.data) : structuredClone(CV_MARKET_PRESETS['eu-germany'])
  );

  const [selectedExpId, setSelectedExpId] = useState<string>(cv.experiences[0]?.id ?? '');
  const [styleConfig, setStyleConfig] = useState<ResumeStyleConfig>(() =>
    activeVaultRecord ? structuredClone(activeVaultRecord.style) : DEFAULT_RESUME_STYLE
  );
  const [bulletBankOpen, setBulletBankOpen] = useState(true);
  const [copiedText, setCopiedText] = useState(false);
  const [downloadingPdf, setDownloadingPdf] = useState(false);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);
  const [newCategoryTitle, setNewCategoryTitle] = useState('');
  const [importerOpen, setImporterOpen] = useState(false);
  const [coverLetterOpen, setCoverLetterOpen] = useState(false);
  const [showStandardTemplate, setShowStandardTemplate] = useState(false);
  const [copiedAiTemplate, setCopiedAiTemplate] = useState(false);
  const [wizardStep, setWizardStep] = useState<WizardStep>(1);
  const [coverDraft, setCoverDraft] = useState<CoverLetterDraftState>(() => {
    const saved = activeVaultRecord?.coverLetter;
    const tpl =
      COVER_LETTER_TEMPLATES.find((t) => t.id === saved?.roleId) ?? COVER_LETTER_TEMPLATES[0];
    const generated = generateCoverLetter(
      activeVaultRecord?.data ?? CV_MARKET_PRESETS['eu-germany'],
      tpl,
      {
        targetRole: activeVaultRecord?.targetRole || 'Project Manager',
        companyName: saved?.companyName || activeVaultRecord?.targetCompany || '',
        hiringManager: saved?.hiringManager || '',
        recruiterEmail: saved?.recruiterEmail || '',
        matchedKeywords: saved?.matchedKeywords ?? [],
      }
    );
    return {
      include: true,
      roleId: tpl.id,
      targetRole: activeVaultRecord?.targetRole || 'Project Manager',
      companyName: saved?.companyName || activeVaultRecord?.targetCompany || '',
      hiringManager: saved?.hiringManager || '',
      recruiterEmail: saved?.recruiterEmail || '',
      subject: saved?.subject || generated.subject,
      body: saved?.body || generated.body,
      matchedKeywords: saved?.matchedKeywords ?? [],
    };
  });

  const handleStartBlankResume = () => {
    const blank: CvData = {
      fullName: '',
      targetTitle: '',
      locationVisa: '',
      email: '',
      phone: '',
      linkedin: '',
      summary: '',
      experiences: [
        { id: makeId('exp'), company: '', role: '', location: '', dates: '', bullets: [''] },
      ],
      education: [
        { id: makeId('edu'), degree: '', institution: '', year: '', details: '' },
      ],
      certifications: [],
      customSections: [],
      skills: '',
    };
    const newId = makeVaultId('res');
    const created: SavedResumeRecord = {
      id: newId,
      name: 'New Blank Resume',
      folderId: activeVaultRecord?.folderId ?? vault.folders[0].id,
      targetCompany: '',
      targetRole: '',
      status: 'draft',
      updatedAt: new Date().toISOString(),
      pageSize,
      orientation,
      style: structuredClone(styleConfig),
      data: blank,
    };
    setVault((prev) => {
      const next = { ...prev, resumes: [created, ...prev.resumes], activeResumeId: newId };
      saveResumeVault(next);
      return next;
    });
    handleSelectVaultResume(created);
    setWizardStep(2);
    flashStatus(isRtl ? 'نیا خالی ریزیومے تیار ہے!' : 'Blank resume ready — fill in your details!');
  };

  const handleChangeCoverDraft = (next: CoverLetterDraftState) => {
    setCoverDraft(next);
    handleSaveCoverLetter({
      roleId: next.roleId,
      companyName: next.companyName,
      hiringManager: next.hiringManager,
      recruiterEmail: next.recruiterEmail,
      subject: next.subject,
      body: next.body,
      matchedKeywords: next.matchedKeywords,
      updatedAt: new Date().toISOString(),
    });
  };
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const handleCopyAiTemplate = async () => {
    try {
      await navigator.clipboard.writeText(AI_STANDARD_RESUME_TEMPLATE);
      setCopiedAiTemplate(true);
      window.setTimeout(() => setCopiedAiTemplate(false), 2200);
    } catch {
      flashStatus(isRtl ? 'کاپی ناکام رہی۔' : 'Clipboard copy unavailable.');
    }
  };

  const handleSelectVaultResume = (rec: SavedResumeRecord) => {
    setCv(structuredClone(rec.data));
    setStyleConfig(structuredClone(rec.style));
    setPageSize(rec.pageSize);
    setOrientation(rec.orientation);
    setSelectedExpId(rec.data.experiences[0]?.id ?? '');
  };

  // Keep active resume inside local Vault synced whenever editor/style/page changes
  useEffect(() => {
    setVault((prev) => {
      const nextResumes = prev.resumes.map((r) =>
        r.id === prev.activeResumeId
          ? {
              ...r,
              data: cv,
              style: styleConfig,
              pageSize,
              orientation,
              updatedAt: new Date().toISOString(),
            }
          : r
      );
      const next = { ...prev, resumes: nextResumes };
      saveResumeVault(next);
      return next;
    });
  }, [cv, styleConfig, pageSize, orientation]);

  useEffect(() => {
    saveResumeVault(vault);
  }, [vault]);

  const plainResumeText = useMemo(() => buildPlainTextCv(cv), [cv]);
  const visibleExps = cv.experiences.filter((e) => !e.hidden);
  const bulletTotal = visibleExps.reduce(
    (sum, exp) => sum + exp.bullets.filter((b) => b.trim()).length,
    0
  );
  const pageEstimate = useMemo(
    () =>
      estimateResumePages(
        plainResumeText.length,
        visibleExps.length,
        bulletTotal,
        pageSize,
        orientation,
        styleConfig
      ),
    [plainResumeText.length, visibleExps.length, bulletTotal, pageSize, orientation, styleConfig]
  );

  const fontMeta = RESUME_FONTS.find((f) => f.id === styleConfig.font) ?? RESUME_FONTS[0];
  const accentMeta = RESUME_ACCENTS.find((a) => a.id === styleConfig.accent) ?? RESUME_ACCENTS[0];
  const densityMeta = DENSITY_METRICS[styleConfig.density];
  const fontSizeMeta = FONT_SIZE_METRICS[styleConfig.fontSize];

  // Inject dynamic @page rule so Save-as-PDF uses exact A4/Letter + Portrait/Landscape
  useEffect(() => {
    const styleId = 'dynamic-ats-cv-page-style';
    let styleEl = document.getElementById(styleId) as HTMLStyleElement | null;
    if (!styleEl) {
      styleEl = document.createElement('style');
      styleEl.id = styleId;
      document.head.appendChild(styleEl);
    }
    const sizeToken = pageSize === 'A4' ? 'A4' : 'letter';
    styleEl.textContent = `@media print { @page { size: ${sizeToken} ${orientation}; margin: 0.35in; } }`;
  }, [pageSize, orientation]);

  const flashStatus = (msg: string) => {
    setStatusMsg(msg);
    window.setTimeout(() => setStatusMsg(null), 2400);
  };

  const applyPreset = (id: MarketPresetId) => {
    const next = structuredClone(CV_MARKET_PRESETS[id]);
    setPreset(id);
    setCv(next);
    setSelectedExpId(next.experiences[0]?.id ?? '');
    flashStatus(isRtl ? 'مارکیٹ ٹیمپلیٹ لاگو ہو گیا!' : 'Market preset loaded!');
  };

  // Experience CRUD
  const addExperience = () => {
    const item: CvExperienceItem = {
      id: makeId('exp'),
      company: 'New Organization',
      role: 'SAP Project Manager',
      location: 'Remote / City',
      dates: '2024 – Present',
      bullets: ['Describe a quantified SAP Activate or S/4HANA outcome here.'],
    };
    setCv((prev) => ({ ...prev, experiences: [...prev.experiences, item] }));
    setSelectedExpId(item.id);
  };

  const duplicateExperience = (exp: CvExperienceItem) => {
    const copy: CvExperienceItem = {
      ...structuredClone(exp),
      id: makeId('exp'),
      company: `${exp.company} (Copy)`,
    };
    setCv((prev) => {
      const idx = prev.experiences.findIndex((e) => e.id === exp.id);
      const next = [...prev.experiences];
      next.splice(idx + 1, 0, copy);
      return { ...prev, experiences: next };
    });
    setSelectedExpId(copy.id);
  };

  const moveExperience = (idx: number, dir: -1 | 1) => {
    setCv((prev) => {
      const target = idx + dir;
      if (target < 0 || target >= prev.experiences.length) return prev;
      const next = [...prev.experiences];
      [next[idx], next[target]] = [next[target], next[idx]];
      return { ...prev, experiences: next };
    });
  };

  const updateExperience = (id: string, patch: Partial<CvExperienceItem>) => {
    setCv((prev) => ({
      ...prev,
      experiences: prev.experiences.map((e) => (e.id === id ? { ...e, ...patch } : e)),
    }));
  };

  const insertBulletFromBank = (text: string) => {
    const targetId = cv.experiences.some((e) => e.id === selectedExpId)
      ? selectedExpId
      : cv.experiences[0]?.id;
    if (!targetId) {
      flashStatus(isRtl ? 'پہلے ایک تجربہ شامل کریں۔' : 'Add an experience entry first.');
      return;
    }
    setCv((prev) => ({
      ...prev,
      experiences: prev.experiences.map((e) =>
        e.id === targetId ? { ...e, bullets: [...e.bullets, text] } : e
      ),
    }));
    flashStatus(isRtl ? 'بلٹ پوائنٹ شامل ہو گیا!' : 'Bullet added to selected job!');
  };

  // Education CRUD
  const addEducation = () => {
    const item: CvEducationItem = {
      id: makeId('edu'),
      degree: 'Degree / Diploma Title',
      institution: 'University / Institute',
      year: '2020 – 2024',
      details: '',
    };
    setCv((prev) => ({ ...prev, education: [...prev.education, item] }));
  };

  const updateEducation = (id: string, patch: Partial<CvEducationItem>) => {
    setCv((prev) => ({
      ...prev,
      education: prev.education.map((e) => (e.id === id ? { ...e, ...patch } : e)),
    }));
  };

  // Certification CRUD
  const addCert = () => {
    const item: CvCertItem = {
      id: makeId('cert'),
      name: 'New Certification',
      issuer: 'Issuer',
      year: '2026',
    };
    setCv((prev) => ({ ...prev, certifications: [...prev.certifications, item] }));
  };

  const updateCert = (id: string, patch: Partial<CvCertItem>) => {
    setCv((prev) => ({
      ...prev,
      certifications: prev.certifications.map((c) => (c.id === id ? { ...c, ...patch } : c)),
    }));
  };

  // Custom Category CRUD
  const addCustomSection = () => {
    const title = newCategoryTitle.trim() || 'Key SAP Projects';
    const section: CvCustomSection = {
      id: makeId('cust'),
      title,
      items: ['Add an achievement, language, publication, or award here.'],
    };
    setCv((prev) => ({ ...prev, customSections: [...prev.customSections, section] }));
    setNewCategoryTitle('');
    flashStatus(isRtl ? 'نئی کیٹیگری بن گئی!' : `"${title}" category created!`);
  };

  const updateCustomSection = (id: string, patch: Partial<CvCustomSection>) => {
    setCv((prev) => ({
      ...prev,
      customSections: prev.customSections.map((s) => (s.id === id ? { ...s, ...patch } : s)),
    }));
  };

  const moveCustomSection = (idx: number, dir: -1 | 1) => {
    setCv((prev) => {
      const target = idx + dir;
      if (target < 0 || target >= prev.customSections.length) return prev;
      const next = [...prev.customSections];
      [next[idx], next[target]] = [next[target], next[idx]];
      return { ...prev, customSections: next };
    });
  };

  const handleDownloadPdf = async () => {
    setDownloadingPdf(true);
    try {
      const { exportCvToPdf } = await import('../utils/exportCvPdf');
      exportCvToPdf(cv, pageSize, orientation, styleConfig, activeVaultRecord?.name);
      flashStatus(
        isRtl
          ? `${pageSize} PDF ڈاؤن لوڈ مکمل ہو گیا!`
          : `${pageSize} ${orientation} PDF downloaded!`
      );
    } catch {
      flashStatus(isRtl ? 'PDF ڈاؤن لوڈ ناکام رہا۔' : 'Failed to generate PDF.');
    } finally {
      setDownloadingPdf(false);
    }
  };

  const handleSmartImport = (payload: {
    name: string;
    folderId: string;
    data: CvData;
    openCoverLetterAfter: boolean;
  }) => {
    const newId = makeVaultId('res');
    const created: SavedResumeRecord = {
      id: newId,
      name: payload.name,
      folderId: payload.folderId || vault.folders[0].id,
      targetCompany: '',
      targetRole: payload.data.targetTitle,
      status: 'draft',
      updatedAt: new Date().toISOString(),
      pageSize,
      orientation,
      style: structuredClone(styleConfig),
      data: structuredClone(payload.data),
    };
    setVault((prev) => {
      const next = {
        ...prev,
        resumes: [created, ...prev.resumes],
        activeResumeId: newId,
      };
      saveResumeVault(next);
      return next;
    });
    handleSelectVaultResume(created);
    setWizardStep(2);
    if (payload.openCoverLetterAfter) {
      const tpl = COVER_LETTER_TEMPLATES.find((t) => t.id === coverDraft.roleId) ?? COVER_LETTER_TEMPLATES[0];
      const gen = generateCoverLetter(payload.data, tpl, {
        targetRole: payload.data.targetTitle || coverDraft.targetRole,
        companyName: coverDraft.companyName,
        hiringManager: coverDraft.hiringManager,
        recruiterEmail: coverDraft.recruiterEmail,
        matchedKeywords: coverDraft.matchedKeywords,
      });
      handleChangeCoverDraft({ ...coverDraft, include: true, targetRole: payload.data.targetTitle || coverDraft.targetRole, subject: gen.subject, body: gen.body });
    }
    flashStatus(
      isRtl
        ? `"${payload.name}" کامیابی سے ATS فارمیٹ میں کنورٹ ہو گیا!`
        : `"${payload.name}" converted & opened in ATS format!`
    );
  };

  const handleSaveCoverLetter = (cl: SavedCoverLetter, markApplied?: boolean) => {
    setVault((prev) => {
      const nextResumes = prev.resumes.map((r) =>
        r.id === prev.activeResumeId
          ? {
              ...r,
              coverLetter: cl,
              targetCompany: cl.companyName || r.targetCompany,
              status: markApplied ? ('applied' as const) : r.status,
              updatedAt: new Date().toISOString(),
            }
          : r
      );
      const next = { ...prev, resumes: nextResumes };
      saveResumeVault(next);
      return next;
    });
  };

  const handleCopyPlainText = async () => {
    try {
      await navigator.clipboard.writeText(buildPlainTextCv(cv));
      setCopiedText(true);
      window.setTimeout(() => setCopiedText(false), 2000);
    } catch {
      flashStatus(isRtl ? 'کاپی ناکام رہی۔' : 'Clipboard copy unavailable.');
    }
  };

  const handleExportJson = () => {
    const blob = new Blob([JSON.stringify(cv, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `SAP_PM_Resume_${preset}_${pageSize}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImportJson = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = normalizeCv(JSON.parse(String(reader.result)) as Partial<CvData>);
        setCv(parsed);
        setSelectedExpId(parsed.experiences[0]?.id ?? '');
        flashStatus(isRtl ? 'JSON ریزیومے امپورٹ ہو گیا!' : 'Resume JSON imported!');
      } catch {
        flashStatus(isRtl ? 'غلط JSON فائل۔' : 'Invalid JSON file.');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const pageDimensionLabel =
    pageSize === 'A4'
      ? orientation === 'portrait'
        ? 'A4 Portrait • 210 × 297 mm'
        : 'A4 Landscape • 297 × 210 mm'
      : orientation === 'portrait'
        ? 'US Letter Portrait • 8.5 × 11 in'
        : 'US Letter Landscape • 11 × 8.5 in';

  const sheetMaxWidthClass =
    orientation === 'landscape' ? 'max-w-[1040px]' : 'max-w-[794px]';

  return (
    <div className="space-y-6 animate-fade-in">
      {/* 5-Step Guided Progression Bar */}
      <WizardStepperBar
        isRtl={isRtl}
        step={wizardStep}
        vaultCount={vault.resumes.length}
        onSelectStep={setWizardStep}
      />

      {wizardStep === 1 && (
        <WizardStepStart
          isRtl={isRtl}
          onStartBlank={handleStartBlankResume}
          onOpenImporter={() => setImporterOpen(true)}
          onPickPreset={(id) => {
            applyPreset(id);
            setWizardStep(2);
          }}
        />
      )}

      {wizardStep === 3 && (
        <WizardStepCoverLetter
          isRtl={isRtl}
          cv={cv}
          draft={coverDraft}
          onChangeDraft={handleChangeCoverDraft}
          onBack={() => setWizardStep(2)}
          onNext={() => setWizardStep(4)}
        />
      )}

      {wizardStep === 4 && (
        <WizardStepDownload
          isRtl={isRtl}
          hasCoverLetter={coverDraft.include}
          recruiterEmail={coverDraft.recruiterEmail}
          subject={coverDraft.subject}
          body={coverDraft.body}
          downloadingPdf={downloadingPdf}
          onDownloadResume={handleDownloadPdf}
          onDownloadLetter={() =>
            downloadCoverLetterPdf(cv, coverDraft.subject, coverDraft.body, coverDraft.companyName, pageSize)
          }
          onDownloadBoth={async () => {
            await handleDownloadPdf();
            if (coverDraft.include) {
              downloadCoverLetterPdf(cv, coverDraft.subject, coverDraft.body, coverDraft.companyName, pageSize);
            }
          }}
          onMarkApplied={() => {
            handleSaveCoverLetter(
              {
                roleId: coverDraft.roleId,
                companyName: coverDraft.companyName,
                hiringManager: coverDraft.hiringManager,
                recruiterEmail: coverDraft.recruiterEmail,
                subject: coverDraft.subject,
                body: coverDraft.body,
                matchedKeywords: coverDraft.matchedKeywords,
                updatedAt: new Date().toISOString(),
              },
              true
            );
            flashStatus(isRtl ? 'Gmail کھل گیا اور اسٹیٹس Applied ہو گیا!' : 'Gmail opened & status marked as Applied!');
          }}
          onBack={() => setWizardStep(coverDraft.include ? 3 : 2)}
          onNext={() => setWizardStep(5)}
        />
      )}

      {wizardStep === 5 && (
        <div className="print:hidden space-y-4">
          <ResumeFolderVault
            isRtl={isRtl}
            vault={vault}
            onChangeVault={setVault}
            onSelectResume={(rec) => {
              handleSelectVaultResume(rec);
            }}
            onFlashStatus={flashStatus}
          />
          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            <button
              type="button"
              onClick={() => setWizardStep(4)}
              className="px-4 py-2.5 rounded-xl bg-white border border-slate-300 text-slate-800 text-sm font-bold cursor-pointer"
            >
              ← {isRtl ? 'واپس ڈاؤن لوڈ اور Gmail' : 'Back to Download & Gmail'}
            </button>
            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() => setWizardStep(2)}
                className="px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-bold cursor-pointer"
              >
                {isRtl ? 'منتخب ریزیومے ایڈٹ کریں →' : 'Open Selected Resume in Editor →'}
              </button>
              <button
                type="button"
                onClick={() => setWizardStep(1)}
                className="px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-sm font-extrabold cursor-pointer"
              >
                + {isRtl ? 'ایک اور نیا ریزیومے بنائیں' : 'Start Another Tailored Resume'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Step 2: Review, Edit & Style Workspace */}
      <div className={wizardStep === 2 ? 'space-y-6' : 'hidden print:block'}>

      {/* Top Preset, Page Layout & Download Bar */}
      <div className="print:hidden rounded-2xl bg-white border border-slate-200 p-4 sm:p-5 shadow-xs space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="text-lg sm:text-xl font-extrabold text-slate-900">
              {isRtl ? '1-کلک مارکیٹ ATS ٹیمپلیٹس' : '1-Click Market ATS Templates'}
            </h3>
            <p className="text-xs sm:text-sm text-slate-600">
              {isRtl
                ? 'تعلیم اور اپنی مرضی کی کیٹیگری شامل کریں، A4 لے آؤٹ دیکھیں اور صاف PDF محفوظ کریں۔'
                : 'Includes Education, custom categories, live A4/Letter layout preview & crisp selectable-text PDF export.'}
            </p>
          </div>
          {statusMsg && (
            <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-extrabold">
              {statusMsg}
            </span>
          )}
        </div>

        {/* Market Presets */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
          {(Object.keys(MARKET_PRESET_LABELS) as MarketPresetId[]).map((id) => {
            const meta = MARKET_PRESET_LABELS[id];
            const active = preset === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => applyPreset(id)}
                className={`text-start p-3 rounded-xl border-2 transition-all cursor-pointer ${
                  active
                    ? 'bg-blue-50 border-[#0070F2] text-slate-900'
                    : 'bg-slate-50 border-slate-200 text-slate-800 hover:bg-white'
                }`}
              >
                <span className="inline-block px-2 py-0.5 rounded-full bg-slate-900 text-white text-[10px] font-bold mb-1">
                  {meta.badge}
                </span>
                <div className="text-sm font-extrabold leading-snug">
                  {isRtl ? meta.ur : meta.en}
                </div>
              </button>
            );
          })}
        </div>

        {/* Page Size / Orientation + Actions */}
        <div className="flex flex-wrap items-center gap-2.5 pt-3 border-t border-slate-100">
          {/* Page Size */}
          <div className="inline-flex items-center gap-1 p-1 rounded-xl bg-slate-100 border border-slate-200">
            <LayoutTemplate className="w-3.5 h-3.5 text-slate-600 ms-1.5" />
            {(['A4', 'Letter'] as PageSize[]).map((sz) => (
              <button
                key={sz}
                type="button"
                onClick={() => setPageSize(sz)}
                className={`px-2.5 py-1 rounded-lg text-xs font-extrabold cursor-pointer ${
                  pageSize === sz ? 'bg-white text-[#0070F2] shadow-xs' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {sz}
              </button>
            ))}
          </div>

          {/* Orientation */}
          <div className="inline-flex items-center gap-1 p-1 rounded-xl bg-slate-100 border border-slate-200">
            {(['portrait', 'landscape'] as PageOrientation[]).map((ori) => (
              <button
                key={ori}
                type="button"
                onClick={() => setOrientation(ori)}
                className={`px-2.5 py-1 rounded-lg text-xs font-extrabold capitalize cursor-pointer ${
                  orientation === ori ? 'bg-white text-[#0070F2] shadow-xs' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {ori === 'portrait'
                  ? isRtl ? 'عمودی (Portrait)' : 'Portrait'
                  : isRtl ? 'افقی (Landscape)' : 'Landscape'}
              </button>
            ))}
          </div>

          <button
            type="button"
            disabled={downloadingPdf}
            onClick={handleDownloadPdf}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#0070F2] hover:bg-blue-700 disabled:opacity-60 text-white text-xs sm:text-sm font-extrabold cursor-pointer shadow-xs"
          >
            <FileDown className="w-4 h-4" />
            {downloadingPdf
              ? isRtl ? 'PDF بن رہا ہے...' : 'Generating PDF...'
              : isRtl ? 'PDF ڈاؤن لوڈ کریں' : 'Download PDF'}
          </button>

          <button
            type="button"
            onClick={handleCopyPlainText}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border text-xs sm:text-sm font-bold cursor-pointer ${
              copiedText
                ? 'bg-emerald-600 border-emerald-600 text-white'
                : 'bg-white border-slate-300 text-slate-800 hover:bg-slate-50'
            }`}
          >
            {copiedText ? <Check className="w-4 h-4" /> : <ClipboardCopy className="w-4 h-4" />}
            {copiedText ? 'Copied!' : 'Copy Plain-Text'}
          </button>

          <button
            type="button"
            onClick={handleExportJson}
            className="inline-flex items-center gap-1 px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            JSON
          </button>

          <button
            type="button"
            onClick={() => setImporterOpen(true)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs sm:text-sm font-extrabold cursor-pointer shadow-xs"
          >
            <Upload className="w-3.5 h-3.5" />
            {isRtl ? 'Word / PDF / Text امپورٹ کریں' : 'Convert Word / PDF / Text'}
          </button>

          <button
            type="button"
            onClick={() => setCoverLetterOpen(true)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-extrabold cursor-pointer shadow-xs"
          >
            <Mail className="w-3.5 h-3.5" />
            {isRtl ? 'کور لیٹر اور Gmail' : 'Cover Letter & Gmail'}
          </button>

          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex items-center gap-1 px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold cursor-pointer"
          >
            <Upload className="w-3.5 h-3.5" />
            Import
          </button>
          <input ref={fileInputRef} type="file" accept="application/json" onChange={handleImportJson} className="hidden" />

          <button
            type="button"
            onClick={() => applyPreset(preset)}
            className="ms-auto inline-flex items-center gap-1 px-3 py-2 rounded-xl text-xs font-bold text-slate-600 hover:text-rose-700 hover:bg-rose-50 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset
          </button>
        </div>
      </div>

      {/* Style Bar: Font, Template, Accent Color, Density, Size & Section Order */}
      <ResumeStyleBar
        isRtl={isRtl}
        styleConfig={styleConfig}
        onChange={setStyleConfig}
      />

      {/* Visible Standard AI Resume Template Card (100% Zero-Error Import Format) */}
      <div className="print:hidden rounded-2xl bg-indigo-50/70 border border-indigo-200 p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="space-y-0.5">
            <h4 className="text-sm font-extrabold text-indigo-950">
              {isRtl
                ? 'اسٹینڈرڈ AI ریزیومے ٹیمپلیٹ (100% درست پارسنگ، صفر غلطیاں)'
                : 'Standard AI Resume Template (100% Exact Zero-Error Import)'}
            </h4>
            <p className="text-xs sm:text-sm text-indigo-900/80">
              {isRtl
                ? 'یہ پرامپٹ کاپی کریں، کسی بھی AI (ChatGPT/Gemini/Claude) میں اپنا ریزیومے پیسٹ کر کے اس فارمیٹ میں ڈھلوائیں، اور واپس Importer میں پیسٹ کر دیں۔'
                : 'Copy this prompt, ask any AI (ChatGPT/Gemini/Claude) to rewrite your resume in this exact tagged format, and paste it back into the Importer — guarantees zero misplaced names, Credly links, or missing sections.'}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleCopyAiTemplate}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-extrabold cursor-pointer shadow-xs ${
                copiedAiTemplate
                  ? 'bg-emerald-600 text-white'
                  : 'bg-indigo-600 hover:bg-indigo-700 text-white'
              }`}
            >
              {copiedAiTemplate ? <Check className="w-4 h-4" /> : <ClipboardCopy className="w-4 h-4" />}
              {copiedAiTemplate
                ? isRtl ? 'ٹیمپلیٹ کاپی ہو گیا!' : 'Template Copied!'
                : isRtl ? 'AI ٹیمپلیٹ کاپی کریں' : 'Copy AI Template Prompt'}
            </button>
            <button
              type="button"
              onClick={() => setShowStandardTemplate((v) => !v)}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white border border-indigo-200 hover:bg-indigo-100/60 text-indigo-900 text-xs sm:text-sm font-bold cursor-pointer"
            >
              {showStandardTemplate
                ? isRtl ? 'فارمیٹ چھپائیں' : 'Hide Format'
                : isRtl ? 'فارمیٹ دیکھیں' : 'View Format'}
            </button>
            <button
              type="button"
              onClick={() => setImporterOpen(true)}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs sm:text-sm font-bold cursor-pointer"
            >
              <Upload className="w-3.5 h-3.5" />
              {isRtl ? 'پیسٹ کر کے کنورٹ کریں' : 'Paste & Convert'}
            </button>
          </div>
        </div>

        {showStandardTemplate && (
          <pre
            dir="ltr"
            className="rounded-xl bg-slate-900 text-slate-100 p-4 text-xs leading-relaxed overflow-x-auto font-mono whitespace-pre-wrap"
          >
            {AI_STANDARD_RESUME_TEMPLATE}
          </pre>
        )}
      </div>

      {/* Smart Quality Checks: Live Page Estimator, Optional EU Photo & ATS Keyword Checker */}
      <ResumeQualityPanel
        isRtl={isRtl}
        resumeText={plainResumeText}
        pages={pageEstimate.pages}
        fillPct={pageEstimate.fillPct}
        styleConfig={styleConfig}
        onChangeStyle={setStyleConfig}
      />

      {/* Main Split Builder */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* LEFT EDITOR PANEL */}
        <div className="print:hidden lg:col-span-5 space-y-4">
          {/* 1. Header */}
          <div className="rounded-2xl bg-white border border-slate-200 p-4 space-y-2.5">
            <h4 className="text-sm font-extrabold uppercase tracking-wider text-slate-700">
              {isRtl ? '1. ہیڈر اور رابطہ معلومات' : '1. Header & Contact Info'}
            </h4>
            <input type="text" value={cv.fullName} onChange={(e) => setCv((p) => ({ ...p, fullName: e.target.value }))} placeholder="Full Name" className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900" />
            <input type="text" value={cv.targetTitle} onChange={(e) => setCv((p) => ({ ...p, targetTitle: e.target.value }))} placeholder="Target Title" className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900" />
            <input type="text" value={cv.locationVisa} onChange={(e) => setCv((p) => ({ ...p, locationVisa: e.target.value }))} placeholder="Location / Visa Status" className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900" />
            <div className="grid grid-cols-2 gap-2">
              <input type="text" value={cv.email} onChange={(e) => setCv((p) => ({ ...p, email: e.target.value }))} placeholder="Email" className="rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900" />
              <input type="text" value={cv.phone} onChange={(e) => setCv((p) => ({ ...p, phone: e.target.value }))} placeholder="Phone" className="rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900" />
            </div>
            <input type="text" value={cv.linkedin} onChange={(e) => setCv((p) => ({ ...p, linkedin: e.target.value }))} placeholder="LinkedIn URL" className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900" />
          </div>

          {/* 2. Summary */}
          <div className="rounded-2xl bg-white border border-slate-200 p-4 space-y-2">
            <h4 className="text-sm font-extrabold uppercase tracking-wider text-slate-700">
              {isRtl ? '2. ایگزیکٹو خلاصہ' : '2. Executive Summary'}
            </h4>
            <textarea rows={3} value={cv.summary} onChange={(e) => setCv((p) => ({ ...p, summary: e.target.value }))} className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 leading-relaxed" />
          </div>

          {/* 3. Work Experience */}
          <div className="rounded-2xl bg-white border border-slate-200 p-4 space-y-3">
            <div className="flex items-center justify-between">
              <h4 className="text-sm font-extrabold uppercase tracking-wider text-slate-700">
                {isRtl ? '3. کام کا تجربہ' : '3. Professional Experience'}
              </h4>
              <button type="button" onClick={addExperience} className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#0070F2] text-white text-xs font-bold cursor-pointer">
                <Plus className="w-3.5 h-3.5" /> Add
              </button>
            </div>
            {cv.experiences.map((exp, idx) => {
              const isSelected = exp.id === selectedExpId;
              return (
                <div
                  key={exp.id}
                  onClick={() => setSelectedExpId(exp.id)}
                  className={`rounded-xl border p-3 space-y-2 ${isSelected ? 'border-[#0070F2] bg-blue-50/40' : 'border-slate-200 bg-slate-50'} ${exp.hidden ? 'opacity-55' : ''}`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-extrabold text-[#0070F2]">
                      {isSelected ? '● Target for Bullet Bank' : `Job ${idx + 1}`}
                    </span>
                    <div className="flex items-center gap-1">
                      <button type="button" onClick={() => moveExperience(idx, -1)} disabled={idx === 0} className="p-1 hover:bg-white rounded disabled:opacity-30 cursor-pointer"><ArrowUp className="w-3.5 h-3.5" /></button>
                      <button type="button" onClick={() => moveExperience(idx, 1)} disabled={idx === cv.experiences.length - 1} className="p-1 hover:bg-white rounded disabled:opacity-30 cursor-pointer"><ArrowDown className="w-3.5 h-3.5" /></button>
                      <button type="button" onClick={() => duplicateExperience(exp)} className="p-1 hover:bg-white rounded cursor-pointer"><Copy className="w-3.5 h-3.5" /></button>
                      <button type="button" onClick={() => updateExperience(exp.id, { hidden: !exp.hidden })} className="p-1 hover:bg-white rounded cursor-pointer">{exp.hidden ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}</button>
                      <button type="button" onClick={() => setCv((p) => ({ ...p, experiences: p.experiences.filter((x) => x.id !== exp.id) }))} className="p-1 text-rose-600 hover:bg-rose-50 rounded cursor-pointer"><Trash2 className="w-3.5 h-3.5" /></button>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <input type="text" value={exp.role} onChange={(e) => updateExperience(exp.id, { role: e.target.value })} placeholder="Role" className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-bold text-slate-900" />
                    <input type="text" value={exp.company} onChange={(e) => updateExperience(exp.id, { company: e.target.value })} placeholder="Company" className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs text-slate-900" />
                    <input type="text" value={exp.location} onChange={(e) => updateExperience(exp.id, { location: e.target.value })} placeholder="Location" className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs text-slate-900" />
                    <input type="text" value={exp.dates} onChange={(e) => updateExperience(exp.id, { dates: e.target.value })} placeholder="Dates" className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs text-slate-900" />
                  </div>
                  <textarea rows={3} value={exp.bullets.join('\n')} onChange={(e) => updateExperience(exp.id, { bullets: e.target.value.split('\n') })} className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs text-slate-800 leading-relaxed" />
                </div>
              );
            })}
          </div>

          {/* 1-Click Bullet Bank */}
          <div className="rounded-2xl bg-indigo-50/70 border border-indigo-200 p-4 space-y-2.5">
            <button type="button" onClick={() => setBulletBankOpen((v) => !v)} className="w-full flex items-center justify-between text-sm font-extrabold text-indigo-950 cursor-pointer">
              <span className="inline-flex items-center gap-1.5"><Sparkles className="w-4 h-4 text-indigo-600" /> {isRtl ? '1-کلک SAP PM بلٹ بینک' : '1-Click SAP PM Bullet Bank (10)'}</span>
              <span className="text-xs text-indigo-700">{bulletBankOpen ? 'Hide' : 'Open'}</span>
            </button>
            {bulletBankOpen && (
              <div className="flex flex-wrap gap-1.5 pt-1">
                {SAP_PM_BULLET_BANK.map((b) => (
                  <button key={b.id} type="button" title={b.text} onClick={() => insertBulletFromBank(b.text)} className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-white hover:bg-[#0070F2] hover:text-white border border-indigo-200 text-xs font-bold text-slate-800 transition-colors cursor-pointer">
                    <Plus className="w-3 h-3" /> {b.tag}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* 4. Education (NEW!) */}
          <div className="rounded-2xl bg-white border border-slate-200 p-4 space-y-3">
            <div className="flex items-center justify-between">
              <h4 className="text-sm font-extrabold uppercase tracking-wider text-slate-700">
                {isRtl ? '4. تعلیم (Education)' : '4. Education'}
              </h4>
              <button type="button" onClick={addEducation} className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-900 text-white text-xs font-bold cursor-pointer">
                <Plus className="w-3 h-3" /> Add
              </button>
            </div>
            {cv.education.map((edu) => (
              <div key={edu.id} className={`rounded-xl border border-slate-200 bg-slate-50 p-2.5 space-y-2 ${edu.hidden ? 'opacity-50' : ''}`}>
                <div className="flex items-center gap-1.5">
                  <input type="text" value={edu.degree} onChange={(e) => updateEducation(edu.id, { degree: e.target.value })} placeholder="Degree" className="flex-1 rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-bold text-slate-900" />
                  <button type="button" onClick={() => updateEducation(edu.id, { hidden: !edu.hidden })} className="p-1 text-slate-600 cursor-pointer"><Eye className="w-3.5 h-3.5" /></button>
                  <button type="button" onClick={() => setCv((p) => ({ ...p, education: p.education.filter((x) => x.id !== edu.id) }))} className="p-1 text-rose-600 cursor-pointer"><Trash2 className="w-3.5 h-3.5" /></button>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <input type="text" value={edu.institution} onChange={(e) => updateEducation(edu.id, { institution: e.target.value })} placeholder="Institution" className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs text-slate-900" />
                  <input type="text" value={edu.year} onChange={(e) => updateEducation(edu.id, { year: e.target.value })} placeholder="Year" className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs text-slate-900" />
                </div>
                <input type="text" value={edu.details ?? ''} onChange={(e) => updateEducation(edu.id, { details: e.target.value })} placeholder="Honors / Focus (optional)" className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs text-slate-800" />
              </div>
            ))}
          </div>

          {/* 5. Certifications */}
          <div className="rounded-2xl bg-white border border-slate-200 p-4 space-y-2.5">
            <div className="flex items-center justify-between">
              <h4 className="text-sm font-extrabold uppercase tracking-wider text-slate-700">
                {isRtl ? '5. سرٹیفکیشنز' : '5. Certifications'}
              </h4>
              <button type="button" onClick={addCert} className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-900 text-white text-xs font-bold cursor-pointer">
                <Plus className="w-3 h-3" /> Add
              </button>
            </div>
            {cv.certifications.map((cert) => (
              <div key={cert.id} className={`flex items-center gap-1.5 ${cert.hidden ? 'opacity-50' : ''}`}>
                <input type="text" value={cert.name} onChange={(e) => updateCert(cert.id, { name: e.target.value })} className="flex-1 rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs text-slate-900" />
                <input type="text" value={cert.year} onChange={(e) => updateCert(cert.id, { year: e.target.value })} className="w-16 rounded-lg border border-slate-300 px-2 py-1.5 text-xs text-slate-900" />
                <button type="button" onClick={() => updateCert(cert.id, { hidden: !cert.hidden })} className="p-1 text-slate-600 cursor-pointer"><Eye className="w-3.5 h-3.5" /></button>
                <button type="button" onClick={() => setCv((p) => ({ ...p, certifications: p.certifications.filter((x) => x.id !== cert.id) }))} className="p-1 text-rose-600 cursor-pointer"><Trash2 className="w-3.5 h-3.5" /></button>
              </div>
            ))}
          </div>

          {/* 6. Custom Categories (NEW!) */}
          <div className="rounded-2xl bg-emerald-50/50 border border-emerald-200 p-4 space-y-3">
            <h4 className="text-sm font-extrabold uppercase tracking-wider text-emerald-900 inline-flex items-center gap-1.5">
              <FolderPlus className="w-4 h-4 text-emerald-700" />
              {isRtl ? '6. اپنی مرضی کی کیٹیگری بنائیں' : '6. Custom Categories (Add Your Own)'}
            </h4>
            <div className="flex gap-2">
              <input
                type="text"
                value={newCategoryTitle}
                onChange={(e) => setNewCategoryTitle(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') addCustomSection();
                }}
                placeholder={isRtl ? 'مثلاً Languages، Awards، Key Projects...' : 'e.g. Languages, Awards, Key SAP Projects...'}
                className="flex-1 rounded-lg border border-emerald-300 bg-white px-3 py-1.5 text-xs sm:text-sm text-slate-900"
              />
              <button
                type="button"
                onClick={addCustomSection}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                {isRtl ? 'بنائیں' : 'Create'}
              </button>
            </div>

            {cv.customSections.map((sec, idx) => (
              <div key={sec.id} className={`rounded-xl border border-emerald-200 bg-white p-3 space-y-2 ${sec.hidden ? 'opacity-50' : ''}`}>
                <div className="flex items-center gap-1.5">
                  <input
                    type="text"
                    value={sec.title}
                    onChange={(e) => updateCustomSection(sec.id, { title: e.target.value })}
                    className="flex-1 rounded-lg border border-slate-300 px-2.5 py-1 text-xs font-extrabold text-slate-900"
                  />
                  <button type="button" onClick={() => moveCustomSection(idx, -1)} disabled={idx === 0} className="p-1 hover:bg-slate-100 rounded disabled:opacity-30 cursor-pointer"><ArrowUp className="w-3.5 h-3.5" /></button>
                  <button type="button" onClick={() => moveCustomSection(idx, 1)} disabled={idx === cv.customSections.length - 1} className="p-1 hover:bg-slate-100 rounded disabled:opacity-30 cursor-pointer"><ArrowDown className="w-3.5 h-3.5" /></button>
                  <button type="button" onClick={() => updateCustomSection(sec.id, { hidden: !sec.hidden })} className="p-1 text-slate-600 cursor-pointer"><Eye className="w-3.5 h-3.5" /></button>
                  <button type="button" onClick={() => setCv((p) => ({ ...p, customSections: p.customSections.filter((x) => x.id !== sec.id) }))} className="p-1 text-rose-600 cursor-pointer"><Trash2 className="w-3.5 h-3.5" /></button>
                </div>
                <textarea
                  rows={3}
                  value={sec.items.join('\n')}
                  onChange={(e) => updateCustomSection(sec.id, { items: e.target.value.split('\n') })}
                  placeholder="One item per line..."
                  className="w-full rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs text-slate-800 leading-relaxed"
                />
              </div>
            ))}
          </div>

          {/* 7. Core Skills */}
          <div className="rounded-2xl bg-white border border-slate-200 p-4 space-y-2">
            <h4 className="text-sm font-extrabold uppercase tracking-wider text-slate-700">
              {isRtl ? '7. اہم SAP مہارتیں' : '7. Core SAP Skills'}
            </h4>
            <textarea rows={3} value={cv.skills} onChange={(e) => setCv((p) => ({ ...p, skills: e.target.value }))} className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs sm:text-sm text-slate-900 leading-relaxed" />
          </div>
        </div>

        {/* RIGHT: LIVE A4 / LETTER ATS PREVIEW SHEET */}
        <div className="lg:col-span-7 sticky top-20 space-y-2">
          {/* Page Layout Info Ruler */}
          <div className="print:hidden flex flex-wrap items-center justify-between gap-2 px-1 text-xs font-bold text-slate-600">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white border border-slate-200">
              <LayoutTemplate className="w-3.5 h-3.5 text-[#0070F2]" />
              {pageDimensionLabel}
            </span>
            <span>
              {isRtl
                ? '1-کلک میں سیدھا PDF ڈاؤن لوڈ ہوگا'
                : '1-click direct vector ATS PDF download (no print dialog)'}
            </span>
          </div>

          <div
            id="ats-cv-print-sheet"
            dir="ltr"
            style={{ fontFamily: fontMeta.cssFamily }}
            className={`mx-auto ${sheetMaxWidthClass} bg-white border-2 border-slate-300 rounded-md shadow-lg ${densityMeta.previewPadClass} ${densityMeta.previewSpaceClass} ${fontSizeMeta.previewBaseClass} text-slate-900 text-left transition-all`}
          >
            {/* Header */}
            <header
              style={{ borderBottomColor: accentMeta.hex }}
              className={`border-b-2 pb-3 flex items-start justify-between gap-4 ${
                styleConfig.template === 'minimalist' && !(styleConfig.showPhoto && styleConfig.photoDataUrl)
                  ? 'flex-col items-center text-center'
                  : ''
              }`}
            >
              <div className="space-y-1 min-w-0 flex-1">
                <h1 className="text-2xl sm:text-[26px] font-extrabold tracking-tight text-slate-900 break-words">
                  {cv.fullName || 'Your Name'}
                </h1>
                <div
                  style={{ color: accentMeta.hex }}
                  className="text-sm sm:text-[15px] font-bold break-words"
                >
                  {cv.targetTitle}
                </div>
                <div
                  className={`text-xs text-slate-700 flex flex-wrap gap-x-2 gap-y-0.5 pt-0.5 ${
                    styleConfig.template === 'minimalist' && !(styleConfig.showPhoto && styleConfig.photoDataUrl)
                      ? 'justify-center'
                      : ''
                  }`}
                >
                  {cv.locationVisa && <span>{cv.locationVisa}</span>}
                  {cv.email && <span>• {cv.email}</span>}
                  {cv.phone && <span>• {cv.phone}</span>}
                  {cv.linkedin && <span>• {cv.linkedin}</span>}
                </div>
              </div>
              {styleConfig.showPhoto && styleConfig.photoDataUrl && (
                <img
                  src={styleConfig.photoDataUrl}
                  alt={cv.fullName || 'Profile'}
                  className="w-20 h-20 rounded-md object-cover border border-slate-300 shrink-0"
                />
              )}
            </header>

            {/* Reorderable Sections */}
            {styleConfig.sectionOrder.map((sectionKey: ResumeSectionKey): ReactNode => {
              const headingClass =
                styleConfig.template === 'modern'
                  ? 'text-[11px] font-extrabold uppercase tracking-widest ps-2.5 border-s-4 border-b border-b-slate-200 pb-0.5'
                  : styleConfig.template === 'minimalist'
                    ? 'text-[11px] font-extrabold uppercase tracking-widest text-center border-b border-slate-300 pb-0.5'
                    : 'text-[11px] font-extrabold uppercase tracking-widest border-b pb-0.5';

              const headingStyle =
                styleConfig.template === 'modern'
                  ? { color: accentMeta.hex, borderInlineStartColor: accentMeta.hex }
                  : styleConfig.template === 'minimalist'
                    ? { color: accentMeta.hex }
                    : { color: '#0F172A', borderBottomColor: accentMeta.hex };

              switch (sectionKey) {
                case 'summary':
                  return cv.summary.trim() ? (
                    <section key="summary" className="space-y-1">
                      <h2 className={headingClass} style={headingStyle}>
                        Executive Summary
                      </h2>
                      <p className="leading-relaxed text-slate-800">{cv.summary}</p>
                    </section>
                  ) : null;

                case 'experiences':
                  return visibleExps.length > 0 ? (
                    <section key="experiences" className="space-y-2.5">
                      <h2 className={headingClass} style={headingStyle}>
                        Professional Experience
                      </h2>
                      {visibleExps.map((exp) => (
                        <div key={exp.id} className="space-y-0.5">
                          <div className="flex flex-wrap items-baseline justify-between gap-2">
                            <div className="text-[1.06em] font-extrabold text-slate-900">
                              {exp.role}{' '}
                              <span className="font-semibold text-slate-700">| {exp.company}</span>
                            </div>
                            <div className="text-[0.92em] font-bold text-slate-700 shrink-0">
                              {exp.dates}
                            </div>
                          </div>
                          {exp.location && (
                            <div className="text-[0.88em] text-slate-600">{exp.location}</div>
                          )}
                          <ul className="list-disc ps-5 space-y-0.5 leading-snug text-slate-800">
                            {exp.bullets
                              .map((b) => b.trim())
                              .filter(Boolean)
                              .map((bullet, i) => (
                                <li key={i}>{bullet}</li>
                              ))}
                          </ul>
                        </div>
                      ))}
                    </section>
                  ) : null;

                case 'education':
                  return cv.education.some((e) => !e.hidden) ? (
                    <section key="education" className="space-y-1.5">
                      <h2 className={headingClass} style={headingStyle}>
                        Education
                      </h2>
                      {cv.education
                        .filter((e) => !e.hidden)
                        .map((edu) => (
                          <div
                            key={edu.id}
                            className="flex flex-wrap items-baseline justify-between gap-2"
                          >
                            <div>
                              <span className="font-bold text-slate-900">{edu.degree}</span>
                              <span className="text-slate-700"> — {edu.institution}</span>
                              {edu.details && (
                                <div className="text-[0.88em] text-slate-600">{edu.details}</div>
                              )}
                            </div>
                            <span className="text-[0.92em] font-bold text-slate-700 shrink-0">
                              {edu.year}
                            </span>
                          </div>
                        ))}
                    </section>
                  ) : null;

                case 'certifications':
                  return cv.certifications.some((c) => !c.hidden) ? (
                    <section key="certifications" className="space-y-1">
                      <h2 className={headingClass} style={headingStyle}>
                        Certifications
                      </h2>
                      <ul className="list-disc ps-5 space-y-0.5 text-slate-800">
                        {cv.certifications
                          .filter((c) => !c.hidden)
                          .map((c) => (
                            <li key={c.id}>
                              <span className="font-bold">{c.name}</span> — {c.issuer} ({c.year})
                            </li>
                          ))}
                      </ul>
                    </section>
                  ) : null;

                case 'custom':
                  return cv.customSections.some((s) => !s.hidden) ? (
                    <div key="custom" className={densityMeta.previewSpaceClass}>
                      {cv.customSections
                        .filter((s) => !s.hidden)
                        .map((sec) => (
                          <section key={sec.id} className="space-y-1">
                            <h2 className={headingClass} style={headingStyle}>
                              {sec.title}
                            </h2>
                            <ul className="list-disc ps-5 space-y-0.5 text-slate-800">
                              {sec.items
                                .map((item) => item.trim())
                                .filter(Boolean)
                                .map((line, i) => (
                                  <li key={i}>{line}</li>
                                ))}
                            </ul>
                          </section>
                        ))}
                    </div>
                  ) : null;

                case 'skills':
                  return cv.skills.trim() ? (
                    <section key="skills" className="space-y-1">
                      <h2 className={headingClass} style={headingStyle}>
                        Core SAP & Delivery Skills
                      </h2>
                      <p className="leading-relaxed text-slate-800">{cv.skills}</p>
                    </section>
                  ) : null;
              }
            })}
          </div>
        </div>
      </div>

        <div className="print:hidden flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-white border border-slate-200 p-4 shadow-xs">
          <button
            type="button"
            onClick={() => setWizardStep(1)}
            className="px-4 py-2.5 rounded-xl bg-white border border-slate-300 text-slate-800 text-sm font-bold cursor-pointer"
          >
            ← {isRtl ? 'واپس Step 1' : 'Back to Step 1'}
          </button>
          <button
            type="button"
            onClick={() => setWizardStep(3)}
            className="px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-sm font-extrabold cursor-pointer"
          >
            {isRtl ? 'اگلا مرحلہ: کور لیٹر (اختیاری) →' : 'Looks Good — Next: Cover Letter →'}
          </button>
        </div>
      </div>

      {importerOpen && (
        <ResumeSmartImporter
          isRtl={isRtl}
          folders={vault.folders}
          defaultFolderId={activeVaultRecord?.folderId ?? vault.folders[0].id}
          onClose={() => setImporterOpen(false)}
          onImport={handleSmartImport}
        />
      )}

      {coverLetterOpen && (
        <CoverLetterStudio
          isRtl={isRtl}
          cv={cv}
          pageSize={pageSize}
          initialCompany={activeVaultRecord?.targetCompany}
          initialRole={activeVaultRecord?.targetRole}
          savedCoverLetter={activeVaultRecord?.coverLetter}
          onSaveCoverLetter={handleSaveCoverLetter}
          onDownloadResumePdf={handleDownloadPdf}
          onClose={() => setCoverLetterOpen(false)}
        />
      )}
    </div>
  );
};

export default SapCvBuilder;
