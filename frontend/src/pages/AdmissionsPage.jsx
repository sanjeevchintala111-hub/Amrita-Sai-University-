import { useEffect, useState } from 'react';
import {
  ArrowRight,
  Award,
  Calendar,
  CheckCircle2,
  ChevronDown,
  FileCheck2,
  GraduationCap,
  HelpCircle,
  Home,
  Laptop,
  Phone,
  Send,
  Tablet,
} from 'lucide-react';
import PageHero from '../components/PageHero';
import ImageSlot from '../components/ImageSlot';
import DocumentSlot from '../components/DocumentSlot';
import Reveal from '../components/Reveal';
import { ADMISSIONS_DATA, ADMISSIONS_TABS } from '../data/pagesPart1';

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
  const [activeTab, setActiveTab] = useState(() => normalizeAdmissionsTab(page.subTitle));
  const [feeFilter, setFeeFilter] = useState('All');
  const [openFaqIdx, setOpenFaqIdx] = useState(0);

  useEffect(() => {
    setActiveTab(normalizeAdmissionsTab(page.subTitle));
  }, [page.subTitle]);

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

  return (
    <div className="inner-page acad-page adm-page" data-accent="sage">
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
          <section className="acad-band acad-band--white">
            <div className="container">
              <div className="acad-split-asymmetric">
                <Reveal variant="left">
                  <span className="acad-pill">
                    <GraduationCap size={13} />
                    <span>Admissions Overview</span>
                  </span>
                  <h2 className="acad-heading">Your Journey to Amrita Sai Begins Here</h2>
                  <p className="acad-lead">{ADMISSIONS_DATA.processIntro}</p>
                </Reveal>

                <Reveal variant="right" delay={100}>
                  <div className="adm-summary-card">
                    <div className="adm-summary-card__row">
                      <span>Counselling Code</span>
                      <strong>ASIP</strong>
                    </div>
                    <div className="adm-summary-card__row">
                      <span>Admission Modes</span>
                      <strong>Convener &amp; Category-B</strong>
                    </div>
                    <div className="adm-summary-card__row">
                      <span>Helpline</span>
                      <strong>+91-9490797539</strong>
                    </div>
                    <a href="#apply" className="acad-next-btn" onClick={goToApply}>
                      <Send size={14} />
                      <span>Apply Now</span>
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
                    <CheckCircle2 size={13} />
                    <span>Step-by-Step Pathway</span>
                  </span>
                  <h2 className="acad-heading">6-Step Admission Workflow</h2>
                </div>
              </Reveal>

              <div className="adm-steps-grid">
                {ADMISSIONS_DATA.processSteps.map((item, idx) => (
                  <Reveal
                    key={item.step}
                    variant={idx % 2 === 0 ? 'left' : 'right'}
                    delay={idx * 65}
                  >
                    <article className="adm-step-card">
                      <div className="adm-step-card__head">
                        <span className="adm-step-badge">{item.step}</span>
                        {idx === ADMISSIONS_DATA.processSteps.length - 1 && (
                          <CheckCircle2 size={18} className="acad-outcome-icon" />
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

          <section className="acad-band acad-band--white">
            <div className="container">
              <Reveal variant="up">
                <div className="adm-section-head">
                  <span className="acad-pill">
                    <FileCheck2 size={13} />
                    <span>Official Intake Document</span>
                  </span>
                  <h2 className="acad-heading">Proposed Sanctioned Details</h2>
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

          <section className="acad-band acad-band--pearl">
            <div className="container">
              <Reveal variant="up">
                <div className="adm-section-head">
                  <h2 className="acad-heading">Category-B Guidelines</h2>
                  <p className="acad-lead">{ADMISSIONS_DATA.categoryBIntro}</p>
                </div>
              </Reveal>

              <Reveal variant="up" delay={90}>
                <div className="table-wrap">
                  <table className="data-table">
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
                            <a href="#apply" className="adm-table-apply" onClick={goToApply}>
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

          <section className="acad-band acad-band--white">
            <div className="container">
              <Reveal variant="up">
                <h2 className="acad-heading">Take the Next Step</h2>
              </Reveal>
              <div className="adm-next-grid">
                <Reveal variant="left">
                  <div className="adm-action-card">
                    <h3>Apply Online</h3>
                    <p>Start your application for the programme of your choice.</p>
                    <a href="#apply" className="adm-action-btn" onClick={goToApply}>
                      <Send size={14} />
                      <span>Apply Now</span>
                    </a>
                  </div>
                </Reveal>

                <Reveal variant="up" delay={80}>
                  <div className="adm-action-card">
                    <h3>Admissions Counselling</h3>
                    <p>Speak with our admissions counsellors for personalised guidance.</p>
                    <a href="tel:9490797539" className="adm-action-btn">
                      <Phone size={14} />
                      <span>Call Us at: 9490797539</span>
                    </a>
                  </div>
                </Reveal>

                <Reveal variant="right" delay={140}>
                  <div className="adm-action-card">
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
          <section className="acad-band acad-band--white">
            <div className="container">
              <Reveal variant="up">
                <div className="adm-intro-banner">
                  <span className="acad-pill">
                    <GraduationCap size={13} />
                    <span>Eligibility Criteria</span>
                  </span>
                  <h2 className="acad-heading">Academic &amp; Entrance Requirements</h2>
                  <p className="acad-lead">{ADMISSIONS_DATA.eligibilityIntro}</p>
                </div>
              </Reveal>
            </div>
          </section>

          <section className="acad-band acad-band--pearl">
            <div className="container">
              <Reveal variant="up">
                <div className="adm-section-head">
                  <h2 className="acad-heading">Programme-Wise Eligibility</h2>
                </div>
              </Reveal>

              <div className="adm-elig-grid">
                {ADMISSIONS_DATA.eligibilityCards.map((card, idx) => (
                  <Reveal
                    key={card.id}
                    variant={idx % 2 === 0 ? 'left' : 'right'}
                    delay={idx * 80}
                  >
                    <article className="adm-elig-card">
                      <div className="adm-elig-card__top">
                        <div className="adm-elig-card__icon-slot">
                          <ImageSlot
                            slotId={`eligibility-icon-${card.id}`}
                            label={`${card.program} icon`}
                            aspectRatio="1 / 1"
                            minHeight={88}
                            compact
                          />
                        </div>
                        <div>
                          <h3>{card.program}</h3>
                          <span className="adm-exam-tag">Entrance: {card.exam}</span>
                        </div>
                      </div>

                      <div className="adm-elig-card__body">
                        <p className="adm-elig-label">Eligible Education</p>
                        <p className="adm-elig-value">{card.education}</p>
                        <p className="adm-elig-note">{card.note}</p>
                      </div>
                    </article>
                  </Reveal>
                ))}
              </div>
            </div>
          </section>

          <section className="acad-band acad-band--white">
            <div className="container">
              <Reveal variant="up">
                <h2 className="acad-heading">Next Steps</h2>
              </Reveal>
              <div className="adm-two-action-grid">
                <Reveal variant="left">
                  <div className="adm-action-card">
                    <p>Start your application for the programme of your choice.</p>
                    <a href="#apply" className="adm-action-btn" onClick={goToApply}>
                      <Send size={14} />
                      <span>Apply Now</span>
                    </a>
                  </div>
                </Reveal>
                <Reveal variant="right" delay={80}>
                  <div className="adm-action-card">
                    <p>Reach out via our education counsellors for personalised guidance.</p>
                    <a href="tel:9490797539" className="adm-action-btn">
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
          <section className="acad-band acad-band--white">
            <div className="container">
              <div className="acad-split-asymmetric">
                <Reveal variant="left">
                  <span className="acad-pill">
                    <Calendar size={13} />
                    <span>Schedule &amp; Milestones</span>
                  </span>
                  <h2 className="acad-heading">Key Timelines for Admissions and Academics</h2>
                  <p className="acad-lead">{ADMISSIONS_DATA.importantDatesIntro}</p>
                </Reveal>

                <Reveal variant="right" delay={100}>
                  <div className="adm-stay-card">
                    <h3>Stay Informed!</h3>
                    <p>Start your application within the applicable timelines or contact our desk.</p>
                    <div className="adm-stay-card__btns">
                      <a href="#apply" className="adm-action-btn" onClick={goToApply}>
                        <Send size={14} />
                        <span>Apply Now</span>
                      </a>
                      <a href="tel:9490797539" className="adm-action-btn adm-action-btn--outline">
                        <Phone size={14} />
                        <span>Call Us at: 9490797539</span>
                      </a>
                    </div>
                  </div>
                </Reveal>
              </div>
            </div>
          </section>

          <section className="acad-band acad-band--pearl">
            <div className="container">
              <Reveal variant="zoom">
                <div className="acad-frame-card">
                  <ImageSlot
                    slotId="admissions-ap-cets-2026"
                    label="APSCHE AP-CETs 2026 Notification table image"
                    aspectRatio="16 / 9"
                    minHeight={320}
                  />
                </div>
              </Reveal>

              <Reveal variant="up" delay={100}>
                <div className="mt-20">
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
          <section className="acad-band acad-band--white">
            <div className="container">
              <Reveal variant="up">
                <div className="adm-section-head">
                  <span className="acad-pill">
                    <FileCheck2 size={13} />
                    <span>2026–27 Academic Year</span>
                  </span>
                  <h2 className="acad-heading">Programme-Wise Fee Details</h2>
                  <p className="acad-lead">{ADMISSIONS_DATA.feeIntro}</p>
                </div>

                <div className="pill-tabs mt-16" role="tablist">
                  {['All', 'B.Tech', 'Lateral & Diploma', 'Postgraduate'].map((grp) => (
                    <button
                      key={grp}
                      type="button"
                      role="tab"
                      aria-selected={feeFilter === grp}
                      className={`pill-tab ${feeFilter === grp ? 'pill-tab--active' : ''}`}
                      onClick={() => setFeeFilter(grp)}
                    >
                      {grp}
                    </button>
                  ))}
                </div>
              </Reveal>

              <Reveal variant="up" delay={90}>
                <div className="table-wrap mt-20">
                  <table className="data-table">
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

                <div className="mt-20">
                  <DocumentSlot
                    title="Official Approved Fee Structure Notification"
                    subtitle="Upload or attach signed GO / Institutional Fee Schedule PDF"
                  />
                </div>
              </Reveal>
            </div>
          </section>

          <section className="acad-band acad-band--pearl">
            <div className="container">
              <Reveal variant="up">
                <div className="adm-section-head">
                  <span className="acad-pill">
                    <Home size={13} />
                    <span>Residential Facilities</span>
                  </span>
                  <h2 className="acad-heading">Hostel Fee Structure</h2>
                  <p className="acad-lead">{ADMISSIONS_DATA.hostelIntro}</p>
                </div>
              </Reveal>

              <div className="acad-split-asymmetric">
                <Reveal variant="left">
                  <div className="table-wrap">
                    <table className="data-table">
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
                  <div className="info-card accent-left-navy">
                    <h3 className="acad-subheading">Hostel Payment Norms &amp; Fee Policy</h3>
                    <ul className="bullet-list mt-12">
                      {ADMISSIONS_DATA.hostelPaymentNorms.map((norm) => (
                        <li key={norm}>
                          <strong>{norm}</strong>
                        </li>
                      ))}
                    </ul>
                    <ul className="bullet-list mt-16">
                      {ADMISSIONS_DATA.hostelNotes.map((note) => (
                        <li key={note}>{note}</li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              </div>
            </div>
          </section>

          <section className="acad-band acad-band--white">
            <div className="container">
              <Reveal variant="up">
                <h2 className="acad-heading">Need Clarification?</h2>
              </Reveal>
              <div className="adm-two-action-grid">
                <Reveal variant="left">
                  <div className="adm-action-card">
                    <p>Proceed with admissions and fee counselling support.</p>
                    <a href="#apply" className="adm-action-btn" onClick={goToApply}>
                      <Send size={14} />
                      <span>Apply Now</span>
                    </a>
                  </div>
                </Reveal>
                <Reveal variant="right" delay={80}>
                  <div className="adm-action-card">
                    <p>Speak with our admissions team for fee and hostel guidance.</p>
                    <a href="tel:9490797539" className="adm-action-btn">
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
          <section className="acad-band acad-band--white">
            <div className="container">
              <Reveal variant="up">
                <div className="adm-intro-banner">
                  <span className="acad-pill">
                    <Award size={13} />
                    <span>Merit Recognition</span>
                  </span>
                  <h2 className="acad-heading">Scholarships &amp; Merit Benefits</h2>
                  <p className="acad-lead">{ADMISSIONS_DATA.scholarshipIntro}</p>
                </div>
              </Reveal>
            </div>
          </section>

          <section className="acad-band acad-band--pearl">
            <div className="container">
              <Reveal variant="up">
                <div className="adm-section-head">
                  <h2 className="acad-heading">Undergraduate (B.Tech) Benchmarks</h2>
                </div>
              </Reveal>

              <div className="grid-3">
                {ADMISSIONS_DATA.scholarshipBenchmarks.map((item, idx) => (
                  <Reveal key={item.branch} variant="up" delay={idx * 80}>
                    <article className="adm-bench-card">
                      <h3>{item.branch}</h3>
                      <div className="adm-bench-row">
                        <span>Rank</span>
                        <strong>{item.rank}</strong>
                      </div>
                      <div className="adm-bench-row">
                        <span>Qualifying Score</span>
                        <strong>{item.score}</strong>
                      </div>
                    </article>
                  </Reveal>
                ))}
              </div>
              <p className="adm-bench-note">
                Scholarship benefits are applied as per institutional policy for the relevant
                admission year.
              </p>
            </div>
          </section>

          <section className="acad-band acad-band--white">
            <div className="container">
              <div className="acad-split-asymmetric">
                <Reveal variant="left">
                  <h2 className="acad-heading">Diploma Programmes</h2>
                  <article className="adm-bench-card mt-16">
                    <h3>{ADMISSIONS_DATA.diplomaBenchmark.title}</h3>
                    <div className="adm-bench-row">
                      <span>Rank</span>
                      <strong>{ADMISSIONS_DATA.diplomaBenchmark.rank}</strong>
                    </div>
                    <div className="adm-bench-row">
                      <span>Qualifying Score</span>
                      <strong>{ADMISSIONS_DATA.diplomaBenchmark.score}</strong>
                    </div>
                  </article>
                  <p className="adm-bench-note">
                    Benefits applicable based on performance and institutional guidelines.
                  </p>
                </Reveal>

                <Reveal variant="right" delay={100}>
                  <h2 className="acad-heading">Academic Support Incentives</h2>
                  <p className="card-meta">For Eligible Rank Holders</p>
                  <div className="adm-incentive-stack mt-16">
                    {ADMISSIONS_DATA.academicIncentives.map((inc) => (
                      <div key={inc.program} className="adm-incentive-card">
                        <span className="adm-incentive-icon">
                          {inc.program === 'B.Tech' ? <Laptop size={20} /> : <Tablet size={20} />}
                        </span>
                        <div>
                          <h3>{inc.program}</h3>
                          <p>{inc.detail}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </Reveal>
              </div>
            </div>
          </section>

          <section className="acad-band acad-band--pearl">
            <div className="container">
              <Reveal variant="up">
                <h2 className="acad-heading">Need Clarification?</h2>
              </Reveal>
              <div className="adm-two-action-grid">
                <Reveal variant="left">
                  <div className="adm-action-card">
                    <p>Proceed with your application to assess eligibility.</p>
                    <a href="#apply" className="adm-action-btn" onClick={goToApply}>
                      <Send size={14} />
                      <span>Apply Now</span>
                    </a>
                  </div>
                </Reveal>
                <Reveal variant="right" delay={80}>
                  <div className="adm-action-card">
                    <p>Speak with our admissions counsellors for scholarship and documentation guidance.</p>
                    <a href="tel:9490797539" className="adm-action-btn">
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
          <section className="acad-band acad-band--white">
            <div className="container">
              <Reveal variant="up">
                <div className="adm-intro-banner">
                  <span className="acad-pill">
                    <HelpCircle size={13} />
                    <span>Frequently Asked Questions</span>
                  </span>
                  <h2 className="acad-heading">Answers That Help You Decide with Confidence</h2>
                  <p className="acad-lead">{ADMISSIONS_DATA.faqIntro}</p>
                </div>
              </Reveal>
            </div>
          </section>

          <section className="acad-band acad-band--pearl">
            <div className="container">
              <div className="faq-list">
                {ADMISSIONS_DATA.faqs.map((faq, idx) => {
                  const isOpen = openFaqIdx === idx;
                  return (
                    <Reveal key={faq.q} variant="up" delay={Math.min(idx * 35, 280)}>
                      <div className="faq-item">
                        <button
                          type="button"
                          className="faq-item__trigger"
                          aria-expanded={isOpen}
                          onClick={() => setOpenFaqIdx(isOpen ? -1 : idx)}
                        >
                          <span>
                            {idx + 1}. {faq.q}
                          </span>
                          <ChevronDown
                            size={16}
                            className={`faq-item__chevron ${
                              isOpen ? 'faq-item__chevron--open' : ''
                            }`}
                          />
                        </button>
                        {isOpen && <div className="faq-item__answer">{faq.a}</div>}
                      </div>
                    </Reveal>
                  );
                })}
              </div>

              <Reveal variant="up" delay={120}>
                <div className="adm-faq-cta">
                  <a
                    href="#contact"
                    className="adm-action-btn adm-action-btn--outline"
                    onClick={goToContact}
                  >
                    <span>Connect with us</span>
                  </a>
                  <a href="#apply" className="adm-action-btn" onClick={goToApply}>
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
