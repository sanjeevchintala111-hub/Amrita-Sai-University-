import PageHero from '../components/PageHero';
import { ADMISSIONS_DATA } from '../data/pagesPart1';
import { TW } from '../utils/tw';

export default function FeeStructurePage({ onBackHome }) {
  return (
    <div className={TW.innerPage}>
      <PageHero
        eyebrow="ADMISSIONS & FEE PORTAL"
        title="Fee Structure"
        subtitle="Approved Annual Tuition Fees for 2026–27 Academic Year"
        heroImage="/images/campus-hero-4.webp"
        heroPosition="center 36%"
        onBackHome={onBackHome}
      />

      <section className={TW.pageBand}>
        <div className={TW.container}>
          <div className={TW.grid3}>
            {ADMISSIONS_DATA.fees.map((row) => (
              <div key={row.program} className={TW.infoCard}>
                <h3 className={TW.cardTitle}>{row.program}</h3>
                <p className="mt-2.5 mb-1 font-serif text-[26px] font-bold text-sage-700">
                  {row.fee}
                </p>
                <p className={TW.cardMeta}>{row.period}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
