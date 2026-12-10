import { useCallback, useEffect, useRef, useState } from 'react';
import TopBar from './components/TopBar';
import Header from './components/Header';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import SpotlightSection from './components/SpotlightSection';
import Footer from './components/Footer';
import AdminStudio from './components/AdminStudio';
import SplashScreen from './components/SplashScreen';
import { CmsContext } from './utils/CmsContext';
import { PAGE_COMPONENTS } from './pages';
import { HERO_SLIDES, NAV_ITEMS, PAGE_TITLES, SPOTLIGHT_ITEMS } from './data/siteData';
import {
  applyCmsOverrides,
  checkDbHealth,
  clearAllPublishedOverrides,
  fetchPublishedFromDb,
  getElementCmsKey,
  getPageScope,
  isEditableImageElement,
  isEditableLeafElement,
  loadPublishedImageOverrides,
  loadPublishedTextOverrides,
  savePublishedOverrides,
} from './utils/cmsStore';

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
    : [];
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

export default function App() {
  const [activePage, setActivePage] = useState(resolvePageFromHash);
  const [showSplash, setShowSplash] = useState(() => !isAdminUrl());
  const [activeSlide, setActiveSlide] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [cmsMode, setCmsMode] = useState(() => (isAdminUrl() ? 'admin-edit' : 'user'));
  const [editNavLinks, setEditNavLinks] = useState(false);
  const [publishedText, setPublishedText] = useState(loadPublishedTextOverrides);
  const [publishedImages, setPublishedImages] = useState({});
  const [draftText, setDraftText] = useState(loadPublishedTextOverrides);
  const [draftImages, setDraftImages] = useState({});
  const [dbStatus, setDbStatus] = useState({ checked: false, connected: false, reason: '' });
  const [saveToast, setSaveToast] = useState('');

  const shellRef = useRef(null);
  const adminFileInputRef = useRef(null);
  const pendingImgKeyRef = useRef(null);
  const applyingOverridesRef = useRef(false);

  const pageScope = getPageScope(activePage);
  const activeTextMap = cmsMode === 'user' ? publishedText : draftText;
  const activeImageMap = cmsMode === 'user' ? publishedImages : draftImages;

  // Hydrate published CMS & image overrides from NeonDB first, then IndexedDB fallback
  useEffect(() => {
    let active = true;

    loadPublishedImageOverrides().then((imgMap) => {
      if (!active || !imgMap) return;
      setPublishedImages(imgMap);
      setDraftImages((prev) => (Object.keys(prev).length ? prev : imgMap));
    });

    checkDbHealth().then((health) => {
      if (!active) return;
      setDbStatus({
        checked: true,
        connected: Boolean(health?.connected),
        reason: health?.reason || health?.error || '',
      });
    });

    fetchPublishedFromDb().then((remote) => {
      if (!active || !remote?.connected) return;
      if (remote.textOverrides) {
        setPublishedText(remote.textOverrides);
        setDraftText(remote.textOverrides);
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
    if (cmsMode === 'admin-edit') {
      document.title = 'Admin Studio — Amrita Sai Institute of Science & Technology';
    } else if (cmsMode === 'admin-view') {
      document.title = 'Preview View (Admin) — Amrita Sai Institute of Science & Technology';
    } else {
      document.title = 'Amrita Sai Institute of Science & Technology (Autonomous)';
    }
  }, [cmsMode]);

  // Hero 2-second carousel (pauses while actively editing in admin-edit so text/image edits don't jump)
  useEffect(() => {
    if (activePage.id !== 'home' || cmsMode === 'admin-edit') return undefined;
    const timer = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 2000);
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

  useEffect(() => {
    runApplyOverrides();
    if (!shellRef.current) return undefined;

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
  }, [runApplyOverrides, activePage, activeSlide, cmsMode]);

  // Inline capture-phase text & image editing when in Admin Edit mode
  useEffect(() => {
    const shell = shellRef.current;
    if (!shell || cmsMode !== 'admin-edit') return undefined;

    const handleCaptureClick = (e) => {
      const target = e.target;
      if (!target || target.nodeType !== 1) return;

      // Never intercept the Admin Bar itself, ImageSlot, DocumentSlot, PdfCard, hero photo buttons, or form controls
      if (
        target.closest(
          '.admin-bar, .image-slot, .doc-slot, .doc-inline-slot, .pdf-card-wrap, .page-hero__admin-actions, .hero__admin-controls'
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

      e.preventDefault();
      e.stopPropagation();

      if (editableEl.dataset.cmsOrig === undefined) {
        editableEl.dataset.cmsOrig = editableEl.innerText;
      }

      const key = getElementCmsKey(editableEl, pageScope);
      if (!key) return;

      editableEl.setAttribute('contenteditable', 'true');
      editableEl.dataset.cmsActive = 'true';
      editableEl.focus();

      const commitEdit = () => {
        editableEl.removeAttribute('contenteditable');
        delete editableEl.dataset.cmsActive;
        editableEl.removeEventListener('blur', handleBlur);
        editableEl.removeEventListener('keydown', handleKeyDown);

        const nextVal = editableEl.innerText;
        const origVal = editableEl.dataset.cmsOrig ?? '';

        setDraftText((prev) => {
          const next = { ...prev };
          if (nextVal === origVal) {
            delete next[key];
          } else {
            next[key] = { value: nextVal, orig: origVal };
          }
          return next;
        });
      };

      const handleBlur = () => commitEdit();

      const handleKeyDown = (ke) => {
        if (ke.key === 'Escape') {
          ke.preventDefault();
          if (editableEl.dataset.cmsOrig !== undefined) {
            editableEl.innerText = editableEl.dataset.cmsOrig;
          }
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
    };

    shell.addEventListener('click', handleCaptureClick, true);
    return () => {
      shell.removeEventListener('click', handleCaptureClick, true);
    };
  }, [cmsMode, editNavLinks, pageScope]);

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
      setDraftImages((prev) => ({ ...prev, [key]: result }));
    };
    reader.readAsDataURL(file);
  };

  const navigateToPage = (sectionId, subTitle = null) => {
    setMobileMenuOpen(false);

    if (sectionId === 'home') {
      window.location.hash = 'home';
      setActivePage({ id: 'home', title: 'Home', subTitle: null });
      window.scrollTo({ top: 0, behavior: 'auto' });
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
    const res = await savePublishedOverrides(draftText, draftImages);
    setPublishedText(draftText);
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
    setDraftText(publishedText);
    setDraftImages(publishedImages);
    leaveAdminToNormalUrl('');
    setActivePage({ id: 'home', title: 'Home', subTitle: null });
  };

  const handleResetAll = async () => {
    await clearAllPublishedOverrides();
    setDraftText({});
    setDraftImages({});
    setPublishedText({});
    setPublishedImages({});
  };

  const handleSplashComplete = useCallback(() => {
    setShowSplash(false);
  }, []);

  const changeCount = Object.keys(draftText).length + Object.keys(draftImages).length;
  const activeNavTab = NAV_TAB_IDS.has(activePage.id) ? activePage.id : 'home';
  const ActivePageComponent = PAGE_COMPONENTS[activePage.id] || null;

  return (
    <CmsContext.Provider value={{ cmsMode, isAdminEdit: cmsMode === 'admin-edit' }}>
      {showSplash && <SplashScreen onComplete={handleSplashComplete} />}
      <div
        ref={shellRef}
        className={`site-shell min-h-screen flex flex-col ${
          cmsMode === 'admin-edit' ? 'site-shell--admin-edit' : ''
        } ${cmsMode === 'admin-edit' && editNavLinks ? 'site-shell--edit-nav' : ''}`}
      >
      {cmsMode !== 'user' && (
        <AdminStudio
          cmsMode={cmsMode}
          activePage={activePage}
          editNavLinks={editNavLinks}
          onToggleEditNavLinks={() => setEditNavLinks((prev) => !prev)}
          changeCount={changeCount}
          dbStatus={dbStatus}
          onNavigate={navigateToPage}
          onSwitchMode={setCmsMode}
          onSaveAndExit={handleSaveAndExit}
          onExitWithoutSave={handleExitWithoutSave}
          onResetAll={handleResetAll}
        />
      )}

      {saveToast && (
        <div
          className="admin-toast fixed bottom-[22px] right-[22px] z-[1300] px-[18px] py-3 rounded-[10px] bg-sage-900 border border-sage-300 text-white text-[13.5px] font-bold shadow-[0_12px_28px_rgba(0,0,0,0.24)]"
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

      <TopBar onSelectSection={(id) => navigateToPage(id)} />
      <Header
        onOpenTour={() => navigateToPage('campus-tour')}
        onOpenApply={() => navigateToPage('apply')}
        onResetHome={() => navigateToPage('home')}
        mobileMenuOpen={mobileMenuOpen}
        onToggleMobileMenu={() => setMobileMenuOpen((open) => !open)}
      />
      <Navbar
        activeTab={activeNavTab}
        onSelectTab={navigateToPage}
        mobileMenuOpen={mobileMenuOpen}
      />

      <main className="site-main-shell flex-1 flex flex-col">
        {activePage.id === 'home' ? (
          <>
            <HeroSection
              activeSlide={activeSlide}
              onPrevSlide={handlePrevSlide}
              onNextSlide={handleNextSlide}
              onSelectSlide={setActiveSlide}
              onExplorePrograms={(target) => navigateToPage(target)}
            />
            <SpotlightSection onSelectSpotlight={navigateToSpotlight} />
          </>
        ) : ActivePageComponent ? (
          <ActivePageComponent
            page={activePage}
            onBackHome={() => navigateToPage('home')}
          />
        ) : null}
      </main>

      <Footer onNavigate={navigateToPage} />
      </div>
    </CmsContext.Provider>
  );
}
