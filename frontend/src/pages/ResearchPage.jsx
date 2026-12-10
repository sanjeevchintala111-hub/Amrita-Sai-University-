import { useEffect, useState } from 'react';
import {
  Award,
  BookOpen,
  CheckCircle2,
  FileCheck2,
  FlaskConical,
  Lightbulb,
  Mail,
  Network,
  Phone,
  ScrollText,
} from 'lucide-react';
import PageHero from '../components/PageHero';
import ImageSlot from '../components/ImageSlot';
import DocumentSlot from '../components/DocumentSlot';
import Reveal from '../components/Reveal';
import { RESEARCH_DATA, RESEARCH_TABS } from '../data/pagesPart2';

const RESEARCH_HERO_IMAGES = {
  'Research Policy': '/images/dept/dept-aiml-photo.jpg',
  'Article/Paper Publication': '/images/dept/dept-cse.jpg',
  Patents: '/images/dept/dept-ece-photo.jpg',
  Domains: '/images/dept/dept-obe-photo.jpg',
  'Book Publication': '/images/campus-hero-2.jpg',
  'Sponsored Projects': '/images/campus-hero-4.jpg',
  'Faculty Awards': '/images/campus-hero-3.jpg',
};

const RESEARCH_TAB_ICONS = {
  'Research Policy': ScrollText,
  'Article/Paper Publication': BookOpen,
  Patents: Lightbulb,
  Domains: Network,
  'Book Publication': BookOpen,
  'Sponsored Projects': FlaskConical,
  'Faculty Awards': Award,
};

function normalizeResearchTab(subTitle) {
  if (!subTitle) return 'Research Policy';
  return RESEARCH_TABS.includes(subTitle) ? subTitle : 'Research Policy';
}

export default function ResearchPage({ page, onBackHome }) {
  const [activeTab, setActiveTab] = useState(() => normalizeResearchTab(page.subTitle));

  useEffect(() => {
    setActiveTab(normalizeResearchTab(page.subTitle));
  }, [page.subTitle]);

  const heroImage = RESEARCH_HERO_IMAGES[activeTab] || '/images/dept/dept-aiml-photo.jpg';
  const docConfig = RESEARCH_DATA.docPages[activeTab];
  const TabIcon = RESEARCH_TAB_ICONS[activeTab] || FlaskConical;

  return (
    <div className="inner-page acad-page adm-page rnd-page" data-accent="sage">
      <PageHero
        eyebrow="RESEARCH & DEVELOPMENT (R&D)"
        title={activeTab}
        subtitle="Advancing Applied Research, Patents, Funded Labs & Publications"
        heroImage={heroImage}
        heroPosition="center 36%"
        onBackHome={onBackHome}
      />

      {/* ==================== 1. RESEARCH POLICY ==================== */}
      {activeTab === 'Research Policy' && docConfig && (
        <div key="rnd-policy">
          <section className="acad-band acad-band--white">
            <div className="container">
              <div className="exam-officer-row exam-officer-row--flip">
                <Reveal variant="left" className="exam-officer-photo">
                  <div className="acad-frame-card exam-portrait-box">
                    <ImageSlot
                      slotId="research-head-portrait"
                      label="Research Head Portrait — Dr G. Vijay Kumar"
                      aspectRatio="4 / 5"
                      minHeight={280}
                    />
                    <div className="exam-portrait-caption">
                      <strong>{RESEARCH_DATA.head.name}</strong>
                      <span>{RESEARCH_DATA.head.role}</span>
                    </div>
                  </div>
                </Reveal>

                <Reveal variant="right" delay={100} className="exam-officer-details">
                  <article className="exam-officer-card">
                    <span className="acad-pill">
                      <FlaskConical size={13} />
                      <span>Research &amp; Development Cell</span>
                    </span>
                    <h2 className="exam-officer-card__name">{RESEARCH_DATA.head.name}</h2>
                    <p className="exam-officer-card__role">{RESEARCH_DATA.head.role}</p>
                    <p className="exam-officer-card__summary">{RESEARCH_DATA.head.bio}</p>

                    <div className="rnd-metrics-row">
                      <span className="exam-meta-chip">{RESEARCH_DATA.head.publications}</span>
                      <span className="exam-meta-chip">{RESEARCH_DATA.head.patentsCount}</span>
                      <span className="exam-meta-chip">{RESEARCH_DATA.head.projectsCount}</span>
                      <span className="exam-meta-chip">{RESEARCH_DATA.head.hIndex}</span>
                    </div>

                    <div className="exam-officer-meta">
                      <div className="exam-meta-item">
                        <Phone size={15} />
                        <div>
                          <strong>Phone</strong>
                          <div className="exam-chip-list">
                            <a href={`tel:${RESEARCH_DATA.head.phone}`} className="exam-meta-chip">
                              {RESEARCH_DATA.head.phone}
                            </a>
                          </div>
                        </div>
                      </div>

                      <div className="exam-meta-item">
                        <Mail size={15} />
                        <div>
                          <strong>Email</strong>
                          <div className="exam-chip-list">
                            <a
                              href={`mailto:${RESEARCH_DATA.head.email}`}
                              className="exam-meta-chip"
                            >
                              {RESEARCH_DATA.head.email}
                            </a>
                          </div>
                        </div>
                      </div>
                    </div>
                  </article>
                </Reveal>
              </div>
            </div>
          </section>

          {/* Image + Text directly above the Upload Section */}
          <section className="acad-band acad-band--pearl">
            <div className="container">
              <div className="place-split-row">
                <Reveal variant="left">
                  <div>
                    <span className="acad-pill">
                      <ScrollText size={13} />
                      <span>{docConfig.pill}</span>
                    </span>
                    <h2 className="acad-heading">{docConfig.heading}</h2>
                    <p className="acad-lead">{docConfig.lead}</p>
                  </div>
                </Reveal>

                <Reveal variant="right" delay={100}>
                  <div className="acad-frame-card">
                    <ImageSlot
                      slotId={docConfig.slotId}
                      label={docConfig.slotLabel}
                      defaultSrc={docConfig.defaultImage}
                      aspectRatio="16 / 10"
                      minHeight={240}
                    />
                  </div>
                </Reveal>
              </div>
            </div>
          </section>

          {/* Upload Section below Image + Text */}
          <section className="acad-band acad-band--white">
            <div className="container">
              <Reveal variant="up">
                <div className="adm-section-head">
                  <span className="acad-pill">
                    <FileCheck2 size={13} />
                    <span>Policy Document Upload</span>
                  </span>
                  <h2 className="acad-heading">Research Policy PDF</h2>
                </div>
              </Reveal>

              <Reveal variant="zoom" delay={90}>
                <DocumentSlot
                  large
                  title={docConfig.pdfTitle}
                  subtitle={docConfig.pdfSubtitle}
                  accept=".pdf"
                />
              </Reveal>
            </div>
          </section>
        </div>
      )}

      {/* ==================== 2-5 & 7. PUBLICATIONS, PATENTS, DOMAINS, BOOKS, AWARDS ==================== */}
      {(activeTab === 'Article/Paper Publication' ||
        activeTab === 'Patents' ||
        activeTab === 'Domains' ||
        activeTab === 'Book Publication' ||
        activeTab === 'Faculty Awards') &&
        docConfig && (
          <div key={`rnd-${activeTab}`}>
            {/* Image + Text section above upload section */}
            <section className="acad-band acad-band--white">
              <div className="container">
                <div className="place-split-row">
                  <Reveal variant="left">
                    <div>
                      <span className="acad-pill">
                        <TabIcon size={13} />
                        <span>{docConfig.pill}</span>
                      </span>
                      <h2 className="acad-heading">{docConfig.heading}</h2>
                      <p className="acad-lead">{docConfig.lead}</p>

                      {docConfig.highlights && (
                        <ul className="place-resp-list mt-16">
                          {docConfig.highlights.map((item) => (
                            <li key={item}>
                              <CheckCircle2 size={16} />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </Reveal>

                  <Reveal variant="right" delay={100}>
                    <div className="acad-frame-card">
                      <ImageSlot
                        slotId={docConfig.slotId}
                        label={docConfig.slotLabel}
                        defaultSrc={docConfig.defaultImage}
                        aspectRatio="16 / 10"
                        minHeight={260}
                      />
                    </div>
                  </Reveal>
                </div>

                {activeTab === 'Domains' && docConfig.domainGroups && (
                  <Reveal variant="up" delay={120}>
                    <div className="table-wrap mt-24">
                      <table className="data-table">
                        <thead>
                          <tr>
                            <th>Department</th>
                            <th>Research Group</th>
                            <th>Research Group Head</th>
                            <th>Contact</th>
                          </tr>
                        </thead>
                        <tbody>
                          {docConfig.domainGroups.map((row) => (
                            <tr key={`${row.dept}-${row.group}`}>
                              <td>{row.dept}</td>
                              <td>
                                <strong>{row.group}</strong>
                              </td>
                              <td>{row.lead}</td>
                              <td>{row.phone}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </Reveal>
                )}
              </div>
            </section>

            {/* Upload Access below Image + Text */}
            <section className="acad-band acad-band--pearl">
              <div className="container">
                <Reveal variant="up">
                  <div className="adm-section-head">
                    <span className="acad-pill">
                      <FileCheck2 size={13} />
                      <span>Upload &amp; Preview Document</span>
                    </span>
                    <h2 className="acad-heading">{activeTab} Registry PDF</h2>
                  </div>
                </Reveal>

                <Reveal variant="zoom" delay={90}>
                  <DocumentSlot
                    large
                    title={docConfig.pdfTitle}
                    subtitle={docConfig.pdfSubtitle}
                    accept=".pdf"
                  />
                </Reveal>
              </div>
            </section>
          </div>
        )}

      {/* ==================== 6. SPONSORED PROJECTS ==================== */}
      {activeTab === 'Sponsored Projects' && (
        <div key="rnd-sponsored">
          <section className="acad-band acad-band--white">
            <div className="container">
              <Reveal variant="up">
                <div className="adm-section-head">
                  <span className="acad-pill">
                    <FlaskConical size={13} />
                    <span>Funded Institutional Grants</span>
                  </span>
                  <h2 className="acad-heading">Sponsored Project Details</h2>
                </div>
              </Reveal>

              <Reveal variant="zoom" delay={80}>
                <div className="table-wrap">
                  <table className="data-table">
                    <thead>
                      <tr>
                        <th>Sl. No</th>
                        <th>File Number</th>
                        <th>Project Name</th>
                        <th>Funding Body</th>
                        <th>Cost (INR)</th>
                        <th>Sanction Date</th>
                        <th>Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {RESEARCH_DATA.sponsoredProjects.map((proj) => (
                        <tr key={proj.fileNumber}>
                          <td>{proj.slNo}</td>
                          <td>{proj.fileNumber}</td>
                          <td>
                            <strong>{proj.title}</strong>
                          </td>
                          <td>
                            <span className="adm-exam-tag">{proj.agency}</span>
                          </td>
                          <td>
                            <strong>{proj.amount}</strong>
                          </td>
                          <td>{proj.sanctionDate}</td>
                          <td>
                            <DocumentSlot compact title="Upload / Open PDF" accept=".pdf" />
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </Reveal>
            </div>
          </section>

          {/* Image + Text above Utilization Certificate upload section */}
          <section className="acad-band acad-band--pearl">
            <div className="container">
              <div className="place-split-row">
                <Reveal variant="left">
                  <div>
                    <span className="acad-pill">
                      <FileCheck2 size={13} />
                      <span>Audited Grant Utilization</span>
                    </span>
                    <h2 className="acad-heading">Utilization Certificate &amp; Audit Summary</h2>
                    <p className="acad-lead">
                      All AICTE-sanctioned grants — including the AICTE ATAL FDP (₹3,50,000/-) and
                      the AICTE IDEA LAB Scheme (₹90,00,000/-) — undergo transparent statutory checks
                      covering audited annual accounts, receipt and payment accounts, and periodical
                      progress reports certified by institutional authorities.
                    </p>
                  </div>
                </Reveal>

                <Reveal variant="right" delay={100}>
                  <div className="acad-frame-card">
                    <ImageSlot
                      slotId="research-sponsored-photo"
                      label="AICTE IDEA Lab & Funded Research Facility Photo"
                      defaultSrc="/images/campus-hero-4.jpg"
                      aspectRatio="16 / 10"
                      minHeight={240}
                    />
                  </div>
                </Reveal>
              </div>
            </div>
          </section>

          {/* Utilization Certificate Upload Section below */}
          <section className="acad-band acad-band--white">
            <div className="container">
              <Reveal variant="up">
                <div className="adm-section-head">
                  <span className="acad-pill">
                    <FileCheck2 size={13} />
                    <span>Utilization Certificate</span>
                  </span>
                  <h2 className="acad-heading">Utilization Certificate PDF</h2>
                </div>
              </Reveal>

              <Reveal variant="zoom" delay={90}>
                <DocumentSlot
                  large
                  title="Utilization-Certificate.pdf"
                  subtitle="Upload or preview Official Grant Utilization & Audit Report PDF"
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
