import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, RotateCcw, Upload } from 'lucide-react';
import { deleteMediaItem, getMediaItem, saveMediaItem } from '../utils/mediaStore';
import { useCms } from '../utils/CmsContext';
import { TW } from '../utils/tw';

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
        className={`relative text-white overflow-hidden border-b border-sage-300 ${
          displayHeroImage
            ? 'bg-sage-900 pt-[26px] pb-[44px]'
            : 'bg-sage-700 pt-[28px] pb-[46px]'
        }`}
        aria-label={title}
      >
        {isAdminEdit && (
          <input
            ref={inputRef}
            type="file"
            accept="image/*"
            className="hidden"
            aria-label={`Upload hero photo for ${title}`}
            onChange={(e) => handleHeroFile(e.target.files?.[0])}
          />
        )}

        {displayHeroImage ? (
          <>
            <img
              src={displayHeroImage}
              alt={title}
              className="absolute inset-0 w-full h-full object-cover block"
              style={{ objectPosition: heroPosition }}
            />
            <div
              className="absolute inset-0 pointer-events-none bg-[linear-gradient(180deg,rgba(0,0,0,0.22)_0%,rgba(0,0,0,0.28)_50%,rgba(0,0,0,0.38)_100%)]"
              aria-hidden="true"
            />
          </>
        ) : (
          <div
            className="absolute inset-0 pointer-events-none bg-[linear-gradient(to_right,rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[length:36px_36px]"
            aria-hidden="true"
          />
        )}

        <div className={`${TW.container} relative z-[2]`}>
          <div className="mb-[18px] flex items-center justify-between flex-wrap gap-2.5">
            <button
              type="button"
              className="inline-flex items-center gap-[7px] px-[13px] py-1.5 rounded-md border border-white/24 bg-white/8 text-slate-100 text-[12.5px] font-medium transition-colors duration-150 hover:bg-white/16"
              onClick={onBackHome}
            >
              <ArrowLeft size={14} strokeWidth={2} />
              <span>Back to Home</span>
            </button>

            {isAdminEdit && (
              <div className="page-hero__admin-actions inline-flex items-center gap-1.5">
                <button
                  type="button"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-sage-300 bg-sage-50 text-ink-900 text-[12px] font-bold hover:bg-white"
                  onClick={() => inputRef.current?.click()}
                >
                  <Upload size={13} />
                  <span>{customHeroSrc ? 'Replace Hero Photo' : 'Upload Hero Photo'}</span>
                </button>
                {customHeroSrc && (
                  <button
                    type="button"
                    className="inline-flex items-center gap-1.5 px-[9px] py-1.5 rounded-md border border-sage-300 bg-sage-50 text-ink-900 text-[12px] font-bold hover:bg-white"
                    onClick={handleResetHero}
                    title="Restore default hero photo"
                  >
                    <RotateCcw size={13} />
                  </button>
                )}
              </div>
            )}
          </div>

          <div className="text-center max-w-[820px] mx-auto">
            {eyebrow && (
              <p className="m-0 mb-2.5 text-[11px] font-bold tracking-[0.16em] uppercase text-sage-100">
                {eyebrow}
              </p>
            )}
            <h1 className="m-0 font-lato text-[clamp(26px,3vw,38px)] font-bold leading-[1.2] text-white [text-shadow:0_2px_12px_rgba(0,0,0,0.45)]">
              {title}
            </h1>
            {subtitle && (
              <p className="mt-3 mx-auto mb-0 text-[15px] leading-[1.55] text-white/95 max-w-[660px] [text-shadow:0_1px_8px_rgba(0,0,0,0.45)]">
                {subtitle}
              </p>
            )}
          </div>
        </div>
      </section>

      {subTabs.length > 0 && (
        <div className="bg-sage-50 border-b border-sage-300 py-3">
          <div className={`${TW.container} flex flex-wrap gap-2`} role="tablist">
            {subTabs.map((tab) => {
              const isActive = activeSubTab === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`px-3.5 py-[7px] rounded-none border text-[12.5px] font-semibold transition-all duration-150 ${
                    isActive
                      ? 'bg-sage-700 border-sage-700 text-white'
                      : 'border-sage-300 bg-white text-ink-900 hover:border-sage-700 hover:bg-sage-100'
                  }`}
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
