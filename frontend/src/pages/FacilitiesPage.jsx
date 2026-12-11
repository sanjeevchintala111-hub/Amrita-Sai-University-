import { useEffect, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import {
  BookOpen,
  Building2,
  Bus,
  CheckCircle2,
  Coffee,
  Dumbbell,
  FileCheck2,
  Home,
  Laptop,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  UtensilsCrossed,
  Wifi,
} from '../components/ColorIcons';
import PageHero from '../components/PageHero';
import ImageSlot from '../components/ImageSlot';
import DocumentSlot from '../components/DocumentSlot';
import Reveal from '../components/Reveal';
import { FACILITIES_DATA, FACILITIES_TABS } from '../data/pagesPart2';
import { TW } from '../utils/tw';

const FACILITY_HERO_IMAGES = {
  Overview: '/images/campus-hero-1.jpg',
  Library: '/images/dept/dept-obe-photo.jpg',
  Hostels: '/images/campus-hero-2.jpg',
  Transport: '/images/spotlight-2.jpg',
  'Sports & Gym': '/images/spotlight-4.jpg',
  'Wi-Fi / Internet': '/images/dept/dept-cse-iot.jpg',
  Cafeteria: '/images/campus-hero-3.jpg',
};

function normalizeFacilityTab(subTitle) {
  if (!subTitle) return 'Overview';
  return FACILITIES_TABS.includes(subTitle) ? subTitle : 'Overview';
}

export default function FacilitiesPage({ page, onBackHome }) {
  const [activeTab, setActiveTab] = useState(() => normalizeFacilityTab(page.subTitle));

  useEffect(() => {
    setActiveTab(normalizeFacilityTab(page.subTitle));
  }, [page.subTitle]);

  const heroImage = FACILITY_HERO_IMAGES[activeTab] || '/images/campus-hero-1.jpg';

  const navigateHash = (e, target) => {
    e.preventDefault();
    window.location.hash = target;
  };

  const heroTitle =
    activeTab === 'Overview'
      ? FACILITIES_DATA.overview.heading
      : activeTab === 'Library'
        ? FACILITIES_DATA.library.heading
        : activeTab === 'Hostels'
          ? FACILITIES_DATA.hostels.heading
          : activeTab === 'Transport'
            ? FACILITIES_DATA.transport.heading
            : activeTab === 'Sports & Gym'
              ? FACILITIES_DATA.sports.heading
              : activeTab === 'Wi-Fi / Internet'
                ? FACILITIES_DATA.wifi.heading
                : FACILITIES_DATA.cafeteria.heading;

  const heroSub =
    activeTab === 'Overview'
      ? FACILITIES_DATA.overview.subheading
      : activeTab === 'Library'
        ? FACILITIES_DATA.library.subheading
        : activeTab === 'Hostels'
          ? FACILITIES_DATA.hostels.subheading
          : activeTab === 'Transport'
            ? FACILITIES_DATA.transport.subheading
            : activeTab === 'Sports & Gym'
              ? FACILITIES_DATA.sports.subheading
              : activeTab === 'Wi-Fi / Internet'
                ? FACILITIES_DATA.wifi.subheading
                : FACILITIES_DATA.cafeteria.subheading;

  const managementCardClass =
    'h-full bg-white border border-sage-300 border-t-[3px] border-t-sage-700 rounded-2xl p-6 shadow-[0_8px_22px_rgba(43,56,45,0.05)] [&_h3]:m-0 [&_h3]:mb-2.5 [&_h3]:text-[18px] [&_h3]:font-bold [&_h3]:text-ink-900';
  const twoTablesClass = 'grid grid-cols-2 gap-[22px] max-[900px]:grid-cols-1';
  const tableNoteClass = 'm-0 text-[12.5px] text-sage-700 font-semibold';
  const feeCellClass = 'font-serif text-[26px] font-bold text-sage-700';

  return (
    <div className={TW.innerPage}>
      <PageHero
        eyebrow="CAMPUS INFRASTRUCTURE & FACILITIES"
        title={heroTitle}
        subtitle={heroSub}
        heroImage={heroImage}
        heroPosition="center 36%"
        onBackHome={onBackHome}
      />

      {/* ==================== 1. OVERVIEW ==================== */}
      {activeTab === 'Overview' && (
        <div key="fac-overview">
          <section className={TW.bandWhite}>
            <div className={TW.container}>
              <div className={TW.placeSplitRow}>
                <Reveal variant="left">
                  <div>
                    <span className={TW.pill}>
                      <Building2 size={13} />
                      <span>10.39-Acre Green Campus (CRDA)</span>
                    </span>
                    <h2 className={TW.heading}>Built for Learning. Designed for Experience.</h2>
                    <p className={TW.lead}>{FACILITIES_DATA.overview.description}</p>
                  </div>
                </Reveal>

                <Reveal variant="right" delay={100}>
                  <div className={TW.frameCard}>
                    <ImageSlot
                      slotId="facilities-campus-aerial"
                      label="Campus Infrastructure Overview Photo"
                      defaultSrc="/images/campus-hero-1.jpg"
                      aspectRatio="16 / 10"
                      minHeight={250}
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
                  <h2 className={TW.heading}>Explore Campus Facilities</h2>
                </div>
              </Reveal>

              <div className="grid grid-cols-3 gap-[18px] max-[900px]:grid-cols-1">
                {[
                  { title: 'Central Library', hash: 'facilities/library', icon: BookOpen, desc: '35,733 volumes, 5,025 titles, DELNET & digital journals.' },
                  { title: 'Student Hostels', hash: 'facilities/hostels', icon: Home, desc: 'Safe residential hostels for boys & girls with hygienic dining.' },
                  { title: 'Transport Facilities', hash: 'facilities/transport', icon: Bus, desc: 'Dedicated college bus routes across Vijayawada & Guntur.' },
                  { title: 'Sports & Gym', hash: 'facilities/sports-gym', icon: Dumbbell, desc: 'Outdoor playgrounds, indoor games & modern fitness gym.' },
                  { title: 'Wi-Fi / Internet', hash: 'facilities/wi-fi-internet', icon: Wifi, desc: '1000 Mbps campus-wide connectivity across blocks & labs.' },
                  { title: 'Cafeteria', hash: 'facilities/cafeteria', icon: Coffee, desc: 'Hygienic student canteen serving fresh meals & refreshments.' },
                ].map((fac, idx) => {
                  const Icon = fac.icon;
                  return (
                    <Reveal key={fac.title} variant="up" delay={idx * 55}>
                      <a
                        href={`#${fac.hash}`}
                        className={`${TW.actionCard} no-underline`}
                        onClick={(e) => navigateHash(e, fac.hash)}
                      >
                        <div>
                          <span className={`${TW.incentiveIcon} mb-3`} aria-hidden="true">
                            <Icon size={20} />
                          </span>
                          <h3>{fac.title}</h3>
                          <p>{fac.desc}</p>
                        </div>
                        <span className={TW.actionBtn}>
                          <span>Explore Facility</span>
                          <ArrowRight size={14} />
                        </span>
                      </a>
                    </Reveal>
                  );
                })}
              </div>
            </div>
          </section>
        </div>
      )}

      {/* ==================== 2. CENTRAL LIBRARY ==================== */}
      {activeTab === 'Library' && (
        <div key="fac-library">
          <section className={TW.bandWhite}>
            <div className={TW.container}>
              <Reveal variant="up">
                <div className={TW.sectionHeadBlock}>
                  <span className={TW.pill}>
                    <BookOpen size={13} />
                    <span>Knowledge Resource Centre</span>
                  </span>
                  <h2 className={TW.heading}>Print &amp; Digital Knowledge Ecosystem</h2>
                  <p className={TW.lead}>{FACILITIES_DATA.library.intro}</p>
                </div>
              </Reveal>

              <div className={`${twoTablesClass} mt-5`}>
                <Reveal variant="left">
                  <div className="flex flex-col gap-2.5">
                    <div className={TW.tableWrap}>
                      <table className={TW.dataTable}>
                        <thead>
                          <tr>
                            <th>Attribute</th>
                            <th>Details</th>
                          </tr>
                        </thead>
                        <tbody>
                          {FACILITIES_DATA.library.infrastructureRows.map((row) => (
                            <tr key={row.label}>
                              <td>{row.label}</td>
                              <td>
                                <strong>{row.value}</strong>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                    <p className={tableNoteClass}>{FACILITIES_DATA.library.infrastructureNote}</p>
                  </div>
                </Reveal>

                <Reveal variant="right" delay={100}>
                  <div className="flex flex-col gap-2.5">
                    <div className={TW.tableWrap}>
                      <table className={TW.dataTable}>
                        <thead>
                          <tr>
                            <th>Resource</th>
                            <th>Count</th>
                          </tr>
                        </thead>
                        <tbody>
                          {FACILITIES_DATA.library.resourceRows.map((row) => (
                            <tr key={row.label}>
                              <td>{row.label}</td>
                              <td>
                                <strong>{row.value}</strong>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                    <p className={tableNoteClass}>{FACILITIES_DATA.library.resourceNote}</p>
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
                    <Laptop size={13} />
                    <span>Automation &amp; E-Learning</span>
                  </span>
                  <h2 className={TW.heading}>Digital Library and Technology</h2>
                  <p className={TW.lead}>
                    The digital library expands access to learning beyond physical shelves through
                    dedicated systems and online e-resource portals.
                  </p>
                </div>
              </Reveal>

              <div className={TW.philosophyGrid}>
                {FACILITIES_DATA.library.digitalCards.map((card, idx) => (
                  <Reveal
                    key={card.title}
                    variant={idx % 2 === 0 ? 'left' : 'right'}
                    delay={idx * 65}
                  >
                    <article className={TW.stepCard}>
                      <h3>{card.title}</h3>
                      <p>{card.detail}</p>
                    </article>
                  </Reveal>
                ))}
              </div>
              <p className={`${tableNoteClass} text-center mt-[18px]`}>
                {FACILITIES_DATA.library.digitalNote}
              </p>
            </div>
          </section>

          <section className={TW.bandWhite}>
            <div className={TW.container}>
              <Reveal variant="up">
                <div className={TW.sectionHeadBlock}>
                  <h2 className={TW.heading}>Facilities and Layout</h2>
                  <p className={TW.lead}>
                    The library is organised to support both academic study and reference usage
                    seamlessly.
                  </p>
                </div>
              </Reveal>

              <div className="grid grid-cols-2 gap-x-6 gap-y-3 mt-4 max-[900px]:grid-cols-1">
                {FACILITIES_DATA.library.layoutBullets.map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-2.5 bg-sage-50 border border-sage-300 rounded-none px-4 py-3 text-[14px] font-semibold text-ink-900"
                  >
                    <CheckCircle2 size={16} className="text-sage-700 shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              <Reveal variant="zoom" delay={100}>
                <div className={`${TW.frameCard} mt-6`}>
                  <ImageSlot
                    slotId="facility-library"
                    label="Central Library Reading Hall & Book Stacks Photo"
                    defaultSrc="/images/dept/dept-obe-photo.jpg"
                    aspectRatio="21 / 9"
                    minHeight={280}
                  />
                </div>
              </Reveal>
            </div>
          </section>

          <section className={TW.bandPearl}>
            <div className={TW.container}>
              <div className={TW.twoActionGrid}>
                <Reveal variant="left">
                  <div className={managementCardClass}>
                    <h3>Library Management</h3>
                    <div className="w-[140px] my-3">
                      <ImageSlot
                        slotId="facility-librarian-portrait"
                        label="Librarian Portrait"
                        aspectRatio="3 / 4"
                        minHeight={150}
                        compact
                      />
                    </div>
                    <p className="m-0 mb-1.5 text-[14.5px] font-bold text-ink-900">
                      Central Library Leadership
                    </p>
                    <p className="m-0 text-[13.5px] leading-[1.6] text-ink-700">
                      Qualified library professionals coordinate cataloguing, reference assistance,
                      digital access, and smooth student reading services.
                    </p>
                  </div>
                </Reveal>

                <Reveal variant="right" delay={90}>
                  <div className={managementCardClass}>
                    <h3>Academic Support Initiatives</h3>
                    <ul className={`${TW.respList} mt-3`}>
                      {FACILITIES_DATA.library.supportInitiatives.map((pt) => (
                        <li key={pt}>
                          <CheckCircle2 size={16} />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              </div>
            </div>
          </section>

          <section className={TW.bandWhite}>
            <div className={TW.container}>
              <Reveal variant="zoom">
                <div className={TW.engagementBanner}>
                  <h3>The Central Learning Ecosystem</h3>
                  <p>
                    The Central Library supports learners, researchers, and faculty with organised
                    print collections, digital access, and quiet study spaces across every year of
                    study.
                  </p>
                  <div className="flex items-center justify-center flex-wrap gap-3 mt-[18px]">
                    <a
                      href="#apply"
                      className={TW.engagementBannerBtn}
                      onClick={(e) => navigateHash(e, 'apply')}
                    >
                      <span>Apply Now</span>
                      <ArrowRight size={14} />
                    </a>
                  </div>
                </div>
              </Reveal>
            </div>
          </section>
        </div>
      )}

      {/* ==================== 3. STUDENT HOSTELS ==================== */}
      {activeTab === 'Hostels' && (
        <div key="fac-hostels">
          <section className={TW.bandWhite}>
            <div className={TW.container}>
              <Reveal variant="up">
                <div className={TW.sectionHeadBlock}>
                  <span className={TW.pill}>
                    <Home size={13} />
                    <span>Campus Residences</span>
                  </span>
                  <h2 className={TW.heading}>Safe, Disciplined Residential Living</h2>
                  <p className={TW.lead}>{FACILITIES_DATA.hostels.intro}</p>
                </div>
              </Reveal>

              <div className={`${TW.placeSplitRow} mt-5`}>
                <Reveal variant="left">
                  <div className={TW.officerCard}>
                    <h3 className={TW.officerName}>Hostel Environment</h3>
                    <p className={TW.officerSummary}>{FACILITIES_DATA.hostels.environmentText}</p>
                  </div>
                </Reveal>

                <Reveal variant="right" delay={100}>
                  <div className={TW.frameCard}>
                    <ImageSlot
                      slotId="facility-hostel"
                      label="Student Hostel Block Building Photo"
                      defaultSrc="/images/campus-hero-2.jpg"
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
              <Reveal variant="up">
                <div className={TW.introCenter}>
                  <h2 className={TW.heading}>Hostel Facilities</h2>
                </div>
              </Reveal>

              <Reveal variant="zoom">
                <div className={`${TW.frameCard} mb-6`}>
                  <ImageSlot
                    slotId="facility-hostel-gallery"
                    label="Hostel Dining Hall, Rooms & Solar Water Gallery Photo"
                    defaultSrc="/images/campus-hero-3.jpg"
                    aspectRatio="21 / 9"
                    minHeight={240}
                  />
                </div>
              </Reveal>

              <div className="grid grid-cols-4 gap-4 max-[900px]:grid-cols-1">
                {FACILITIES_DATA.hostels.amenities.map((item, idx) => (
                  <Reveal key={item.title} variant="up" delay={Math.min(idx * 30, 180)}>
                    <div className="h-full bg-white border border-sage-300 border-l-4 border-l-sage-700 rounded-xl p-4 shadow-[0_6px_16px_rgba(43,56,45,0.04)]">
                      <h4 className="m-0 mb-1.5 text-[14.5px] font-bold text-ink-900">
                        {item.title}
                      </h4>
                      <p className="m-0 text-[12.8px] leading-[1.5] text-ink-700">{item.detail}</p>
                    </div>
                  </Reveal>
                ))}
              </div>

              <div className="flex justify-center mt-[22px]">
                <DocumentSlot compact title="Download / Upload Hostel Food Menu (PDF)" accept=".pdf" />
              </div>
            </div>
          </section>

          <section className={TW.bandWhite}>
            <div className={TW.container}>
              <div className={TW.twoActionGrid}>
                <Reveal variant="left">
                  <div className={managementCardClass}>
                    <h3>Hostel Timings and Regulations</h3>
                    <ul className={`${TW.respList} mt-3`}>
                      {FACILITIES_DATA.hostels.timingsRules.map((pt) => (
                        <li key={pt}>
                          <CheckCircle2 size={16} />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>

                <Reveal variant="right" delay={90}>
                  <div className={managementCardClass}>
                    <h3>Hostel Admission Process</h3>
                    <ul className={`${TW.respList} mt-3`}>
                      {FACILITIES_DATA.hostels.admissionProcess.map((pt) => (
                        <li key={pt}>
                          <CheckCircle2 size={16} />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              </div>

              <div className={`${twoTablesClass} mt-6`}>
                <Reveal variant="left">
                  <div className={TW.tableWrap}>
                    <table className={TW.dataTable}>
                      <thead>
                        <tr>
                          <th colSpan="2">Hostel Fee Structure</th>
                        </tr>
                        <tr>
                          <th>Room Type</th>
                          <th>Fee (INR)</th>
                        </tr>
                      </thead>
                      <tbody>
                        {FACILITIES_DATA.hostels.feeRows.map((row) => (
                          <tr key={row.room}>
                            <td>{row.room}</td>
                            <td>
                              <strong className={feeCellClass}>{row.fee}</strong>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </Reveal>

                <Reveal variant="right" delay={90}>
                  <div className={TW.tableWrap}>
                    <table className={TW.dataTable}>
                      <thead>
                        <tr>
                          <th colSpan="2">Polytechnic Students</th>
                        </tr>
                        <tr>
                          <th>Room Type</th>
                          <th>Fee (INR)</th>
                        </tr>
                      </thead>
                      <tbody>
                        {FACILITIES_DATA.hostels.polytechnicFeeRows.map((row) => (
                          <tr key={row.room}>
                            <td>{row.room}</td>
                            <td>
                              <strong className={feeCellClass}>{row.fee}</strong>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </Reveal>
              </div>
            </div>
          </section>

          <section className={TW.bandPearl}>
            <div className={TW.container}>
              <Reveal variant="up">
                <div className={TW.sectionHeadBlock}>
                  <h2 className={TW.heading}>Hostel Administration</h2>
                </div>
              </Reveal>

              <div className={TW.twoActionGrid}>
                {FACILITIES_DATA.hostels.adminCards.map((card, idx) => (
                  <Reveal key={card.title} variant={idx === 0 ? 'left' : 'right'}>
                    <div className={TW.officerCard}>
                      <span className={TW.pill}>
                        <ShieldCheck size={13} />
                        <span>{card.title}</span>
                      </span>
                      <div className={`${TW.officerMeta} mt-3`}>
                        <div className={TW.metaItem}>
                          <MapPin size={15} />
                          <div>
                            <strong>Address</strong>
                            <span>{card.address}</span>
                          </div>
                        </div>
                        <div className={TW.metaItem}>
                          <Phone size={15} />
                          <div>
                            <strong>Contact</strong>
                            <span>{card.phone}</span>
                          </div>
                        </div>
                        <div className={TW.metaItem}>
                          <Mail size={15} />
                          <div>
                            <strong>Email</strong>
                            <span>{card.email}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </Reveal>
                ))}
              </div>

              <div className="mt-6">
                <Reveal variant="up">
                  <h3 className={TW.subheading}>Hostel Committee</h3>
                  <div className="grid grid-cols-5 gap-3.5 mt-3 max-[900px]:grid-cols-1">
                    {FACILITIES_DATA.hostels.committeeRoles.map((role) => (
                      <div
                        key={role}
                        className="h-full bg-white border border-sage-300 border-t-[3px] border-t-sage-700 rounded-xl px-3.5 py-[18px] text-center flex flex-col justify-center gap-[5px] shadow-[0_6px_16px_rgba(43,56,45,0.04)]"
                      >
                        <strong className="text-[15px] font-extrabold text-ink-900">{role}</strong>
                      </div>
                    ))}
                  </div>
                </Reveal>
              </div>
            </div>
          </section>

          <section className={TW.bandWhite}>
            <div className={TW.container}>
              <Reveal variant="zoom">
                <div className={TW.engagementBanner}>
                  <h3>A Structured Residential Experience</h3>
                  <p>
                    The hostel infrastructure at Amrita Sai is designed to support focused learning,
                    personal responsibility, and safe campus living.
                  </p>
                  <div className="flex items-center justify-center flex-wrap gap-3 mt-[18px]">
                    <a
                      href="#apply"
                      className={TW.engagementBannerBtn}
                      onClick={(e) => navigateHash(e, 'apply')}
                    >
                      <span>Apply Now</span>
                      <ArrowRight size={14} />
                    </a>
                  </div>
                </div>
              </Reveal>
            </div>
          </section>
        </div>
      )}

      {/* ==================== 4. TRANSPORT FACILITIES ==================== */}
      {activeTab === 'Transport' && (
        <div key="fac-transport">
          <section className={TW.bandWhite}>
            <div className={TW.container}>
              <Reveal variant="up">
                <div className={TW.sectionHeadBlock}>
                  <span className={TW.pill}>
                    <Bus size={13} />
                    <span>Campus Fleet</span>
                  </span>
                  <h2 className={TW.heading}>Safe &amp; Reliable Daily Commute</h2>
                  <p className={TW.lead}>{FACILITIES_DATA.transport.intro}</p>
                </div>
              </Reveal>
            </div>
          </section>

          <section className={TW.bandPearl}>
            <div className={TW.container}>
              <Reveal variant="up">
                <div className={TW.sectionHeadBlock}>
                  <h2 className={TW.heading}>Transport Services</h2>
                </div>
              </Reveal>

              <div className={TW.philosophyGrid}>
                {FACILITIES_DATA.transport.serviceHighlights.map((text, idx) => (
                  <Reveal
                    key={text}
                    variant={idx % 2 === 0 ? 'left' : 'right'}
                    delay={idx * 65}
                  >
                    <article className={TW.placeStepCard}>
                      <span className={TW.placeStepNum}>{idx + 1}</span>
                      <p>{text}</p>
                    </article>
                  </Reveal>
                ))}
              </div>

              <Reveal variant="zoom" delay={100}>
                <div className={`${TW.frameCard} mt-6`}>
                  <ImageSlot
                    slotId="facility-transport"
                    label="Amrita Sai Campus Bus Fleet Photo"
                    defaultSrc="/images/spotlight-2.jpg"
                    aspectRatio="21 / 9"
                    minHeight={260}
                  />
                </div>
              </Reveal>

              <div className="flex justify-center mt-[22px]">
                <DocumentSlot compact title="Show / Upload Bus Routes (PDF)" accept=".pdf" />
              </div>
            </div>
          </section>

          <section className={TW.bandWhite}>
            <div className={TW.container}>
              <Reveal variant="up">
                <div className={TW.sectionHeadBlock}>
                  <h2 className={TW.heading}>Transport Fee Details</h2>
                </div>
              </Reveal>

              <div className={TW.nextGrid}>
                {FACILITIES_DATA.transport.feeCards.map((fc, idx) => (
                  <Reveal key={fc.title} variant="up" delay={idx * 70}>
                    <article className={TW.stepCard}>
                      <h3>{fc.title}</h3>
                      <p>{fc.detail}</p>
                    </article>
                  </Reveal>
                ))}
              </div>

              <Reveal variant="up" delay={120}>
                <div className={`${TW.tableWrap} mt-6`}>
                  <table className={TW.dataTable}>
                    <thead>
                      <tr>
                        <th colSpan="4">Transport Administration</th>
                      </tr>
                      <tr>
                        <th>S.No</th>
                        <th>Office / Role</th>
                        <th>Responsibility</th>
                        <th>Contact No</th>
                      </tr>
                    </thead>
                    <tbody>
                      {FACILITIES_DATA.transport.adminRows.map((row) => (
                        <tr key={row.slNo}>
                          <td>{row.slNo}</td>
                          <td>
                            <strong>{row.name}</strong>
                          </td>
                          <td>{row.role}</td>
                          <td>{row.phone}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </Reveal>
            </div>
          </section>

          <section className={TW.bandPearl}>
            <div className={TW.container}>
              <Reveal variant="zoom">
                <div className={TW.engagementBanner}>
                  <h3>Queries and Support</h3>
                  <p>
                    Students seeking transport-related route and boarding information may contact the
                    administration office during working hours.
                  </p>
                  <div className="flex items-center justify-center flex-wrap gap-3 mt-[18px]">
                    <a
                      href="#apply"
                      className={TW.engagementBannerBtn}
                      onClick={(e) => navigateHash(e, 'apply')}
                    >
                      <span>Apply Now</span>
                      <ArrowRight size={14} />
                    </a>
                  </div>
                </div>
              </Reveal>
            </div>
          </section>
        </div>
      )}

      {/* ==================== 5. SPORTS & GYM ==================== */}
      {activeTab === 'Sports & Gym' && (
        <div key="fac-sports">
          <section className={TW.bandWhite}>
            <div className={TW.container}>
              <Reveal variant="up">
                <div className={TW.sectionHeadBlock}>
                  <span className={TW.pill}>
                    <Dumbbell size={13} />
                    <span>Athletics &amp; Conditioning</span>
                  </span>
                  <h2 className={TW.heading}>Physical Fitness &amp; Co-Curricular Spirit</h2>
                  <p className={TW.lead}>{FACILITIES_DATA.sports.intro}</p>
                </div>
              </Reveal>
            </div>
          </section>

          <section className={TW.bandPearl}>
            <div className={TW.container}>
              <Reveal variant="up">
                <div className={TW.sectionHeadBlock}>
                  <h2 className={TW.heading}>Sports Facilities</h2>
                </div>
              </Reveal>

              <div className={TW.twoActionGrid}>
                <Reveal variant="left">
                  <div className={managementCardClass}>
                    <h3>Outdoor Sports</h3>
                    <ul className={`${TW.respList} mt-3`}>
                      {FACILITIES_DATA.sports.outdoorSports.map((pt) => (
                        <li key={pt}>
                          <CheckCircle2 size={16} />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>

                <Reveal variant="right" delay={90}>
                  <div className={managementCardClass}>
                    <h3>Indoor Sports</h3>
                    <ul className={`${TW.respList} mt-3`}>
                      {FACILITIES_DATA.sports.indoorSports.map((pt) => (
                        <li key={pt}>
                          <CheckCircle2 size={16} />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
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
                    <Dumbbell size={13} />
                    <span>Fitness and Conditioning Support</span>
                  </span>
                  <h2 className={TW.heading}>Gymnasium</h2>
                </div>
              </Reveal>

              <div className={TW.nextGrid}>
                {FACILITIES_DATA.sports.gymCards.map((gc, idx) => (
                  <Reveal key={gc.title} variant="up" delay={idx * 70}>
                    <article className={TW.stepCard}>
                      <h3>{gc.title}</h3>
                      <p>{gc.detail}</p>
                    </article>
                  </Reveal>
                ))}
              </div>

              <Reveal variant="zoom" delay={100}>
                <div className={`${TW.frameCard} mt-6`}>
                  <ImageSlot
                    slotId="facility-sports"
                    label="Campus Gymnasium & Fitness Centre Photo"
                    defaultSrc="/images/spotlight-4.jpg"
                    aspectRatio="21 / 9"
                    minHeight={280}
                  />
                </div>
              </Reveal>
            </div>
          </section>

          <section className={TW.bandPearl}>
            <div className={TW.container}>
              <Reveal variant="up">
                <div className={TW.placeSplitRow}>
                  <div className={TW.officerCard}>
                    <span className={TW.pill}>
                      <CheckCircle2 size={13} />
                      <span>Tournaments &amp; Athletics</span>
                    </span>
                    <h3 className={TW.officerName}>Sports Events &amp; Participation</h3>
                    <ul className={`${TW.respList} mt-3`}>
                      {FACILITIES_DATA.sports.eventsBullets.map((pt) => (
                        <li key={pt}>
                          <CheckCircle2 size={16} />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className={TW.frameCard}>
                    <ImageSlot
                      slotId="facility-sports-team"
                      label="Student Sports Team & Tournament Photo"
                      defaultSrc="/images/campus-hero-5.jpg"
                      aspectRatio="16 / 10"
                      minHeight={240}
                    />
                  </div>
                </div>
              </Reveal>
            </div>
          </section>

          <section className={TW.bandWhite}>
            <div className={TW.container}>
              <Reveal variant="zoom">
                <div className={TW.engagementBanner}>
                  <h3>Encouraging Balance Through Activity</h3>
                  <p>
                    Sports and fitness amenities support consistency, teamwork, and physical
                    well-being within a supportive academic environment.
                  </p>
                  <div className="flex items-center justify-center flex-wrap gap-3 mt-[18px]">
                    <a
                      href="#apply"
                      className={TW.engagementBannerBtn}
                      onClick={(e) => navigateHash(e, 'apply')}
                    >
                      <span>Apply Now</span>
                      <ArrowRight size={14} />
                    </a>
                  </div>
                </div>
              </Reveal>
            </div>
          </section>
        </div>
      )}

      {/* ==================== 6. WI-FI / INTERNET ==================== */}
      {activeTab === 'Wi-Fi / Internet' && (
        <div key="fac-wifi">
          <section className={TW.bandWhite}>
            <div className={TW.container}>
              <div className={TW.placeSplitRow}>
                <Reveal variant="left">
                  <div>
                    <span className={TW.pill}>
                      <Wifi size={13} />
                      <span>Campus Digital Backbone</span>
                    </span>
                    <h2 className={TW.heading}>High-Speed Campus Connectivity</h2>
                    <p className={TW.lead}>{FACILITIES_DATA.wifi.intro}</p>
                  </div>
                </Reveal>

                <Reveal variant="right" delay={100}>
                  <div className={TW.frameCard}>
                    <ImageSlot
                      slotId="facility-wifi"
                      label="Network Operations & High-Speed Lab Photo"
                      defaultSrc="/images/dept/dept-cse-iot.jpg"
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
              <Reveal variant="up">
                <div className={TW.introCenter}>
                  <h2 className={TW.heading}>Campus Connectivity</h2>
                </div>
              </Reveal>

              <div className={TW.nextGrid}>
                {FACILITIES_DATA.wifi.connectivityCards.map((card, idx) => (
                  <Reveal key={card.title} variant="up" delay={idx * 65}>
                    <article className={TW.stepCard}>
                      <h3>{card.title}</h3>
                      <p>{card.detail}</p>
                    </article>
                  </Reveal>
                ))}
              </div>

              <Reveal variant="zoom" delay={110}>
                <div className={`${TW.engagementBanner} mt-6`}>
                  <h3>Bandwidth &amp; Infrastructure</h3>
                  <div className="grid grid-cols-3 gap-4 mt-4 max-[900px]:grid-cols-1">
                    {FACILITIES_DATA.wifi.bandwidthStats.map((st) => (
                      <div
                        key={st.value}
                        className="bg-white/12 border border-sage-100/30 rounded-xl px-3.5 py-[18px] flex flex-col gap-1.5"
                      >
                        <strong className="text-[20px] font-extrabold text-white">
                          {st.value}
                        </strong>
                        <span className="text-[13px] text-sage-50 leading-[1.45]">{st.label}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </Reveal>
            </div>
          </section>

          <section className={TW.bandWhite}>
            <div className={TW.container}>
              <Reveal variant="up">
                <div className={TW.introCenter}>
                  <h2 className={TW.heading}>Academic Use</h2>
                </div>
              </Reveal>

              <div className={TW.nextGrid}>
                {FACILITIES_DATA.wifi.academicUseCards.map((card, idx) => (
                  <Reveal key={card.title} variant="up" delay={idx * 65}>
                    <article className={TW.stepCard}>
                      <h3>{card.title}</h3>
                      <p>{card.detail}</p>
                    </article>
                  </Reveal>
                ))}
              </div>
            </div>
          </section>
        </div>
      )}

      {/* ==================== 7. CAFETERIA ==================== */}
      {activeTab === 'Cafeteria' && (
        <div key="fac-cafeteria">
          {/* Image + Text showcase above PDF Upload Section */}
          <section className={TW.bandWhite}>
            <div className={TW.container}>
              <Reveal variant="up">
                <div className={TW.sectionHeadBlock}>
                  <span className={TW.pill}>
                    <UtensilsCrossed size={13} />
                    <span>Campus Dining &amp; Refreshments</span>
                  </span>
                  <h2 className={TW.heading}>Hygienic Dining &amp; Student Canteen</h2>
                  <p className={TW.lead}>{FACILITIES_DATA.cafeteria.intro}</p>
                </div>
              </Reveal>

              <div className={`${TW.grid3} mt-5`}>
                <Reveal variant="left">
                  <div className={TW.frameCard}>
                    <ImageSlot
                      slotId="cafeteria-photo-1"
                      label="Campus Cafeteria Seating Area"
                      defaultSrc="/images/campus-hero-3.jpg"
                      aspectRatio="4 / 3"
                      minHeight={210}
                    />
                  </div>
                </Reveal>
                <Reveal variant="up" delay={75}>
                  <div className={TW.frameCard}>
                    <ImageSlot
                      slotId="cafeteria-photo-2"
                      label="Cafeteria Dining & Counters Photo"
                      defaultSrc="/images/spotlight-3.jpg"
                      aspectRatio="4 / 3"
                      minHeight={210}
                    />
                  </div>
                </Reveal>
                <Reveal variant="right" delay={140}>
                  <div className={TW.frameCard}>
                    <ImageSlot
                      slotId="cafeteria-photo-3"
                      label="Canteen Refreshment Zone Photo"
                      defaultSrc="/images/campus-hero-2.jpg"
                      aspectRatio="4 / 3"
                      minHeight={210}
                    />
                  </div>
                </Reveal>
              </div>
            </div>
          </section>

          <section className={TW.bandPearl}>
            <div className={TW.container}>
              <Reveal variant="up">
                <div className={TW.sectionHeadBlock}>
                  <span className={TW.pill}>
                    <FileCheck2 size={13} />
                    <span>Canteen Documentation</span>
                  </span>
                  <h2 className={TW.heading}>Cafeteria Menu &amp; Hygiene Standards PDF</h2>
                </div>
              </Reveal>

              <Reveal variant="zoom" delay={90}>
                <DocumentSlot
                  large
                  title="canteenpdf.pdf"
                  subtitle="Upload or preview Cafeteria Hygiene Standards & Menu Schedule PDF"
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
