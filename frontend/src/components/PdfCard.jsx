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

  const pdfBtnClass =
    'inline-flex items-center gap-1.5 px-3 py-[7px] rounded-md border border-sage-300 bg-sage-50 text-ink-900 text-[12px] font-semibold whitespace-nowrap hover:border-sage-700 hover:bg-sage-100';

  return (
    <div className="pdf-card-wrap border border-sage-300 rounded-[10px] bg-white overflow-hidden">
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
            onClick={() => setExpanded((prev) => !prev)}
          >
            <span>{expanded ? 'Hide Document' : 'View Document'}</span>
            <ExternalLink size={13} />
          </button>
        </div>
      </div>

      {expanded && (
        <div className="flex items-center gap-2 px-[18px] py-3.5 bg-sage-50 border-t border-sage-100 text-[12.5px] text-ink-700">
          {docInfo ? (
            <div className="w-full flex flex-col gap-3">
              <div className="flex items-center justify-between flex-wrap gap-2.5">
                <span className="inline-flex items-center gap-[7px] text-ink-900">
                  <CheckCircle2 size={15} />
                  <strong>{docInfo.name}</strong> ({docInfo.size})
                </span>
                <a href={docInfo.url} download={docInfo.name} className={TW.docCardBtnPrimary}>
                  <Download size={13} />
                  <span>Download</span>
                </a>
              </div>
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
              ) : null}
            </div>
          ) : isAdminEdit ? (
            <button
              type="button"
              className="w-full min-h-[240px] border-0 bg-sage-50 flex flex-col items-center justify-center gap-2 p-7 text-sage-700 text-center"
              onClick={() => inputRef.current?.click()}
            >
              <Upload size={22} />
              <strong className="text-[15px] text-slate-900">Upload {title}</strong>
              <span className="text-[13px] text-slate-500">
                Select a PDF or document file from your computer (Admin Access)
              </span>
            </button>
          ) : (
            <div className="inline-flex items-center gap-[7px] text-ink-900">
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
