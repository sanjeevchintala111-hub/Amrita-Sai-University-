import { ArrowRight, Bell, Newspaper } from 'lucide-react';
import { HOME_NEWS_ITEMS, HOME_NOTICES } from '../data/siteData';
import { useCms } from '../utils/CmsContext';
import { TW } from '../utils/tw';
import AdminHomeImage from './AdminHomeImage';
import Card3D from './Card3D';
import Reveal from './Reveal';

/**
 * University News Gazette (1+3 Editorial Grid) + Academic Notices & Circulars,
 * positioned directly below Events on the homepage scroll path.
 * All text renders in Black (#000000) with Red (#CC0000) and Orange (#DF6500) accents.
 */
export default function NewsSection3D({ onNavigate }) {
  const { isAdminEdit } = useCms();
  const leadStory = HOME_NEWS_ITEMS[0];
  const secondaryStories = HOME_NEWS_ITEMS.slice(1);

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
                <span>Amrita Sai Gazette &amp; News</span>
              </span>
              <h2 className="mt-2 mb-1 font-serif text-[clamp(26px,2.8vw,34px)] font-bold text-black leading-[1.2]">
                University News, Milestones &amp; Academic Notices
              </h2>
              <p className="m-0 text-[14.5px] text-black max-w-[680px]">
                Institutional updates on AICTE grants, placement outcomes, faculty patents,
                accreditations, and autonomous examination circulars.
              </p>
            </div>

            <button
              type="button"
              onClick={() => onNavigate('research')}
              className={TW.actionBtnOutline}
            >
              <span>All Research &amp; Milestones</span>
              <ArrowRight size={14} />
            </button>
          </div>
        </Reveal>

        <div className="grid grid-cols-[minmax(0,1.12fr)_minmax(0,1fr)] gap-9 items-start max-[960px]:grid-cols-1">
          {leadStory && (
            <Reveal variant="left">
              <article
                className="group cursor-pointer flex flex-col gap-4"
                onClick={() => {
                  if (!isAdminEdit) onNavigate(leadStory.target, leadStory.subTarget || null);
                }}
              >
                <Card3D maxTilt={5} lift={5} className="photo-frame-3d relative w-full aspect-[16/10] overflow-hidden">
                  <AdminHomeImage
                    slotKey={`news_${leadStory.id}`}
                    defaultSrc={leadStory.image}
                    alt={leadStory.imageAlt}
                    className="w-full h-full object-cover block transition-transform duration-400 group-hover:scale-105"
                    loading="lazy"
                  />
                  <span className="absolute bottom-3 left-3 px-3 py-1 bg-[#cc0000] text-white text-[10.5px] font-extrabold tracking-[0.1em] uppercase">
                    {leadStory.category}
                  </span>
                </Card3D>

                <div>
                  <p className="m-0 text-[11.5px] font-bold uppercase tracking-[0.1em] text-[#df6500]">
                    {leadStory.date}
                  </p>
                  <h3 className="m-0 mt-1.5 font-serif text-[23px] font-bold text-black leading-[1.28] group-hover:text-[#cc0000] transition-colors">
                    {leadStory.title}
                  </h3>
                  <p className="m-0 mt-2.5 text-[14.2px] leading-[1.66] text-black">
                    {leadStory.excerpt}
                  </p>
                  <span className="inline-flex items-center gap-2 mt-3.5 text-[13px] font-bold text-black group-hover:text-[#cc0000] transition-colors">
                    <span>Read Full Sponsored Project Report</span>
                    <ArrowRight size={15} className="text-[#df6500] transition-transform duration-150 group-hover:translate-x-1" />
                  </span>
                </div>
              </article>
            </Reveal>
          )}

          <div className="flex flex-col gap-6">
            {secondaryStories.map((story, idx) => (
              <Reveal key={story.id} variant="right" delay={idx * 70}>
                <article
                  className="group grid grid-cols-[165px_minmax(0,1fr)] max-[540px]:grid-cols-1 gap-5 items-center pb-3 cursor-pointer"
                  onClick={() => {
                    if (!isAdminEdit) onNavigate(story.target, story.subTarget || null);
                  }}
                >
                  <Card3D maxTilt={6} lift={4} className="photo-frame-3d relative w-full aspect-[4/3] overflow-hidden">
                    <AdminHomeImage
                      slotKey={`news_${story.id}`}
                      defaultSrc={story.image}
                      alt={story.imageAlt}
                      className="w-full h-full object-cover block transition-transform duration-350 group-hover:scale-105"
                      loading="lazy"
                    />
                  </Card3D>
                  <div>
                    <div className="flex items-center justify-between gap-2 text-[10.5px] font-bold uppercase tracking-[0.08em]">
                      <span className="text-[#cc0000]">{story.category}</span>
                      <span className="text-black">{story.date}</span>
                    </div>
                    <h3 className="m-0 mt-1 font-serif text-[16.5px] font-bold text-black leading-[1.3] group-hover:text-[#cc0000] transition-colors">
                      {story.title}
                    </h3>
                    <p className="m-0 mt-1.5 text-[13px] leading-[1.55] text-black line-clamp-2">
                      {story.excerpt}
                    </p>
                    <span className="inline-flex items-center gap-1.5 mt-2 text-[12px] font-bold text-black group-hover:text-[#cc0000]">
                      <span>View Story</span>
                      <ArrowRight size={13} className="text-[#df6500]" />
                    </span>
                  </div>
                </article>
              </Reveal>
            ))}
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
