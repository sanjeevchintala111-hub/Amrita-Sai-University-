import { ArrowRight } from 'lucide-react';
import { SPOTLIGHT_ITEMS } from '../data/siteData';

export default function SpotlightSection({ onSelectSpotlight }) {
  return (
    <section className="spotlight-section" aria-label="Campus events and spotlights">
      <div className="spotlight-list">
          {SPOTLIGHT_ITEMS.map((item, index) => {
            const isReversed = index % 2 === 1;
            return (
              <article
                key={item.id}
                className={`spotlight-row ${isReversed ? 'spotlight-row--reversed' : ''}`}
              >
                <div className="spotlight-row__media">
                  <img
                    src={item.image}
                    alt={item.imageAlt}
                    className="spotlight-row__img"
                    loading="lazy"
                  />
                </div>

                <div className="spotlight-row__body">
                  <h3 className="spotlight-row__title">{item.title}</h3>
                  <p className="spotlight-row__desc">{item.description}</p>
                  <button
                    type="button"
                    className="spotlight-row__link"
                    onClick={() => onSelectSpotlight(item)}
                  >
                    <span>{item.meta}</span>
                    <ArrowRight size={15} strokeWidth={2} className="spotlight-row__arrow" />
                  </button>
                </div>
              </article>
            );
          })}
      </div>
    </section>
  );
}
