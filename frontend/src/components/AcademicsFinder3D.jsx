import { useState } from 'react';
import { ArrowRight, GraduationCap } from 'lucide-react';
import { HOME_PROGRAM_CARDS } from '../data/siteData';
import { useCms } from '../utils/CmsContext';
import { TW } from '../utils/tw';
import AdminHomeImage from './AdminHomeImage';
import Card3D from './Card3D';
import Reveal from './Reveal';

const CATEGORIES = ['All Programmes', 'CSE & Emerging Tech', 'Core Engineering', 'PG & Management'];

/**
 * Filterable University Schools & Programmes directory.
 * Only photos carry framed borders; all page text renders in pure Black (#000000).
 */
export default function AcademicsFinder3D({ onNavigate }) {
  const { isAdminEdit } = useCms();
  const [filter, setFilter] = useState('All Programmes');

  const visible =
    filter === 'All Programmes'
      ? HOME_PROGRAM_CARDS
      : HOME_PROGRAM_CARDS.filter((item) => item.category === filter);

  return (
    <section
      id="sec-academics"
      className="bg-white py-[68px]"
      aria-label="Academic programmes and departments"
    >
      <div className={TW.container}>
        <Reveal variant="up">
          <div className="flex items-end justify-between flex-wrap gap-4 mb-6">
            <div>
              <span className={TW.pill}>
                <GraduationCap size={13} />
                <span>Schools &amp; Academic Programmes</span>
              </span>
              <h2 className="mt-2 mb-1 font-serif text-[clamp(26px,2.8vw,34px)] font-bold text-black leading-[1.2]">
                Autonomous R-23 Engineering &amp; Management Degrees
              </h2>
              <p className="m-0 text-[14.5px] text-black max-w-[680px]">
                Outcome-Based Education across Computer Science, Emerging AI &amp; Quantum tracks,
                NBA Tier-1 Core Engineering, MBA, MCA, and Diploma programmes.
              </p>
            </div>

            <button
              type="button"
              onClick={() => onNavigate('academics')}
              className={TW.actionBtnOutline}
            >
              <span>View All Departments</span>
              <ArrowRight size={14} />
            </button>
          </div>
        </Reveal>

        <div className="flex flex-wrap gap-2 mb-8" role="tablist" aria-label="Filter academic programmes">
          {CATEGORIES.map((cat) => {
            const active = filter === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setFilter(cat)}
                className={active ? TW.pillTabActive : TW.pillTab}
              >
                {cat}
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-3 gap-x-7 gap-y-9 max-[960px]:grid-cols-2 max-[620px]:grid-cols-1">
          {visible.map((prog, idx) => (
            <Reveal key={prog.id} variant="up" delay={Math.min(idx * 55, 240)}>
              <article
                className="group h-full flex flex-col justify-between cursor-pointer"
                onClick={() => {
                  if (!isAdminEdit) onNavigate('academics', prog.subTarget);
                }}
              >
                <div>
                  <Card3D maxTilt={6} lift={5} className="photo-frame-3d relative w-full aspect-[16/10] overflow-hidden">
                    <AdminHomeImage
                      slotKey={`program_${prog.id}`}
                      defaultSrc={prog.image}
                      alt={prog.title}
                      className="w-full h-full object-cover block transition-transform duration-350 group-hover:scale-105"
                      loading="lazy"
                    />
                  </Card3D>

                  <div className="pt-3.5">
                    <h3 className="m-0 font-serif text-[17.5px] font-bold text-black leading-[1.32] group-hover:text-[#cc0000] transition-colors">
                      {prog.title}
                    </h3>
                    <p className="m-0 mt-1.5 text-[13.5px] leading-[1.6] text-black">
                      {prog.summary}
                    </p>
                  </div>
                </div>

                <div className="mt-3 pt-1 flex items-center justify-between text-[12.5px] font-bold text-black">
                  <span>Explore Curriculum &amp; Labs</span>
                  <ArrowRight
                    size={14}
                    className="text-[#df6500] transition-transform duration-150 group-hover:translate-x-1"
                  />
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
