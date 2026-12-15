import PageHero from '../components/PageHero';
import ImageSlot from '../components/ImageSlot';
import PdfCard from '../components/PdfCard';
import Reveal from '../components/Reveal';
import { TW } from '../utils/tw';

export default function NirfPage({ onBackHome }) {
  return (
    <div className={TW.innerPage}>
      <PageHero
        eyebrow="INSTITUTIONAL RANKINGS"
        title="NIRF Institutional Data"
        subtitle="National Institutional Ranking Framework Submissions & Metrics"
        heroImage="/images/campus-hero-2.webp"
        heroPosition="center 36%"
        onBackHome={onBackHome}
      />

      <section className={TW.bandWhite}>
        <div className={TW.container}>
          <Reveal variant="zoom">
            <div className={`${TW.frameCard} mb-6`}>
              <ImageSlot
                slotId="nirf-top-banner"
                label="NIRF Institutional Ranking & Campus Photo"
                aspectRatio="21 / 9"
                minHeight={240}
              />
            </div>
          </Reveal>

          <div className={TW.grid2}>
            <PdfCard
              title="NIRF-Engineering-2026-Submission.pdf"
              subtitle="Full Engineering Institution Data Submission"
            />
            <PdfCard
              title="NIRF-Overall-Institutional-Report.pdf"
              subtitle="Teaching, Learning, Graduation Outcomes & Outreach"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
