import { useMemo, useRef, useState, type ChangeEvent, type FC } from 'react';
import { createPortal } from 'react-dom';
import {
  Check,
  CheckCircle2,
  ClipboardCopy,
  FileText,
  Sparkles,
  Upload,
  Wand2,
  X,
} from 'lucide-react';
import { AI_STANDARD_RESUME_TEMPLATE } from '../data/coverLetterTemplates';
import type { ResumeFolder } from '../data/resumeVaultStore';
import type { CvData } from '../data/cvBuilderPresets';
import {
  extractTextFromDocx,
  extractTextFromPdf,
  parseRawResumeToCvData,
} from '../utils/parseResumeText';

interface ResumeSmartImporterProps {
  isRtl: boolean;
  folders: ResumeFolder[];
  defaultFolderId: string;
  onClose: () => void;
  onImport: (payload: {
    name: string;
    folderId: string;
    data: CvData;
    openCoverLetterAfter: boolean;
  }) => void;
}

export const ResumeSmartImporter: FC<ResumeSmartImporterProps> = ({
  isRtl,
  folders,
  defaultFolderId,
  onClose,
  onImport,
}) => {
  const [rawText, setRawText] = useState('');
  const [resumeName, setResumeName] = useState('Converted SAP PM Resume');
  const [folderId, setFolderId] = useState(defaultFolderId || folders[0]?.id || '');
  const [busy, setBusy] = useState(false);
  const [fileError, setFileError] = useState<string | null>(null);
  const [loadedFileLabel, setLoadedFileLabel] = useState<string | null>(null);
  const [copiedPrompt, setCopiedPrompt] = useState(false);
  const [autoOpenCoverLetter, setAutoOpenCoverLetter] = useState(true);
  const fileRef = useRef<HTMLInputElement | null>(null);

  const handleCopyAiPrompt = async () => {
    try {
      await navigator.clipboard.writeText(AI_STANDARD_RESUME_TEMPLATE);
      setCopiedPrompt(true);
      window.setTimeout(() => setCopiedPrompt(false), 2200);
    } catch {
      setFileError('Could not copy AI format prompt to clipboard.');
    }
  };

  const parsed = useMemo(() => {
    if (rawText.trim().length < 20) return null;
    return parseRawResumeToCvData(rawText);
  }, [rawText]);

  const handleFile = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setBusy(true);
    setFileError(null);
    setLoadedFileLabel(null);
    try {
      const lower = file.name.toLowerCase();
      let extracted = '';
      if (lower.endsWith('.docx')) {
        extracted = await extractTextFromDocx(file);
      } else if (lower.endsWith('.pdf')) {
        extracted = await extractTextFromPdf(file);
      } else if (lower.endsWith('.txt') || lower.endsWith('.md')) {
        extracted = await file.text();
      } else {
        throw new Error('Please upload a .docx (Word), .pdf, .txt, or .md file.');
      }
      setRawText(extracted);
      setLoadedFileLabel(file.name);
      const baseTitle = file.name.replace(/\.(docx|pdf|txt|md)$/i, '').replace(/[_-]+/g, ' ').trim();
      if (baseTitle) setResumeName(baseTitle);
    } catch (err) {
      setFileError(
        err instanceof Error
          ? err.message
          : 'Could not read this file. Try pasting the text directly below.'
      );
    } finally {
      setBusy(false);
      e.target.value = '';
    }
  };

  const handleConvert = () => {
    if (!parsed) return;
    onImport({
      name: resumeName.trim() || parsed.data.fullName || 'Converted Resume',
      folderId: folderId || folders[0]?.id || '',
      data: parsed.data,
      openCoverLetterAfter: autoOpenCoverLetter,
    });
    onClose();
  };

  const content = (
    <div
      className="fixed inset-0 z-[9999] bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Convert Resume to Official ATS Format"
    >
      <div className="bg-white rounded-3xl border border-slate-200 shadow-2xl w-full max-w-3xl max-h-[90vh] flex flex-col overflow-hidden">
        {/* Header */}
        <div className="px-6 py-4 bg-slate-50 border-b border-slate-200 flex items-start justify-between gap-3 shrink-0">
          <div className="space-y-0.5">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-indigo-50 border border-indigo-200 text-indigo-700 text-[11px] font-extrabold uppercase tracking-wider">
              <Wand2 className="w-3.5 h-3.5" />
              {isRtl ? '1-کلک سمارٹ کنورٹر' : '1-Click Smart Resume Converter'}
            </div>
            <h3 className="text-lg sm:text-xl font-extrabold text-slate-900">
              {isRtl
                ? 'کوئی بھی Word (.docx)، PDF یا ٹیکسٹ ریزیومے کنورٹ کریں'
                : 'Convert Any Word (.docx), PDF, or Text Resume'}
            </h3>
            <p className="text-xs sm:text-sm text-slate-600">
              {isRtl
                ? 'یہ سسٹم 100% لوکل کام کرتا ہے اور تمام کیٹیگریز (Experience، Education، Certs اور اضافی کسٹم کیٹیگریز) خود بنا دیتا ہے۔'
                : 'Runs 100% locally on your device — auto-extracts Roles, Education, Certifications, Skills & creates Custom Categories automatically.'}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close importer"
            className="p-1.5 rounded-xl bg-white border border-slate-200 hover:bg-slate-100 text-slate-700 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {/* File Upload Strip */}
          <div className="flex flex-wrap items-center gap-3">
            <input
              ref={fileRef}
              type="file"
              accept=".docx,.pdf,.txt,.md"
              onChange={handleFile}
              className="hidden"
            />
            <button
              type="button"
              disabled={busy}
              onClick={() => fileRef.current?.click()}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#0070F2] hover:bg-blue-700 disabled:opacity-60 text-white text-sm font-extrabold cursor-pointer shadow-xs"
            >
              <Upload className="w-4 h-4" />
              {busy
                ? isRtl ? 'فائل پڑھی جا رہی ہے...' : 'Reading file...'
                : isRtl ? 'Word (.docx) / PDF / TXT اپ لوڈ کریں' : 'Upload .docx, .pdf, or .txt'}
            </button>

            <button
              type="button"
              onClick={handleCopyAiPrompt}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl border text-xs sm:text-sm font-bold cursor-pointer ${
                copiedPrompt
                  ? 'bg-emerald-600 border-emerald-600 text-white'
                  : 'bg-slate-50 border-slate-300 text-slate-800 hover:bg-slate-100'
              }`}
            >
              {copiedPrompt ? <Check className="w-4 h-4" /> : <ClipboardCopy className="w-4 h-4" />}
              {copiedPrompt
                ? isRtl ? 'فارمیٹ کاپی ہو گیا!' : 'AI Prompt Copied!'
                : isRtl ? 'AI فارمیٹ پرامپٹ کاپی کریں' : 'Copy AI Format Prompt'}
            </button>

            {loadedFileLabel && (
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold">
                <FileText className="w-3.5 h-3.5" />
                {loadedFileLabel}
              </span>
            )}
          </div>

          {fileError && (
            <div className="rounded-xl bg-rose-50 border border-rose-200 px-4 py-2.5 text-sm font-semibold text-rose-800">
              {fileError}
            </div>
          )}

          {/* Save Destination */}
          <div className="grid sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-extrabold uppercase tracking-wider text-slate-700 mb-1">
                {isRtl ? 'نئے ریزیومے کا نام' : 'Resume Name in Vault'}
              </label>
              <input
                type="text"
                value={resumeName}
                onChange={(e) => setResumeName(e.target.value)}
                className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm text-slate-900"
              />
            </div>
            <div>
              <label className="block text-xs font-extrabold uppercase tracking-wider text-slate-700 mb-1">
                {isRtl ? 'محفوظ کرنے کا فولڈر' : 'Target Folder'}
              </label>
              <select
                value={folderId}
                onChange={(e) => setFolderId(e.target.value)}
                className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm font-bold text-slate-900"
              >
                {folders.map((f) => (
                  <option key={f.id} value={f.id}>
                    {f.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Paste Raw Text Area */}
          <div>
            <label className="block text-xs font-extrabold uppercase tracking-wider text-slate-700 mb-1">
              {isRtl
                ? 'یا اپنا پورا ریزیومے ٹیکسٹ یہاں پیسٹ کریں:'
                : 'Or paste your full resume text here:'}
            </label>
            <textarea
              rows={8}
              value={rawText}
              onChange={(e) => setRawText(e.target.value)}
              placeholder={
                'Candidate Name\nSAP Project Manager\ncandidate@example.com | +00 000 0000\n\nEXECUTIVE SUMMARY\n...\n\nEXPERIENCE\nSAP PM | Company Name | 2022 – Present\n• Led S/4HANA rollout...\n\nEDUCATION\nMBA — Business School | 2018\n\nLANGUAGES\n• English (Fluent)\n• Urdu (Native)'
              }
              className="w-full rounded-xl border border-slate-300 bg-slate-50 focus:bg-white px-3.5 py-2.5 text-sm text-slate-900 font-mono leading-relaxed"
            />
          </div>

          {/* Live Detection Preview */}
          {parsed && (
            <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-4 space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-emerald-800">
                  <CheckCircle2 className="w-4 h-4" />
                  {parsed.mode === 'exact-template'
                    ? isRtl
                      ? 'اسٹینڈرڈ ٹیمپلیٹ پکڑا گیا — 100% درست پارسنگ!'
                      : 'Exact Standard Template Detected — 100% Accurate!'
                    : isRtl
                      ? 'خودکار تشخیص مکمل!'
                      : 'Ready to Convert — Auto-Detected:'}
                </div>
                {parsed.mode === 'smart-auto' && (
                  <span className="text-[11px] font-bold text-amber-800 bg-amber-100 border border-amber-200 px-2 py-0.5 rounded-full">
                    {isRtl ? 'بہترین نتیجے کے لیے AI فارمیٹ پرامپٹ استعمال کریں' : 'Tip: Use AI Format Prompt for 100% exact mapping'}
                  </span>
                )}
              </div>
              <div className="flex flex-wrap gap-2 text-xs font-bold text-slate-900">
                <span className="px-2.5 py-1 rounded-lg bg-white border border-emerald-200">
                  Name: {parsed.data.fullName}
                </span>
                <span className="px-2.5 py-1 rounded-lg bg-white border border-emerald-200">
                  {parsed.stats.experiences} Experience Role(s)
                </span>
                <span className="px-2.5 py-1 rounded-lg bg-white border border-emerald-200">
                  {parsed.stats.education} Education
                </span>
                <span className="px-2.5 py-1 rounded-lg bg-white border border-emerald-200">
                  {parsed.stats.certifications} Certification(s)
                </span>
                <span className="px-2.5 py-1 rounded-lg bg-indigo-100 border border-indigo-200 text-indigo-900">
                  {parsed.stats.customCategories} Auto-Created Custom Category(ies)
                </span>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-slate-200 bg-slate-50 flex flex-wrap items-center justify-between gap-3 shrink-0">
          <label className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-slate-800 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={autoOpenCoverLetter}
              onChange={(e) => setAutoOpenCoverLetter(e.target.checked)}
              className="w-4 h-4 accent-emerald-600 rounded"
            />
            {isRtl
              ? 'کنورٹ کے فوراً بعد Cover Letter & Gmail کھولیں'
              : 'Auto-open Cover Letter & Gmail after converting'}
          </label>
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl bg-white border border-slate-300 text-slate-800 text-sm font-bold cursor-pointer"
            >
              {isRtl ? 'منسوخ' : 'Cancel'}
            </button>
            <button
              type="button"
              disabled={!parsed}
              onClick={handleConvert}
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 text-white text-sm font-extrabold cursor-pointer shadow-xs"
            >
              <Sparkles className="w-4 h-4" />
              {isRtl ? 'ATS فارمیٹ میں کنورٹ کریں' : 'Convert & Open in Builder'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  return typeof document !== 'undefined' ? createPortal(content, document.body) : content;
};
