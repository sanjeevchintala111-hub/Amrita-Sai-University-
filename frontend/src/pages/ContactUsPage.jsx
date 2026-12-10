import { Mail, MapPin, Phone } from 'lucide-react';
import PageHero from '../components/PageHero';
import ImageSlot from '../components/ImageSlot';
import Reveal from '../components/Reveal';

export default function ContactUsPage({ onBackHome }) {
  return (
    <div className="inner-page acad-page adm-page" data-accent="sage">
      <PageHero
        eyebrow="REACH AMRITA SAI"
        title="Contact Amrita Sai"
        subtitle="Start your admission conversation here"
        heroImage="/images/campus-hero-1.jpg"
        heroPosition="center 38%"
        onBackHome={onBackHome}
      />

      <section className="acad-band acad-band--white">
        <div className="container">
          <div className="split-grid">
            <Reveal variant="left">
              <div>
                <div className="band-header">
                  <p className="band-eyebrow">CAMPUS DESK</p>
                  <h2 className="band-title">Contact Amrita Sai</h2>
                  <p className="band-subtitle">Start your admission conversation here</p>
                </div>

                <div className="bordered-card bordered-card--accent-navy">
                  <ul className="contact-detail-list">
                    <li>
                      <MapPin size={16} />
                      <span>Gani Atkuru Rd, Bathinapadu, Andhra Pradesh 521180</span>
                    </li>
                    <li>
                      <Phone size={16} />
                      <span>+91-9490797539 / +91-8678277777</span>
                    </li>
                    <li>
                      <Phone size={16} />
                      <span>Toll Free: 1800-1212-369</span>
                    </li>
                    <li>
                      <Mail size={16} />
                      <span>info@amritasai.org.in</span>
                    </li>
                  </ul>
                </div>
              </div>
            </Reveal>

            <Reveal variant="right" delay={100}>
              <div className="acad-frame-card">
                <ImageSlot
                  slotId="contact-campus-photo"
                  label="Campus contact photo"
                  aspectRatio="4 / 3"
                  minHeight={260}
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  );
}
