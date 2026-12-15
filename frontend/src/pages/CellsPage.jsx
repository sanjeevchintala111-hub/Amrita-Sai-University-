import { useEffect, useState } from 'react';
import { Phone } from '../components/ColorIcons';
import PageHero from '../components/PageHero';
import ImageSlot from '../components/ImageSlot';
import DocumentSlot from '../components/DocumentSlot';
import Reveal from '../components/Reveal';
import { submitFormToDb } from '../utils/cmsStore';
import { CELLS_DATA, CELLS_TABS } from '../data/pagesPart2';
import { TW } from '../utils/tw';

const CELLS_HERO_IMAGES = {
  IQAC: '/images/dept/dept-obe-photo.webp',
  'ICC Cell': '/images/campus-hero-1.webp',
  'SC/ST Cell': '/images/campus-hero-2.webp',
  'Grievance Committee': '/images/campus-hero-3.webp',
  'Anti-Ragging Cell': '/images/campus-hero-4.webp',
  'Mandatory Disclosure': '/images/campus-hero-1.webp',
  IIC: '/images/dept/dept-aiml-photo.webp',
  'Entrepreneurship And Start-up support': '/images/dept/dept-cse.webp',
};

function resolveTab(subTitle) {
  if (!subTitle) return 'IQAC';
  return CELLS_TABS.includes(subTitle) ? subTitle : 'IQAC';
}

export default function CellsPage({ page, onBackHome }) {
  const [activeTab, setActiveTab] = useState(() => resolveTab(page.subTitle));
  const [iqacYear, setIqacYear] = useState(CELLS_DATA.iqacYears[0]);
  const [iccYear, setIccYear] = useState(CELLS_DATA.committeeYears[0]);
  const [grievanceYear, setGrievanceYear] = useState(CELLS_DATA.committeeYears[0]);
  const [grievanceSubmitted, setGrievanceSubmitted] = useState(false);
  const [grievanceForm, setGrievanceForm] = useState({
    name: '',
    rollNo: '',
    category: 'Academic',
    details: '',
  });

  useEffect(() => {
    setActiveTab(resolveTab(page.subTitle));
  }, [page.subTitle]);

  const handleGrievanceSubmit = async (e) => {
    e.preventDefault();
    await submitFormToDb('grievance', grievanceForm);
    setGrievanceSubmitted(true);
  };

  const heroImage = CELLS_HERO_IMAGES[activeTab] || '/images/dept/dept-obe-photo.webp';

  return (
    <div className={TW.innerPage}>
      <PageHero
        eyebrow="INSTITUTIONAL COMMITTEES & STATUTORY CELLS"
        title={activeTab}
        subtitle="Quality Assurance, Campus Safety & Student Support Portals"
        heroImage={heroImage}
        heroPosition="center 36%"
        onBackHome={onBackHome}
      />

      {activeTab === 'IQAC' && (
        <section className={TW.bandWhite} key="cell-iqac">
          <div className={TW.container}>
            <Reveal variant="zoom">
              <div className={TW.frameCard}>
                <ImageSlot
                  slotId="cell-iqac-banner"
                  label="IQAC Committee & Quality Audit Photo"
                  aspectRatio="21 / 9"
                  minHeight={260}
                />
              </div>
            </Reveal>

            <Reveal variant="up" delay={80}>
              <div className={`${TW.bandHeader} mt-6`}>
                <p className={TW.bandEyebrow}>INTERNAL QUALITY ASSURANCE CELL</p>
                <h2 className={TW.bandTitle}>IQAC - Internal Quality Assurance Cell</h2>
              </div>
            </Reveal>

            <div className={TW.pillTabs} role="tablist">
              {CELLS_DATA.iqacYears.map((yr) => (
                <button
                  key={yr}
                  type="button"
                  role="tab"
                  aria-selected={iqacYear === yr}
                  className={iqacYear === yr ? TW.pillTabActive : TW.pillTab}
                  onClick={() => setIqacYear(yr)}
                >
                  {yr}
                </button>
              ))}
            </div>

            <div className={`${TW.grid2} mt-5`}>
              <Reveal variant="left">
                <DocumentSlot
                  large
                  title={`IQAC Meeting Minutes (${iqacYear}).pdf`}
                  subtitle="Academic audits, outcome reviews & action taken reports"
                  accept=".pdf"
                />
              </Reveal>
              <Reveal variant="right" delay={80}>
                <DocumentSlot
                  large
                  title="IQAC Composition & Members Directory.pdf"
                  subtitle="Faculty, management, alumni & industry representatives"
                  accept=".pdf"
                />
              </Reveal>
            </div>
          </div>
        </section>
      )}

      {activeTab === 'ICC Cell' && (
        <section className={TW.bandWhite} key="cell-icc">
          <div className={TW.container}>
            <Reveal variant="zoom">
              <div className={TW.frameCard}>
                <ImageSlot
                  slotId="cell-icc-banner"
                  label="Internal Complaint Committee Photo"
                  aspectRatio="21 / 9"
                  minHeight={260}
                />
              </div>
            </Reveal>

            <Reveal variant="up" delay={80}>
              <div className={`${TW.bandHeader} mt-6`}>
                <p className={TW.bandEyebrow}>SAFE &amp; RESPECTFUL CAMPUS</p>
                <h2 className={TW.bandTitle}>
                  Internal Complaint Committee / Sexual Harassment Committee
                </h2>
                <p className={`${TW.bandSubtitle} inline-flex items-center gap-2`}>
                  <Phone size={15} /> Helpline: +91-9247150014
                </p>
              </div>
            </Reveal>

            <div className={TW.pillTabs} role="tablist">
              {CELLS_DATA.committeeYears.map((yr) => (
                <button
                  key={yr}
                  type="button"
                  role="tab"
                  aria-selected={iccYear === yr}
                  className={iccYear === yr ? TW.pillTabActive : TW.pillTab}
                  onClick={() => setIccYear(yr)}
                >
                  {yr}
                </button>
              ))}
            </div>

            <Reveal variant="zoom" delay={100}>
              <div className="mt-5">
                <DocumentSlot
                  large
                  title={`ICC Committee Minutes & Annual Report (${iccYear}).pdf`}
                  subtitle="Embedded committee guidelines and annual compliance report"
                  accept=".pdf"
                />
              </div>
            </Reveal>
          </div>
        </section>
      )}

      {activeTab === 'Grievance Committee' && (
        <section className={TW.bandWhite} key="cell-grievance">
          <div className={TW.container}>
            <Reveal variant="zoom">
              <div className={TW.frameCard}>
                <ImageSlot
                  slotId="cell-grievance-banner"
                  label="Grievance Redressal Committee Photo"
                  aspectRatio="21 / 9"
                  minHeight={260}
                />
              </div>
            </Reveal>

            <Reveal variant="up" delay={80}>
              <div className={`${TW.bandHeader} mt-6`}>
                <p className={TW.bandEyebrow}>STUDENT SUPPORT</p>
                <h2 className={TW.bandTitle}>Grievance Redressal Committee</h2>
              </div>
            </Reveal>

            <div className={TW.pillTabs} role="tablist">
              {CELLS_DATA.committeeYears.map((yr) => (
                <button
                  key={yr}
                  type="button"
                  role="tab"
                  aria-selected={grievanceYear === yr}
                  className={grievanceYear === yr ? TW.pillTabActive : TW.pillTab}
                  onClick={() => setGrievanceYear(yr)}
                >
                  {yr}
                </button>
              ))}
            </div>

            <div className={`${TW.grid2Uneven} mt-5`}>
              <Reveal variant="left">
                <DocumentSlot
                  large
                  title={`Grievance Committee Proceedings (${grievanceYear}).pdf`}
                  subtitle="Embedded annual grievance resolution summary"
                  accept=".pdf"
                />
              </Reveal>

              <Reveal variant="right" delay={90}>
                <div className={TW.borderedCard}>
                  <h3 className={`${TW.cardTitle} mb-3`}>Grievance Submission Form</h3>
                  {grievanceSubmitted ? (
                    <div className={TW.successBanner}>
                      Thank you, <strong>{grievanceForm.name}</strong>. Your{' '}
                      <strong>{grievanceForm.category}</strong> grievance has been logged with the
                      ASIST Grievance Redressal Committee.
                    </div>
                  ) : (
                    <form className={TW.stackForm} onSubmit={handleGrievanceSubmit}>
                      <div className={TW.fieldGroup}>
                        <label htmlFor="gr-name">Student / Staff Name</label>
                        <input
                          id="gr-name"
                          type="text"
                          required
                          placeholder="Full name"
                          value={grievanceForm.name}
                          onChange={(e) =>
                            setGrievanceForm({ ...grievanceForm, name: e.target.value })
                          }
                        />
                      </div>
                      <div className={TW.fieldGroup}>
                        <label htmlFor="gr-roll">Roll Number / ID</label>
                        <input
                          id="gr-roll"
                          type="text"
                          required
                          placeholder="e.g. 24AS1A0501"
                          value={grievanceForm.rollNo}
                          onChange={(e) =>
                            setGrievanceForm({ ...grievanceForm, rollNo: e.target.value })
                          }
                        />
                      </div>
                      <div className={TW.fieldGroup}>
                        <label htmlFor="gr-cat">Category</label>
                        <select
                          id="gr-cat"
                          value={grievanceForm.category}
                          onChange={(e) =>
                            setGrievanceForm({ ...grievanceForm, category: e.target.value })
                          }
                        >
                          <option>Academic</option>
                          <option>Hostel &amp; Transport</option>
                          <option>Examination</option>
                          <option>Campus Facilities</option>
                        </select>
                      </div>
                      <div className={TW.fieldGroup}>
                        <label htmlFor="gr-details">Grievance Details</label>
                        <textarea
                          id="gr-details"
                          rows={3}
                          required
                          placeholder="Describe your concern"
                          value={grievanceForm.details}
                          onChange={(e) =>
                            setGrievanceForm({ ...grievanceForm, details: e.target.value })
                          }
                        />
                      </div>
                      <button type="submit" className={TW.btnPrimary}>
                        Submit Grievance
                      </button>
                    </form>
                  )}
                </div>
              </Reveal>
            </div>
          </div>
        </section>
      )}

      {activeTab === 'Anti-Ragging Cell' && (
        <section className={TW.bandWhite} key="cell-antiragging">
          <div className={TW.container}>
            <Reveal variant="zoom">
              <div className={TW.frameCard}>
                <ImageSlot
                  slotId="cell-antiragging-banner"
                  label="Anti-Ragging Cell Awareness & Campus Safety Photo"
                  aspectRatio="21 / 9"
                  minHeight={260}
                />
              </div>
            </Reveal>

            <Reveal variant="up" delay={80}>
              <div className={`${TW.bandHeader} mt-6`}>
                <p className={TW.bandEyebrow}>ZERO-TOLERANCE CAMPUS</p>
                <h2 className={TW.bandTitle}>Anti-Ragging Portal</h2>
              </div>
            </Reveal>

            <div className={TW.grid3}>
              {CELLS_DATA.antiRaggingHelplines.map((line, idx) => (
                <Reveal key={line.label} variant="up" delay={idx * 65}>
                  <div className={TW.borderedCard}>
                    <h3 className={TW.cardTitle}>{line.value}</h3>
                    <p className={TW.cardText}>{line.label}</p>
                  </div>
                </Reveal>
              ))}
            </div>

            <Reveal variant="zoom" delay={120}>
              <div className="mt-5">
                <DocumentSlot
                  large
                  title="Anti-Ragging Squads & Yearly Affidavit Guidelines.pdf"
                  subtitle="AICTE & UGC statutory compliance documents"
                  accept=".pdf"
                />
              </div>
            </Reveal>
          </div>
        </section>
      )}

      {activeTab === 'Mandatory Disclosure' && (
        <section className={TW.bandWhite} key="cell-disclosure">
          <div className={TW.container}>
            <Reveal variant="zoom">
              <div className={TW.frameCard}>
                <ImageSlot
                  slotId="cell-disclosure-banner"
                  label="Mandatory Disclosure & Campus Accreditation Photo"
                  aspectRatio="21 / 9"
                  minHeight={260}
                />
              </div>
            </Reveal>

            <Reveal variant="up" delay={80}>
              <div className={`${TW.bandHeader} mt-6`}>
                <p className={TW.bandEyebrow}>INSTITUTIONAL PROFILE</p>
                <h2 className={TW.bandTitle}>Mandatory Disclosure</h2>
                <p className={TW.bandCopy}>
                  Established in 2007 &bull; Permanently Affiliated to JNTUK, Kakinada &bull; NAAC
                  Accredited &amp; NBA Tier-1 Accredited (CSE, ECE, EEE).
                </p>
              </div>
            </Reveal>

            <div className={TW.grid2}>
              {CELLS_DATA.mandatoryDisclosureDocs.map((doc, idx) => (
                <Reveal key={doc} variant={idx % 2 === 0 ? 'left' : 'right'} delay={Math.min(idx * 45, 200)}>
                  <DocumentSlot title={doc} subtitle="Statutory Disclosure PDF" accept=".pdf" />
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {(activeTab === 'SC/ST Cell' ||
        activeTab === 'IIC' ||
        activeTab === 'Entrepreneurship And Start-up support') && (
        <section className={TW.bandWhite} key={`cell-${activeTab}`}>
          <div className={TW.container}>
            <Reveal variant="zoom">
              <div className={TW.frameCard}>
                <ImageSlot
                  slotId={`cell-banner-${activeTab.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`}
                  label={`${activeTab} Photo`}
                  aspectRatio="21 / 9"
                  minHeight={260}
                />
              </div>
            </Reveal>

            <Reveal variant="up" delay={80}>
              <div className={`${TW.bandHeader} mt-6`}>
                <p className={TW.bandEyebrow}>STATUTORY &amp; INNOVATION CELL</p>
                <h2 className={TW.bandTitle}>{activeTab}</h2>
              </div>
            </Reveal>

            <Reveal variant="zoom" delay={120}>
              <DocumentSlot
                large
                title={`${activeTab} — Committee Charter & Annual Report.pdf`}
                subtitle="Direct PDF documentation and welfare / innovation guidelines"
                accept=".pdf"
              />
            </Reveal>
          </div>
        </section>
      )}
    </div>
  );
}
