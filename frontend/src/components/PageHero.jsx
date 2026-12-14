import { useEffect, useRef, useState } from 'react';
import { Crop, RotateCcw, Upload } from 'lucide-react';
import { deleteMediaItem, getMediaItem, saveMediaItem } from '../utils/mediaStore';
import { useCms } from '../utils/CmsContext';
import HeroBackdrop3D from './HeroBackdrop3D';
import ImageCropModal from './ImageCropModal';
import { TW } from '../utils/tw';

const HERO_IMG_PREFIX = 'asist_page_hero_v1_';

export default function PageHero({
  title,
  subtitle,
  eyebrow,
  heroImage,
  heroPosition = 'center center',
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
  const [cropHeroSrc, setCropHeroSrc] = useState('');
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, tx: 0, ty: 0 });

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

  const applyCroppedHero = (result) => {
    if (!result) return;
    setCustomHeroSrc(result);
    setCropHeroSrc('');
    saveMediaItem(heroKey, result);
  };

  const handleHeroFile = (file) => {
    if (!file || !file.type.startsWith('image/')) return;
    const reader = new FileReader();
    reader.onload = () => {
      const result = typeof reader.result === 'string' ? reader.result : '';
      if (!result) return;
      setCropHeroSrc(result);
    };
    reader.readAsDataURL(file);
  };

  const handleResetHero = () => {
    setCustomHeroSrc('');
    if (inputRef.current) inputRef.current.value = '';
    deleteMediaItem(heroKey);
  };

  const displayHeroImage = customHeroSrc || heroImage;

  const handleMouseMove = (e) => {
    if (isAdminEdit) return;
    const rect = e.currentTarget.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rx: Number((-ny * 4).toFixed(2)),
      ry: Number((nx * 5).toFixed(2)),
      tx: Number((nx * -10).toFixed(1)),
      ty: Number((ny * -6).toFixed(1)),
    });
  };

  return (
    <>
      <section
        className={`relative text-white overflow-hidden border-b-2 border-[#df6500] min-h-[480px] max-[900px]:min-h-[360px] max-[560px]:min-h-[280px] flex items-center py-[72px] ${
          displayHeroImage ? 'bg-black' : 'bg-[#cc0000]'
        }`}
        aria-label={title}
        onMouseMove={handleMouseMove}
        onMouseLeave={() => setTilt({ rx: 0, ry: 0, tx: 0, ty: 0 })}
      >
        {!isAdminEdit && <HeroBackdrop3D className="opacity-55" />}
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
              className="absolute inset-0 w-full h-full object-cover block transition-transform duration-300 ease-out"
              style={{
                objectPosition: heroPosition,
                transform: isAdminEdit
                  ? undefined
                  : `scale(1.04) translate3d(${tilt.tx}px, ${tilt.ty}px, 0)`,
              }}
            />
            <div
              className="absolute inset-0 pointer-events-none bg-[linear-gradient(180deg,rgba(0,0,0,0.34)_0%,rgba(0,0,0,0.42)_50%,rgba(0,0,0,0.65)_100%)]"
              aria-hidden="true"
            />
          </>
        ) : (
          <div
            className="absolute inset-0 pointer-events-none bg-[linear-gradient(to_right,rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[length:36px_36px]"
            aria-hidden="true"
          />
        )}

        <div className={`${TW.container} relative z-[5]`}>
          {isAdminEdit && (
            <div className="mb-3 flex items-center justify-end flex-wrap gap-2.5">
              <div className="page-hero__admin-actions inline-flex items-center gap-1.5">
                {displayHeroImage && (
                  <button
                    type="button"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-none border border-white/60 bg-[#df6500] text-white text-[12px] font-bold hover:bg-[#cc0000]"
                    onClick={() => setCropHeroSrc(displayHeroImage)}
                  >
                    <Crop size={13} />
                    <span>Crop / Fit</span>
                  </button>
                )}
                <button
                  type="button"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-none border border-sage-300 bg-sage-50 text-black text-[12px] font-bold hover:bg-white"
                  onClick={() => inputRef.current?.click()}
                >
                  <Upload size={13} />
                  <span>{customHeroSrc ? 'Replace Hero Photo' : 'Upload Hero Photo'}</span>
                </button>
                {customHeroSrc && (
                  <button
                    type="button"
                    className="inline-flex items-center gap-1.5 px-[9px] py-1.5 rounded-none border border-sage-300 bg-sage-50 text-ink-900 text-[12px] font-bold hover:bg-white"
                    onClick={handleResetHero}
                    title="Restore default hero photo"
                  >
                    <RotateCcw size={13} />
                  </button>
                )}
              </div>
            </div>
          )}

          <div
            className="text-center max-w-[820px] mx-auto transition-transform duration-250 ease-out"
            style={
              isAdminEdit
                ? undefined
                : {
                    transform: `perspective(1000px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) translateZ(18px)`,
                    transformStyle: 'preserve-3d',
                  }
            }
          >
            {eyebrow && (
              <p className="m-0 mb-2.5 text-[11px] font-bold tracking-[0.16em] uppercase text-sage-100 [text-shadow:0_1px_8px_rgba(0,0,0,0.45)]">
                {eyebrow}
              </p>
            )}
            <h1 className="m-0 font-serif text-[clamp(28px,3.2vw,42px)] font-bold leading-[1.18] text-white [text-shadow:0_4px_18px_rgba(0,0,0,0.45)]">
              {title}
            </h1>
            {subtitle && (
              <p className="mt-3 mx-auto mb-0 text-[15px] leading-[1.58] text-white/95 max-w-[660px] [text-shadow:0_1px_10px_rgba(0,0,0,0.45)]">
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
      <ImageCropModal
        open={Boolean(cropHeroSrc)}
        src={cropHeroSrc}
        title={`Crop & Fit — ${title}`}
        defaultAspect="21 / 9"
        onApply={applyCroppedHero}
        onCancel={() => setCropHeroSrc('')}
      />
    </>
  );
}
