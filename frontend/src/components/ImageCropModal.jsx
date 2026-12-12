import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Check, Crop, Maximize2, RotateCcw, X, ZoomIn } from 'lucide-react';

const ASPECT_OPTIONS = [
  { id: 'auto', label: 'Box Fit' },
  { id: 'free', label: 'Free' },
  { id: '16/9', label: '16:9', ratio: 16 / 9 },
  { id: '16/10', label: '16:10', ratio: 16 / 10 },
  { id: '4/3', label: '4:3', ratio: 4 / 3 },
  { id: '1/1', label: '1:1', ratio: 1 },
];

function parseRatio(str) {
  if (!str || typeof str !== 'string') return null;
  if (str.includes('/')) {
    const [a, b] = str.split('/').map((n) => parseFloat(n.trim()));
    if (a > 0 && b > 0) return a / b;
  }
  const num = parseFloat(str);
  return num > 0 ? num : null;
}

/**
 * Interactive Admin Image Crop & Box-Fit Modal.
 * Lets admins drag/resize the crop box, pick aspect ratios, zoom, or fit full image cleanly.
 */
export default function ImageCropModal({
  open,
  src,
  title = 'Crop & Fit Image',
  defaultAspect = '4 / 3',
  onApply,
  onCancel,
}) {
  const stageRef = useRef(null);
  const imgRef = useRef(null);
  const dragStateRef = useRef(null);

  const boxRatio = parseRatio(defaultAspect) || 4 / 3;
  const [aspectMode, setAspectMode] = useState('auto');
  const [fitMode, setFitMode] = useState('cover'); // 'cover' (crop) | 'contain' (fit whole image inside box)
  const [zoom, setZoom] = useState(1);
  const [natSize, setNatSize] = useState({ w: 0, h: 0 });
  const [stageSize, setStageSize] = useState({ w: 560, h: 380 });
  // Crop box in normalized [0..1] coordinates relative to displayed image rect
  const [crop, setCrop] = useState({ x: 0.08, y: 0.08, w: 0.84, h: 0.84 });

  const activeRatio =
    aspectMode === 'free'
      ? null
      : aspectMode === 'auto'
        ? boxRatio
        : ASPECT_OPTIONS.find((o) => o.id === aspectMode)?.ratio || boxRatio;

  // Reset state whenever modal opens with new image
  useEffect(() => {
    if (!open) return;
    setAspectMode('auto');
    setFitMode('cover');
    setZoom(1);
  }, [open, src]);

  // Measure displayed stage image box
  const computeStageLayout = (imgW, imgH, maxW = 680, maxH = 420) => {
    if (!imgW || !imgH) return { w: 560, h: 360 };
    const ratio = imgW / imgH;
    let w = maxW;
    let h = w / ratio;
    if (h > maxH) {
      h = maxH;
      w = h * ratio;
    }
    return { w: Math.round(w), h: Math.round(h) };
  };

  const resetCropToRatio = (targetRatio, imgW, imgH, stW, stH) => {
    if (!imgW || !imgH || !stW || !stH) {
      setCrop({ x: 0.05, y: 0.05, w: 0.9, h: 0.9 });
      return;
    }
    if (!targetRatio) {
      setCrop({ x: 0.04, y: 0.04, w: 0.92, h: 0.92 });
      return;
    }
    const imgScreenRatio = stW / stH;
    let w = 0.88;
    let h = (w * imgScreenRatio) / targetRatio;
    if (h > 0.88) {
      h = 0.88;
      w = (h * targetRatio) / imgScreenRatio;
    }
    setCrop({
      x: Number(((1 - w) / 2).toFixed(4)),
      y: Number(((1 - h) / 2).toFixed(4)),
      w: Number(w.toFixed(4)),
      h: Number(h.toFixed(4)),
    });
  };

  useEffect(() => {
    if (natSize.w && natSize.h) {
      resetCropToRatio(activeRatio, natSize.w, natSize.h, stageSize.w, stageSize.h);
    }
  }, [aspectMode, natSize.w, natSize.h, stageSize.w, stageSize.h]);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') onCancel?.();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onCancel]);

  if (!open || !src) return null;

  const startDrag = (mode, e) => {
    e.preventDefault();
    e.stopPropagation();
    dragStateRef.current = {
      mode,
      startX: e.clientX,
      startY: e.clientY,
      init: { ...crop },
    };
  };

  const handlePointerMove = (e) => {
    const ds = dragStateRef.current;
    if (!ds || !stageSize.w || !stageSize.h) return;
    const dx = (e.clientX - ds.startX) / stageSize.w;
    const dy = (e.clientY - ds.startY) / stageSize.h;
    const { init, mode } = ds;
    const minSize = 0.12;

    if (mode === 'move') {
      const nx = Math.max(0, Math.min(1 - init.w, init.x + dx));
      const ny = Math.max(0, Math.min(1 - init.h, init.y + dy));
      setCrop({ ...init, x: nx, y: ny });
      return;
    }

    let nx = init.x;
    let ny = init.y;
    let nw = init.w;
    let nh = init.h;

    if (mode.includes('e')) {
      nw = Math.max(minSize, Math.min(1 - init.x, init.w + dx));
    }
    if (mode.includes('s')) {
      nh = Math.max(minSize, Math.min(1 - init.y, init.h + dy));
    }
    if (mode.includes('w')) {
      const maxDx = init.w - minSize;
      const clampedDx = Math.max(-init.x, Math.min(maxDx, dx));
      nx = init.x + clampedDx;
      nw = init.w - clampedDx;
    }
    if (mode.includes('n')) {
      const maxDy = init.h - minSize;
      const clampedDy = Math.max(-init.y, Math.min(maxDy, dy));
      ny = init.y + clampedDy;
      nh = init.h - clampedDy;
    }

    if (activeRatio) {
      const imgScreenRatio = stageSize.w / stageSize.h;
      const targetH = (nw * imgScreenRatio) / activeRatio;
      if (ny + targetH <= 1) {
        nh = targetH;
      } else {
        nh = 1 - ny;
        nw = (nh * activeRatio) / imgScreenRatio;
      }
      if (nx + nw > 1) {
        nw = 1 - nx;
        nh = (nw * imgScreenRatio) / activeRatio;
      }
    }

    setCrop({
      x: Number(nx.toFixed(4)),
      y: Number(ny.toFixed(4)),
      w: Number(Math.max(minSize, nw).toFixed(4)),
      h: Number(Math.max(minSize, nh).toFixed(4)),
    });
  };

  const stopDrag = () => {
    dragStateRef.current = null;
  };

  const handleConfirm = () => {
    const img = imgRef.current;
    if (!img || !natSize.w || !natSize.h) {
      onApply?.(src);
      return;
    }

    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      onApply?.(src);
      return;
    }

    if (fitMode === 'contain') {
      // Fit entire image inside the target box ratio cleanly with #ffffff / #eeeeee matte
      const targetRatio = activeRatio || natSize.w / natSize.h;
      const outW = 1280;
      const outH = Math.round(outW / targetRatio);
      canvas.width = outW;
      canvas.height = outH;
      ctx.fillStyle = '#eeeeee';
      ctx.fillRect(0, 0, outW, outH);

      const scale = Math.min(outW / natSize.w, outH / natSize.h) * zoom;
      const drawW = natSize.w * scale;
      const drawH = natSize.h * scale;
      const dx = (outW - drawW) / 2;
      const dy = (outH - drawH) / 2;
      ctx.drawImage(img, dx, dy, drawW, drawH);
      onApply?.(canvas.toDataURL('image/jpeg', 0.92));
      return;
    }

    // Standard crop (takes zoomed crop region accurately)
    const sx = Math.max(0, Math.round(crop.x * natSize.w));
    const sy = Math.max(0, Math.round(crop.y * natSize.h));
    const sw = Math.max(16, Math.round(crop.w * natSize.w));
    const sh = Math.max(16, Math.round(crop.h * natSize.h));

    // Apply zoom centered inside crop region
    const zSw = Math.max(16, Math.round(sw / zoom));
    const zSh = Math.max(16, Math.round(sh / zoom));
    const zSx = Math.min(natSize.w - zSw, sx + Math.round((sw - zSw) / 2));
    const zSy = Math.min(natSize.h - zSh, sy + Math.round((sh - zSh) / 2));

    const maxDim = 1600;
    const scaleDown = Math.min(1, maxDim / Math.max(zSw, zSh));
    canvas.width = Math.max(1, Math.round(zSw * scaleDown));
    canvas.height = Math.max(1, Math.round(zSh * scaleDown));

    ctx.drawImage(img, zSx, zSy, zSw, zSh, 0, 0, canvas.width, canvas.height);
    onApply?.(canvas.toDataURL('image/jpeg', 0.92));
  };

  return createPortal(
    <div
      className="fixed inset-0 z-[9999] bg-black/80 backdrop-blur-xs flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label={title}
      onPointerMove={handlePointerMove}
      onPointerUp={stopDrag}
      onPointerLeave={stopDrag}
    >
      <div className="w-full max-w-[780px] bg-white border border-black shadow-2xl overflow-hidden flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-3.5 bg-black text-white">
          <div className="flex items-center gap-2.5">
            <Crop size={17} className="text-[#df6500]" />
            <div>
              <h3 className="m-0 text-[15px] font-bold text-white">{title}</h3>
              <p className="m-0 text-[11px] text-[#eeeeee]">
                Drag box to move or pull corners to crop &bull; Switch to Fit Full Image if needed
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onCancel}
            aria-label="Cancel crop"
            className="w-8 h-8 inline-flex items-center justify-center bg-[#cc0000] border border-[#cc0000] text-white hover:bg-[#df6500]"
          >
            <X size={16} />
          </button>
        </div>

        {/* Toolbar */}
        <div className="px-5 py-3 bg-[#eeeeee] border-b border-[#cccccc] flex items-center justify-between flex-wrap gap-3">
          <div className="flex items-center flex-wrap gap-1.5">
            {ASPECT_OPTIONS.map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setAspectMode(opt.id)}
                className={`px-2.5 py-1 border text-[11.5px] font-bold transition-colors ${
                  aspectMode === opt.id
                    ? 'bg-[#cc0000] border-[#cc0000] text-white'
                    : 'bg-white border-[#cccccc] text-black hover:border-black'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setFitMode('cover')}
              className={`inline-flex items-center gap-1 px-2.5 py-1 border text-[11.5px] font-bold ${
                fitMode === 'cover'
                  ? 'bg-black border-black text-white'
                  : 'bg-white border-[#cccccc] text-black'
              }`}
            >
              <Crop size={12} />
              <span>Crop</span>
            </button>
            <button
              type="button"
              onClick={() => setFitMode('contain')}
              className={`inline-flex items-center gap-1 px-2.5 py-1 border text-[11.5px] font-bold ${
                fitMode === 'contain'
                  ? 'bg-black border-black text-white'
                  : 'bg-white border-[#cccccc] text-black'
              }`}
            >
              <Maximize2 size={12} />
              <span>Fit Full Image</span>
            </button>
          </div>
        </div>

        {/* Interactive Stage */}
        <div className="bg-[#1a1a1a] p-5 flex items-center justify-center min-h-[340px] max-h-[480px] overflow-hidden select-none">
          {fitMode === 'contain' ? (
            <div
              className="relative bg-[#eeeeee] border-2 border-[#df6500] overflow-hidden flex items-center justify-center"
              style={{
                width: `${Math.min(540, Math.round(320 * (activeRatio || 4 / 3)))}px`,
                height: '320px',
              }}
            >
              <img
                ref={imgRef}
                src={src}
                alt="Fit preview"
                onLoad={(e) => {
                  const nw = e.currentTarget.naturalWidth;
                  const nh = e.currentTarget.naturalHeight;
                  setNatSize({ w: nw, h: nh });
                  setStageSize(computeStageLayout(nw, nh));
                }}
                style={{ transform: `scale(${zoom})` }}
                className="max-w-full max-h-full object-contain transition-transform duration-150"
              />
            </div>
          ) : (
            <div
              ref={stageRef}
              className="relative overflow-hidden shadow-lg"
              style={{ width: `${stageSize.w}px`, height: `${stageSize.h}px` }}
            >
              <img
                ref={imgRef}
                src={src}
                alt="Crop preview"
                onLoad={(e) => {
                  const nw = e.currentTarget.naturalWidth;
                  const nh = e.currentTarget.naturalHeight;
                  setNatSize({ w: nw, h: nh });
                  setStageSize(computeStageLayout(nw, nh));
                }}
                style={{ transform: `scale(${zoom})` }}
                className="w-full h-full object-fill block select-none pointer-events-none"
                draggable={false}
              />

              {/* Darkened outside crop overlay using box-shadow trick */}
              <div
                onPointerDown={(e) => startDrag('move', e)}
                style={{
                  left: `${crop.x * 100}%`,
                  top: `${crop.y * 100}%`,
                  width: `${crop.w * 100}%`,
                  height: `${crop.h * 100}%`,
                  boxShadow: '0 0 0 9999px rgba(0, 0, 0, 0.58)',
                }}
                className="absolute border-2 border-[#df6500] cursor-move"
              >
                {/* Rule-of-thirds guides */}
                <span className="pointer-events-none absolute inset-y-0 left-1/3 w-px bg-white/35" />
                <span className="pointer-events-none absolute inset-y-0 left-2/3 w-px bg-white/35" />
                <span className="pointer-events-none absolute inset-x-0 top-1/3 h-px bg-white/35" />
                <span className="pointer-events-none absolute inset-x-0 top-2/3 h-px bg-white/35" />

                {/* 4 Corner Resize Handles */}
                {[
                  { dir: 'nw', cls: '-top-1.5 -left-1.5 cursor-nwse-resize' },
                  { dir: 'ne', cls: '-top-1.5 -right-1.5 cursor-nesw-resize' },
                  { dir: 'sw', cls: '-bottom-1.5 -left-1.5 cursor-nesw-resize' },
                  { dir: 'se', cls: '-bottom-1.5 -right-1.5 cursor-nwse-resize' },
                ].map((h) => (
                  <span
                    key={h.dir}
                    onPointerDown={(e) => startDrag(h.dir, e)}
                    className={`absolute w-3.5 h-3.5 bg-[#df6500] border border-white ${h.cls}`}
                  />
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Footer Controls */}
        <div className="px-5 py-3.5 bg-white border-t border-[#cccccc] flex items-center justify-between flex-wrap gap-3">
          <div className="flex items-center gap-2.5">
            <ZoomIn size={15} className="text-black" />
            <span className="text-[12px] font-bold text-black">Zoom:</span>
            <input
              type="range"
              min="1"
              max="2.5"
              step="0.05"
              value={zoom}
              onChange={(e) => setZoom(parseFloat(e.target.value))}
              className="w-28 accent-[#cc0000]"
            />
            <span className="text-[11.5px] font-semibold text-black w-10">
              {Math.round(zoom * 100)}%
            </span>
            <button
              type="button"
              onClick={() => {
                setZoom(1);
                resetCropToRatio(activeRatio, natSize.w, natSize.h, stageSize.w, stageSize.h);
              }}
              className="inline-flex items-center gap-1 px-2 py-1 border border-[#cccccc] bg-[#eeeeee] text-black text-[11px] font-bold hover:border-black"
            >
              <RotateCcw size={11} />
              <span>Reset</span>
            </button>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onApply?.(src)}
              className="px-3.5 py-2 border border-[#cccccc] bg-white text-black text-[12.5px] font-bold hover:bg-[#eeeeee]"
            >
              Use Original
            </button>
            <button
              type="button"
              onClick={handleConfirm}
              className="inline-flex items-center gap-1.5 px-4 py-2 border border-[#df6500] bg-[#df6500] text-white text-[12.5px] font-bold hover:bg-[#cc0000] hover:border-[#cc0000]"
            >
              <Check size={14} />
              <span>Apply Crop &amp; Save</span>
            </button>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}
