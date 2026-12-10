import { useEffect, useRef, useState } from 'react';
import { ImagePlus, Trash2, Upload } from 'lucide-react';
import { deleteMediaItem, getMediaItem, saveMediaItem } from '../utils/mediaStore';
import { useCms } from '../utils/CmsContext';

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
      setPreviewSrc(result);
      setErrorMsg('');
      saveMediaItem(`${STORAGE_PREFIX}${slotId}`, result);
      try {
        window.localStorage.setItem(`${STORAGE_PREFIX}${slotId}`, result);
      } catch {
        // Large images still persist cleanly via IndexedDB above.
      }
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
      className={`image-slot ${compact ? 'image-slot--compact' : ''} ${
        displaySrc ? 'image-slot--filled' : ''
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
          className="image-slot__input"
          aria-label={`Upload photo for ${label}`}
          onChange={(e) => handleFile(e.target.files?.[0])}
        />
      )}

      {displaySrc ? (
        <div className="image-slot__preview-wrap">
          <img src={displaySrc} alt={label} className="image-slot__preview" />
          {isAdminEdit && (
            <div className="image-slot__overlay-bar">
              <span className="image-slot__caption">{label}</span>
              <div className="image-slot__btn-group">
                <button
                  type="button"
                  className="image-slot__action-btn"
                  onClick={() => inputRef.current?.click()}
                >
                  <Upload size={13} />
                  <span>Replace</span>
                </button>
                {previewSrc && (
                  <button
                    type="button"
                    className="image-slot__action-btn image-slot__action-btn--danger"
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
          className="image-slot__trigger"
          onClick={() => inputRef.current?.click()}
        >
          <ImagePlus size={compact ? 20 : 26} strokeWidth={1.75} className="image-slot__icon" />
          <span className="image-slot__label">[IMAGE SLOT: {label}]</span>
          <span className="image-slot__hint">Click or drop image to upload (Admin)</span>
          {errorMsg && <span className="image-slot__error">{errorMsg}</span>}
        </button>
      ) : (
        <div className="image-slot__trigger image-slot__trigger--readonly">
          <ImagePlus size={compact ? 20 : 26} strokeWidth={1.5} className="image-slot__icon" />
          <span className="image-slot__label">{label}</span>
        </div>
      )}
    </div>
  );
}
