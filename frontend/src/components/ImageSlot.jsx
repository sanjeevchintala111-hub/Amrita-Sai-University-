import { Suspense, lazy, useEffect, useRef, useState } from 'react';
import { Crop, ImagePlus, Trash2, Upload } from 'lucide-react';
import { deleteMediaItem, getMediaItem, saveMediaItem } from '../utils/mediaStore';
import { useCms } from '../utils/CmsContext';

const ImageCropModal = lazy(() => import('./ImageCropModal'));

const STORAGE_PREFIX = 'asist_image_slot_v1_';

/**
 * Interactive dashed image placeholder with local file upload & persistence.
 */
export default function ImageSlot({
  slotId,
  label,
  aspectRatio = '16 / 10',
  minHeight = 180,
  compact = false,
  defaultSrc = '',
}) {
  const { isAdminEdit } = useCms();
  const inputRef = useRef(null);
  const [previewSrc, setPreviewSrc] = useState(() => {
    try {
      return window.localStorage.getItem(`${STORAGE_PREFIX}${slotId}`) || '';
    } catch {
      return '';
    }
  });
  const [errorMsg, setErrorMsg] = useState('');
  const [cropSrc, setCropSrc] = useState('');

  useEffect(() => {
    let active = true;
    try {
      const saved = window.localStorage.getItem(`${STORAGE_PREFIX}${slotId}`) || '';
      setPreviewSrc(saved);
      if (!saved) {
        getMediaItem(`${STORAGE_PREFIX}${slotId}`).then((blobSrc) => {
          if (active && typeof blobSrc === 'string' && blobSrc) {
            setPreviewSrc(blobSrc);
          }
        });
      }
    } catch {
      setPreviewSrc('');
    }
    setErrorMsg('');
    return () => {
      active = false;
    };
  }, [slotId]);

  const saveCroppedResult = (result) => {
    if (!result) return;
    setPreviewSrc(result);
    setErrorMsg('');
    setCropSrc('');
    saveMediaItem(`${STORAGE_PREFIX}${slotId}`, result);
    try {
      window.localStorage.setItem(`${STORAGE_PREFIX}${slotId}`, result);
    } catch {
      // Large images still persist cleanly via IndexedDB above.
    }
  };

  const handleFile = (file) => {
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setErrorMsg('Please select an image file.');
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      const result = typeof reader.result === 'string' ? reader.result : '';
      if (!result) return;
      setCropSrc(result);
    };
    reader.readAsDataURL(file);
  };

  const handleRemove = (e) => {
    e.stopPropagation();
    setPreviewSrc('');
    setErrorMsg('');
    if (inputRef.current) inputRef.current.value = '';
    deleteMediaItem(`${STORAGE_PREFIX}${slotId}`);
    try {
      window.localStorage.removeItem(`${STORAGE_PREFIX}${slotId}`);
    } catch {
      // Ignore storage errors.
    }
  };

  const displaySrc = previewSrc || defaultSrc;

  return (
    <div
      className={`image-slot relative w-full border-2 rounded-none bg-sage-50 overflow-hidden flex items-stretch justify-stretch transition-colors duration-150 hover:border-sage-700 hover:bg-sage-100 ${
        displaySrc ? 'border-solid border-sage-300' : 'border-dashed border-sage-300'
      }`}
      style={{ aspectRatio, minHeight: `${minHeight}px` }}
      onDragOver={isAdminEdit ? (e) => e.preventDefault() : undefined}
      onDrop={
        isAdminEdit
          ? (e) => {
              e.preventDefault();
              const file = e.dataTransfer?.files?.[0];
              if (file) handleFile(file);
            }
          : undefined
      }
    >
      {isAdminEdit && (
        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          className="hidden"
          aria-label={`Upload photo for ${label}`}
          onChange={(e) => handleFile(e.target.files?.[0])}
        />
      )}

      {displaySrc ? (
        <div className="relative w-full h-full">
          <img src={displaySrc} alt={label} className="w-full h-full object-cover block" />
          {isAdminEdit && (
            <div className="absolute left-0 right-0 bottom-0 bg-slate-900/78 text-white px-2.5 py-[7px] flex items-center justify-between gap-2">
              <span className="text-[11px] font-medium whitespace-nowrap overflow-hidden text-ellipsis">
                {label}
              </span>
              <div className="inline-flex items-center gap-1.5">
                <button
                  type="button"
                  className="inline-flex items-center gap-1 px-2 py-1 rounded-none border border-white/25 bg-[#df6500] text-white text-[11px] font-semibold"
                  onClick={() => setCropSrc(displaySrc)}
                >
                  <Crop size={12} />
                  <span>Crop / Fit</span>
                </button>
                <button
                  type="button"
                  className="inline-flex items-center gap-1 px-2 py-1 rounded-none border border-white/25 bg-white/14 text-white text-[11px] font-semibold"
                  onClick={() => inputRef.current?.click()}
                >
                  <Upload size={13} />
                  <span>Replace</span>
                </button>
                {previewSrc && (
                  <button
                    type="button"
                    className="inline-flex items-center gap-1 px-2 py-1 rounded-none border border-white/25 bg-red-700/85 text-white text-[11px] font-semibold"
                    onClick={handleRemove}
                    aria-label={`Remove ${label}`}
                  >
                    <Trash2 size={13} />
                  </button>
                )}
              </div>
            </div>
          )}
        </div>
      ) : isAdminEdit ? (
        <button
          type="button"
          className="w-full border-0 bg-transparent p-4 flex flex-col items-center justify-center text-center gap-[7px] text-slate-600"
          onClick={() => inputRef.current?.click()}
        >
          <ImagePlus size={compact ? 20 : 26} strokeWidth={1.75} className="text-slate-500" />
          <span
            className={`font-semibold text-slate-800 ${
              compact ? 'text-[11px]' : 'text-[12.5px]'
            }`}
          >
            [IMAGE SLOT: {label}]
          </span>
          <span className="text-[11.5px] text-slate-500">
            Click or drop image to upload (Admin)
          </span>
          {errorMsg && <span className="text-[11.5px] text-red-700">{errorMsg}</span>}
        </button>
      ) : (
        <div className="w-full border-0 bg-transparent p-4 flex flex-col items-center justify-center text-center gap-[7px] text-slate-600 cursor-default">
          <ImagePlus size={compact ? 20 : 26} strokeWidth={1.5} className="text-slate-500" />
          <span
            className={`font-semibold text-slate-800 ${
              compact ? 'text-[11px]' : 'text-[12.5px]'
            }`}
          >
            {label}
          </span>
        </div>
      )}
      {cropSrc && (
        <Suspense fallback={null}>
          <ImageCropModal
            open={Boolean(cropSrc)}
            src={cropSrc}
            title={`Crop & Fit — ${label}`}
            defaultAspect={aspectRatio}
            onApply={saveCroppedResult}
            onCancel={() => setCropSrc('')}
          />
        </Suspense>
      )}
    </div>
  );
}
