import { useEffect, useState } from 'react';
import {
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  Cpu,
  GraduationCap,
  Layers,
  Mail,
  Phone,
  Sparkles,
} from 'lucide-react';
import PageHero from '../components/PageHero';
import ImageSlot from '../components/ImageSlot';
import PdfCard from '../components/PdfCard';
import Reveal from '../components/Reveal';
import {
  ACADEMICS_HERO_IMAGES,
  ACADEMICS_TABS,
  CSE_SPECIALIZATIONS,
  DEPARTMENT_PROFILES,
} from '../data/pagesPart1';

function normalizeAcademicsTab(subTitle) {
  if (!subTitle) return 'CSE Department';
  return ACADEMICS_TABS.includes(subTitle) ? subTitle : 'CSE Department';
}

function AcademicOutcomesSection({
  title = 'Academic Outcomes',
  subheading,
  intro,
  outcomes = [],
  careers = [],
  image,
  imageAlt,
}) {
  return (
    <section className="acad-band acad-outcomes-band">
      <div className="container">
        <Reveal variant="up">
          <div className="acad-outcomes-head">
            <span className="acad-pill">
              <Sparkles size={13} />
              <span>Academic Outcomes &amp; Where This Leads</span>
            </span>
            <h2 className="acad-outcomes-title">{title}</h2>
            {subheading && <p className="acad-outcomes-sub">{subheading}</p>}
            {intro && <p className="acad-outcomes-intro">{intro}</p>}
          </div>
        </Reveal>

        <div className="acad-outcomes-layout">
          <Reveal variant="left" className="acad-outcomes-visual">
            <div className="acad-outcomes-media-card">
              <div className="acad-outcomes-media-frame">
                <img src={image} alt={imageAlt} />
              </div>

              {careers.length > 0 && (
                <div className="acad-outcomes-careers">
                  <span className="acad-outcomes-careers__label">Career Pathways</span>
                  <div className="acad-chip-row">
                    {careers.map((role) => (
                      <span key={role} className="acad-role-chip">
                        {role}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              <a
                href="#admissions"
                className="acad-next-btn"
                onClick={(e) => {
                  e.preventDefault();
                  window.location.hash = 'admissions';
                }}
              >
                <span>Explore Admissions &amp; Eligibility</span>
                <ArrowRight size={15} />
              </a>
            </div>
          </Reveal>

          <div className="acad-outcomes-grid">
            {outcomes.map((item, idx) => (
              <Reveal key={item.title} variant="right" delay={idx * 90}>
                <article className="acad-outcome-card">
                  <div className="acad-outcome-card__top">
                    <span className="acad-outcome-code">{item.code}</span>
                    <CheckCircle2 size={18} className="acad-outcome-icon" />
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.detail}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

const PG_OUTCOMES = {
  Management: {
    subheading: 'Strategic leadership, financial acumen, and enterprise decision making.',
    intro:
      'MBA graduates combine analytical rigor with communication, operations strategy, and corporate internship experience.',
    careers: ['Business Analyst', 'Financial Associate', 'HR & Operations Lead', 'Marketing Strategist'],
    outcomes: [
      {
        code: 'Outcome 01',
        title: 'Strategic & Financial Analysis',
        detail: 'Evaluate corporate financial statements, capital budgeting, and investment strategies for sustainable growth.',
      },
      {
        code: 'Outcome 02',
        title: 'Marketing & Business Analytics',
        detail: 'Apply market research, consumer behavior models, and BI metrics to guide competitive product decisions.',
      },
      {
        code: 'Outcome 03',
        title: 'People & Operations Leadership',
        detail: 'Lead cross-functional teams, supply chains, and organizational talent frameworks with ethical integrity.',
      },
      {
        code: 'Outcome 04',
        title: 'Entrepreneurship & Consultancy',
        detail: 'Translate business plans into scalable ventures and corporate consulting solutions.',
      },
    ],
  },
  MCA: {
    subheading: 'Full-stack enterprise software, cloud systems, and applied computing.',
    intro:
      'MCA graduates develop strong software engineering architecture, database scalability, and agile delivery expertise.',
    careers: ['Software Developer', 'Systems Architect', 'Cloud Application Engineer', 'Database Administrator'],
    outcomes: [
      {
        code: 'Outcome 01',
        title: 'Enterprise Software Engineering',
        detail: 'Design modular, testable web and backend applications using modern programming frameworks and APIs.',
      },
      {
        code: 'Outcome 02',
        title: 'Database & Cloud Architecture',
        detail: 'Model relational and NoSQL data stores and deploy containerized services across cloud environments.',
      },
      {
        code: 'Outcome 03',
        title: 'Security & Quality Assurance',
        detail: 'Implement automated testing, version control workflows, and secure authentication standards.',
      },
      {
        code: 'Outcome 04',
        title: 'Industry Project Delivery',
        detail: 'Execute full-cycle final semester industry projects ready for production IT teams.',
      },
    ],
  },
  'Outcome-Based Education': {
    subheading: 'Measurable competence across Course, Program, and Graduate Outcomes.',
    intro:
      'Our Outcome-Based Education framework aligns classroom instruction, lab rubrics, and continuous assessment directly with graduate capabilities.',
    careers: ['Industry-Ready Engineers', 'Research Innovators', 'Ethical Professionals', 'Lifelong Learners'],
    outcomes: [
      {
        code: 'Outcome 01',
        title: 'Engineering Knowledge & Analysis',
        detail: 'Apply mathematics, science, and engineering fundamentals to solve complex real-world problems.',
      },
      {
        code: 'Outcome 02',
        title: 'Design & Modern Tool Usage',
        detail: 'Create validated engineering prototypes using contemporary simulation, software, and lab instrumentation.',
      },
      {
        code: 'Outcome 03',
        title: 'Teamwork, Communication & Ethics',
        detail: 'Work effectively in multidisciplinary teams while upholding professional ethics and social responsibility.',
      },
      {
        code: 'Outcome 04',
        title: 'Continuous Attainment & Growth',
        detail: 'Track CO–PO attainment every semester to ensure sustained academic improvement and lifelong learning.',
      },
    ],
  },
};

export default function AcademicsPage({ page, onBackHome }) {
  const [activeTab, setActiveTab] = useState(() => normalizeAcademicsTab(page.subTitle));
  const [specSubTab, setSpecSubTab] = useState('Overview');

  useEffect(() => {
    setActiveTab(normalizeAcademicsTab(page.subTitle));
    setSpecSubTab('Overview');
  }, [page.subTitle]);

  const cseSpec = CSE_SPECIALIZATIONS[activeTab];
  const dept = DEPARTMENT_PROFILES[activeTab];
  const heroImage = ACADEMICS_HERO_IMAGES[activeTab] || '/images/dept/dept-cse.jpg';

  return (
    <div className="inner-page acad-page" data-accent="sage">
      <PageHero
        eyebrow="ACADEMICS & DEPARTMENTS"
        title={cseSpec ? cseSpec.title : dept ? dept.heading : activeTab}
        subtitle={
          cseSpec
            ? cseSpec.subtitle
            : dept
              ? dept.subheading
              : activeTab === 'Outcome-Based Education'
                ? 'Learning Designed Around Outcomes'
                : 'Postgraduate Leadership, Computing & Industry Readiness'
        }
        heroImage={heroImage}
        heroPosition="center center"
        onBackHome={onBackHome}
      />

      {/* ==================== CSE UG SPECIALIZATIONS ==================== */}
      {cseSpec && (
        <div key={`spec-${activeTab}`}>
          <section className="acad-band acad-band--white">
            <div className="container">
              <div className="acad-bento">
                <Reveal variant="left" className="acad-bento__visual">
                  <div className="acad-frame-card">
                    <ImageSlot
                      slotId={`spec-hero-${activeTab}`}
                      label={cseSpec.heroSlot}
                      aspectRatio="16 / 10"
                      minHeight={220}
                    />
                  </div>
                </Reveal>

                <Reveal variant="right" delay={100} className="acad-bento__content">
                  <span className="acad-pill">
                    <Cpu size={13} />
                    <span>B.Tech CSE Specialization</span>
                  </span>
                  <h2 className="acad-heading">{cseSpec.title}</h2>
                  <p className="acad-lead">{cseSpec.tabs.Overview}</p>
                  <div className="acad-vm-stack">
                    <div className="acad-vm-card acad-vm-card--primary">
                      <span className="acad-vm-label">Vision</span>
                      <p>{cseSpec.vision}</p>
                    </div>
                    <div className="acad-vm-card acad-vm-card--warm">
                      <span className="acad-vm-label">Mission</span>
                      <p>{cseSpec.mission}</p>
                    </div>
                  </div>
                </Reveal>
              </div>
            </div>
          </section>

          <section className="acad-band acad-band--pearl">
            <div className="container">
              <div className="acad-split-reverse">
                <Reveal variant="left" className="acad-workspace">
                  <div className="acad-workspace__head">
                    <span className="acad-pill">
                      <Layers size={13} />
                      <span>Program Curriculum &amp; Labs</span>
                    </span>
                    <div className="acad-tab-strip" role="tablist">
                      {Object.keys(cseSpec.tabs).map((tabKey) => (
                        <button
                          key={tabKey}
                          type="button"
                          role="tab"
                          aria-selected={specSubTab === tabKey}
                          className={`acad-tab-btn ${specSubTab === tabKey ? 'acad-tab-btn--active' : ''}`}
                          onClick={() => setSpecSubTab(tabKey)}
                        >
                          {tabKey}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="acad-workspace__panel">
                    <h3>{specSubTab}</h3>
                    <p>{cseSpec.tabs[specSubTab]}</p>
                  </div>
                </Reveal>

                <Reveal variant="right" delay={120}>
                  <div className="acad-frame-card">
                    <ImageSlot
                      slotId={`spec-overview-${activeTab}`}
                      label={cseSpec.overviewSlot}
                      aspectRatio="4 / 3"
                      minHeight={250}
                    />
                  </div>
                </Reveal>
              </div>
            </div>
          </section>

          <AcademicOutcomesSection
            title="Academic Outcomes"
            subheading="Prepared for specialized engineering roles and research."
            intro={cseSpec.outcomesIntro}
            outcomes={cseSpec.outcomesList}
            careers={cseSpec.careers}
            image={cseSpec.bottomImage}
            imageAlt={cseSpec.title}
          />
        </div>
      )}

      {/* ==================== MAIN DEPARTMENT PROFILES ==================== */}
      {dept && (
        <div key={`dept-${activeTab}`}>
          <section className="acad-band acad-band--white">
            <div className="container">
              <div className="acad-split-asymmetric">
                <Reveal variant="left">
                  <span className="acad-pill">
                    <GraduationCap size={13} />
                    <span>Academic Pathways</span>
                  </span>
                  <h2 className="acad-heading">{dept.heading}</h2>
                  <p className="acad-lead">{dept.intro}</p>

                  {dept.note && <p className="acad-note">{dept.note}</p>}

                  {(activeTab === 'Artificial Intelligence & Machine Learning' ||
                    activeTab === 'Artificial Intelligence & Data Science') && (
                      <div className="acad-pdf-stack">
                        {activeTab === 'Artificial Intelligence & Machine Learning' ? (
                          <>
                            <PdfCard
                              title="B.Tech AI & ML Syllabus.pdf"
                              subtitle="4-Year Undergraduate Curriculum & Lab Structure"
                            />
                            <PdfCard
                              title="Diploma AI & ML Syllabus.pdf"
                              subtitle="3-Year Polytechnic Curriculum"
                            />
                          </>
                        ) : (
                          <PdfCard
                            title="R-23 AI & Data Science Syllabus.pdf"
                            subtitle="Official Autonomous Curriculum & Course Outcomes"
                          />
                        )}
                      </div>
                    )}
                </Reveal>

                <Reveal variant="right" delay={120}>
                  <div className="acad-pathway-stack">
                    {dept.programs.map((prog, idx) => (
                      <div key={prog} className="acad-pathway-card">
                        <span className="acad-pathway-num">0{idx + 1}</span>
                        <div>
                          <h3>{prog}</h3>
                          <p>Autonomous R-23 / Approved Curriculum</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </Reveal>
              </div>
            </div>
          </section>

          {(dept.labs || dept.structure) && (
            <section className="acad-band acad-band--pearl">
              <div className="container">
                <div className="acad-bento">
                  <Reveal variant="left" className="acad-bento__visual">
                    <div className="acad-frame-card">
                      <ImageSlot
                        slotId={`dept-lab-${activeTab}`}
                        label={dept.labSlot || `${activeTab} lab photo`}
                        aspectRatio="4 / 3"
                        minHeight={260}
                      />
                    </div>
                  </Reveal>

                  <Reveal variant="right" delay={100} className="acad-bento__content">
                    <span className="acad-pill">
                      <BookOpen size={13} />
                      <span>
                        {dept.labs ? 'Labs & Infrastructure' : 'How Learning Is Structured'}
                      </span>
                    </span>
                    <h2 className="acad-heading">
                      {dept.labs
                        ? 'Hands-On Computing & Specialized Labs'
                        : 'Structured Progression & Applied Depth'}
                    </h2>

                    <div className="acad-feature-grid">
                      {(dept.labs || dept.structure).map((item, idx) => (
                        <div key={item} className="acad-feature-tile">
                          <span className="acad-feature-index">{idx + 1}</span>
                          <p>{item}</p>
                        </div>
                      ))}
                    </div>

                    {dept.strengths && (
                      <div className="acad-strength-strip">
                        <h4>Department Strengths</h4>
                        <ul>
                          {dept.strengths.map((st) => (
                            <li key={st}>{st}</li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {dept.beyondClassroom && (
                      <div className="acad-beyond-box">
                        <h4>Beyond the Classroom</h4>
                        <ul>
                          {dept.beyondClassroom.map((item) => (
                            <li key={item}>{item}</li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </Reveal>
                </div>
              </div>
            </section>
          )}

          <section
            className={`acad-band ${dept.labs || dept.structure ? 'acad-band--white' : 'acad-band--pearl'
              }`}
          >
            <div className="container">
              <Reveal variant="up">
                <div className="acad-hod-card">
                  <div className="acad-hod-card__portrait">
                    <ImageSlot
                      slotId={`hod-${activeTab}`}
                      label={dept.hodSlot}
                      aspectRatio="4 / 3"
                      minHeight={220}
                    />
                  </div>

                  <div className="acad-hod-card__info">
                    <span className="acad-pill">
                      <Award size={13} />
                      <span>Head of Department</span>
                    </span>
                    <h3 className="acad-hod-name">{dept.hodName}</h3>
                    {dept.hodTitle && <p className="acad-hod-role">{dept.hodTitle}</p>}

                    <div className="acad-contact-pills">
                      <span className="acad-contact-pill">
                        <Phone size={14} /> {dept.hodPhone}
                      </span>
                      <span className="acad-contact-pill">
                        <Mail size={14} /> {dept.hodEmail}
                      </span>
                    </div>

                    {dept.stats && (
                      <div className="acad-stat-row">
                        {dept.stats.map((st) => (
                          <div key={st.label} className="acad-stat-pill">
                            <strong>{st.value}</strong>
                            <span>{st.label}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </Reveal>
            </div>
          </section>

          <AcademicOutcomesSection
            title="Academic Outcomes"
            subheading={dept.closingSubheading || 'Prepared for roles. Ready for change.'}
            intro={dept.closingText}
            outcomes={dept.outcomesList || []}
            careers={dept.careers || []}
            image={dept.bottomImage || heroImage}
            imageAlt={dept.heading}
          />
        </div>
      )}

      {/* ==================== MANAGEMENT & MCA ==================== */}
      {(activeTab === 'Management' || activeTab === 'MCA') && (
        <div key={`pg-${activeTab}`}>
          <section className="acad-band acad-band--white">
            <div className="container">
              <div className="acad-bento">
                <Reveal variant="left" className="acad-bento__content">
                  <span className="acad-pill">
                    <GraduationCap size={13} />
                    <span>Postgraduate Program</span>
                  </span>
                  <h2 className="acad-heading">
                    {activeTab === 'Management'
                      ? 'Department of Management (MBA)'
                      : 'Master of Computer Applications (MCA)'}
                  </h2>
                  <p className="acad-lead">
                    Program Overview — Two-year postgraduate degree affiliated to JNTUK &amp; AICTE
                    approved, focused on analytical leadership, enterprise computing, and industry
                    projects.
                  </p>
                  <div className="acad-pathway-stack" style={{ marginTop: '18px' }}>
                    <div className="acad-pathway-card">
                      <span className="acad-pathway-num">01</span>
                      <div>
                        <h3>
                          {activeTab === 'Management'
                            ? 'MBA — Finance, HR, Marketing & Analytics'
                            : 'MCA — Enterprise Software & Cloud Systems'}
                        </h3>
                        <p>2-Year Full-Time Postgraduate Degree (AP ICET)</p>
                      </div>
                    </div>
                  </div>
                </Reveal>

                <Reveal variant="right" delay={120} className="acad-bento__visual">
                  <div className="acad-frame-card">
                    <ImageSlot
                      slotId={`dept-${activeTab}`}
                      label={`${activeTab} department photo`}
                      aspectRatio="16 / 10"
                      minHeight={240}
                    />
                  </div>
                </Reveal>
              </div>
            </div>
          </section>

          <AcademicOutcomesSection
            title="Academic Outcomes"
            subheading={PG_OUTCOMES[activeTab].subheading}
            intro={PG_OUTCOMES[activeTab].intro}
            outcomes={PG_OUTCOMES[activeTab].outcomes}
            careers={PG_OUTCOMES[activeTab].careers}
            image={heroImage}
            imageAlt={activeTab}
          />
        </div>
      )}

      {/* ==================== OUTCOME-BASED EDUCATION ==================== */}
      {activeTab === 'Outcome-Based Education' && (
        <div key="obe">
          <section className="acad-band acad-band--white">
            <div className="container">
              <div className="acad-bento">
                <Reveal variant="left" className="acad-bento__content">
                  <span className="acad-pill">
                    <Layers size={13} />
                    <span>Pedagogical Framework</span>
                  </span>
                  <h2 className="acad-heading">Outcome Based Education</h2>
                  <p className="acad-lead">
                    Learning Designed Around Outcomes — Every course at ASIST maps clearly defined
                    Course Outcomes (COs) to Program Outcomes (POs) and Program Specific Outcomes
                    (PSOs), ensuring measurable mastery of engineering principles, design thinking,
                    and lifelong learning.
                  </p>
                  <div className="acad-feature-grid" style={{ marginTop: '18px' }}>
                    {[
                      'CO–PO Mapping & Continuous Attainment Audits',
                      'Rubric-Based Lab & Capstone Evaluations',
                      'Bloom’s Taxonomy Aligned Question Banks',
                      'Alumni & Industry Advisory Feedback Loops',
                    ].map((item, idx) => (
                      <div key={item} className="acad-feature-tile">
                        <span className="acad-feature-index">{idx + 1}</span>
                        <p>{item}</p>
                      </div>
                    ))}
                  </div>
                </Reveal>

                <Reveal variant="right" delay={120} className="acad-bento__visual">
                  <div className="acad-frame-card">
                    <ImageSlot
                      slotId="obe-faculty-students"
                      label="Faculty and students photo"
                      aspectRatio="4 / 3"
                      minHeight={260}
                    />
                  </div>
                </Reveal>
              </div>
            </div>
          </section>

          <AcademicOutcomesSection
            title="Academic Outcomes"
            subheading={PG_OUTCOMES['Outcome-Based Education'].subheading}
            intro={PG_OUTCOMES['Outcome-Based Education'].intro}
            outcomes={PG_OUTCOMES['Outcome-Based Education'].outcomes}
            careers={PG_OUTCOMES['Outcome-Based Education'].careers}
            image="/images/dept/dept-obe-photo.jpg"
            imageAlt="Outcome Based Education mentoring"
          />
        </div>
      )}
    </div>
  );
}
