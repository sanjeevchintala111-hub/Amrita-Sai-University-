import { useEffect, useRef, useState } from 'react';
import {
  CheckCircle2,
  Download,
  ExternalLink,
  FileText,
  Trash2,
  Upload,
} from 'lucide-react';
import { deleteMediaItem, getMediaItem, saveMediaItem } from '../utils/mediaStore';
import { useCms } from '../utils/CmsContext';

const DOC_STORAGE_PREFIX = 'asist_doc_slot_v1_';

export default function PdfCard({
  slotId,
  title,
  subtitle,
  meta = 'PDF Document',
  accept = '.pdf,.doc,.docx,.xls,.xlsx,image/*',
}) {
  const { isAdminEdit } = useCms();
  const inputRef = useRef(null);
  const [expanded, setExpanded] = useState(false);
  const [docInfo, setDocInfo] = useState(null);

  const effectiveKey = `${DOC_STORAGE_PREFIX}${
    slotId || (title || 'pdf-card').toLowerCase().replace(/[^a-z0-9]+/g, '-')
  }`;

  useEffect(() => {
    let active = true;
    let objectUrl = '';
    getMediaItem(effectiveKey).then((stored) => {
      if (!active || !stored) return;
      if (stored.blob instanceof Blob) {
        objectUrl = URL.createObjectURL(stored.blob);
        setDocInfo({
          name: stored.name,
          size: stored.size,
          type: stored.type,
          url: objectUrl,
        });
      } else if (typeof stored.dataUrl === 'string') {
        setDocInfo({
          name: stored.name,
          size: stored.size,
          type: stored.type,
          url: stored.dataUrl,
        });
      }
    });
    return () => {
      active = false;
      if (objectUrl) URL.revokeObjectURL(objectUrl);
    };
  }, [effectiveKey]);

  useEffect(() => {
    return () => {
      if (docInfo?.url && docInfo.url.startsWith('blob:')) {
        URL.revokeObjectURL(docInfo.url);
      }
    };
  }, [docInfo]);

  const handleFile = (file) => {
    if (!file) return;
    if (docInfo?.url && docInfo.url.startsWith('blob:')) {
      URL.revokeObjectURL(docInfo.url);
    }
    const url = URL.createObjectURL(file);
    const nextMeta = {
      name: file.name,
      size: `${Math.max(1, Math.round(file.size / 1024))} KB`,
      type: file.type,
      url,
    };
    setDocInfo(nextMeta);
    setExpanded(true);
    saveMediaItem(effectiveKey, {
      name: nextMeta.name,
      size: nextMeta.size,
      type: nextMeta.type,
      blob: file,
    });
  };

  const handleRemove = () => {
    if (docInfo?.url && docInfo.url.startsWith('blob:')) {
      URL.revokeObjectURL(docInfo.url);
    }
    setDocInfo(null);
    if (inputRef.current) inputRef.current.value = '';
    deleteMediaItem(effectiveKey);
  };

  return (
    <div className="pdf-card-wrap">
      <input
        ref={inputRef}
        type="file"
        accept={accept}
        className="image-slot__input"
        aria-label={`Upload document for ${title}`}
        onChange={(e) => handleFile(e.target.files?.[0])}
      />

      <div className="pdf-card">
        <div className="pdf-card__left">
          <span className="pdf-card__icon" aria-hidden="true">
            <FileText size={18} strokeWidth={1.8} />
          </span>
          <div>
            <h4 className="pdf-card__title">{title}</h4>
            {subtitle && <p className="pdf-card__subtitle">{subtitle}</p>}
            <span className="pdf-card__meta">
              {docInfo ? `${docInfo.name} (${docInfo.size})` : meta}
            </span>
          </div>
        </div>

        <div className="pdf-card__actions">
          {isAdminEdit && (
            <>
              <button
                type="button"
                className="pdf-card__btn pdf-card__btn--upload"
                onClick={() => inputRef.current?.click()}
              >
                <Upload size={13} />
                <span>{docInfo ? 'Replace PDF' : 'Upload PDF'}</span>
              </button>
              {docInfo && (
                <button
                  type="button"
                  className="doc-slot__btn doc-slot__btn--danger"
                  onClick={handleRemove}
                  aria-label={`Remove ${title}`}
                >
                  <Trash2 size={13} />
                </button>
              )}
            </>
          )}

          <button
            type="button"
            className="pdf-card__btn"
            onClick={() => setExpanded((prev) => !prev)}
          >
            <span>{expanded ? 'Hide Document' : 'View Document'}</span>
            <ExternalLink size={13} />
          </button>
        </div>
      </div>

      {expanded && (
        <div className="pdf-card__viewer">
          {docInfo ? (
            <div className="pdf-card__viewer-full">
              <div className="pdf-card__viewer-bar">
                <span className="pdf-card__ready">
                  <CheckCircle2 size={15} />
                  <strong>{docInfo.name}</strong> ({docInfo.size})
                </span>
                <a
                  href={docInfo.url}
                  download={docInfo.name}
                  className="doc-slot__btn doc-slot__btn--primary"
                >
                  <Download size={13} />
                  <span>Download</span>
                </a>
              </div>
              {docInfo.type === 'application/pdf' ? (
                <iframe
                  title={docInfo.name}
                  src={docInfo.url}
                  className="doc-slot__iframe"
                />
              ) : docInfo.type.startsWith('image/') ? (
                <img src={docInfo.url} alt={docInfo.name} className="doc-slot__img" />
              ) : null}
            </div>
          ) : isAdminEdit ? (
            <button
              type="button"
              className="doc-slot__dropzone"
              onClick={() => inputRef.current?.click()}
            >
              <Upload size={22} />
              <strong>Upload {title}</strong>
              <span>Select a PDF or document file from your computer (Admin Access)</span>
            </button>
          ) : (
            <div className="pdf-card__empty-msg">
              <FileText size={15} />
              <span>
                Official document <strong>{title}</strong> is pending upload in Admin Panel.
              </span>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
