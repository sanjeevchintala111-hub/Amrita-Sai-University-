import PageHero from '../components/PageHero';
import ImageSlot from '../components/ImageSlot';
import { SPOTLIGHT_ITEMS } from '../data/siteData';
import { TW } from '../utils/tw';

export default function SpotlightDetailPage({ page, onBackHome }) {
  const item =
    SPOTLIGHT_ITEMS.find((entry) => entry.id === page.spotlightId) || SPOTLIGHT_ITEMS[0];

  return (
    <div className={TW.innerPage}>
      <PageHero
        eyebrow="CAMPUS SPOTLIGHT & EVENTS"
        title={item?.title || page.title}
        subtitle={item?.meta || 'Amrita Sai Institute of Science and Technology'}
        heroImage={item?.image || '/images/campus-hero-1.webp'}
        heroPosition="center 36%"
        onBackHome={onBackHome}
      />

      <section className={TW.pageBand}>
        <div className={TW.container}>
          <div className={TW.grid2Uneven}>
            <div className={TW.infoCard}>
              <h2 className={TW.sectionTitle}>{item?.title}</h2>
              <p className={`${TW.cardMeta} mt-2`}>{item?.meta}</p>
              <p className={`${TW.cardText} mt-3`}>{item?.description}</p>
              <div className="mt-5">
                <ImageSlot
                  slotId={`spotlight-gallery-${item?.id || 'default'}`}
                  label="Event gallery photo upload"
                  aspectRatio="16 / 9"
                  minHeight={190}
                />
              </div>
            </div>

            {item?.image && (
              <div className={TW.profileCard}>
                <img
                  src={item.image}
                  alt={item.imageAlt}
                  className="w-full aspect-square object-cover block"
                />
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
