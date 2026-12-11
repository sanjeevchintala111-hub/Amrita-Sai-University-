import { useEffect, useState } from 'react';
import { ArrowRight, ChevronDown } from 'lucide-react';
import {
  Award,
  Calendar,
  CheckCircle2,
  FileCheck2,
  GraduationCap,
  HelpCircle,
  Home,
  Laptop,
  Phone,
  Send,
  Tablet,
} from '../components/ColorIcons';
import PageHero from '../components/PageHero';
import ImageSlot from '../components/ImageSlot';
import DocumentSlot from '../components/DocumentSlot';
import Reveal from '../components/Reveal';
import ExaminationsPage from './ExaminationsPage';
import { ADMISSIONS_DATA, ADMISSIONS_TABS } from '../data/pagesPart1';
import { TW } from '../utils/tw';

const EXAM_SUB_TABS = new Set([
  'Examinations',
  'Autonomous Section',
  'COE',
  'Academic Calendar',
  'Examination Rules',
]);

const ADMISSIONS_HERO_IMAGES = {
  'Admission Process': '/images/campus-hero-1.jpg',
  'Eligibility Criteria': '/images/campus-hero-2.jpg',
  'Important Dates': '/images/campus-hero-3.jpg',
  'Fee Structure': '/images/campus-hero-4.jpg',
  Scholarship: '/images/campus-hero-5.jpg',
  FAQs: '/images/dept/dept-obe-photo.jpg',
};

function normalizeAdmissionsTab(subTitle) {
  if (!subTitle) return 'Admission Process';
  return ADMISSIONS_TABS.includes(subTitle) ? subTitle : 'Admission Process';
}

export default function AdmissionsPage({ page, onBackHome }) {
  const isExamSub = EXAM_SUB_TABS.has(page.subTitle);
  const [activeTab, setActiveTab] = useState(() => normalizeAdmissionsTab(page.subTitle));
  const [feeFilter, setFeeFilter] = useState('All');
  const [openFaqIdx, setOpenFaqIdx] = useState(0);

  useEffect(() => {
    setActiveTab(normalizeAdmissionsTab(page.subTitle));
  }, [page.subTitle]);

  if (isExamSub) {
    return (
      <ExaminationsPage
        page={{
          ...page,
          subTitle: page.subTitle === 'Examinations' ? 'COE' : page.subTitle,
        }}
        onBackHome={onBackHome}
      />
    );
  }

  const heroImage = ADMISSIONS_HERO_IMAGES[activeTab] || '/images/campus-hero-1.jpg';

  const filteredFeeRows = ADMISSIONS_DATA.feeTable.filter((row) => {
    if (feeFilter === 'All') return true;
    if (feeFilter === 'B.Tech') return row.course === 'B.Tech';
    if (feeFilter === 'Lateral & Diploma')
      return row.course === 'Lateral Entry' || row.course === 'Diploma';
    return ['MBA', 'MHM', 'MCA', 'M.Tech'].includes(row.course);
  });

  const goToApply = (e) => {
    e.preventDefault();
    window.location.hash = 'apply';
  };

  const goToContact = (e) => {
    e.preventDefault();
    window.location.hash = 'contact';
  };

  const benchCardClass =
    'bg-white border border-sage-300 border-t-[3px] border-t-sage-700 rounded-none p-5 shadow-[0_8px_22px_rgba(43,56,45,0.05)] [&_h3]:m-0 [&_h3]:mb-3.5 [&_h3]:text-[16px] [&_h3]:font-bold [&_h3]:text-ink-900';
  const benchRowClass =
    'flex items-center justify-between px-3 py-2.5 rounded-lg bg-sage-50 border border-sage-100 mt-2 text-[13px] [&_span]:text-sage-700 [&_span]:font-semibold [&_strong]:text-ink-900 [&_strong]:font-extrabold';
  const benchNoteClass = 'mt-3.5 mb-0 text-[12.5px] italic text-sage-700';

  return (
    <div className={TW.innerPage}>
      <PageHero
        eyebrow="ADMISSIONS • COUNSELLING CODE: ASIP"
        title={activeTab === 'Scholarship' ? 'Scholarships & Merit Benefits' : activeTab}
        subtitle={
          activeTab === 'Admission Process'
            ? 'Your Journey to Amrita Sai Begins Here'
            : activeTab === 'Important Dates'
              ? 'Key Timelines for Admissions and Academics'
              : activeTab === 'Fee Structure'
                ? 'Fee Details for Admissions 2026–27'
                : activeTab === 'Scholarship'
                  ? 'Recognising Merit. Supporting Commitment.'
                  : activeTab === 'FAQs'
                    ? 'Answers That Help You Decide with Confidence'
                    : 'Academic Readiness, Entrance Merit & Regulatory Alignment'
        }
        heroImage={heroImage}
        heroPosition="center 35%"
        onBackHome={onBackHome}
      />

      {/* ==================== 1. ADMISSION PROCESS ==================== */}
      {activeTab === 'Admission Process' && (
        <div key="adm-process">
          <section className={TW.bandWhite}>
            <div className={TW.container}>
              <div className={TW.splitAsymmetric}>
                <Reveal variant="left">
                  <span className={TW.pill}>
                    <GraduationCap size={13} />
                    <span>Admissions Overview</span>
                  </span>
                  <h2 className={TW.heading}>Your Journey to Amrita Sai Begins Here</h2>
                  <p className={TW.lead}>{ADMISSIONS_DATA.processIntro}</p>
                </Reveal>

                <Reveal variant="right" delay={100}>
                  <div className={TW.summaryCard}>
                    <div className={TW.summaryRow}>
                      <span>Counselling Code</span>
                      <strong>ASIP</strong>
                    </div>
                    <div className={TW.summaryRow}>
                      <span>Admission Modes</span>
                      <strong>Convener &amp; Category-B</strong>
                    </div>
                    <div className={TW.summaryRow}>
                      <span>Helpline</span>
                      <strong>+91-9490797539</strong>
                    </div>
                    <a href="#apply" className={TW.nextBtn} onClick={goToApply}>
                      <Send size={14} />
                      <span>Apply Now</span>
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
                    <CheckCircle2 size={13} />
                    <span>Step-by-Step Pathway</span>
                  </span>
                  <h2 className={TW.heading}>6-Step Admission Workflow</h2>
                </div>
              </Reveal>

              <div className={TW.grid3}>
                {ADMISSIONS_DATA.processSteps.map((item, idx) => (
                  <Reveal
                    key={item.step}
                    variant={idx % 2 === 0 ? 'left' : 'right'}
                    delay={idx * 65}
                  >
                    <article className={TW.stepCard}>
                      <div className="flex items-center justify-between mb-2.5">
                        <span className={TW.stepBadge}>{item.step}</span>
                        {idx === ADMISSIONS_DATA.processSteps.length - 1 && (
                          <CheckCircle2 size={18} className="text-sage-700" />
                        )}
                      </div>
                      <h3>{item.title}</h3>
                      <p>{item.detail}</p>
                    </article>
                  </Reveal>
                ))}
              </div>
            </div>
          </section>

          <section className={TW.bandWhite}>
            <div className={TW.container}>
              <Reveal variant="up">
                <div className={TW.sectionHeadBlock}>
                  <span className={TW.pill}>
                    <FileCheck2 size={13} />
                    <span>Official Intake Document</span>
                  </span>
                  <h2 className={TW.heading}>Proposed Sanctioned Details</h2>
                </div>
              </Reveal>

              <Reveal variant="zoom" delay={80}>
                <DocumentSlot
                  title="Proposed Sanctioned Details"
                  subtitle="Approved intake capacities across Diploma, B.Tech, M.Tech, MBA & MCA"
                  large
                />
              </Reveal>
            </div>
          </section>

          <section className={TW.bandPearl}>
            <div className={TW.container}>
              <Reveal variant="up">
                <div className={TW.sectionHeadBlock}>
                  <h2 className={TW.heading}>Category-B Guidelines</h2>
                  <p className={TW.lead}>{ADMISSIONS_DATA.categoryBIntro}</p>
                </div>
              </Reveal>

              <Reveal variant="up" delay={90}>
                <div className={TW.tableWrap}>
                  <table className={TW.dataTable}>
                    <thead>
                      <tr>
                        <th>Course Name</th>
                        <th>Guidelines (Document Upload)</th>
                        <th>Application</th>
                      </tr>
                    </thead>
                    <tbody>
                      {ADMISSIONS_DATA.categoryBCourses.map((course) => (
                        <tr key={course}>
                          <td>
                            <strong>{course}</strong>
                          </td>
                          <td>
                            <DocumentSlot
                              title="Upload / View Official Guidelines"
                              compact
                            />
                          </td>
                          <td>
                            <a
                              href="#apply"
                              className="inline-flex items-center px-3.5 py-1.5 rounded-none bg-sage-700 text-white text-[12.5px] font-bold hover:bg-sage-800"
                              onClick={goToApply}
                            >
                              Apply Now
                            </a>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </Reveal>
            </div>
          </section>

          <section className={TW.bandWhite}>
            <div className={TW.container}>
              <Reveal variant="up">
                <h2 className={TW.heading}>Take the Next Step</h2>
              </Reveal>
              <div className={TW.nextGrid}>
                <Reveal variant="left">
                  <div className={TW.actionCard}>
                    <h3>Apply Online</h3>
                    <p>Start your application for the programme of your choice.</p>
                    <a href="#apply" className={TW.actionBtn} onClick={goToApply}>
                      <Send size={14} />
                      <span>Apply Now</span>
                    </a>
                  </div>
                </Reveal>

                <Reveal variant="up" delay={80}>
                  <div className={TW.actionCard}>
                    <h3>Admissions Counselling</h3>
                    <p>Speak with our admissions counsellors for personalised guidance.</p>
                    <a href="tel:9490797539" className={TW.actionBtn}>
                      <Phone size={14} />
                      <span>Call Us at: 9490797539</span>
                    </a>
                  </div>
                </Reveal>

                <Reveal variant="right" delay={140}>
                  <div className={TW.actionCard}>
                    <h3>Information Brochure</h3>
                    <p>Get complete information on programmes, regulations, and admission requirements.</p>
                    <DocumentSlot
                      title="Upload / Download Brochure"
                      compact
                    />
                  </div>
                </Reveal>
              </div>
            </div>
          </section>
        </div>
      )}

      {/* ==================== 2. ELIGIBILITY CRITERIA ==================== */}
      {activeTab === 'Eligibility Criteria' && (
        <div key="adm-eligibility">
          <section className={TW.bandWhite}>
            <div className={TW.container}>
              <Reveal variant="up">
                <div className={TW.sectionHeadBlock}>
                  <span className={TW.pill}>
                    <GraduationCap size={13} />
                    <span>Eligibility Criteria</span>
                  </span>
                  <h2 className={TW.heading}>Academic &amp; Entrance Requirements</h2>
                  <p className={TW.lead}>{ADMISSIONS_DATA.eligibilityIntro}</p>
                </div>
              </Reveal>
            </div>
          </section>

          <section className={TW.bandPearl}>
            <div className={TW.container}>
              <Reveal variant="up">
                <div className={TW.sectionHeadBlock}>
                  <h2 className={TW.heading}>Programme-Wise Eligibility</h2>
                </div>
              </Reveal>

              <div className={`${TW.grid2} gap-[22px]`}>
                {ADMISSIONS_DATA.eligibilityCards.map((card, idx) => (
                  <Reveal
                    key={card.id}
                    variant={idx % 2 === 0 ? 'left' : 'right'}
                    delay={idx * 80}
                  >
                    <article className="h-full bg-white border border-sage-300 rounded-2xl p-[22px] shadow-[0_8px_24px_rgba(43,56,45,0.05)]">
                      <div className="flex items-center gap-4 pb-4 border-b border-sage-100">
                        <div className="w-[88px] shrink-0">
                          <ImageSlot
                            slotId={`eligibility-icon-${card.id}`}
                            label={`${card.program} icon`}
                            aspectRatio="1 / 1"
                            minHeight={88}
                            compact
                          />
                        </div>
                        <div>
                          <h3 className="m-0 mb-1.5 text-[18px] font-bold text-ink-900">
                            {card.program}
                          </h3>
                          <span className={TW.examTag}>Entrance: {card.exam}</span>
                        </div>
                      </div>

                      <div className="pt-3.5">
                        <p className="m-0 mb-1 text-[11.5px] font-bold uppercase tracking-[0.06em] text-sage-700">
                          Eligible Education
                        </p>
                        <p className="m-0 mb-3 text-[14.5px] font-semibold text-ink-900">
                          {card.education}
                        </p>
                        <p className="m-0 px-3 py-2.5 rounded-lg border border-dashed border-sage-300 bg-sage-50 text-[12.5px] leading-[1.5] text-ink-700">
                          {card.note}
                        </p>
                      </div>
                    </article>
                  </Reveal>
                ))}
              </div>
            </div>
          </section>

          <section className={TW.bandWhite}>
            <div className={TW.container}>
              <Reveal variant="up">
                <h2 className={TW.heading}>Next Steps</h2>
              </Reveal>
              <div className={TW.twoActionGrid}>
                <Reveal variant="left">
                  <div className={TW.actionCard}>
                    <p>Start your application for the programme of your choice.</p>
                    <a href="#apply" className={TW.actionBtn} onClick={goToApply}>
                      <Send size={14} />
                      <span>Apply Now</span>
                    </a>
                  </div>
                </Reveal>
                <Reveal variant="right" delay={80}>
                  <div className={TW.actionCard}>
                    <p>Reach out via our education counsellors for personalised guidance.</p>
                    <a href="tel:9490797539" className={TW.actionBtn}>
                      <Phone size={14} />
                      <span>Call Us at: 9490797539</span>
                    </a>
                  </div>
                </Reveal>
              </div>
            </div>
          </section>
        </div>
      )}

      {/* ==================== 3. IMPORTANT DATES ==================== */}
      {activeTab === 'Important Dates' && (
        <div key="adm-dates">
          <section className={TW.bandWhite}>
            <div className={TW.container}>
              <div className={TW.splitAsymmetric}>
                <Reveal variant="left">
                  <span className={TW.pill}>
                    <Calendar size={13} />
                    <span>Schedule &amp; Milestones</span>
                  </span>
                  <h2 className={TW.heading}>Key Timelines for Admissions and Academics</h2>
                  <p className={TW.lead}>{ADMISSIONS_DATA.importantDatesIntro}</p>
                </Reveal>

                <Reveal variant="right" delay={100}>
                  <div className="bg-sage-100 border border-sage-300 rounded-2xl p-6">
                    <h3 className="m-0 mb-2 text-[19px] font-bold text-ink-900">Stay Informed!</h3>
                    <p className="m-0 mb-4 text-[13.5px] text-ink-700 leading-[1.55]">
                      Start your application within the applicable timelines or contact our desk.
                    </p>
                    <div className="flex flex-wrap gap-2.5">
                      <a href="#apply" className={TW.actionBtn} onClick={goToApply}>
                        <Send size={14} />
                        <span>Apply Now</span>
                      </a>
                      <a href="tel:9490797539" className={TW.actionBtnOutline}>
                        <Phone size={14} />
                        <span>Call Us at: 9490797539</span>
                      </a>
                    </div>
                  </div>
                </Reveal>
              </div>
            </div>
          </section>

          <section className={TW.bandPearl}>
            <div className={TW.container}>
              <Reveal variant="zoom">
                <div className={TW.frameCard}>
                  <ImageSlot
                    slotId="admissions-ap-cets-2026"
                    label="APSCHE AP-CETs 2026 Notification table image"
                    aspectRatio="16 / 9"
                    minHeight={320}
                  />
                </div>
              </Reveal>

              <Reveal variant="up" delay={100}>
                <div className="mt-5">
                  <DocumentSlot
                    title="Official Admissions & Academic Schedule Document"
                    subtitle="Attach APSCHE / Institute notification PDF for download and preview"
                  />
                </div>
              </Reveal>
            </div>
          </section>
        </div>
      )}

      {/* ==================== 4. FEE STRUCTURE ==================== */}
      {activeTab === 'Fee Structure' && (
        <div key="adm-fees">
          <section className={TW.bandWhite}>
            <div className={TW.container}>
              <Reveal variant="up">
                <div className={TW.sectionHeadBlock}>
                  <span className={TW.pill}>
                    <FileCheck2 size={13} />
                    <span>2026–27 Academic Year</span>
                  </span>
                  <h2 className={TW.heading}>Programme-Wise Fee Details</h2>
                  <p className={TW.lead}>{ADMISSIONS_DATA.feeIntro}</p>
                </div>

                <div className={`${TW.pillTabs} mt-4`} role="tablist">
                  {['All', 'B.Tech', 'Lateral & Diploma', 'Postgraduate'].map((grp) => (
                    <button
                      key={grp}
                      type="button"
                      role="tab"
                      aria-selected={feeFilter === grp}
                      className={feeFilter === grp ? TW.pillTabActive : TW.pillTab}
                      onClick={() => setFeeFilter(grp)}
                    >
                      {grp}
                    </button>
                  ))}
                </div>
              </Reveal>

              <Reveal variant="up" delay={90}>
                <div className={`${TW.tableWrap} mt-5`}>
                  <table className={TW.dataTable}>
                    <thead>
                      <tr>
                        <th>S.No</th>
                        <th>Course</th>
                        <th>Branch</th>
                        <th>Convener Fee (AP)</th>
                        <th>Management Fee / Annum</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredFeeRows.map((row) => (
                        <tr key={`${row.sno}-${row.branch}`}>
                          <td>{row.sno}</td>
                          <td>
                            <strong>{row.course}</strong>
                          </td>
                          <td>{row.branch}</td>
                          <td>{row.convener}</td>
                          <td>
                            <strong>{row.management}</strong>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div className="mt-5">
                  <DocumentSlot
                    title="Official Approved Fee Structure Notification"
                    subtitle="Upload or attach signed GO / Institutional Fee Schedule PDF"
                  />
                </div>
              </Reveal>
            </div>
          </section>

          <section className={TW.bandPearl}>
            <div className={TW.container}>
              <Reveal variant="up">
                <div className={TW.sectionHeadBlock}>
                  <span className={TW.pill}>
                    <Home size={13} />
                    <span>Residential Facilities</span>
                  </span>
                  <h2 className={TW.heading}>Hostel Fee Structure</h2>
                  <p className={TW.lead}>{ADMISSIONS_DATA.hostelIntro}</p>
                </div>
              </Reveal>

              <div className={TW.splitAsymmetric}>
                <Reveal variant="left">
                  <div className={TW.tableWrap}>
                    <table className={TW.dataTable}>
                      <thead>
                        <tr>
                          <th>Room Type</th>
                          <th>Fee (₹)</th>
                        </tr>
                      </thead>
                      <tbody>
                        {ADMISSIONS_DATA.hostelRooms.map((room) => (
                          <tr key={room.type}>
                            <td>{room.type}</td>
                            <td>
                              <strong>{room.fee}</strong>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </Reveal>

                <Reveal variant="right" delay={100}>
                  <div className={TW.infoCard}>
                    <h3 className={TW.subheading}>Hostel Payment Norms &amp; Fee Policy</h3>
                    <ul className={`${TW.bulletList} mt-3`}>
                      {ADMISSIONS_DATA.hostelPaymentNorms.map((norm) => (
                        <li key={norm}>
                          <strong>{norm}</strong>
                        </li>
                      ))}
                    </ul>
                    <ul className={`${TW.bulletList} mt-4`}>
                      {ADMISSIONS_DATA.hostelNotes.map((note) => (
                        <li key={note}>{note}</li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              </div>
            </div>
          </section>

          <section className={TW.bandWhite}>
            <div className={TW.container}>
              <Reveal variant="up">
                <h2 className={TW.heading}>Need Clarification?</h2>
              </Reveal>
              <div className={TW.twoActionGrid}>
                <Reveal variant="left">
                  <div className={TW.actionCard}>
                    <p>Proceed with admissions and fee counselling support.</p>
                    <a href="#apply" className={TW.actionBtn} onClick={goToApply}>
                      <Send size={14} />
                      <span>Apply Now</span>
                    </a>
                  </div>
                </Reveal>
                <Reveal variant="right" delay={80}>
                  <div className={TW.actionCard}>
                    <p>Speak with our admissions team for fee and hostel guidance.</p>
                    <a href="tel:9490797539" className={TW.actionBtn}>
                      <Phone size={14} />
                      <span>Call Us at: 9490797539</span>
                    </a>
                  </div>
                </Reveal>
              </div>
            </div>
          </section>
        </div>
      )}

      {/* ==================== 5. SCHOLARSHIP ==================== */}
      {activeTab === 'Scholarship' && (
        <div key="adm-scholarship">
          <section className={TW.bandWhite}>
            <div className={TW.container}>
              <Reveal variant="up">
                <div className={TW.sectionHeadBlock}>
                  <span className={TW.pill}>
                    <Award size={13} />
                    <span>Merit Recognition</span>
                  </span>
                  <h2 className={TW.heading}>Scholarships &amp; Merit Benefits</h2>
                  <p className={TW.lead}>{ADMISSIONS_DATA.scholarshipIntro}</p>
                </div>
              </Reveal>
            </div>
          </section>

          <section className={TW.bandPearl}>
            <div className={TW.container}>
              <Reveal variant="up">
                <div className={TW.sectionHeadBlock}>
                  <h2 className={TW.heading}>Undergraduate (B.Tech) Benchmarks</h2>
                </div>
              </Reveal>

              <div className={TW.grid3}>
                {ADMISSIONS_DATA.scholarshipBenchmarks.map((item, idx) => (
                  <Reveal key={item.branch} variant="up" delay={idx * 80}>
                    <article className={benchCardClass}>
                      <h3>{item.branch}</h3>
                      <div className={benchRowClass}>
                        <span>Rank</span>
                        <strong>{item.rank}</strong>
                      </div>
                      <div className={benchRowClass}>
                        <span>Qualifying Score</span>
                        <strong>{item.score}</strong>
                      </div>
                    </article>
                  </Reveal>
                ))}
              </div>
              <p className={benchNoteClass}>
                Scholarship benefits are applied as per institutional policy for the relevant
                admission year.
              </p>
            </div>
          </section>

          <section className={TW.bandWhite}>
            <div className={TW.container}>
              <div className={TW.splitAsymmetric}>
                <Reveal variant="left">
                  <h2 className={TW.heading}>Diploma Programmes</h2>
                  <article className={`${benchCardClass} mt-4`}>
                    <h3>{ADMISSIONS_DATA.diplomaBenchmark.title}</h3>
                    <div className={benchRowClass}>
                      <span>Rank</span>
                      <strong>{ADMISSIONS_DATA.diplomaBenchmark.rank}</strong>
                    </div>
                    <div className={benchRowClass}>
                      <span>Qualifying Score</span>
                      <strong>{ADMISSIONS_DATA.diplomaBenchmark.score}</strong>
                    </div>
                  </article>
                  <p className={benchNoteClass}>
                    Benefits applicable based on performance and institutional guidelines.
                  </p>
                </Reveal>

                <Reveal variant="right" delay={100}>
                  <h2 className={TW.heading}>Academic Support Incentives</h2>
                  <p className={TW.cardMeta}>For Eligible Rank Holders</p>
                  <div className="flex flex-col gap-3.5 mt-4">
                    {ADMISSIONS_DATA.academicIncentives.map((inc) => (
                      <div
                        key={inc.program}
                        className="flex items-center gap-3.5 bg-white border border-sage-300 rounded-none p-[18px] shadow-[0_8px_20px_rgba(43,56,45,0.05)]"
                      >
                        <span className={TW.incentiveIcon}>
                          {inc.program === 'B.Tech' ? <Laptop size={20} /> : <Tablet size={20} />}
                        </span>
                        <div>
                          <h3 className="m-0 mb-1 text-[16px] font-bold text-slate-900">
                            {inc.program}
                          </h3>
                          <p className="m-0 text-[13.5px] text-slate-600">{inc.detail}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </Reveal>
              </div>
            </div>
          </section>

          <section className={TW.bandPearl}>
            <div className={TW.container}>
              <Reveal variant="up">
                <h2 className={TW.heading}>Need Clarification?</h2>
              </Reveal>
              <div className={TW.twoActionGrid}>
                <Reveal variant="left">
                  <div className={TW.actionCard}>
                    <p>Proceed with your application to assess eligibility.</p>
                    <a href="#apply" className={TW.actionBtn} onClick={goToApply}>
                      <Send size={14} />
                      <span>Apply Now</span>
                    </a>
                  </div>
                </Reveal>
                <Reveal variant="right" delay={80}>
                  <div className={TW.actionCard}>
                    <p>Speak with our admissions counsellors for scholarship and documentation guidance.</p>
                    <a href="tel:9490797539" className={TW.actionBtn}>
                      <Phone size={14} />
                      <span>Call Us at: 9490797539</span>
                    </a>
                  </div>
                </Reveal>
              </div>
            </div>
          </section>
        </div>
      )}

      {/* ==================== 6. FAQs ==================== */}
      {activeTab === 'FAQs' && (
        <div key="adm-faqs">
          <section className={TW.bandWhite}>
            <div className={TW.container}>
              <Reveal variant="up">
                <div className={TW.sectionHeadBlock}>
                  <span className={TW.pill}>
                    <HelpCircle size={13} />
                    <span>Frequently Asked Questions</span>
                  </span>
                  <h2 className={TW.heading}>Answers That Help You Decide with Confidence</h2>
                  <p className={TW.lead}>{ADMISSIONS_DATA.faqIntro}</p>
                </div>
              </Reveal>
            </div>
          </section>

          <section className={TW.bandPearl}>
            <div className={TW.container}>
              <div className="flex flex-col gap-2.5">
                {ADMISSIONS_DATA.faqs.map((faq, idx) => {
                  const isOpen = openFaqIdx === idx;
                  return (
                    <Reveal key={faq.q} variant="up" delay={Math.min(idx * 35, 280)}>
                      <div className="border border-sage-300 rounded-none bg-white overflow-hidden">
                        <button
                          type="button"
                          className="w-full px-[18px] py-[15px] border-0 bg-transparent flex items-center justify-between gap-4 text-left text-[14px] font-semibold text-ink-900"
                          aria-expanded={isOpen}
                          onClick={() => setOpenFaqIdx(isOpen ? -1 : idx)}
                        >
                          <span>
                            {idx + 1}. {faq.q}
                          </span>
                          <ChevronDown
                            size={16}
                            className={`transition-transform duration-200 shrink-0 ${
                              isOpen ? 'rotate-180' : ''
                            }`}
                          />
                        </button>
                        {isOpen && (
                          <div className="px-[18px] pt-3 pb-4 text-[13.5px] leading-[1.6] text-slate-600 border-t border-slate-100">
                            {faq.a}
                          </div>
                        )}
                      </div>
                    </Reveal>
                  );
                })}
              </div>

              <Reveal variant="up" delay={120}>
                <div className="flex items-center justify-center flex-wrap gap-3 mt-7">
                  <a href="#contact" className={TW.actionBtnOutline} onClick={goToContact}>
                    <span>Connect with us</span>
                  </a>
                  <a href="#apply" className={TW.actionBtn} onClick={goToApply}>
                    <span>Apply Now</span>
                    <ArrowRight size={14} />
                  </a>
                </div>
              </Reveal>
            </div>
          </section>
        </div>
      )}
    </div>
  );
}
