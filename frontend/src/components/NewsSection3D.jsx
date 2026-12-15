import { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  Bell,
  Link2,
  Newspaper,
  Play,
  Plus,
  RotateCcw,
  Trash2,
  Youtube,
} from 'lucide-react';
import { HOME_NEWS_ITEMS, HOME_NOTICES } from '../data/siteData';
import { useCms } from '../utils/CmsContext';
import { deleteMediaItem, getMediaItem, saveMediaItem } from '../utils/mediaStore';
import { TW } from '../utils/tw';
import Card3D from './Card3D';
import Reveal from './Reveal';

const NEWS_YT_STORAGE_KEY = 'asist_news_youtube_v1';

/**
 * Extracts an 11-character YouTube video ID from any standard YouTube URL
 * (watch?v=, youtu.be/, /shorts/, /embed/, /live/) or raw ID.
 */
function extractYouTubeId(input) {
  if (!input || typeof input !== 'string') return '';
  const trimmed = input.trim();
  if (/^[a-zA-Z0-9_-]{11}$/.test(trimmed)) return trimmed;
  try {
    const parsed = new URL(trimmed);
    const host = parsed.hostname.replace(/^www\./, '');
    if (host === 'youtu.be') {
      return parsed.pathname.slice(1).split('/')[0].slice(0, 11);
    }
    if (host.endsWith('youtube.com') || host.endsWith('youtube-nocookie.com')) {
      const v = parsed.searchParams.get('v');
      if (v) return v.slice(0, 11);
      const parts = parsed.pathname.split('/').filter(Boolean);
      const markerIdx = parts.findIndex((p) => ['embed', 'shorts', 'live', 'v'].includes(p));
      if (markerIdx !== -1 && parts[markerIdx + 1]) {
        return parts[markerIdx + 1].slice(0, 11);
      }
    }
  } catch {
    // Not a full URL; fall through to regex fallback.
  }
  const match = trimmed.match(/(?:v=|\/embed\/|\/shorts\/|youtu\.be\/)([a-zA-Z0-9_-]{11})/);
  return match ? match[1] : '';
}

function getDefaultNewsVideos() {
  return HOME_NEWS_ITEMS.map((item) => ({
    id: item.id,
    category: item.category,
    date: item.date,
    title: item.title,
    excerpt: item.excerpt,
    image: item.image,
    imageAlt: item.imageAlt,
    youtubeUrl: item.youtubeUrl || '',
  }));
}

/**
 * University News Video Hub + Academic Notices & Circulars.
 * Left side: large embedded YouTube video player.
 * Right side: vertically scrollable list of small video boxes that play in the main player on click.
 * In Admin mode (#admin), admins can add, edit, or delete YouTube links and persist them to NeonDB.
 */
export default function NewsSection3D({ onNavigate }) {
  const { isAdminEdit } = useCms();
  const [videos, setVideos] = useState(getDefaultNewsVideos);
  const [activeId, setActiveId] = useState(() => HOME_NEWS_ITEMS[0]?.id || '');
  const [shouldAutoplay, setShouldAutoplay] = useState(false);
  const [syncStatus, setSyncStatus] = useState('');

  // Admin add-video form state
  const [newYtUrl, setNewYtUrl] = useState('');
  const [newTitle, setNewTitle] = useState('');
  const [newCategory, setNewCategory] = useState('CAMPUS NEWS');
  const [newExcerpt, setNewExcerpt] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [editingUrl, setEditingUrl] = useState('');
  const listScrollRef = useRef(null);
  const isListHoveredRef = useRef(false);

  useEffect(() => {
    const el = listScrollRef.current;
    if (!el || isAdminEdit) return undefined;

    let rafId = 0;
    let lastTs = performance.now();
    let carry = 0;
    let isVisible = false;
    let cachedMaxScroll = Math.max(0, el.scrollHeight - el.clientHeight);

    const updateBounds = () => {
      cachedMaxScroll = Math.max(0, el.scrollHeight - el.clientHeight);
    };

    const resizeObserver =
      typeof ResizeObserver !== 'undefined' ? new ResizeObserver(updateBounds) : null;
    resizeObserver?.observe(el);

    const tick = (now) => {
      if (!isVisible || document.hidden) {
        rafId = 0;
        return;
      }
      const dt = Math.min(now - lastTs, 100);
      lastTs = now;

      if (!isListHoveredRef.current && cachedMaxScroll > 4) {
        carry += (dt / 1000) * 28;
        if (carry >= 1) {
          const step = Math.floor(carry);
          carry -= step;
          if (el.scrollTop + step >= cachedMaxScroll) {
            el.scrollTop = 0;
          } else {
            el.scrollTop += step;
          }
        }
      }

      rafId = window.requestAnimationFrame(tick);
    };

    const startScroll = () => {
      if (!rafId && isVisible && !document.hidden) {
        lastTs = performance.now();
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const intObserver =
      typeof IntersectionObserver !== 'undefined'
        ? new IntersectionObserver(
            (entries) => {
              isVisible = Boolean(entries[0]?.isIntersecting);
              if (isVisible) {
                updateBounds();
                startScroll();
              }
            },
            { threshold: 0.01 }
          )
        : null;
    intObserver?.observe(el);

    const onVisibility = () => {
      if (!document.hidden) startScroll();
    };
    document.addEventListener('visibilitychange', onVisibility);

    return () => {
      window.cancelAnimationFrame(rafId);
      document.removeEventListener('visibilitychange', onVisibility);
      resizeObserver?.disconnect();
      intObserver?.disconnect();
    };
  }, [isAdminEdit, videos.length]);

  useEffect(() => {
    let active = true;
    getMediaItem(NEWS_YT_STORAGE_KEY).then((stored) => {
      if (!active || !stored) return;
      try {
        const raw = typeof stored === 'string' ? stored : stored.dataUrl;
        if (!raw) return;
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length > 0) {
          setVideos(parsed);
          setActiveId((prev) => (parsed.some((v) => v.id === prev) ? prev : parsed[0].id));
        }
      } catch {
        // Ignore malformed stored JSON.
      }
    });
    return () => {
      active = false;
    };
  }, []);

  const persistVideos = async (nextList) => {
    setVideos(nextList);
    setSyncStatus('Saving YouTube links...');
    const res = await saveMediaItem(NEWS_YT_STORAGE_KEY, {
      kind: 'json',
      name: 'news-youtube-videos.json',
      type: 'application/json',
      dataUrl: JSON.stringify(nextList),
    });
    setSyncStatus(res?.connected ? 'Saved to database!' : 'Saved in browser');
    window.setTimeout(() => setSyncStatus(''), 3500);
  };

  const handleSelectVideo = (id) => {
    setActiveId(id);
    setShouldAutoplay(true);
  };

  const handleAddYouTubeVideo = async (e) => {
    e.preventDefault();
    const ytId = extractYouTubeId(newYtUrl);
    if (!ytId) {
      setSyncStatus('Please enter a valid YouTube link');
      window.setTimeout(() => setSyncStatus(''), 3000);
      return;
    }
    const created = {
      id: `yt_${Date.now()}`,
      category: (newCategory || 'CAMPUS NEWS').trim().toUpperCase(),
      date: new Date().toLocaleDateString('en-IN', {
        month: 'short',
        year: 'numeric',
      }),
      title: (newTitle || 'Amrita Sai Campus Update').trim(),
      excerpt: (newExcerpt || 'Watch the latest campus highlight from Amrita Sai University.').trim(),
      image: `https://img.youtube.com/vi/${ytId}/hqdefault.jpg`,
      imageAlt: newTitle || 'YouTube news video',
      youtubeUrl: newYtUrl.trim(),
    };
    const nextList = [created, ...videos];
    setActiveId(created.id);
    setShouldAutoplay(true);
    setNewYtUrl('');
    setNewTitle('');
    setNewExcerpt('');
    await persistVideos(nextList);
  };

  const handleSaveItemUrl = async (id) => {
    const trimmed = editingUrl.trim();
    const ytId = extractYouTubeId(trimmed);
    if (trimmed && !ytId) {
      setSyncStatus('Invalid YouTube URL');
      window.setTimeout(() => setSyncStatus(''), 3000);
      return;
    }
    const nextList = videos.map((v) =>
      v.id === id
        ? {
            ...v,
            youtubeUrl: trimmed,
            image: ytId ? `https://img.youtube.com/vi/${ytId}/hqdefault.jpg` : v.image,
          }
        : v
    );
    setEditingId(null);
    setEditingUrl('');
    if (id === activeId && ytId) setShouldAutoplay(true);
    await persistVideos(nextList);
  };

  const handleDeleteVideo = async (id) => {
    const nextList = videos.filter((v) => v.id !== id);
    if (nextList.length === 0) return;
    if (activeId === id) {
      setActiveId(nextList[0].id);
      setShouldAutoplay(false);
    }
    await persistVideos(nextList);
  };

  const handleResetDefaults = async () => {
    const defaults = getDefaultNewsVideos();
    setVideos(defaults);
    setActiveId(defaults[0]?.id || '');
    setShouldAutoplay(false);
    await deleteMediaItem(NEWS_YT_STORAGE_KEY);
    setSyncStatus('Restored defaults');
    window.setTimeout(() => setSyncStatus(''), 3000);
  };

  const activeVideo = videos.find((v) => v.id === activeId) || videos[0];
  const activeYtId = extractYouTubeId(activeVideo?.youtubeUrl || '');

  return (
    <section
      id="sec-news"
      className="bg-white py-[72px] max-[900px]:py-14"
      aria-label="University news and announcements"
    >
      <div className={TW.container}>
        <Reveal variant="up">
          <div className="flex items-end justify-between flex-wrap gap-4 mb-8">
            <div>
              <span className={TW.pill}>
                <Newspaper size={13} />
                <span>Amrita Sai Gazette &amp; Video News</span>
              </span>
              <h2 className="mt-2 mb-1 font-serif text-[clamp(26px,2.8vw,34px)] font-bold text-black leading-[1.2]">
                University News, Milestones &amp; Academic Notices
              </h2>
              <p className="m-0 text-[14.5px] text-black max-w-[680px]">
                Watch campus news highlights, AICTE IDEA Lab milestones, placement drives, and
                academic updates directly below.
              </p>
            </div>

            <div className="flex items-center gap-3">
              {syncStatus && (
                <span className="px-3 py-1 bg-[#eeeeee] border border-[#cccccc] text-[12px] font-bold text-[#cc0000]">
                  {syncStatus}
                </span>
              )}
              <button
                type="button"
                onClick={() => onNavigate('research')}
                className={TW.actionBtnOutline}
              >
                <span>All Research &amp; Milestones</span>
                <ArrowRight size={14} />
              </button>
            </div>
          </div>
        </Reveal>

        {/* Admin YouTube Link Manager */}
        {isAdminEdit && (
          <form
            onSubmit={handleAddYouTubeVideo}
            className="mb-8 p-4 bg-[#eeeeee] border border-[#cccccc] flex flex-col gap-3"
          >
            <div className="flex items-center justify-between flex-wrap gap-2">
              <div className="flex items-center gap-2 text-[12px] font-extrabold uppercase tracking-[0.08em] text-[#cc0000]">
                <Youtube size={16} />
                <span>Admin: Add YouTube News Video Link</span>
              </div>
              <button
                type="button"
                onClick={handleResetDefaults}
                className="inline-flex items-center gap-1 px-2.5 py-1 bg-white border border-[#cccccc] text-[11.5px] font-bold text-black hover:bg-[#df6500] hover:text-white"
              >
                <RotateCcw size={12} />
                <span>Reset Defaults</span>
              </button>
            </div>

            <div className="grid grid-cols-[1.4fr_1.2fr_0.8fr] max-[860px]:grid-cols-1 gap-2.5">
              <input
                type="url"
                required
                value={newYtUrl}
                onChange={(e) => setNewYtUrl(e.target.value)}
                placeholder="Paste YouTube link (e.g. https://www.youtube.com/watch?v=...)"
                className="px-3 py-2 bg-white border border-[#cccccc] text-[13px] text-black"
              />
              <input
                type="text"
                required
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                placeholder="News Video Headline"
                className="px-3 py-2 bg-white border border-[#cccccc] text-[13px] text-black"
              />
              <input
                type="text"
                value={newCategory}
                onChange={(e) => setNewCategory(e.target.value)}
                placeholder="Category (e.g. CAMPUS NEWS)"
                className="px-3 py-2 bg-white border border-[#cccccc] text-[13px] text-black"
              />
            </div>

            <div className="flex items-center gap-2.5 max-[640px]:flex-col max-[640px]:items-stretch">
              <input
                type="text"
                value={newExcerpt}
                onChange={(e) => setNewExcerpt(e.target.value)}
                placeholder="Short description (optional)"
                className="flex-1 px-3 py-2 bg-white border border-[#cccccc] text-[13px] text-black"
              />
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-1.5 px-4 py-2 bg-[#cc0000] text-white text-[12.5px] font-bold hover:bg-[#df6500]"
              >
                <Plus size={14} />
                <span>Add YouTube Video</span>
              </button>
            </div>
          </form>
        )}

        {/* Left: Big YouTube Video Player | Right: Vertically Scrollable Small Video Boxes */}
        <div className="grid grid-cols-[minmax(0,1.25fr)_minmax(0,0.95fr)] gap-8 items-start max-[960px]:grid-cols-1">
          {activeVideo && (
            <Reveal variant="left">
              <article className="flex flex-col gap-4">
                <Card3D
                  maxTilt={3}
                  lift={4}
                  className="photo-frame-3d relative w-full aspect-[16/9] overflow-hidden bg-black"
                >
                  {activeYtId ? (
                    <iframe
                      key={`${activeYtId}-${shouldAutoplay ? 'play' : 'idle'}`}
                      src={`https://www.youtube-nocookie.com/embed/${activeYtId}?rel=0${
                        shouldAutoplay ? '&autoplay=1' : ''
                      }`}
                      title={activeVideo.title}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                      allowFullScreen
                      className="w-full h-full border-0 block"
                    />
                  ) : (
                    <div className="relative w-full h-full">
                      <img
                        src={activeVideo.image}
                        alt={activeVideo.imageAlt || activeVideo.title}
                        className="w-full h-full object-cover block"
                      />
                      <div className="absolute inset-0 bg-black/45 flex flex-col items-center justify-center text-center px-6">
                        <span className="w-14 h-14 rounded-full bg-[#cc0000] text-white flex items-center justify-center shadow-lg mb-3">
                          <Play size={24} className="ml-0.5" />
                        </span>
                        <p className="m-0 text-[13px] font-bold text-white">
                          {isAdminEdit
                            ? 'Click "Edit Link" on any item or add a YouTube URL above to play it here'
                            : 'Select a YouTube video from the list on the right to play'}
                        </p>
                      </div>
                    </div>
                  )}
                </Card3D>

                <div>
                  <div className="flex items-center gap-3 text-[11.5px] font-bold uppercase tracking-[0.1em]">
                    <span className="text-[#cc0000]">{activeVideo.category}</span>
                    <span className="text-[#b84800]">{activeVideo.date}</span>
                  </div>
                  <h3 className="m-0 mt-1.5 font-serif text-[23px] font-bold text-black leading-[1.28]">
                    {activeVideo.title}
                  </h3>
                  <p className="m-0 mt-2 text-[14.2px] leading-[1.66] text-black">
                    {activeVideo.excerpt}
                  </p>
                </div>
              </article>
            </Reveal>
          )}

          {/* Right side: Vertically scrollable small video boxes (auto-scrolls, pauses on hover) */}
          <div
            ref={listScrollRef}
            onMouseEnter={() => {
              isListHoveredRef.current = true;
            }}
            onMouseLeave={() => {
              isListHoveredRef.current = false;
            }}
            className="flex flex-col gap-4 max-h-[480px] overflow-y-auto pr-2"
            aria-label="More news videos"
          >
            {videos.map((item) => {
              const ytId = extractYouTubeId(item.youtubeUrl || '');
              const thumbSrc = ytId
                ? `https://img.youtube.com/vi/${ytId}/hqdefault.jpg`
                : item.image;
              const isActive = item.id === activeVideo?.id;

              return (
                <article key={item.id} className="flex flex-col gap-2">
                  <button
                    type="button"
                    onClick={() => handleSelectVideo(item.id)}
                    className={`w-full text-left bg-transparent border-0 p-0 group grid grid-cols-[156px_minmax(0,1fr)] max-[540px]:grid-cols-1 gap-4 items-center cursor-pointer transition-opacity ${
                      isActive ? 'opacity-100' : 'opacity-95 hover:opacity-100'
                    }`}
                  >
                    <Card3D
                      maxTilt={5}
                      lift={3}
                      className={`photo-frame-3d relative w-full aspect-video overflow-hidden bg-black ${
                        isActive ? 'ring-2 ring-[#cc0000]' : ''
                      }`}
                    >
                      <img
                        src={thumbSrc}
                        alt={item.imageAlt || item.title}
                        className="w-full h-full object-cover block transition-transform duration-300 group-hover:scale-105"
                        loading="lazy"
                      />
                      <span
                        className={`absolute inset-0 flex items-center justify-center transition-colors ${
                          isActive ? 'bg-black/25' : 'bg-black/35 group-hover:bg-black/20'
                        }`}
                      >
                        <span
                          className={`w-9 h-9 rounded-full flex items-center justify-center text-white shadow-md ${
                            isActive ? 'bg-[#cc0000]' : 'bg-black/80 group-hover:bg-[#b84800]'
                          }`}
                        >
                          <Play size={15} className="ml-0.5" />
                        </span>
                      </span>
                      {isActive && (
                        <span className="absolute top-1.5 left-1.5 px-1.5 py-0.5 bg-[#cc0000] text-white text-[9.5px] font-extrabold uppercase tracking-[0.08em]">
                          Playing
                        </span>
                      )}
                    </Card3D>

                    <div className="min-w-0">
                      <div className="flex items-center justify-between gap-2 text-[10.5px] font-bold uppercase tracking-[0.08em]">
                        <span className="text-[#cc0000] truncate">{item.category}</span>
                        <span className="text-black shrink-0">{item.date}</span>
                      </div>
                      <span
                        className={`block m-0 mt-1 font-serif text-[15.5px] font-bold leading-[1.3] transition-colors line-clamp-2 ${
                          isActive ? 'text-[#cc0000]' : 'text-black group-hover:text-[#cc0000]'
                        }`}
                      >
                        {item.title}
                      </span>
                      <span className="block m-0 mt-1 text-[12.5px] leading-[1.45] text-black line-clamp-2 font-normal">
                        {item.excerpt}
                      </span>
                    </div>
                  </button>

                  {isAdminEdit && (
                    <div className="flex items-center gap-2 flex-wrap pl-1">
                      {editingId === item.id ? (
                        <>
                          <input
                            type="url"
                            value={editingUrl}
                            onChange={(e) => setEditingUrl(e.target.value)}
                            placeholder="https://www.youtube.com/watch?v=..."
                            className="flex-1 min-w-[200px] px-2.5 py-1 bg-white border border-[#cccccc] text-[12px] text-black"
                          />
                          <button
                            type="button"
                            onClick={() => handleSaveItemUrl(item.id)}
                            className="px-2.5 py-1 bg-[#cc0000] text-white text-[11px] font-bold"
                          >
                            Save Link
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              setEditingId(null);
                              setEditingUrl('');
                            }}
                            className="px-2 py-1 bg-[#eeeeee] text-black text-[11px] font-bold"
                          >
                            Cancel
                          </button>
                        </>
                      ) : (
                        <>
                          <button
                            type="button"
                            onClick={() => {
                              setEditingId(item.id);
                              setEditingUrl(item.youtubeUrl || '');
                            }}
                            className="inline-flex items-center gap-1 px-2.5 py-1 bg-[#eeeeee] border border-[#cccccc] text-[11px] font-bold text-black hover:bg-[#df6500] hover:text-white"
                          >
                            <Link2 size={11} />
                            <span>{item.youtubeUrl ? 'Edit YouTube Link' : 'Add YouTube Link'}</span>
                          </button>
                          {videos.length > 1 && (
                            <button
                              type="button"
                              onClick={() => handleDeleteVideo(item.id)}
                              className="inline-flex items-center gap-1 px-2 py-1 bg-[#eeeeee] border border-[#cccccc] text-[11px] font-bold text-[#cc0000] hover:bg-[#cc0000] hover:text-white"
                            >
                              <Trash2 size={11} />
                              <span>Remove</span>
                            </button>
                          )}
                        </>
                      )}
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </div>

        <Reveal variant="up" delay={100}>
          <div className="mt-12 pt-4">
            <div className="flex items-center justify-between flex-wrap gap-2 mb-5">
              <div className="flex items-center gap-2">
                <Bell size={16} className="text-[#cc0000]" />
                <h3 className="m-0 font-serif text-[19px] font-bold text-black">
                  Official Academic Notices &amp; Circulars
                </h3>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('examinations', 'Academic Calendar')}
                className="bg-transparent border-0 p-0 text-[12.5px] font-bold text-black hover:text-[#cc0000] hover:underline"
              >
                View Academic Calendars &rarr;
              </button>
            </div>

            <div className="grid grid-cols-4 gap-6 max-[1024px]:grid-cols-2 max-[580px]:grid-cols-1">
              {HOME_NOTICES.map((notice) => (
                <div
                  key={notice.title}
                  className="pt-2 cursor-pointer group transition-colors"
                  onClick={() => onNavigate(notice.target, notice.subTarget || null)}
                >
                  <span className="inline-block text-[10.5px] font-extrabold uppercase tracking-[0.08em] text-[#df6500]">
                    {notice.badge}
                  </span>
                  <h4 className="m-0 mt-1.5 text-[14px] font-bold text-black leading-[1.42] group-hover:text-[#cc0000]">
                    {notice.title}
                  </h4>
                  <p className="m-0 mt-1.5 text-[12px] font-medium text-black">{notice.meta}</p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
