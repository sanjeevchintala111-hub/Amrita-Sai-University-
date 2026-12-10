import { useEffect, useState } from 'react';
import { Award, Building2, Compass, Eye, Mail, MapPin, Phone, ShieldCheck, Target } from 'lucide-react';
import PageHero from '../components/PageHero';
import ImageSlot from '../components/ImageSlot';
import PdfCard from '../components/PdfCard';
import Reveal from '../components/Reveal';
import CampusVideoShowcase from '../components/CampusVideoShowcase';
import { ABOUT_DATA, ABOUT_TABS } from '../data/pagesPart1';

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
  const [activeTab, setActiveTab] = useState(() => normalizeAboutTab(page.subTitle));

  useEffect(() => {
    setActiveTab(normalizeAboutTab(page.subTitle));
  }, [page.subTitle]);

  const heroImage = ABOUT_HERO_IMAGES[activeTab] || '/images/campus-hero-1.jpg';

  return (
    <div className="inner-page acad-page about-page" data-accent="sage">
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
          <section className="acad-band acad-band--white">
            <div className="container">
              <Reveal variant="up">
                <div className="about-overview-head">
                  <span className="acad-pill">
                    <Building2 size={13} />
                    <span>Campus Film &amp; Overview</span>
                  </span>
                  <h2 className="acad-heading">
                    Experience Amrita Sai Institute of Science &amp; Technology
                  </h2>
                  <p className="acad-lead">
                    Established in 2007 and permanently affiliated to JNTUK, Amrita Sai is an
                    Autonomous, NAAC-accredited, and NBA Tier-1 institution located at Gani Atkuru
                    Rd, Bathinapadu, Andhra Pradesh 521180.
                  </p>
                </div>
              </Reveal>

              <Reveal variant="zoom" delay={100}>
                <div className="about-video-frame">
                  <CampusVideoShowcase />
                </div>
              </Reveal>
            </div>
          </section>

          <section className="acad-band acad-band--pearl">
            <div className="container">
              <div className="about-snapshot-grid">
                {[
                  { value: '2007', label: 'Year Established' },
                  { value: 'Autonomous', label: 'JNTUK Permanent Affiliation' },
                  { value: 'NAAC & NBA', label: 'Tier-1 (CSE, ECE, EEE)' },
                  { value: '10.39 Acres', label: 'Green Campus (CRDA)' },
                ].map((stat, idx) => (
                  <Reveal key={stat.label} variant="up" delay={idx * 80}>
                    <div className="acad-stat-pill about-stat-card">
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
          <section className="acad-band acad-band--white">
            <div className="container">
              <Reveal variant="up">
                <div className="about-section-intro">
                  <span className="acad-pill">
                    <Compass size={13} />
                    <span>Institutional Direction</span>
                  </span>
                  <h2 className="acad-heading">{ABOUT_DATA.vision.heading}</h2>
                  <p className="acad-lead">{ABOUT_DATA.vision.subheading}</p>
                </div>
              </Reveal>

              <div className="about-vm-row">
                <Reveal variant="left" className="about-vm-photo">
                  <div className="acad-frame-card">
                    <ImageSlot
                      slotId="about-vision-icon"
                      label="Vision photo / banner"
                      aspectRatio="4 / 3"
                      minHeight={230}
                    />
                  </div>
                </Reveal>

                <Reveal variant="right" delay={100} className="about-vm-text">
                  <div className="about-vm-card">
                    <span className="acad-pill">
                      <Eye size={13} />
                      <span>Our Vision</span>
                    </span>
                    <h3 className="acad-subheading">Transforming Lives Through Innovation</h3>
                    <p className="about-quote-text">&ldquo;{ABOUT_DATA.vision.visionText}&rdquo;</p>
                  </div>
                </Reveal>
              </div>
            </div>
          </section>

          <section className="acad-band acad-band--pearl">
            <div className="container">
              <div className="about-vm-row about-vm-row--flip">
                <Reveal variant="left" className="about-vm-text">
                  <div className="about-vm-card">
                    <span className="acad-pill">
                      <Target size={13} />
                      <span>Our Mission</span>
                    </span>
                    <h3 className="acad-subheading">Global Readiness &amp; Critical Thinking</h3>
                    <p className="about-quote-text">&ldquo;{ABOUT_DATA.vision.missionText}&rdquo;</p>
                  </div>
                </Reveal>

                <Reveal variant="right" delay={100} className="about-vm-photo">
                  <div className="acad-frame-card">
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

          <section className="acad-band acad-band--white">
            <div className="container">
              <Reveal variant="up">
                <div className="about-section-intro">
                  <span className="acad-pill">
                    <Award size={13} />
                    <span>Core Values</span>
                  </span>
                  <h2 className="acad-heading">Pillars of Value-Based Technical Education</h2>
                  <p className="acad-lead">
                    How our vision and mission translate into everyday teaching, research, and
                    student formation on campus.
                  </p>
                </div>
              </Reveal>

              <div className="about-pillars-grid">
                {ABOUT_DATA.vision.pillars.map((pillar, idx) => (
                  <Reveal key={pillar.title} variant="up" delay={idx * 85}>
                    <article className="acad-outcome-card">
                      <div className="acad-outcome-card__top">
                        <span className="acad-outcome-code">Pillar 0{idx + 1}</span>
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
          <section className="acad-band acad-band--white">
            <div className="container">
              <Reveal variant="up">
                <div className="about-section-intro">
                  <span className="acad-pill">
                    <Award size={13} />
                    <span>Promoters &amp; Board</span>
                  </span>
                  <h2 className="acad-heading">{ABOUT_DATA.leadership.heading}</h2>
                  <p className="acad-outcomes-sub">{ABOUT_DATA.leadership.subheading}</p>
                  <p className="acad-lead">{ABOUT_DATA.leadership.intro}</p>
                </div>
              </Reveal>

              <div className="leadership-grid">
                {ABOUT_DATA.leadership.promoters.map((person, idx) => (
                  <Reveal key={person.id} variant={idx % 2 === 0 ? 'left' : 'right'} delay={idx * 70}>
                    <article className="leadership-card">
                      <div className="leadership-card__photo">
                        <ImageSlot
                          slotId={`promoter-${person.id}`}
                          label={`Promoter portrait — ${person.name}`}
                          aspectRatio="4 / 3"
                          minHeight={200}
                        />
                      </div>
                      <div className="leadership-card__body">
                        <h3 className="card-title">{person.name}</h3>
                        <p className="card-meta">{person.role}</p>
                      </div>
                    </article>
                  </Reveal>
                ))}
              </div>
            </div>
          </section>

          <section className="acad-band acad-band--pearl">
            <div className="container">
              <Reveal variant="up">
                <div className="info-card accent-left-navy">
                  <span className="acad-pill">
                    <ShieldCheck size={13} />
                    <span>Stewardship</span>
                  </span>
                  <h3 className="acad-subheading">Governance Commitment</h3>
                  <ul className="bullet-list">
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
          <section className="acad-band acad-band--white">
            <div className="container">
              <Reveal variant="up">
                <div className="about-section-intro about-section-intro--center">
                  <span className="acad-pill">
                    <Building2 size={13} />
                    <span>Paritala Campus Gallery</span>
                  </span>
                  <h2 className="acad-heading">{ABOUT_DATA.campus.heading}</h2>
                  <p className="acad-lead">
                    Five glimpses across Amrita Sai Institute of Science and Technology — academic
                    blocks, green lawns, student events, and laboratories.
                  </p>
                </div>
              </Reveal>

              <div className="campus-sequence">
                {ABOUT_DATA.campus.gallery.map((photo, idx) => (
                  <Reveal key={photo.title} variant={idx % 2 === 0 ? 'left' : 'right'} delay={60}>
                    <article className="campus-sequence__item">
                      <div className="campus-sequence__media">
                        <img src={photo.image} alt={photo.title} />
                      </div>
                      <div className="campus-sequence__caption">
                        <span className="acad-outcome-code">0{idx + 1} / 05</span>
                        <h3>{photo.title}</h3>
                        <p>{photo.caption}</p>
                      </div>
                    </article>
                  </Reveal>
                ))}
              </div>
            </div>
          </section>

          <section className="acad-band acad-band--pearl">
            <div className="container">
              <Reveal variant="up">
                <div className="acad-split-asymmetric">
                  <div className="info-card accent-left-navy">
                    <h3 className="acad-subheading">Campus Contact &amp; Location</h3>
                    <div className="acad-contact-pills" style={{ flexDirection: 'column', alignItems: 'flex-start' }}>
                      <span className="acad-contact-pill">
                        <MapPin size={14} /> {ABOUT_DATA.campus.address}
                      </span>
                      <span className="acad-contact-pill">
                        <Phone size={14} /> {ABOUT_DATA.campus.phones}
                      </span>
                      <span className="acad-contact-pill">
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
          <section className="acad-band acad-band--white">
            <div className="container">
              <Reveal variant="left">
                <h2 className="acad-heading">Institutional Organization Chart</h2>
                <p className="acad-lead">
                  Governance hierarchy spanning Governing Body, Academic Council, Principal, Heads
                  of Departments, and Administrative Cells.
                </p>
                <div className="mt-20">
                  <PdfCard
                    title="ASIST-Organization-Chart.pdf"
                    subtitle="Official Institutional Organization Structure"
                  />
                </div>
              </Reveal>

              <Reveal variant="zoom" delay={100}>
                <div className="acad-frame-card mt-20">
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
          <section className="acad-band acad-band--white">
            <div className="container">
              <Reveal variant="up">
                <div className="about-section-intro">
                  <span className="acad-pill">
                    <Award size={13} />
                    <span>Office of the Principal</span>
                  </span>
                  <h2 className="acad-heading">{ABOUT_DATA.principal.heading}</h2>
                  <p className="acad-outcomes-sub">{ABOUT_DATA.principal.subheading}</p>
                </div>
              </Reveal>

              <div className="grid-2-profile mt-20">
                <Reveal variant="left">
                  <div className="profile-card">
                    <ImageSlot
                      slotId="principal-portrait"
                      label="Principal portrait — Dr. M. SASIDHAR"
                      aspectRatio="3 / 4"
                      minHeight={280}
                    />
                    <div className="profile-card__body">
                      <h3 className="card-title">{ABOUT_DATA.principal.name}</h3>
                      <p className="card-meta">{ABOUT_DATA.principal.qualifications}</p>
                    </div>
                  </div>
                </Reveal>

                <Reveal variant="right" delay={100}>
                  <div className="info-card accent-left-navy">
                    {ABOUT_DATA.principal.paragraphs.map((para, idx) => (
                      <p key={idx} className="card-text">
                        {para}
                      </p>
                    ))}
                  </div>
                </Reveal>
              </div>
            </div>
          </section>

          <section className="acad-band acad-band--pearl">
            <div className="container">
              <Reveal variant="zoom">
                <div className="principal-bottom-upload">
                  <div className="acad-frame-card">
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
          <section className="acad-band acad-band--white">
            <div className="container">
              <Reveal variant="up">
                <h2 className="acad-heading">Institutional Strategic Plan</h2>
                <p className="acad-lead">
                  Long-term roadmap for academic autonomy, research excellence, IDEA Lab innovation,
                  and industry-aligned graduate outcomes.
                </p>
                <div className="mt-20">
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
