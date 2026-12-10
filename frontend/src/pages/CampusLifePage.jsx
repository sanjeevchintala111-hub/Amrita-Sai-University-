import { useEffect, useState } from 'react';
import PageHero from '../components/PageHero';
import ImageSlot from '../components/ImageSlot';
import DocumentSlot from '../components/DocumentSlot';
import Reveal from '../components/Reveal';
import { CAMPUS_LIFE_DATA, CAMPUS_LIFE_TABS } from '../data/pagesPart2';

const CAMPUS_HERO_IMAGES = {
  'Student Activities': '/images/campus-hero-3.jpg',
  'Project Expo': '/images/dept/dept-cse.jpg',
  'Clubs & Societies': '/images/campus-hero-4.jpg',
  'NCC / NSS': '/images/campus-hero-2.jpg',
  'Sports & Events': '/images/campus-hero-5.jpg',
};

function normalizeCampusTab(subTitle) {
  if (!subTitle) return 'Student Activities';
  return CAMPUS_LIFE_TABS.includes(subTitle) ? subTitle : 'Student Activities';
}

export default function CampusLifePage({ page, onBackHome }) {
  const [activeTab, setActiveTab] = useState(() => normalizeCampusTab(page.subTitle));
  const [nssYear, setNssYear] = useState(CAMPUS_LIFE_DATA.nssYears[0]);

  useEffect(() => {
    setActiveTab(normalizeCampusTab(page.subTitle));
  }, [page.subTitle]);

  const heroImage = CAMPUS_HERO_IMAGES[activeTab] || '/images/campus-hero-3.jpg';

  return (
    <div className="inner-page acad-page adm-page" data-accent="sage">
      <PageHero
        eyebrow="STUDENT CAMPUS LIFE"
        title={activeTab}
        subtitle="Learning Extends Beyond Classrooms at Amrita Sai"
        heroImage={heroImage}
        heroPosition="center 36%"
        onBackHome={onBackHome}
      />

      {activeTab === 'Student Activities' && (
        <section className="acad-band acad-band--white" key="cl-activities">
          <div className="container">
            <Reveal variant="zoom">
              <div className="acad-frame-card">
                <ImageSlot
                  slotId="campus-activities-top-photo"
                  label="Student Campus Activities Banner Photo"
                  aspectRatio="21 / 9"
                  minHeight={260}
                />
              </div>
            </Reveal>

            <Reveal variant="up" delay={80}>
              <div className="section-head mt-24">
                <h2 className="section-title">Student Campus Life</h2>
                <p className="section-subtitle">Learning Extends Beyond Classrooms</p>
              </div>
            </Reveal>

            <div className="grid-2 mt-20">
              {CAMPUS_LIFE_DATA.studentReports.map((doc, idx) => (
                <Reveal key={doc.title} variant={idx % 2 === 0 ? 'left' : 'right'} delay={Math.min(idx * 45, 200)}>
                  <DocumentSlot title={doc.title} subtitle={doc.meta} />
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {activeTab === 'Project Expo' && (
        <section className="acad-band acad-band--white" key="cl-expo">
          <div className="container">
            <Reveal variant="zoom">
              <div className="acad-frame-card">
                <ImageSlot
                  slotId="campus-expo-top-photo"
                  label="AAHWAN 2K26 Project Expo Banner Photo"
                  aspectRatio="21 / 9"
                  minHeight={260}
                />
              </div>
            </Reveal>

            <Reveal variant="up" delay={80}>
              <div className="mt-24">
                <h2 className="section-title">Project Expo — AAHWAN 2K26 Event Gallery</h2>
                <p className="section-desc">
                  Annual showcase of working engineering prototypes, software products, and student
                  innovations.
                </p>
              </div>
            </Reveal>

            <div className="grid-3 mt-20">
              {[1, 2, 3, 4, 5, 6].map((n, idx) => (
                <Reveal key={n} variant="up" delay={idx * 45}>
                  <ImageSlot
                    slotId={`aahwan-2k26-${n}`}
                    label={`AAHWAN 2K26 event gallery photo ${n}`}
                    aspectRatio="4 / 3"
                    minHeight={190}
                  />
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {activeTab === 'Clubs & Societies' && (
        <section className="acad-band acad-band--white" key="cl-clubs">
          <div className="container">
            <Reveal variant="zoom">
              <div className="acad-frame-card">
                <ImageSlot
                  slotId="campus-clubs-top-photo"
                  label="Clubs & Societies Feature Photo"
                  aspectRatio="21 / 9"
                  minHeight={260}
                />
              </div>
            </Reveal>

            <div className="grid-2-uneven mt-24">
              <Reveal variant="left">
                <div className="info-card accent-left-navy">
                  <h2 className="section-title">Student Clubs</h2>
                  <p className="section-subtitle">
                    Spaces to Explore Interests. Platforms to Build Identity.
                  </p>
                  <ul className="bullet-list mt-16">
                    <li>Coding, AI &amp; Competitive Programming Club</li>
                    <li>Robotics, IoT &amp; IDEA Lab Maker Community</li>
                    <li>Literary, Photography &amp; Cultural Societies</li>
                  </ul>
                </div>
              </Reveal>

              <Reveal variant="right" delay={90}>
                <ImageSlot
                  slotId="campus-club-activity"
                  label="Club activity photo"
                  aspectRatio="4 / 3"
                  minHeight={240}
                />
              </Reveal>
            </div>
          </div>
        </section>
      )}

      {activeTab === 'NCC / NSS' && (
        <section className="acad-band acad-band--white" key="cl-nss">
          <div className="container">
            <Reveal variant="zoom">
              <div className="acad-frame-card">
                <ImageSlot
                  slotId="campus-nss-top-photo"
                  label="NCC / NSS Service Banner Photo"
                  aspectRatio="21 / 9"
                  minHeight={260}
                />
              </div>
            </Reveal>

            <div className="grid-2-uneven mt-24">
              <Reveal variant="left">
                <div>
                  <h2 className="section-title">National Service Scheme (NSS)</h2>
                  <p className="section-subtitle">
                    Building Responsible Citizens Through Service and Participation
                  </p>

                  <div className="pill-tabs mt-16" role="tablist">
                    {CAMPUS_LIFE_DATA.nssYears.map((yr) => (
                      <button
                        key={yr}
                        type="button"
                        role="tab"
                        aria-selected={nssYear === yr}
                        className={`pill-tab ${nssYear === yr ? 'pill-tab--active' : ''}`}
                        onClick={() => setNssYear(yr)}
                      >
                        {yr}
                      </button>
                    ))}
                  </div>

                  <div className="mt-16">
                    <DocumentSlot
                      large
                      title={`ASIST-NSS-Activities-Report-${nssYear}.pdf`}
                      subtitle={`Community Service, Blood Donation & Village Outreach (${nssYear})`}
                      accept=".pdf"
                    />
                  </div>
                </div>
              </Reveal>

              <Reveal variant="right" delay={90}>
                <ImageSlot
                  slotId="campus-nss-activity"
                  label="NSS activity photo"
                  aspectRatio="4 / 3"
                  minHeight={240}
                />
              </Reveal>
            </div>
          </div>
        </section>
      )}

      {activeTab === 'Sports & Events' && (
        <section className="acad-band acad-band--white" key="cl-sports">
          <div className="container">
            <Reveal variant="zoom">
              <div className="acad-frame-card">
                <ImageSlot
                  slotId="campus-sports-top-photo"
                  label="Campus Sports & Annual Events Banner Photo"
                  aspectRatio="21 / 9"
                  minHeight={260}
                />
              </div>
            </Reveal>

            <Reveal variant="up" delay={80}>
              <div className="section-head mt-24">
                <h2 className="section-title">Sports &amp; Events</h2>
                <p className="section-subtitle">Student engagement beyond academics</p>
              </div>
            </Reveal>

            <div className="grid-3 mt-20">
              {[1, 2, 3].map((n, idx) => (
                <Reveal key={n} variant="up" delay={idx * 65}>
                  <ImageSlot
                    slotId={`campus-sports-event-${n}`}
                    label={`Sports / event carousel photo ${n}`}
                    aspectRatio="4 / 3"
                    minHeight={200}
                  />
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
