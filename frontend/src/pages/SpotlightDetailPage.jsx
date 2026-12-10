import PageHero from '../components/PageHero';
import ImageSlot from '../components/ImageSlot';
import { SPOTLIGHT_ITEMS } from '../data/siteData';

export default function SpotlightDetailPage({ page, onBackHome }) {
  const item =
    SPOTLIGHT_ITEMS.find((entry) => entry.id === page.spotlightId) || SPOTLIGHT_ITEMS[0];

  return (
    <div className="inner-page">
      <PageHero
        eyebrow="CAMPUS SPOTLIGHT & EVENTS"
        title={item?.title || page.title}
        subtitle={item?.meta || 'Amrita Sai Institute of Science and Technology'}
        heroImage={item?.image || '/images/campus-hero-1.jpg'}
        heroPosition="center 36%"
        onBackHome={onBackHome}
      />

      <section className="page-band">
        <div className="container">
          <div className="grid-2-uneven">
            <div className="info-card accent-left-navy">
              <h2 className="section-title">{item?.title}</h2>
              <p className="card-meta mt-8">{item?.meta}</p>
              <p className="card-text mt-12">{item?.description}</p>
              <div className="mt-20">
                <ImageSlot
                  slotId={`spotlight-gallery-${item?.id || 'default'}`}
                  label="Event gallery photo upload"
                  aspectRatio="16 / 9"
                  minHeight={190}
                />
              </div>
            </div>

            {item?.image && (
              <div className="profile-card">
                <img
                  src={item.image}
                  alt={item.imageAlt}
                  style={{ width: '100%', aspectRatio: '1 / 1', objectFit: 'cover', display: 'block' }}
                />
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
