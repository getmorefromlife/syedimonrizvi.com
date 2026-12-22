import { CV_MARKET_PRESETS, type CvData } from './cvBuilderPresets';
import { DEFAULT_RESUME_STYLE, type ResumeStyleConfig } from './resumeStyles';

export type ResumeStatus = 'draft' | 'applied' | 'interview' | 'offer';

export interface ResumeFolder {
  id: string;
  name: string;
  color: string;
}

export interface SavedCoverLetter {
  roleId: string;
  companyName: string;
  hiringManager: string;
  recruiterEmail: string;
  subject: string;
  body: string;
  matchedKeywords: string[];
  updatedAt: string;
}

export interface SavedResumeRecord {
  id: string;
  name: string;
  folderId: string;
  targetCompany: string;
  targetRole: string;
  status: ResumeStatus;
  updatedAt: string;
  pageSize: 'A4' | 'Letter';
  orientation: 'portrait' | 'landscape';
  style: ResumeStyleConfig;
  data: CvData;
  coverLetter?: SavedCoverLetter;
}

export interface ResumeVaultState {
  version: 1;
  folders: ResumeFolder[];
  resumes: SavedResumeRecord[];
  activeResumeId: string;
}

export const VAULT_STORAGE_KEY = 'sap_pm_resume_vault_v1';

export const STATUS_META: Record<
  ResumeStatus,
  { en: string; ur: string; className: string }
> = {
  draft: { en: 'Draft', ur: 'مسودہ', className: 'bg-slate-100 text-slate-800 border-slate-300' },
  applied: { en: 'Applied', ur: 'اپلائی کیا', className: 'bg-blue-50 text-blue-800 border-blue-200' },
  interview: { en: 'Interview', ur: 'انٹرویو', className: 'bg-amber-50 text-amber-800 border-amber-200' },
  offer: { en: 'Offer', ur: 'آفر', className: 'bg-emerald-50 text-emerald-800 border-emerald-200' },
};

export const DEFAULT_FOLDERS: ResumeFolder[] = [
  { id: 'folder-eu', name: 'Germany & EU', color: '#0070F2' },
  { id: 'folder-uk', name: 'UK Contracts', color: '#4F46E5' },
  { id: 'folder-us', name: 'US Remote', color: '#059669' },
  { id: 'folder-gcc', name: 'Gulf & Pakistan', color: '#D97706' },
];

export function makeVaultId(prefix: string): string {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
}

export function sanitizePathSegment(raw: string, fallback: string): string {
  const cleaned = raw
    .trim()
    .replace(/[^a-zA-Z0-9 _-]+/g, '')
    .replace(/\s+/g, '_')
    .slice(0, 60);
  return cleaned || fallback;
}

export function createInitialVault(
  seedData?: CvData,
  seedStyle?: ResumeStyleConfig
): ResumeVaultState {
  const firstId = makeVaultId('res');
  const starter: SavedResumeRecord = {
    id: firstId,
    name: 'Master SAP PM Resume — EU',
    folderId: DEFAULT_FOLDERS[0].id,
    targetCompany: '',
    targetRole: 'SAP S/4HANA Project Manager',
    status: 'draft',
    updatedAt: new Date().toISOString(),
    pageSize: 'A4',
    orientation: 'portrait',
    style: seedStyle ? structuredClone(seedStyle) : structuredClone(DEFAULT_RESUME_STYLE),
    data: seedData ? structuredClone(seedData) : structuredClone(CV_MARKET_PRESETS['eu-germany']),
  };

  return {
    version: 1,
    folders: structuredClone(DEFAULT_FOLDERS),
    resumes: [starter],
    activeResumeId: firstId,
  };
}

export function loadResumeVault(
  fallbackData: CvData,
  fallbackStyle: ResumeStyleConfig
): ResumeVaultState {
  try {
    const raw = localStorage.getItem(VAULT_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<ResumeVaultState>;
      if (
        Array.isArray(parsed.folders) &&
        parsed.folders.length > 0 &&
        Array.isArray(parsed.resumes) &&
        parsed.resumes.length > 0
      ) {
        const activeOk = parsed.resumes.some((r) => r.id === parsed.activeResumeId);
        return {
          version: 1,
          folders: parsed.folders,
          resumes: parsed.resumes,
          activeResumeId: activeOk && parsed.activeResumeId
            ? parsed.activeResumeId
            : parsed.resumes[0].id,
        };
      }
    }
  } catch {
    // Fallback cleanly if storage is corrupt or restricted
  }
  return createInitialVault(fallbackData, fallbackStyle);
}

export function saveResumeVault(vault: ResumeVaultState): void {
  try {
    localStorage.setItem(VAULT_STORAGE_KEY, JSON.stringify(vault));
  } catch {
    // Ignore quota warnings gracefully
  }
}

/**
 * 1-Click Organized ZIP Export preserving EXACT folder structure!
 * Includes BOTH formatted vector PDF and editable JSON per resume,
 * plus Vault_Backup_Restore.json so re-importing restores every folder cleanly.
 */
export async function exportVaultAsZip(
  vault: ResumeVaultState,
  includePdfs = true
): Promise<{ fileName: string; fileCount: number }> {
  const [{ default: JSZip }, { generateCvPdfBlob }] = await Promise.all([
    import('jszip'),
    import('../utils/exportCvPdf'),
  ]);

  const zip = new JSZip();
  const folderMap = new Map<string, string>();
  vault.folders.forEach((f) => {
    folderMap.set(f.id, sanitizePathSegment(f.name, 'Folder'));
  });

  // Track unique filenames per folder so duplicates never overwrite each other
  const usedNames = new Map<string, number>();
  let fileCount = 0;

  for (const rec of vault.resumes) {
    const folderSlug = folderMap.get(rec.folderId) ?? 'Uncategorized';
    const baseSlug = sanitizePathSegment(
      rec.targetCompany ? `${rec.name}_${rec.targetCompany}` : rec.name,
      'Resume'
    );
    const key = `${folderSlug}/${baseSlug}`.toLowerCase();
    const seen = usedNames.get(key) ?? 0;
    usedNames.set(key, seen + 1);
    const finalName = seen > 0 ? `${baseSlug}_${seen + 1}` : baseSlug;

    const folderRef = zip.folder(folderSlug);
    if (!folderRef) continue;

    folderRef.file(`${finalName}.json`, JSON.stringify(rec, null, 2));
    fileCount += 1;

    if (includePdfs) {
      const pdfBlob = generateCvPdfBlob(
        rec.data,
        rec.pageSize,
        rec.orientation,
        rec.style
      );
      folderRef.file(`${finalName}.pdf`, pdfBlob);
      fileCount += 1;
    }
  }

  // Full manifest for lossless 1-click re-import
  zip.file('Vault_Backup_Restore.json', JSON.stringify(vault, null, 2));
  zip.file(
    'README.txt',
    `SAP PM Academy — Local Resume Vault Backup\nDate: ${new Date().toISOString().slice(0, 10)}\nFolders: ${vault.folders.length}\nResumes: ${vault.resumes.length}\n\nTo restore all folders and resumes inside the portal, click "Restore Backup" and select this .zip file (or Vault_Backup_Restore.json).`
  );

  const blob = await zip.generateAsync({ type: 'blob' });
  const dateStamp = new Date().toISOString().slice(0, 10);
  const fileName = `SAP_PM_Resumes_Vault_${dateStamp}.zip`;

  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = fileName;
  a.click();
  URL.revokeObjectURL(url);

  return { fileName, fileCount };
}

/**
 * Restore a complete ResumeVaultState from either a .zip backup OR .json backup.
 */
export async function importVaultFromFile(file: File): Promise<ResumeVaultState> {
  let rawJson = '';
  if (file.name.toLowerCase().endsWith('.zip')) {
    const { default: JSZip } = await import('jszip');
    const zip = await JSZip.loadAsync(file);
    const manifest = zip.file('Vault_Backup_Restore.json');
    if (!manifest) {
      throw new Error('Missing Vault_Backup_Restore.json inside ZIP file.');
    }
    rawJson = await manifest.async('string');
  } else {
    rawJson = await file.text();
  }

  const parsed = JSON.parse(rawJson) as Partial<ResumeVaultState>;
  if (
    !Array.isArray(parsed.folders) ||
    parsed.folders.length === 0 ||
    !Array.isArray(parsed.resumes) ||
    parsed.resumes.length === 0
  ) {
    throw new Error('Invalid backup structure.');
  }

  const activeOk = parsed.resumes.some((r) => r.id === parsed.activeResumeId);
  return {
    version: 1,
    folders: parsed.folders,
    resumes: parsed.resumes,
    activeResumeId: activeOk && parsed.activeResumeId
      ? parsed.activeResumeId
      : parsed.resumes[0].id,
  };
}
