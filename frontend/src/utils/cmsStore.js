import { apiUrl } from './apiClient';
import { deleteMediaItem, getMediaItem, saveMediaItem } from './mediaStore';

export const PUBLISHED_TEXT_KEY = 'asist_cms_published_text_v1';
export const PUBLISHED_MEDIA_KEY = 'asist_cms_published_media_v1';
export const DAILY_NEWS_STORAGE_KEY = 'asist_daily_news_v1';
const TEXT_SKIP_SELECTOR =
  '.admin-bar, .admin-view-pill, .admin-modal-backdrop, .admin-toast, .image-slot, .doc-slot, .doc-inline-slot, .custom-text-box, svg, script, style, input, textarea, select, option';

export const CMS_TEXT_PRESETS = {
  normal: {
    label: 'Normal Text',
    style: {
      preset: 'normal',
      fontSize: '14.5px',
      fontWeight: '400',
      lineHeight: '1.65',
      borderLeft: '',
      paddingLeft: '',
    },
  },
  'side-heading': {
    label: 'Side Heading',
    style: {
      preset: 'side-heading',
      fontSize: '19px',
      fontWeight: '700',
      lineHeight: '1.35',
      color: '#000000',
      borderLeft: '3px solid #cc0000',
      paddingLeft: '10px',
    },
  },
  subheading: {
    label: 'Subheading',
    style: {
      preset: 'subheading',
      fontSize: '21px',
      fontWeight: '700',
      lineHeight: '1.3',
      color: '#000000',
      borderLeft: '',
      paddingLeft: '',
    },
  },
  heading: {
    label: 'Main Heading',
    style: {
      preset: 'heading',
      fontSize: '27px',
      fontWeight: '800',
      lineHeight: '1.25',
      color: '#000000',
      borderLeft: '',
      paddingLeft: '',
    },
  },
};

export const CMS_MANAGED_STYLE_PROPS = [
  'fontWeight',
  'fontStyle',
  'textDecoration',
  'fontSize',
  'textAlign',
  'color',
  'lineHeight',
  'borderLeft',
  'paddingLeft',
];

const ALLOWED_RICH_TAGS = new Set(['B', 'STRONG', 'I', 'EM', 'U', 'BR', 'SPAN', 'FONT']);
const ALLOWED_INLINE_CSS = new Set([
  'font-weight',
  'font-style',
  'text-decoration',
  'text-decoration-line',
  'color',
  'font-size',
]);

export function sanitizeRichHtml(rawHtml = '') {
  if (typeof document === 'undefined') return rawHtml;
  const tpl = document.createElement('template');
  tpl.innerHTML = rawHtml;

  const cleanNode = (node) => {
    Array.from(node.childNodes).forEach((child) => {
      if (child.nodeType === 3) return;
      if (child.nodeType !== 1) {
        child.remove();
        return;
      }
      const tag = child.tagName.toUpperCase();
      if (!ALLOWED_RICH_TAGS.has(tag)) {
        // Unwrap disallowed element, keeping its sanitized children
        cleanNode(child);
        const frag = document.createDocumentFragment();
        while (child.firstChild) frag.appendChild(child.firstChild);
        child.replaceWith(frag);
        return;
      }

      // Strip all attributes except safe inline style properties
      const styleMap = {};
      if (child.style && child.style.length) {
        for (let i = 0; i < child.style.length; i += 1) {
          const prop = child.style[i];
          if (ALLOWED_INLINE_CSS.has(prop)) {
            styleMap[prop] = child.style.getPropertyValue(prop);
          }
        }
      }
      if (tag === 'FONT' && child.getAttribute('color')) {
        styleMap.color = child.getAttribute('color');
      }

      Array.from(child.attributes).forEach((attr) => child.removeAttribute(attr.name));
      Object.entries(styleMap).forEach(([prop, val]) => {
        child.style.setProperty(prop, val);
      });

      cleanNode(child);
    });
  };

  cleanNode(tpl.content);
  return tpl.innerHTML;
}

export function extractCmsStyle(el) {
  if (!el) return null;
  let stored = null;
  if (el.dataset.cmsStyleJson) {
    try {
      stored = JSON.parse(el.dataset.cmsStyleJson);
    } catch {
      stored = null;
    }
  }
  return stored && Object.keys(stored).length ? stored : null;
}

export function writeCmsStyleToElement(el, styleObj) {
  if (!el) return;
  if (el.dataset.cmsOrigStyle === undefined) {
    el.dataset.cmsOrigStyle = el.getAttribute('style') || '';
  }

  // Restore original inline style first, then overlay CMS-managed properties
  if (el.dataset.cmsOrigStyle) {
    el.setAttribute('style', el.dataset.cmsOrigStyle);
  } else {
    el.removeAttribute('style');
  }

  const clean = {};
  if (styleObj && typeof styleObj === 'object') {
    if (styleObj.preset) clean.preset = styleObj.preset;
    CMS_MANAGED_STYLE_PROPS.forEach((prop) => {
      if (styleObj[prop] !== undefined && styleObj[prop] !== '') {
        clean[prop] = styleObj[prop];
        el.style[prop] = styleObj[prop];
      }
    });
  }

  if (Object.keys(clean).length > 0) {
    el.dataset.cmsStyleJson = JSON.stringify(clean);
  } else {
    delete el.dataset.cmsStyleJson;
  }
}

export function getPageScope(activePage) {
  if (!activePage) return 'home';
  if (activePage.id === 'spotlight') return `spotlight:${activePage.spotlightId || 'default'}`;
  return `${activePage.id}:${activePage.subTitle || 'default'}`;
}

export function loadPublishedTextOverrides() {
  try {
    const raw = window.localStorage.getItem(PUBLISHED_TEXT_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

export async function loadPublishedImageOverrides() {
  try {
    const idb = await getMediaItem(PUBLISHED_MEDIA_KEY);
    if (idb && typeof idb === 'object') return idb;
  } catch {
    // Fallback to empty
  }
  return {};
}

export async function checkDbHealth() {
  try {
    const res = await fetch(apiUrl('/api/health'));
    if (!res.ok) return { connected: false, reason: 'API error' };
    return await res.json();
  } catch {
    return { connected: false, reason: 'API unreachable' };
  }
}

export async function fetchPublishedFromDb() {
  try {
    const res = await fetch(apiUrl('/api/cms'));
    if (!res.ok) return { connected: false, textOverrides: null, imageOverrides: null };
    const data = await res.json();
    if (!data?.connected) {
      return { connected: false, textOverrides: null, imageOverrides: null };
    }
    try {
      window.localStorage.setItem(PUBLISHED_TEXT_KEY, JSON.stringify(data.textOverrides || {}));
    } catch {
      // Ignore quota
    }
    return {
      connected: true,
      textOverrides: data.textOverrides || {},
      imageOverrides: data.imageOverrides || {},
    };
  } catch {
    return { connected: false, textOverrides: null, imageOverrides: null };
  }
}

export async function savePublishedOverrides(textMap, imageMap) {
  try {
    window.localStorage.setItem(PUBLISHED_TEXT_KEY, JSON.stringify(textMap || {}));
  } catch {
    // Ignore quota errors
  }
  await saveMediaItem(PUBLISHED_MEDIA_KEY, imageMap || {});

  try {
    const res = await fetch(apiUrl('/api/cms'), {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        textOverrides: textMap || {},
        imageOverrides: imageMap || {},
      }),
    });
    if (res.ok) {
      return await res.json();
    }
  } catch {
    // Local cache saved even if DB is offline.
  }
  return { ok: true, connected: false };
}

export async function clearAllPublishedOverrides() {
  try {
    window.localStorage.removeItem(PUBLISHED_TEXT_KEY);
  } catch {
    // Ignore
  }
  await deleteMediaItem(PUBLISHED_MEDIA_KEY);

  try {
    await fetch(apiUrl('/api/cms'), { method: 'DELETE' });
  } catch {
    // Ignore
  }
}

export async function submitFormToDb(formType, payload) {
  try {
    const res = await fetch(apiUrl('/api/submissions'), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ formType, payload }),
    });
    if (res.ok) return await res.json();
  } catch {
    // Graceful offline fallback
  }
  return { ok: true, connected: false };
}

export async function fetchSubmissionsFromDb() {
  try {
    const res = await fetch(apiUrl('/api/submissions'));
    if (res.ok) return await res.json();
  } catch {
    // Fallback
  }
  return { connected: false, submissions: [] };
}

function getZoneContainer(el) {
  const topBar = el.closest('.top-bar');
  if (topBar) return { zone: 'topbar', root: topBar };
  const masthead = el.closest('.masthead');
  if (masthead) return { zone: 'header', root: masthead };
  const nav = el.closest('.main-nav');
  if (nav) return { zone: 'nav', root: nav };
  const footer = el.closest('.site-footer');
  if (footer) return { zone: 'footer', root: footer };
  const main = el.closest('.site-main-shell');
  if (main) return { zone: 'main', root: main };
  return null;
}

function getRelativePath(el, root) {
  const parts = [];
  let cur = el;
  while (cur && cur !== root && cur.parentElement) {
    const parent = cur.parentElement;
    const tag = cur.tagName.toLowerCase();
    const siblingsSameTag = Array.from(parent.children).filter(
      (child) => child.tagName.toLowerCase() === tag
    );
    const idx = siblingsSameTag.indexOf(cur);
    parts.unshift(`${tag}[${idx}]`);
    cur = parent;
  }
  return parts.join('>');
}

export function getElementCmsKey(el, pageScope) {
  const info = getZoneContainer(el);
  if (!info) return null;
  const scopePrefix = info.zone === 'main' ? `main@${pageScope}` : info.zone;
  const path = getRelativePath(el, info.root);
  return `${scopePrefix}::${path}`;
}

export function isEditableLeafElement(el) {
  if (!el || el.nodeType !== 1) return false;
  if (el.closest(TEXT_SKIP_SELECTOR)) return false;
  if (el.parentElement?.closest('[data-cms-rich="true"], [data-cms-active="true"]')) {
    return false;
  }

  const tag = el.tagName.toLowerCase();
  if (
    ![
      'h1',
      'h2',
      'h3',
      'h4',
      'h5',
      'h6',
      'p',
      'span',
      'strong',
      'em',
      'li',
      'td',
      'th',
      'label',
      'blockquote',
      'a',
      'button',
    ].includes(tag)
  ) {
    return false;
  }

  if (el.dataset.cmsRich !== 'true' && el.dataset.cmsActive !== 'true') {
    const childEls = Array.from(el.children);
    if (childEls.some((child) => child.tagName.toLowerCase() !== 'br')) {
      return false;
    }
  }

  const txt = (el.textContent || '').trim();
  if (!txt) return false;

  return true;
}

export function isEditableImageElement(el) {
  if (!el || el.nodeType !== 1) return false;
  if (el.tagName.toLowerCase() !== 'img') return false;
  if (el.closest('.admin-bar, .admin-view-pill, .admin-modal-backdrop, .image-slot')) return false;
  return true;
}

export function applyCmsOverrides(rootEl, textMap, imageMap, pageScope) {
  if (!rootEl) return;

  const allTextCandidates = rootEl.querySelectorAll(
    'h1, h2, h3, h4, h5, h6, p, span, strong, em, li, td, th, label, blockquote, a, button'
  );

  allTextCandidates.forEach((el) => {
    if (!isEditableLeafElement(el)) return;
    if (document.activeElement === el && el.isContentEditable) return;

    const key = getElementCmsKey(el, pageScope);
    if (!key) return;

    if (el.dataset.cmsOrig === undefined) {
      el.dataset.cmsOrig = el.textContent;
    }
    if (el.dataset.cmsOrigHtml === undefined) {
      el.dataset.cmsOrigHtml = el.innerHTML;
    }
    if (el.dataset.cmsOrigStyle === undefined) {
      el.dataset.cmsOrigStyle = el.getAttribute('style') || '';
    }

    const entry = textMap ? textMap[key] : undefined;
    if (entry !== undefined) {
      if (typeof entry === 'object' && entry.html !== undefined) {
        const cleanHtml = sanitizeRichHtml(entry.html);
        el.dataset.cmsRich = 'true';
        if (el.innerHTML !== cleanHtml) {
          el.innerHTML = cleanHtml;
        }
      } else {
        if (el.dataset.cmsRich === 'true') {
          delete el.dataset.cmsRich;
        }
        const nextText = typeof entry === 'string' ? entry : entry.value;
        if (nextText !== undefined && el.textContent !== nextText) {
          el.textContent = nextText;
        }
      }

      const nextStyle = typeof entry === 'object' && entry.style ? entry.style : null;
      const nextStyleSig = JSON.stringify(nextStyle);
      if (el.dataset.cmsAppliedStyle !== nextStyleSig) {
        writeCmsStyleToElement(el, nextStyle);
        el.dataset.cmsAppliedStyle = nextStyleSig;
      }

      el.dataset.cmsEdited = 'true';
    } else {
      if (el.dataset.cmsEdited === 'true') {
        if (el.dataset.cmsRich === 'true' && el.dataset.cmsOrigHtml !== undefined) {
          if (el.innerHTML !== el.dataset.cmsOrigHtml) {
            el.innerHTML = el.dataset.cmsOrigHtml;
          }
          delete el.dataset.cmsRich;
        } else if (el.dataset.cmsOrig !== undefined && el.textContent !== el.dataset.cmsOrig) {
          el.textContent = el.dataset.cmsOrig;
        }

        if (el.dataset.cmsAppliedStyle) {
          writeCmsStyleToElement(el, null);
          delete el.dataset.cmsAppliedStyle;
        }

        delete el.dataset.cmsEdited;
      }
    }
  });

  const allImgs = rootEl.querySelectorAll('img');
  allImgs.forEach((img) => {
    if (!isEditableImageElement(img)) return;
    const key = getElementCmsKey(img, pageScope);
    if (!key) return;

    if (!img.dataset.cmsOrigSrc) {
      img.dataset.cmsOrigSrc = img.getAttribute('src') || '';
    }

    const customSrc = imageMap ? imageMap[key] : undefined;
    if (customSrc) {
      if (img.getAttribute('src') !== customSrc) {
        img.setAttribute('src', customSrc);
      }
      img.dataset.cmsImgEdited = 'true';
    } else if (img.dataset.cmsImgEdited === 'true' && img.dataset.cmsOrigSrc) {
      img.setAttribute('src', img.dataset.cmsOrigSrc);
      delete img.dataset.cmsImgEdited;
    }
  });
}
