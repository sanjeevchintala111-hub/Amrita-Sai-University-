import { useEffect, useState } from 'react';
import { Check, Pencil, Plus, RotateCcw, Trash2 } from 'lucide-react';
import PageHero from '../components/PageHero';
import { HOME_ANNOUNCEMENTS } from '../data/siteData';
import { useCms } from '../utils/CmsContext';
import {
  deleteMediaItem,
  getCachedMediaItem,
  getMediaItem,
  saveMediaItem,
} from '../utils/mediaStore';
import { DAILY_NEWS_STORAGE_KEY } from '../utils/cmsStore';
import { TW } from '../utils/tw';

export { DAILY_NEWS_STORAGE_KEY };

export function getDefaultDailyNews() {
  return HOME_ANNOUNCEMENTS.map((item, idx) => ({
    id: `daily_default_${idx}`,
    category: item.tag || 'NEWS',
    date: idx === 1 ? '16/12/2026' : idx === 2 ? '09/01/2027' : 'LIVE',
    headline: item.text,
    body:
      idx === 0
        ? 'Welcome to the official digital portal of Amrita Sai Institute of Science and Technology (Autonomous), Paritala. Stay updated with daily academic circulars, semester schedules, examination notifications, and campus bulletins.'
        : idx === 1
          ? '4th Semester B.Tech classes for all engineering branches commence on 16/12/2026 as per the autonomous academic calendar. Students are advised to report on schedule and check department timetables.'
          : '6th Semester B.Tech classes commence on 09/01/2027. Updated course registrations, laboratory schedules, and mentor allotments are available through the respective department offices and Campus ERP.',
    target: 'daily-news',
  }));
}

function getTodayFormatted() {
  const now = new Date();
  const dd = String(now.getDate()).padStart(2, '0');
  const mm = String(now.getMonth() + 1).padStart(2, '0');
  const yyyy = now.getFullYear();
  return `${dd}/${mm}/${yyyy}`;
}

/**
 * Text-only Daily News & Circulars bulletin page.
 * Every published headline automatically scrolls in the top Homepage LIVE UPDATES ticker.
 */
export default function DailyNewsPage({ onBackHome }) {
  const { isAdminEdit } = useCms();
  const [items, setItems] = useState(getDefaultDailyNews);
  const [syncStatus, setSyncStatus] = useState('');

  // Admin add-news form state
  const [headline, setHeadline] = useState('');
  const [category, setCategory] = useState('DAILY NEWS');
  const [dateLabel, setDateLabel] = useState(getTodayFormatted);
  const [body, setBody] = useState('');

  // Inline editing state
  const [editingId, setEditingId] = useState(null);
  const [editDraft, setEditDraft] = useState({ headline: '', category: '', date: '', body: '' });

  useEffect(() => {
    let active = true;

    const applyRaw = (stored) => {
      if (!active || !stored) return;
      try {
        const raw = typeof stored === 'string' ? stored : stored.dataUrl;
        if (!raw) return;
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length > 0) {
          setItems(parsed);
        }
      } catch {
        // Ignore malformed JSON.
      }
    };

    getCachedMediaItem(DAILY_NEWS_STORAGE_KEY).then(applyRaw);
    getMediaItem(DAILY_NEWS_STORAGE_KEY).then(applyRaw);

    return () => {
      active = false;
    };
  }, []);

  const persistDailyNews = async (nextList) => {
    setItems(nextList);
    window.dispatchEvent(new CustomEvent('asist-daily-news-updated', { detail: nextList }));
    setSyncStatus('Publishing daily news...');
    const res = await saveMediaItem(DAILY_NEWS_STORAGE_KEY, {
      kind: 'json',
      name: 'daily-news.json',
      type: 'application/json',
      dataUrl: JSON.stringify(nextList),
    });
    setSyncStatus(
      res?.connected
        ? 'Saved to Xata & synced to Live Ticker!'
        : res?.error || 'Xata not connected — news not saved to database.'
    );
    window.setTimeout(() => setSyncStatus(''), 4000);
  };

  const handlePublish = async (e) => {
    e.preventDefault();
    const cleanHeadline = headline.trim();
    if (!cleanHeadline) return;

    const created = {
      id: `daily_${Date.now()}`,
      category: (category || 'DAILY NEWS').trim().toUpperCase(),
      date: (dateLabel || getTodayFormatted()).trim(),
      headline: cleanHeadline,
      body: (body || cleanHeadline).trim(),
      target: 'daily-news',
    };

    const nextList = [created, ...items];
    setHeadline('');
    setBody('');
    setDateLabel(getTodayFormatted());
    await persistDailyNews(nextList);
  };

  const handleSaveEdit = async (id) => {
    const cleanHeadline = editDraft.headline.trim();
    if (!cleanHeadline) return;
    const nextList = items.map((item) =>
      item.id === id
        ? {
            ...item,
            headline: cleanHeadline,
            category: (editDraft.category || 'DAILY NEWS').trim().toUpperCase(),
            date: (editDraft.date || getTodayFormatted()).trim(),
            body: (editDraft.body || cleanHeadline).trim(),
          }
        : item
    );
    setEditingId(null);
    await persistDailyNews(nextList);
  };

  const handleDelete = async (id) => {
    const nextList = items.filter((item) => item.id !== id);
    if (nextList.length === 0) return;
    await persistDailyNews(nextList);
  };

  const handleReset = async () => {
    const defaults = getDefaultDailyNews();
    setItems(defaults);
    window.dispatchEvent(new CustomEvent('asist-daily-news-updated', { detail: defaults }));
    await deleteMediaItem(DAILY_NEWS_STORAGE_KEY);
    setSyncStatus('Restored default headlines');
    window.setTimeout(() => setSyncStatus(''), 3500);
  };

  return (
    <div className={TW.innerPage}>
      <PageHero
        eyebrow="DAILY BULLETIN & LIVE TICKER"
        title="Daily News"
        subtitle="Official Daily Campus Bulletins, Academic Announcements & Live Updates"
        heroImage="/images/campus-hero-1.webp"
        heroPosition="center 38%"
        onBackHome={onBackHome}
      />

      <section className={TW.pageBand} aria-label="Daily campus news">
        <div className={`${TW.container} max-w-[960px]`}>
          <div className="flex items-center justify-between flex-wrap gap-3 mb-6">
            <div>
              <h2 className="m-0 font-serif text-[clamp(24px,2.5vw,32px)] font-bold text-black">
                Daily Campus Bulletins
              </h2>
              <p className="m-0 mt-1 text-[14px] text-black">
                Every headline published below scrolls automatically in the homepage LIVE UPDATES
                bar.
              </p>
            </div>
            {syncStatus && (
              <span className="px-3 py-1 bg-[#eeeeee] border border-[#cc0000] text-[12px] font-bold text-[#cc0000]">
                {syncStatus}
              </span>
            )}
          </div>

          {isAdminEdit && (
            <form
              onSubmit={handlePublish}
              className="mb-8 p-5 bg-[#eeeeee] border border-[#cccccc] border-t-4 border-t-[#cc0000] flex flex-col gap-3"
            >
              <div className="flex items-center justify-between flex-wrap gap-2">
                <span className="text-[12px] font-extrabold uppercase tracking-[0.08em] text-[#cc0000]">
                  Admin: Publish Text Daily News (Auto-Scrolls in Live Updates)
                </span>
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex items-center gap-1 px-2.5 py-1 bg-white border border-[#cccccc] text-[11.5px] font-bold text-black hover:bg-[#df6500] hover:text-white"
                >
                  <RotateCcw size={12} />
                  <span>Reset Defaults</span>
                </button>
              </div>

              <div className="grid grid-cols-[1.5fr_0.7fr_0.6fr] max-[760px]:grid-cols-1 gap-2.5">
                <input
                  type="text"
                  required
                  value={headline}
                  onChange={(e) => setHeadline(e.target.value)}
                  placeholder="News Heading (scrolls in top LIVE UPDATES ticker)"
                  className="px-3 py-2 bg-white border border-[#cccccc] text-[13.5px] font-semibold text-black"
                />
                <input
                  type="text"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  placeholder="Tag (e.g. CIRCULAR)"
                  className="px-3 py-2 bg-white border border-[#cccccc] text-[13px] text-black"
                />
                <input
                  type="text"
                  value={dateLabel}
                  onChange={(e) => setDateLabel(e.target.value)}
                  placeholder="Date (DD/MM/YYYY)"
                  className="px-3 py-2 bg-white border border-[#cccccc] text-[13px] text-black"
                />
              </div>

              <textarea
                rows={3}
                value={body}
                onChange={(e) => setBody(e.target.value)}
                placeholder="Full text details for the Daily News page (optional)"
                className="w-full px-3 py-2 bg-white border border-[#cccccc] text-[13.5px] text-black resize-y"
              />

              <div className="flex justify-end">
                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#cc0000] text-white text-[12.5px] font-bold uppercase tracking-[0.05em] hover:bg-[#df6500]"
                >
                  <Plus size={14} />
                  <span>Publish Daily News</span>
                </button>
              </div>
            </form>
          )}

          {/* Clean text-only Daily News feed */}
          <div className="flex flex-col divide-y divide-[#dddddd]">
            {items.map((item) => {
              const isEditing = isAdminEdit && editingId === item.id;
              return (
                <article key={item.id} className="py-5">
                  {isEditing ? (
                    <div className="flex flex-col gap-2.5 bg-[#eeeeee] p-4 border border-[#cccccc]">
                      <div className="grid grid-cols-[1.5fr_0.7fr_0.6fr] max-[760px]:grid-cols-1 gap-2">
                        <input
                          type="text"
                          value={editDraft.headline}
                          onChange={(e) =>
                            setEditDraft((prev) => ({ ...prev, headline: e.target.value }))
                          }
                          placeholder="News Heading"
                          className="px-3 py-2 bg-white border border-[#cccccc] text-[14px] font-bold text-black"
                        />
                        <input
                          type="text"
                          value={editDraft.category}
                          onChange={(e) =>
                            setEditDraft((prev) => ({ ...prev, category: e.target.value }))
                          }
                          placeholder="Tag"
                          className="px-3 py-2 bg-white border border-[#cccccc] text-[13px] text-black"
                        />
                        <input
                          type="text"
                          value={editDraft.date}
                          onChange={(e) =>
                            setEditDraft((prev) => ({ ...prev, date: e.target.value }))
                          }
                          placeholder="Date"
                          className="px-3 py-2 bg-white border border-[#cccccc] text-[13px] text-black"
                        />
                      </div>
                      <textarea
                        rows={3}
                        value={editDraft.body}
                        onChange={(e) =>
                          setEditDraft((prev) => ({ ...prev, body: e.target.value }))
                        }
                        placeholder="News details text"
                        className="w-full px-3 py-2 bg-white border border-[#cccccc] text-[13.5px] text-black"
                      />
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => handleSaveEdit(item.id)}
                          className="inline-flex items-center gap-1 px-3 py-1.5 bg-[#cc0000] text-white text-[12px] font-bold"
                        >
                          <Check size={13} />
                          <span>Save</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => setEditingId(null)}
                          className="px-3 py-1.5 bg-white border border-[#cccccc] text-black text-[12px] font-bold"
                        >
                          Cancel
                        </button>
                      </div>
                    </div>
                  ) : (
                    <>
                      <div className="flex items-center justify-between flex-wrap gap-2">
                        <div className="flex items-center gap-3">
                          <span className="px-2 py-0.5 bg-[#cc0000] text-white text-[10.5px] font-extrabold uppercase tracking-[0.08em]">
                            {item.category}
                          </span>
                          <span className="text-[12px] font-bold text-[#df6500]">{item.date}</span>
                        </div>

                        {isAdminEdit && (
                          <div className="inline-flex items-center gap-1.5">
                            <button
                              type="button"
                              onClick={() => {
                                setEditingId(item.id);
                                setEditDraft({
                                  headline: item.headline,
                                  category: item.category,
                                  date: item.date,
                                  body: item.body,
                                });
                              }}
                              className="inline-flex items-center gap-1 px-2.5 py-1 bg-[#eeeeee] border border-[#cccccc] text-[11.5px] font-bold text-black hover:bg-[#df6500] hover:text-white"
                            >
                              <Pencil size={11} />
                              <span>Edit</span>
                            </button>
                            {items.length > 1 && (
                              <button
                                type="button"
                                onClick={() => handleDelete(item.id)}
                                className="inline-flex items-center gap-1 px-2.5 py-1 bg-[#eeeeee] border border-[#cccccc] text-[11.5px] font-bold text-[#cc0000] hover:bg-[#cc0000] hover:text-white"
                              >
                                <Trash2 size={11} />
                                <span>Delete</span>
                              </button>
                            )}
                          </div>
                        )}
                      </div>

                      <h3 className="m-0 mt-2 font-serif text-[21px] font-bold text-black leading-[1.3]">
                        {item.headline}
                      </h3>

                      <p className="m-0 mt-2 text-[14.5px] leading-[1.68] text-black whitespace-pre-line">
                        {item.body}
                      </p>
                    </>
                  )}
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
