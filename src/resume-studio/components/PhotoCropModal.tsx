import { useEffect, useRef, useState, type FC, type PointerEvent } from 'react';
import { createPortal } from 'react-dom';
import { Check, Move, RotateCcw, X, ZoomIn } from 'lucide-react';

interface PhotoCropModalProps {
  imageSrc: string;
  isRtl: boolean;
  onCancel: () => void;
  onConfirm: (croppedDataUrl: string) => void;
}

const CROP_VIEW_SIZE = 260;
const EXPORT_SIZE = 400;

export const PhotoCropModal: FC<PhotoCropModalProps> = ({
  imageSrc,
  isRtl,
  onCancel,
  onConfirm,
}) => {
  const imgRef = useRef<HTMLImageElement | null>(null);
  const dragStartRef = useRef<{ x: number; y: number; offX: number; offY: number } | null>(null);

  const [natSize, setNatSize] = useState<{ w: number; h: number }>({ w: 0, h: 0 });
  const [zoom, setZoom] = useState<number>(1);
  const [offset, setOffset] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [dragging, setDragging] = useState(false);

  // Lock background scroll while cropper is open
  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onCancel();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [onCancel]);

  // Compute rendered image dimensions so it always covers the square crop frame
  const baseScale =
    natSize.w > 0 && natSize.h > 0
      ? Math.max(CROP_VIEW_SIZE / natSize.w, CROP_VIEW_SIZE / natSize.h)
      : 1;
  const renderW = natSize.w * baseScale * zoom;
  const renderH = natSize.h * baseScale * zoom;

  const clampOffset = (nx: number, ny: number, w: number, h: number) => {
    const maxX = Math.max(0, (w - CROP_VIEW_SIZE) / 2);
    const maxY = Math.max(0, (h - CROP_VIEW_SIZE) / 2);
    return {
      x: Math.max(-maxX, Math.min(maxX, nx)),
      y: Math.max(-maxY, Math.min(maxY, ny)),
    };
  };

  const handleImageLoad = () => {
    if (!imgRef.current) return;
    setNatSize({
      w: imgRef.current.naturalWidth,
      h: imgRef.current.naturalHeight,
    });
    setZoom(1);
    setOffset({ x: 0, y: 0 });
  };

  const handleZoomChange = (nextZoom: number) => {
    const nextW = natSize.w * baseScale * nextZoom;
    const nextH = natSize.h * baseScale * nextZoom;
    setZoom(nextZoom);
    setOffset((prev) => clampOffset(prev.x, prev.y, nextW, nextH));
  };

  const handlePointerDown = (e: PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    setDragging(true);
    dragStartRef.current = {
      x: e.clientX,
      y: e.clientY,
      offX: offset.x,
      offY: offset.y,
    };
  };

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!dragStartRef.current) return;
    const dx = e.clientX - dragStartRef.current.x;
    const dy = e.clientY - dragStartRef.current.y;
    setOffset(
      clampOffset(
        dragStartRef.current.offX + dx,
        dragStartRef.current.offY + dy,
        renderW,
        renderH
      )
    );
  };

  const handlePointerUp = (e: PointerEvent<HTMLDivElement>) => {
    if (dragStartRef.current) {
      e.currentTarget.releasePointerCapture(e.pointerId);
      dragStartRef.current = null;
      setDragging(false);
    }
  };

  const handleApplyCrop = () => {
    const img = imgRef.current;
    if (!img || natSize.w === 0 || natSize.h === 0) return;

    const canvas = document.createElement('canvas');
    canvas.width = EXPORT_SIZE;
    canvas.height = EXPORT_SIZE;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // White background in case PNG has transparency
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, EXPORT_SIZE, EXPORT_SIZE);

    const drawScale = EXPORT_SIZE / CROP_VIEW_SIZE;
    const imgLeft = (CROP_VIEW_SIZE - renderW) / 2 + offset.x;
    const imgTop = (CROP_VIEW_SIZE - renderH) / 2 + offset.y;

    ctx.drawImage(
      img,
      imgLeft * drawScale,
      imgTop * drawScale,
      renderW * drawScale,
      renderH * drawScale
    );

    const croppedUrl = canvas.toDataURL('image/jpeg', 0.92);
    onConfirm(croppedUrl);
  };

  const content = (
    <div
      className="fixed inset-0 z-[9999] bg-slate-950/75 backdrop-blur-sm flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label={isRtl ? 'تصویر کا حصہ منتخب کریں' : 'Crop Resume Photo'}
    >
      <div className="bg-white rounded-3xl border border-slate-200 shadow-2xl w-full max-w-md p-5 sm:p-6 space-y-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="text-lg font-extrabold text-slate-900">
              {isRtl ? 'تصویر کو درست فریم کریں' : 'Crop & Frame Your Photo'}
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
              {isRtl
                ? 'تصویر کو ڈریگ کریں اور زوم سلائیڈر سے چہرہ مرکز میں رکھیں۔'
                : 'Drag the photo and zoom so your head and shoulders sit cleanly in the square frame.'}
            </p>
          </div>
          <button
            type="button"
            onClick={onCancel}
            aria-label="Close"
            className="p-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Square Crop Window */}
        <div className="flex justify-center">
          <div
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            style={{ width: CROP_VIEW_SIZE, height: CROP_VIEW_SIZE }}
            className={`relative rounded-2xl overflow-hidden bg-slate-900 border-2 border-[#0070F2] select-none touch-none ${
              dragging ? 'cursor-grabbing' : 'cursor-grab'
            }`}
          >
            <img
              ref={imgRef}
              src={imageSrc}
              alt="Crop preview"
              draggable={false}
              onLoad={handleImageLoad}
              style={{
                width: renderW || 'auto',
                height: renderH || 'auto',
                left: '50%',
                top: '50%',
                transform: `translate(calc(-50% + ${offset.x}px), calc(-50% + ${offset.y}px))`,
              }}
              className="absolute max-w-none pointer-events-none"
            />
            {/* Subtle framing grid overlay */}
            <div className="absolute inset-0 pointer-events-none border border-white/40 grid grid-cols-3 grid-rows-3">
              {Array.from({ length: 9 }).map((_, i) => (
                <div key={i} className="border border-white/15" />
              ))}
            </div>
            <div className="absolute bottom-2 inset-x-0 flex justify-center pointer-events-none">
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-slate-950/65 text-white text-[10px] font-bold">
                <Move className="w-3 h-3" />
                {isRtl ? 'ڈریگ کریں' : 'Drag to position'}
              </span>
            </div>
          </div>
        </div>

        {/* Zoom Control */}
        <div className="flex items-center gap-3">
          <ZoomIn className="w-4 h-4 text-slate-600 shrink-0" />
          <input
            type="range"
            min={1}
            max={3}
            step={0.05}
            value={zoom}
            onChange={(e) => handleZoomChange(Number(e.target.value))}
            aria-label="Zoom photo"
            className="flex-1 accent-[#0070F2] cursor-pointer"
          />
          <span className="text-xs font-extrabold text-slate-800 w-10 text-end">
            {zoom.toFixed(1)}×
          </span>
          <button
            type="button"
            onClick={() => {
              setZoom(1);
              setOffset({ x: 0, y: 0 });
            }}
            aria-label="Reset crop"
            className="p-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Footer Buttons */}
        <div className="flex items-center justify-end gap-2.5 pt-2 border-t border-slate-100">
          <button
            type="button"
            onClick={onCancel}
            className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-sm font-bold cursor-pointer"
          >
            {isRtl ? 'منسوخ' : 'Cancel'}
          </button>
          <button
            type="button"
            onClick={handleApplyCrop}
            className="inline-flex items-center gap-1.5 px-5 py-2 rounded-xl bg-[#0070F2] hover:bg-blue-700 text-white text-sm font-extrabold cursor-pointer shadow-xs"
          >
            <Check className="w-4 h-4" />
            {isRtl ? 'تصویر محفوظ کریں' : 'Apply Crop'}
          </button>
        </div>
      </div>
    </div>
  );

  return typeof document !== 'undefined' ? createPortal(content, document.body) : content;
};
