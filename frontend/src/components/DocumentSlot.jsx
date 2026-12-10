import { useEffect, useRef, useState } from 'react';
import { Download, FileText, Trash2, Upload } from 'lucide-react';
import { deleteMediaItem, getMediaItem, saveMediaItem } from '../utils/mediaStore';
import { useCms } from '../utils/CmsContext';

const DOC_STORAGE_PREFIX = 'asist_doc_slot_v1_';

function cleanVisitorLabel(raw = '') {
  return raw
    .replace(/Upload\s*\/\s*/gi, '')
    .replace(/\(\s*Upload[^)]*\)/gi, '')
    .replace(/Attach\s+/gi, '')
    .trim();
}

/**
 * Interactive document / PDF upload & inline viewer box with IndexedDB persistence.
 */
export default function DocumentSlot({
  slotId,
  title,
  subtitle,
  large = false,
  compact = false,
  accept = '.pdf,.doc,.docx,.xls,.xlsx,image/*',
}) {
  const { isAdminEdit } = useCms();
  const inputRef = useRef(null);
  const [docInfo, setDocInfo] = useState(null);
  const [visitorNotice, setVisitorNotice] = useState(false);
  const effectiveKey = `${DOC_STORAGE_PREFIX}${
    slotId || (title || 'doc').toLowerCase().replace(/[^a-z0-9]+/g, '-')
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
    const meta = {
      name: file.name,
      size: `${Math.max(1, Math.round(file.size / 1024))} KB`,
      type: file.type,
      url,
    };
    setDocInfo(meta);
    saveMediaItem(effectiveKey, {
      name: meta.name,
      size: meta.size,
      type: meta.type,
      blob: file,
    });
  };

  const handleClear = () => {
    if (docInfo?.url && docInfo.url.startsWith('blob:')) {
      URL.revokeObjectURL(docInfo.url);
    }
    setDocInfo(null);
    if (inputRef.current) inputRef.current.value = '';
    deleteMediaItem(effectiveKey);
  };

  if (compact) {
    const publicLabel = cleanVisitorLabel(title) || title;
    return (
      <div className="doc-inline-slot">
        {isAdminEdit && (
          <input
            ref={inputRef}
            type="file"
            accept={accept}
            className="image-slot__input"
            aria-label={`Upload document for ${title}`}
            onChange={(e) => handleFile(e.target.files?.[0])}
          />
        )}
        {docInfo ? (
          <div className="doc-inline-slot__filled">
            <a
              href={docInfo.url}
              target="_blank"
              rel="noopener noreferrer"
              className="doc-inline-slot__link"
              title={docInfo.name}
            >
              <FileText size={13} />
              <span>{docInfo.name}</span>
            </a>
            {isAdminEdit && (
              <>
                <button
                  type="button"
                  className="doc-inline-slot__icon-btn"
                  onClick={() => inputRef.current?.click()}
                  title="Replace document"
                >
                  <Upload size={12} />
                </button>
                <button
                  type="button"
                  className="doc-inline-slot__icon-btn"
                  onClick={handleClear}
                  title="Remove document"
                >
                  <Trash2 size={12} />
                </button>
              </>
            )}
          </div>
        ) : isAdminEdit ? (
          <button
            type="button"
            className="doc-inline-slot__btn"
            onClick={() => inputRef.current?.click()}
          >
            <Upload size={13} />
            <span>{title}</span>
          </button>
        ) : (
          <button
            type="button"
            className="doc-inline-slot__btn doc-inline-slot__btn--visitor"
            onClick={() => setVisitorNotice((prev) => !prev)}
          >
            <FileText size={13} />
            <span>{visitorNotice ? 'Pending Admin Upload' : publicLabel}</span>
          </button>
        )}
      </div>
    );
  }

  return (
    <div className={`doc-slot ${large ? 'doc-slot--large' : ''}`}>
      {isAdminEdit && (
        <input
          ref={inputRef}
          type="file"
          accept={accept}
          className="image-slot__input"
          aria-label={`Upload document for ${title}`}
          onChange={(e) => handleFile(e.target.files?.[0])}
        />
      )}

      <div className="doc-slot__header">
        <div className="doc-slot__meta">
          <span className="doc-slot__icon" aria-hidden="true">
            <FileText size={18} />
          </span>
          <div>
            <h4 className="doc-slot__title">{title}</h4>
            {subtitle && <p className="doc-slot__sub">{subtitle}</p>}
          </div>
        </div>

        <div className="doc-slot__actions">
          {docInfo && (
            <>
              <a
                href={docInfo.url}
                download={docInfo.name}
                className="doc-slot__btn"
              >
                <Download size={13} />
                <span>Download</span>
              </a>
              {isAdminEdit && (
                <button
                  type="button"
                  className="doc-slot__btn doc-slot__btn--danger"
                  onClick={handleClear}
                  aria-label={`Remove ${title}`}
                >
                  <Trash2 size={13} />
                </button>
              )}
            </>
          )}
          {isAdminEdit && (
            <button
              type="button"
              className="doc-slot__btn doc-slot__btn--primary"
              onClick={() => inputRef.current?.click()}
            >
              <Upload size={13} />
              <span>{docInfo ? 'Replace Document' : 'Upload Document / PDF'}</span>
            </button>
          )}
        </div>
      </div>

      {docInfo ? (
        <div className="doc-slot__viewer">
          {docInfo.type === 'application/pdf' ? (
            <iframe
              title={docInfo.name}
              src={docInfo.url}
              className="doc-slot__iframe"
            />
          ) : docInfo.type.startsWith('image/') ? (
            <img src={docInfo.url} alt={docInfo.name} className="doc-slot__img" />
          ) : (
            <div className="doc-slot__file-ready">
              <FileText size={22} />
              <div>
                <strong>{docInfo.name}</strong>
                <span>{docInfo.size} — Ready to download or preview</span>
              </div>
            </div>
          )}
        </div>
      ) : large ? (
        isAdminEdit ? (
          <button
            type="button"
            className="doc-slot__dropzone"
            onClick={() => inputRef.current?.click()}
          >
            <Upload size={26} />
            <strong>Upload {title} (PDF / Document)</strong>
            <span>Click here to attach and preview the official PDF document</span>
          </button>
        ) : (
          <div className="doc-slot__visitor-empty">
            <FileText size={22} />
            <div>
              <strong>{title}</strong>
              <span>Official document will appear here once published from the Admin Panel.</span>
            </div>
          </div>
        )
      ) : null}
    </div>
  );
}
