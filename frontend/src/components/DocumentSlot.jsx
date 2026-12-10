import { useEffect, useRef, useState } from 'react';
import { Download, FileText, Trash2, Upload } from 'lucide-react';
import { deleteMediaItem, getMediaItem, saveMediaItem } from '../utils/mediaStore';
import { useCms } from '../utils/CmsContext';
import { TW } from '../utils/tw';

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

  const inlineBtnClass =
    'inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[7px] border border-sage-300 bg-sage-50 text-ink-900 text-[12.5px] font-bold hover:bg-sage-100';

  if (compact) {
    const publicLabel = cleanVisitorLabel(title) || title;
    return (
      <div className="doc-inline-slot">
        {isAdminEdit && (
          <input
            ref={inputRef}
            type="file"
            accept={accept}
            className="hidden"
            aria-label={`Upload document for ${title}`}
            onChange={(e) => handleFile(e.target.files?.[0])}
          />
        )}
        {docInfo ? (
          <div className="inline-flex items-center gap-1.5">
            <a
              href={docInfo.url}
              target="_blank"
              rel="noopener noreferrer"
              className={inlineBtnClass}
              title={docInfo.name}
            >
              <FileText size={13} />
              <span>{docInfo.name}</span>
            </a>
            {isAdminEdit && (
              <>
                <button
                  type="button"
                  className="inline-flex items-center justify-center w-[26px] h-[26px] rounded-md border border-slate-200 bg-white text-slate-600"
                  onClick={() => inputRef.current?.click()}
                  title="Replace document"
                >
                  <Upload size={12} />
                </button>
                <button
                  type="button"
                  className="inline-flex items-center justify-center w-[26px] h-[26px] rounded-md border border-slate-200 bg-white text-slate-600"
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
            className={inlineBtnClass}
            onClick={() => inputRef.current?.click()}
          >
            <Upload size={13} />
            <span>{title}</span>
          </button>
        ) : (
          <button
            type="button"
            className={inlineBtnClass}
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
    <div className="doc-slot bg-white border border-sage-300 rounded-[14px] overflow-hidden shadow-[0_8px_24px_rgba(43,56,45,0.05)]">
      {isAdminEdit && (
        <input
          ref={inputRef}
          type="file"
          accept={accept}
          className="hidden"
          aria-label={`Upload document for ${title}`}
          onChange={(e) => handleFile(e.target.files?.[0])}
        />
      )}

      <div className="flex items-center justify-between flex-wrap gap-3.5 px-5 py-4 border-b border-sage-100">
        <div className="flex items-center gap-3">
          <span
            className="w-[38px] h-[38px] rounded-[9px] bg-sage-100 border border-sage-300 text-sage-700 flex items-center justify-center shrink-0"
            aria-hidden="true"
          >
            <FileText size={18} />
          </span>
          <div>
            <h4 className="m-0 text-[15px] font-bold text-ink-900">{title}</h4>
            {subtitle && <p className="mt-[3px] mb-0 text-[12.5px] text-sage-700">{subtitle}</p>}
          </div>
        </div>

        <div className="flex items-center gap-2">
          {docInfo && (
            <>
              <a href={docInfo.url} download={docInfo.name} className={TW.docCardBtn}>
                <Download size={13} />
                <span>Download</span>
              </a>
              {isAdminEdit && (
                <button
                  type="button"
                  className={TW.docCardBtnDanger}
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
              className={TW.docCardBtnPrimary}
              onClick={() => inputRef.current?.click()}
            >
              <Upload size={13} />
              <span>{docInfo ? 'Replace Document' : 'Upload Document / PDF'}</span>
            </button>
          )}
        </div>
      </div>

      {docInfo ? (
        <div className="bg-slate-50 p-4">
          {docInfo.type === 'application/pdf' ? (
            <iframe
              title={docInfo.name}
              src={docInfo.url}
              className="w-full h-[440px] border border-slate-200 rounded-lg bg-white"
            />
          ) : docInfo.type.startsWith('image/') ? (
            <img
              src={docInfo.url}
              alt={docInfo.name}
              className="max-w-full max-h-[460px] block mx-auto rounded-lg"
            />
          ) : (
            <div className="flex items-center gap-3 p-3.5 rounded-lg bg-white border border-slate-200 text-slate-900">
              <FileText size={22} />
              <div>
                <strong className="block text-[14px]">{docInfo.name}</strong>
                <span className="text-[12.5px] text-slate-500">
                  {docInfo.size} — Ready to download or preview
                </span>
              </div>
            </div>
          )}
        </div>
      ) : large ? (
        isAdminEdit ? (
          <button
            type="button"
            className="w-full min-h-[240px] border-0 bg-sage-50 flex flex-col items-center justify-center gap-2 p-7 text-sage-700 text-center"
            onClick={() => inputRef.current?.click()}
          >
            <Upload size={26} />
            <strong className="text-[15px] text-slate-900">
              Upload {title} (PDF / Document)
            </strong>
            <span className="text-[13px] text-slate-500">
              Click here to attach and preview the official PDF document
            </span>
          </button>
        ) : (
          <div className="flex items-center gap-3 p-5 bg-sage-50 text-ink-700">
            <FileText size={22} />
            <div>
              <strong className="block text-[14px] text-ink-900">{title}</strong>
              <span className="text-[12.5px]">
                Official document will appear here once published from the Admin Panel.
              </span>
            </div>
          </div>
        )
      ) : null}
    </div>
  );
}
