import { useEffect, useRef, useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, MapPin, RotateCcw, Upload } from 'lucide-react';
import { HERO_SLIDES } from '../data/siteData';
import { deleteMediaItem, getMediaItem, saveMediaItem } from '../utils/mediaStore';
import { useCms } from '../utils/CmsContext';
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

  const handleSlideUpload = (file) => {
    if (!file || !file.type.startsWith('image/')) return;
    const slideId = currentSlide.id;
    const reader = new FileReader();
    reader.onload = () => {
      const result = typeof reader.result === 'string' ? reader.result : '';
      if (!result) return;
      setCustomSlideImgs((prev) => ({ ...prev, [slideId]: result }));
      saveMediaItem(`${SLIDE_STORAGE_PREFIX}${slideId}`, result);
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

  const arrowBtnClass =
    'absolute top-1/2 -translate-y-1/2 z-[15] w-[38px] h-[38px] max-[560px]:w-8 max-[560px]:h-8 rounded-full bg-sage-900/50 border border-sage-300/48 text-sage-50 flex items-center justify-center backdrop-blur-[4px] transition-colors duration-150 hover:bg-sage-700/85 hover:border-sage-100';

  return (
    <section
      className="relative w-full h-[86vh] min-h-[680px] max-h-[920px] max-[900px]:h-[540px] max-[900px]:min-h-[540px] max-[560px]:h-[450px] max-[560px]:min-h-[430px] overflow-hidden bg-navy-950"
      aria-label="Campus spotlight"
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
                className="absolute inset-0 w-full h-full object-cover object-[center_42%]"
                style={{ objectPosition: slide.imagePosition }}
              />
              <div
                className="absolute inset-0 pointer-events-none bg-[linear-gradient(90deg,rgba(35,48,37,0.84)_0%,rgba(48,63,50,0.58)_24%,rgba(92,113,94,0.16)_50%,rgba(92,113,94,0)_75%),linear-gradient(180deg,rgba(35,48,37,0.14)_0%,rgba(35,48,37,0)_28%,rgba(35,48,37,0.28)_100%)]"
                aria-hidden="true"
              />

              <div className={`${TW.container} relative z-10 h-full flex items-center`}>
                <div className="max-w-[400px] pl-7 max-[900px]:px-9">
                  <div className="inline-flex items-center gap-2 mb-2.5">
                    <span className="w-4 h-[1.5px] bg-sage-300" aria-hidden="true" />
                    <span className="text-[10px] font-semibold tracking-[0.16em] uppercase text-sage-50">
                      {slide.eyebrow}
                    </span>
                  </div>

                  <h2 className="m-0 mb-2.5 font-serif text-[32px] max-[900px]:text-[28px] max-[560px]:text-[25px] font-bold leading-[1.16] text-white tracking-[-0.01em] [text-shadow:0_2px_14px_rgba(0,0,0,0.26)]">
                    {slide.titleLine1}
                    <br />
                    {slide.titleLine2}
                  </h2>

                  <p className="m-0 mb-[18px] text-[13px] leading-[1.5] text-slate-200 max-w-[330px] font-normal">
                    {slide.subtitle}
                  </p>

                  <button
                    type="button"
                    className="inline-flex items-center gap-2 bg-sage-100 text-ink-900 border border-sage-300 rounded-[7px] px-[17px] py-2.5 text-[12.5px] font-bold shadow-[0_6px_16px_rgba(35,48,37,0.28)] transition-all duration-150 hover:bg-sage-50 hover:-translate-y-px"
                    onClick={() => onExplorePrograms(slide.ctaTarget)}
                  >
                    <span>{slide.ctaLabel}</span>
                    <ArrowRight size={14} strokeWidth={2.2} />
                  </button>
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
        className="absolute bottom-5 left-1/2 -translate-x-1/2 z-[15] flex items-center gap-[7px]"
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
              idx === activeSlide ? 'w-[22px] bg-sage-100' : 'w-1.5 bg-white/55'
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
              className="inline-flex items-center gap-1.5 px-3 py-[7px] rounded-lg border border-sage-300 bg-sage-50 text-ink-900 text-[11.5px] font-bold shadow-[0_4px_12px_rgba(0,0,0,0.18)] transition-colors duration-150 hover:bg-white"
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
                className="inline-flex items-center gap-1.5 px-[9px] py-[7px] rounded-lg border border-sage-300 bg-sage-50 text-ink-900 text-[11.5px] font-bold shadow-[0_4px_12px_rgba(0,0,0,0.18)] transition-colors duration-150 hover:bg-white"
                onClick={handleSlideReset}
                title="Restore default slide photo"
              >
                <RotateCcw size={13} />
              </button>
            )}
          </div>
        )}

        <div className="inline-flex items-center gap-[7px] bg-sage-900/80 border border-sage-300/38 text-sage-50 text-[11.5px] font-medium px-[13px] py-[7px] rounded-lg backdrop-blur-[6px]">
          <MapPin size={13} className="text-sage-100" />
          <span>{currentSlide.badge}</span>
        </div>
      </div>
    </section>
  );
}
