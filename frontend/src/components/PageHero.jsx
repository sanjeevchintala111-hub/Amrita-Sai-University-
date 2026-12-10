import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, RotateCcw, Upload } from 'lucide-react';
import { deleteMediaItem, getMediaItem, saveMediaItem } from '../utils/mediaStore';
import { useCms } from '../utils/CmsContext';

const HERO_IMG_PREFIX = 'asist_page_hero_v1_';

export default function PageHero({
  title,
  subtitle,
  eyebrow,
  heroImage,
  heroPosition = 'center center',
  onBackHome,
  subTabs = [],
  activeSubTab,
  onSelectSubTab,
}) {
  const { isAdminEdit } = useCms();
  const inputRef = useRef(null);
  const heroKey = `${HERO_IMG_PREFIX}${(title || 'page')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')}`;
  const [customHeroSrc, setCustomHeroSrc] = useState('');

  useEffect(() => {
    let active = true;
    setCustomHeroSrc('');
    getMediaItem(heroKey).then((val) => {
      if (active && typeof val === 'string' && val) {
        setCustomHeroSrc(val);
      }
    });
    return () => {
      active = false;
    };
  }, [heroKey]);

  const handleHeroFile = (file) => {
    if (!file || !file.type.startsWith('image/')) return;
    const reader = new FileReader();
    reader.onload = () => {
      const result = typeof reader.result === 'string' ? reader.result : '';
      if (!result) return;
      setCustomHeroSrc(result);
      saveMediaItem(heroKey, result);
    };
    reader.readAsDataURL(file);
  };

  const handleResetHero = () => {
    setCustomHeroSrc('');
    if (inputRef.current) inputRef.current.value = '';
    deleteMediaItem(heroKey);
  };

  const displayHeroImage = customHeroSrc || heroImage;

  return (
    <>
      <section
        className={`page-hero ${displayHeroImage ? 'page-hero--photo' : ''}`}
        aria-label={title}
      >
        {isAdminEdit && (
          <input
            ref={inputRef}
            type="file"
            accept="image/*"
            className="image-slot__input"
            aria-label={`Upload hero photo for ${title}`}
            onChange={(e) => handleHeroFile(e.target.files?.[0])}
          />
        )}

        {displayHeroImage ? (
          <>
            <img
              src={displayHeroImage}
              alt={title}
              className="page-hero__bg-img"
              style={{ objectPosition: heroPosition }}
            />
            <div className="page-hero__photo-scrim" aria-hidden="true" />
          </>
        ) : (
          <div className="page-hero__grid-bg" aria-hidden="true" />
        )}

        <div className="container page-hero__inner">
          <div className="page-hero__top-row">
            <button type="button" className="page-hero__back" onClick={onBackHome}>
              <ArrowLeft size={14} strokeWidth={2} />
              <span>Back to Home</span>
            </button>

            {isAdminEdit && (
              <div className="page-hero__admin-actions">
                <button
                  type="button"
                  className="page-hero__admin-btn"
                  onClick={() => inputRef.current?.click()}
                >
                  <Upload size={13} />
                  <span>{customHeroSrc ? 'Replace Hero Photo' : 'Upload Hero Photo'}</span>
                </button>
                {customHeroSrc && (
                  <button
                    type="button"
                    className="page-hero__admin-btn page-hero__admin-btn--reset"
                    onClick={handleResetHero}
                    title="Restore default hero photo"
                  >
                    <RotateCcw size={13} />
                  </button>
                )}
              </div>
            )}
          </div>

          <div className="page-hero__center">
            {eyebrow && <p className="page-hero__eyebrow">{eyebrow}</p>}
            <h1 className="page-hero__title">{title}</h1>
            {subtitle && <p className="page-hero__subtitle">{subtitle}</p>}
          </div>
        </div>
      </section>

      {subTabs.length > 0 && (
        <div className="subpage-tabs-bar">
          <div className="container subpage-tabs-bar__inner" role="tablist">
            {subTabs.map((tab) => {
              const isActive = activeSubTab === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`subpage-tab ${isActive ? 'subpage-tab--active' : ''}`}
                  onClick={() => onSelectSubTab(tab)}
                >
                  {tab}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </>
  );
}
