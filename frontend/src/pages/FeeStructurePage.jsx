import PageHero from '../components/PageHero';
import { ADMISSIONS_DATA } from '../data/pagesPart1';

export default function FeeStructurePage({ onBackHome }) {
  return (
    <div className="inner-page">
      <PageHero
        eyebrow="ADMISSIONS & FEE PORTAL"
        title="Fee Structure"
        subtitle="Approved Annual Tuition Fees for 2026–27 Academic Year"
        heroImage="/images/campus-hero-4.jpg"
        heroPosition="center 36%"
        onBackHome={onBackHome}
      />

      <section className="page-band">
        <div className="container">
          <div className="grid-3">
            {ADMISSIONS_DATA.fees.map((row) => (
              <div key={row.program} className="info-card accent-left-navy">
                <h3 className="card-title">{row.program}</h3>
                <p className="fee-amount">{row.fee}</p>
                <p className="card-meta">{row.period}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
