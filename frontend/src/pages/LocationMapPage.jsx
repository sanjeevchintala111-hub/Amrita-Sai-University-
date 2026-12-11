import { ExternalLink } from 'lucide-react';
import { MapPin } from '../components/ColorIcons';
import PageHero from '../components/PageHero';
import { TW } from '../utils/tw';

const CAMPUS_MAP_EMBED_URL =
  'https://maps.google.com/maps?q=Amrita+Sai+Institute+of+Science+and+Technology,+Paritala,+Andhra+Pradesh&t=&z=15&ie=UTF8&iwloc=&output=embed';
const CAMPUS_MAP_DIRECT_URL =
  'https://www.google.com/maps/search/?api=1&query=Amrita+Sai+Institute+of+Science+and+Technology+Paritala+Andhra+Pradesh';

export default function LocationMapPage({ onBackHome }) {
  return (
    <div className={TW.innerPage}>
      <PageHero
        eyebrow="CAMPUS LOCATION"
        title="Live Campus Location — Paritala, Andhra Pradesh"
        subtitle="Gani Atkuru Rd, Bathinapadu, Andhra Pradesh 521180"
        heroImage="/images/campus-hero-1.jpg"
        heroPosition="center 36%"
        onBackHome={onBackHome}
      />

      <section className={TW.pageBand}>
        <div className={TW.container}>
          <div className="flex flex-col gap-4">
            <div className="flex items-center justify-between flex-wrap gap-3">
              <span className="inline-flex items-center gap-2 text-[14px] font-medium text-ink-700">
                <MapPin size={16} />
                <span>
                  Amrita Sai Institute of Science and Technology, Paritala, Andhra Pradesh 521180
                </span>
              </span>
              <a
                href={CAMPUS_MAP_DIRECT_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-none bg-gold-400 text-ink-900 text-[13px] font-semibold transition-colors duration-150 hover:bg-[#e4b657]"
              >
                <span>Open in Google Maps</span>
                <ExternalLink size={14} />
              </a>
            </div>

            <div className="w-full h-[540px] rounded-none overflow-hidden border border-border-soft bg-cream-100">
              <iframe
                title="Amrita Sai Institute of Science and Technology Live Map"
                src={CAMPUS_MAP_EMBED_URL}
                className="w-full h-full border-0 block"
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
