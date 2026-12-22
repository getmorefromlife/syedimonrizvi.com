import { useRef, useState, type ChangeEvent, type FC } from 'react';
import {
  ChevronDown,
  Copy,
  Folder,
  FolderArchive,
  FolderPlus,
  HardDrive,
  Lock,
  Plus,
  Search,
  Trash2,
  Upload,
} from 'lucide-react';
import {
  STATUS_META,
  exportVaultAsZip,
  importVaultFromFile,
  makeVaultId,
  type ResumeStatus,
  type ResumeVaultState,
  type SavedResumeRecord,
} from '../data/resumeVaultStore';
import { CV_MARKET_PRESETS } from '../data/cvBuilderPresets';
import { DEFAULT_RESUME_STYLE } from '../data/resumeStyles';

interface ResumeFolderVaultProps {
  isRtl: boolean;
  vault: ResumeVaultState;
  onChangeVault: (next: ResumeVaultState) => void;
  onSelectResume: (rec: SavedResumeRecord) => void;
  onFlashStatus: (msg: string) => void;
}

const FOLDER_COLORS = ['#0070F2', '#4F46E5', '#059669', '#D97706', '#E11D48', '#0F172A'];

export const ResumeFolderVault: FC<ResumeFolderVaultProps> = ({
  isRtl,
  vault,
  onChangeVault,
  onSelectResume,
  onFlashStatus,
}) => {
  const [expanded, setExpanded] = useState(true);
  const [selectedFolderId, setSelectedFolderId] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [newFolderName, setNewFolderName] = useState('');
  const [exportingZip, setExportingZip] = useState(false);
  const restoreInputRef = useRef<HTMLInputElement | null>(null);

  const activeRecord =
    vault.resumes.find((r) => r.id === vault.activeResumeId) ?? vault.resumes[0];

  const filteredResumes = vault.resumes.filter((r) => {
    if (selectedFolderId !== 'all' && r.folderId !== selectedFolderId) return false;
    const q = searchQuery.trim().toLowerCase();
    if (!q) return true;
    return (
      r.name.toLowerCase().includes(q) ||
      r.targetCompany.toLowerCase().includes(q) ||
      r.targetRole.toLowerCase().includes(q)
    );
  });

  const handleAddFolder = () => {
    const clean = newFolderName.trim();
    if (!clean) return;
    const nextColor = FOLDER_COLORS[vault.folders.length % FOLDER_COLORS.length];
    const folderId = makeVaultId('folder');
    onChangeVault({
      ...vault,
      folders: [...vault.folders, { id: folderId, name: clean, color: nextColor }],
    });
    setSelectedFolderId(folderId);
    setNewFolderName('');
    onFlashStatus(isRtl ? `فولڈر "${clean}" بن گیا!` : `Folder "${clean}" created!`);
  };

  const handleDeleteFolder = (folderId: string) => {
    if (vault.folders.length <= 1) return;
    const fallbackFolder = vault.folders.find((f) => f.id !== folderId);
    if (!fallbackFolder) return;
    const nextFolders = vault.folders.filter((f) => f.id !== folderId);
    const nextResumes = vault.resumes.map((r) =>
      r.folderId === folderId ? { ...r, folderId: fallbackFolder.id } : r
    );
    onChangeVault({
      ...vault,
      folders: nextFolders,
      resumes: nextResumes,
    });
    if (selectedFolderId === folderId) setSelectedFolderId('all');
    onFlashStatus(isRtl ? 'فولڈر ہٹا دیا گیا، ریزیومیز محفوظ ہیں۔' : 'Folder removed; resumes moved safely.');
  };

  const handleNewResume = () => {
    const targetFolder =
      selectedFolderId !== 'all' ? selectedFolderId : vault.folders[0].id;
    const newId = makeVaultId('res');
    const created: SavedResumeRecord = {
      id: newId,
      name: `Tailored Resume #${vault.resumes.length + 1}`,
      folderId: targetFolder,
      targetCompany: '',
      targetRole: 'SAP S/4HANA Project Manager',
      status: 'draft',
      updatedAt: new Date().toISOString(),
      pageSize: activeRecord?.pageSize ?? 'A4',
      orientation: activeRecord?.orientation ?? 'portrait',
      style: structuredClone(DEFAULT_RESUME_STYLE),
      data: structuredClone(CV_MARKET_PRESETS['eu-germany']),
    };
    onChangeVault({
      ...vault,
      resumes: [created, ...vault.resumes],
      activeResumeId: newId,
    });
    onSelectResume(created);
    onFlashStatus(isRtl ? 'نیا ریزیومے بن گیا!' : 'New tailored resume created!');
  };

  const handleDuplicateResume = (rec: SavedResumeRecord) => {
    const newId = makeVaultId('res');
    const copy: SavedResumeRecord = {
      ...structuredClone(rec),
      id: newId,
      name: `${rec.name} (Copy)`,
      status: 'draft',
      updatedAt: new Date().toISOString(),
    };
    onChangeVault({
      ...vault,
      resumes: [copy, ...vault.resumes],
      activeResumeId: newId,
    });
    onSelectResume(copy);
    onFlashStatus(isRtl ? 'ریزیومے کی کاپی تیار ہو گئی!' : 'Resume duplicated — ready to tailor!');
  };

  const handleDeleteResume = (id: string) => {
    if (vault.resumes.length <= 1) {
      onFlashStatus(isRtl ? 'کم از کم ایک ریزیومے رہنا ضروری ہے۔' : 'Keep at least 1 resume in your vault.');
      return;
    }
    const nextResumes = vault.resumes.filter((r) => r.id !== id);
    const nextActive =
      vault.activeResumeId === id ? nextResumes[0].id : vault.activeResumeId;
    onChangeVault({
      ...vault,
      resumes: nextResumes,
      activeResumeId: nextActive,
    });
    if (vault.activeResumeId === id) {
      onSelectResume(nextResumes[0]);
    }
  };

  const handleUpdateMeta = (id: string, patch: Partial<SavedResumeRecord>) => {
    const nextResumes = vault.resumes.map((r) =>
      r.id === id ? { ...r, ...patch, updatedAt: new Date().toISOString() } : r
    );
    onChangeVault({ ...vault, resumes: nextResumes });
  };

  const handleDownloadZip = async () => {
    setExportingZip(true);
    try {
      const result = await exportVaultAsZip(vault, true);
      onFlashStatus(
        isRtl
          ? `${result.fileName} ڈاؤن لوڈ مکمل (${result.fileCount} فائلیں)!`
          : `Downloaded ${result.fileName} (${result.fileCount} organized files)!`
      );
    } catch {
      onFlashStatus(isRtl ? 'ZIP بیک اپ ناکام رہا۔' : 'Failed to export ZIP backup.');
    } finally {
      setExportingZip(false);
    }
  };

  const handleRestoreBackup = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const restored = await importVaultFromFile(file);
      onChangeVault(restored);
      const active =
        restored.resumes.find((r) => r.id === restored.activeResumeId) ??
        restored.resumes[0];
      onSelectResume(active);
      onFlashStatus(
        isRtl
          ? `${restored.resumes.length} ریزیومیز اور ${restored.folders.length} فولڈرز بحال ہو گئے!`
          : `Restored ${restored.resumes.length} resumes & ${restored.folders.length} folders!`
      );
    } catch {
      onFlashStatus(isRtl ? 'غلط بیک اپ فائل۔' : 'Invalid ZIP/JSON vault backup.');
    }
    e.target.value = '';
  };

  return (
    <div className="print:hidden rounded-2xl bg-white border-2 border-slate-200 shadow-xs overflow-hidden">
      {/* Header Strip */}
      <div className="px-4 sm:px-5 py-3.5 bg-slate-50 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => setExpanded((v) => !v)}
          className="flex items-center gap-2.5 text-start cursor-pointer"
        >
          <div className="w-9 h-9 rounded-xl bg-slate-900 text-white flex items-center justify-center shrink-0">
            <HardDrive className="w-4 h-4" />
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-sm sm:text-base font-extrabold text-slate-900">
                {isRtl
                  ? `میرا لوکل ریزیومے والٹ (${vault.resumes.length} ریزیومیز • ${vault.folders.length} فولڈرز)`
                  : `My Local Resume Vault (${vault.resumes.length} Resumes • ${vault.folders.length} Folders)`}
              </span>
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-[10px] font-extrabold">
                <Lock className="w-2.5 h-2.5" />
                {isRtl ? 'صرف آپ کے کمپیوٹر پر محفوظ' : '100% Local & Private'}
              </span>
            </div>
            <div className="text-xs text-slate-600">
              {isRtl
                ? `فعال: ${activeRecord?.name ?? ''}`
                : `Editing: ${activeRecord?.name ?? ''}`}
            </div>
          </div>
          <ChevronDown
            className={`w-4 h-4 text-slate-600 transition-transform ms-1 ${
              expanded ? 'rotate-180' : ''
            }`}
          />
        </button>

        {/* 1-Click Backup / Restore Actions */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            disabled={exportingZip}
            onClick={handleDownloadZip}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 disabled:opacity-60 text-white text-xs font-extrabold cursor-pointer"
          >
            <FolderArchive className="w-4 h-4 text-amber-300" />
            {exportingZip
              ? isRtl ? 'ZIP بن رہا ہے...' : 'Building ZIP...'
              : isRtl ? 'فولڈرز ZIP ڈاؤن لوڈ (PDF + JSON)' : 'Export Folders ZIP (PDF + JSON)'}
          </button>

          <button
            type="button"
            onClick={() => restoreInputRef.current?.click()}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white border border-slate-300 hover:bg-slate-100 text-slate-800 text-xs font-bold cursor-pointer"
          >
            <Upload className="w-3.5 h-3.5" />
            {isRtl ? 'بیک اپ بحال کریں' : 'Restore Backup'}
          </button>
          <input
            ref={restoreInputRef}
            type="file"
            accept=".zip,.json,application/zip,application/json"
            onChange={handleRestoreBackup}
            className="hidden"
          />
        </div>
      </div>

      {/* Expandable Folder & Multi-Resume Workspace */}
      {expanded && (
        <div className="p-4 sm:p-5 grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* LEFT: Folders Column */}
          <div className="lg:col-span-3 space-y-2.5">
            <div className="text-xs font-extrabold uppercase tracking-wider text-slate-600">
              {isRtl ? 'فولڈرز' : 'Folders'}
            </div>
            <div className="space-y-1">
              <button
                type="button"
                onClick={() => setSelectedFolderId('all')}
                className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs sm:text-sm font-bold cursor-pointer ${
                  selectedFolderId === 'all'
                    ? 'bg-[#0070F2] text-white'
                    : 'bg-slate-50 text-slate-800 hover:bg-slate-100'
                }`}
              >
                <span className="inline-flex items-center gap-2">
                  <Folder className="w-4 h-4" />
                  {isRtl ? 'تمام ریزیومیز' : 'All Resumes'}
                </span>
                <span className="text-xs opacity-85">{vault.resumes.length}</span>
              </button>

              {vault.folders.map((folder) => {
                const count = vault.resumes.filter((r) => r.folderId === folder.id).length;
                const active = selectedFolderId === folder.id;
                return (
                  <div key={folder.id} className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => setSelectedFolderId(folder.id)}
                      className={`flex-1 flex items-center justify-between px-3 py-2 rounded-xl text-xs sm:text-sm font-bold cursor-pointer ${
                        active
                          ? 'bg-slate-900 text-white'
                          : 'bg-slate-50 text-slate-800 hover:bg-slate-100'
                      }`}
                    >
                      <span className="inline-flex items-center gap-2 truncate">
                        <span
                          className="w-2.5 h-2.5 rounded-full shrink-0"
                          style={{ backgroundColor: folder.color }}
                        />
                        <span className="truncate">{folder.name}</span>
                      </span>
                      <span className="text-xs opacity-80">{count}</span>
                    </button>
                    {vault.folders.length > 1 && (
                      <button
                        type="button"
                        onClick={() => handleDeleteFolder(folder.id)}
                        title="Delete folder (keeps resumes)"
                        className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                );
              })}
            </div>

            {/* New Folder Input */}
            <div className="flex gap-1.5 pt-2 border-t border-slate-100">
              <input
                type="text"
                value={newFolderName}
                onChange={(e) => setNewFolderName(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') handleAddFolder();
                }}
                placeholder={isRtl ? 'نیا فولڈر...' : 'New folder...'}
                className="flex-1 min-w-0 rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs text-slate-900"
              />
              <button
                type="button"
                onClick={handleAddFolder}
                aria-label="Create folder"
                className="px-2.5 py-1.5 rounded-lg bg-[#0070F2] text-white text-xs font-extrabold cursor-pointer"
              >
                <FolderPlus className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* RIGHT: Search + Resumes List */}
          <div className="lg:col-span-9 space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <div className="relative flex-1 min-w-[180px]">
                <Search className="w-3.5 h-3.5 text-slate-400 absolute start-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={
                    isRtl
                      ? 'نام، کمپنی یا عہدے سے تلاش کریں...'
                      : 'Search by resume name, company, or role...'
                  }
                  className="w-full rounded-xl border border-slate-300 ps-8 pe-3 py-2 text-xs sm:text-sm text-slate-900"
                />
              </div>

              <button
                type="button"
                onClick={() => activeRecord && handleDuplicateResume(activeRecord)}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-indigo-50 hover:bg-indigo-100 border border-indigo-200 text-indigo-800 text-xs font-extrabold cursor-pointer"
              >
                <Copy className="w-3.5 h-3.5" />
                {isRtl ? 'موجودہ کی کاپی بنائیں' : 'Tailor Copy'}
              </button>

              <button
                type="button"
                onClick={handleNewResume}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#0070F2] hover:bg-blue-700 text-white text-xs font-extrabold cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                {isRtl ? 'نیا ریزیومے' : 'New Resume'}
              </button>
            </div>

            {/* Scrollable Resume Cards (scales cleanly to 50-100+ resumes!) */}
            <div className="grid sm:grid-cols-2 gap-2.5 max-h-[260px] overflow-y-auto pe-1">
              {filteredResumes.map((rec) => {
                const isActive = rec.id === vault.activeResumeId;
                return (
                  <div
                    key={rec.id}
                    className={`rounded-2xl border-2 p-3 space-y-2 transition-all ${
                      isActive
                        ? 'bg-blue-50/70 border-[#0070F2] shadow-xs'
                        : 'bg-white border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <input
                        type="text"
                        value={rec.name}
                        onChange={(e) => handleUpdateMeta(rec.id, { name: e.target.value })}
                        className="flex-1 min-w-0 bg-transparent text-sm font-extrabold text-slate-900 border-b border-transparent focus:border-[#0070F2] outline-none"
                      />
                      <button
                        type="button"
                        onClick={() => {
                          onChangeVault({ ...vault, activeResumeId: rec.id });
                          onSelectResume(rec);
                        }}
                        className={`px-2.5 py-1 rounded-lg text-[11px] font-extrabold cursor-pointer shrink-0 ${
                          isActive
                            ? 'bg-[#0070F2] text-white'
                            : 'bg-slate-900 text-white hover:bg-slate-800'
                        }`}
                      >
                        {isActive ? (isRtl ? 'فعال' : 'Active') : isRtl ? 'کھولیں' : 'Open'}
                      </button>
                    </div>

                    <div className="grid grid-cols-2 gap-1.5">
                      <input
                        type="text"
                        value={rec.targetCompany}
                        onChange={(e) => handleUpdateMeta(rec.id, { targetCompany: e.target.value })}
                        placeholder={isRtl ? 'ٹارگٹ کمپنی...' : 'Target company...'}
                        className="rounded-lg border border-slate-200 bg-white px-2 py-1 text-[11px] text-slate-800"
                      />
                      <select
                        value={rec.folderId}
                        onChange={(e) => handleUpdateMeta(rec.id, { folderId: e.target.value })}
                        aria-label="Move to folder"
                        className="rounded-lg border border-slate-200 bg-white px-1.5 py-1 text-[11px] font-bold text-slate-800"
                      >
                        {vault.folders.map((f) => (
                          <option key={f.id} value={f.id}>
                            {f.name}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="flex items-center justify-between gap-2 pt-1">
                      <select
                        value={rec.status}
                        onChange={(e) =>
                          handleUpdateMeta(rec.id, {
                            status: e.target.value as ResumeStatus,
                          })
                        }
                        aria-label="Application status"
                        className={`rounded-full border px-2 py-0.5 text-[10px] font-extrabold cursor-pointer ${
                          STATUS_META[rec.status].className
                        }`}
                      >
                        {(Object.keys(STATUS_META) as ResumeStatus[]).map((st) => (
                          <option key={st} value={st}>
                            {isRtl ? STATUS_META[st].ur : STATUS_META[st].en}
                          </option>
                        ))}
                      </select>

                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => handleDuplicateResume(rec)}
                          title="Duplicate"
                          className="p-1 rounded-lg hover:bg-slate-200 text-slate-700 cursor-pointer"
                        >
                          <Copy className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDeleteResume(rec.id)}
                          title="Delete"
                          className="p-1 rounded-lg hover:bg-rose-100 text-rose-600 cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}

              {filteredResumes.length === 0 && (
                <div className="sm:col-span-2 rounded-xl bg-slate-50 border border-dashed border-slate-300 p-6 text-center text-sm text-slate-600">
                  {isRtl
                    ? 'اس فولڈر یا سرچ میں کوئی ریزیومے نہیں ملا۔'
                    : 'No resumes match this folder or search.'}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
