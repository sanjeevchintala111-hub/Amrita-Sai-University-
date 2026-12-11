import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  CheckCircle2,
  Download,
  ExternalLink,
  FileText,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import { deleteMediaItem, getMediaItem, saveMediaItem } from '../utils/mediaStore';
import { useCms } from '../utils/CmsContext';
import { TW } from '../utils/tw';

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
  const [viewerOpen, setViewerOpen] = useState(false);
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

  useEffect(() => {
    if (!viewerOpen) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setViewerOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [viewerOpen]);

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
    setViewerOpen(false);
    if (inputRef.current) inputRef.current.value = '';
    deleteMediaItem(effectiveKey);
  };

  const pdfBtnClass =
    'inline-flex items-center gap-1.5 px-3 py-[7px] rounded-md border border-sage-300 bg-sage-50 text-ink-900 text-[12px] font-semibold whitespace-nowrap hover:border-sage-700 hover:bg-sage-100';

  return (
    <div className="pdf-card-wrap border border-sage-300 rounded-none bg-white overflow-hidden">
      <input
        ref={inputRef}
        type="file"
        accept={accept}
        className="hidden"
        aria-label={`Upload document for ${title}`}
        onChange={(e) => handleFile(e.target.files?.[0])}
      />

      <div className="flex items-center justify-between gap-3.5 px-[18px] py-[15px] max-[900px]:flex-col max-[900px]:items-start">
        <div className="flex items-center gap-3 min-w-0">
          <span
            className="w-[38px] h-[38px] rounded-lg bg-sage-100 border border-sage-300 text-sage-700 flex items-center justify-center shrink-0"
            aria-hidden="true"
          >
            <FileText size={18} strokeWidth={1.8} />
          </span>
          <div>
            <h4 className="m-0 text-[14px] font-semibold text-ink-900">{title}</h4>
            {subtitle && (
              <p className="mt-[3px] mb-0 text-[12.5px] text-sage-700">{subtitle}</p>
            )}
            <span className="inline-block mt-1 text-[11px] font-semibold text-sage-700">
              {docInfo ? `${docInfo.name} (${docInfo.size})` : meta}
            </span>
          </div>
        </div>

        <div className="inline-flex items-center flex-wrap gap-2">
          {isAdminEdit && (
            <>
              <button
                type="button"
                className="inline-flex items-center gap-1.5 px-3 py-[7px] rounded-md border border-sage-700 bg-sage-700 text-white text-[12px] font-semibold whitespace-nowrap hover:bg-sage-800 hover:border-sage-800"
                onClick={() => inputRef.current?.click()}
              >
                <Upload size={13} />
                <span>{docInfo ? 'Replace PDF' : 'Upload PDF'}</span>
              </button>
              {docInfo && (
                <button
                  type="button"
                  className={TW.docCardBtnDanger}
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
            className={pdfBtnClass}
            onClick={() => setViewerOpen(true)}
          >
            <span>View Document</span>
            <ExternalLink size={13} />
          </button>
        </div>
      </div>

      {viewerOpen &&
        createPortal(
          <div
            className="fixed inset-0 z-[9999] bg-slate-950/75 backdrop-blur-xs flex items-center justify-center p-2 sm:p-5"
            role="dialog"
            aria-modal="true"
            aria-label={title}
            onClick={(e) => {
              if (e.target === e.currentTarget) setViewerOpen(false);
            }}
          >
            <div className="w-full max-w-[1400px] h-[94vh] bg-white rounded-2xl border border-sage-300 shadow-2xl flex flex-col overflow-hidden">
              <div className="flex items-center justify-between flex-wrap gap-3 px-4 sm:px-6 py-3.5 bg-sage-50 border-b border-sage-200">
                <div className="flex items-center gap-3 min-w-0">
                  <span
                    className="w-9 h-9 rounded-lg bg-sage-100 border border-sage-300 text-sage-700 flex items-center justify-center shrink-0"
                    aria-hidden="true"
                  >
                    <FileText size={18} />
                  </span>
                  <div className="min-w-0">
                    <h3 className="m-0 text-[15px] sm:text-[16px] font-bold text-ink-900 truncate">
                      {title}
                    </h3>
                    <p className="m-0 text-[12px] text-sage-700 truncate">
                      {docInfo ? (
                        <span className="inline-flex items-center gap-1.5">
                          <CheckCircle2 size={13} />
                          <span>
                            {docInfo.name} ({docInfo.size})
                          </span>
                        </span>
                      ) : (
                        subtitle || meta
                      )}
                    </p>
                  </div>
                </div>

                <div className="flex items-center flex-wrap gap-2">
                  <button
                    type="button"
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-slate-300 bg-white text-slate-800 text-[12.5px] font-semibold hover:bg-slate-100"
                    onClick={() => setViewerOpen(false)}
                    aria-label="Close document viewer"
                  >
                    <X size={15} />
                    <span>Close</span>
                  </button>
                </div>
              </div>

              <div className="flex-1 min-h-0 bg-slate-100 p-2 sm:p-4 flex items-center justify-center overflow-auto">
                {docInfo ? (
                  docInfo.type === 'application/pdf' ? (
                    <iframe
                      title={docInfo.name}
                      src={docInfo.url}
                      className="w-full h-full border border-slate-200 rounded-xl bg-white"
                    />
                  ) : docInfo.type.startsWith('image/') ? (
                    <img
                      src={docInfo.url}
                      alt={docInfo.name}
                      className="max-w-full max-h-full object-contain block mx-auto rounded-xl shadow-md bg-white"
                    />
                  ) : (
                    <div className="max-w-md w-full bg-white border border-sage-300 rounded-xl p-6 text-center shadow-sm flex flex-col items-center gap-3">
                      <FileText size={32} className="text-sage-700" />
                      <div>
                        <strong className="block text-[15px] text-ink-900">{docInfo.name}</strong>
                        <span className="text-[13px] text-slate-500">
                          {docInfo.size} — Preview is not available for this file type.
                        </span>
                      </div>
                      <a
                        href={docInfo.url}
                        download={docInfo.name}
                        className={TW.docCardBtnPrimary}
                      >
                        <Download size={14} />
                        <span>Download File</span>
                      </a>
                    </div>
                  )
                ) : isAdminEdit ? (
                  <button
                    type="button"
                    className="w-full max-w-lg min-h-[260px] rounded-xl border-2 border-dashed border-sage-300 bg-sage-50 flex flex-col items-center justify-center gap-2.5 p-8 text-sage-700 text-center hover:border-sage-700"
                    onClick={() => inputRef.current?.click()}
                  >
                    <Upload size={28} />
                    <strong className="text-[16px] text-slate-900">Upload {title}</strong>
                    <span className="text-[13px] text-slate-500">
                      Select a PDF or document file from your computer (Admin Access)
                    </span>
                  </button>
                ) : (
                  <div className="inline-flex items-center gap-2.5 px-5 py-4 rounded-xl bg-white border border-sage-200 text-ink-900 text-[14px] shadow-sm">
                    <FileText size={18} className="text-sage-700 shrink-0" />
                    <span>
                      Official document <strong>{title}</strong> is pending upload in Admin Panel.
                    </span>
                  </div>
                )}
              </div>
            </div>
          </div>,
          document.body
        )}
    </div>
  );
}
