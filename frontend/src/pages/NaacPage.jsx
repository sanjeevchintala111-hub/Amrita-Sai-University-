import PageHero from '../components/PageHero';
import ImageSlot from '../components/ImageSlot';
import PdfCard from '../components/PdfCard';
import Reveal from '../components/Reveal';
import { ACCREDITATION_DATA } from '../data/pagesPart2';

export default function NaacPage({ onBackHome }) {
  return (
    <div className="inner-page acad-page adm-page" data-accent="sage">
      <PageHero
        eyebrow="QUALITY ASSURANCE"
        title="NAAC Accreditation & SSR / DVV"
        subtitle="Self Study Reports, DVV Clarifications & AQAR Disclosures"
        heroImage="/images/campus-hero-1.jpg"
        heroPosition="center 36%"
        onBackHome={onBackHome}
      />

      <section className="acad-band acad-band--white">
        <div className="container">
          <Reveal variant="zoom">
            <div className="acad-frame-card mb-24">
              <ImageSlot
                slotId="naac-top-banner"
                label="NAAC Accreditation & Peer Team Photo"
                aspectRatio="21 / 9"
                minHeight={240}
              />
            </div>
          </Reveal>

          <h2 className="section-title">NAAC SSR &amp; DVV Documents</h2>
          <div className="grid-2 mt-20">
            {ACCREDITATION_DATA.naacDocs.map((doc) => (
              <PdfCard key={doc} title={`${doc}.pdf`} />
            ))}
          </div>
        </div>
      </section>

      <section className="acad-band acad-band--pearl">
        <div className="container">
          <h2 className="section-title">AQAR Reports (2016–2022)</h2>
          <div className="grid-3 mt-20">
            {ACCREDITATION_DATA.aqarYears.map((aqar) => (
              <PdfCard key={aqar} title={`${aqar}.pdf`} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
