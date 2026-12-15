import { useState } from 'react';
import { ArrowRight, Building2, CheckCircle2, MapPin } from 'lucide-react';
import { HOME_CAMPUS_BUILDINGS, HOME_METRICS } from '../data/siteData';
import { TW } from '../utils/tw';
import AdminHomeImage from './AdminHomeImage';
import Card3D from './Card3D';
import Campus3DCanvas from './Campus3DCanvas';
import Reveal from './Reveal';

/**
 * Institutional Metrics Strip + Interactive 3D Paritala Campus Explorer.
 * Uses Black (#000000) text, Red (#CC0000), Burnt Orange (#DF6500), and #EEEEEE palette.
 */
export default function CampusExplorer3D({ onNavigate }) {
  const [selectedId, setSelectedId] = useState(HOME_CAMPUS_BUILDINGS[0].id);

  const selected =
    HOME_CAMPUS_BUILDINGS.find((b) => b.id === selectedId) || HOME_CAMPUS_BUILDINGS[0];

  return (
    <>
      {/* ==================== INSTITUTIONAL PROOF & KEY METRICS ==================== */}
      <section
        id="sec-metrics"
        className="bg-white py-12"
        aria-label="Institutional highlights and key metrics"
      >
        <div className={TW.container}>
          <div className="grid grid-cols-5 gap-6 max-[1024px]:grid-cols-3 max-[640px]:grid-cols-1">
            {HOME_METRICS.map((metric, idx) => (
              <Reveal key={metric.label} variant="up" delay={idx * 60}>
                <button
                  type="button"
                  className="w-full h-full pt-2 text-left bg-transparent border-0 p-0 cursor-pointer group transition-colors"
                  onClick={() => onNavigate(metric.target)}
                >
                  <span className="block m-0 font-serif text-[26px] font-bold text-black leading-tight group-hover:text-[#cc0000] transition-colors">
                    {metric.value}
                  </span>
                  <span className="block m-0 mt-1.5 text-[12px] font-bold uppercase tracking-[0.06em] text-[#b84800]">
                    {metric.label}
                  </span>
                  <span className="block m-0 mt-1.5 text-[12.5px] leading-[1.5] text-black font-normal">
                    {metric.detail}
                  </span>
                </button>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== INTERACTIVE 3D CAMPUS EXPLORER ==================== */}
      <section
        id="sec-campus-3d"
        className="bg-[#eeeeee] py-[68px]"
        aria-label="Interactive 3D Campus Explorer"
      >
        <div className={TW.container}>
          <Reveal variant="up">
            <div className="flex items-end justify-between flex-wrap gap-4 mb-7">
              <div>
                <span className={TW.pill}>
                  <Building2 size={13} />
                  <span>Digital Campus Architecture</span>
                </span>
                <h2 className="mt-2 mb-1 font-serif text-[clamp(26px,2.8vw,34px)] font-bold text-black leading-[1.2]">
                  Explore Our 10.39-Acre Paritala Campus in 3D
                </h2>
                <p className="m-0 text-[14.5px] text-black max-w-[680px]">
                  Orbit the interactive 3D architectural model or select any block below to inspect
                  academic wings, the ₹90L AICTE IDEA Lab, Central Library, and student facilities.
                </p>
              </div>

              <button
                type="button"
                onClick={() => onNavigate('location-map')}
                className={TW.actionBtnOutline}
              >
                <MapPin size={15} />
                <span>Live Campus Google Map</span>
              </button>
            </div>
          </Reveal>

          <div className="grid grid-cols-[minmax(0,1.22fr)_minmax(0,0.98fr)] gap-9 items-center max-[960px]:grid-cols-1">
            <Reveal variant="left">
              <Campus3DCanvas selectedId={selectedId} onSelectBuilding={setSelectedId} />
            </Reveal>

            <Reveal variant="right" delay={80}>
              <div className="flex flex-col gap-4">
                <Card3D maxTilt={5} lift={4} className="photo-frame-3d relative w-full aspect-[16/9] overflow-hidden">
                  <AdminHomeImage
                    slotKey={`building_${selected.id}`}
                    defaultSrc={selected.image}
                    alt={selected.name}
                    className="w-full h-full object-cover block"
                    loading="lazy"
                  />
                </Card3D>

                <div>
                  <p className="m-0 text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#cc0000]">
                    {selected.zone}
                  </p>
                  <h3 className="m-0 mt-1 font-serif text-[23px] font-bold text-black leading-[1.25]">
                    {selected.name}
                  </h3>
                  <p className="m-0 mt-2.5 text-[14px] leading-[1.65] text-black">
                    {selected.summary}
                  </p>

                  <ul className="list-none m-0 mt-4 p-0 flex flex-col gap-2">
                    {selected.highlights.map((hl) => (
                      <li key={hl} className="flex items-center gap-2 text-[13px] font-semibold text-black">
                        <CheckCircle2 size={15} className="text-[#df6500] shrink-0" />
                        <span>{hl}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-2 flex items-center justify-between gap-3 flex-wrap">
                  <button
                    type="button"
                    onClick={() => onNavigate(selected.target, selected.subTarget || null)}
                    className={TW.actionBtn}
                  >
                    <span>{selected.cta}</span>
                    <ArrowRight size={14} />
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate('campus-tour')}
                    className="bg-transparent border-0 p-0 text-[13px] font-bold text-black hover:text-[#cc0000] hover:underline"
                  >
                    Open Campus Tour &rarr;
                  </button>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
