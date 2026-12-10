import { useEffect, useRef, useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, MapPin, RotateCcw, Upload } from 'lucide-react';
import { HERO_SLIDES } from '../data/siteData';
import { deleteMediaItem, getMediaItem, saveMediaItem } from '../utils/mediaStore';
import { useCms } from '../utils/CmsContext';

const TRANSITION_EFFECTS = ['slide', 'cube', 'depth'];
const SLIDE_STORAGE_PREFIX = 'asist_hero_slide_v1_';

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

  return (
    <section className="hero" aria-label="Campus spotlight">
      {isAdminEdit && (
        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          className="image-slot__input"
          aria-label={`Upload hero photo for slide ${activeSlide + 1}`}
          onChange={(e) => {
            handleSlideUpload(e.target.files?.[0]);
            e.target.value = '';
          }}
        />
      )}

      <div className="hero__stage">
        {HERO_SLIDES.map((slide, idx) => {
          const isCurrent = idx === activeSlide;
          const isExiting = idx === transitionState.prev && transitionState.prev !== activeSlide;

          if (!isCurrent && !isExiting) return null;

          const stateClass = isCurrent
            ? transitionState.prev !== null
              ? `hero__slide--enter-${transitionState.effect} hero__slide--${transitionState.direction}`
              : 'hero__slide--static'
            : `hero__slide--exit-${transitionState.effect} hero__slide--${transitionState.direction}`;

          const displayImg = customSlideImgs[slide.id] || slide.image;

          return (
            <div
              key={`${slide.id}-${isCurrent || isExiting ? transitionState.key : 'idle'}`}
              className={`hero__slide ${stateClass}`}
            >
              <img
                src={displayImg}
                alt={slide.badge}
                className="hero__slide-img"
                style={{ objectPosition: slide.imagePosition }}
              />
              <div className="hero__scrim" aria-hidden="true" />

              <div className="container hero__container">
                <div className="hero__content">
                  <div className="hero__eyebrow">
                    <span className="hero__eyebrow-line" aria-hidden="true" />
                    <span className="hero__eyebrow-text">{slide.eyebrow}</span>
                  </div>

                  <h2 className="hero__title">
                    {slide.titleLine1}
                    <br />
                    {slide.titleLine2}
                  </h2>

                  <p className="hero__subtitle">{slide.subtitle}</p>

                  <button
                    type="button"
                    className="hero__cta"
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
        className="hero__arrow hero__arrow--prev"
        aria-label="Previous slide"
        onClick={onPrevSlide}
      >
        <ChevronLeft size={18} strokeWidth={1.8} />
      </button>

      <button
        type="button"
        className="hero__arrow hero__arrow--next"
        aria-label="Next slide"
        onClick={onNextSlide}
      >
        <ChevronRight size={18} strokeWidth={1.8} />
      </button>

      <div className="hero__dots" role="tablist" aria-label="Hero slides">
        {HERO_SLIDES.map((item, idx) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={idx === activeSlide}
            aria-label={`Slide ${idx + 1}`}
            className={`hero__dot ${idx === activeSlide ? 'hero__dot--active' : ''}`}
            onClick={() => onSelectSlide(idx)}
          />
        ))}
      </div>

      <div className="hero__badge-row">
        {isAdminEdit && (
          <div className="hero__admin-controls">
            <button
              type="button"
              className="hero__admin-btn"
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
                className="hero__admin-btn hero__admin-btn--reset"
                onClick={handleSlideReset}
                title="Restore default slide photo"
              >
                <RotateCcw size={13} />
              </button>
            )}
          </div>
        )}

        <div className="hero__badge">
          <MapPin size={13} className="hero__badge-icon" />
          <span>{currentSlide.badge}</span>
        </div>
      </div>
    </section>
  );
}
