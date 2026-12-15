import { useEffect, useState } from 'react';

const HOME_WAYPOINTS = [
  { id: 'sec-hero', label: 'Overview' },
  { id: 'sec-metrics', label: 'Key Facts' },
  { id: 'sec-campus-3d', label: '3D Campus' },
  { id: 'sec-academics', label: 'Academics' },
  { id: 'sec-events', label: 'Events' },
  { id: 'sec-news', label: 'News' },
  { id: 'sec-research', label: 'Leadership & Placements' },
  { id: 'sec-campus-life', label: 'Campus Life' },
  { id: 'sec-footer', label: 'Footer' },
];

/**
 * Interactive vertical scroll-depth navigator on the right viewport rail,
 * letting visitors glide smoothly through every university section down to the footer.
 */
export default function ScrollProgressRail() {
  const [progress, setProgress] = useState(0);
  const [activeId, setActiveId] = useState('sec-hero');

  useEffect(() => {
    const mqXl = window.matchMedia('(min-width: 1280px)');
    let rafId = 0;

    const updateScroll = () => {
      rafId = 0;
      if (!mqXl.matches) return;
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const docHeight =
        document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;
      setProgress(pct);

      const offset = scrollTop + window.innerHeight * 0.36;
      let current = HOME_WAYPOINTS[0].id;
      HOME_WAYPOINTS.forEach((wp) => {
        const el = document.getElementById(wp.id);
        if (el && el.offsetTop <= offset) {
          current = wp.id;
        }
      });
      setActiveId(current);
    };

    const scheduleUpdate = () => {
      if (!mqXl.matches || rafId) return;
      rafId = window.requestAnimationFrame(updateScroll);
    };

    if (mqXl.matches) {
      scheduleUpdate();
    }
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate, { passive: true });
    mqXl.addEventListener?.('change', scheduleUpdate);
    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
      mqXl.removeEventListener?.('change', scheduleUpdate);
    };
  }, []);

  const jumpTo = (id) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <aside
      className="fixed right-4 top-1/2 -translate-y-1/2 z-[45] hidden xl:flex flex-col items-end gap-1.5"
      aria-label="Homepage section scroll guide"
    >
      <div className="bg-white/90 backdrop-blur-xs px-2.5 py-2 flex flex-col gap-0.5">
        <div className="w-full h-0.5 bg-[#eeeeee] overflow-hidden mb-1" aria-hidden="true">
          <div
            className="h-full bg-[#b84800] transition-[width] duration-150"
            style={{ width: `${progress}%` }}
          />
        </div>
        {HOME_WAYPOINTS.map((wp) => {
          const isActive = activeId === wp.id;
          return (
            <button
              key={wp.id}
              type="button"
              onClick={() => jumpTo(wp.id)}
              className={`group min-h-[24px] py-0.5 px-1 flex items-center justify-end gap-2 bg-transparent border-0 text-[10.5px] font-semibold transition-colors ${
                isActive ? 'text-black font-bold' : 'text-black/80 hover:text-black'
              }`}
            >
              <span className="tracking-[0.02em]">{wp.label}</span>
              <span
                className={`w-2 h-2 transition-all duration-200 ${
                  isActive
                    ? 'bg-[#cc0000] scale-125 shadow-[0_0_0_2px_rgba(223,101,0,0.3)]'
                    : 'bg-[#cccccc] group-hover:bg-black'
                }`}
              />
            </button>
          );
        })}
      </div>
    </aside>
  );
}
