import { Mail, MapPin, Phone } from '../components/ColorIcons';
import PageHero from '../components/PageHero';
import ImageSlot from '../components/ImageSlot';
import Reveal from '../components/Reveal';
import { TW } from '../utils/tw';

export default function ContactUsPage({ onBackHome }) {
  return (
    <div className={TW.innerPage}>
      <PageHero
        eyebrow="REACH AMRITA SAI"
        title="Contact Amrita Sai"
        subtitle="Start your admission conversation here"
        heroImage="/images/campus-hero-1.webp"
        heroPosition="center 38%"
        onBackHome={onBackHome}
      />

      <section className={TW.bandWhite}>
        <div className={TW.container}>
          <div className={TW.grid2Uneven}>
            <Reveal variant="left">
              <div>
                <div className={TW.bandHeader}>
                  <p className={TW.bandEyebrow}>CAMPUS DESK</p>
                  <h2 className={TW.bandTitle}>Contact Amrita Sai</h2>
                  <p className={TW.bandSubtitle}>Start your admission conversation here</p>
                </div>

                <div className={TW.borderedCard}>
                  <ul className="list-none m-0 p-0 flex flex-col gap-3 [&_li]:flex [&_li]:items-start [&_li]:gap-2.5 [&_li]:text-[14px] [&_li]:text-slate-800 [&_li]:leading-[1.5]">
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
              <div className={TW.frameCard}>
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
