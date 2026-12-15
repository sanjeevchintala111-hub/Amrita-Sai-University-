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
} from '../components/ColorIcons';
import PageHero from '../components/PageHero';
import ImageSlot from '../components/ImageSlot';
import DocumentSlot from '../components/DocumentSlot';
import Reveal from '../components/Reveal';
import { RESEARCH_DATA, RESEARCH_TABS } from '../data/pagesPart2';
import { TW } from '../utils/tw';

const RESEARCH_HERO_IMAGES = {
  'Research Policy': '/images/dept/dept-aiml-photo.webp',
  'Article/Paper Publication': '/images/dept/dept-cse.webp',
  Patents: '/images/dept/dept-ece-photo.webp',
  Domains: '/images/dept/dept-obe-photo.webp',
  'Book Publication': '/images/campus-hero-2.webp',
  'Sponsored Projects': '/images/campus-hero-4.webp',
  'Faculty Awards': '/images/campus-hero-3.webp',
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

  const heroImage = RESEARCH_HERO_IMAGES[activeTab] || '/images/dept/dept-aiml-photo.webp';
  const docConfig = RESEARCH_DATA.docPages[activeTab];
  const TabIcon = RESEARCH_TAB_ICONS[activeTab] || FlaskConical;

  return (
    <div className={TW.innerPage}>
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
          <section className={TW.bandWhite}>
            <div className={TW.container}>
              <div className={TW.officerRowFlip}>
                <Reveal variant="left" className="-order-1 max-[900px]:order-none">
                  <div className={TW.portraitBox}>
                    <ImageSlot
                      slotId="research-head-portrait"
                      label="Research Head Portrait — Dr G. Vijay Kumar"
                      aspectRatio="4 / 5"
                      minHeight={280}
                    />
                    <div className={TW.portraitCaption}>
                      <strong>{RESEARCH_DATA.head.name}</strong>
                      <span>{RESEARCH_DATA.head.role}</span>
                    </div>
                  </div>
                </Reveal>

                <Reveal variant="right" delay={100}>
                  <article className={TW.officerCard}>
                    <span className={TW.pill}>
                      <FlaskConical size={13} />
                      <span>Research &amp; Development Cell</span>
                    </span>
                    <h2 className={TW.officerName}>{RESEARCH_DATA.head.name}</h2>
                    <p className={TW.officerRole}>{RESEARCH_DATA.head.role}</p>
                    <p className={TW.officerSummary}>{RESEARCH_DATA.head.bio}</p>

                    <div className="flex flex-wrap gap-2 mb-[18px]">
                      <span className={TW.metaChip}>{RESEARCH_DATA.head.publications}</span>
                      <span className={TW.metaChip}>{RESEARCH_DATA.head.patentsCount}</span>
                      <span className={TW.metaChip}>{RESEARCH_DATA.head.projectsCount}</span>
                      <span className={TW.metaChip}>{RESEARCH_DATA.head.hIndex}</span>
                    </div>

                    <div className={TW.officerMeta}>
                      <div className={TW.metaItem}>
                        <Phone size={15} />
                        <div>
                          <strong>Phone</strong>
                          <div className="flex flex-wrap gap-2 mt-0.5">
                            <a href={`tel:${RESEARCH_DATA.head.phone}`} className={TW.metaChip}>
                              {RESEARCH_DATA.head.phone}
                            </a>
                          </div>
                        </div>
                      </div>

                      <div className={TW.metaItem}>
                        <Mail size={15} />
                        <div>
                          <strong>Email</strong>
                          <div className="flex flex-wrap gap-2 mt-0.5">
                            <a href={`mailto:${RESEARCH_DATA.head.email}`} className={TW.metaChip}>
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
          <section className={TW.bandPearl}>
            <div className={TW.container}>
              <div className={TW.placeSplitRow}>
                <Reveal variant="left">
                  <div>
                    <span className={TW.pill}>
                      <ScrollText size={13} />
                      <span>{docConfig.pill}</span>
                    </span>
                    <h2 className={TW.heading}>{docConfig.heading}</h2>
                    <p className={TW.lead}>{docConfig.lead}</p>
                  </div>
                </Reveal>

                <Reveal variant="right" delay={100}>
                  <div className={TW.frameCard}>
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
          <section className={TW.bandWhite}>
            <div className={TW.container}>
              <Reveal variant="up">
                <div className={TW.sectionHeadBlock}>
                  <span className={TW.pill}>
                    <FileCheck2 size={13} />
                    <span>Policy Document Upload</span>
                  </span>
                  <h2 className={TW.heading}>Research Policy PDF</h2>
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
            <section className={TW.bandWhite}>
              <div className={TW.container}>
                <div className={TW.placeSplitRow}>
                  <Reveal variant="left">
                    <div>
                      <span className={TW.pill}>
                        <TabIcon size={13} />
                        <span>{docConfig.pill}</span>
                      </span>
                      <h2 className={TW.heading}>{docConfig.heading}</h2>
                      <p className={TW.lead}>{docConfig.lead}</p>

                      {docConfig.highlights && (
                        <ul className={`${TW.respList} mt-4`}>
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
                    <div className={TW.frameCard}>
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
                    <div className={`${TW.tableWrap} mt-6`}>
                      <table className={TW.dataTable}>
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
            <section className={TW.bandPearl}>
              <div className={TW.container}>
                <Reveal variant="up">
                  <div className={TW.sectionHeadBlock}>
                    <span className={TW.pill}>
                      <FileCheck2 size={13} />
                      <span>Upload &amp; Preview Document</span>
                    </span>
                    <h2 className={TW.heading}>{activeTab} Registry PDF</h2>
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
          <section className={TW.bandWhite}>
            <div className={TW.container}>
              <Reveal variant="up">
                <div className={TW.sectionHeadBlock}>
                  <span className={TW.pill}>
                    <FlaskConical size={13} />
                    <span>Funded Institutional Grants</span>
                  </span>
                  <h2 className={TW.heading}>Sponsored Project Details</h2>
                </div>
              </Reveal>

              <Reveal variant="zoom" delay={80}>
                <div className={TW.tableWrap}>
                  <table className={TW.dataTable}>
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
                            <span className={TW.examTag}>{proj.agency}</span>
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
          <section className={TW.bandPearl}>
            <div className={TW.container}>
              <div className={TW.placeSplitRow}>
                <Reveal variant="left">
                  <div>
                    <span className={TW.pill}>
                      <FileCheck2 size={13} />
                      <span>Audited Grant Utilization</span>
                    </span>
                    <h2 className={TW.heading}>Utilization Certificate &amp; Audit Summary</h2>
                    <p className={TW.lead}>
                      All AICTE-sanctioned grants — including the AICTE ATAL FDP (₹3,50,000/-) and
                      the AICTE IDEA LAB Scheme (₹90,00,000/-) — undergo transparent statutory checks
                      covering audited annual accounts, receipt and payment accounts, and periodical
                      progress reports certified by institutional authorities.
                    </p>
                  </div>
                </Reveal>

                <Reveal variant="right" delay={100}>
                  <div className={TW.frameCard}>
                    <ImageSlot
                      slotId="research-sponsored-photo"
                      label="AICTE IDEA Lab & Funded Research Facility Photo"
                      defaultSrc="/images/campus-hero-4.webp"
                      aspectRatio="16 / 10"
                      minHeight={240}
                    />
                  </div>
                </Reveal>
              </div>
            </div>
          </section>

          {/* Utilization Certificate Upload Section below */}
          <section className={TW.bandWhite}>
            <div className={TW.container}>
              <Reveal variant="up">
                <div className={TW.sectionHeadBlock}>
                  <span className={TW.pill}>
                    <FileCheck2 size={13} />
                    <span>Utilization Certificate</span>
                  </span>
                  <h2 className={TW.heading}>Utilization Certificate PDF</h2>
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
