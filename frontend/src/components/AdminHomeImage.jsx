import { Suspense, lazy, useEffect, useRef, useState } from 'react';
import { Crop, RotateCcw, Upload } from 'lucide-react';
import { deleteMediaItem, getMediaItem, saveMediaItem } from '../utils/mediaStore';
import { useCms } from '../utils/CmsContext';

const ImageCropModal = lazy(() => import('./ImageCropModal'));

const HOME_IMG_PREFIX = 'asist_home_img_v1_';

/**
 * Renders a standard <img> in user view and provides one-click Crop/Fit, Replace & Reset
 * photo controls persisted in IndexedDB when Admin Studio Edit Mode is active.
 */
export default function AdminHomeImage({
  slotKey,
  defaultSrc,
  alt,
  className = 'w-full h-full object-cover block',
  loading = 'lazy',
  buttonPosition = 'bottom-right',
  aspectRatio = '16 / 10',
}) {
  const { isAdminEdit } = useCms();
  const inputRef = useRef(null);
  const [customSrc, setCustomSrc] = useState('');
  const [cropSrc, setCropSrc] = useState('');
  const storageKey = `${HOME_IMG_PREFIX}${slotKey}`;

  useEffect(() => {
    let active = true;
    setCustomSrc('');
    getMediaItem(storageKey).then((val) => {
      if (active && typeof val === 'string' && val) {
        setCustomSrc(val);
      }
    });
    return () => {
      active = false;
    };
  }, [storageKey]);

  const applyCropped = (result) => {
    if (!result) return;
    setCustomSrc(result);
    setCropSrc('');
    saveMediaItem(storageKey, result);
  };

  const handleUpload = (file) => {
    if (!file || !file.type.startsWith('image/')) return;
    const reader = new FileReader();
    reader.onload = () => {
      const result = typeof reader.result === 'string' ? reader.result : '';
      if (!result) return;
      setCropSrc(result);
    };
    reader.readAsDataURL(file);
  };

  const handleReset = (e) => {
    e.stopPropagation();
    setCustomSrc('');
    if (inputRef.current) inputRef.current.value = '';
    deleteMediaItem(storageKey);
  };

  const posClass =
    buttonPosition === 'top-right'
      ? 'top-2.5 right-2.5'
      : buttonPosition === 'bottom-left'
        ? 'bottom-2.5 left-2.5'
        : 'bottom-2.5 right-2.5';

  const activeSrc = customSrc || defaultSrc;

  return (
    <>
      <img
        src={activeSrc}
        alt={alt}
        className={className}
        loading={loading}
      />

      {isAdminEdit && (
        <div
          className={`image-slot pointer-events-auto absolute ${posClass} z-[25] inline-flex items-center gap-1.5`}
          onClick={(e) => e.stopPropagation()}
        >
          <input
            ref={inputRef}
            type="file"
            accept="image/*"
            className="hidden"
            aria-label={`Replace photo for ${alt}`}
            onChange={(e) => {
              handleUpload(e.target.files?.[0]);
              e.target.value = '';
            }}
          />
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setCropSrc(activeSrc);
            }}
            className="inline-flex items-center gap-1 px-2 py-1 bg-[#df6500] border border-white/60 text-white text-[11px] font-bold shadow-md hover:bg-[#cc0000]"
            title="Crop & fit image to box"
          >
            <Crop size={12} />
            <span>Crop / Fit</span>
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              inputRef.current?.click();
            }}
            className="inline-flex items-center gap-1 px-2.5 py-1 bg-black/90 border border-white/60 text-white text-[11px] font-bold shadow-md hover:bg-[#cc0000]"
          >
            <Upload size={12} />
            <span>{customSrc ? 'Replace Photo' : 'Change Photo'}</span>
          </button>
          {customSrc && (
            <button
              type="button"
              onClick={handleReset}
              title="Restore default photo"
              aria-label="Restore default photo"
              className="inline-flex items-center justify-center p-1 bg-black/90 border border-white/60 text-white hover:bg-[#df6500]"
            >
              <RotateCcw size={12} />
            </button>
          )}
        </div>
      )}

      {cropSrc && (
        <Suspense fallback={null}>
          <ImageCropModal
            open={Boolean(cropSrc)}
            src={cropSrc}
            title={`Crop & Fit — ${alt}`}
            defaultAspect={aspectRatio}
            onApply={applyCropped}
            onCancel={() => setCropSrc('')}
          />
        </Suspense>
      )}
    </>
  );
}
