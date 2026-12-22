import type { FC } from 'react';
import { ArrowDown, ArrowUp, Palette, Rows3, Type } from 'lucide-react';
import {
  DENSITY_METRICS,
  FONT_SIZE_METRICS,
  RESUME_ACCENTS,
  RESUME_FONTS,
  RESUME_SECTION_LABELS,
  RESUME_TEMPLATES,
  type ResumeDensityId,
  type ResumeFontSizeId,
  type ResumeSectionKey,
  type ResumeStyleConfig,
} from '../data/resumeStyles';

interface ResumeStyleBarProps {
  isRtl: boolean;
  styleConfig: ResumeStyleConfig;
  onChange: (next: ResumeStyleConfig) => void;
}

export const ResumeStyleBar: FC<ResumeStyleBarProps> = ({
  isRtl,
  styleConfig,
  onChange,
}) => {
  const moveSection = (index: number, delta: -1 | 1) => {
    const target = index + delta;
    if (target < 0 || target >= styleConfig.sectionOrder.length) return;
    const nextOrder = [...styleConfig.sectionOrder];
    const temp = nextOrder[index];
    nextOrder[index] = nextOrder[target];
    nextOrder[target] = temp;
    onChange({ ...styleConfig, sectionOrder: nextOrder });
  };

  return (
    <div className="print:hidden rounded-2xl bg-slate-50 border border-slate-200 p-4 space-y-4">
      <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-4">
        {/* 1. Font Selector */}
        <div className="space-y-1.5">
          <label className="flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-slate-700">
            <Type className="w-3.5 h-3.5 text-[#0070F2]" />
            {isRtl ? 'پروفیشنل فونٹ' : 'Font Family'}
          </label>
          <select
            value={styleConfig.font}
            onChange={(e) =>
              onChange({
                ...styleConfig,
                font: e.target.value as ResumeStyleConfig['font'],
              })
            }
            className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm font-bold text-slate-900"
          >
            {RESUME_FONTS.map((f) => (
              <option key={f.id} value={f.id}>
                {f.label} — {f.noteEn}
              </option>
            ))}
          </select>
        </div>

        {/* 2. Template Selector */}
        <div className="space-y-1.5">
          <label className="flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-slate-700">
            <Rows3 className="w-3.5 h-3.5 text-[#0070F2]" />
            {isRtl ? 'ٹیمپلیٹ اسٹائل' : 'Template Style'}
          </label>
          <div className="grid grid-cols-3 gap-1.5">
            {RESUME_TEMPLATES.map((tpl) => (
              <button
                key={tpl.id}
                type="button"
                onClick={() => onChange({ ...styleConfig, template: tpl.id })}
                title={tpl.descEn}
                className={`px-2 py-2 rounded-xl text-xs font-extrabold border transition-all cursor-pointer ${
                  styleConfig.template === tpl.id
                    ? 'bg-slate-900 border-slate-900 text-white'
                    : 'bg-white border-slate-300 text-slate-800 hover:bg-slate-100'
                }`}
              >
                {isRtl ? tpl.labelUr : tpl.labelEn}
              </button>
            ))}
          </div>
        </div>

        {/* 3. Accent Color Picker */}
        <div className="space-y-1.5">
          <label className="flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-slate-700">
            <Palette className="w-3.5 h-3.5 text-[#0070F2]" />
            {isRtl ? 'رنگ تھیم' : 'Accent Color'}
          </label>
          <div className="grid grid-cols-4 gap-1.5">
            {RESUME_ACCENTS.map((acc) => {
              const active = styleConfig.accent === acc.id;
              return (
                <button
                  key={acc.id}
                  type="button"
                  onClick={() => onChange({ ...styleConfig, accent: acc.id })}
                  title={isRtl ? acc.labelUr : acc.labelEn}
                  className={`flex flex-col items-center justify-center gap-1 py-1.5 px-1 rounded-xl border transition-all cursor-pointer ${
                    active
                      ? 'bg-white border-slate-900 ring-2 ring-slate-900/15'
                      : 'bg-white border-slate-200 hover:border-slate-400'
                  }`}
                >
                  <span className={`w-4 h-4 rounded-full ${acc.swatchClass}`} />
                  <span className="text-[10px] font-bold text-slate-700 truncate max-w-full">
                    {acc.labelEn.split(' ')[0]}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* 4. Density & Font Size */}
        <div className="space-y-1.5">
          <label className="block text-xs font-extrabold uppercase tracking-wider text-slate-700">
            {isRtl ? 'اسپیسنگ اور سائز' : 'Density & Size'}
          </label>
          <div className="flex gap-1.5">
            <select
              value={styleConfig.density}
              onChange={(e) =>
                onChange({
                  ...styleConfig,
                  density: e.target.value as ResumeDensityId,
                })
              }
              aria-label="Density"
              className="flex-1 rounded-xl border border-slate-300 bg-white px-2.5 py-2 text-xs font-bold text-slate-900"
            >
              {(Object.keys(DENSITY_METRICS) as ResumeDensityId[]).map((d) => (
                <option key={d} value={d}>
                  {isRtl ? DENSITY_METRICS[d].labelUr : DENSITY_METRICS[d].labelEn}
                </option>
              ))}
            </select>
            <select
              value={styleConfig.fontSize}
              onChange={(e) =>
                onChange({
                  ...styleConfig,
                  fontSize: e.target.value as ResumeFontSizeId,
                })
              }
              aria-label="Font size"
              className="flex-1 rounded-xl border border-slate-300 bg-white px-2.5 py-2 text-xs font-bold text-slate-900"
            >
              {(Object.keys(FONT_SIZE_METRICS) as ResumeFontSizeId[]).map((s) => (
                <option key={s} value={s}>
                  {isRtl ? FONT_SIZE_METRICS[s].labelUr : FONT_SIZE_METRICS[s].labelEn}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Section Order Reordering Strip */}
      <div className="pt-3 border-t border-slate-200 flex flex-wrap items-center gap-2">
        <span className="text-xs font-extrabold uppercase tracking-wider text-slate-700 me-1">
          {isRtl ? 'سیکشن ترتیب:' : 'Section Order:'}
        </span>
        {styleConfig.sectionOrder.map((key: ResumeSectionKey, idx: number) => (
          <div
            key={key}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-xl bg-white border border-slate-300 text-xs font-bold text-slate-800"
          >
            <span>{isRtl ? RESUME_SECTION_LABELS[key].ur : RESUME_SECTION_LABELS[key].en}</span>
            <button
              type="button"
              disabled={idx === 0}
              onClick={() => moveSection(idx, -1)}
              aria-label={`Move ${key} up`}
              className="p-0.5 rounded hover:bg-slate-100 disabled:opacity-30 cursor-pointer"
            >
              <ArrowUp className="w-3 h-3" />
            </button>
            <button
              type="button"
              disabled={idx === styleConfig.sectionOrder.length - 1}
              onClick={() => moveSection(idx, 1)}
              aria-label={`Move ${key} down`}
              className="p-0.5 rounded hover:bg-slate-100 disabled:opacity-30 cursor-pointer"
            >
              <ArrowDown className="w-3 h-3" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};
