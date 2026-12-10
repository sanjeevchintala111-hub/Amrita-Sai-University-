import { useEffect, useState } from 'react';
import {
  ArrowRight,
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
} from 'lucide-react';
import PageHero from '../components/PageHero';
import ImageSlot from '../components/ImageSlot';
import DocumentSlot from '../components/DocumentSlot';
import Reveal from '../components/Reveal';
import { PLACEMENTS_DATA } from '../data/pagesPart1';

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
    <div className="inner-page acad-page adm-page place-page" data-accent="sage">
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
          <section className="acad-band acad-band--white">
            <div className="container">
              <Reveal variant="up">
                <div className="adm-section-head">
                  <span className="acad-pill">
                    <Award size={13} />
                    <span>AY 2025–26 Outcomes</span>
                  </span>
                  <h2 className="acad-heading">Placement Highlights &amp; Career Momentum</h2>
                  <p className="acad-lead">{PLACEMENTS_DATA.trainingIntro}</p>
                </div>
              </Reveal>

              <div className="place-stats-5">
                {PLACEMENTS_DATA.stats.map((st, idx) => (
                  <Reveal key={st.label} variant="up" delay={idx * 70}>
                    <div className="acad-stat-pill place-stat-card">
                      <strong>{st.value}</strong>
                      <span>{st.label}</span>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </section>

          <section className="acad-band acad-band--pearl">
            <div className="container">
              <div className="acad-split-asymmetric">
                <Reveal variant="left">
                  <div className="acad-frame-card">
                    <ImageSlot
                      slotId="placements-overview-banner"
                      label="Campus Placements & Recruiter Drive Banner Photo"
                      aspectRatio="16 / 9"
                      minHeight={260}
                    />
                  </div>
                </Reveal>

                <Reveal variant="right" delay={100}>
                  <div className="adm-summary-card">
                    <div className="adm-summary-card__row">
                      <span>Placement Cell Lead</span>
                      <strong>(Dr.). B. Rama Rao</strong>
                    </div>
                    <div className="adm-summary-card__row">
                      <span>TPO Direct Line</span>
                      <strong>9490794017</strong>
                    </div>
                    <div className="adm-summary-card__row">
                      <span>Placement Office</span>
                      <strong>6303320092</strong>
                    </div>
                    <a
                      href="#placements/training-placement-cell"
                      className="acad-next-btn"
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

          <section className="acad-band acad-band--white">
            <div className="container">
              <div className="adm-next-grid">
                <Reveal variant="left">
                  <div className="adm-action-card">
                    <div>
                      <h3>Internship Opportunities</h3>
                      <p>
                        Explore industry-aligned summer, virtual, and semester-long internship
                        pathways.
                      </p>
                    </div>
                    <a
                      href="#placements/internship-placements"
                      className="adm-action-btn"
                      onClick={(e) => navigateHash(e, 'placements/internship-placements')}
                    >
                      <span>View Internships</span>
                      <ArrowRight size={14} />
                    </a>
                  </div>
                </Reveal>

                <Reveal variant="up" delay={70}>
                  <div className="adm-action-card">
                    <div>
                      <h3>Recruiters &amp; Industry Tie-Ups</h3>
                      <p>
                        See our hiring partner network across IT, core engineering, automotive, and
                        analytics.
                      </p>
                    </div>
                    <a
                      href="#placements/recruiters-industry-tie-ups"
                      className="adm-action-btn"
                      onClick={(e) => navigateHash(e, 'placements/recruiters-industry-tie-ups')}
                    >
                      <span>View Recruiters</span>
                      <ArrowRight size={14} />
                    </a>
                  </div>
                </Reveal>

                <Reveal variant="right" delay={130}>
                  <div className="adm-action-card">
                    <div>
                      <h3>Skill Development Initiatives</h3>
                      <p>
                        Upload or access Skill Development Initiatives documentation and annual
                        reports.
                      </p>
                    </div>
                    <a
                      href="#placements/skill-development-initiatives"
                      className="adm-action-btn adm-action-btn--outline"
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
          <section className="acad-band acad-band--white">
            <div className="container">
              <Reveal variant="up">
                <div className="place-intro-center">
                  <span className="acad-pill">
                    <Briefcase size={13} />
                    <span>Career Readiness &amp; Industry Alignment</span>
                  </span>
                  <h2 className="acad-heading">Placement &amp; Training Overview</h2>
                  <p className="acad-lead">{PLACEMENTS_DATA.trainingIntro}</p>
                  <div className="place-contact-pills">
                    {PLACEMENTS_DATA.contacts.map((person) => (
                      <a
                        key={person.phone}
                        href={`tel:${person.phone}`}
                        className="place-contact-pill"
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

          <section className="acad-band acad-band--pearl">
            <div className="container">
              <div className="place-split-row">
                <Reveal variant="left">
                  <div>
                    <span className="acad-pill">
                      <Handshake size={13} />
                      <span>Corporate Relations</span>
                    </span>
                    <h2 className="acad-heading">Our Recruiters &amp; Responsibilities</h2>
                    <p className="acad-lead">{PLACEMENTS_DATA.recruitersCellIntro}</p>
                    <p className="place-sub-label">Key responsibilities include:</p>
                    <ul className="place-resp-list">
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
                  <div className="acad-frame-card">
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

          <section className="acad-band acad-band--white">
            <div className="container">
              <Reveal variant="up">
                <div className="place-intro-center">
                  <span className="acad-pill">
                    <Compass size={13} />
                    <span>Multi-Year Framework</span>
                  </span>
                  <h2 className="acad-heading">Training Philosophy</h2>
                  <p className="acad-lead">{PLACEMENTS_DATA.philosophyIntro}</p>
                </div>
              </Reveal>

              <div className="place-philosophy-grid">
                {PLACEMENTS_DATA.philosophySteps.map((step, idx) => (
                  <Reveal
                    key={step.num}
                    variant={idx % 2 === 0 ? 'left' : 'right'}
                    delay={idx * 70}
                  >
                    <article className="place-step-card">
                      <span className="place-step-num">{step.num}</span>
                      <p>{step.text}</p>
                    </article>
                  </Reveal>
                ))}
              </div>

              <Reveal variant="up" delay={140}>
                <div className="place-center-doc">
                  <DocumentSlot compact title="Consultancy Members (Upload / View PDF)" />
                </div>
              </Reveal>
            </div>
          </section>

          <section className="acad-band acad-band--pearl">
            <div className="container">
              <Reveal variant="up">
                <div className="adm-section-head">
                  <span className="acad-pill">
                    <Laptop size={13} />
                    <span>Embedded Curriculum Modules</span>
                  </span>
                  <h2 className="acad-heading">Training Areas Integrated with Academics</h2>
                </div>
              </Reveal>

              <div className="place-areas-grid">
                {PLACEMENTS_DATA.trainingAreas.map((area, idx) => {
                  const Icon = TRAINING_AREA_ICONS[idx % TRAINING_AREA_ICONS.length];
                  return (
                    <Reveal key={area} variant="up" delay={idx * 55}>
                      <div className="place-area-card">
                        <span className="adm-incentive-icon" aria-hidden="true">
                          <Icon size={20} />
                        </span>
                        <h3>{area}</h3>
                      </div>
                    </Reveal>
                  );
                })}
              </div>
            </div>
          </section>

          <section className="acad-band acad-band--white">
            <div className="container">
              <Reveal variant="up">
                <div className="place-intro-center">
                  <span className="acad-pill">
                    <Users size={13} />
                    <span>Mentors &amp; Trainers</span>
                  </span>
                  <h2 className="acad-heading">Our Placement &amp; Training Team</h2>
                  <p className="acad-lead">
                    A dedicated team of academic leaders, trainers, and coordinators work together
                    to support student progression and recruiter engagement.
                  </p>
                </div>
              </Reveal>

              <div className="place-team-grid">
                {PLACEMENTS_DATA.teamMembers.map((member, idx) => (
                  <Reveal
                    key={member.name}
                    variant={idx % 2 === 0 ? 'left' : 'right'}
                    delay={idx * 55}
                  >
                    <article className="place-team-card">
                      <h3>{member.name}</h3>
                      <p>{member.role}</p>
                    </article>
                  </Reveal>
                ))}
              </div>
            </div>
          </section>

          <section className="acad-band acad-band--pearl">
            <div className="container">
              <Reveal variant="zoom">
                <div className="place-engagement-banner">
                  <h3>Industry Engagement</h3>
                  <p>{PLACEMENTS_DATA.industryEngagementText}</p>
                  <div className="place-center-doc">
                    <DocumentSlot compact title="Industry Engagement Team (Upload / View PDF)" />
                  </div>
                </div>
              </Reveal>

              <div className="place-split-row mt-24">
                <Reveal variant="left">
                  <div className="acad-frame-card">
                    <ImageSlot
                      slotId="tp-partner-photo"
                      label="Campus Graduation & Placement Partner Photo"
                      aspectRatio="16 / 10"
                      minHeight={240}
                    />
                  </div>
                </Reveal>

                <Reveal variant="right" delay={100}>
                  <div className="adm-action-card">
                    <div>
                      <h3>Interested in Partnering With Us?</h3>
                      <p>
                        Engage with the Placement &amp; Training Cell to collaborate on hiring,
                        training, or industry interaction initiatives.
                      </p>
                    </div>
                    <a
                      href="#contact"
                      className="adm-action-btn"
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
          <section className="acad-band acad-band--white">
            <div className="container">
              <Reveal variant="up">
                <div className="adm-intro-banner">
                  <span className="acad-pill">
                    <Briefcase size={13} />
                    <span>Experiential Learning</span>
                  </span>
                  <h2 className="acad-heading">Bridging Campus Learning &amp; Workplace Exposure</h2>
                  <p className="acad-lead">{PLACEMENTS_DATA.internshipIntro}</p>
                </div>
              </Reveal>

              <div className="place-split-row mt-20">
                <Reveal variant="left">
                  <div className="exam-officer-card">
                    <span className="acad-pill">
                      <FileCheck2 size={13} />
                      <span>Support &amp; Coordination</span>
                    </span>
                    <h3 className="exam-officer-card__name">Structured Internship Support</h3>
                    <p className="exam-officer-card__summary">
                      {PLACEMENTS_DATA.internshipSupportText}
                    </p>
                    <DocumentSlot compact title="Internship Guidelines (Upload / Open PDF)" />
                  </div>
                </Reveal>

                <Reveal variant="right" delay={100}>
                  <div className="acad-frame-card">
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

          <section className="acad-band acad-band--pearl">
            <div className="container">
              <Reveal variant="up">
                <div className="place-intro-center">
                  <span className="acad-pill">
                    <Compass size={13} />
                    <span>Internship Framework</span>
                  </span>
                  <h2 className="acad-heading">How Internships Work at Amrita Sai</h2>
                </div>
              </Reveal>

              <div className="adm-elig-grid">
                {PLACEMENTS_DATA.internshipPillars.map((item, idx) => (
                  <Reveal
                    key={item.title}
                    variant={idx % 2 === 0 ? 'left' : 'right'}
                    delay={idx * 70}
                  >
                    <article className="adm-step-card">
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
                <div className="place-intro-center">
                  <h2 className="acad-heading">Explore Internship Pathways</h2>
                </div>
              </Reveal>

              <div className="adm-two-action-grid">
                <Reveal variant="left">
                  <div className="adm-action-card">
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
                  <div className="adm-action-card">
                    <div>
                      <h3>Connect with Internship Coordinator</h3>
                      <p>
                        Speak directly with the Placement &amp; Internship Cell for company MoUs,
                        NOC letters, or mentor coordination.
                      </p>
                    </div>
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

      {/* ==================== 4. RECRUITERS / INDUSTRY TIE-UPS ==================== */}
      {activeTab === 'Recruiters / Industry Tie-Ups' && (
        <div key="place-recruiters">
          <section className="acad-band acad-band--white">
            <div className="container">
              <Reveal variant="up">
                <div className="adm-intro-banner">
                  <span className="acad-pill">
                    <Handshake size={13} />
                    <span>Corporate Alliances</span>
                  </span>
                  <h2 className="acad-heading">Long-Term Partnerships Across Industry Sectors</h2>
                  <p className="acad-lead">{PLACEMENTS_DATA.recruitersIntro}</p>
                </div>
              </Reveal>
            </div>
          </section>

          <section className="acad-band acad-band--pearl">
            <div className="container">
              <Reveal variant="up">
                <div className="place-intro-center">
                  <span className="acad-pill">
                    <Building2 size={13} />
                    <span>Hiring Organizations</span>
                  </span>
                  <h2 className="acad-heading">Our Recruiting &amp; Industry Partners</h2>
                </div>
              </Reveal>

              <div className="place-partners-grid">
                {PLACEMENTS_DATA.recruiterPartners.map((partner, idx) => (
                  <Reveal key={partner.name} variant="up" delay={Math.min(idx * 25, 220)}>
                    <div className="place-partner-tile">
                      <strong>{partner.name}</strong>
                      <span>{partner.sector}</span>
                    </div>
                  </Reveal>
                ))}
              </div>

              <Reveal variant="zoom" delay={120}>
                <div className="acad-frame-card mt-24">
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

          <section className="acad-band acad-band--white">
            <div className="container">
              <Reveal variant="zoom">
                <div className="place-engagement-banner">
                  <h3>Interested in Partnering With Us?</h3>
                  <p className="place-sub-headline">
                    Want to Join as a Recruiter or Industry Partner?
                  </p>
                  <p>
                    Organisations seeking industry-ready talent or academic collaboration
                    opportunities are invited to engage with Amrita Sai Institute of Science and
                    Technology. Our placement and training team ensures a structured, responsive, and
                    efficient recruitment experience.
                  </p>
                  <div className="place-banner-actions">
                    <a
                      href="#contact"
                      className="adm-action-btn"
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
          <section className="acad-band acad-band--white">
            <div className="container">
              <div className="place-split-row">
                <Reveal variant="left">
                  <div>
                    <span className="acad-pill">
                      <FileCheck2 size={13} />
                      <span>Career &amp; Technical Readiness</span>
                    </span>
                    <h2 className="acad-heading">Skill Development Initiatives</h2>
                    <p className="acad-lead">
                      Continuous Campus Recruitment Training (CRT), coding tracks, aptitude modules,
                      soft-skills coaching, and domain certifications designed to prepare students for
                      leading technical and corporate careers.
                    </p>
                  </div>
                </Reveal>

                <Reveal variant="right" delay={100}>
                  <div className="acad-frame-card">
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

          <section className="acad-band acad-band--pearl">
            <div className="container">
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
