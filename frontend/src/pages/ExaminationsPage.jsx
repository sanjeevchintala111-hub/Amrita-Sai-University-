import { useEffect, useState } from 'react';
import {
  ArrowRight,
  Award,
  BookOpen,
  Calendar,
  FileCheck2,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
} from 'lucide-react';
import PageHero from '../components/PageHero';
import ImageSlot from '../components/ImageSlot';
import DocumentSlot from '../components/DocumentSlot';
import Reveal from '../components/Reveal';
import { EXAMINATIONS_DATA } from '../data/pagesPart1';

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
    <div className="inner-page acad-page adm-page exam-page" data-accent="sage">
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
          <section className="acad-band acad-band--white">
            <div className="container">
              <div className="acad-split-asymmetric">
                <Reveal variant="left">
                  <span className="acad-pill">
                    <ShieldCheck size={13} />
                    <span>Autonomous Examination Cell</span>
                  </span>
                  <h2 className="acad-heading">Examination Cell Leadership</h2>
                  <p className="acad-lead">
                    The Autonomous Examination Cell ensures fair, confidential, and timely conduct
                    of internal assessments, end-semester examinations, valuation, and degree
                    certification in alignment with JNTUK and UGC Autonomous norms.
                  </p>
                </Reveal>

                <Reveal variant="right" delay={100}>
                  <div className="adm-summary-card">
                    <div className="adm-summary-card__row">
                      <span>Office Hours</span>
                      <strong>Mon–Sat, 9:00 AM – 4:30 PM</strong>
                    </div>
                    <div className="adm-summary-card__row">
                      <span>Primary Helpline</span>
                      <strong>+91-9490797537</strong>
                    </div>
                    <div className="adm-summary-card__row">
                      <span>Official Desk</span>
                      <strong>examcell@amritasai.org.in</strong>
                    </div>
                    <a
                      href="#examinations/academic-calendar"
                      className="acad-next-btn"
                      onClick={(e) => navigateHash(e, 'examinations/academic-calendar')}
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
                className={`acad-band ${isFlipped ? 'acad-band--white' : 'acad-band--pearl'}`}
              >
                <div className="container">
                  <div
                    className={`exam-officer-row ${isFlipped ? 'exam-officer-row--flip' : ''}`}
                  >
                    <Reveal
                      variant={isFlipped ? 'right' : 'left'}
                      className="exam-officer-details"
                    >
                      <article className="exam-officer-card">
                        <span className="acad-pill">
                          <Award size={13} />
                          <span>{officer.badge}</span>
                        </span>
                        <h3 className="exam-officer-card__name">{officer.name}</h3>
                        <p className="exam-officer-card__role">{officer.designation}</p>
                        <p className="exam-officer-card__summary">{officer.summary}</p>

                        <div className="exam-officer-meta">
                          <div className="exam-meta-item">
                            <MapPin size={15} />
                            <div>
                              <strong>Address</strong>
                              <span>{officer.address}</span>
                            </div>
                          </div>

                          <div className="exam-meta-item">
                            <Phone size={15} />
                            <div>
                              <strong>Phone No</strong>
                              <div className="exam-chip-list">
                                {officer.phones.map((ph) => (
                                  <a key={ph} href={`tel:${ph}`} className="exam-meta-chip">
                                    {ph}
                                  </a>
                                ))}
                              </div>
                            </div>
                          </div>

                          <div className="exam-meta-item">
                            <Mail size={15} />
                            <div>
                              <strong>Email Id</strong>
                              <div className="exam-chip-list">
                                {officer.emails.map((email) => (
                                  <a
                                    key={email}
                                    href={`mailto:${email}`}
                                    className="exam-meta-chip"
                                  >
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
                      className="exam-officer-photo"
                    >
                      <div className="acad-frame-card exam-portrait-box">
                        <ImageSlot
                          slotId={officer.slotId}
                          label={officer.slotLabel}
                          aspectRatio="4 / 5"
                          minHeight={280}
                        />
                        <div className="exam-portrait-caption">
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

          <section className="acad-band acad-band--pearl">
            <div className="container">
              <Reveal variant="up">
                <div className="adm-section-head">
                  <span className="acad-pill">
                    <BookOpen size={13} />
                    <span>Quick Examination Resources</span>
                  </span>
                  <h2 className="acad-heading">Academic Schedules &amp; Regulations</h2>
                </div>
              </Reveal>

              <div className="adm-two-action-grid">
                <Reveal variant="left">
                  <div className="adm-action-card">
                    <div>
                      <h3>Academic Calendar (2025–2026)</h3>
                      <p>
                        Browse semester commencement, mid-term test windows, and end-semester dates
                        for B.Tech, M.Tech, MBA, and MCA cohorts.
                      </p>
                    </div>
                    <a
                      href="#examinations/academic-calendar"
                      className="adm-action-btn"
                      onClick={(e) => navigateHash(e, 'examinations/academic-calendar')}
                    >
                      <span>Open Academic Calendar</span>
                      <ArrowRight size={14} />
                    </a>
                  </div>
                </Reveal>

                <Reveal variant="right" delay={90}>
                  <div className="adm-action-card">
                    <div>
                      <h3>Autonomous Examination Rules</h3>
                      <p>
                        Review attendance criteria, credit promotion guidelines, malpractice norms,
                        and revaluation procedures.
                      </p>
                    </div>
                    <a
                      href="#examinations/examination-rules"
                      className="adm-action-btn adm-action-btn--outline"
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
          <section className="acad-band acad-band--white">
            <div className="container">
              <div className="acad-split-asymmetric">
                <Reveal variant="left">
                  <span className="acad-pill">
                    <Calendar size={13} />
                    <span>Academic Planning 2025–2026</span>
                  </span>
                  <h2 className="acad-heading">Structured Semester &amp; Assessment Timelines</h2>
                  <p className="acad-lead">{EXAMINATIONS_DATA.calendarIntro}</p>
                </Reveal>

                <Reveal variant="right" delay={100}>
                  <div className="adm-summary-card">
                    <div className="adm-summary-card__row">
                      <span>Academic Cycle</span>
                      <strong>2025–2026</strong>
                    </div>
                    <div className="adm-summary-card__row">
                      <span>Programmes Covered</span>
                      <strong>B.Tech, M.Tech, MBA, MCA</strong>
                    </div>
                    <div className="adm-summary-card__row">
                      <span>Published Schedules</span>
                      <strong>10 Year-Wise Calendars</strong>
                    </div>
                    <a href="#contact" className="acad-next-btn" onClick={(e) => navigateHash(e, 'contact')}>
                      <Phone size={14} />
                      <span>Contact Examination Cell</span>
                    </a>
                  </div>
                </Reveal>
              </div>
            </div>
          </section>

          <section className="acad-band acad-band--pearl">
            <div className="container">
              <Reveal variant="up">
                <div className="adm-section-head">
                  <span className="acad-pill">
                    <FileCheck2 size={13} />
                    <span>Programme-Wise Schedules</span>
                  </span>
                  <h2 className="acad-heading">2025–2026 Academic Calendars</h2>
                </div>
              </Reveal>

              <div className="pill-row exam-filter-bar" role="tablist" aria-label="Filter calendars">
                {CALENDAR_FILTERS.map((filter) => (
                  <button
                    key={filter}
                    type="button"
                    role="tab"
                    aria-selected={calendarFilter === filter}
                    className={`pill-tab ${calendarFilter === filter ? 'pill-tab--active' : ''}`}
                    onClick={() => setCalendarFilter(filter)}
                  >
                    {filter === 'All' ? 'All Programmes (10)' : filter}
                  </button>
                ))}
              </div>

              <div className="exam-cal-grid">
                {visibleCalendars.map((cal, idx) => (
                  <Reveal
                    key={cal.id}
                    variant={idx % 2 === 0 ? 'left' : 'right'}
                    delay={Math.min(idx * 45, 220)}
                  >
                    <article className="exam-cal-card">
                      <div className="exam-cal-card__top">
                        <span className="adm-step-badge">{cal.programme}</span>
                        <span className="exam-cal-year">{cal.year}</span>
                      </div>
                      <h3 className="exam-cal-card__title">{cal.title}</h3>
                      <div className="exam-cal-card__doc">
                        <DocumentSlot compact title="Upload / Attach Calendar PDF" />
                      </div>
                    </article>
                  </Reveal>
                ))}
              </div>
            </div>
          </section>

          {/* Photo space right below Academic Calendar cards as requested */}
          <section className="acad-band acad-band--white">
            <div className="container">
              <Reveal variant="up">
                <div className="adm-section-head">
                  <span className="acad-pill">
                    <Calendar size={13} />
                    <span>Visual Schedule &amp; Notice Board</span>
                  </span>
                  <h2 className="acad-heading">Academic Calendar Circular / Photo</h2>
                  <p className="acad-lead">
                    Upload the official signed academic calendar notification sheet, examination
                    timetable visual, or departmental schedule notice below.
                  </p>
                </div>
              </Reveal>

              <Reveal variant="zoom" delay={90}>
                <div className="acad-frame-card exam-calendar-photo-wrap">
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
          <section className="acad-band acad-band--white">
            <div className="container">
              <div className="place-split-row">
                <Reveal variant="left">
                  <div>
                    <span className="acad-pill">
                      <BookOpen size={13} />
                      <span>Autonomous Regulations</span>
                    </span>
                    <h2 className="acad-heading">Autonomous Examination Rules &amp; Regulations</h2>
                    <p className="acad-lead">
                      Guidelines governing attendance eligibility, credit promotion, continuous
                      internal assessment, malpractice prevention, script revaluation, and degree award
                      criteria across UG and PG programmes.
                    </p>
                  </div>
                </Reveal>

                <Reveal variant="right" delay={100}>
                  <div className="acad-frame-card">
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

          <section className="acad-band acad-band--pearl">
            <div className="container">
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
