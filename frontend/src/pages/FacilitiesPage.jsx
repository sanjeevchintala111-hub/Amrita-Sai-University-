import { useEffect, useState } from 'react';
import {
  ArrowRight,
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
} from 'lucide-react';
import PageHero from '../components/PageHero';
import ImageSlot from '../components/ImageSlot';
import DocumentSlot from '../components/DocumentSlot';
import Reveal from '../components/Reveal';
import { FACILITIES_DATA, FACILITIES_TABS } from '../data/pagesPart2';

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

  return (
    <div className="inner-page acad-page adm-page fac-page" data-accent="sage">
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
          <section className="acad-band acad-band--white">
            <div className="container">
              <div className="place-split-row">
                <Reveal variant="left">
                  <div>
                    <span className="acad-pill">
                      <Building2 size={13} />
                      <span>10.39-Acre Green Campus (CRDA)</span>
                    </span>
                    <h2 className="acad-heading">Built for Learning. Designed for Experience.</h2>
                    <p className="acad-lead">{FACILITIES_DATA.overview.description}</p>
                  </div>
                </Reveal>

                <Reveal variant="right" delay={100}>
                  <div className="acad-frame-card">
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

          <section className="acad-band acad-band--pearl">
            <div className="container">
              <Reveal variant="up">
                <div className="place-intro-center">
                  <h2 className="acad-heading">Explore Campus Facilities</h2>
                </div>
              </Reveal>

              <div className="place-areas-grid">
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
                        className="adm-action-card fac-overview-card"
                        onClick={(e) => navigateHash(e, fac.hash)}
                      >
                        <div>
                          <span className="adm-incentive-icon mb-12" aria-hidden="true">
                            <Icon size={20} />
                          </span>
                          <h3>{fac.title}</h3>
                          <p>{fac.desc}</p>
                        </div>
                        <span className="adm-action-btn">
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
          <section className="acad-band acad-band--white">
            <div className="container">
              <Reveal variant="up">
                <div className="adm-intro-banner">
                  <span className="acad-pill">
                    <BookOpen size={13} />
                    <span>Knowledge Resource Centre</span>
                  </span>
                  <h2 className="acad-heading">Print &amp; Digital Knowledge Ecosystem</h2>
                  <p className="acad-lead">{FACILITIES_DATA.library.intro}</p>
                </div>
              </Reveal>

              <div className="fac-two-tables mt-20">
                <Reveal variant="left">
                  <div className="fac-table-card">
                    <div className="table-wrap">
                      <table className="data-table">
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
                    <p className="fac-table-note">{FACILITIES_DATA.library.infrastructureNote}</p>
                  </div>
                </Reveal>

                <Reveal variant="right" delay={100}>
                  <div className="fac-table-card">
                    <div className="table-wrap">
                      <table className="data-table">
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
                    <p className="fac-table-note">{FACILITIES_DATA.library.resourceNote}</p>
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
                    <Laptop size={13} />
                    <span>Automation &amp; E-Learning</span>
                  </span>
                  <h2 className="acad-heading">Digital Library and Technology</h2>
                  <p className="acad-lead">
                    The digital library expands access to learning beyond physical shelves through
                    dedicated systems and online e-resource portals.
                  </p>
                </div>
              </Reveal>

              <div className="place-philosophy-grid">
                {FACILITIES_DATA.library.digitalCards.map((card, idx) => (
                  <Reveal
                    key={card.title}
                    variant={idx % 2 === 0 ? 'left' : 'right'}
                    delay={idx * 65}
                  >
                    <article className="adm-step-card">
                      <h3>{card.title}</h3>
                      <p>{card.detail}</p>
                    </article>
                  </Reveal>
                ))}
              </div>
              <p className="fac-center-note">{FACILITIES_DATA.library.digitalNote}</p>
            </div>
          </section>

          <section className="acad-band acad-band--white">
            <div className="container">
              <Reveal variant="up">
                <div className="adm-section-head">
                  <h2 className="acad-heading">Facilities and Layout</h2>
                  <p className="acad-lead">
                    The library is organised to support both academic study and reference usage
                    seamlessly.
                  </p>
                </div>
              </Reveal>

              <div className="fac-bullets-2col">
                {FACILITIES_DATA.library.layoutBullets.map((item) => (
                  <div key={item} className="fac-bullet-item">
                    <CheckCircle2 size={16} />
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              <Reveal variant="zoom" delay={100}>
                <div className="acad-frame-card mt-24">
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

          <section className="acad-band acad-band--pearl">
            <div className="container">
              <div className="adm-two-action-grid">
                <Reveal variant="left">
                  <div className="fac-management-card">
                    <h3>Library Management</h3>
                    <div className="fac-librarian-slot">
                      <ImageSlot
                        slotId="facility-librarian-portrait"
                        label="Librarian Portrait"
                        aspectRatio="3 / 4"
                        minHeight={150}
                        compact
                      />
                    </div>
                    <p className="fac-librarian-name">Central Library Leadership</p>
                    <p className="fac-librarian-desc">
                      Qualified library professionals coordinate cataloguing, reference assistance,
                      digital access, and smooth student reading services.
                    </p>
                  </div>
                </Reveal>

                <Reveal variant="right" delay={90}>
                  <div className="fac-management-card">
                    <h3>Academic Support Initiatives</h3>
                    <ul className="place-resp-list mt-12">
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

          <section className="acad-band acad-band--white">
            <div className="container">
              <Reveal variant="zoom">
                <div className="place-engagement-banner">
                  <h3>The Central Learning Ecosystem</h3>
                  <p>
                    The Central Library supports learners, researchers, and faculty with organised
                    print collections, digital access, and quiet study spaces across every year of
                    study.
                  </p>
                  <div className="place-banner-actions">
                    <a
                      href="#apply"
                      className="adm-action-btn"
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
          <section className="acad-band acad-band--white">
            <div className="container">
              <Reveal variant="up">
                <div className="adm-intro-banner">
                  <span className="acad-pill">
                    <Home size={13} />
                    <span>Campus Residences</span>
                  </span>
                  <h2 className="acad-heading">Safe, Disciplined Residential Living</h2>
                  <p className="acad-lead">{FACILITIES_DATA.hostels.intro}</p>
                </div>
              </Reveal>

              <div className="place-split-row mt-20">
                <Reveal variant="left">
                  <div className="exam-officer-card">
                    <h3 className="exam-officer-card__name">Hostel Environment</h3>
                    <p className="exam-officer-card__summary">
                      {FACILITIES_DATA.hostels.environmentText}
                    </p>
                  </div>
                </Reveal>

                <Reveal variant="right" delay={100}>
                  <div className="acad-frame-card">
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

          <section className="acad-band acad-band--pearl">
            <div className="container">
              <Reveal variant="up">
                <div className="place-intro-center">
                  <h2 className="acad-heading">Hostel Facilities</h2>
                </div>
              </Reveal>

              <Reveal variant="zoom">
                <div className="acad-frame-card mb-24">
                  <ImageSlot
                    slotId="facility-hostel-gallery"
                    label="Hostel Dining Hall, Rooms & Solar Water Gallery Photo"
                    defaultSrc="/images/campus-hero-3.jpg"
                    aspectRatio="21 / 9"
                    minHeight={240}
                  />
                </div>
              </Reveal>

              <div className="fac-amenity-grid">
                {FACILITIES_DATA.hostels.amenities.map((item, idx) => (
                  <Reveal key={item.title} variant="up" delay={Math.min(idx * 30, 180)}>
                    <div className="fac-amenity-card">
                      <h4>{item.title}</h4>
                      <p>{item.detail}</p>
                    </div>
                  </Reveal>
                ))}
              </div>

              <div className="place-center-doc">
                <DocumentSlot compact title="Download / Upload Hostel Food Menu (PDF)" accept=".pdf" />
              </div>
            </div>
          </section>

          <section className="acad-band acad-band--white">
            <div className="container">
              <div className="adm-two-action-grid">
                <Reveal variant="left">
                  <div className="fac-management-card">
                    <h3>Hostel Timings and Regulations</h3>
                    <ul className="place-resp-list mt-12">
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
                  <div className="fac-management-card">
                    <h3>Hostel Admission Process</h3>
                    <ul className="place-resp-list mt-12">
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

              <div className="fac-two-tables mt-24">
                <Reveal variant="left">
                  <div className="table-wrap">
                    <table className="data-table">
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
                              <strong className="fee-amount">{row.fee}</strong>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </Reveal>

                <Reveal variant="right" delay={90}>
                  <div className="table-wrap">
                    <table className="data-table">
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
                              <strong className="fee-amount">{row.fee}</strong>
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

          <section className="acad-band acad-band--pearl">
            <div className="container">
              <Reveal variant="up">
                <div className="adm-section-head">
                  <h2 className="acad-heading">Hostel Administration</h2>
                </div>
              </Reveal>

              <div className="adm-two-action-grid">
                {FACILITIES_DATA.hostels.adminCards.map((card, idx) => (
                  <Reveal key={card.title} variant={idx === 0 ? 'left' : 'right'}>
                    <div className="exam-officer-card">
                      <span className="acad-pill">
                        <ShieldCheck size={13} />
                        <span>{card.title}</span>
                      </span>
                      <div className="exam-officer-meta mt-12">
                        <div className="exam-meta-item">
                          <MapPin size={15} />
                          <div>
                            <strong>Address</strong>
                            <span>{card.address}</span>
                          </div>
                        </div>
                        <div className="exam-meta-item">
                          <Phone size={15} />
                          <div>
                            <strong>Contact</strong>
                            <span>{card.phone}</span>
                          </div>
                        </div>
                        <div className="exam-meta-item">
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

              <div className="mt-24">
                <Reveal variant="up">
                  <h3 className="acad-subheading">Hostel Committee</h3>
                  <div className="fac-committee-row mt-12">
                    {FACILITIES_DATA.hostels.committeeRoles.map((role) => (
                      <div key={role} className="place-partner-tile">
                        <strong>{role}</strong>
                      </div>
                    ))}
                  </div>
                </Reveal>
              </div>
            </div>
          </section>

          <section className="acad-band acad-band--white">
            <div className="container">
              <Reveal variant="zoom">
                <div className="place-engagement-banner">
                  <h3>A Structured Residential Experience</h3>
                  <p>
                    The hostel infrastructure at Amrita Sai is designed to support focused learning,
                    personal responsibility, and safe campus living.
                  </p>
                  <div className="place-banner-actions">
                    <a
                      href="#apply"
                      className="adm-action-btn"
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
          <section className="acad-band acad-band--white">
            <div className="container">
              <Reveal variant="up">
                <div className="adm-intro-banner">
                  <span className="acad-pill">
                    <Bus size={13} />
                    <span>Campus Fleet</span>
                  </span>
                  <h2 className="acad-heading">Safe &amp; Reliable Daily Commute</h2>
                  <p className="acad-lead">{FACILITIES_DATA.transport.intro}</p>
                </div>
              </Reveal>
            </div>
          </section>

          <section className="acad-band acad-band--pearl">
            <div className="container">
              <Reveal variant="up">
                <div className="adm-section-head">
                  <h2 className="acad-heading">Transport Services</h2>
                </div>
              </Reveal>

              <div className="place-philosophy-grid">
                {FACILITIES_DATA.transport.serviceHighlights.map((text, idx) => (
                  <Reveal
                    key={text}
                    variant={idx % 2 === 0 ? 'left' : 'right'}
                    delay={idx * 65}
                  >
                    <article className="place-step-card">
                      <span className="place-step-num">{idx + 1}</span>
                      <p>{text}</p>
                    </article>
                  </Reveal>
                ))}
              </div>

              <Reveal variant="zoom" delay={100}>
                <div className="acad-frame-card mt-24">
                  <ImageSlot
                    slotId="facility-transport"
                    label="Amrita Sai Campus Bus Fleet Photo"
                    defaultSrc="/images/spotlight-2.jpg"
                    aspectRatio="21 / 9"
                    minHeight={260}
                  />
                </div>
              </Reveal>

              <div className="place-center-doc">
                <DocumentSlot compact title="Show / Upload Bus Routes (PDF)" accept=".pdf" />
              </div>
            </div>
          </section>

          <section className="acad-band acad-band--white">
            <div className="container">
              <Reveal variant="up">
                <div className="adm-section-head">
                  <h2 className="acad-heading">Transport Fee Details</h2>
                </div>
              </Reveal>

              <div className="adm-next-grid">
                {FACILITIES_DATA.transport.feeCards.map((fc, idx) => (
                  <Reveal key={fc.title} variant="up" delay={idx * 70}>
                    <article className="adm-step-card">
                      <h3>{fc.title}</h3>
                      <p>{fc.detail}</p>
                    </article>
                  </Reveal>
                ))}
              </div>

              <Reveal variant="up" delay={120}>
                <div className="table-wrap mt-24">
                  <table className="data-table">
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

          <section className="acad-band acad-band--pearl">
            <div className="container">
              <Reveal variant="zoom">
                <div className="place-engagement-banner">
                  <h3>Queries and Support</h3>
                  <p>
                    Students seeking transport-related route and boarding information may contact the
                    administration office during working hours.
                  </p>
                  <div className="place-banner-actions">
                    <a
                      href="#apply"
                      className="adm-action-btn"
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
          <section className="acad-band acad-band--white">
            <div className="container">
              <Reveal variant="up">
                <div className="adm-intro-banner">
                  <span className="acad-pill">
                    <Dumbbell size={13} />
                    <span>Athletics &amp; Conditioning</span>
                  </span>
                  <h2 className="acad-heading">Physical Fitness &amp; Co-Curricular Spirit</h2>
                  <p className="acad-lead">{FACILITIES_DATA.sports.intro}</p>
                </div>
              </Reveal>
            </div>
          </section>

          <section className="acad-band acad-band--pearl">
            <div className="container">
              <Reveal variant="up">
                <div className="adm-section-head">
                  <h2 className="acad-heading">Sports Facilities</h2>
                </div>
              </Reveal>

              <div className="adm-two-action-grid">
                <Reveal variant="left">
                  <div className="fac-management-card">
                    <h3>Outdoor Sports</h3>
                    <ul className="place-resp-list mt-12">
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
                  <div className="fac-management-card">
                    <h3>Indoor Sports</h3>
                    <ul className="place-resp-list mt-12">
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

          <section className="acad-band acad-band--white">
            <div className="container">
              <Reveal variant="up">
                <div className="place-intro-center">
                  <span className="acad-pill">
                    <Dumbbell size={13} />
                    <span>Fitness and Conditioning Support</span>
                  </span>
                  <h2 className="acad-heading">Gymnasium</h2>
                </div>
              </Reveal>

              <div className="adm-next-grid">
                {FACILITIES_DATA.sports.gymCards.map((gc, idx) => (
                  <Reveal key={gc.title} variant="up" delay={idx * 70}>
                    <article className="adm-step-card">
                      <h3>{gc.title}</h3>
                      <p>{gc.detail}</p>
                    </article>
                  </Reveal>
                ))}
              </div>

              <Reveal variant="zoom" delay={100}>
                <div className="acad-frame-card mt-24">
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

          <section className="acad-band acad-band--pearl">
            <div className="container">
              <Reveal variant="up">
                <div className="place-split-row">
                  <div className="exam-officer-card">
                    <span className="acad-pill">
                      <CheckCircle2 size={13} />
                      <span>Tournaments &amp; Athletics</span>
                    </span>
                    <h3 className="exam-officer-card__name">Sports Events &amp; Participation</h3>
                    <ul className="place-resp-list mt-12">
                      {FACILITIES_DATA.sports.eventsBullets.map((pt) => (
                        <li key={pt}>
                          <CheckCircle2 size={16} />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="acad-frame-card">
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

          <section className="acad-band acad-band--white">
            <div className="container">
              <Reveal variant="zoom">
                <div className="place-engagement-banner">
                  <h3>Encouraging Balance Through Activity</h3>
                  <p>
                    Sports and fitness amenities support consistency, teamwork, and physical
                    well-being within a supportive academic environment.
                  </p>
                  <div className="place-banner-actions">
                    <a
                      href="#apply"
                      className="adm-action-btn"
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
          <section className="acad-band acad-band--white">
            <div className="container">
              <div className="place-split-row">
                <Reveal variant="left">
                  <div>
                    <span className="acad-pill">
                      <Wifi size={13} />
                      <span>Campus Digital Backbone</span>
                    </span>
                    <h2 className="acad-heading">High-Speed Campus Connectivity</h2>
                    <p className="acad-lead">{FACILITIES_DATA.wifi.intro}</p>
                  </div>
                </Reveal>

                <Reveal variant="right" delay={100}>
                  <div className="acad-frame-card">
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

          <section className="acad-band acad-band--pearl">
            <div className="container">
              <Reveal variant="up">
                <div className="place-intro-center">
                  <h2 className="acad-heading">Campus Connectivity</h2>
                </div>
              </Reveal>

              <div className="adm-next-grid">
                {FACILITIES_DATA.wifi.connectivityCards.map((card, idx) => (
                  <Reveal key={card.title} variant="up" delay={idx * 65}>
                    <article className="adm-step-card">
                      <h3>{card.title}</h3>
                      <p>{card.detail}</p>
                    </article>
                  </Reveal>
                ))}
              </div>

              <Reveal variant="zoom" delay={110}>
                <div className="place-engagement-banner mt-24">
                  <h3>Bandwidth &amp; Infrastructure</h3>
                  <div className="fac-bandwidth-grid mt-16">
                    {FACILITIES_DATA.wifi.bandwidthStats.map((st) => (
                      <div key={st.value} className="fac-bandwidth-cell">
                        <strong>{st.value}</strong>
                        <span>{st.label}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </Reveal>
            </div>
          </section>

          <section className="acad-band acad-band--white">
            <div className="container">
              <Reveal variant="up">
                <div className="place-intro-center">
                  <h2 className="acad-heading">Academic Use</h2>
                </div>
              </Reveal>

              <div className="adm-next-grid">
                {FACILITIES_DATA.wifi.academicUseCards.map((card, idx) => (
                  <Reveal key={card.title} variant="up" delay={idx * 65}>
                    <article className="adm-step-card">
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
          <section className="acad-band acad-band--white">
            <div className="container">
              <Reveal variant="up">
                <div className="adm-intro-banner">
                  <span className="acad-pill">
                    <UtensilsCrossed size={13} />
                    <span>Campus Dining &amp; Refreshments</span>
                  </span>
                  <h2 className="acad-heading">Hygienic Dining &amp; Student Canteen</h2>
                  <p className="acad-lead">{FACILITIES_DATA.cafeteria.intro}</p>
                </div>
              </Reveal>

              <div className="grid-3 mt-20">
                <Reveal variant="left">
                  <div className="acad-frame-card">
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
                  <div className="acad-frame-card">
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
                  <div className="acad-frame-card">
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

          <section className="acad-band acad-band--pearl">
            <div className="container">
              <Reveal variant="up">
                <div className="adm-section-head">
                  <span className="acad-pill">
                    <FileCheck2 size={13} />
                    <span>Canteen Documentation</span>
                  </span>
                  <h2 className="acad-heading">Cafeteria Menu &amp; Hygiene Standards PDF</h2>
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
