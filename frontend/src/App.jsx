import { Suspense, lazy, useCallback, useEffect, useRef, useState } from 'react';
import TopBar from './components/TopBar';
import Header from './components/Header';
import Navbar from './components/Navbar';
import AnnouncementBar from './components/AnnouncementBar';
import HeroSection from './components/HeroSection';
import CampusExplorer3D from './components/CampusExplorer3D';
import AcademicsFinder3D from './components/AcademicsFinder3D';
import SpotlightSection from './components/SpotlightSection';
import NewsSection3D from './components/NewsSection3D';
import ResearchPlacements3D from './components/ResearchPlacements3D';
import ScrollProgressRail from './components/ScrollProgressRail';
import Footer from './components/Footer';
import CookieBanner from './components/CookieBanner';

const AdminStudio = lazy(() => import('./components/AdminStudio'));
const AdminAuthGate = lazy(() => import('./components/AdminAuthGate'));
const CustomTextBoxesLayer = lazy(() => import('./components/CustomTextBoxesLayer'));
const ImageCropModal = lazy(() => import('./components/ImageCropModal'));
import { apiUrl } from './utils/apiClient';
import { CmsContext } from './utils/CmsContext';
import { PAGE_COMPONENTS } from './pages';
import { HERO_SLIDES, NAV_ITEMS, PAGE_TITLES, SPOTLIGHT_ITEMS } from './data/siteData';
import { FACILITIES_TABS, ACCREDITATION_TABS, CAMPUS_LIFE_TABS } from './data/pagesPart2';
import {
  applyCmsOverrides,
  checkDbHealth,
  clearAllPublishedOverrides,
  CMS_TEXT_PRESETS,
  extractCmsStyle,
  fetchPublishedFromDb,
  getElementCmsKey,
  getPageScope,
  isEditableImageElement,
  isEditableLeafElement,
  loadPublishedImageOverrides,
  loadPublishedTextOverrides,
  sanitizeRichHtml,
  savePublishedOverrides,
  writeCmsStyleToElement,
} from './utils/cmsStore';

const EXTRA_SUB_TABS = {
  facilities: FACILITIES_TABS,
  accreditation: ACCREDITATION_TABS,
  'campus-life': CAMPUS_LIFE_TABS,
  examinations: ['COE', 'Academic Calendar', 'Examination Rules'],
};

const NAV_TAB_IDS = new Set(NAV_ITEMS.map((item) => item.id));

function isAdminUrl() {
  const pathIsAdmin = /\/admin(\/.*)?$/i.test(window.location.pathname);
  const hashClean = window.location.hash.replace(/^#\/?/, '').toLowerCase();
  const hashIsAdmin = hashClean === 'admin';
  return pathIsAdmin || hashIsAdmin;
}

function resolvePageFromHash() {
  const raw = window.location.hash.replace(/^#\/?/, '');
  if (!raw || raw === 'home' || raw.toLowerCase() === 'admin') {
    return { id: 'home', title: 'Home', subTitle: null };
  }

  if (raw.startsWith('spotlight/')) {
    const slug = raw.slice('spotlight/'.length);
    const match = SPOTLIGHT_ITEMS.find((item) => item.id === slug);
    return {
      id: 'spotlight',
      title: match ? match.title : 'Campus Spotlight',
      subTitle: null,
      spotlightId: slug,
    };
  }

  const [sectionId, subSlug] = raw.split('/');
  const title = PAGE_TITLES[sectionId];
  if (!title) {
    return { id: 'home', title: 'Home', subTitle: null };
  }

  const navItem = NAV_ITEMS.find((item) => item.id === sectionId);
  const allSubLabels = navItem?.subItems
    ? navItem.subItems.flatMap((sub) => [sub.label, ...(sub.children || [])])
    : EXTRA_SUB_TABS[sectionId] || [];
  const subTitle =
    subSlug && allSubLabels.length
      ? allSubLabels.find(
          (label) => label.toLowerCase().replace(/[^a-z0-9]+/g, '-') === subSlug
        ) || null
      : null;

  return { id: sectionId, title, subTitle };
}

function findEditableTarget(node) {
  let cur = node && node.nodeType === 3 ? node.parentElement : node;
  while (cur && cur.nodeType === 1) {
    if (isEditableLeafElement(cur)) return cur;
    if (cur.classList?.contains('site-shell')) break;
    cur = cur.parentElement;
  }
  return null;
}

function getFriendlyTagLabel(el) {
  if (!el) return '';
  const preset = extractCmsStyle(el)?.preset;
  if (preset && CMS_TEXT_PRESETS[preset]) return CMS_TEXT_PRESETS[preset].label;
  const tag = el.tagName.toLowerCase();
  if (tag === 'h1' || tag === 'h2') return 'Main Heading';
  if (tag === 'h3' || tag === 'h4' || tag === 'h5' || tag === 'h6') return 'Side Heading';
  if (tag === 'p') return 'Paragraph';
  if (tag === 'li') return 'List Item';
  if (tag === 'a') return 'Link';
  if (tag === 'button') return 'Button';
  if (tag === 'td' || tag === 'th') return 'Table Cell';
  return 'Text';
}

function readActiveFormatState(el) {
  if (!el) return { active: false };
  const styleObj = extractCmsStyle(el) || {};
  const computed = window.getComputedStyle(el);
  const sel = window.getSelection();
  const hasSelection = Boolean(
    sel && !sel.isCollapsed && sel.rangeCount > 0 && el.contains(sel.anchorNode)
  );

  let bold = false;
  let italic = false;
  let underline = false;
  if (hasSelection) {
    try {
      bold = document.queryCommandState('bold');
      italic = document.queryCommandState('italic');
      underline = document.queryCommandState('underline');
    } catch {
      // Ignore queryCommandState errors
    }
  } else {
    const fw = styleObj.fontWeight || computed.fontWeight;
    bold = fw === 'bold' || Number(fw) >= 600;
    italic = (styleObj.fontStyle || computed.fontStyle) === 'italic';
    underline = (styleObj.textDecoration || computed.textDecorationLine || '').includes(
      'underline'
    );
  }

  return {
    active: true,
    tagLabel: getFriendlyTagLabel(el),
    bold,
    italic,
    underline,
    preset: styleObj.preset || '',
    fontSize: Math.round(parseFloat(styleObj.fontSize || computed.fontSize) || 15),
    textAlign: styleObj.textAlign || '',
    color: styleObj.color || '',
    hasSelection,
  };
}

export default function App() {
  const [activePage, setActivePage] = useState(resolvePageFromHash);
  const [activeSlide, setActiveSlide] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [cmsMode, setCmsMode] = useState(() => (isAdminUrl() ? 'admin-edit' : 'user'));
  const [adminAuth, setAdminAuth] = useState({
    checked: false,
    configured: false,
    passwordEnabled: false,
    googleEnabled: false,
    authenticated: false,
    clientId: '',
    email: null,
  });
  const [editNavLinks, setEditNavLinks] = useState(false);
  const [publishedText, setPublishedText] = useState(loadPublishedTextOverrides);
  const [publishedImages, setPublishedImages] = useState({});
  const [draftText, setDraftText] = useState(loadPublishedTextOverrides);
  const [draftImages, setDraftImages] = useState({});
  const [dbStatus, setDbStatus] = useState({ checked: false, connected: false, reason: '' });
  const [saveToast, setSaveToast] = useState('');
  const [activeFormatState, setActiveFormatState] = useState({ active: false });
  const [placingTextBox, setPlacingTextBox] = useState(false);
  const [activeCustomBoxId, setActiveCustomBoxId] = useState(null);
  const [pendingFocusBoxId, setPendingFocusBoxId] = useState(null);
  const [pendingAdminCrop, setPendingAdminCrop] = useState(null);

  const shellRef = useRef(null);
  const mainShellRef = useRef(null);
  const adminFileInputRef = useRef(null);
  const pendingImgKeyRef = useRef(null);
  const applyingOverridesRef = useRef(false);
  const activeEditRef = useRef(null);
  const draftTextRef = useRef(draftText);

  useEffect(() => {
    if (cmsMode === 'user') return undefined;
    let active = true;
    fetch(apiUrl('/api/admin-auth'), { credentials: 'include' })
      .then((res) => res.json())
      .then((json) => {
        if (!active) return;
        setAdminAuth({
          checked: true,
          configured: Boolean(json?.configured),
          passwordEnabled: Boolean(json?.passwordEnabled),
          googleEnabled: Boolean(json?.googleEnabled),
          authenticated: Boolean(json?.authenticated),
          clientId: json?.clientId || '',
          email: json?.email || null,
        });
      })
      .catch(() => {
        if (!active) return;
        setAdminAuth((prev) => ({ ...prev, checked: true }));
      });

    return () => {
      active = false;
    };
  }, [cmsMode]);

  const adminGateBlocked =
    cmsMode !== 'user' &&
    (!adminAuth.checked || (adminAuth.configured && !adminAuth.authenticated));
  const effectiveCmsMode = adminGateBlocked ? 'user' : cmsMode;

  const pageScope = getPageScope(activePage);
  const boxesKey = `boxes::${pageScope}`;
  const activeTextMap = effectiveCmsMode === 'user' ? publishedText : draftText;
  const activeImageMap = effectiveCmsMode === 'user' ? publishedImages : draftImages;
  const activeCustomBoxes = Array.isArray(activeTextMap?.[boxesKey]) ? activeTextMap[boxesKey] : [];

  const updateDraftText = useCallback((updater) => {
    const next = typeof updater === 'function' ? updater(draftTextRef.current) : updater;
    draftTextRef.current = next;
    setDraftText(next);
  }, []);

  // Hydrate published CMS & image overrides from NeonDB first, then IndexedDB fallback
  useEffect(() => {
    let active = true;

    loadPublishedImageOverrides().then((imgMap) => {
      if (!active || !imgMap) return;
      setPublishedImages(imgMap);
      setDraftImages((prev) => (Object.keys(prev).length ? prev : imgMap));
    });

    if (cmsMode !== 'user') {
      checkDbHealth().then((health) => {
        if (!active) return;
        setDbStatus({
          checked: true,
          connected: Boolean(health?.connected),
          reason: health?.reason || health?.error || '',
        });
      });
    }

    fetchPublishedFromDb().then((remote) => {
      if (!active || !remote?.connected) return;
      if (remote.textOverrides) {
        setPublishedText(remote.textOverrides);
        updateDraftText(remote.textOverrides);
      }
      if (remote.imageOverrides) {
        setPublishedImages(remote.imageOverrides);
        setDraftImages(remote.imageOverrides);
      }
    });

    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (cmsMode === 'user' || dbStatus.checked) return undefined;
    let active = true;
    checkDbHealth().then((health) => {
      if (!active) return;
      setDbStatus({
        checked: true,
        connected: Boolean(health?.connected),
        reason: health?.reason || health?.error || '',
      });
    });
    return () => {
      active = false;
    };
  }, [cmsMode, dbStatus.checked]);

  // Sync URL navigation (/admin, popstate, hashchange)
  useEffect(() => {
    function syncRouteState() {
      const adminActive = isAdminUrl();
      setCmsMode((prev) => {
        if (adminActive) {
          return prev === 'user' ? 'admin-edit' : prev;
        }
        return 'user';
      });
      setActivePage(resolvePageFromHash());
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
    window.addEventListener('hashchange', syncRouteState);
    window.addEventListener('popstate', syncRouteState);

    return () => {
      window.removeEventListener('hashchange', syncRouteState);
      window.removeEventListener('popstate', syncRouteState);
    };
  }, []);

  // Refresh draft from published whenever entering admin from user mode
  useEffect(() => {
    if (effectiveCmsMode === 'admin-edit') {
      document.title = 'Admin Studio — Amrita Sai University';
    } else if (effectiveCmsMode === 'admin-view') {
      document.title = 'Preview View (Admin) — Amrita Sai University';
    } else {
      document.title = 'Amrita Sai University';
    }
  }, [effectiveCmsMode]);

  // Hero 4.2-second carousel (pauses while actively editing in admin-edit so text/image edits don't jump)
  useEffect(() => {
    if (activePage.id !== 'home' || cmsMode === 'admin-edit') return undefined;
    const timer = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 4200);

    return () => window.clearInterval(timer);
  }, [activePage.id, activeSlide, cmsMode]);

  // Apply CMS text & image overrides cleanly + watch DOM mutations
  const runApplyOverrides = useCallback(() => {
    if (!shellRef.current || applyingOverridesRef.current) return;
    applyingOverridesRef.current = true;
    try {
      applyCmsOverrides(shellRef.current, activeTextMap, activeImageMap, pageScope);
    } finally {
      window.setTimeout(() => {
        applyingOverridesRef.current = false;
      }, 0);
    }
  }, [activeTextMap, activeImageMap, pageScope]);

  const hasActiveOverrides =
    Object.keys(activeTextMap || {}).length > 0 ||
    Object.keys(activeImageMap || {}).length > 0;

  useEffect(() => {
    if (!shellRef.current) return undefined;
    if (effectiveCmsMode === 'user' && !hasActiveOverrides) {
      const hasEdited = shellRef.current.querySelector('[data-cms-edited="true"], [data-cms-img-edited="true"]');
      if (!hasEdited) return undefined;
    }

    runApplyOverrides();

    let rafId = 0;
    const observer = new MutationObserver(() => {
      if (applyingOverridesRef.current) return;
      window.cancelAnimationFrame(rafId);
      rafId = window.requestAnimationFrame(runApplyOverrides);
    });

    observer.observe(shellRef.current, {
      childList: true,
      subtree: true,
    });

    return () => {
      window.cancelAnimationFrame(rafId);
      observer.disconnect();
    };
  }, [runApplyOverrides, activePage, activeSlide, cmsMode, effectiveCmsMode, hasActiveOverrides]);

  const syncElementDraft = useCallback(
    (el, key) => {
      if (!el || !key) return;
      const nextVal = el.innerText;
      const origVal = el.dataset.cmsOrig ?? '';
      const origHtml = el.dataset.cmsOrigHtml ?? '';
      const hasRich = el.dataset.cmsRich === 'true';
      const cleanHtml = hasRich ? sanitizeRichHtml(el.innerHTML) : '';
      const styleObj = extractCmsStyle(el);

      const textChanged = nextVal !== origVal;
      const htmlChanged = hasRich && cleanHtml !== origHtml;
      const styleChanged = Boolean(styleObj && Object.keys(styleObj).length > 0);

      updateDraftText((prev) => {
        const next = { ...prev };
        if (!textChanged && !htmlChanged && !styleChanged) {
          delete next[key];
        } else {
          const entry = { value: nextVal, orig: origVal };
          if (htmlChanged) entry.html = cleanHtml;
          if (styleChanged) entry.style = styleObj;
          next[key] = entry;
        }
        return next;
      });
    },
    [updateDraftText]
  );

  const updateBoxesForScope = useCallback(
    (targetKey, transform) => {
      updateDraftText((prev) => {
        const currentList = Array.isArray(prev?.[targetKey]) ? prev[targetKey] : [];
        const nextList = transform(currentList);
        const next = { ...prev };
        if (!nextList.length) {
          delete next[targetKey];
        } else {
          next[targetKey] = nextList;
        }
        return next;
      });
    },
    [updateDraftText]
  );

  const syncCustomBoxFromDom = useCallback(
    (boxId, el, targetKey = boxesKey) => {
      if (!boxId || !el) return;
      const text = el.innerText;
      const hasRich =
        el.dataset.cmsRich === 'true' || Boolean(el.querySelector('b, strong, i, em, u, span, font'));
      if (hasRich) el.dataset.cmsRich = 'true';
      const html = hasRich ? sanitizeRichHtml(el.innerHTML) : text;
      const style = extractCmsStyle(el) || {};

      updateBoxesForScope(targetKey, (list) =>
        list.map((item) =>
          item.id === boxId ? { ...item, text, html, hasRich, style } : item
        )
      );
    },
    [boxesKey, updateBoxesForScope]
  );

  const handleFocusCustomBox = useCallback(
    (el, box) => {
      activeEditRef.current = { el, key: boxesKey, customBoxId: box.id };
      setActiveCustomBoxId(box.id);
      setActiveFormatState(readActiveFormatState(el));
    },
    [boxesKey]
  );

  const handleChangeCustomBoxContent = useCallback(
    (boxId, el) => {
      syncCustomBoxFromDom(boxId, el, boxesKey);
      setActiveFormatState(readActiveFormatState(el));
    },
    [boxesKey, syncCustomBoxFromDom]
  );

  const handleBlurCustomBox = useCallback(
    (el, box) => {
      syncCustomBoxFromDom(box.id, el, boxesKey);
      if (activeEditRef.current?.customBoxId === box.id) {
        activeEditRef.current = null;
        setActiveCustomBoxId(null);
        setActiveFormatState({ active: false });
      }
    },
    [boxesKey, syncCustomBoxFromDom]
  );

  const handleMoveCustomBox = useCallback(
    (boxId, xPct, yPx) => {
      updateBoxesForScope(boxesKey, (list) =>
        list.map((item) => (item.id === boxId ? { ...item, xPct, yPx } : item))
      );
    },
    [boxesKey, updateBoxesForScope]
  );

  const handleResizeCustomBox = useCallback(
    (boxId, widthPx) => {
      updateBoxesForScope(boxesKey, (list) =>
        list.map((item) => (item.id === boxId ? { ...item, widthPx } : item))
      );
    },
    [boxesKey, updateBoxesForScope]
  );

  const handleDeleteCustomBox = useCallback(
    (boxId) => {
      updateBoxesForScope(boxesKey, (list) => list.filter((item) => item.id !== boxId));
      if (activeEditRef.current?.customBoxId === boxId) {
        activeEditRef.current = null;
        setActiveCustomBoxId(null);
        setActiveFormatState({ active: false });
      }
    },
    [boxesKey, updateBoxesForScope]
  );

  const handleApplyTextFormat = useCallback(
    (action, payload) => {
      const current = activeEditRef.current;
      if (!current?.el || !current?.key) return;
      const { el, key, customBoxId } = current;

      const currentStyle = { ...(extractCmsStyle(el) || {}) };

      if (action === 'bold' || action === 'italic' || action === 'underline') {
        const sel = window.getSelection();
        const hasSelection = Boolean(
          sel && !sel.isCollapsed && sel.rangeCount > 0 && el.contains(sel.anchorNode)
        );
        if (hasSelection) {
          document.execCommand(action, false, null);
          el.dataset.cmsRich = 'true';
        } else {
          const computed = window.getComputedStyle(el);
          if (action === 'bold') {
            const fw = currentStyle.fontWeight || computed.fontWeight;
            const isBold = fw === 'bold' || Number(fw) >= 600;
            currentStyle.fontWeight = isBold ? '400' : '700';
          } else if (action === 'italic') {
            const isItalic = (currentStyle.fontStyle || computed.fontStyle) === 'italic';
            currentStyle.fontStyle = isItalic ? 'normal' : 'italic';
          } else if (action === 'underline') {
            const isUnderlined = (
              currentStyle.textDecoration ||
              computed.textDecorationLine ||
              ''
            ).includes('underline');
            currentStyle.textDecoration = isUnderlined ? 'none' : 'underline';
          }
          writeCmsStyleToElement(el, currentStyle);
          el.dataset.cmsAppliedStyle = JSON.stringify(extractCmsStyle(el));
        }
      } else if (action === 'preset' && CMS_TEXT_PRESETS[payload]) {
        const nextStyle = {
          ...currentStyle,
          ...CMS_TEXT_PRESETS[payload].style,
        };
        writeCmsStyleToElement(el, nextStyle);
        el.dataset.cmsAppliedStyle = JSON.stringify(extractCmsStyle(el));
      } else if (action === 'fontSizeDelta') {
        const computed = window.getComputedStyle(el);
        const curSize = parseFloat(currentStyle.fontSize || computed.fontSize) || 15;
        const nextSize = Math.min(42, Math.max(12, Math.round(curSize + payload)));
        currentStyle.fontSize = `${nextSize}px`;
        writeCmsStyleToElement(el, currentStyle);
        el.dataset.cmsAppliedStyle = JSON.stringify(extractCmsStyle(el));
      } else if (action === 'align') {
        if (currentStyle.textAlign === payload) {
          delete currentStyle.textAlign;
        } else {
          currentStyle.textAlign = payload;
        }
        writeCmsStyleToElement(el, currentStyle);
        el.dataset.cmsAppliedStyle = JSON.stringify(extractCmsStyle(el));
      } else if (action === 'color') {
        if (!payload) {
          delete currentStyle.color;
          delete el.dataset.cmsLightText;
        } else {
          currentStyle.color = payload;
          if (payload.toLowerCase() === '#ffffff') {
            el.dataset.cmsLightText = 'true';
          } else {
            delete el.dataset.cmsLightText;
          }
        }
        writeCmsStyleToElement(el, currentStyle);
        el.dataset.cmsAppliedStyle = JSON.stringify(extractCmsStyle(el));
      } else if (action === 'clearFormat') {
        if (el.dataset.cmsRich === 'true') {
          const plain = el.innerText;
          el.innerText = plain;
          delete el.dataset.cmsRich;
        }
        writeCmsStyleToElement(el, null);
        delete el.dataset.cmsAppliedStyle;
        delete el.dataset.cmsLightText;
      }

      if (customBoxId) {
        syncCustomBoxFromDom(customBoxId, el, key);
      } else {
        syncElementDraft(el, key);
      }
      setActiveFormatState(readActiveFormatState(el));
    },
    [syncCustomBoxFromDom, syncElementDraft]
  );

  // Cancel "place text box" mode with Escape
  useEffect(() => {
    if (!placingTextBox) return undefined;
    const handleEsc = (e) => {
      if (e.key === 'Escape') setPlacingTextBox(false);
    };
    window.addEventListener('keydown', handleEsc);
    const isHomeOverlay = activePage.id === 'home';

  return () => window.removeEventListener('keydown', handleEsc);
  }, [placingTextBox]);

  // Inline capture-phase text & image editing when in Admin Edit mode
  useEffect(() => {
    const shell = shellRef.current;
    if (!shell || cmsMode !== 'admin-edit') {
      activeEditRef.current = null;
      setActiveCustomBoxId(null);
      setPlacingTextBox(false);
      setActiveFormatState({ active: false });
      return undefined;
    }

    const handleSelectionOrInput = () => {
      const cur = activeEditRef.current;
      if (!cur?.el) return;
      if (!cur.customBoxId && cur.el.dataset.cmsActive !== 'true') return;
      if (cur.el.querySelector('b, strong, i, em, u, span, font')) {
        cur.el.dataset.cmsRich = 'true';
      }
      setActiveFormatState(readActiveFormatState(cur.el));
    };

    const handleCaptureClick = (e) => {
      const target = e.target;
      if (!target || target.nodeType !== 1) return;

      if (placingTextBox) {
        if (target.closest('.admin-bar')) return;
        const mainEl = mainShellRef.current;
        if (mainEl && mainEl.contains(target)) {
          e.preventDefault();
          e.stopPropagation();
          const rect = mainEl.getBoundingClientRect();
          const xPct = Math.max(
            1,
            Math.min(85, Number((((e.clientX - rect.left) / rect.width) * 100).toFixed(2)))
          );
          const yPx = Math.max(8, Math.round(e.clientY - rect.top));
          const newId = `box_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
          const newBox = {
            id: newId,
            xPct,
            yPx,
            widthPx: 260,
            text: 'New Text',
            html: 'New Text',
            hasRich: false,
            style: {},
          };
          updateBoxesForScope(boxesKey, (list) => [...list, newBox]);
          setPendingFocusBoxId(newId);
          setPlacingTextBox(false);
          return;
        }
      }

      // Never intercept the Admin Bar itself, custom text boxes, ImageSlot, DocumentSlot, PdfCard, hero photo buttons, or form controls
      if (
        target.closest(
          '.admin-bar, .custom-text-box, .image-slot, .doc-slot, .doc-inline-slot, .pdf-card-wrap, .page-hero__admin-actions, .hero__admin-controls'
        ) ||
        ['INPUT', 'TEXTAREA', 'SELECT', 'OPTION'].includes(target.tagName)
      ) {
        return;
      }

      // Clicking a static <img> opens photo replacement upload
      const clickedImg = target.tagName === 'IMG' ? target : target.closest('img');
      if (clickedImg && isEditableImageElement(clickedImg)) {
        const key = getElementCmsKey(clickedImg, pageScope);
        if (key) {
          e.preventDefault();
          e.stopPropagation();
          pendingImgKeyRef.current = key;
          adminFileInputRef.current?.click();
          return;
        }
      }

      // Unless "Navbar: Text Edit ON" is toggled, let main navbar clicks browse pages naturally
      if (!editNavLinks && target.closest('.main-nav')) {
        return;
      }

      const editableEl = findEditableTarget(target);
      if (!editableEl) return;

      // If this element is already active for editing, let cursor placement and text selection work
      if (editableEl.dataset.cmsActive === 'true') {
        if (['A', 'BUTTON'].includes(editableEl.tagName)) {
          e.preventDefault();
        }
        return;
      }

      e.preventDefault();
      e.stopPropagation();

      if (editableEl.dataset.cmsOrig === undefined) {
        editableEl.dataset.cmsOrig = editableEl.innerText;
      }
      if (editableEl.dataset.cmsOrigHtml === undefined) {
        editableEl.dataset.cmsOrigHtml = editableEl.innerHTML;
      }
      if (editableEl.dataset.cmsOrigStyle === undefined) {
        editableEl.dataset.cmsOrigStyle = editableEl.getAttribute('style') || '';
      }

      const key = getElementCmsKey(editableEl, pageScope);
      if (!key) return;

      editableEl.setAttribute('contenteditable', 'true');
      editableEl.dataset.cmsActive = 'true';
      if (extractCmsStyle(editableEl)?.color?.toLowerCase() === '#ffffff') {
        editableEl.dataset.cmsLightText = 'true';
      }
      editableEl.focus();

      activeEditRef.current = { el: editableEl, key };
      setActiveFormatState(readActiveFormatState(editableEl));

      const commitEdit = () => {
        editableEl.removeAttribute('contenteditable');
        delete editableEl.dataset.cmsActive;
        delete editableEl.dataset.cmsLightText;
        editableEl.removeEventListener('blur', handleBlur);
        editableEl.removeEventListener('keydown', handleKeyDown);
        editableEl.removeEventListener('keyup', handleSelectionOrInput);
        editableEl.removeEventListener('mouseup', handleSelectionOrInput);

        if (editableEl.querySelector('b, strong, i, em, u, span, font')) {
          editableEl.dataset.cmsRich = 'true';
        }

        syncElementDraft(editableEl, key);

        if (activeEditRef.current?.el === editableEl) {
          activeEditRef.current = null;
          setActiveFormatState({ active: false });
        }
      };

      const handleBlur = () => commitEdit();

      const handleKeyDown = (ke) => {
        if (ke.key === 'Escape') {
          ke.preventDefault();
          if (editableEl.dataset.cmsOrigHtml !== undefined) {
            editableEl.innerHTML = editableEl.dataset.cmsOrigHtml;
          } else if (editableEl.dataset.cmsOrig !== undefined) {
            editableEl.innerText = editableEl.dataset.cmsOrig;
          }
          delete editableEl.dataset.cmsRich;
          writeCmsStyleToElement(editableEl, null);
          delete editableEl.dataset.cmsAppliedStyle;
          editableEl.blur();
          return;
        }
        const tag = editableEl.tagName.toLowerCase();
        if (ke.key === 'Enter' && tag !== 'p' && tag !== 'li' && tag !== 'blockquote') {
          ke.preventDefault();
          editableEl.blur();
        }
      };

      editableEl.addEventListener('blur', handleBlur);
      editableEl.addEventListener('keydown', handleKeyDown);
      editableEl.addEventListener('keyup', handleSelectionOrInput);
      editableEl.addEventListener('mouseup', handleSelectionOrInput);
    };

    shell.addEventListener('click', handleCaptureClick, true);
    document.addEventListener('selectionchange', handleSelectionOrInput);
    const isHomeOverlay = activePage.id === 'home';

  return () => {
      shell.removeEventListener('click', handleCaptureClick, true);
      document.removeEventListener('selectionchange', handleSelectionOrInput);
    };
  }, [cmsMode, editNavLinks, pageScope, boxesKey, placingTextBox, syncElementDraft, updateBoxesForScope]);

  const handleAdminImgFileChange = (e) => {
    const file = e.target.files?.[0];
    const key = pendingImgKeyRef.current;
    e.target.value = '';
    pendingImgKeyRef.current = null;
    if (!file || !key || !file.type.startsWith('image/')) return;

    const reader = new FileReader();
    reader.onload = () => {
      const result = typeof reader.result === 'string' ? reader.result : '';
      if (!result) return;
      setPendingAdminCrop({ key, src: result });
    };
    reader.readAsDataURL(file);
  };

  const navigateToPage = (sectionId, subTitle = null) => {
    setMobileMenuOpen(false);

    if (sectionId === 'home') {
      window.location.hash = 'home';
      setActivePage({ id: 'home', title: 'Home', subTitle: null });
      if (typeof subTitle === 'string' && subTitle.startsWith('sec-')) {
        window.setTimeout(() => {
          document.getElementById(subTitle)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 100);
      } else {
        window.scrollTo({ top: 0, behavior: 'auto' });
      }
      return;
    }

    const title = PAGE_TITLES[sectionId] || sectionId;
    const slug = subTitle
      ? `${sectionId}/${subTitle.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`
      : sectionId;

    window.location.hash = slug;
    setActivePage({ id: sectionId, title, subTitle });
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const navigateToSpotlight = (item) => {
    setMobileMenuOpen(false);
    window.location.hash = `spotlight/${item.id}`;
    setActivePage({
      id: 'spotlight',
      title: item.title,
      subTitle: null,
      spotlightId: item.id,
    });
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handlePrevSlide = () => {
    setActiveSlide((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  };

  const handleNextSlide = () => {
    setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
  };

  const leaveAdminToNormalUrl = (hashToKeep = '') => {
    const targetUrl = hashToKeep ? `/${hashToKeep}` : '/';
    window.history.pushState(null, '', targetUrl);
    setCmsMode('user');
    setEditNavLinks(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSaveAndExit = async () => {
    if (document.activeElement?.isContentEditable) {
      document.activeElement.blur();
    }
    const latestDraftText = draftTextRef.current;
    const res = await savePublishedOverrides(latestDraftText, draftImages);
    setPublishedText(latestDraftText);
    setPublishedImages(draftImages);
    leaveAdminToNormalUrl('');
    setActivePage({ id: 'home', title: 'Home', subTitle: null });
    setSaveToast(
      res?.connected
        ? 'All changes saved to NeonDB! Returned to normal user interface.'
        : 'Saved in browser cache (set DATABASE_URL in .env to sync NeonDB).'
    );
    window.setTimeout(() => setSaveToast(''), 4500);
  };

  const handleExitWithoutSave = () => {
    updateDraftText(publishedText);
    setDraftImages(publishedImages);
    leaveAdminToNormalUrl('');
    setActivePage({ id: 'home', title: 'Home', subTitle: null });
  };

  const handleResetAll = async () => {
    await clearAllPublishedOverrides();
    updateDraftText({});
    setDraftImages({});
    setPublishedText({});
    setPublishedImages({});
  };

  const changeCount = Object.keys(draftText).length + Object.keys(draftImages).length;
  const activeNavTab = NAV_TAB_IDS.has(activePage.id) ? activePage.id : 'home';
  const ActivePageComponent = PAGE_COMPONENTS[activePage.id] || null;

  const isHomeOverlay = activePage.id === 'home';

  return (
    <CmsContext.Provider value={{ cmsMode: effectiveCmsMode, isAdminEdit: effectiveCmsMode === 'admin-edit' }}>
      {cmsMode !== 'user' && adminAuth.checked && adminAuth.configured && !adminAuth.authenticated && (
        <Suspense fallback={null}>
          <AdminAuthGate
            clientId={adminAuth.clientId}
            passwordEnabled={adminAuth.passwordEnabled}
            googleEnabled={adminAuth.googleEnabled}
            onAuthenticated={(email) =>
              setAdminAuth((prev) => ({ ...prev, authenticated: true, email }))
            }
            onCancel={() => leaveAdminToNormalUrl('')}
          />
        </Suspense>
      )}
      <div
        ref={shellRef}
        className={`site-shell min-h-screen flex flex-col overflow-x-clip ${
          effectiveCmsMode === 'admin-edit' ? 'site-shell--admin-edit' : ''
        } ${effectiveCmsMode === 'admin-edit' && editNavLinks ? 'site-shell--edit-nav' : ''}`}
      >
      {effectiveCmsMode !== 'user' && (
        <Suspense fallback={null}>
          <AdminStudio
            cmsMode={effectiveCmsMode}
            activePage={activePage}
            editNavLinks={editNavLinks}
            onToggleEditNavLinks={() => setEditNavLinks((prev) => !prev)}
            placingTextBox={placingTextBox}
            onTogglePlaceTextBox={() => setPlacingTextBox((prev) => !prev)}
            changeCount={changeCount}
            dbStatus={dbStatus}
            activeFormatState={activeFormatState}
            onApplyTextFormat={handleApplyTextFormat}
            onNavigate={navigateToPage}
            onSwitchMode={setCmsMode}
            onSaveAndExit={handleSaveAndExit}
            onExitWithoutSave={handleExitWithoutSave}
            onResetAll={handleResetAll}
          />
        </Suspense>
      )}

      {saveToast && (
        <div
          className="admin-toast fixed bottom-[22px] right-[22px] z-[1300] px-[18px] py-3 rounded-none bg-sage-900 border border-sage-300 text-white text-[13.5px] font-bold shadow-[0_12px_28px_rgba(0,0,0,0.24)]"
          role="status"
        >
          {saveToast}
        </div>
      )}

      <input
        ref={adminFileInputRef}
        type="file"
        accept="image/*"
        className="hidden"
        aria-label="Replace image from Admin Studio"
        onChange={handleAdminImgFileChange}
      />

      <div className="relative flex-1 flex flex-col">
        <div
          className={
            isHomeOverlay
              ? 'absolute top-0 left-0 right-0 z-40 bg-gradient-to-b from-black/80 via-black/45 to-transparent max-[900px]:relative max-[900px]:bg-black max-[900px]:bg-none'
              : 'relative z-40'
          }
        >
          {isHomeOverlay && <AnnouncementBar onNavigate={navigateToPage} />}
          <TopBar onSelectSection={(id, sub) => navigateToPage(id, sub)} overlayMode={isHomeOverlay} />
          <Header
            onOpenTour={() => navigateToPage('campus-tour')}
            onOpenApply={() => navigateToPage('apply')}
            onOpenNaac={() => navigateToPage('naac')}
            onResetHome={() => navigateToPage('home')}
            mobileMenuOpen={mobileMenuOpen}
            onToggleMobileMenu={() => setMobileMenuOpen((open) => !open)}
            overlayMode={isHomeOverlay}
          />
          <Navbar
            activeTab={activeNavTab}
            onSelectTab={navigateToPage}
            mobileMenuOpen={mobileMenuOpen}
            overlayMode={isHomeOverlay}
          />
        </div>

      <main
        ref={mainShellRef}
        className={`site-main-shell relative flex-1 flex flex-col ${
          placingTextBox ? 'cursor-crosshair' : ''
        }`}
      >
        {(activeCustomBoxes.length > 0 || cmsMode === 'admin-edit') && (
          <Suspense fallback={null}>
            <CustomTextBoxesLayer
              boxes={activeCustomBoxes}
              isAdminEdit={cmsMode === 'admin-edit'}
              activeBoxId={activeCustomBoxId}
              pendingFocusBoxId={pendingFocusBoxId}
              containerRef={mainShellRef}
              onClearPendingFocus={() => setPendingFocusBoxId(null)}
              onFocusBox={handleFocusCustomBox}
              onBlurBox={handleBlurCustomBox}
              onChangeBoxContent={handleChangeCustomBoxContent}
              onMoveBox={handleMoveCustomBox}
              onResizeBox={handleResizeCustomBox}
              onDeleteBox={handleDeleteCustomBox}
            />
          </Suspense>
        )}
        {activePage.id === 'home' ? (
          <>
            {cmsMode !== 'admin-edit' && <ScrollProgressRail />}
            <HeroSection
              activeSlide={activeSlide}
              onPrevSlide={handlePrevSlide}
              onNextSlide={handleNextSlide}
              onSelectSlide={setActiveSlide}
              onExplorePrograms={(target) => navigateToPage(target)}
            />
            <CampusExplorer3D onNavigate={navigateToPage} />
            <AcademicsFinder3D onNavigate={navigateToPage} />
            <SpotlightSection
              onSelectSpotlight={navigateToSpotlight}
              onNavigate={navigateToPage}
            />
            <NewsSection3D onNavigate={navigateToPage} />
            <ResearchPlacements3D onNavigate={navigateToPage} />
          </>
        ) : ActivePageComponent ? (
          <Suspense
            fallback={
              <div className="py-20 text-center text-[14px] font-semibold text-black">
                Loading page...
              </div>
            }
          >
            <ActivePageComponent
              page={activePage}
              onBackHome={() => navigateToPage('home')}
            />
          </Suspense>
        ) : null}
      </main>
      </div>

      <Footer onNavigate={navigateToPage} />
      {effectiveCmsMode === 'user' && <CookieBanner />}

      {pendingAdminCrop && (
        <Suspense fallback={null}>
          <ImageCropModal
            open={Boolean(pendingAdminCrop)}
            src={pendingAdminCrop?.src || ''}
            title="Crop & Fit Uploaded Image"
            defaultAspect="4 / 3"
            onApply={(cropped) => {
              if (pendingAdminCrop?.key && cropped) {
                setDraftImages((prev) => ({ ...prev, [pendingAdminCrop.key]: cropped }));
              }
              setPendingAdminCrop(null);
            }}
            onCancel={() => setPendingAdminCrop(null)}
          />
        </Suspense>
      )}
      </div>
    </CmsContext.Provider>
  );
}
