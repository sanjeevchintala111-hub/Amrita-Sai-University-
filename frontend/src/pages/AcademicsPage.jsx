import { useEffect, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import {
  Award,
  BookOpen,
  CheckCircle2,
  Cpu,
  GraduationCap,
  Layers,
  Mail,
  Phone,
  Sparkles,
  Users,
} from '../components/ColorIcons';
import PageHero from '../components/PageHero';
import ImageSlot from '../components/ImageSlot';
import PdfCard from '../components/PdfCard';
import Reveal from '../components/Reveal';
import {
  ABOUT_DATA,
  ACADEMICS_HERO_IMAGES,
  ACADEMICS_TABS,
  CSE_SPECIALIZATIONS,
  DEPARTMENT_PROFILES,
} from '../data/pagesPart1';
import { TW } from '../utils/tw';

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
    <section className="py-[72px] pb-20 border-b-0 bg-gradient-to-b from-sage-50 to-sage-100">
      <div className={TW.container}>
        <Reveal variant="up">
          <div className="max-w-[780px] mb-9">
            <span className={TW.pill}>
              <Sparkles size={13} />
              <span>Academic Outcomes &amp; Where This Leads</span>
            </span>
            <h2 className="mt-3.5 mb-2.5 font-lato text-[clamp(28px,3vw,38px)] font-black text-slate-900 leading-[1.18]">
              {title}
            </h2>
            {subheading && (
              <p className="m-0 mb-2.5 text-[17px] font-semibold text-sage-700">{subheading}</p>
            )}
            {intro && (
              <p className="m-0 text-[15px] leading-[1.68] text-slate-600">{intro}</p>
            )}
          </div>
        </Reveal>

        <div className="grid grid-cols-[minmax(0,0.95fr)_minmax(0,1.25fr)] gap-7 items-stretch max-[900px]:grid-cols-1">
          <Reveal variant="left">
            <div className="h-full flex flex-col justify-between gap-5 bg-white border border-[#dce5f2] rounded-none p-[18px] shadow-[0_16px_38px_rgba(15,23,42,0.06)]">
              <div className="w-full aspect-[16/10] min-h-[240px] rounded-xl overflow-hidden">
                <img src={image} alt={imageAlt} className="w-full h-full object-cover block" />
              </div>

              {careers.length > 0 && (
                <div>
                  <span className="block text-[11px] font-extrabold tracking-[0.1em] uppercase text-slate-500">
                    Career Pathways
                  </span>
                  <div className="flex flex-wrap gap-2 mt-4">
                    {careers.map((role) => (
                      <span
                        key={role}
                        className="px-3 py-1.5 rounded-lg bg-sage-50 border border-sage-300 text-sage-700 text-[12.5px] font-semibold"
                      >
                        {role}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              <a
                href="#admissions"
                className={TW.nextBtn}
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

          <div className={TW.grid2}>
            {outcomes.map((item, idx) => (
              <Reveal key={item.title} variant="right" delay={idx * 90}>
                <article className="h-full bg-white border border-[#dce5f2] border-t-[3px] border-t-sage-700 rounded-2xl px-[22px] py-6 shadow-[0_10px_26px_rgba(15,23,42,0.05)] flex flex-col gap-2.5 transition-all duration-200 hover:-translate-y-[3px] hover:shadow-[0_16px_34px_rgba(15,23,42,0.09)]">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-block px-2.5 py-1 rounded-none bg-sage-50 text-sage-700 text-[11px] font-extrabold tracking-[0.06em] uppercase">
                      {item.code}
                    </span>
                    <CheckCircle2 size={18} className="text-sage-700" />
                  </div>
                  <h3 className="mt-1 mb-0 text-[17px] font-bold leading-[1.3] text-slate-900">
                    {item.title}
                  </h3>
                  <p className="m-0 text-[13.8px] leading-[1.62] text-slate-600">{item.detail}</p>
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

  const pathwayCardClass =
    'flex items-center gap-4 bg-white border border-slate-200 rounded-none px-5 py-[18px] shadow-[0_6px_20px_rgba(15,23,42,0.04)] transition-all duration-200 hover:-translate-y-0.5 hover:border-sage-300 hover:shadow-[0_12px_26px_rgba(15,23,42,0.08)] [&_h3]:m-0 [&_h3]:text-[15.5px] [&_h3]:font-bold [&_h3]:text-slate-900 [&_p]:mt-1 [&_p]:mb-0 [&_p]:text-[12.5px] [&_p]:text-slate-500';
  const pathwayNumClass =
    'w-10 h-10 rounded-none bg-sage-50 text-sage-700 text-[14px] font-extrabold flex items-center justify-center shrink-0';
  const featureTileClass =
    'flex items-start gap-2.5 bg-white border border-slate-200 rounded-xl p-3.5 shadow-[0_4px_12px_rgba(15,23,42,0.03)] [&_p]:m-0 [&_p]:text-[13px] [&_p]:font-semibold [&_p]:leading-[1.45] [&_p]:text-slate-800';
  const featureIdxClass =
    'w-6 h-6 rounded-none bg-sage-700 text-white text-[11.5px] font-bold inline-flex items-center justify-center shrink-0';
  const infoStripClass =
    'mt-[18px] bg-white border border-slate-200 border-l-4 border-l-sage-700 rounded-xl px-[18px] py-4 [&_h4]:m-0 [&_h4]:mb-2 [&_h4]:text-[14px] [&_h4]:font-bold [&_h4]:text-slate-900 [&_ul]:m-0 [&_ul]:pl-[18px] [&_ul]:list-disc [&_ul]:flex [&_ul]:flex-col [&_ul]:gap-[5px] [&_ul]:text-[13.5px] [&_ul]:text-slate-600 [&_ul]:leading-[1.5]';

  return (
    <div className={TW.innerPage}>
      <PageHero
        eyebrow="ACADEMICS & DEPARTMENTS"
        title={
          activeTab === 'Faculty'
            ? 'Faculty & Academic Leadership'
            : cseSpec
              ? cseSpec.title
              : dept
                ? dept.heading
                : activeTab
        }
        subtitle={
          activeTab === 'Faculty'
            ? 'Dedicated Educators, Researchers & Department Heads at Amrita Sai'
            : cseSpec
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
          <section className={TW.bandWhite}>
            <div className={TW.container}>
              <div className={TW.bento}>
                <Reveal variant="left">
                  <div className={TW.frameCard}>
                    <ImageSlot
                      slotId={`spec-hero-${activeTab}`}
                      label={cseSpec.heroSlot}
                      aspectRatio="16 / 10"
                      minHeight={220}
                    />
                  </div>
                </Reveal>

                <Reveal variant="right" delay={100}>
                  <span className={TW.pill}>
                    <Cpu size={13} />
                    <span>B.Tech CSE Specialization</span>
                  </span>
                  <h2 className={TW.heading}>{cseSpec.title}</h2>
                  <p className={TW.lead}>{cseSpec.tabs.Overview}</p>
                  <div className={`${TW.grid2} mt-[18px] gap-3`}>
                    <div className="rounded-xl px-4 py-3.5 border border-sage-300 bg-sage-50 [&_p]:m-0 [&_p]:text-[13px] [&_p]:leading-[1.55] [&_p]:text-slate-700">
                      <span className="inline-block text-[11px] font-extrabold uppercase tracking-[0.08em] text-sage-700 mb-1.5">
                        Vision
                      </span>
                      <p>{cseSpec.vision}</p>
                    </div>
                    <div className="rounded-xl px-4 py-3.5 border border-sage-300 bg-sage-100 [&_p]:m-0 [&_p]:text-[13px] [&_p]:leading-[1.55] [&_p]:text-slate-700">
                      <span className="inline-block text-[11px] font-extrabold uppercase tracking-[0.08em] text-ink-700 mb-1.5">
                        Mission
                      </span>
                      <p>{cseSpec.mission}</p>
                    </div>
                  </div>
                </Reveal>
              </div>
            </div>
          </section>

          <section className={TW.bandPearl}>
            <div className={TW.container}>
              <div className={TW.splitReverse}>
                <Reveal
                  variant="left"
                  className="bg-white border border-slate-200 rounded-2xl p-6 shadow-[0_10px_28px_rgba(15,23,42,0.05)]"
                >
                  <div className="flex flex-col gap-3.5 pb-4 border-b border-slate-200">
                    <span className={TW.pill}>
                      <Layers size={13} />
                      <span>Program Curriculum &amp; Labs</span>
                    </span>
                    <div className="flex flex-wrap gap-2" role="tablist">
                      {Object.keys(cseSpec.tabs).map((tabKey) => (
                        <button
                          key={tabKey}
                          type="button"
                          role="tab"
                          aria-selected={specSubTab === tabKey}
                          className={`px-[13px] py-[7px] rounded-none border text-[12.5px] font-semibold transition-all duration-150 ${
                            specSubTab === tabKey
                              ? 'bg-sage-700 border-sage-700 text-white'
                              : 'border-[#dbe4f0] bg-slate-50 text-slate-700 hover:border-sage-700 hover:text-sage-700'
                          }`}
                          onClick={() => setSpecSubTab(tabKey)}
                        >
                          {tabKey}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="pt-[18px]">
                    <h3 className="m-0 mb-2 text-[18px] font-bold text-slate-900">
                      {specSubTab}
                    </h3>
                    <p className="m-0 text-[14.5px] leading-[1.65] text-slate-600">
                      {cseSpec.tabs[specSubTab]}
                    </p>
                  </div>
                </Reveal>

                <Reveal variant="right" delay={120}>
                  <div className={TW.frameCard}>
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
          <section className={TW.bandWhite}>
            <div className={TW.container}>
              <div className={TW.splitAsymmetric}>
                <Reveal variant="left">
                  <span className={TW.pill}>
                    <GraduationCap size={13} />
                    <span>Academic Pathways</span>
                  </span>
                  <h2 className={TW.heading}>{dept.heading}</h2>
                  <p className={TW.lead}>{dept.intro}</p>

                  {dept.note && (
                    <p className="mt-3.5 mb-0 px-[15px] py-3 rounded-none bg-sage-50 border-l-[3px] border-l-sage-700 text-[13.5px] leading-[1.55] text-slate-800">
                      {dept.note}
                    </p>
                  )}

                  {(activeTab === 'Artificial Intelligence & Machine Learning' ||
                    activeTab === 'Artificial Intelligence & Data Science') && (
                    <div className="flex flex-col gap-3 mt-[18px]">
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
                  <div className="flex flex-col gap-3.5">
                    {dept.programs.map((prog, idx) => (
                      <div key={prog} className={pathwayCardClass}>
                        <span className={pathwayNumClass}>0{idx + 1}</span>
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
            <section className={TW.bandPearl}>
              <div className={TW.container}>
                <div className={TW.bento}>
                  <Reveal variant="left">
                    <div className={TW.frameCard}>
                      <ImageSlot
                        slotId={`dept-lab-${activeTab}`}
                        label={dept.labSlot || `${activeTab} lab photo`}
                        aspectRatio="4 / 3"
                        minHeight={260}
                      />
                    </div>
                  </Reveal>

                  <Reveal variant="right" delay={100}>
                    <span className={TW.pill}>
                      <BookOpen size={13} />
                      <span>
                        {dept.labs ? 'Labs & Infrastructure' : 'How Learning Is Structured'}
                      </span>
                    </span>
                    <h2 className={TW.heading}>
                      {dept.labs
                        ? 'Hands-On Computing & Specialized Labs'
                        : 'Structured Progression & Applied Depth'}
                    </h2>

                    <div className={`${TW.grid2} mt-4 gap-3`}>
                      {(dept.labs || dept.structure).map((item, idx) => (
                        <div key={item} className={featureTileClass}>
                          <span className={featureIdxClass}>{idx + 1}</span>
                          <p>{item}</p>
                        </div>
                      ))}
                    </div>

                    {dept.strengths && (
                      <div className={infoStripClass}>
                        <h4>Department Strengths</h4>
                        <ul>
                          {dept.strengths.map((st) => (
                            <li key={st}>{st}</li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {dept.beyondClassroom && (
                      <div className={infoStripClass}>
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

          <section className={dept.labs || dept.structure ? TW.bandWhite : TW.bandPearl}>
            <div className={TW.container}>
              <Reveal variant="up">
                <div className="grid grid-cols-[300px_minmax(0,1fr)] gap-7 items-center bg-white border border-slate-200 rounded-none p-6 shadow-[0_14px_36px_rgba(15,23,42,0.06)] max-[900px]:grid-cols-1">
                  <div>
                    <ImageSlot
                      slotId={`hod-${activeTab}`}
                      label={dept.hodSlot}
                      aspectRatio="4 / 3"
                      minHeight={220}
                    />
                  </div>

                  <div>
                    <span className={TW.pill}>
                      <Award size={13} />
                      <span>Head of Department</span>
                    </span>
                    <h3 className="mt-3 mb-1 font-lato text-[22px] font-bold text-slate-900">
                      {dept.hodName}
                    </h3>
                    {dept.hodTitle && (
                      <p className="m-0 text-[13.5px] font-semibold text-slate-500">
                        {dept.hodTitle}
                      </p>
                    )}

                    <div className="flex flex-wrap gap-2.5 mt-4">
                      <span className="inline-flex items-center gap-[7px] px-[13px] py-2 rounded-none bg-slate-50 border border-slate-200 text-[13px] font-semibold text-slate-800">
                        <Phone size={14} /> {dept.hodPhone}
                      </span>
                      <span className="inline-flex items-center gap-[7px] px-[13px] py-2 rounded-none bg-slate-50 border border-slate-200 text-[13px] font-semibold text-slate-800">
                        <Mail size={14} /> {dept.hodEmail}
                      </span>
                    </div>

                    {dept.stats && (
                      <div className="grid grid-cols-4 gap-2.5 mt-[18px] max-[900px]:grid-cols-1">
                        {dept.stats.map((st) => (
                          <div key={st.label} className={TW.statPill}>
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
          <section className={TW.bandWhite}>
            <div className={TW.container}>
              <div className={TW.bento}>
                <Reveal variant="left">
                  <span className={TW.pill}>
                    <GraduationCap size={13} />
                    <span>Postgraduate Program</span>
                  </span>
                  <h2 className={TW.heading}>
                    {activeTab === 'Management'
                      ? 'Department of Management (MBA)'
                      : 'Master of Computer Applications (MCA)'}
                  </h2>
                  <p className={TW.lead}>
                    Program Overview — Two-year postgraduate degree affiliated to JNTUK &amp; AICTE
                    approved, focused on analytical leadership, enterprise computing, and industry
                    projects.
                  </p>
                  <div className="flex flex-col gap-3.5 mt-[18px]">
                    <div className={pathwayCardClass}>
                      <span className={pathwayNumClass}>01</span>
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

                <Reveal variant="right" delay={120}>
                  <div className={TW.frameCard}>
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
          <section className={TW.bandWhite}>
            <div className={TW.container}>
              <div className={TW.bento}>
                <Reveal variant="left">
                  <span className={TW.pill}>
                    <Layers size={13} />
                    <span>Pedagogical Framework</span>
                  </span>
                  <h2 className={TW.heading}>Outcome Based Education</h2>
                  <p className={TW.lead}>
                    Learning Designed Around Outcomes — Every course at ASIST maps clearly defined
                    Course Outcomes (COs) to Program Outcomes (POs) and Program Specific Outcomes
                    (PSOs), ensuring measurable mastery of engineering principles, design thinking,
                    and lifelong learning.
                  </p>
                  <div className={`${TW.grid2} mt-[18px] gap-3`}>
                    {[
                      'CO–PO Mapping & Continuous Attainment Audits',
                      'Rubric-Based Lab & Capstone Evaluations',
                      'Bloom’s Taxonomy Aligned Question Banks',
                      'Alumni & Industry Advisory Feedback Loops',
                    ].map((item, idx) => (
                      <div key={item} className={featureTileClass}>
                        <span className={featureIdxClass}>{idx + 1}</span>
                        <p>{item}</p>
                      </div>
                    ))}
                  </div>
                </Reveal>

                <Reveal variant="right" delay={120}>
                  <div className={TW.frameCard}>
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

      {/* ==================== FACULTY ==================== */}
      {activeTab === 'Faculty' && (
        <div key="academics-faculty">
          <section className={TW.bandWhite}>
            <div className={TW.container}>
              <Reveal variant="up">
                <div className={TW.sectionHeadBlock}>
                  <span className={TW.pill}>
                    <Users size={13} />
                    <span>Academic Mentorship &amp; Leadership</span>
                  </span>
                  <h2 className={TW.heading}>Heads of Departments &amp; Senior Faculty</h2>
                  <p className={TW.lead}>
                    Experienced professors, researchers, and department heads guiding undergraduate
                    and postgraduate learning across Computer Science, AI, Quantum Computing,
                    Electronics, Electrical, Civil, and Mechanical Engineering.
                  </p>
                </div>
              </Reveal>

              <Reveal variant="up" delay={60}>
                <div className={`${TW.officerRow} mb-8`}>
                  <div className={TW.officerCard}>
                    <span className={TW.examTag}>Institutional Head</span>
                    <h3 className={TW.officerName}>{ABOUT_DATA.principal.name}</h3>
                    <p className={TW.officerRole}>{ABOUT_DATA.principal.qualifications}</p>
                    <p className={TW.officerSummary}>
                      Leading autonomous curriculum innovation, research quality, and faculty
                      mentorship across all engineering, management, and computing departments at
                      ASIST.
                    </p>
                  </div>
                  <div className={TW.portraitBox}>
                    <ImageSlot
                      slotId="faculty-principal-portrait"
                      label={`Principal portrait — ${ABOUT_DATA.principal.name}`}
                      aspectRatio="4 / 3"
                      minHeight={210}
                    />
                    <div className={TW.portraitCaption}>
                      <strong>{ABOUT_DATA.principal.name}</strong>
                      <span>Principal, ASIST</span>
                    </div>
                  </div>
                </div>
              </Reveal>

              <div className={TW.grid3}>
                {Object.entries(DEPARTMENT_PROFILES).map(([key, profile], idx) => (
                  <Reveal key={key} variant="up" delay={Math.min(idx * 60, 240)}>
                    <article className="h-full bg-white border border-sage-300 rounded-none p-4 shadow-[0_8px_22px_rgba(43,56,45,0.05)] flex flex-col justify-between gap-3.5">
                      <div>
                        <ImageSlot
                          slotId={`faculty-hod-${key.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`}
                          label={profile.hodSlot || `${key} Faculty portrait`}
                          aspectRatio="4 / 3"
                          minHeight={180}
                        />
                        <div className="mt-3.5">
                          <span className={TW.examTag}>{key}</span>
                          <h3 className="mt-2 mb-0.5 text-[16px] font-bold text-ink-900">
                            {profile.hodName}
                          </h3>
                          <p className="m-0 text-[12.5px] font-semibold text-sage-700">
                            {profile.hodTitle}
                          </p>
                        </div>
                      </div>
                      <div className="pt-3 border-t border-sage-100 flex flex-col gap-1.5 text-[12px] text-slate-700">
                        <span className="inline-flex items-center gap-1.5">
                          <Phone size={13} className="text-sage-700 shrink-0" />
                          <span>{profile.hodPhone}</span>
                        </span>
                        <span className="inline-flex items-center gap-1.5 break-all">
                          <Mail size={13} className="text-sage-700 shrink-0" />
                          <span>{profile.hodEmail}</span>
                        </span>
                      </div>
                    </article>
                  </Reveal>
                ))}
              </div>
            </div>
          </section>

          <section className={TW.bandPearl}>
            <div className={TW.container}>
              <div className={TW.splitAsymmetric}>
                <Reveal variant="left">
                  <div className={TW.frameCard}>
                    <ImageSlot
                      slotId="academics-faculty-group"
                      label="Faculty Group & Department Photo"
                      aspectRatio="16 / 10"
                      minHeight={240}
                    />
                  </div>
                </Reveal>

                <Reveal variant="right" delay={100}>
                  <div>
                    <span className={TW.pill}>
                      <GraduationCap size={13} />
                      <span>Complete Teaching Roster</span>
                    </span>
                    <h2 className={TW.heading}>Official Faculty Directory</h2>
                    <p className={`${TW.lead} mb-4`}>
                      View the complete department-wise faculty roster, academic qualifications,
                      designations, and subject specializations across all UG and PG programmes.
                    </p>
                    <PdfCard
                      title="ASIST-Faculty-Directory.pdf"
                      subtitle="Department-Wise Faculty Roster & Qualifications"
                    />
                  </div>
                </Reveal>
              </div>
            </div>
          </section>
        </div>
      )}
    </div>
  );
}
