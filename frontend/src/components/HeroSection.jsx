import { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Crop,
  MapPin,
  RotateCcw,
  Upload,
} from 'lucide-react';
import { HERO_SLIDES } from '../data/siteData';
import { deleteMediaItem, getMediaItem, saveMediaItem } from '../utils/mediaStore';
import { useCms } from '../utils/CmsContext';
import ImageCropModal from './ImageCropModal';
import { TW } from '../utils/tw';

const TRANSITION_EFFECTS = ['slide', 'cube', 'depth'];
const SLIDE_STORAGE_PREFIX = 'asist_hero_slide_v1_';

function getSlideAnimationClass(isCurrent, transitionState) {
  if (isCurrent) {
    if (transitionState.prev === null) return 'z-[2]';
    if (transitionState.effect === 'slide') {
      return transitionState.direction === 'prev'
        ? 'z-[3] animate-[heroSlideInPrev_0.72s_cubic-bezier(0.22,1,0.36,1)_forwards]'
        : 'z-[3] animate-[heroSlideInNext_0.72s_cubic-bezier(0.22,1,0.36,1)_forwards]';
    }
    if (transitionState.effect === 'cube') {
      return transitionState.direction === 'prev'
        ? 'z-[3] origin-right animate-[heroCubeInPrev_0.78s_cubic-bezier(0.25,0.8,0.25,1)_forwards]'
        : 'z-[3] origin-left animate-[heroCubeInNext_0.78s_cubic-bezier(0.25,0.8,0.25,1)_forwards]';
    }
    return 'z-[3] animate-[heroDepthIn_0.76s_cubic-bezier(0.22,1,0.36,1)_forwards]';
  }

  if (transitionState.effect === 'slide') {
    return transitionState.direction === 'prev'
      ? 'z-[2] animate-[heroSlideOutPrev_0.72s_cubic-bezier(0.22,1,0.36,1)_forwards]'
      : 'z-[2] animate-[heroSlideOutNext_0.72s_cubic-bezier(0.22,1,0.36,1)_forwards]';
  }
  if (transitionState.effect === 'cube') {
    return transitionState.direction === 'prev'
      ? 'z-[2] origin-left animate-[heroCubeOutPrev_0.78s_cubic-bezier(0.25,0.8,0.25,1)_forwards]'
      : 'z-[2] origin-right animate-[heroCubeOutNext_0.78s_cubic-bezier(0.25,0.8,0.25,1)_forwards]';
  }
  return 'z-[2] animate-[heroDepthOut_0.76s_cubic-bezier(0.22,1,0.36,1)_forwards]';
}

export default function HeroSection({
  activeSlide,
  onPrevSlide,
  onNextSlide,
  onSelectSlide,
  onExplorePrograms,
}) {
  const { isAdminEdit } = useCms();
  const prevSlideRef = useRef(activeSlide);
  const stepRef = useRef(0);
  const inputRef = useRef(null);
  const [customSlideImgs, setCustomSlideImgs] = useState({});
  const [cropSlideSrc, setCropSlideSrc] = useState('');
  const [parallax, setParallax] = useState({ rx: 0, ry: 0, tx: 0, ty: 0 });
  const [transitionState, setTransitionState] = useState({
    prev: null,
    effect: 'slide',
    direction: 'next',
    key: 0,
  });

  useEffect(() => {
    let active = true;
    Promise.all(
      HERO_SLIDES.map(async (slide) => {
        const val = await getMediaItem(`${SLIDE_STORAGE_PREFIX}${slide.id}`);
        return [slide.id, typeof val === 'string' ? val : ''];
      })
    ).then((entries) => {
      if (!active) return;
      const map = {};
      entries.forEach(([id, src]) => {
        if (src) map[id] = src;
      });
      setCustomSlideImgs(map);
    });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    const prev = prevSlideRef.current;
    if (prev === activeSlide) return;

    const total = HERO_SLIDES.length;
    const isBackward =
      (prev - 1 + total) % total === activeSlide &&
      !(prev === 0 && activeSlide === total - 1 && total === 2);
    const direction = isBackward ? 'prev' : 'next';
    const effect = TRANSITION_EFFECTS[stepRef.current % TRANSITION_EFFECTS.length];

    stepRef.current += 1;
    prevSlideRef.current = activeSlide;

    setTransitionState((state) => ({
      prev,
      effect,
      direction,
      key: state.key + 1,
    }));
  }, [activeSlide]);

  const currentSlide = HERO_SLIDES[activeSlide] || HERO_SLIDES[0];

  const applyCroppedSlide = (result) => {
    if (!result) return;
    const slideId = currentSlide.id;
    setCustomSlideImgs((prev) => ({ ...prev, [slideId]: result }));
    setCropSlideSrc('');
    saveMediaItem(`${SLIDE_STORAGE_PREFIX}${slideId}`, result);
  };

  const handleSlideUpload = (file) => {
    if (!file || !file.type.startsWith('image/')) return;
    const reader = new FileReader();
    reader.onload = () => {
      const result = typeof reader.result === 'string' ? reader.result : '';
      if (!result) return;
      setCropSlideSrc(result);
    };
    reader.readAsDataURL(file);
  };

  const handleSlideReset = () => {
    const slideId = currentSlide.id;
    setCustomSlideImgs((prev) => {
      const next = { ...prev };
      delete next[slideId];
      return next;
    });
    deleteMediaItem(`${SLIDE_STORAGE_PREFIX}${slideId}`);
  };

  const handleHeroMouseMove = (e) => {
    if (isAdminEdit) return;
    const rect = e.currentTarget.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setParallax({
      rx: Number((-ny * 4.5).toFixed(2)),
      ry: Number((nx * 5.5).toFixed(2)),
      tx: Number((nx * -12).toFixed(1)),
      ty: Number((ny * -8).toFixed(1)),
    });
  };

  const resetParallax = () => setParallax({ rx: 0, ry: 0, tx: 0, ty: 0 });

  const arrowBtnClass =
    'absolute top-[45%] -translate-y-1/2 z-[15] w-[40px] h-[40px] max-[560px]:w-8 max-[560px]:h-8 rounded-full bg-black/65 border border-white/40 text-white flex items-center justify-center backdrop-blur-[4px] transition-all duration-150 hover:bg-[#df6500] hover:border-[#df6500] hover:scale-105';

  return (
    <section id="sec-hero" className="relative w-full bg-black" aria-label="Campus spotlight">
      <div
        className="relative w-full h-[88vh] min-h-[680px] max-h-[940px] max-[900px]:h-[560px] max-[900px]:min-h-[520px] max-[560px]:h-[470px] max-[560px]:min-h-[450px] overflow-hidden bg-navy-950"
        onMouseMove={handleHeroMouseMove}
        onMouseLeave={resetParallax}
      >
        {isAdminEdit && (
          <input
            ref={inputRef}
            type="file"
            accept="image/*"
            className="hidden"
            aria-label={`Upload hero photo for slide ${activeSlide + 1}`}
            onChange={(e) => {
              handleSlideUpload(e.target.files?.[0]);
              e.target.value = '';
            }}
          />
        )}

        <div className="relative w-full h-full [perspective:1400px] [transform-style:preserve-3d]">
          {HERO_SLIDES.map((slide, idx) => {
            const isCurrent = idx === activeSlide;
            const isExiting = idx === transitionState.prev && transitionState.prev !== activeSlide;

            if (!isCurrent && !isExiting) return null;

            const stateClass = getSlideAnimationClass(isCurrent, transitionState);
            const displayImg = customSlideImgs[slide.id] || slide.image;

            return (
              <div
                key={`${slide.id}-${isCurrent || isExiting ? transitionState.key : 'idle'}`}
                className={`absolute inset-0 w-full h-full [backface-visibility:hidden] will-change-[transform,opacity] ${stateClass}`}
              >
                <img
                  src={displayImg}
                  alt={slide.badge}
                  className="absolute inset-0 w-full h-full object-cover object-[center_42%] transition-transform duration-300 ease-out"
                  style={{
                    objectPosition: slide.imagePosition,
                    transform: isAdminEdit
                      ? undefined
                      : `scale(1.04) translate3d(${parallax.tx}px, ${parallax.ty}px, 0)`,
                  }}
                />
                <div
                  className="absolute inset-0 pointer-events-none bg-[linear-gradient(95deg,rgba(0,0,0,0.78)_0%,rgba(0,0,0,0.42)_44%,rgba(0,0,0,0.06)_78%)]"
                  aria-hidden="true"
                />

                <div className={`${TW.container} relative z-10 h-full flex items-center`}>
                  <div
                    className="max-w-[520px] pl-6 max-[900px]:px-9 transition-transform duration-250 ease-out"
                    style={
                      isAdminEdit
                        ? undefined
                        : {
                            transform: `perspective(1000px) rotateX(${parallax.rx}deg) rotateY(${parallax.ry}deg) translateZ(24px)`,
                            transformStyle: 'preserve-3d',
                          }
                    }
                  >
                    <div className="inline-flex items-center gap-2.5 mb-3">
                      <span className="w-5 h-[2px] bg-[#df6500]" aria-hidden="true" />
                      <span className="text-[11px] font-bold tracking-[0.18em] uppercase text-white [text-shadow:0_1px_6px_rgba(0,0,0,0.45)]">
                        {slide.eyebrow}
                      </span>
                    </div>

                    <h2 className="m-0 mb-3 font-serif text-[clamp(30px,3.6vw,48px)] max-[560px]:text-[25px] font-bold leading-[1.12] text-white tracking-[-0.015em] [text-shadow:0_4px_20px_rgba(0,0,0,0.4)]">
                      {slide.titleLine1}
                      <br />
                      {slide.titleLine2}
                    </h2>

                    <p className="m-0 mb-6 text-[14.5px] leading-[1.6] text-[#eeeeee] max-w-[430px] font-normal [text-shadow:0_1px_10px_rgba(0,0,0,0.45)]">
                      {slide.subtitle}
                    </p>

                    <div className="flex items-center flex-wrap gap-3">
                      <button
                        type="button"
                        className="inline-flex items-center gap-2 bg-[#df6500] text-white border border-[#df6500] px-5 py-3 text-[13px] font-bold shadow-[0_10px_24px_rgba(0,0,0,0.3)] transition-all duration-150 hover:bg-[#cc0000] hover:border-[#cc0000] hover:-translate-y-0.5"
                        onClick={() => onExplorePrograms(slide.ctaTarget)}
                      >
                        <span>{slide.ctaLabel}</span>
                        <ArrowRight size={15} strokeWidth={2.2} />
                      </button>

                      <button
                        type="button"
                        className="inline-flex items-center gap-2 bg-black/55 backdrop-blur-xs text-white border border-white/60 px-4 py-3 text-[13px] font-semibold transition-all duration-150 hover:bg-white hover:text-black"
                        onClick={() => {
                          document.getElementById('sec-campus-3d')?.scrollIntoView({ behavior: 'smooth' });
                        }}
                      >
                        <span>Explore 3D Campus</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <button
          type="button"
          className={`${arrowBtnClass} left-5 max-[560px]:left-2.5`}
          aria-label="Previous slide"
          onClick={onPrevSlide}
        >
          <ChevronLeft size={18} strokeWidth={1.8} />
        </button>

        <button
          type="button"
          className={`${arrowBtnClass} right-5 max-[560px]:right-2.5`}
          aria-label="Next slide"
          onClick={onNextSlide}
        >
          <ChevronRight size={18} strokeWidth={1.8} />
        </button>

        <div
          className="absolute bottom-6 left-1/2 -translate-x-1/2 z-[15] flex items-center gap-[7px]"
          role="tablist"
          aria-label="Hero slides"
        >
          {HERO_SLIDES.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={idx === activeSlide}
              aria-label={`Slide ${idx + 1}`}
              className={`h-1.5 p-0 border-0 rounded-full transition-[width,background-color] duration-250 ${
                idx === activeSlide ? 'w-[24px] bg-[#df6500]' : 'w-1.5 bg-white/55 hover:bg-white'
              }`}
              onClick={() => onSelectSlide(idx)}
            />
          ))}
        </div>

        <div className="absolute right-6 bottom-[18px] z-[15] flex items-center flex-wrap gap-2">
          {isAdminEdit && (
            <div className="hero__admin-controls inline-flex items-center gap-1.5">
              <button
                type="button"
                className="inline-flex items-center gap-1.5 px-3 py-[7px] rounded-none border border-white/60 bg-[#df6500] text-white text-[11.5px] font-bold shadow-[0_4px_12px_rgba(0,0,0,0.18)] transition-colors duration-150 hover:bg-[#cc0000]"
                onClick={() => setCropSlideSrc(customSlideImgs[currentSlide.id] || currentSlide.image)}
              >
                <Crop size={13} />
                <span>Crop / Fit</span>
              </button>
              <button
                type="button"
                className="inline-flex items-center gap-1.5 px-3 py-[7px] rounded-none border border-sage-300 bg-sage-50 text-black text-[11.5px] font-bold shadow-[0_4px_12px_rgba(0,0,0,0.18)] transition-colors duration-150 hover:bg-white"
                onClick={() => inputRef.current?.click()}
              >
                <Upload size={13} />
                <span>
                  {customSlideImgs[currentSlide.id] ? 'Replace Slide Photo' : 'Upload Slide Photo'}
                </span>
              </button>
              {customSlideImgs[currentSlide.id] && (
                <button
                  type="button"
                  className="inline-flex items-center gap-1.5 px-[9px] py-[7px] rounded-lg border border-sage-300 bg-sage-50 text-black text-[11.5px] font-bold shadow-[0_4px_12px_rgba(0,0,0,0.18)] transition-colors duration-150 hover:bg-white"
                  onClick={handleSlideReset}
                  title="Restore default slide photo"
                >
                  <RotateCcw size={13} />
                </button>
              )}
            </div>
          )}

          <div className="inline-flex items-center gap-[7px] bg-black/85 border border-white/25 text-white text-[11.5px] font-medium px-[13px] py-[7px] backdrop-blur-[6px]">
            <MapPin size={13} className="text-[#df6500]" />
            <span>{currentSlide.badge}</span>
          </div>
        </div>
      </div>
      <ImageCropModal
        open={Boolean(cropSlideSrc)}
        src={cropSlideSrc}
        title={`Crop & Fit — Hero Slide ${activeSlide + 1}`}
        defaultAspect="16 / 9"
        onApply={applyCroppedSlide}
        onCancel={() => setCropSlideSrc('')}
      />
    </section>
  );
}
