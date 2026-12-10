import { useEffect, useState } from 'react';
import PageHero from '../components/PageHero';
import ImageSlot from '../components/ImageSlot';
import DocumentSlot from '../components/DocumentSlot';
import Reveal from '../components/Reveal';
import { ACCREDITATION_DATA, ACCREDITATION_TABS } from '../data/pagesPart2';

const ACCREDITATION_HERO_IMAGES = {
  NAAC: '/images/campus-hero-1.jpg',
  NBA: '/images/dept/dept-cse.jpg',
  NIRF: '/images/campus-hero-2.jpg',
};

function resolveTab(subTitle) {
  if (!subTitle) return 'NAAC';
  if (['NAAC SSR', 'DVV', 'AQAR Reports'].includes(subTitle)) return 'NAAC';
  return ACCREDITATION_TABS.includes(subTitle) ? subTitle : 'NAAC';
}

export default function AccreditationPage({ page, onBackHome }) {
  const [activeTab, setActiveTab] = useState(() => resolveTab(page.subTitle));

  useEffect(() => {
    setActiveTab(resolveTab(page.subTitle));
  }, [page.subTitle]);

  const heroImage = ACCREDITATION_HERO_IMAGES[activeTab] || '/images/campus-hero-1.jpg';

  return (
    <div className="inner-page acad-page adm-page" data-accent="sage">
      <PageHero
        eyebrow="QUALITY & RECOGNITION"
        title={`Accreditation — ${activeTab}`}
        subtitle="NAAC Accreditation, NBA Tier-1 Programmes & NIRF Institutional Disclosures"
        heroImage={heroImage}
        heroPosition="center 36%"
        onBackHome={onBackHome}
      />

      {activeTab === 'NAAC' && (
        <div key="acc-naac">
          {/* Photo space above present context */}
          <section className="acad-band acad-band--white">
            <div className="container">
              <Reveal variant="zoom">
                <div className="acad-frame-card">
                  <ImageSlot
                    slotId="accreditation-naac-banner"
                    label="NAAC Accreditation & Peer Team Visit Photo"
                    aspectRatio="21 / 9"
                    minHeight={260}
                  />
                </div>
              </Reveal>

              <Reveal variant="up" delay={80}>
                <div className="band-header mt-24">
                  <p className="band-eyebrow">NAAC SSR &amp; DVV</p>
                  <h2 className="band-title">NAAC Self-Study &amp; Criterion Reports</h2>
                </div>
              </Reveal>

              <div className="two-col-grid">
                {ACCREDITATION_DATA.naacDocs.map((doc, idx) => (
                  <Reveal key={doc} variant={idx % 2 === 0 ? 'left' : 'right'} delay={Math.min(idx * 40, 200)}>
                    <DocumentSlot title={doc} subtitle="NAAC Criterion PDF" accept=".pdf" />
                  </Reveal>
                ))}
              </div>
            </div>
          </section>

          <section className="acad-band acad-band--pearl">
            <div className="container">
              <Reveal variant="up">
                <div className="band-header">
                  <p className="band-eyebrow">ANNUAL QUALITY ASSURANCE</p>
                  <h2 className="band-title">AQAR Reports (2016–2022)</h2>
                </div>
              </Reveal>

              <div className="two-col-grid">
                {ACCREDITATION_DATA.aqarYears.map((aqar, idx) => (
                  <Reveal key={aqar} variant={idx % 2 === 0 ? 'left' : 'right'} delay={Math.min(idx * 40, 200)}>
                    <DocumentSlot title={`${aqar}.pdf`} subtitle="AQAR Report PDF" accept=".pdf" />
                  </Reveal>
                ))}
              </div>

              <div className="two-col-grid mt-24">
                {ACCREDITATION_DATA.directPdfs.slice(0, 4).map((pdf, idx) => (
                  <Reveal key={pdf} variant={idx % 2 === 0 ? 'left' : 'right'} delay={Math.min(idx * 40, 160)}>
                    <DocumentSlot title={pdf} subtitle="Institutional Document PDF" accept=".pdf" />
                  </Reveal>
                ))}
              </div>
            </div>
          </section>
        </div>
      )}

      {activeTab === 'NBA' && (
        <div key="acc-nba">
          <section className="acad-band acad-band--white">
            <div className="container">
              <Reveal variant="zoom">
                <div className="acad-frame-card">
                  <ImageSlot
                    slotId="accreditation-nba-banner"
                    label="NBA Tier-1 Accreditation Photo"
                    aspectRatio="21 / 9"
                    minHeight={260}
                  />
                </div>
              </Reveal>

              <Reveal variant="up" delay={80}>
                <div className="band-header mt-24">
                  <p className="band-eyebrow">NATIONAL BOARD OF ACCREDITATION</p>
                  <h2 className="band-title">NBA Tier-1 Accreditation</h2>
                  <p className="band-copy">
                    Undergraduate B.Tech programmes in Computer Science &amp; Engineering (CSE),
                    Electronics &amp; Communication Engineering (ECE), and Electrical &amp;
                    Electronics Engineering (EEE) accredited under Tier-1.
                  </p>
                </div>
              </Reveal>

              <Reveal variant="zoom" delay={120}>
                <DocumentSlot
                  large
                  title="NBA Tier-1 Accreditation Certificate (CSE, ECE, EEE).pdf"
                  subtitle="Official NBA Accreditation Record"
                  accept=".pdf"
                />
              </Reveal>
            </div>
          </section>
        </div>
      )}

      {activeTab === 'NIRF' && (
        <div key="acc-nirf">
          <section className="acad-band acad-band--white">
            <div className="container">
              <Reveal variant="zoom">
                <div className="acad-frame-card">
                  <ImageSlot
                    slotId="accreditation-nirf-banner"
                    label="NIRF Institutional Ranking & Campus Photo"
                    aspectRatio="21 / 9"
                    minHeight={260}
                  />
                </div>
              </Reveal>

              <Reveal variant="up" delay={80}>
                <div className="band-header mt-24">
                  <p className="band-eyebrow">MINISTRY OF EDUCATION</p>
                  <h2 className="band-title">NIRF Institutional Ranking Data</h2>
                </div>
              </Reveal>

              <Reveal variant="zoom" delay={120}>
                <DocumentSlot
                  large
                  title="NIRF Institutional Data Submission (Engineering & Overall).pdf"
                  subtitle="Teaching, Learning, Graduation Outcomes & Outreach Metrics"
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
