import { useEffect, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import {
  Award,
  BookOpen,
  Calendar,
  FileCheck2,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
} from '../components/ColorIcons';
import PageHero from '../components/PageHero';
import ImageSlot from '../components/ImageSlot';
import DocumentSlot from '../components/DocumentSlot';
import Reveal from '../components/Reveal';
import { EXAMINATIONS_DATA } from '../data/pagesPart1';
import { TW } from '../utils/tw';

const EXAM_TABS = ['COE', 'Academic Calendar', 'Examination Rules'];
const CALENDAR_FILTERS = ['All', 'B.Tech', 'M.Tech', 'MBA', 'MCA'];

const EXAM_HERO_IMAGES = {
  COE: '/images/campus-hero-2.jpg',
  'Academic Calendar': '/images/campus-hero-4.jpg',
  'Examination Rules': '/images/dept/dept-obe-photo.jpg',
};

function normalizeExamTab(subTitle) {
  if (!subTitle || subTitle === 'Autonomous Section') return 'COE';
  return EXAM_TABS.includes(subTitle) ? subTitle : 'COE';
}

export default function ExaminationsPage({ page, onBackHome }) {
  const [activeTab, setActiveTab] = useState(() => normalizeExamTab(page.subTitle));
  const [calendarFilter, setCalendarFilter] = useState('All');

  useEffect(() => {
    setActiveTab(normalizeExamTab(page.subTitle));
  }, [page.subTitle]);

  const heroImage = EXAM_HERO_IMAGES[activeTab] || '/images/campus-hero-2.jpg';

  const visibleCalendars = EXAMINATIONS_DATA.calendars.filter(
    (item) => calendarFilter === 'All' || item.programme === calendarFilter
  );

  const navigateHash = (e, target) => {
    e.preventDefault();
    window.location.hash = target;
  };

  return (
    <div className={TW.innerPage}>
      <PageHero
        eyebrow="AUTONOMOUS EXAMINATION CELL"
        title={
          activeTab === 'COE'
            ? 'Controller of Examinations (COE)'
            : activeTab === 'Examination Rules'
              ? 'Examination Rules & Regulations'
              : 'Academic Calendar'
        }
        subtitle={
          activeTab === 'COE'
            ? 'Transparent Evaluation, Academic Integrity & Autonomous Assessment'
            : activeTab === 'Academic Calendar'
              ? '2025–2026 Academic Schedules Across UG & PG Programmes'
              : 'Guidelines Governing Attendance, Grading, Promotion & Certification'
        }
        heroImage={heroImage}
        heroPosition="center 36%"
        onBackHome={onBackHome}
      />

      {/* ==================== 1. CONTROLLER OF EXAMINATIONS ==================== */}
      {activeTab === 'COE' && (
        <div key="exam-coe">
          <section className={TW.bandWhite}>
            <div className={TW.container}>
              <div className={TW.splitAsymmetric}>
                <Reveal variant="left">
                  <span className={TW.pill}>
                    <ShieldCheck size={13} />
                    <span>Autonomous Examination Cell</span>
                  </span>
                  <h2 className={TW.heading}>Examination Cell Leadership</h2>
                  <p className={TW.lead}>
                    The Autonomous Examination Cell ensures fair, confidential, and timely conduct
                    of internal assessments, end-semester examinations, valuation, and degree
                    certification in alignment with JNTUK and UGC Autonomous norms.
                  </p>
                </Reveal>

                <Reveal variant="right" delay={100}>
                  <div className={TW.summaryCard}>
                    <div className={TW.summaryRow}>
                      <span>Office Hours</span>
                      <strong>Mon–Sat, 9:00 AM – 4:30 PM</strong>
                    </div>
                    <div className={TW.summaryRow}>
                      <span>Primary Helpline</span>
                      <strong>+91-9490797537</strong>
                    </div>
                    <div className={TW.summaryRow}>
                      <span>Official Desk</span>
                      <strong>examcell@amritasai.org.in</strong>
                    </div>
                    <a
                      href="#admissions/academic-calendar"
                      className={TW.nextBtn}
                      onClick={(e) => {
                        e.preventDefault();
                        setActiveTab('Academic Calendar');
                      }}
                    >
                      <Calendar size={14} />
                      <span>View Academic Calendar</span>
                    </a>
                  </div>
                </Reveal>
              </div>
            </div>
          </section>

          {EXAMINATIONS_DATA.officers.map((officer, idx) => {
            const isFlipped = idx % 2 === 1;
            return (
              <section
                key={officer.id}
                className={isFlipped ? TW.bandWhite : TW.bandPearl}
              >
                <div className={TW.container}>
                  <div className={isFlipped ? TW.officerRowFlip : TW.officerRow}>
                    <Reveal variant={isFlipped ? 'right' : 'left'}>
                      <article className={TW.officerCard}>
                        <span className={TW.pill}>
                          <Award size={13} />
                          <span>{officer.badge}</span>
                        </span>
                        <h3 className={TW.officerName}>{officer.name}</h3>
                        <p className={TW.officerRole}>{officer.designation}</p>
                        <p className={TW.officerSummary}>{officer.summary}</p>

                        <div className={TW.officerMeta}>
                          <div className={TW.metaItem}>
                            <MapPin size={15} />
                            <div>
                              <strong>Address</strong>
                              <span>{officer.address}</span>
                            </div>
                          </div>

                          <div className={TW.metaItem}>
                            <Phone size={15} />
                            <div>
                              <strong>Phone No</strong>
                              <div className="flex flex-wrap gap-2 mt-0.5">
                                {officer.phones.map((ph) => (
                                  <a key={ph} href={`tel:${ph}`} className={TW.metaChip}>
                                    {ph}
                                  </a>
                                ))}
                              </div>
                            </div>
                          </div>

                          <div className={TW.metaItem}>
                            <Mail size={15} />
                            <div>
                              <strong>Email Id</strong>
                              <div className="flex flex-wrap gap-2 mt-0.5">
                                {officer.emails.map((email) => (
                                  <a key={email} href={`mailto:${email}`} className={TW.metaChip}>
                                    {email}
                                  </a>
                                ))}
                              </div>
                            </div>
                          </div>
                        </div>
                      </article>
                    </Reveal>

                    <Reveal
                      variant={isFlipped ? 'left' : 'right'}
                      delay={110}
                      className={isFlipped ? '-order-1 max-[900px]:order-none' : ''}
                    >
                      <div className={TW.portraitBox}>
                        <ImageSlot
                          slotId={officer.slotId}
                          label={officer.slotLabel}
                          aspectRatio="4 / 5"
                          minHeight={280}
                        />
                        <div className={TW.portraitCaption}>
                          <strong>{officer.name}</strong>
                          <span>{officer.badge}</span>
                        </div>
                      </div>
                    </Reveal>
                  </div>
                </div>
              </section>
            );
          })}

          <section className={TW.bandPearl}>
            <div className={TW.container}>
              <Reveal variant="up">
                <div className={TW.sectionHeadBlock}>
                  <span className={TW.pill}>
                    <BookOpen size={13} />
                    <span>Quick Examination Resources</span>
                  </span>
                  <h2 className={TW.heading}>Academic Schedules &amp; Regulations</h2>
                </div>
              </Reveal>

              <div className={TW.twoActionGrid}>
                <Reveal variant="left">
                  <div className={TW.actionCard}>
                    <div>
                      <h3>Academic Calendar (2025–2026)</h3>
                      <p>
                        Browse semester commencement, mid-term test windows, and end-semester dates
                        for B.Tech, M.Tech, MBA, and MCA cohorts.
                      </p>
                    </div>
                    <a
                      href="#examinations/academic-calendar"
                      className={TW.actionBtn}
                      onClick={(e) => navigateHash(e, 'examinations/academic-calendar')}
                    >
                      <span>Open Academic Calendar</span>
                      <ArrowRight size={14} />
                    </a>
                  </div>
                </Reveal>

                <Reveal variant="right" delay={90}>
                  <div className={TW.actionCard}>
                    <div>
                      <h3>Autonomous Examination Rules</h3>
                      <p>
                        Review attendance criteria, credit promotion guidelines, malpractice norms,
                        and revaluation procedures.
                      </p>
                    </div>
                    <a
                      href="#examinations/examination-rules"
                      className={TW.actionBtnOutline}
                      onClick={(e) => navigateHash(e, 'examinations/examination-rules')}
                    >
                      <span>View Rules &amp; Regulations</span>
                      <ArrowRight size={14} />
                    </a>
                  </div>
                </Reveal>
              </div>
            </div>
          </section>
        </div>
      )}

      {/* ==================== 2. ACADEMIC CALENDAR ==================== */}
      {activeTab === 'Academic Calendar' && (
        <div key="exam-calendar">
          <section className={TW.bandWhite}>
            <div className={TW.container}>
              <div className={TW.splitAsymmetric}>
                <Reveal variant="left">
                  <span className={TW.pill}>
                    <Calendar size={13} />
                    <span>Academic Planning 2025–2026</span>
                  </span>
                  <h2 className={TW.heading}>Structured Semester &amp; Assessment Timelines</h2>
                  <p className={TW.lead}>{EXAMINATIONS_DATA.calendarIntro}</p>
                </Reveal>

                <Reveal variant="right" delay={100}>
                  <div className={TW.summaryCard}>
                    <div className={TW.summaryRow}>
                      <span>Academic Cycle</span>
                      <strong>2025–2026</strong>
                    </div>
                    <div className={TW.summaryRow}>
                      <span>Programmes Covered</span>
                      <strong>B.Tech, M.Tech, MBA, MCA</strong>
                    </div>
                    <div className={TW.summaryRow}>
                      <span>Published Schedules</span>
                      <strong>10 Year-Wise Calendars</strong>
                    </div>
                    <a href="#contact" className={TW.nextBtn} onClick={(e) => navigateHash(e, 'contact')}>
                      <Phone size={14} />
                      <span>Contact Examination Cell</span>
                    </a>
                  </div>
                </Reveal>
              </div>
            </div>
          </section>

          <section className={TW.bandPearl}>
            <div className={TW.container}>
              <Reveal variant="up">
                <div className={TW.sectionHeadBlock}>
                  <span className={TW.pill}>
                    <FileCheck2 size={13} />
                    <span>Programme-Wise Schedules</span>
                  </span>
                  <h2 className={TW.heading}>2025–2026 Academic Calendars</h2>
                </div>
              </Reveal>

              <div className={`${TW.pillTabs} mb-[22px]`} role="tablist" aria-label="Filter calendars">
                {CALENDAR_FILTERS.map((filter) => (
                  <button
                    key={filter}
                    type="button"
                    role="tab"
                    aria-selected={calendarFilter === filter}
                    className={calendarFilter === filter ? TW.pillTabActive : TW.pillTab}
                    onClick={() => setCalendarFilter(filter)}
                  >
                    {filter === 'All' ? 'All Programmes (10)' : filter}
                  </button>
                ))}
              </div>

              <div className={`${TW.grid2} gap-[18px]`}>
                {visibleCalendars.map((cal, idx) => (
                  <Reveal
                    key={cal.id}
                    variant={idx % 2 === 0 ? 'left' : 'right'}
                    delay={Math.min(idx * 45, 220)}
                  >
                    <article className="h-full bg-white border border-sage-300 border-t-[3px] border-t-sage-700 rounded-none p-5 flex flex-col justify-between gap-3.5 shadow-[0_8px_20px_rgba(43,56,45,0.05)]">
                      <div className="flex items-center justify-between gap-2.5">
                        <span className={TW.stepBadge}>{cal.programme}</span>
                        <span className="text-[12px] font-bold text-sage-700">{cal.year}</span>
                      </div>
                      <h3 className="m-0 text-[16px] font-bold leading-[1.45] text-ink-900">
                        {cal.title}
                      </h3>
                      <div className="pt-2.5 border-t border-sage-100">
                        <DocumentSlot compact title="Upload / Attach Calendar PDF" />
                      </div>
                    </article>
                  </Reveal>
                ))}
              </div>
            </div>
          </section>

          {/* Photo space right below Academic Calendar cards as requested */}
          <section className={TW.bandWhite}>
            <div className={TW.container}>
              <Reveal variant="up">
                <div className={TW.sectionHeadBlock}>
                  <span className={TW.pill}>
                    <Calendar size={13} />
                    <span>Visual Schedule &amp; Notice Board</span>
                  </span>
                  <h2 className={TW.heading}>Academic Calendar Circular / Photo</h2>
                  <p className={TW.lead}>
                    Upload the official signed academic calendar notification sheet, examination
                    timetable visual, or departmental schedule notice below.
                  </p>
                </div>
              </Reveal>

              <Reveal variant="zoom" delay={90}>
                <div className="max-w-[880px] bg-sage-50 border border-sage-300 rounded-2xl p-[18px] shadow-[0_10px_26px_rgba(43,56,45,0.05)]">
                  <ImageSlot
                    slotId="exam-calendar-photo"
                    label="Academic Calendar Photo / Signed Notification Image"
                    aspectRatio="16 / 9"
                    minHeight={360}
                  />
                </div>
              </Reveal>
            </div>
          </section>
        </div>
      )}

      {/* ==================== 3. EXAMINATION RULES ==================== */}
      {activeTab === 'Examination Rules' && (
        <div key="exam-rules">
          <section className={TW.bandWhite}>
            <div className={TW.container}>
              <div className={TW.placeSplitRow}>
                <Reveal variant="left">
                  <div>
                    <span className={TW.pill}>
                      <BookOpen size={13} />
                      <span>Autonomous Regulations</span>
                    </span>
                    <h2 className={TW.heading}>Autonomous Examination Rules &amp; Regulations</h2>
                    <p className={TW.lead}>
                      Guidelines governing attendance eligibility, credit promotion, continuous
                      internal assessment, malpractice prevention, script revaluation, and degree award
                      criteria across UG and PG programmes.
                    </p>
                  </div>
                </Reveal>

                <Reveal variant="right" delay={100}>
                  <div className={TW.frameCard}>
                    <ImageSlot
                      slotId="exam-rules-photo"
                      label="Autonomous Examination Cell & Regulations Photo"
                      defaultSrc="/images/dept/dept-obe-photo.jpg"
                      aspectRatio="16 / 10"
                      minHeight={240}
                    />
                  </div>
                </Reveal>
              </div>
            </div>
          </section>

          <section className={TW.bandPearl}>
            <div className={TW.container}>
              <Reveal variant="zoom">
                <DocumentSlot
                  large
                  title="ASIST-Autonomous-Examination-Rules.pdf"
                  subtitle="Upload or preview the official Autonomous Examination Cell Handbook"
                  accept=".pdf"
                />
              </Reveal>
            </div>
          </section>
        </div>
      )}
    </div>
  );
}
