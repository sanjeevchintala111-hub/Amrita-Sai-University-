import { ExternalLink, MapPin } from 'lucide-react';
import PageHero from '../components/PageHero';

const CAMPUS_MAP_EMBED_URL =
  'https://maps.google.com/maps?q=Amrita+Sai+Institute+of+Science+and+Technology,+Paritala,+Andhra+Pradesh&t=&z=15&ie=UTF8&iwloc=&output=embed';
const CAMPUS_MAP_DIRECT_URL =
  'https://www.google.com/maps/search/?api=1&query=Amrita+Sai+Institute+of+Science+and+Technology+Paritala+Andhra+Pradesh';

export default function LocationMapPage({ onBackHome }) {
  return (
    <div className="inner-page">
      <PageHero
        eyebrow="CAMPUS LOCATION"
        title="Live Campus Location — Paritala, Andhra Pradesh"
        subtitle="Gani Atkuru Rd, Bathinapadu, Andhra Pradesh 521180"
        heroImage="/images/campus-hero-1.jpg"
        heroPosition="center 36%"
        onBackHome={onBackHome}
      />

      <section className="page-band">
        <div className="container">
          <div className="live-map-wrap">
            <div className="live-map-actions">
              <span className="live-map-address">
                <MapPin size={16} />
                <span>
                  Amrita Sai Institute of Science and Technology, Paritala, Andhra Pradesh 521180
                </span>
              </span>
              <a
                href={CAMPUS_MAP_DIRECT_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="live-map-external"
              >
                <span>Open in Google Maps</span>
                <ExternalLink size={14} />
              </a>
            </div>

            <div className="live-map-frame-box">
              <iframe
                title="Amrita Sai Institute of Science and Technology Live Map"
                src={CAMPUS_MAP_EMBED_URL}
                className="live-map-iframe"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
