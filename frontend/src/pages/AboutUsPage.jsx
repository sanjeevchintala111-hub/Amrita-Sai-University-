import { useEffect, useState } from 'react';
import { Award, Building2, Compass, Eye, Mail, MapPin, Phone, ShieldCheck, Target } from '../components/ColorIcons';
import PageHero from '../components/PageHero';
import ImageSlot from '../components/ImageSlot';
import PdfCard from '../components/PdfCard';
import Reveal from '../components/Reveal';
import CampusVideoShowcase from '../components/CampusVideoShowcase';
import AccreditationPage from './AccreditationPage';
import { ABOUT_DATA, ABOUT_TABS } from '../data/pagesPart1';
import { TW } from '../utils/tw';

const ACCREDITATION_SUB_TABS = new Set([
  'Accreditation',
  'NAAC',
  'NAAC SSR',
  'DVV',
  'AQAR Reports',
  'NBA',
  'NIRF',
]);

const ABOUT_HERO_IMAGES = {
  Overview: '/images/campus-hero-1.jpg',
  'Vision & Mission': '/images/campus-hero-2.jpg',
  Leadership: '/images/campus-hero-4.jpg',
  Campus: '/images/campus-hero-1.jpg',
  'Organization Chart': '/images/dept/dept-obe-photo.jpg',
  "Principal's Message": '/images/campus-hero-3.jpg',
  'Strategic Plan': '/images/dept/dept-cse.jpg',
};

function normalizeAboutTab(subTitle) {
  if (!subTitle) return 'Overview';
  if (subTitle === 'Layout') return 'Campus';
  return ABOUT_TABS.includes(subTitle) ? subTitle : 'Overview';
}

export default function AboutUsPage({ page, onBackHome }) {
  const isAccreditationSub = ACCREDITATION_SUB_TABS.has(page.subTitle);
  const [activeTab, setActiveTab] = useState(() => normalizeAboutTab(page.subTitle));

  useEffect(() => {
    setActiveTab(normalizeAboutTab(page.subTitle));
  }, [page.subTitle]);

  if (isAccreditationSub) {
    return (
      <AccreditationPage
        page={{
          ...page,
          subTitle: page.subTitle === 'Accreditation' ? 'NAAC' : page.subTitle,
        }}
        onBackHome={onBackHome}
      />
    );
  }

  const heroImage = ABOUT_HERO_IMAGES[activeTab] || '/images/campus-hero-1.jpg';

  const outcomeCardClass =
    'h-full bg-white border border-[#dce5f2] border-t-[3px] border-t-sage-700 rounded-2xl px-[22px] py-6 shadow-[0_10px_26px_rgba(15,23,42,0.05)] flex flex-col gap-2.5 transition-all duration-200 hover:-translate-y-[3px] hover:shadow-[0_16px_34px_rgba(15,23,42,0.09)] [&_h3]:mt-1 [&_h3]:mb-0 [&_h3]:text-[17px] [&_h3]:font-bold [&_h3]:leading-[1.3] [&_h3]:text-slate-900 [&_p]:m-0 [&_p]:text-[13.8px] [&_p]:leading-[1.62] [&_p]:text-slate-600';
  const outcomeCodeClass =
    'inline-block px-2.5 py-1 rounded-none bg-sage-50 text-sage-700 text-[11px] font-extrabold tracking-[0.06em] uppercase';

  return (
    <div className={TW.innerPage}>
      <PageHero
        eyebrow="AMRITA SAI INSTITUTE OF SCIENCE & TECHNOLOGY"
        title={activeTab === 'Overview' ? 'About Us' : activeTab}
        subtitle="Stewardship, Purpose, and Academic Excellence at Paritala"
        heroImage={heroImage}
        heroPosition="center 38%"
        onBackHome={onBackHome}
      />

      {/* ==================== 1. OVERVIEW (LARGE SAMPLE VIDEO) ==================== */}
      {activeTab === 'Overview' && (
        <div key="about-overview">
          <section className={TW.bandWhite}>
            <div className={TW.container}>
              <Reveal variant="up">
                <div className="max-w-[780px] mb-7">
                  <span className={TW.pill}>
                    <Building2 size={13} />
                    <span>Campus Film &amp; Overview</span>
                  </span>
                  <h2 className={TW.heading}>
                    Experience Amrita Sai Institute of Science &amp; Technology
                  </h2>
                  <p className={TW.lead}>
                    Established in 2007 and permanently affiliated to JNTUK, Amrita Sai is an
                    Autonomous, NAAC-accredited, and NBA Tier-1 institution located at Gani Atkuru
                    Rd, Bathinapadu, Andhra Pradesh 521180.
                  </p>
                </div>
              </Reveal>

              <Reveal variant="zoom" delay={100}>
                <div className="max-w-[1040px] mx-auto">
                  <CampusVideoShowcase />
                </div>
              </Reveal>
            </div>
          </section>

          <section className={TW.bandPearl}>
            <div className={TW.container}>
              <div className="grid grid-cols-4 gap-[18px] max-[900px]:grid-cols-1">
                {[
                  { value: '2007', label: 'Year Established' },
                  { value: 'Autonomous', label: 'JNTUK Permanent Affiliation' },
                  { value: 'NAAC & NBA', label: 'Tier-1 (CSE, ECE, EEE)' },
                  { value: '10.39 Acres', label: 'Green Campus (CRDA)' },
                ].map((stat, idx) => (
                  <Reveal key={stat.label} variant="up" delay={idx * 80}>
                    <div className={`${TW.statPill} p-5`}>
                      <strong>{stat.value}</strong>
                      <span>{stat.label}</span>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </section>
        </div>
      )}

      {/* ==================== 2. VISION & MISSION ==================== */}
      {activeTab === 'Vision & Mission' && (
        <div key="about-vision">
          <section className={TW.bandWhite}>
            <div className={TW.container}>
              <Reveal variant="up">
                <div className="max-w-[780px] mb-7">
                  <span className={TW.pill}>
                    <Compass size={13} />
                    <span>Institutional Direction</span>
                  </span>
                  <h2 className={TW.heading}>{ABOUT_DATA.vision.heading}</h2>
                  <p className={TW.lead}>{ABOUT_DATA.vision.subheading}</p>
                </div>
              </Reveal>

              <div className="grid grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] gap-9 items-center max-[900px]:grid-cols-1">
                <Reveal variant="left">
                  <div className={TW.frameCard}>
                    <ImageSlot
                      slotId="about-vision-icon"
                      label="Vision photo / banner"
                      aspectRatio="4 / 3"
                      minHeight={230}
                    />
                  </div>
                </Reveal>

                <Reveal variant="right" delay={100}>
                  <div className="bg-white border border-sage-300 border-l-4 border-l-sage-700 rounded-2xl p-7 shadow-[0_10px_28px_rgba(43,56,45,0.05)]">
                    <span className={TW.pill}>
                      <Eye size={13} />
                      <span>Our Vision</span>
                    </span>
                    <h3 className={TW.subheading}>Transforming Lives Through Innovation</h3>
                    <p className="mt-3 mb-0 text-[16px] leading-[1.7] text-slate-700">
                      &ldquo;{ABOUT_DATA.vision.visionText}&rdquo;
                    </p>
                  </div>
                </Reveal>
              </div>
            </div>
          </section>

          <section className={TW.bandPearl}>
            <div className={TW.container}>
              <div className="grid grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] gap-9 items-center max-[900px]:grid-cols-1">
                <Reveal variant="left">
                  <div className="bg-white border border-sage-300 border-l-4 border-l-sage-700 rounded-2xl p-7 shadow-[0_10px_28px_rgba(43,56,45,0.05)]">
                    <span className={TW.pill}>
                      <Target size={13} />
                      <span>Our Mission</span>
                    </span>
                    <h3 className={TW.subheading}>Global Readiness &amp; Critical Thinking</h3>
                    <p className="mt-3 mb-0 text-[16px] leading-[1.7] text-slate-700">
                      &ldquo;{ABOUT_DATA.vision.missionText}&rdquo;
                    </p>
                  </div>
                </Reveal>

                <Reveal variant="right" delay={100}>
                  <div className={TW.frameCard}>
                    <ImageSlot
                      slotId="about-mission-icon"
                      label="Mission photo / banner"
                      aspectRatio="4 / 3"
                      minHeight={230}
                    />
                  </div>
                </Reveal>
              </div>
            </div>
          </section>

          <section className={TW.bandWhite}>
            <div className={TW.container}>
              <Reveal variant="up">
                <div className="max-w-[780px] mb-7">
                  <span className={TW.pill}>
                    <Award size={13} />
                    <span>Core Values</span>
                  </span>
                  <h2 className={TW.heading}>Pillars of Value-Based Technical Education</h2>
                  <p className={TW.lead}>
                    How our vision and mission translate into everyday teaching, research, and
                    student formation on campus.
                  </p>
                </div>
              </Reveal>

              <div className={TW.grid2}>
                {ABOUT_DATA.vision.pillars.map((pillar, idx) => (
                  <Reveal key={pillar.title} variant="up" delay={idx * 85}>
                    <article className={outcomeCardClass}>
                      <div className="flex items-center justify-between gap-2">
                        <span className={outcomeCodeClass}>Pillar 0{idx + 1}</span>
                      </div>
                      <h3>{pillar.title}</h3>
                      <p>{pillar.detail}</p>
                    </article>
                  </Reveal>
                ))}
              </div>
            </div>
          </section>
        </div>
      )}

      {/* ==================== 3. LEADERSHIP ==================== */}
      {activeTab === 'Leadership' && (
        <div key="about-leadership">
          <section className={TW.bandWhite}>
            <div className={TW.container}>
              <Reveal variant="up">
                <div className="max-w-[780px] mb-7">
                  <span className={TW.pill}>
                    <Award size={13} />
                    <span>Promoters &amp; Board</span>
                  </span>
                  <h2 className={TW.heading}>{ABOUT_DATA.leadership.heading}</h2>
                  <p className="m-0 mb-2.5 text-[17px] font-semibold text-sage-700">
                    {ABOUT_DATA.leadership.subheading}
                  </p>
                  <p className={TW.lead}>{ABOUT_DATA.leadership.intro}</p>
                </div>
              </Reveal>

              <div className="grid grid-cols-3 gap-[34px] max-[900px]:grid-cols-1">
                {ABOUT_DATA.leadership.promoters.map((person, idx) => (
                  <Reveal key={person.id} variant={idx % 2 === 0 ? 'left' : 'right'} delay={idx * 70}>
                    <article className="bg-white border border-sage-100 rounded-2xl p-[18px] shadow-[0_10px_26px_rgba(43,56,45,0.05)] transition-all duration-200 hover:-translate-y-[3px] hover:border-sage-300 hover:shadow-[0_16px_34px_rgba(43,56,45,0.09)]">
                      <div className="mb-3.5">
                        <ImageSlot
                          slotId={`promoter-${person.id}`}
                          label={`Promoter portrait — ${person.name}`}
                          aspectRatio="4 / 3"
                          minHeight={200}
                        />
                      </div>
                      <div className="pt-1 px-1 pb-0.5">
                        <h3 className={TW.cardTitle}>{person.name}</h3>
                        <p className={TW.cardMeta}>{person.role}</p>
                      </div>
                    </article>
                  </Reveal>
                ))}
              </div>
            </div>
          </section>

          <section className={TW.bandPearl}>
            <div className={TW.container}>
              <Reveal variant="up">
                <div className={TW.infoCard}>
                  <span className={TW.pill}>
                    <ShieldCheck size={13} />
                    <span>Stewardship</span>
                  </span>
                  <h3 className={TW.subheading}>Governance Commitment</h3>
                  <ul className={TW.bulletList}>
                    {ABOUT_DATA.leadership.governanceBullets.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            </div>
          </section>
        </div>
      )}

      {/* ==================== 4. CAMPUS (5 MEDIUM PHOTOS ONE AFTER ONE) ==================== */}
      {activeTab === 'Campus' && (
        <div key="about-campus">
          <section className={TW.bandWhite}>
            <div className={TW.container}>
              <Reveal variant="up">
                <div className="max-w-[780px] mb-7 mx-auto text-center">
                  <span className={TW.pill}>
                    <Building2 size={13} />
                    <span>Paritala Campus Gallery</span>
                  </span>
                  <h2 className={TW.heading}>{ABOUT_DATA.campus.heading}</h2>
                  <p className={TW.lead}>
                    Five glimpses across Amrita Sai Institute of Science and Technology — academic
                    blocks, green lawns, student events, and laboratories.
                  </p>
                </div>
              </Reveal>

              <div className="max-w-[720px] mx-auto flex flex-col gap-[42px]">
                {ABOUT_DATA.campus.gallery.map((photo, idx) => (
                  <Reveal key={photo.title} variant={idx % 2 === 0 ? 'left' : 'right'} delay={60}>
                    <article className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-[0_12px_30px_rgba(15,23,42,0.06)]">
                      <div className="w-full aspect-[16/10] overflow-hidden">
                        <img
                          src={photo.image}
                          alt={photo.title}
                          className="w-full h-full object-cover block"
                        />
                      </div>
                      <div className="px-6 pt-5 pb-6">
                        <span className={outcomeCodeClass}>0{idx + 1} / 05</span>
                        <h3 className="mt-2.5 mb-1.5 text-[19px] font-bold text-slate-900">
                          {photo.title}
                        </h3>
                        <p className="m-0 text-[14px] leading-[1.65] text-slate-600">
                          {photo.caption}
                        </p>
                      </div>
                    </article>
                  </Reveal>
                ))}
              </div>
            </div>
          </section>

          <section className={TW.bandPearl}>
            <div className={TW.container}>
              <Reveal variant="up">
                <div className={TW.splitAsymmetric}>
                  <div className={TW.infoCard}>
                    <h3 className={TW.subheading}>Campus Contact &amp; Location</h3>
                    <div className="flex flex-col items-start gap-2.5 mt-4">
                      <span className="inline-flex items-center gap-[7px] px-[13px] py-2 rounded-none bg-slate-50 border border-slate-200 text-[13px] font-semibold text-slate-800">
                        <MapPin size={14} /> {ABOUT_DATA.campus.address}
                      </span>
                      <span className="inline-flex items-center gap-[7px] px-[13px] py-2 rounded-none bg-slate-50 border border-slate-200 text-[13px] font-semibold text-slate-800">
                        <Phone size={14} /> {ABOUT_DATA.campus.phones}
                      </span>
                      <span className="inline-flex items-center gap-[7px] px-[13px] py-2 rounded-none bg-slate-50 border border-slate-200 text-[13px] font-semibold text-slate-800">
                        <Mail size={14} /> {ABOUT_DATA.campus.email}
                      </span>
                    </div>
                  </div>

                  <PdfCard
                    title={ABOUT_DATA.campus.layoutPdf}
                    subtitle="Campus Layout & Buildings Master Plan"
                  />
                </div>
              </Reveal>
            </div>
          </section>
        </div>
      )}

      {/* ==================== 5. ORGANIZATION CHART ==================== */}
      {activeTab === 'Organization Chart' && (
        <div key="about-org">
          <section className={TW.bandWhite}>
            <div className={TW.container}>
              <Reveal variant="left">
                <h2 className={TW.heading}>Institutional Organization Chart</h2>
                <p className={TW.lead}>
                  Governance hierarchy spanning Governing Body, Academic Council, Principal, Heads
                  of Departments, and Administrative Cells.
                </p>
                <div className="mt-5">
                  <PdfCard
                    title="ASIST-Organization-Chart.pdf"
                    subtitle="Official Institutional Organization Structure"
                  />
                </div>
              </Reveal>

              <Reveal variant="zoom" delay={100}>
                <div className={`${TW.frameCard} mt-5`}>
                  <ImageSlot
                    slotId="about-org-chart"
                    label="Organization Chart diagram"
                    aspectRatio="16 / 9"
                    minHeight={260}
                  />
                </div>
              </Reveal>
            </div>
          </section>
        </div>
      )}

      {/* ==================== 6. PRINCIPAL'S MESSAGE ==================== */}
      {activeTab === "Principal's Message" && (
        <div key="about-principal">
          <section className={TW.bandWhite}>
            <div className={TW.container}>
              <Reveal variant="up">
                <div className="max-w-[780px] mb-7">
                  <span className={TW.pill}>
                    <Award size={13} />
                    <span>Office of the Principal</span>
                  </span>
                  <h2 className={TW.heading}>{ABOUT_DATA.principal.heading}</h2>
                  <p className="m-0 mb-2.5 text-[17px] font-semibold text-sage-700">
                    {ABOUT_DATA.principal.subheading}
                  </p>
                </div>
              </Reveal>

              <div className={`${TW.grid2Profile} mt-5`}>
                <Reveal variant="left">
                  <div className={TW.profileCard}>
                    <ImageSlot
                      slotId="principal-portrait"
                      label="Principal portrait — Dr. M. SASIDHAR"
                      aspectRatio="3 / 4"
                      minHeight={280}
                    />
                    <div className="pt-3.5 px-1 pb-1">
                      <h3 className={TW.cardTitle}>{ABOUT_DATA.principal.name}</h3>
                      <p className={TW.cardMeta}>{ABOUT_DATA.principal.qualifications}</p>
                    </div>
                  </div>
                </Reveal>

                <Reveal variant="right" delay={100}>
                  <div className={TW.infoCard}>
                    {ABOUT_DATA.principal.paragraphs.map((para, idx) => (
                      <p key={idx} className={TW.cardText}>
                        {para}
                      </p>
                    ))}
                  </div>
                </Reveal>
              </div>
            </div>
          </section>

          <section className={TW.bandPearl}>
            <div className={TW.container}>
              <Reveal variant="zoom">
                <div className="max-w-[680px] mx-auto">
                  <div className={TW.frameCard}>
                    <ImageSlot
                      slotId="principal-bottom-banner"
                      label="Principal message campus photo (medium rectangle)"
                      aspectRatio="16 / 9"
                      minHeight={260}
                    />
                  </div>
                </div>
              </Reveal>
            </div>
          </section>
        </div>
      )}

      {/* ==================== 7. STRATEGIC PLAN ==================== */}
      {activeTab === 'Strategic Plan' && (
        <div key="about-strategic">
          <section className={TW.bandWhite}>
            <div className={TW.container}>
              <Reveal variant="up">
                <h2 className={TW.heading}>Institutional Strategic Plan</h2>
                <p className={TW.lead}>
                  Long-term roadmap for academic autonomy, research excellence, IDEA Lab innovation,
                  and industry-aligned graduate outcomes.
                </p>
                <div className="mt-5">
                  <PdfCard
                    title="ASIST-Strategic-Plan.pdf"
                    subtitle="Institutional Perspective & Strategic Development Plan"
                  />
                </div>
              </Reveal>
            </div>
          </section>
        </div>
      )}
    </div>
  );
}
