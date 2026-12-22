import { useEffect, useMemo, useState, type FC } from 'react';
import { createPortal } from 'react-dom';
import { jsPDF } from 'jspdf';
import {
  Check,
  ClipboardCopy,
  FileDown,
  Mail,
  RefreshCw,
  Send,
  Sparkles,
  Wand2,
  X,
} from 'lucide-react';
import type { CvData } from '../data/cvBuilderPresets';
import type { SavedCoverLetter } from '../data/resumeVaultStore';
import {
  COVER_LETTER_TEMPLATES,
  buildGmailComposeUrl,
  buildMailtoUrl,
  extractJobContextFromText,
  generateCoverLetter,
  type CoverLetterRoleId,
} from '../data/coverLetterTemplates';

interface CoverLetterStudioProps {
  isRtl: boolean;
  cv: CvData;
  pageSize: 'A4' | 'Letter';
  initialCompany?: string;
  initialRole?: string;
  savedCoverLetter?: SavedCoverLetter;
  onSaveCoverLetter?: (cl: SavedCoverLetter, markApplied?: boolean) => void;
  onDownloadResumePdf: () => Promise<void> | void;
  onClose: () => void;
}

export const CoverLetterStudio: FC<CoverLetterStudioProps> = ({
  isRtl,
  cv,
  pageSize,
  initialCompany,
  initialRole,
  savedCoverLetter,
  onSaveCoverLetter,
  onDownloadResumePdf,
  onClose,
}) => {
  const initialRoleId = (COVER_LETTER_TEMPLATES.some((t) => t.id === savedCoverLetter?.roleId)
    ? savedCoverLetter?.roleId
    : 'sap-pm') as CoverLetterRoleId;

  const [roleId, setRoleId] = useState<CoverLetterRoleId>(initialRoleId);
  const [targetRole, setTargetRole] = useState(
    initialRole || cv.targetTitle || 'SAP Project Manager'
  );
  const [companyName, setCompanyName] = useState(
    savedCoverLetter?.companyName || initialCompany || ''
  );
  const [hiringManager, setHiringManager] = useState(savedCoverLetter?.hiringManager || '');
  const [recruiterEmail, setRecruiterEmail] = useState(savedCoverLetter?.recruiterEmail || '');
  const [jdText, setJdText] = useState('');
  const [matchedKeywords, setMatchedKeywords] = useState<string[]>(
    savedCoverLetter?.matchedKeywords ?? []
  );
  const [subject, setSubject] = useState(savedCoverLetter?.subject || '');
  const [body, setBody] = useState(savedCoverLetter?.body || '');
  const [copied, setCopied] = useState(false);
  const [gmailNotice, setGmailNotice] = useState<string | null>(null);
  const [hasLoadedSaved, setHasLoadedSaved] = useState(Boolean(savedCoverLetter?.body));

  const activeTemplate = useMemo(
    () => COVER_LETTER_TEMPLATES.find((t) => t.id === roleId) ?? COVER_LETTER_TEMPLATES[0],
    [roleId]
  );

  const regenerate = () => {
    const out = generateCoverLetter(cv, activeTemplate, {
      targetRole,
      companyName,
      hiringManager,
      recruiterEmail,
      matchedKeywords,
    });
    setSubject(out.subject);
    setBody(out.body);
  };

  // Initial & template-change auto generation (respecting saved draft on first open)
  useEffect(() => {
    if (hasLoadedSaved) {
      setHasLoadedSaved(false);
      return;
    }
    regenerate();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [roleId]);

  // Auto-save Cover Letter fields into active Vault record
  useEffect(() => {
    if (!onSaveCoverLetter || (!subject && !body)) return;
    onSaveCoverLetter({
      roleId,
      companyName,
      hiringManager,
      recruiterEmail,
      subject,
      body,
      matchedKeywords,
      updatedAt: new Date().toISOString(),
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [roleId, companyName, hiringManager, recruiterEmail, subject, body, matchedKeywords]);

  const handleExtractJd = () => {
    if (!jdText.trim()) return;
    const extracted = extractJobContextFromText(jdText);
    const nextEmail = extracted.recruiterEmail || recruiterEmail;
    const nextCompany = extracted.companyName || companyName;
    const nextRole = extracted.targetRole || targetRole;
    const nextKeywords = extracted.matchedKeywords;

    setRecruiterEmail(nextEmail);
    setCompanyName(nextCompany);
    setTargetRole(nextRole);
    setMatchedKeywords(nextKeywords);

    const out = generateCoverLetter(cv, activeTemplate, {
      targetRole: nextRole,
      companyName: nextCompany,
      hiringManager,
      recruiterEmail: nextEmail,
      matchedKeywords: nextKeywords,
    });
    setSubject(out.subject);
    setBody(out.body);
    setGmailNotice(
      isRtl
        ? `${nextKeywords.length} کی ورڈز اور جاب کی تفصیلات خودکار شامل کر دی گئیں!`
        : `Extracted ${nextKeywords.length} keyword(s)${extracted.recruiterEmail ? ' + HR email' : ''} and updated letter!`
    );
    window.setTimeout(() => setGmailNotice(null), 3000);
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(`Subject: ${subject}\n\n${body}`);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setGmailNotice(isRtl ? 'کاپی ناکام رہی۔' : 'Could not access clipboard.');
    }
  };

  const handleDownloadLetterPdf = () => {
    const doc = new jsPDF({
      orientation: 'portrait',
      unit: 'pt',
      format: pageSize === 'A4' ? 'a4' : 'letter',
    });
    const margin = 52;
    const maxWidth = doc.internal.pageSize.getWidth() - margin * 2;
    let y = 56;

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(16);
    doc.setTextColor(15, 23, 42);
    doc.text(cv.fullName || 'Candidate Name', margin, y);
    y += 18;

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9.5);
    doc.setTextColor(71, 85, 105);
    const contact = [cv.locationVisa, cv.email, cv.phone, cv.linkedin].filter(Boolean).join(' | ');
    const contactLines = doc.splitTextToSize(contact, maxWidth) as string[];
    for (const line of contactLines) {
      doc.text(line, margin, y);
      y += 13;
    }

    y += 6;
    doc.setDrawColor(0, 112, 242);
    doc.setLineWidth(1.2);
    doc.line(margin, y, doc.internal.pageSize.getWidth() - margin, y);
    y += 24;

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10.5);
    doc.setTextColor(15, 23, 42);
    const subjLines = doc.splitTextToSize(`Subject: ${subject}`, maxWidth) as string[];
    for (const line of subjLines) {
      doc.text(line, margin, y);
      y += 15;
    }
    y += 10;

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(10.5);
    doc.setTextColor(30, 41, 59);
    const bodyLines = doc.splitTextToSize(body, maxWidth) as string[];
    const pageH = doc.internal.pageSize.getHeight();
    for (const line of bodyLines) {
      if (y > pageH - margin) {
        doc.addPage();
        y = 56;
      }
      doc.text(line, margin, y);
      y += 15;
    }

    const safeName = (cv.fullName || 'Candidate').replace(/[^a-zA-Z0-9]+/g, '_');
    const safeComp = (companyName || 'Application').replace(/[^a-zA-Z0-9]+/g, '_');
    doc.save(`Cover_Letter_${safeName}_${safeComp}.pdf`);
  };

  const handleOpenGmail = () => {
    const url = buildGmailComposeUrl(recruiterEmail, subject, body);
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const handlePdfAndGmail = async () => {
    await onDownloadResumePdf();
    handleOpenGmail();
    if (onSaveCoverLetter) {
      onSaveCoverLetter(
        {
          roleId,
          companyName,
          hiringManager,
          recruiterEmail,
          subject,
          body,
          matchedKeywords,
          updatedAt: new Date().toISOString(),
        },
        true
      );
    }
    setGmailNotice(
      isRtl
        ? 'Resume PDF ڈاؤن لوڈ ہو گئی، Gmail کھل گیا اور والٹ اسٹیٹس Applied ہو گیا!'
        : 'Resume PDF downloaded, Gmail opened & Vault status marked as Applied!'
    );
  };

  const content = (
    <div
      className="fixed inset-0 z-[9999] bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-3 sm:p-5"
      role="dialog"
      aria-modal="true"
      aria-label="Auto Cover Letter & Gmail Studio"
    >
      <div className="bg-white rounded-3xl border border-slate-200 shadow-2xl w-full max-w-5xl max-h-[92vh] flex flex-col overflow-hidden">
        {/* Header */}
        <div className="px-6 py-4 bg-slate-50 border-b border-slate-200 flex items-start justify-between gap-3 shrink-0">
          <div className="space-y-0.5">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-[11px] font-extrabold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5" />
              {isRtl ? '100% مفت • آٹو کور لیٹر + Gmail' : '100% Free • Auto Cover Letter + Gmail'}
            </div>
            <h3 className="text-lg sm:text-xl font-extrabold text-slate-900">
              {isRtl ? 'کور لیٹر اسٹوڈیو اور 1-کلک Gmail' : 'Role-Based Cover Letter & 1-Click Gmail'}
            </h3>
            <p className="text-xs sm:text-sm text-slate-600">
              {isRtl
                ? 'رول چنیں یا جاب پوسٹ پیسٹ کریں — کور لیٹر خود بنے گا اور ایک کلک میں Gmail تیار ہو جائے گا۔'
                : 'Pick a role template or paste a WhatsApp/LinkedIn job post — auto-generates your tailored letter and opens Gmail pre-filled.'}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close cover letter studio"
            className="p-1.5 rounded-xl bg-white border border-slate-200 hover:bg-slate-100 text-slate-700 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Left Controls */}
          <div className="lg:col-span-5 space-y-4">
            {/* Role Template Pills */}
            <div className="space-y-2">
              <div className="text-xs font-extrabold uppercase tracking-wider text-slate-700">
                {isRtl ? '1. رول ٹیمپلیٹ چنیں' : '1. Choose Role Template'}
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-1.5">
                {COVER_LETTER_TEMPLATES.map((tpl) => {
                  const active = tpl.id === roleId;
                  return (
                    <button
                      key={tpl.id}
                      type="button"
                      onClick={() => setRoleId(tpl.id)}
                      className={`text-start px-3 py-2 rounded-xl border text-xs sm:text-sm font-bold flex items-center justify-between gap-2 cursor-pointer transition-colors ${
                        active
                          ? 'bg-blue-50 border-[#0070F2] text-slate-900'
                          : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      <span className="truncate">{isRtl ? tpl.labelUr : tpl.labelEn}</span>
                      <span className="shrink-0 px-2 py-0.5 rounded-full bg-slate-900 text-white text-[10px] font-bold">
                        {tpl.badge}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Job Details */}
            <div className="space-y-2.5 pt-2 border-t border-slate-100">
              <div className="text-xs font-extrabold uppercase tracking-wider text-slate-700">
                {isRtl ? '2. جاب اور HR کی تفصیلات' : '2. Job & Recruiter Details'}
              </div>
              <input
                type="text"
                value={targetRole}
                onChange={(e) => setTargetRole(e.target.value)}
                placeholder="Target Role (e.g., SAP S/4HANA PM)"
                className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm text-slate-900"
              />
              <input
                type="text"
                value={companyName}
                onChange={(e) => setCompanyName(e.target.value)}
                placeholder="Company Name (e.g., Siemens)"
                className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm text-slate-900"
              />
              <input
                type="text"
                value={hiringManager}
                onChange={(e) => setHiringManager(e.target.value)}
                placeholder="Hiring Manager Name (optional)"
                className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm text-slate-900"
              />
              <input
                type="email"
                value={recruiterEmail}
                onChange={(e) => setRecruiterEmail(e.target.value)}
                placeholder="Recruiter Email (e.g., hr@company.com)"
                className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm text-slate-900"
              />
              <button
                type="button"
                onClick={regenerate}
                className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs sm:text-sm font-bold cursor-pointer"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                {isRtl ? 'دوبارہ کور لیٹر بنائیں' : 'Refresh Letter from Resume'}
              </button>
            </div>

            {/* Quick JD / WhatsApp Paste Extractor */}
            <div className="space-y-2 pt-2 border-t border-slate-100">
              <div className="text-xs font-extrabold uppercase tracking-wider text-slate-700">
                {isRtl
                  ? '3. اختیاری: WhatsApp / LinkedIn جاب پوسٹ پیسٹ کریں'
                  : '3. Optional: Paste Job Post / WhatsApp Ad'}
              </div>
              <textarea
                rows={4}
                value={jdText}
                onChange={(e) => setJdText(e.target.value)}
                placeholder="Paste any job ad here — extracts recruiter email, company, role & SAP keywords locally..."
                className="w-full rounded-xl border border-slate-300 bg-slate-50 focus:bg-white px-3 py-2 text-xs sm:text-sm text-slate-900"
              />
              <button
                type="button"
                onClick={handleExtractJd}
                disabled={!jdText.trim()}
                className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white text-xs sm:text-sm font-bold cursor-pointer"
              >
                <Wand2 className="w-3.5 h-3.5" />
                {isRtl ? 'کی ورڈز اور ای میل نکال کر اپ ڈیٹ کریں' : 'Auto-Extract Email & Keywords'}
              </button>
              {matchedKeywords.length > 0 && (
                <div className="flex flex-wrap gap-1 pt-1">
                  {matchedKeywords.map((kw) => (
                    <span
                      key={kw}
                      className="px-2 py-0.5 rounded-full bg-indigo-50 border border-indigo-200 text-indigo-800 text-[11px] font-bold"
                    >
                      {kw}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Right Live Editable Email & Cover Letter */}
          <div className="lg:col-span-7 flex flex-col gap-3">
            {gmailNotice && (
              <div className="rounded-xl bg-emerald-50 border border-emerald-200 px-4 py-2.5 text-xs sm:text-sm font-bold text-emerald-900">
                {gmailNotice}
              </div>
            )}

            <div>
              <label className="block text-xs font-extrabold uppercase tracking-wider text-slate-700 mb-1">
                {isRtl ? 'ای میل کا موضوع (Subject Line)' : 'Email Subject Line'}
              </label>
              <input
                type="text"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-bold text-slate-900"
              />
            </div>

            <div className="flex-1 flex flex-col">
              <label className="block text-xs font-extrabold uppercase tracking-wider text-slate-700 mb-1">
                {isRtl ? 'کور لیٹر / ای میل متن (لائیو ایڈیٹ ایبل)' : 'Cover Letter / Email Body (Editable)'}
              </label>
              <textarea
                rows={15}
                value={body}
                onChange={(e) => setBody(e.target.value)}
                className="flex-1 w-full rounded-2xl border border-slate-300 bg-slate-50 focus:bg-white p-4 text-sm text-slate-900 leading-relaxed"
              />
            </div>

            <div className="rounded-xl bg-amber-50 border border-amber-200 px-3.5 py-2 text-xs font-semibold text-amber-900">
              {isRtl
                ? 'نوٹ: براؤزر سیکیورٹی کی وجہ سے PDF خود بخود Gmail میں Attach نہیں ہوتی — نیچے سبز بٹن دبائیں، PDF ڈاؤن لوڈ ہو کر Gmail کھل جائے گا، بس PDF ڈریگ کر کے Send کریں!'
                : 'Quick tip: Browsers cannot auto-attach local files into Gmail for security. Click the green button below to download your ATS Resume PDF and open Gmail pre-filled — then drop the PDF and hit Send.'}
            </div>
          </div>
        </div>

        {/* Footer Action Bar */}
        <div className="px-5 sm:px-6 py-4 border-t border-slate-200 bg-slate-50 flex flex-wrap items-center justify-between gap-2.5 shrink-0">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleCopy}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border text-xs sm:text-sm font-bold cursor-pointer ${
                copied
                  ? 'bg-emerald-600 border-emerald-600 text-white'
                  : 'bg-white border-slate-300 text-slate-800 hover:bg-slate-100'
              }`}
            >
              {copied ? <Check className="w-4 h-4" /> : <ClipboardCopy className="w-4 h-4" />}
              {copied ? 'Copied!' : isRtl ? 'کاپی کریں' : 'Copy Text'}
            </button>

            <button
              type="button"
              onClick={handleDownloadLetterPdf}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white border border-slate-300 hover:bg-slate-100 text-slate-800 text-xs sm:text-sm font-bold cursor-pointer"
            >
              <FileDown className="w-4 h-4" />
              {isRtl ? 'کور لیٹر PDF' : 'Letter PDF'}
            </button>

            <a
              href={buildMailtoUrl(recruiterEmail, subject, body)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white border border-slate-300 hover:bg-slate-100 text-slate-800 text-xs sm:text-sm font-bold"
            >
              <Mail className="w-4 h-4" />
              {isRtl ? 'Mail App' : 'Default Mail'}
            </a>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleOpenGmail}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#0070F2] hover:bg-blue-700 text-white text-xs sm:text-sm font-extrabold cursor-pointer shadow-xs"
            >
              <Mail className="w-4 h-4" />
              {isRtl ? 'صرف Gmail کھولیں' : 'Open Gmail Only'}
            </button>
            <button
              type="button"
              onClick={handlePdfAndGmail}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-extrabold cursor-pointer shadow-xs"
            >
              <Send className="w-4 h-4" />
              {isRtl ? 'PDF ڈاؤن لوڈ + Gmail کھولیں' : 'Download PDF & Open Gmail'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  return typeof document !== 'undefined' ? createPortal(content, document.body) : content;
};
