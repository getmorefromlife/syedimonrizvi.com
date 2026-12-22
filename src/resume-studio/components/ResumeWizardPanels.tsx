import { useState, type FC } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ClipboardCopy,
  FileDown,
  FilePlus2,
  FolderKanban,
  Mail,
  RefreshCw,
  Send,
  SkipForward,
  Sparkles,
  Upload,
  Wand2,
} from 'lucide-react';
import {
  MARKET_PRESET_LABELS,
  type CvData,
  type MarketPresetId,
} from '../data/cvBuilderPresets';
import {
  AI_STANDARD_RESUME_TEMPLATE,
  COVER_LETTER_TEMPLATES,
  buildGmailComposeUrl,
  buildMailtoUrl,
  extractJobContextFromText,
  generateCoverLetter,
  type CoverLetterRoleId,
} from '../data/coverLetterTemplates';

export type WizardStep = 1 | 2 | 3 | 4 | 5;

const STEPS: { id: WizardStep; en: string; ur: string }[] = [
  { id: 1, en: 'Start / Import', ur: 'شروع / امپورٹ' },
  { id: 2, en: 'Review & Edit', ur: 'چیک اور ایڈٹ' },
  { id: 3, en: 'Cover Letter', ur: 'کور لیٹر' },
  { id: 4, en: 'Download & Gmail', ur: 'ڈاؤن لوڈ اور Gmail' },
  { id: 5, en: 'Save & Organize', ur: 'محفوظ کریں' },
];

export const WizardStepperBar: FC<{
  isRtl: boolean;
  step: WizardStep;
  vaultCount: number;
  onSelectStep: (step: WizardStep) => void;
}> = ({ isRtl, step, vaultCount, onSelectStep }) => (
  <div className="print:hidden rounded-2xl bg-white border border-slate-200 p-3 sm:p-4 shadow-xs flex flex-wrap items-center justify-between gap-3">
    <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
      {STEPS.map((s, idx) => {
        const active = step === s.id;
        const done = step > s.id;
        return (
          <div key={s.id} className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => onSelectStep(s.id)}
              className={`inline-flex items-center gap-2 px-3 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                active
                  ? 'bg-slate-900 text-white shadow-xs'
                  : done
                    ? 'bg-emerald-50 text-emerald-900 border border-emerald-200 hover:bg-emerald-100'
                    : 'bg-slate-50 text-slate-700 border border-slate-200 hover:bg-slate-100'
              }`}
            >
              <span
                className={`w-5 h-5 rounded-full text-[11px] font-extrabold flex items-center justify-center ${
                  active
                    ? 'bg-white text-slate-900'
                    : done
                      ? 'bg-emerald-600 text-white'
                      : 'bg-slate-200 text-slate-700'
                }`}
              >
                {done ? <Check className="w-3 h-3" /> : s.id}
              </span>
              <span className="whitespace-nowrap">{isRtl ? s.ur : s.en}</span>
            </button>
            {idx < STEPS.length - 1 && (
              <span className="hidden sm:inline text-slate-300 font-bold">→</span>
            )}
          </div>
        );
      })}
    </div>

    <button
      type="button"
      onClick={() => onSelectStep(5)}
      className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 border border-slate-200 text-xs sm:text-sm font-bold text-slate-800 cursor-pointer shrink-0"
    >
      <FolderKanban className="w-4 h-4" />
      {isRtl ? `میرے ریزیومیز (${vaultCount})` : `My Resumes (${vaultCount})`}
    </button>
  </div>
);

export const WizardStepStart: FC<{
  isRtl: boolean;
  onStartBlank: () => void;
  onOpenImporter: () => void;
  onPickPreset: (id: MarketPresetId) => void;
}> = ({ isRtl, onStartBlank, onOpenImporter, onPickPreset }) => {
  const [copiedPrompt, setCopiedPrompt] = useState(false);
  const [showFormat, setShowFormat] = useState(false);

  const handleCopyPrompt = async () => {
    try {
      await navigator.clipboard.writeText(AI_STANDARD_RESUME_TEMPLATE);
      setCopiedPrompt(true);
      window.setTimeout(() => setCopiedPrompt(false), 2200);
    } catch {
      // ignore clipboard error
    }
  };

  return (
    <div className="print:hidden space-y-5">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* Card A: Create Blank Resume */}
        <div className="rounded-3xl bg-white border-2 border-slate-200 hover:border-slate-900 transition-all p-6 sm:p-8 flex flex-col justify-between gap-6 shadow-xs">
          <div className="space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-slate-900 text-white flex items-center justify-center">
              <FilePlus2 className="w-6 h-6" />
            </div>
            <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900">
              {isRtl ? '1A. بالکل نیا خالی ریزیومے بنائیں' : '1A. Create a Blank Resume'}
            </h3>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              {isRtl
                ? 'بالکل صاف اور معیاری ATS ٹیمپلیٹ کھولیں جس میں Name, Summary, Experience, Education, Certifications, Skills اور Custom Categories پہلے سے تیار ہیں۔'
                : 'Open a clean, empty ATS-approved template with Header, Summary, Experience, Education, Certifications, Skills & Custom Categories ready to fill in.'}
            </p>
          </div>
          <button
            type="button"
            onClick={onStartBlank}
            className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-sm font-extrabold cursor-pointer w-fit"
          >
            {isRtl ? 'خالی ٹیمپلیٹ کھولیں' : 'Start Blank Resume'}
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* Card B: Import Existing Resume */}
        <div className="rounded-3xl bg-white border-2 border-indigo-200 hover:border-indigo-600 transition-all p-6 sm:p-8 flex flex-col justify-between gap-6 shadow-xs">
          <div className="space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-indigo-600 text-white flex items-center justify-center">
              <Upload className="w-6 h-6" />
            </div>
            <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900">
              {isRtl ? '1B. اپنا موجودہ ریزیومے امپورٹ کریں' : '1B. Import Your Existing Resume'}
            </h3>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              {isRtl
                ? 'PDF، Word (.docx)، یا Text پیسٹ کریں — ہمارا پارسر تمام کیٹیگریز (اور اضافی Custom ہیڈنگز بھی) خودکار بنا دیتا ہے۔'
                : 'Upload a .pdf, .docx (Word), or .txt file — or paste text. Any extra heading automatically becomes its own custom category.'}
            </p>
            <div className="flex flex-wrap gap-2 text-xs font-extrabold text-indigo-800">
              <span className="px-2.5 py-1 rounded-full bg-indigo-50 border border-indigo-200">PDF</span>
              <span className="px-2.5 py-1 rounded-full bg-indigo-50 border border-indigo-200">Word (.docx)</span>
              <span className="px-2.5 py-1 rounded-full bg-indigo-50 border border-indigo-200">Text / Paste</span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={onOpenImporter}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-extrabold cursor-pointer"
            >
              <Upload className="w-4 h-4" />
              {isRtl ? 'ریزیومے امپورٹ کریں' : 'Import PDF / DOCX / Text'}
            </button>

            <button
              type="button"
              onClick={handleCopyPrompt}
              className={`inline-flex items-center gap-1.5 px-4 py-3 rounded-xl border text-xs sm:text-sm font-bold cursor-pointer ${
                copiedPrompt
                  ? 'bg-emerald-600 border-emerald-600 text-white'
                  : 'bg-slate-50 border-slate-300 text-slate-800 hover:bg-slate-100'
              }`}
            >
              {copiedPrompt ? <Check className="w-4 h-4" /> : <ClipboardCopy className="w-4 h-4" />}
              {copiedPrompt
                ? isRtl ? 'پرامپٹ کاپی ہو گیا!' : 'Prompt Copied!'
                : isRtl ? 'AI ٹیمپلیٹ کاپی کریں' : 'Copy AI Template Prompt'}
            </button>

            <button
              type="button"
              onClick={() => setShowFormat((v) => !v)}
              className="px-3 py-2 text-xs font-bold text-indigo-700 hover:underline cursor-pointer"
            >
              {showFormat ? (isRtl ? 'فارمیٹ چھپائیں' : 'Hide Format') : isRtl ? 'فارمیٹ دیکھیں' : 'View Format'}
            </button>
          </div>
        </div>
      </div>

      {showFormat && (
        <div className="rounded-2xl bg-slate-900 text-slate-100 p-5 space-y-2">
          <div className="text-xs font-extrabold uppercase tracking-wider text-emerald-400">
            Follow this template with ChatGPT / Gemini / Claude for 100% zero-error parsing:
          </div>
          <pre dir="ltr" className="text-xs leading-relaxed overflow-x-auto whitespace-pre-wrap font-mono">
            {AI_STANDARD_RESUME_TEMPLATE}
          </pre>
        </div>
      )}

      {/* Secondary Row: Sample Market Presets */}
      <div className="rounded-2xl bg-white border border-slate-200 p-5 space-y-3">
        <div className="text-xs font-extrabold uppercase tracking-wider text-slate-600">
          {isRtl ? 'یا کسی ریڈی سیمپل ٹیمپلیٹ سے شروع کریں:' : 'Or start from a ready-made sample preset:'}
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
          {(Object.keys(MARKET_PRESET_LABELS) as MarketPresetId[]).map((id) => {
            const meta = MARKET_PRESET_LABELS[id];
            return (
              <button
                key={id}
                type="button"
                onClick={() => onPickPreset(id)}
                className="text-start p-3 rounded-xl border border-slate-200 bg-slate-50 hover:bg-blue-50 hover:border-blue-400 transition-all cursor-pointer"
              >
                <span className="inline-block px-2 py-0.5 rounded-full bg-slate-900 text-white text-[10px] font-bold mb-1">
                  {meta.badge}
                </span>
                <div className="text-sm font-extrabold text-slate-900">
                  {isRtl ? meta.ur : meta.en}
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export interface CoverLetterDraftState {
  include: boolean;
  roleId: CoverLetterRoleId;
  targetRole: string;
  companyName: string;
  hiringManager: string;
  recruiterEmail: string;
  subject: string;
  body: string;
  matchedKeywords: string[];
}

export const WizardStepCoverLetter: FC<{
  isRtl: boolean;
  cv: CvData;
  draft: CoverLetterDraftState;
  onChangeDraft: (next: CoverLetterDraftState) => void;
  onBack: () => void;
  onNext: () => void;
}> = ({ isRtl, cv, draft, onChangeDraft, onBack, onNext }) => {
  const [jdText, setJdText] = useState('');
  const [notice, setNotice] = useState<string | null>(null);

  const activeTemplate =
    COVER_LETTER_TEMPLATES.find((t) => t.id === draft.roleId) ?? COVER_LETTER_TEMPLATES[0];

  const regenerateWith = (patch: Partial<CoverLetterDraftState>) => {
    const merged = { ...draft, ...patch };
    const tpl =
      COVER_LETTER_TEMPLATES.find((t) => t.id === merged.roleId) ?? activeTemplate;
    const out = generateCoverLetter(cv, tpl, {
      targetRole: merged.targetRole,
      companyName: merged.companyName,
      hiringManager: merged.hiringManager,
      recruiterEmail: merged.recruiterEmail,
      matchedKeywords: merged.matchedKeywords,
    });
    onChangeDraft({ ...merged, include: true, subject: out.subject, body: out.body });
  };

  const handleExtract = () => {
    if (!jdText.trim()) return;
    const ext = extractJobContextFromText(jdText);
    regenerateWith({
      recruiterEmail: ext.recruiterEmail || draft.recruiterEmail,
      companyName: ext.companyName || draft.companyName,
      targetRole: ext.targetRole || draft.targetRole,
      matchedKeywords: ext.matchedKeywords,
    });
    setNotice(
      isRtl
        ? `${ext.matchedKeywords.length} کی ورڈز شامل کر دیے گئے!`
        : `Extracted ${ext.matchedKeywords.length} keyword(s)${ext.recruiterEmail ? ' + HR email' : ''} and updated your letter!`
    );
    window.setTimeout(() => setNotice(null), 2600);
  };

  return (
    <div className="print:hidden rounded-3xl bg-white border border-slate-200 p-5 sm:p-6 shadow-xs space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
        <div>
          <h3 className="text-xl font-extrabold text-slate-900">
            {isRtl ? 'Step 3: کور لیٹر شامل کریں (اختیاری)' : 'Step 3: Add a Matching Cover Letter (Optional)'}
          </h3>
          <p className="text-sm text-slate-600">
            {isRtl
              ? '10 رول ٹیمپلیٹس میں سے ایک چنیں، یا بغیر کور لیٹر کے آگے بڑھ جائیں۔'
              : 'Choose from 10 tailored role templates, or skip straight to downloading your Resume PDF.'}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => regenerateWith({ include: true })}
            className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold cursor-pointer border ${
              draft.include
                ? 'bg-emerald-600 border-emerald-600 text-white'
                : 'bg-white border-slate-300 text-slate-800'
            }`}
          >
            {isRtl ? 'جی ہاں، کور لیٹر بنائیں' : 'Yes, Add Cover Letter'}
          </button>
          <button
            type="button"
            onClick={() => {
              onChangeDraft({ ...draft, include: false });
              onNext();
            }}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs sm:text-sm font-bold cursor-pointer"
          >
            <SkipForward className="w-4 h-4" />
            {isRtl ? 'چھوڑ دیں (صرف ریزیومے)' : 'Skip — Resume Only'}
          </button>
        </div>
      </div>

      {notice && (
        <div className="rounded-xl bg-emerald-50 border border-emerald-200 px-4 py-2 text-sm font-bold text-emerald-900">
          {notice}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Left: 10 Templates + Job Inputs */}
        <div className="lg:col-span-5 space-y-4">
          <div className="space-y-1.5">
            <div className="text-xs font-extrabold uppercase tracking-wider text-slate-700">
              {isRtl ? '10 پروفیشنل رول ٹیمپلیٹس' : '10 Role-Based Templates'}
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-1.5 max-h-[280px] overflow-y-auto pe-1">
              {COVER_LETTER_TEMPLATES.map((tpl) => {
                const active = draft.roleId === tpl.id;
                return (
                  <button
                    key={tpl.id}
                    type="button"
                    onClick={() => regenerateWith({ roleId: tpl.id })}
                    className={`text-start px-3 py-2 rounded-xl border text-xs sm:text-sm font-bold flex items-center justify-between gap-2 cursor-pointer ${
                      active
                        ? 'bg-blue-50 border-blue-500 text-slate-900'
                        : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    <span className="truncate">{isRtl ? tpl.labelUr : tpl.labelEn}</span>
                    <span className="shrink-0 px-2 py-0.5 rounded-full bg-slate-900 text-white text-[10px]">
                      {tpl.badge}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="space-y-2 pt-2 border-t border-slate-100">
            <input
              type="text"
              value={draft.targetRole}
              onChange={(e) => onChangeDraft({ ...draft, targetRole: e.target.value })}
              placeholder="Target Role"
              className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm text-slate-900"
            />
            <input
              type="text"
              value={draft.companyName}
              onChange={(e) => onChangeDraft({ ...draft, companyName: e.target.value })}
              placeholder="Company Name"
              className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm text-slate-900"
            />
            <input
              type="text"
              value={draft.hiringManager}
              onChange={(e) => onChangeDraft({ ...draft, hiringManager: e.target.value })}
              placeholder="Hiring Manager (optional)"
              className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm text-slate-900"
            />
            <input
              type="email"
              value={draft.recruiterEmail}
              onChange={(e) => onChangeDraft({ ...draft, recruiterEmail: e.target.value })}
              placeholder="Recruiter / HR Email"
              className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm text-slate-900"
            />
            <button
              type="button"
              onClick={() => regenerateWith({})}
              className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs sm:text-sm font-bold cursor-pointer"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              {isRtl ? 'ریزیومے سے دوبارہ بنائیں' : 'Refresh Letter from Resume'}
            </button>
          </div>

          <div className="space-y-2 pt-2 border-t border-slate-100">
            <textarea
              rows={3}
              value={jdText}
              onChange={(e) => setJdText(e.target.value)}
              placeholder="Optional: Paste WhatsApp / LinkedIn job ad to auto-extract email & keywords..."
              className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 text-xs sm:text-sm text-slate-900"
            />
            <button
              type="button"
              disabled={!jdText.trim()}
              onClick={handleExtract}
              className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white text-xs sm:text-sm font-bold cursor-pointer"
            >
              <Wand2 className="w-3.5 h-3.5" />
              {isRtl ? 'ای میل اور کی ورڈز نکالیں' : 'Auto-Extract Email & Keywords'}
            </button>
          </div>
        </div>

        {/* Right: Editable Subject + Body */}
        <div className="lg:col-span-7 flex flex-col gap-3">
          <div>
            <label className="block text-xs font-extrabold uppercase tracking-wider text-slate-700 mb-1">
              {isRtl ? 'ای میل کا موضوع (Subject)' : 'Email Subject Line'}
            </label>
            <input
              type="text"
              value={draft.subject}
              onChange={(e) => onChangeDraft({ ...draft, include: true, subject: e.target.value })}
              className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm font-bold text-slate-900"
            />
          </div>
          <div className="flex-1 flex flex-col">
            <label className="block text-xs font-extrabold uppercase tracking-wider text-slate-700 mb-1">
              {isRtl ? 'کور لیٹر کا متن (لائیو ایڈیٹ ایبل)' : 'Cover Letter Body (Editable)'}
            </label>
            <textarea
              rows={15}
              value={draft.body}
              onChange={(e) => onChangeDraft({ ...draft, include: true, body: e.target.value })}
              className="flex-1 w-full rounded-2xl border border-slate-300 bg-slate-50 focus:bg-white p-4 text-sm text-slate-900 leading-relaxed"
            />
          </div>
        </div>
      </div>

      {/* Footer Nav */}
      <div className="flex items-center justify-between pt-4 border-t border-slate-100">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white border border-slate-300 text-slate-800 text-sm font-bold cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          {isRtl ? 'واپس' : 'Back to Edit'}
        </button>
        <button
          type="button"
          onClick={onNext}
          className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-sm font-extrabold cursor-pointer"
        >
          {isRtl ? 'اگلا مرحلہ: ڈاؤن لوڈ اور Gmail' : 'Next: Download & Gmail'}
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};

export const WizardStepDownload: FC<{
  isRtl: boolean;
  hasCoverLetter: boolean;
  recruiterEmail: string;
  subject: string;
  body: string;
  downloadingPdf: boolean;
  onDownloadResume: () => Promise<void> | void;
  onDownloadLetter: () => void;
  onDownloadBoth: () => Promise<void> | void;
  onMarkApplied: () => void;
  onBack: () => void;
  onNext: () => void;
}> = ({
  isRtl,
  hasCoverLetter,
  recruiterEmail,
  subject,
  body,
  downloadingPdf,
  onDownloadResume,
  onDownloadLetter,
  onDownloadBoth,
  onMarkApplied,
  onBack,
  onNext,
}) => {
  const [copied, setCopied] = useState(false);

  const handleOpenGmail = () => {
    const url = buildGmailComposeUrl(recruiterEmail, subject, body);
    window.open(url, '_blank', 'noopener,noreferrer');
    onMarkApplied();
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(`Subject: ${subject}\n\n${body}`);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore
    }
  };

  return (
    <div className="print:hidden rounded-3xl bg-white border border-slate-200 p-6 sm:p-8 shadow-xs space-y-6">
      <div className="space-y-1">
        <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-extrabold uppercase tracking-wider">
          <Sparkles className="w-3.5 h-3.5" />
          {isRtl ? 'تیار! ڈاؤن لوڈ کریں اور بھیجیں' : 'Ready! Download & Send'}
        </div>
        <h3 className="text-2xl font-extrabold text-slate-900">
          {isRtl ? 'Step 4: PDF ڈاؤن لوڈ اور 1-کلک Gmail' : 'Step 4: Download PDFs & Open Gmail'}
        </h3>
        <p className="text-sm sm:text-base text-slate-600">
          {isRtl
            ? 'ایک کلک میں دونوں PDFs محفوظ کریں یا صرف ایک، اور پری-فلڈ Gmail کھول کر PDF ڈریگ کریں۔'
            : 'Download both PDFs in one click (or individually), then open Gmail pre-filled — drop the PDF and hit Send.'}
        </p>
      </div>

      {/* Primary Download Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <button
          type="button"
          disabled={downloadingPdf}
          onClick={onDownloadBoth}
          className="rounded-2xl bg-slate-900 hover:bg-slate-800 disabled:opacity-60 text-white p-6 text-start space-y-2 cursor-pointer shadow-sm"
        >
          <FileDown className="w-7 h-7 text-emerald-400" />
          <div className="text-base font-extrabold">
            {isRtl ? 'دونوں ڈاؤن لوڈ کریں' : 'Download Both PDFs'}
          </div>
          <div className="text-xs text-slate-300">
            {hasCoverLetter ? 'Resume PDF + Cover Letter PDF' : 'Downloads Resume PDF'}
          </div>
        </button>

        <button
          type="button"
          disabled={downloadingPdf}
          onClick={onDownloadResume}
          className="rounded-2xl bg-slate-50 hover:bg-blue-50 border-2 border-slate-200 hover:border-blue-500 text-slate-900 p-6 text-start space-y-2 cursor-pointer"
        >
          <FileDown className="w-7 h-7 text-blue-600" />
          <div className="text-base font-extrabold">
            {isRtl ? 'صرف Resume PDF' : 'Resume PDF Only'}
          </div>
          <div className="text-xs text-slate-600">Clean, selectable ATS text</div>
        </button>

        <button
          type="button"
          onClick={onDownloadLetter}
          className="rounded-2xl bg-slate-50 hover:bg-indigo-50 border-2 border-slate-200 hover:border-indigo-500 text-slate-900 p-6 text-start space-y-2 cursor-pointer"
        >
          <FileDown className="w-7 h-7 text-indigo-600" />
          <div className="text-base font-extrabold">
            {isRtl ? 'صرف Cover Letter PDF' : 'Cover Letter PDF Only'}
          </div>
          <div className="text-xs text-slate-600">Matching clean layout</div>
        </button>
      </div>

      {/* Gmail Launch Strip */}
      <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="text-sm font-extrabold text-emerald-950">
            {isRtl ? '1-کلک میں Gmail کھولیں' : 'Open Pre-Filled Gmail Application'}
          </div>
          <div className="text-xs sm:text-sm text-emerald-900/80">
            To: <strong>{recruiterEmail || '(add in Gmail)'}</strong> • Subject &amp; full Cover Letter auto-filled.
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-white border border-emerald-300 text-emerald-900 text-xs sm:text-sm font-bold cursor-pointer"
          >
            {copied ? <Check className="w-4 h-4" /> : <ClipboardCopy className="w-4 h-4" />}
            {copied ? 'Copied!' : 'Copy Letter'}
          </button>
          <a
            href={buildMailtoUrl(recruiterEmail, subject, body)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-white border border-emerald-300 text-emerald-900 text-xs sm:text-sm font-bold"
          >
            <Mail className="w-4 h-4" />
            Mail App
          </a>
          <button
            type="button"
            onClick={handleOpenGmail}
            className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-extrabold cursor-pointer shadow-xs"
          >
            <Send className="w-4 h-4" />
            {isRtl ? 'Gmail کھولیں' : 'Open Gmail'}
          </button>
        </div>
      </div>

      {/* Footer Nav */}
      <div className="flex items-center justify-between pt-4 border-t border-slate-100">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white border border-slate-300 text-slate-800 text-sm font-bold cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          {isRtl ? 'واپس' : 'Back'}
        </button>
        <button
          type="button"
          onClick={onNext}
          className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-sm font-extrabold cursor-pointer"
        >
          {isRtl ? 'اگلا مرحلہ: فولڈر میں محفوظ کریں' : 'Next: Save & Organize in Folder'}
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
