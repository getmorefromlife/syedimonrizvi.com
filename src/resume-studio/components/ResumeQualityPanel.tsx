import { useMemo, useRef, useState, type ChangeEvent, type FC } from 'react';
import { Camera, CheckCircle2, FileCheck2, Search, Trash2, AlertTriangle } from 'lucide-react';
import type { ResumeStyleConfig } from '../data/resumeStyles';
import { PhotoCropModal } from './PhotoCropModal';

const SAP_TRACKED_KEYWORDS = [
  'SAP Activate',
  'S/4HANA',
  'RISE with SAP',
  'GROW with SAP',
  'Cloud ALM',
  'Clean Core',
  'Fit-to-Standard',
  'WRICEF',
  'Q-Gate',
  'ACDOCA',
  'FI/CO',
  'SD',
  'MM',
  'EWM',
  'TM',
  'BTP',
  'OData',
  'Integration Suite',
  'Signavio',
  'LeanIX',
  'WalkMe',
  'Tricentis',
  'Migration Cockpit',
  'Cutover',
  'Hypercare',
  'Retrofit',
  'GRC',
  'SoD',
  'RACI',
  'RAID',
  'SteerCo',
  'UAT',
  'SIT',
  'PMP',
  'C_ACT',
  'Joule',
];

interface ResumeQualityPanelProps {
  isRtl: boolean;
  resumeText: string;
  pages: number;
  fillPct: number;
  styleConfig: ResumeStyleConfig;
  onChangeStyle: (next: ResumeStyleConfig) => void;
}

export const ResumeQualityPanel: FC<ResumeQualityPanelProps> = ({
  isRtl,
  resumeText,
  pages,
  fillPct,
  styleConfig,
  onChangeStyle,
}) => {
  const [jdText, setJdText] = useState('');
  const [showChecker, setShowChecker] = useState(false);
  const [pendingPhotoSrc, setPendingPhotoSrc] = useState<string | null>(null);
  const photoInputRef = useRef<HTMLInputElement | null>(null);

  const keywordResult = useMemo(() => {
    const resumeLower = resumeText.toLowerCase();
    const sourceText = jdText.trim().toLowerCase();
    const relevant = sourceText
      ? SAP_TRACKED_KEYWORDS.filter((kw) => sourceText.includes(kw.toLowerCase()))
      : SAP_TRACKED_KEYWORDS.slice(0, 14);

    const matched = relevant.filter((kw) => resumeLower.includes(kw.toLowerCase()));
    const missing = relevant.filter((kw) => !resumeLower.includes(kw.toLowerCase()));
    const score = relevant.length > 0 ? Math.round((matched.length / relevant.length) * 100) : 0;
    return { matched, missing, score, usingJd: Boolean(sourceText) };
  }, [jdText, resumeText]);

  const handlePhotoUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!['image/png', 'image/jpeg', 'image/jpg', 'image/webp'].includes(file.type)) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setPendingPhotoSrc(reader.result);
      }
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const handleConfirmCrop = (croppedDataUrl: string) => {
    onChangeStyle({
      ...styleConfig,
      photoDataUrl: croppedDataUrl,
      showPhoto: true,
    });
    setPendingPhotoSrc(null);
  };

  return (
    <div className="print:hidden space-y-3">
      {/* Compact Top Status Bar: Page Estimator + EU Photo + ATS Checker Toggle */}
      <div className="flex flex-wrap items-center justify-between gap-2.5 px-3 py-2.5 rounded-2xl bg-white border border-slate-200 shadow-xs">
        {/* Live Page Estimator */}
        <div className="flex items-center gap-2.5">
          <span
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-extrabold border ${
              pages === 1
                ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                : 'bg-amber-50 text-amber-800 border-amber-200'
            }`}
          >
            {pages === 1 ? (
              <FileCheck2 className="w-3.5 h-3.5" />
            ) : (
              <AlertTriangle className="w-3.5 h-3.5" />
            )}
            {isRtl ? `تخمینی صفحات: ${pages}` : `Est. ${pages} Page${pages > 1 ? 's' : ''}`}
          </span>
          <div className="hidden sm:flex items-center gap-2">
            <div className="w-24 h-2 rounded-full bg-slate-100 overflow-hidden">
              <div
                className={`h-full rounded-full transition-all ${
                  pages === 1 ? 'bg-emerald-500' : 'bg-amber-500'
                }`}
                style={{ width: `${fillPct}%` }}
              />
            </div>
            <span className="text-xs font-bold text-slate-600">{fillPct}% fill</span>
          </div>
        </div>

        {/* Actions: EU Photo Slot + ATS Keyword Match */}
        <div className="flex flex-wrap items-center gap-2">
          <input
            ref={photoInputRef}
            type="file"
            accept="image/png,image/jpeg,image/webp"
            onChange={handlePhotoUpload}
            className="hidden"
          />
          <button
            type="button"
            onClick={() => photoInputRef.current?.click()}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold cursor-pointer"
          >
            <Camera className="w-3.5 h-3.5" />
            {styleConfig.photoDataUrl
              ? isRtl
                ? 'تصویر بدلیں'
                : 'Change Photo'
              : isRtl
                ? 'EU تصویر شامل کریں'
                : 'Add EU Photo (Optional)'}
          </button>

          {styleConfig.photoDataUrl && (
            <>
              <button
                type="button"
                onClick={() =>
                  onChangeStyle({ ...styleConfig, showPhoto: !styleConfig.showPhoto })
                }
                className={`px-2.5 py-1.5 rounded-xl text-xs font-bold border cursor-pointer ${
                  styleConfig.showPhoto
                    ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                    : 'bg-white border-slate-300 text-slate-700'
                }`}
              >
                {styleConfig.showPhoto ? (isRtl ? 'دکھائیں' : 'Photo ON') : isRtl ? 'چھپائیں' : 'Photo OFF'}
              </button>
              <button
                type="button"
                onClick={() =>
                  onChangeStyle({ ...styleConfig, showPhoto: false, photoDataUrl: undefined })
                }
                aria-label="Remove photo"
                className="p-1.5 rounded-xl bg-rose-50 text-rose-700 hover:bg-rose-100 cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </>
          )}

          <button
            type="button"
            onClick={() => setShowChecker((prev) => !prev)}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-extrabold border cursor-pointer ${
              showChecker
                ? 'bg-[#0070F2] border-[#0070F2] text-white'
                : 'bg-blue-50 border-blue-200 text-[#0070F2] hover:bg-blue-100'
            }`}
          >
            <Search className="w-3.5 h-3.5" />
            {isRtl ? 'ATS کی ورڈ چیکر' : `ATS Match (${keywordResult.score}%)`}
          </button>
        </div>
      </div>

      {/* Collapsible ATS Keyword Match Drawer */}
      {showChecker && (
        <div className="rounded-2xl bg-slate-50 border border-slate-200 p-4 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h4 className="text-sm font-extrabold text-slate-900">
              {isRtl ? 'ATS کی ورڈ میچ چیکر' : 'ATS Keyword Match Checker'}
            </h4>
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white border border-slate-200 text-xs font-extrabold text-slate-900">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
              {keywordResult.score}% ({keywordResult.matched.length}/
              {keywordResult.matched.length + keywordResult.missing.length})
            </span>
          </div>
          <textarea
            rows={3}
            value={jdText}
            onChange={(e) => setJdText(e.target.value)}
            placeholder={
              isRtl
                ? 'کسی بھی جاب کی تفصیل یہاں پیسٹ کریں تاکہ غائب SAP کی ورڈز فوراً نظر آئیں...'
                : 'Optional: Paste a real SAP PM job description here to detect missing keywords (or leave blank to check top 14 SAP PM keywords)...'
            }
            className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900"
          />
          <div className="grid sm:grid-cols-2 gap-3 text-xs">
            <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-3">
              <div className="font-extrabold uppercase tracking-wider text-emerald-800 mb-1.5">
                {isRtl ? 'موجود کی ورڈز' : 'Matched Keywords'}
              </div>
              <div className="flex flex-wrap gap-1.5">
                {keywordResult.matched.length > 0 ? (
                  keywordResult.matched.map((kw) => (
                    <span
                      key={kw}
                      className="px-2 py-0.5 rounded-md bg-white border border-emerald-200 text-emerald-900 font-bold"
                    >
                      {kw}
                    </span>
                  ))
                ) : (
                  <span className="text-slate-600">None matched yet.</span>
                )}
              </div>
            </div>
            <div className="rounded-xl bg-rose-50 border border-rose-200 p-3">
              <div className="font-extrabold uppercase tracking-wider text-rose-800 mb-1.5">
                {keywordResult.usingJd
                  ? isRtl
                    ? 'جاب ڈسکرپشن میں غائب'
                    : 'Missing from Resume'
                  : isRtl
                    ? 'تجویز کردہ SAP کی ورڈز'
                    : 'Suggested SAP PM Keywords'}
              </div>
              <div className="flex flex-wrap gap-1.5">
                {keywordResult.missing.length > 0 ? (
                  keywordResult.missing.map((kw) => (
                    <span
                      key={kw}
                      className="px-2 py-0.5 rounded-md bg-white border border-rose-200 text-rose-900 font-bold"
                    >
                      {kw}
                    </span>
                  ))
                ) : (
                  <span className="text-emerald-800 font-bold">All tracked keywords matched!</span>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {pendingPhotoSrc && (
        <PhotoCropModal
          imageSrc={pendingPhotoSrc}
          isRtl={isRtl}
          onCancel={() => setPendingPhotoSrc(null)}
          onConfirm={handleConfirmCrop}
        />
      )}
    </div>
  );
};
