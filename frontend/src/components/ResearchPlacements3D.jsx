import { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  Award,
  BookOpen,
  Briefcase,
  CheckCircle2,
  ShieldCheck,
  Sparkles,
  Users,
  Wifi,
} from 'lucide-react';
import { ABOUT_DATA, PLACEMENTS_DATA } from '../data/pagesPart1';
import { FACILITIES_DATA } from '../data/pagesPart2';
import { TW } from '../utils/tw';
import ImageSlot from './ImageSlot';
import RecruiterLogo from './RecruiterLogo';
import Reveal from './Reveal';

/**
 * Fast, scroll-triggered count-up from 0 to final numeric target.
 */
function AnimatedStatValue({ rawValue }) {
  const ref = useRef(null);
  const [display, setDisplay] = useState(rawValue);
  const hasAnimatedRef = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;

    const match = String(rawValue).match(/^([^0-9.]*)([0-9]+(?:\.[0-9]+)?)(.*)$/);
    if (!match) {
      setDisplay(rawValue);
      return undefined;
    }

    const [, prefix, numStr, suffix] = match;
    const target = parseFloat(numStr);
    const decimals = numStr.includes('.') ? numStr.split('.')[1].length : 0;

    const runAnimation = () => {
      if (hasAnimatedRef.current) return;
      hasAnimatedRef.current = true;
      const duration = 950;
      const start = performance.now();

      const step = (now) => {
        const progress = Math.min(1, (now - start) / duration);
        const eased = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
        const current = target * eased;
        const formatted = decimals > 0 ? current.toFixed(decimals) : Math.round(current).toString();
        setDisplay(`${prefix}${formatted}${suffix}`);
        if (progress < 1) {
          window.requestAnimationFrame(step);
        } else {
          setDisplay(rawValue);
        }
      };

      window.requestAnimationFrame(step);
    };

    if (typeof IntersectionObserver === 'undefined') {
      runAnimation();
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            runAnimation();
            observer.disconnect();
          }
        });
      },
      { threshold: 0.25 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [rawValue]);

  return <span ref={ref}>{display}</span>;
}

/**
 * University Research & Innovation, Placements & Recruiters,
 * Campus Life, Principal's Message, and Accreditations Trust Bar down to the Footer.
 * All text renders in Black (#000000) with Red (#CC0000), Burnt Orange (#DF6500), and #EEEEEE palette.
 */
export default function ResearchPlacements3D({ onNavigate }) {
  const promoters = ABOUT_DATA.leadership.promoters;
  const allRecruiters = PLACEMENTS_DATA.recruiterPartners;

  return (
    <>
      {/* ==================== INSTITUTIONAL LEADERSHIP (REPLACES R&D) ==================== */}
      <section
        id="sec-research"
        className="bg-[#eeeeee] py-[72px] max-[900px]:py-14"
        aria-label="Promoters and institutional leadership"
      >
        <div className={TW.container}>
          <Reveal variant="up">
            <div className="flex items-end justify-between flex-wrap gap-4 mb-8">
              <div>
                <span className={TW.pill}>
                  <Users size={13} />
                  <span>Promoters &amp; Governance</span>
                </span>
                <h2 className="mt-2 mb-1 font-serif text-[clamp(26px,2.8vw,34px)] font-bold text-black leading-[1.2]">
                  {ABOUT_DATA.leadership.heading}
                </h2>
                <p className="m-0 text-[15px] font-semibold text-[#cc0000]">
                  {ABOUT_DATA.leadership.subheading}
                </p>
                <p className="m-0 mt-1.5 text-[14.5px] leading-[1.65] text-black max-w-[680px]">
                  {ABOUT_DATA.leadership.intro}
                </p>
              </div>

              <button
                type="button"
                onClick={() => onNavigate('about', 'Leadership')}
                className={TW.actionBtn}
              >
                <span>Explore Full Leadership</span>
                <ArrowRight size={14} />
              </button>
            </div>
          </Reveal>

          <div className="grid grid-cols-3 gap-x-8 gap-y-8 max-[900px]:grid-cols-2 max-[580px]:grid-cols-1">
            {promoters.map((person, idx) => (
              <Reveal key={person.id} variant="up" delay={Math.min(idx * 60, 240)}>
                <article className="flex flex-col gap-3">
                  <div className="photo-frame-3d">
                    <ImageSlot
                      slotId={`promoter-${person.id}`}
                      label={`Promoter portrait — ${person.name}`}
                      aspectRatio="4 / 3"
                      minHeight={190}
                    />
                  </div>
                  <div>
                    <h3 className="m-0 font-serif text-[16.5px] font-bold text-black leading-[1.3]">
                      {person.name}
                    </h3>
                    <p className="m-0 mt-1 text-[13px] font-semibold text-[#cc0000]">
                      {person.role}
                    </p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          <Reveal variant="up" delay={100}>
            <div className="mt-10 grid grid-cols-2 gap-x-8 gap-y-3 max-[760px]:grid-cols-1">
              {ABOUT_DATA.leadership.governanceBullets.map((item) => (
                <div key={item} className="flex items-start gap-2.5 text-[13.5px] leading-[1.58] text-black">
                  <CheckCircle2 size={16} className="text-[#df6500] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ==================== PLACEMENTS & INDUSTRY PARTNERS ==================== */}
      <section
        className="bg-white py-[72px] max-[900px]:py-14"
        aria-label="Campus placements and recruiters"
      >
        <div className={TW.container}>
          <Reveal variant="up">
            <div className="flex items-end justify-between flex-wrap gap-4 mb-8">
              <div>
                <span className={TW.pill}>
                  <Briefcase size={13} />
                  <span>Training &amp; Placement Cell</span>
                </span>
                <h2 className="mt-2 mb-1 font-serif text-[clamp(26px,2.8vw,34px)] font-bold text-black leading-[1.2]">
                  Career Outcomes &amp; Industry Recruiters
                </h2>
                <p className="m-0 text-[14.5px] text-black max-w-[680px]">
                  Structured multi-year Campus Recruitment Training (CRT), coding &amp; aptitude
                  bootcamps, and corporate drives led by TPO (Dr.) B. Rama Rao.
                </p>
              </div>

              <button
                type="button"
                onClick={() => onNavigate('placements')}
                className={TW.actionBtn}
              >
                <span>Explore Placement Cell</span>
                <ArrowRight size={14} />
              </button>
            </div>
          </Reveal>

          <div className="grid grid-cols-5 gap-6 mb-10 max-[960px]:grid-cols-3 max-[560px]:grid-cols-1">
            {PLACEMENTS_DATA.stats.map((st, idx) => (
              <Reveal key={st.label} variant="up" delay={idx * 55}>
                <div className="pt-2">
                  <strong className="block font-serif text-[28px] font-bold text-black tabular-nums">
                    <AnimatedStatValue rawValue={st.value} />
                  </strong>
                  <span className="block text-[12.5px] font-semibold text-black mt-1">
                    {st.label}
                  </span>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="pt-4">
            <div className="flex items-center justify-between flex-wrap gap-2 mb-5">
              <p className="m-0 text-[12px] font-extrabold uppercase tracking-[0.12em] text-black">
                Visiting Recruiters &amp; Industry Partners
              </p>
              <button
                type="button"
                onClick={() => onNavigate('placements', 'Recruiters / Industry Tie-Ups')}
                className="bg-transparent border-0 p-0 text-[12.5px] font-bold text-black hover:text-[#cc0000] hover:underline"
              >
                View All 24+ Recruiters &rarr;
              </button>
            </div>

            <div className="relative overflow-hidden py-3" aria-label="Recruiting companies moving showcase">
              <div
                className="pointer-events-none absolute inset-y-0 left-0 w-16 z-10 bg-gradient-to-r from-white to-transparent"
                aria-hidden="true"
              />
              <div
                className="pointer-events-none absolute inset-y-0 right-0 w-16 z-10 bg-gradient-to-l from-white to-transparent"
                aria-hidden="true"
              />

              <div className="animate-marquee-ltr flex items-center gap-10">
                {[...allRecruiters, ...allRecruiters].map((rec, idx) => (
                  <div
                    key={`${rec.name}-${idx}`}
                    className="flex items-center gap-3 shrink-0 pr-6 border-r border-[#cccccc]"
                  >
                    <RecruiterLogo name={rec.name} />
                    <div>
                      <strong className="block text-[14px] font-bold text-black whitespace-nowrap">
                        {rec.name}
                      </strong>
                      <span className="block text-[11px] font-medium text-black whitespace-nowrap">
                        {rec.sector}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== CAMPUS LIFE, FACILITIES & PRINCIPAL'S MESSAGE ==================== */}
      <section
        id="sec-campus-life"
        className="bg-[#eeeeee] py-[72px] max-[900px]:py-14"
        aria-label="Campus life and leadership"
      >
        <div className={TW.container}>
          <div className="grid grid-cols-[minmax(0,1.02fr)_minmax(0,1.18fr)] gap-10 items-start max-[960px]:grid-cols-1">
            <Reveal variant="left">
              <div className="flex flex-col gap-4">
                <div>
                  <span className={TW.pill}>
                    <Sparkles size={13} />
                    <span>Institutional Leadership</span>
                  </span>
                  <h2 className="m-0 mt-2 font-serif text-[25px] font-bold text-black">
                    {ABOUT_DATA.principal.heading}
                  </h2>
                  <p className="m-0 mt-1 text-[13px] font-bold text-[#cc0000]">
                    {ABOUT_DATA.principal.name} &bull; {ABOUT_DATA.principal.qualifications}
                  </p>
                  <blockquote className="m-0 mt-4 pl-4 border-l-2 border-[#df6500] text-[14.2px] leading-[1.7] text-black italic">
                    &ldquo;{ABOUT_DATA.principal.paragraphs[0]}{' '}
                    {ABOUT_DATA.principal.paragraphs[3]}&rdquo;
                  </blockquote>
                </div>

                <div className="pt-2 flex items-center justify-between flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => onNavigate('about', "Principal's Message")}
                    className={TW.actionBtnOutline}
                  >
                    <span>Read Full Message</span>
                    <ArrowRight size={14} />
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate('about')}
                    className="bg-transparent border-0 p-0 text-[12.5px] font-bold text-black hover:text-[#cc0000] hover:underline"
                  >
                    Watch Campus Film &rarr;
                  </button>
                </div>
              </div>
            </Reveal>

            <div className="grid grid-cols-2 gap-x-7 gap-y-6 max-[580px]:grid-cols-1">
              <Reveal variant="up" delay={40}>
                <div
                  className="pt-2 cursor-pointer group transition-colors"
                  onClick={() => onNavigate('facilities', 'Library')}
                >
                  <BookOpen size={20} className="text-[#df6500]" />
                  <h3 className="m-0 mt-2 font-serif text-[17px] font-bold text-black group-hover:text-[#cc0000]">
                    Central &amp; Digital Library
                  </h3>
                  <p className="m-0 mt-1.5 text-[13px] leading-[1.6] text-black">
                    {FACILITIES_DATA.library.resourceRows[1].value} volumes, 3,100+ DELNET
                    e-journals, 1,048 NPTEL video lectures, and automated OPAC terminals.
                  </p>
                  <span className="inline-block mt-2 text-[12px] font-bold text-[#cc0000]">
                    Explore Library &rarr;
                  </span>
                </div>
              </Reveal>

              <Reveal variant="up" delay={90}>
                <div
                  className="pt-2 cursor-pointer group transition-colors"
                  onClick={() => onNavigate('facilities', 'Wi-Fi / Internet')}
                >
                  <Wifi size={20} className="text-[#cc0000]" />
                  <h3 className="m-0 mt-2 font-serif text-[17px] font-bold text-black group-hover:text-[#cc0000]">
                    1000 Mbps Digital Campus
                  </h3>
                  <p className="m-0 mt-1.5 text-[13px] leading-[1.6] text-black">
                    High-speed campus Wi-Fi and networked LAN spanning academic blocks, hostels,
                    R&amp;D clusters, and online examination centres.
                  </p>
                  <span className="inline-block mt-2 text-[12px] font-bold text-[#cc0000]">
                    View Connectivity &rarr;
                  </span>
                </div>
              </Reveal>

              <Reveal variant="up" delay={140}>
                <div
                  className="pt-2 cursor-pointer group transition-colors"
                  onClick={() => onNavigate('facilities', 'Hostels')}
                >
                  <ShieldCheck size={20} className="text-black" />
                  <h3 className="m-0 mt-2 font-serif text-[17px] font-bold text-black group-hover:text-[#cc0000]">
                    Hostels, Transport &amp; Sports
                  </h3>
                  <p className="m-0 mt-1.5 text-[13px] leading-[1.6] text-black">
                    24&times;7 supervised Boys &amp; Girls hostels, bus fleet across Vijayawada &amp;
                    Guntur, cricket ground, athletics track, and multi-station gym.
                  </p>
                  <span className="inline-block mt-2 text-[12px] font-bold text-[#cc0000]">
                    Explore Facilities &rarr;
                  </span>
                </div>
              </Reveal>

              <Reveal variant="up" delay={190}>
                <div
                  className="pt-2 cursor-pointer group transition-colors"
                  onClick={() => onNavigate('campus-life')}
                >
                  <Award size={20} className="text-[#df6500]" />
                  <h3 className="m-0 mt-2 font-serif text-[17px] font-bold text-black group-hover:text-[#cc0000]">
                    AAHWAN 2K26, Clubs &amp; NCC/NSS
                  </h3>
                  <p className="m-0 mt-1.5 text-[13px] leading-[1.6] text-black">
                    National cyber fests, student project expos, technical clubs, and active NCC
                    &amp; NSS community outreach programmes.
                  </p>
                  <span className="inline-block mt-2 text-[12px] font-bold text-[#cc0000]">
                    Explore Campus Life &rarr;
                  </span>
                </div>
              </Reveal>
            </div>
          </div>

          <Reveal variant="up" delay={120}>
            <div className="mt-10 pt-4 flex items-center justify-between flex-wrap gap-4">
              <div className="flex items-center gap-2">
                <CheckCircle2 size={18} className="text-[#df6500] shrink-0" />
                <span className="text-[13px] font-bold text-black">
                  Recognised &amp; Accredited Institution:
                </span>
              </div>
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
                {[
                  { label: 'UGC Autonomous', target: 'about' },
                  { label: 'JNTUK Permanent Affiliation', target: 'cells', sub: 'Mandatory Disclosure' },
                  { label: 'AICTE Approved', target: 'cells', sub: 'Mandatory Disclosure' },
                  { label: 'NAAC Accredited', target: 'naac' },
                  { label: 'NBA Tier-1 (CSE, ECE, EEE)', target: 'accreditation', sub: 'NBA' },
                  { label: 'NIRF Participating', target: 'nirf' },
                ].map((badge) => (
                  <button
                    key={badge.label}
                    type="button"
                    onClick={() => onNavigate(badge.target, badge.sub || null)}
                    className="bg-transparent border-0 border-b border-transparent p-0 text-[12.5px] font-bold text-black transition-colors hover:text-[#cc0000] hover:border-b-[#cc0000]"
                  >
                    {badge.label}
                  </button>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
