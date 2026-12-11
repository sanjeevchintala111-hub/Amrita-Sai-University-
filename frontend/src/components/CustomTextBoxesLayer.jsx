import { useEffect, useRef } from 'react';
import { GripVertical, X } from 'lucide-react';
import { CMS_MANAGED_STYLE_PROPS, sanitizeRichHtml } from '../utils/cmsStore';

function buildCssFromBoxStyle(styleObj) {
  const css = {};
  if (!styleObj || typeof styleObj !== 'object') return css;
  CMS_MANAGED_STYLE_PROPS.forEach((prop) => {
    if (styleObj[prop] !== undefined && styleObj[prop] !== '') {
      css[prop] = styleObj[prop];
    }
  });
  return css;
}

function EditableCustomBox({
  box,
  isActive,
  shouldAutoFocus,
  containerRef,
  onClearPendingFocus,
  onFocusBox,
  onBlurBox,
  onChangeBoxContent,
  onMoveBox,
  onResizeBox,
  onDeleteBox,
}) {
  const editorRef = useRef(null);

  useEffect(() => {
    const el = editorRef.current;
    if (!el) return;
    if (document.activeElement !== el) {
      const nextHtml = sanitizeRichHtml(box.html ?? box.text ?? '');
      if (el.innerHTML !== nextHtml) {
        el.innerHTML = nextHtml;
      }
      el.dataset.cmsStyleJson = JSON.stringify(box.style || {});
      if (box.hasRich) {
        el.dataset.cmsRich = 'true';
      } else {
        delete el.dataset.cmsRich;
      }
    }
  }, [box.html, box.text, box.style, box.hasRich]);

  useEffect(() => {
    if (!shouldAutoFocus) return;
    const el = editorRef.current;
    if (!el) return;
    el.focus();
    const sel = window.getSelection();
    if (sel) {
      const range = document.createRange();
      range.selectNodeContents(el);
      sel.removeAllRanges();
      sel.addRange(range);
    }
    onClearPendingFocus?.();
  }, [shouldAutoFocus, onClearPendingFocus]);

  const handleStartDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    const containerEl = containerRef?.current;
    if (!containerEl) return;
    const rect = containerEl.getBoundingClientRect();
    const startX = e.clientX;
    const startY = e.clientY;
    const origXPct = box.xPct;
    const origYPx = box.yPx;

    const handleMove = (mv) => {
      const dxPct = rect.width ? ((mv.clientX - startX) / rect.width) * 100 : 0;
      const dyPx = mv.clientY - startY;
      const nextXPct = Math.max(0.5, Math.min(90, Number((origXPct + dxPct).toFixed(2))));
      const nextYPx = Math.max(4, Math.round(origYPx + dyPx));
      onMoveBox(box.id, nextXPct, nextYPx);
    };

    const handleUp = () => {
      window.removeEventListener('pointermove', handleMove);
      window.removeEventListener('pointerup', handleUp);
    };

    window.addEventListener('pointermove', handleMove);
    window.addEventListener('pointerup', handleUp);
  };

  const handleStartResize = (e) => {
    e.preventDefault();
    e.stopPropagation();
    const startX = e.clientX;
    const origWidth = box.widthPx || 260;

    const handleMove = (mv) => {
      const nextW = Math.max(100, Math.min(1000, Math.round(origWidth + (mv.clientX - startX))));
      onResizeBox(box.id, nextW);
    };

    const handleUp = () => {
      window.removeEventListener('pointermove', handleMove);
      window.removeEventListener('pointerup', handleUp);
    };

    window.addEventListener('pointermove', handleMove);
    window.addEventListener('pointerup', handleUp);
  };

  const inlineStyle = buildCssFromBoxStyle(box.style);

  return (
    <div
      className={`custom-text-box group absolute z-[18] border border-dashed transition-colors ${
        isActive
          ? 'border-[#2f7d4d] ring-1 ring-[#2f7d4d]/40'
          : 'border-slate-500/75 hover:border-[#2f7d4d]'
      }`}
      style={{
        left: `clamp(8px, ${box.xPct}%, calc(100% - 140px))`,
        top: `${box.yPx}px`,
        width: `${box.widthPx || 260}px`,
        maxWidth: 'calc(100% - 16px)',
      }}
    >
      <div
        className={`absolute -top-6 left-0 inline-flex items-center bg-[#222e24] text-white border border-[#3b4c3f] rounded-none shadow-sm transition-opacity ${
          isActive ? 'opacity-100' : 'opacity-85 group-hover:opacity-100'
        }`}
      >
        <button
          type="button"
          onPointerDown={handleStartDrag}
          title="Drag to move box anywhere on page"
          aria-label="Drag to move text box"
          className="inline-flex items-center gap-0.5 px-1.5 h-5 text-[10.5px] font-medium cursor-move hover:bg-[#324135]"
        >
          <GripVertical size={11} />
          <span>Move</span>
        </button>
        <span className="h-3.5 w-px bg-[#3b4c3f]" aria-hidden="true" />
        <button
          type="button"
          onMouseDown={(e) => e.preventDefault()}
          onClick={(e) => {
            e.stopPropagation();
            onDeleteBox(box.id);
          }}
          title="Delete text box"
          aria-label="Delete text box"
          className="inline-flex items-center justify-center w-5 h-5 text-red-200 hover:bg-red-700 hover:text-white"
        >
          <X size={11} />
        </button>
      </div>

      <div
        ref={editorRef}
        contentEditable
        suppressContentEditableWarning
        data-cms-custom-box-id={box.id}
        data-cms-active={isActive ? 'true' : undefined}
        data-cms-light-text={box.style?.color?.toLowerCase() === '#ffffff' ? 'true' : undefined}
        className="w-full min-h-[1.5em] px-1.5 py-0.5 text-[15px] leading-[1.55] text-ink-900 whitespace-pre-wrap break-words outline-none cursor-text"
        style={inlineStyle}
        onFocus={(e) => onFocusBox(e.currentTarget, box)}
        onInput={(e) => onChangeBoxContent(box.id, e.currentTarget)}
        onBlur={(e) => onBlurBox(e.currentTarget, box)}
        onKeyDown={(e) => {
          if (e.key === 'Escape') {
            e.preventDefault();
            e.currentTarget.blur();
          }
        }}
      />

      <div
        onPointerDown={handleStartResize}
        title="Drag edge to resize width"
        aria-hidden="true"
        className="absolute top-0 -right-1.5 w-3 h-full cursor-ew-resize flex items-center justify-center opacity-0 group-hover:opacity-100"
      >
        <span className="w-1 h-4 rounded-xs bg-[#2f7d4d]" />
      </div>
    </div>
  );
}

export default function CustomTextBoxesLayer({
  boxes = [],
  isAdminEdit = false,
  activeBoxId = null,
  pendingFocusBoxId = null,
  containerRef,
  onClearPendingFocus,
  onFocusBox,
  onBlurBox,
  onChangeBoxContent,
  onMoveBox,
  onResizeBox,
  onDeleteBox,
}) {
  if (!boxes.length) return null;

  return (
    <>
      {boxes.map((box) => {
        if (!isAdminEdit) {
          if (!(box.text || '').trim()) return null;
          const cleanHtml = sanitizeRichHtml(box.html ?? box.text ?? '');
          return (
            <div
              key={box.id}
              className="custom-text-box absolute z-[18] pointer-events-auto"
              style={{
                left: `clamp(8px, ${box.xPct}%, calc(100% - 140px))`,
                top: `${box.yPx}px`,
                width: `${box.widthPx || 260}px`,
                maxWidth: 'calc(100% - 16px)',
              }}
            >
              <div
                className="w-full px-1.5 py-0.5 text-[15px] leading-[1.55] text-ink-900 whitespace-pre-wrap break-words"
                style={buildCssFromBoxStyle(box.style)}
                dangerouslySetInnerHTML={{ __html: cleanHtml }}
              />
            </div>
          );
        }

        return (
          <EditableCustomBox
            key={box.id}
            box={box}
            isActive={activeBoxId === box.id}
            shouldAutoFocus={pendingFocusBoxId === box.id}
            containerRef={containerRef}
            onClearPendingFocus={onClearPendingFocus}
            onFocusBox={onFocusBox}
            onBlurBox={onBlurBox}
            onChangeBoxContent={onChangeBoxContent}
            onMoveBox={onMoveBox}
            onResizeBox={onResizeBox}
            onDeleteBox={onDeleteBox}
          />
        );
      })}
    </>
  );
}
