import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { ArrowRight, Calendar, Film, MapPin, Pause, Play, RotateCcw, Upload, X } from 'lucide-react';
import { SPOTLIGHT_ITEMS } from '../data/siteData';
import {
  deleteMediaItem,
  extractMediaSrc,
  getCachedMediaItem,
  getMediaItem,
  saveMediaItem,
} from '../utils/mediaStore';
import { useCms } from '../utils/CmsContext';
import AdminHomeImage from './AdminHomeImage';
import { TW } from '../utils/tw';

const EVENT_CATEGORIES = ['All Events', 'Symposium', 'Expo', 'Workshop', 'Placements'];
const VIDEO_STORAGE_PREFIX = 'asist_event_video_v1_';

function EventVideoBox({ eventId, clip, index, isEventActive, onOpenModal }) {
  const { isAdminEdit } = useCms();
  const inputRef = useRef(null);
  const [customVideoUrl, setCustomVideoUrl] = useState('');
  const [playing, setPlaying] = useState(true);
  const [syncStatus, setSyncStatus] = useState('');
  const storageKey = `${VIDEO_STORAGE_PREFIX}${eventId}_${clip.id}`;

  useEffect(() => {
    let active = true;
    const objectUrls = [];

    getCachedMediaItem(storageKey).then((cached) => {
      if (!active || !cached) return;
      const { src, isObjectUrl } = extractMediaSrc(cached);
      if (src) {
        if (isObjectUrl) objectUrls.push(src);
        setCustomVideoUrl(src);
      }
    });

    getMediaItem(storageKey).then((stored) => {
      if (!active || !stored) return;
      const { src, isObjectUrl } = extractMediaSrc(stored);
      if (src) {
        if (isObjectUrl) objectUrls.push(src);
        setCustomVideoUrl(src);
      }
    });

    return () => {
      active = false;
      objectUrls.forEach((u) => URL.revokeObjectURL(u));
    };
  }, [storageKey]);

  const handleVideoFile = async (file) => {
    if (!file || !file.type.startsWith('video/')) return;
    if (customVideoUrl && customVideoUrl.startsWith('blob:')) {
      URL.revokeObjectURL(customVideoUrl);
    }
    const url = URL.createObjectURL(file);
    setCustomVideoUrl(url);
    setSyncStatus('Saving...');
    const res = await saveMediaItem(storageKey, file);
    setSyncStatus(
      res?.connected
        ? 'Saved to DB!'
        : res?.error
          ? `Local only (${res.error})`
          : 'Saved locally'
    );
    window.setTimeout(() => setSyncStatus(''), 4000);
  };

  const handleVideoReset = (e) => {
    e.stopPropagation();
    if (customVideoUrl && customVideoUrl.startsWith('blob:')) {
      URL.revokeObjectURL(customVideoUrl);
    }
    setCustomVideoUrl('');
    if (inputRef.current) inputRef.current.value = '';
    deleteMediaItem(storageKey);
  };

  return (
    <div className="group/vid flex flex-col gap-1.5">
      {isAdminEdit && (
        <input
          ref={inputRef}
          type="file"
          accept="video/*"
          className="hidden"
          aria-label={`Upload video for ${clip.title}`}
          onChange={(e) => {
            handleVideoFile(e.target.files?.[0]);
            e.target.value = '';
          }}
        />
      )}

      <div
        role="button"
        tabIndex={0}
        onClick={(e) => {
          e.stopPropagation();
          onOpenModal({ clip, customVideoUrl, storageKey });
        }}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            e.stopPropagation();
            onOpenModal({ clip, customVideoUrl, storageKey });
          }
        }}
        className="photo-frame-3d relative w-full aspect-video overflow-hidden bg-black cursor-pointer"
        aria-label={`Play event video: ${clip.title}`}
      >
        {customVideoUrl ? (
          <video
            src={customVideoUrl}
            muted
            loop
            playsInline
            autoPlay={playing && isEventActive}
            className="w-full h-full object-cover block"
          />
        ) : (
          <img
            src={clip.poster}
            alt={clip.title}
            className={`w-full h-full object-cover block transition-transform duration-[4200ms] ease-linear ${
              playing && isEventActive
                ? index % 2 === 0
                  ? 'scale-[1.12] translate-x-1'
                  : 'scale-[1.12] -translate-x-1'
                : 'scale-100'
            }`}
            loading="lazy"
          />
        )}

        <div
          className="absolute inset-0 pointer-events-none bg-[linear-gradient(180deg,rgba(0,0,0,0.08)_0%,rgba(0,0,0,0.58)_100%)]"
          aria-hidden="true"
        />

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            setPlaying((p) => !p);
          }}
          aria-label={playing ? `Pause ${clip.title}` : `Play ${clip.title}`}
          className="absolute top-2 left-2 w-6 h-6 rounded-full bg-black/85 border border-white/50 text-white flex items-center justify-center transition-colors hover:bg-[#cc0000]"
        >
          {playing ? <Pause size={10} /> : <Play size={10} fill="currentColor" />}
        </button>

        <span className="absolute top-2 right-2 px-1.5 py-0.5 bg-black/80 text-white text-[9.5px] font-bold tracking-[0.04em]">
          {clip.duration}
        </span>

        <div className="absolute left-0 right-0 bottom-0 h-[2.5px] bg-white/25 overflow-hidden">
          <div
            className={`h-full bg-[#df6500] ${
              playing && isEventActive ? 'w-3/4 transition-all duration-1000' : 'w-1/4'
            }`}
          />
        </div>

        {isAdminEdit && (
          <div className="image-slot absolute bottom-2 right-2 z-[20] inline-flex items-center gap-1">
            {syncStatus && (
              <span className="px-1.5 py-0.5 bg-black/90 text-white text-[9.5px] font-bold border border-white/40">
                {syncStatus}
              </span>
            )}
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                inputRef.current?.click();
              }}
              className="inline-flex items-center gap-1 px-1.5 py-0.5 bg-black/90 border border-white/60 text-white text-[9.5px] font-bold shadow-xs hover:bg-[#cc0000]"
              title="Upload MP4 clip"
            >
              <Upload size={10} />
              <span>{customVideoUrl ? 'Replace' : 'MP4'}</span>
            </button>
            {customVideoUrl && (
              <button
                type="button"
                onClick={handleVideoReset}
                className="inline-flex items-center justify-center p-0.5 bg-black/90 border border-white/60 text-white hover:bg-[#df6500]"
                title="Reset video clip"
                aria-label="Reset video clip"
              >
                <RotateCcw size={10} />
              </button>
            )}
          </div>
        )}
      </div>

      <span className="text-[11px] font-semibold text-black leading-tight truncate group-hover/vid:text-[#cc0000]">
        {clip.title}
      </span>
    </div>
  );
}

/**
 * Events Section: Sticky half-page background photo stage on the left + scrolling event stories
 * and 4 small video boxes on the right, using Black (#000000) text and #EEEEEE / Red / Orange palette.
 */
export default function SpotlightSection({ onSelectSpotlight, onNavigate }) {
  const [activeCategory, setActiveCategory] = useState('All Events');
  const [activeIndex, setActiveIndex] = useState(0);
  const [modalClip, setModalClip] = useState(null);
  const stepRefs = useRef([]);

  const items =
    activeCategory === 'All Events'
      ? SPOTLIGHT_ITEMS
      : SPOTLIGHT_ITEMS.filter((item) => item.category === activeCategory);

  useEffect(() => {
    setActiveIndex(0);
  }, [activeCategory]);

  useEffect(() => {
    const updateOnScroll = () => {
      const viewportMid = window.innerHeight * 0.46;
      let bestIdx = 0;
      let bestDist = Infinity;

      stepRefs.current.forEach((el, idx) => {
        if (!el || idx >= items.length) return;
        const rect = el.getBoundingClientRect();
        const center = rect.top + rect.height / 2;
        const dist = Math.abs(center - viewportMid);
        if (dist < bestDist) {
          bestDist = dist;
          bestIdx = idx;
        }
      });

      setActiveIndex(bestIdx);
    };

    updateOnScroll();
    window.addEventListener('scroll', updateOnScroll, { passive: true });
    window.addEventListener('resize', updateOnScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateOnScroll);
      window.removeEventListener('resize', updateOnScroll);
    };
  }, [items.length]);

  useEffect(() => {
    if (!modalClip) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') setModalClip(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [modalClip]);

  const activeItem = items[activeIndex] || items[0];

  const jumpToEvent = (idx) => {
    setActiveIndex(idx);
    stepRefs.current[idx]?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  return (
    <section
      id="sec-events"
      className="bg-[#eeeeee] pt-[68px] pb-0 max-[960px]:py-14"
      aria-label="Campus events and spotlights"
    >
      <div className={`${TW.container} pb-8`}>
        <div className="flex items-end justify-between flex-wrap gap-4 mb-6">
          <div>
            <span className={TW.pill}>
              <Calendar size={13} />
              <span>Campus Calendar &amp; Events</span>
            </span>
            <h2 className="mt-2 mb-1 font-serif text-[clamp(26px,2.8vw,34px)] font-bold text-black leading-[1.2]">
              Upcoming Events, Symposia &amp; Technical Expos
            </h2>
            <p className="m-0 text-[14.5px] text-black max-w-[660px]">
              Scroll through each campus event — the featured background view updates per scroll
              step and closes naturally as you continue down to University News.
            </p>
          </div>

          {onNavigate && (
            <button
              type="button"
              onClick={() => onNavigate('campus-life', 'Project Expo')}
              className={TW.actionBtnOutline}
            >
              <span>Explore Campus Life &amp; Expos</span>
              <ArrowRight size={14} />
            </button>
          )}
        </div>

        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter campus events">
          {EVENT_CATEGORIES.map((cat) => {
            const active = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveCategory(cat)}
                className={active ? TW.pillTabActive : TW.pillTab}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      <div className="w-full max-w-[1440px] mx-auto grid grid-cols-2 max-[960px]:grid-cols-1 items-start">
        <div className="sticky top-[44px] h-[calc(100vh-44px)] min-h-[520px] max-h-[820px] max-[960px]:static max-[960px]:h-[380px] max-[960px]:min-h-[340px] w-full overflow-hidden bg-black">
          {items.map((item, idx) => {
            const isCurrent = idx === activeIndex;
            return (
              <div
                key={item.id}
                className={`absolute inset-0 transition-[opacity,transform] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  isCurrent
                    ? 'opacity-100 scale-100 z-[2]'
                    : 'opacity-0 scale-[1.05] z-[1] pointer-events-none'
                }`}
              >
                <AdminHomeImage
                  slotKey={`event_bg_${item.id}`}
                  defaultSrc={item.image}
                  alt={item.imageAlt}
                  className="w-full h-full object-cover block"
                  loading="eager"
                  buttonPosition="top-right"
                />
                <div
                  className="absolute inset-0 pointer-events-none bg-[linear-gradient(180deg,rgba(0,0,0,0.18)_0%,rgba(0,0,0,0.12)_48%,rgba(0,0,0,0.84)_100%)]"
                  aria-hidden="true"
                />
              </div>
            );
          })}

          {activeItem && (
            <div className="relative z-10 h-full flex flex-col justify-between p-8 max-[560px]:p-5 pointer-events-none">
              <div className="flex items-start justify-between gap-3">
                <div className="bg-[#cc0000] text-white px-3.5 py-2 text-center border-b-2 border-[#df6500] shadow-lg">
                  <span className="block font-serif text-[22px] font-bold leading-none">
                    {activeItem.day || '14'}
                  </span>
                  <span className="block text-[10px] font-extrabold tracking-[0.14em] uppercase text-white mt-1">
                    {activeItem.month || 'DEC'}
                  </span>
                </div>

                <span className="px-3 py-1 bg-black/80 backdrop-blur-xs text-white text-[11px] font-bold tracking-[0.12em] uppercase">
                  0{activeIndex + 1} / 0{items.length} &bull; {activeItem.category}
                </span>
              </div>

              <div>
                <p className="m-0 text-[11.5px] font-bold uppercase tracking-[0.14em] text-[#df6500]">
                  {activeItem.meta}
                </p>
                <h3 className="m-0 mt-1.5 font-serif text-[clamp(20px,2vw,28px)] font-bold text-white leading-[1.22] [text-shadow:0_2px_14px_rgba(0,0,0,0.45)]">
                  {activeItem.title}
                </h3>
                <p className="m-0 mt-2 inline-flex items-center gap-1.5 text-[12.5px] font-medium text-[#eeeeee]">
                  <MapPin size={13} className="text-[#df6500]" />
                  <span>{activeItem.venue}</span>
                </p>

                <div className="mt-4 flex items-center gap-2 pointer-events-auto">
                  {items.map((stepItem, idx) => (
                    <button
                      key={stepItem.id}
                      type="button"
                      onClick={() => jumpToEvent(idx)}
                      aria-label={`Jump to event ${idx + 1}: ${stepItem.title}`}
                      className={`h-1.5 border-0 p-0 transition-all duration-250 ${
                        idx === activeIndex ? 'w-8 bg-[#df6500]' : 'w-2.5 bg-white/55 hover:bg-white'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="px-10 max-[1120px]:px-7 max-[560px]:px-5 flex flex-col">
          {items.map((item, idx) => {
            const isCurrent = idx === activeIndex;
            const videos = item.videos || [];

            return (
              <article
                key={item.id}
                ref={(el) => {
                  stepRefs.current[idx] = el;
                }}
                onClick={() => jumpToEvent(idx)}
                className={`min-h-[64vh] max-[960px]:min-h-0 py-12 max-[960px]:py-8 flex flex-col justify-center transition-all duration-500 ${
                  isCurrent ? 'opacity-100' : 'opacity-45 max-[960px]:opacity-100 hover:opacity-85'
                }`}
              >
                <div className="flex items-center justify-between gap-3 mb-2.5">
                  <span className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#cc0000]">
                    Event 0{idx + 1} &bull; {item.category}
                  </span>
                  <span className="text-[11.5px] font-bold text-black">
                    {item.day} {item.month}
                  </span>
                </div>

                <h3 className="m-0 font-serif text-[clamp(22px,2.2vw,28px)] font-bold leading-[1.26] text-black">
                  {item.title}
                </h3>

                <p className="m-0 mt-3 text-[14.5px] leading-[1.68] text-black">
                  {item.description}
                </p>

                <div className="mt-4 flex items-center flex-wrap gap-5">
                  <span className="inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-black">
                    <MapPin size={13} className="text-[#df6500] shrink-0" />
                    <span>{item.venue}</span>
                  </span>

                  <button
                    type="button"
                    className="group/link inline-flex items-center gap-2 p-0 border-0 bg-transparent text-[13.5px] font-bold text-black transition-colors duration-150 hover:text-[#cc0000]"
                    onClick={(e) => {
                      e.stopPropagation();
                      onSelectSpotlight(item);
                    }}
                  >
                    <span>{item.meta} &mdash; Full Details</span>
                    <ArrowRight
                      size={15}
                      strokeWidth={2}
                      className="text-[#df6500] transition-transform duration-180 group-hover/link:translate-x-1"
                    />
                  </button>
                </div>

                <div className="mt-6 pt-3">
                  <div className="flex items-center gap-2 mb-3">
                    <Film size={14} className="text-[#cc0000]" />
                    <span className="text-[11px] font-extrabold uppercase tracking-[0.12em] text-black">
                      Event Video Clips &amp; Highlights (4)
                    </span>
                  </div>

                  <div className="grid grid-cols-4 gap-3 max-[1180px]:grid-cols-2">
                    {videos.slice(0, 4).map((clip, vIdx) => (
                      <EventVideoBox
                        key={`${item.id}-${clip.id}`}
                        eventId={item.id}
                        clip={clip}
                        index={vIdx}
                        isEventActive={isCurrent}
                        onOpenModal={(payload) => setModalClip({ ...payload, eventTitle: item.title })}
                      />
                    ))}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {modalClip &&
        createPortal(
          <div
            className="fixed inset-0 z-[9999] bg-black/80 backdrop-blur-xs flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-label={modalClip.clip.title}
            onClick={(e) => {
              if (e.target === e.currentTarget) setModalClip(null);
            }}
          >
            <div className="w-full max-w-[780px] bg-white border border-black shadow-2xl overflow-hidden">
              <div className="flex items-center justify-between px-5 py-3.5 bg-black text-white">
                <div>
                  <p className="m-0 text-[10.5px] font-bold uppercase tracking-[0.12em] text-[#df6500]">
                    {modalClip.eventTitle}
                  </p>
                  <h4 className="m-0 text-[16px] font-bold text-white">{modalClip.clip.title}</h4>
                </div>
                <button
                  type="button"
                  onClick={() => setModalClip(null)}
                  aria-label="Close video preview"
                  className="w-8 h-8 inline-flex items-center justify-center bg-[#cc0000] border border-[#cc0000] text-white hover:bg-[#df6500]"
                >
                  <X size={16} />
                </button>
              </div>

              <div className="relative aspect-video bg-black overflow-hidden">
                {modalClip.customVideoUrl ? (
                  <video
                    src={modalClip.customVideoUrl}
                    controls
                    autoPlay
                    className="w-full h-full block bg-black"
                  />
                ) : (
                  <>
                    <img
                      src={modalClip.clip.poster}
                      alt={modalClip.clip.title}
                      className="w-full h-full object-cover block animate-[heroDepthIn_6s_ease-out_forwards]"
                    />
                    <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-black/85 to-transparent text-white flex items-center justify-between">
                      <span className="text-[12.5px] font-semibold">
                        Sample Campus Reel &bull; {modalClip.clip.duration}
                      </span>
                      <span className="text-[11px] text-[#eeeeee]">
                        Upload custom MP4 via Admin Studio
                      </span>
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>,
          document.body
        )}
    </section>
  );
}
