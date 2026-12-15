import { useEffect, useState } from 'react';
import { Megaphone } from 'lucide-react';
import { HOME_ANNOUNCEMENTS } from '../data/siteData';
import { DAILY_NEWS_STORAGE_KEY } from '../pages/DailyNewsPage';
import { useCms } from '../utils/CmsContext';
import { getCachedMediaItem, getMediaItem } from '../utils/mediaStore';
import { TW } from '../utils/tw';

/**
 * Live side-scrolling institutional headline ticker directly below the primary navigation.
 * Syncs live with text headlines published on the Daily News page.
 */
export default function AnnouncementBar({ onNavigate }) {
  const { isAdminEdit } = useCms();
  const [tickerItems, setTickerItems] = useState(HOME_ANNOUNCEMENTS);

  useEffect(() => {
    let active = true;

    const mapDailyNewsToTicker = (list) =>
      list.map((item) => ({
        tag: item.category || 'DAILY NEWS',
        text: item.headline,
        target: 'daily-news',
      }));

    const applyStored = (stored) => {
      if (!active || !stored) return;
      try {
        const raw = typeof stored === 'string' ? stored : stored.dataUrl;
        if (!raw) return;
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length > 0) {
          setTickerItems(mapDailyNewsToTicker(parsed));
        }
      } catch {
        // Ignore malformed JSON.
      }
    };

    const handleLiveUpdate = (e) => {
      if (Array.isArray(e?.detail) && e.detail.length > 0) {
        setTickerItems(mapDailyNewsToTicker(e.detail));
      }
    };

    getCachedMediaItem(DAILY_NEWS_STORAGE_KEY).then(applyStored);
    getMediaItem(DAILY_NEWS_STORAGE_KEY).then(applyStored);
    window.addEventListener('asist-daily-news-updated', handleLiveUpdate);

    return () => {
      active = false;
      window.removeEventListener('asist-daily-news-updated', handleLiveUpdate);
    };
  }, []);

  return (
    <div
      className="bg-[#cc0000] text-white border-b border-black py-2 relative z-20"
      aria-label="Live university headlines"
    >
      <div className={`${TW.container} flex items-center gap-4`}>
        <div className="inline-flex items-center gap-2 px-2.5 py-1 bg-[#df6500] text-white text-[10.5px] font-extrabold tracking-[0.1em] uppercase shrink-0">
          <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" aria-hidden="true" />
          <Megaphone size={11} />
          <span>LIVE UPDATES</span>
        </div>

        <div className="relative flex-1 min-w-0 overflow-hidden">
          {isAdminEdit ? (
            <div className="flex items-center flex-wrap gap-4 py-0.5">
              {tickerItems.map((item, idx) => (
                <button
                  key={`${item.tag}-${idx}`}
                  type="button"
                  onClick={() => onNavigate(item.target, item.subTarget || null)}
                  className="inline-flex items-center gap-2 bg-transparent border-0 p-0 text-left text-[12.5px] font-semibold text-white"
                >
                  <span className="text-white font-extrabold uppercase text-[10.5px]">
                    {item.tag}:
                  </span>
                  <span>{item.text}</span>
                </button>
              ))}
            </div>
          ) : (
            <div className="animate-ticker-rtl items-center">
              {[...tickerItems, ...tickerItems].map((item, idx) => (
                <button
                  key={`${item.text}-${idx}`}
                  type="button"
                  onClick={() => onNavigate(item.target, item.subTarget || null)}
                  className="inline-flex items-center gap-2.5 bg-transparent border-0 p-0 mr-12 text-left text-white shrink-0 group"
                >
                  <span className="px-1.5 py-0.5 bg-black/35 text-white text-[10px] font-extrabold tracking-[0.08em] uppercase">
                    {item.tag}
                  </span>
                  <span className="text-[13px] font-semibold text-white whitespace-nowrap group-hover:underline underline-offset-2">
                    {item.text}
                  </span>
                  <span className="text-[#eeeeee] font-bold ml-4" aria-hidden="true">
                    &bull;
                  </span>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
