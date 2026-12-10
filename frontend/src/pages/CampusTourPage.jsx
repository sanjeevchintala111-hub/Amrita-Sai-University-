import PageHero from '../components/PageHero';
import ImageSlot from '../components/ImageSlot';
import { TW } from '../utils/tw';

export default function CampusTourPage({ onBackHome }) {
  return (
    <div className={TW.innerPage}>
      <PageHero
        eyebrow="PARITALA CAMPUS TOUR"
        title="Campus Tour"
        subtitle="Explore the 10.39-Acre Green Campus, IDEA Labs, Library & Residential Blocks"
        heroImage="/images/campus-hero-2.jpg"
        heroPosition="center 36%"
        onBackHome={onBackHome}
      />

      <section className={TW.pageBand}>
        <div className={TW.container}>
          <div className={TW.grid2}>
            <ImageSlot
              slotId="campus-tour-main-1"
              label="Main Campus Aerial & Courtyard photo"
              aspectRatio="16 / 10"
              minHeight={220}
            />
            <ImageSlot
              slotId="campus-tour-main-2"
              label="AICTE IDEA Lab & Engineering Block photo"
              aspectRatio="16 / 10"
              minHeight={220}
            />
            <ImageSlot
              slotId="campus-tour-main-3"
              label="Central Library & Digital Resource Hall photo"
              aspectRatio="16 / 10"
              minHeight={220}
            />
            <ImageSlot
              slotId="campus-tour-main-4"
              label="Hostels, Sports Ground & Transport Fleet photo"
              aspectRatio="16 / 10"
              minHeight={220}
            />
          </div>
        </div>
      </section>
    </div>
  );
}
