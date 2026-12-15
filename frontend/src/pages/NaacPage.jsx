import PageHero from '../components/PageHero';
import ImageSlot from '../components/ImageSlot';
import PdfCard from '../components/PdfCard';
import Reveal from '../components/Reveal';
import { ACCREDITATION_DATA } from '../data/pagesPart2';
import { TW } from '../utils/tw';

export default function NaacPage({ onBackHome }) {
  return (
    <div className={TW.innerPage}>
      <PageHero
        eyebrow="QUALITY ASSURANCE"
        title="NAAC Accreditation & SSR / DVV"
        subtitle="Self Study Reports, DVV Clarifications & AQAR Disclosures"
        heroImage="/images/campus-hero-1.webp"
        heroPosition="center 36%"
        onBackHome={onBackHome}
      />

      <section className={TW.bandWhite}>
        <div className={TW.container}>
          <Reveal variant="zoom">
            <div className={`${TW.frameCard} mb-6`}>
              <ImageSlot
                slotId="naac-top-banner"
                label="NAAC Accreditation & Peer Team Photo"
                aspectRatio="21 / 9"
                minHeight={240}
              />
            </div>
          </Reveal>

          <h2 className={TW.sectionTitle}>NAAC SSR &amp; DVV Documents</h2>
          <div className={`${TW.grid2} mt-5`}>
            {ACCREDITATION_DATA.naacDocs.map((doc) => (
              <PdfCard key={doc} title={`${doc}.pdf`} />
            ))}
          </div>
        </div>
      </section>

      <section className={TW.bandPearl}>
        <div className={TW.container}>
          <h2 className={TW.sectionTitle}>AQAR Reports (2016–2022)</h2>
          <div className={`${TW.grid3} mt-5`}>
            {ACCREDITATION_DATA.aqarYears.map((aqar) => (
              <PdfCard key={aqar} title={`${aqar}.pdf`} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
