import { useEffect, useState } from 'react';
import PageHero from '../components/PageHero';
import ImageSlot from '../components/ImageSlot';
import DocumentSlot from '../components/DocumentSlot';
import Reveal from '../components/Reveal';
import { CAMPUS_LIFE_DATA, CAMPUS_LIFE_TABS } from '../data/pagesPart2';
import { TW } from '../utils/tw';

const CAMPUS_HERO_IMAGES = {
  'Student Activities': '/images/campus-hero-3.webp',
  'Project Expo': '/images/dept/dept-cse.webp',
  'Clubs & Societies': '/images/campus-hero-4.webp',
  'NCC / NSS': '/images/campus-hero-2.webp',
  'Sports & Events': '/images/campus-hero-5.webp',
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

  const heroImage = CAMPUS_HERO_IMAGES[activeTab] || '/images/campus-hero-3.webp';

  return (
    <div className={TW.innerPage}>
      <PageHero
        eyebrow="STUDENT CAMPUS LIFE"
        title={activeTab}
        subtitle="Learning Extends Beyond Classrooms at Amrita Sai"
        heroImage={heroImage}
        heroPosition="center 36%"
        onBackHome={onBackHome}
      />

      {activeTab === 'Student Activities' && (
        <section className={TW.bandWhite} key="cl-activities">
          <div className={TW.container}>
            <Reveal variant="zoom">
              <div className={TW.frameCard}>
                <ImageSlot
                  slotId="campus-activities-top-photo"
                  label="Student Campus Activities Banner Photo"
                  aspectRatio="21 / 9"
                  minHeight={260}
                />
              </div>
            </Reveal>

            <Reveal variant="up" delay={80}>
              <div className={`${TW.sectionHead} mt-6`}>
                <h2 className={TW.sectionTitle}>Student Campus Life</h2>
                <p className={TW.sectionSubtitle}>Learning Extends Beyond Classrooms</p>
              </div>
            </Reveal>

            <div className={`${TW.grid2} mt-5`}>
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
        <section className={TW.bandWhite} key="cl-expo">
          <div className={TW.container}>
            <Reveal variant="zoom">
              <div className={TW.frameCard}>
                <ImageSlot
                  slotId="campus-expo-top-photo"
                  label="AAHWAN 2K26 Project Expo Banner Photo"
                  aspectRatio="21 / 9"
                  minHeight={260}
                />
              </div>
            </Reveal>

            <Reveal variant="up" delay={80}>
              <div className="mt-6">
                <h2 className={TW.sectionTitle}>Project Expo — AAHWAN 2K26 Event Gallery</h2>
                <p className={TW.sectionDesc}>
                  Annual showcase of working engineering prototypes, software products, and student
                  innovations.
                </p>
              </div>
            </Reveal>

            <div className={`${TW.grid3} mt-5`}>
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
        <section className={TW.bandWhite} key="cl-clubs">
          <div className={TW.container}>
            <Reveal variant="zoom">
              <div className={TW.frameCard}>
                <ImageSlot
                  slotId="campus-clubs-top-photo"
                  label="Clubs & Societies Feature Photo"
                  aspectRatio="21 / 9"
                  minHeight={260}
                />
              </div>
            </Reveal>

            <div className={`${TW.grid2Uneven} mt-6`}>
              <Reveal variant="left">
                <div className={TW.infoCard}>
                  <h2 className={TW.sectionTitle}>Student Clubs</h2>
                  <p className={TW.sectionSubtitle}>
                    Spaces to Explore Interests. Platforms to Build Identity.
                  </p>
                  <ul className={`${TW.bulletList} mt-4`}>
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
        <section className={TW.bandWhite} key="cl-nss">
          <div className={TW.container}>
            <Reveal variant="zoom">
              <div className={TW.frameCard}>
                <ImageSlot
                  slotId="campus-nss-top-photo"
                  label="NCC / NSS Service Banner Photo"
                  aspectRatio="21 / 9"
                  minHeight={260}
                />
              </div>
            </Reveal>

            <div className={`${TW.grid2Uneven} mt-6`}>
              <Reveal variant="left">
                <div>
                  <h2 className={TW.sectionTitle}>National Service Scheme (NSS)</h2>
                  <p className={TW.sectionSubtitle}>
                    Building Responsible Citizens Through Service and Participation
                  </p>

                  <div className={`${TW.pillTabs} mt-4`} role="tablist">
                    {CAMPUS_LIFE_DATA.nssYears.map((yr) => (
                      <button
                        key={yr}
                        type="button"
                        role="tab"
                        aria-selected={nssYear === yr}
                        className={nssYear === yr ? TW.pillTabActive : TW.pillTab}
                        onClick={() => setNssYear(yr)}
                      >
                        {yr}
                      </button>
                    ))}
                  </div>

                  <div className="mt-4">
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
        <section className={TW.bandWhite} key="cl-sports">
          <div className={TW.container}>
            <Reveal variant="zoom">
              <div className={TW.frameCard}>
                <ImageSlot
                  slotId="campus-sports-top-photo"
                  label="Campus Sports & Annual Events Banner Photo"
                  aspectRatio="21 / 9"
                  minHeight={260}
                />
              </div>
            </Reveal>

            <Reveal variant="up" delay={80}>
              <div className={`${TW.sectionHead} mt-6`}>
                <h2 className={TW.sectionTitle}>Sports &amp; Events</h2>
                <p className={TW.sectionSubtitle}>Student engagement beyond academics</p>
              </div>
            </Reveal>

            <div className={`${TW.grid3} mt-5`}>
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
