import { useEffect, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import {
  Award,
  Briefcase,
  Building2,
  CheckCircle2,
  Code2,
  Compass,
  FileCheck2,
  Handshake,
  Laptop,
  MessageSquare,
  Phone,
  Sparkles,
  Users,
} from '../components/ColorIcons';
import PageHero from '../components/PageHero';
import ImageSlot from '../components/ImageSlot';
import DocumentSlot from '../components/DocumentSlot';
import Reveal from '../components/Reveal';
import { PLACEMENTS_DATA } from '../data/pagesPart1';
import { TW } from '../utils/tw';

const PLACEMENT_TABS = [
  'Placements Overview',
  'Training & Placement Cell',
  'Internship / Placements',
  'Recruiters / Industry Tie-Ups',
  'Skill Development Initiatives',
];

const PLACEMENT_HERO_IMAGES = {
  'Placements Overview': '/images/campus-hero-1.jpg',
  'Training & Placement Cell': '/images/campus-hero-3.jpg',
  'Internship / Placements': '/images/campus-hero-4.jpg',
  'Recruiters / Industry Tie-Ups': '/images/campus-hero-2.jpg',
  'Skill Development Initiatives': '/images/dept/dept-cse.jpg',
};

const TRAINING_AREA_ICONS = [
  Compass,
  MessageSquare,
  Sparkles,
  Code2,
  Building2,
  CheckCircle2,
];

function normalizePlacementTab(subTitle) {
  if (!subTitle) return 'Placements Overview';
  return PLACEMENT_TABS.includes(subTitle) ? subTitle : 'Placements Overview';
}

export default function PlacementsPage({ page, onBackHome }) {
  const [activeTab, setActiveTab] = useState(() => normalizePlacementTab(page.subTitle));

  useEffect(() => {
    setActiveTab(normalizePlacementTab(page.subTitle));
  }, [page.subTitle]);

  const heroImage = PLACEMENT_HERO_IMAGES[activeTab] || '/images/campus-hero-1.jpg';

  const navigateHash = (e, target) => {
    e.preventDefault();
    window.location.hash = target;
  };

  return (
    <div className={TW.innerPage}>
      <PageHero
        eyebrow="CAREERS & INDUSTRY ENGAGEMENT"
        title={
          activeTab === 'Placements Overview'
            ? 'Placement Process'
            : activeTab === 'Training & Placement Cell'
              ? 'Placement & Training Team'
              : activeTab === 'Internship / Placements'
                ? 'Internship Opportunities'
                : activeTab === 'Recruiters / Industry Tie-Ups'
                  ? 'Recruiters & Industry Tie-Ups'
                  : 'Skill Development Initiatives'
        }
        subtitle={
          activeTab === 'Training & Placement Cell'
            ? 'Building Career Readiness Through Structure and Support'
            : activeTab === 'Internship / Placements'
              ? 'Learn by Doing. Grow by Experiencing.'
              : activeTab === 'Recruiters / Industry Tie-Ups'
                ? 'Building Industry Partnerships That Create Opportunity'
                : activeTab === 'Skill Development Initiatives'
                  ? 'Campus Recruitment Training, Certifications & Industry Readiness Reports'
                  : 'A Structured Approach to Industry Engagement'
        }
        heroImage={heroImage}
        heroPosition="center 36%"
        onBackHome={onBackHome}
      />

      {/* ==================== 1. PLACEMENTS OVERVIEW ==================== */}
      {activeTab === 'Placements Overview' && (
        <div key="place-overview">
          <section className={TW.bandWhite}>
            <div className={TW.container}>
              <Reveal variant="up">
                <div className={TW.sectionHeadBlock}>
                  <span className={TW.pill}>
                    <Award size={13} />
                    <span>AY 2025–26 Outcomes</span>
                  </span>
                  <h2 className={TW.heading}>Placement Highlights &amp; Career Momentum</h2>
                  <p className={TW.lead}>{PLACEMENTS_DATA.trainingIntro}</p>
                </div>
              </Reveal>

              <div className="grid grid-cols-5 gap-4 mt-6 max-[900px]:grid-cols-1">
                {PLACEMENTS_DATA.stats.map((st, idx) => (
                  <Reveal key={st.label} variant="up" delay={idx * 70}>
                    <div className={`${TW.statPill} h-full text-center px-3.5 py-5`}>
                      <strong>{st.value}</strong>
                      <span>{st.label}</span>
                    </div>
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
                      slotId="placements-overview-banner"
                      label="Campus Placements & Recruiter Drive Banner Photo"
                      aspectRatio="16 / 9"
                      minHeight={260}
                    />
                  </div>
                </Reveal>

                <Reveal variant="right" delay={100}>
                  <div className={TW.summaryCard}>
                    <div className={TW.summaryRow}>
                      <span>Placement Cell Lead</span>
                      <strong>(Dr.). B. Rama Rao</strong>
                    </div>
                    <div className={TW.summaryRow}>
                      <span>TPO Direct Line</span>
                      <strong>9490794017</strong>
                    </div>
                    <div className={TW.summaryRow}>
                      <span>Placement Office</span>
                      <strong>6303320092</strong>
                    </div>
                    <a
                      href="#placements/training-placement-cell"
                      className={TW.nextBtn}
                      onClick={(e) => navigateHash(e, 'placements/training-placement-cell')}
                    >
                      <Users size={14} />
                      <span>Meet Training &amp; Placement Cell</span>
                    </a>
                  </div>
                </Reveal>
              </div>
            </div>
          </section>

          <section className={TW.bandWhite}>
            <div className={TW.container}>
              <div className={TW.nextGrid}>
                <Reveal variant="left">
                  <div className={TW.actionCard}>
                    <div>
                      <h3>Internship Opportunities</h3>
                      <p>
                        Explore industry-aligned summer, virtual, and semester-long internship
                        pathways.
                      </p>
                    </div>
                    <a
                      href="#placements/internship-placements"
                      className={TW.actionBtn}
                      onClick={(e) => navigateHash(e, 'placements/internship-placements')}
                    >
                      <span>View Internships</span>
                      <ArrowRight size={14} />
                    </a>
                  </div>
                </Reveal>

                <Reveal variant="up" delay={70}>
                  <div className={TW.actionCard}>
                    <div>
                      <h3>Recruiters &amp; Industry Tie-Ups</h3>
                      <p>
                        See our hiring partner network across IT, core engineering, automotive, and
                        analytics.
                      </p>
                    </div>
                    <a
                      href="#placements/recruiters-industry-tie-ups"
                      className={TW.actionBtn}
                      onClick={(e) => navigateHash(e, 'placements/recruiters-industry-tie-ups')}
                    >
                      <span>View Recruiters</span>
                      <ArrowRight size={14} />
                    </a>
                  </div>
                </Reveal>

                <Reveal variant="right" delay={130}>
                  <div className={TW.actionCard}>
                    <div>
                      <h3>Skill Development Initiatives</h3>
                      <p>
                        Upload or access Skill Development Initiatives documentation and annual
                        reports.
                      </p>
                    </div>
                    <a
                      href="#placements/skill-development-initiatives"
                      className={TW.actionBtnOutline}
                      onClick={(e) => navigateHash(e, 'placements/skill-development-initiatives')}
                    >
                      <span>Open Skill Development</span>
                      <ArrowRight size={14} />
                    </a>
                  </div>
                </Reveal>
              </div>
            </div>
          </section>
        </div>
      )}

      {/* ==================== 2. TRAINING & PLACEMENT CELL ==================== */}
      {activeTab === 'Training & Placement Cell' && (
        <div key="place-tp">
          <section className={TW.bandWhite}>
            <div className={TW.container}>
              <Reveal variant="up">
                <div className={TW.introCenter}>
                  <span className={TW.pill}>
                    <Briefcase size={13} />
                    <span>Career Readiness &amp; Industry Alignment</span>
                  </span>
                  <h2 className={TW.heading}>Placement &amp; Training Overview</h2>
                  <p className={TW.lead}>{PLACEMENTS_DATA.trainingIntro}</p>
                  <div className="flex items-center justify-center flex-wrap gap-3.5 mt-5">
                    {PLACEMENTS_DATA.contacts.map((person) => (
                      <a
                        key={person.phone}
                        href={`tel:${person.phone}`}
                        className="inline-flex items-center gap-2 px-[18px] py-2.5 rounded-none bg-sage-700 border border-sage-700 text-white text-[13.5px] font-bold transition-all duration-150 hover:bg-sage-800 hover:-translate-y-px"
                      >
                        <Phone size={14} />
                        <span>
                          {person.name} – {person.phone}
                        </span>
                      </a>
                    ))}
                  </div>
                </div>
              </Reveal>
            </div>
          </section>

          <section className={TW.bandPearl}>
            <div className={TW.container}>
              <div className={TW.placeSplitRow}>
                <Reveal variant="left">
                  <div>
                    <span className={TW.pill}>
                      <Handshake size={13} />
                      <span>Corporate Relations</span>
                    </span>
                    <h2 className={TW.heading}>Our Recruiters &amp; Responsibilities</h2>
                    <p className={TW.lead}>{PLACEMENTS_DATA.recruitersCellIntro}</p>
                    <p className="mt-[18px] mb-2.5 text-[13.5px] font-bold text-ink-900">
                      Key responsibilities include:
                    </p>
                    <ul className={TW.respList}>
                      {PLACEMENTS_DATA.responsibilities.map((item) => (
                        <li key={item}>
                          <CheckCircle2 size={16} />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>

                <Reveal variant="right" delay={100}>
                  <div className={TW.frameCard}>
                    <ImageSlot
                      slotId="tp-group-photo"
                      label="Placement & Training Cell Group Photo"
                      aspectRatio="4 / 3"
                      minHeight={280}
                    />
                  </div>
                </Reveal>
              </div>
            </div>
          </section>

          <section className={TW.bandWhite}>
            <div className={TW.container}>
              <Reveal variant="up">
                <div className={TW.introCenter}>
                  <span className={TW.pill}>
                    <Compass size={13} />
                    <span>Multi-Year Framework</span>
                  </span>
                  <h2 className={TW.heading}>Training Philosophy</h2>
                  <p className={TW.lead}>{PLACEMENTS_DATA.philosophyIntro}</p>
                </div>
              </Reveal>

              <div className={TW.philosophyGrid}>
                {PLACEMENTS_DATA.philosophySteps.map((step, idx) => (
                  <Reveal
                    key={step.num}
                    variant={idx % 2 === 0 ? 'left' : 'right'}
                    delay={idx * 70}
                  >
                    <article className={TW.placeStepCard}>
                      <span className={TW.placeStepNum}>{step.num}</span>
                      <p>{step.text}</p>
                    </article>
                  </Reveal>
                ))}
              </div>

              <Reveal variant="up" delay={140}>
                <div className="flex justify-center mt-[22px]">
                  <DocumentSlot compact title="Consultancy Members (Upload / View PDF)" />
                </div>
              </Reveal>
            </div>
          </section>

          <section className={TW.bandPearl}>
            <div className={TW.container}>
              <Reveal variant="up">
                <div className={TW.sectionHeadBlock}>
                  <span className={TW.pill}>
                    <Laptop size={13} />
                    <span>Embedded Curriculum Modules</span>
                  </span>
                  <h2 className={TW.heading}>Training Areas Integrated with Academics</h2>
                </div>
              </Reveal>

              <div className="grid grid-cols-3 gap-[18px] max-[900px]:grid-cols-1">
                {PLACEMENTS_DATA.trainingAreas.map((area, idx) => {
                  const Icon = TRAINING_AREA_ICONS[idx % TRAINING_AREA_ICONS.length];
                  return (
                    <Reveal key={area} variant="up" delay={idx * 55}>
                      <div className="h-full flex items-center gap-3.5 bg-white border border-sage-300 border-l-4 border-l-sage-700 rounded-none p-[18px] shadow-[0_8px_20px_rgba(43,56,45,0.05)]">
                        <span className={TW.incentiveIcon} aria-hidden="true">
                          <Icon size={20} />
                        </span>
                        <h3 className="m-0 text-[15px] font-bold leading-[1.4] text-ink-900">
                          {area}
                        </h3>
                      </div>
                    </Reveal>
                  );
                })}
              </div>
            </div>
          </section>

          <section className={TW.bandWhite}>
            <div className={TW.container}>
              <Reveal variant="up">
                <div className={TW.introCenter}>
                  <span className={TW.pill}>
                    <Users size={13} />
                    <span>Mentors &amp; Trainers</span>
                  </span>
                  <h2 className={TW.heading}>Our Placement &amp; Training Team</h2>
                  <p className={TW.lead}>
                    A dedicated team of academic leaders, trainers, and coordinators work together
                    to support student progression and recruiter engagement.
                  </p>
                </div>
              </Reveal>

              <div className="grid grid-cols-3 gap-[18px] max-[900px]:grid-cols-1">
                {PLACEMENTS_DATA.teamMembers.map((member, idx) => (
                  <Reveal
                    key={member.name}
                    variant={idx % 2 === 0 ? 'left' : 'right'}
                    delay={idx * 55}
                  >
                    <article className="h-full bg-sage-50 border border-sage-300 rounded-none p-5 text-center shadow-[0_8px_20px_rgba(43,56,45,0.05)]">
                      <h3 className="m-0 mb-1.5 text-[16px] font-bold text-ink-900">
                        {member.name}
                      </h3>
                      <p className="m-0 text-[13px] font-semibold text-sage-700">{member.role}</p>
                    </article>
                  </Reveal>
                ))}
              </div>
            </div>
          </section>

          <section className={TW.bandPearl}>
            <div className={TW.container}>
              <Reveal variant="zoom">
                <div className={TW.engagementBanner}>
                  <h3>Industry Engagement</h3>
                  <p>{PLACEMENTS_DATA.industryEngagementText}</p>
                  <div className="flex justify-center mt-[22px]">
                    <DocumentSlot compact title="Industry Engagement Team (Upload / View PDF)" />
                  </div>
                </div>
              </Reveal>

              <div className={`${TW.placeSplitRow} mt-6`}>
                <Reveal variant="left">
                  <div className={TW.frameCard}>
                    <ImageSlot
                      slotId="tp-partner-photo"
                      label="Campus Graduation & Placement Partner Photo"
                      aspectRatio="16 / 10"
                      minHeight={240}
                    />
                  </div>
                </Reveal>

                <Reveal variant="right" delay={100}>
                  <div className={TW.actionCard}>
                    <div>
                      <h3>Interested in Partnering With Us?</h3>
                      <p>
                        Engage with the Placement &amp; Training Cell to collaborate on hiring,
                        training, or industry interaction initiatives.
                      </p>
                    </div>
                    <a
                      href="#contact"
                      className={TW.actionBtn}
                      onClick={(e) => navigateHash(e, 'contact')}
                    >
                      <span>Contact Us</span>
                      <ArrowRight size={14} />
                    </a>
                  </div>
                </Reveal>
              </div>
            </div>
          </section>
        </div>
      )}

      {/* ==================== 3. INTERNSHIP / PLACEMENTS ==================== */}
      {activeTab === 'Internship / Placements' && (
        <div key="place-internships">
          <section className={TW.bandWhite}>
            <div className={TW.container}>
              <Reveal variant="up">
                <div className={TW.sectionHeadBlock}>
                  <span className={TW.pill}>
                    <Briefcase size={13} />
                    <span>Experiential Learning</span>
                  </span>
                  <h2 className={TW.heading}>Bridging Campus Learning &amp; Workplace Exposure</h2>
                  <p className={TW.lead}>{PLACEMENTS_DATA.internshipIntro}</p>
                </div>
              </Reveal>

              <div className={`${TW.placeSplitRow} mt-5`}>
                <Reveal variant="left">
                  <div className={TW.officerCard}>
                    <span className={TW.pill}>
                      <FileCheck2 size={13} />
                      <span>Support &amp; Coordination</span>
                    </span>
                    <h3 className={TW.officerName}>Structured Internship Support</h3>
                    <p className={TW.officerSummary}>{PLACEMENTS_DATA.internshipSupportText}</p>
                    <DocumentSlot compact title="Internship Guidelines (Upload / Open PDF)" />
                  </div>
                </Reveal>

                <Reveal variant="right" delay={100}>
                  <div className={TW.frameCard}>
                    <ImageSlot
                      slotId="tp-internship-photo"
                      label="Student Internship Certification & Award Photo"
                      aspectRatio="16 / 10"
                      minHeight={260}
                    />
                  </div>
                </Reveal>
              </div>
            </div>
          </section>

          <section className={TW.bandPearl}>
            <div className={TW.container}>
              <Reveal variant="up">
                <div className={TW.introCenter}>
                  <span className={TW.pill}>
                    <Compass size={13} />
                    <span>Internship Framework</span>
                  </span>
                  <h2 className={TW.heading}>How Internships Work at Amrita Sai</h2>
                </div>
              </Reveal>

              <div className={`${TW.grid2} gap-[22px]`}>
                {PLACEMENTS_DATA.internshipPillars.map((item, idx) => (
                  <Reveal
                    key={item.title}
                    variant={idx % 2 === 0 ? 'left' : 'right'}
                    delay={idx * 70}
                  >
                    <article className={TW.stepCard}>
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
                <div className={TW.introCenter}>
                  <h2 className={TW.heading}>Explore Internship Pathways</h2>
                </div>
              </Reveal>

              <div className={TW.twoActionGrid}>
                <Reveal variant="left">
                  <div className={TW.actionCard}>
                    <div>
                      <h3>List of Internship Opportunities &amp; Guidelines</h3>
                      <p>
                        Attach or preview verified domain internship opportunities, summer training
                        notices, and placement conversion records.
                      </p>
                    </div>
                    <DocumentSlot compact title="View / Upload Opportunities PDF" />
                  </div>
                </Reveal>

                <Reveal variant="right" delay={90}>
                  <div className={TW.actionCard}>
                    <div>
                      <h3>Connect with Internship Coordinator</h3>
                      <p>
                        Speak directly with the Placement &amp; Internship Cell for company MoUs,
                        NOC letters, or mentor coordination.
                      </p>
                    </div>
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

      {/* ==================== 4. RECRUITERS / INDUSTRY TIE-UPS ==================== */}
      {activeTab === 'Recruiters / Industry Tie-Ups' && (
        <div key="place-recruiters">
          <section className={TW.bandWhite}>
            <div className={TW.container}>
              <Reveal variant="up">
                <div className={TW.sectionHeadBlock}>
                  <span className={TW.pill}>
                    <Handshake size={13} />
                    <span>Corporate Alliances</span>
                  </span>
                  <h2 className={TW.heading}>Long-Term Partnerships Across Industry Sectors</h2>
                  <p className={TW.lead}>{PLACEMENTS_DATA.recruitersIntro}</p>
                </div>
              </Reveal>
            </div>
          </section>

          <section className={TW.bandPearl}>
            <div className={TW.container}>
              <Reveal variant="up">
                <div className={TW.introCenter}>
                  <span className={TW.pill}>
                    <Building2 size={13} />
                    <span>Hiring Organizations</span>
                  </span>
                  <h2 className={TW.heading}>Our Recruiting &amp; Industry Partners</h2>
                </div>
              </Reveal>

              <div className="grid grid-cols-4 gap-3.5 max-[900px]:grid-cols-1">
                {PLACEMENTS_DATA.recruiterPartners.map((partner, idx) => (
                  <Reveal key={partner.name} variant="up" delay={Math.min(idx * 25, 220)}>
                    <div className="h-full bg-white border border-sage-300 border-t-[3px] border-t-sage-700 rounded-xl px-3.5 py-[18px] text-center flex flex-col justify-center gap-[5px] shadow-[0_6px_16px_rgba(43,56,45,0.04)] transition-all duration-150 hover:-translate-y-0.5 hover:shadow-[0_10px_22px_rgba(43,56,45,0.08)]">
                      <strong className="text-[15px] font-extrabold text-ink-900">
                        {partner.name}
                      </strong>
                      <span className="text-[11.5px] font-semibold text-sage-700">
                        {partner.sector}
                      </span>
                    </div>
                  </Reveal>
                ))}
              </div>

              <Reveal variant="zoom" delay={120}>
                <div className={`${TW.frameCard} mt-6`}>
                  <ImageSlot
                    slotId="placements-recruiters-logos"
                    label="Additional Partner Logos / Corporate MoU Collage (Optional Upload)"
                    aspectRatio="21 / 9"
                    minHeight={200}
                  />
                </div>
              </Reveal>
            </div>
          </section>

          <section className={TW.bandWhite}>
            <div className={TW.container}>
              <Reveal variant="zoom">
                <div className={TW.engagementBanner}>
                  <h3>Interested in Partnering With Us?</h3>
                  <p className="!font-bold !text-sage-100 !mb-2">
                    Want to Join as a Recruiter or Industry Partner?
                  </p>
                  <p>
                    Organisations seeking industry-ready talent or academic collaboration
                    opportunities are invited to engage with Amrita Sai Institute of Science and
                    Technology. Our placement and training team ensures a structured, responsive, and
                    efficient recruitment experience.
                  </p>
                  <div className="flex items-center justify-center flex-wrap gap-3 mt-[18px]">
                    <a
                      href="#contact"
                      className={TW.engagementBannerBtn}
                      onClick={(e) => navigateHash(e, 'contact')}
                    >
                      <span>Connect with the Placement Team</span>
                      <ArrowRight size={14} />
                    </a>
                    <DocumentSlot compact title="Recruitment Policy and Process (PDF)" />
                  </div>
                </div>
              </Reveal>
            </div>
          </section>
        </div>
      )}

      {/* ==================== 5. SKILL DEVELOPMENT INITIATIVES ==================== */}
      {activeTab === 'Skill Development Initiatives' && (
        <div key="place-skills">
          <section className={TW.bandWhite}>
            <div className={TW.container}>
              <div className={TW.placeSplitRow}>
                <Reveal variant="left">
                  <div>
                    <span className={TW.pill}>
                      <FileCheck2 size={13} />
                      <span>Career &amp; Technical Readiness</span>
                    </span>
                    <h2 className={TW.heading}>Skill Development Initiatives</h2>
                    <p className={TW.lead}>
                      Continuous Campus Recruitment Training (CRT), coding tracks, aptitude modules,
                      soft-skills coaching, and domain certifications designed to prepare students for
                      leading technical and corporate careers.
                    </p>
                  </div>
                </Reveal>

                <Reveal variant="right" delay={100}>
                  <div className={TW.frameCard}>
                    <ImageSlot
                      slotId="place-skill-dev-photo"
                      label="Skill Development & Coding Training Session Photo"
                      defaultSrc="/images/dept/dept-cse.jpg"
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
                  title="ASIST-Skill-Development-Initiatives.pdf"
                  subtitle="Upload or preview Skill Development Initiatives PDF"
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
