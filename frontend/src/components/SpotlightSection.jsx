import { ArrowRight } from 'lucide-react';
import { SPOTLIGHT_ITEMS } from '../data/siteData';

export default function SpotlightSection({ onSelectSpotlight }) {
  return (
    <section
      className="bg-white pt-[76px] pb-[88px] max-[900px]:pt-[52px] max-[900px]:pb-16"
      aria-label="Campus events and spotlights"
    >
      <div className="w-full max-w-[1280px] mx-auto px-12 max-[900px]:px-6 flex flex-col gap-16 max-[900px]:gap-12">
        {SPOTLIGHT_ITEMS.map((item, index) => {
          const isReversed = index % 2 === 1;
          return (
            <article
              key={item.id}
              className={`group grid items-center gap-x-11 max-[900px]:grid-cols-1 max-[900px]:gap-y-5 ${
                isReversed
                  ? 'grid-cols-[minmax(0,1fr)_270px]'
                  : 'grid-cols-[270px_minmax(0,1fr)]'
              }`}
            >
              <div
                className={`w-full aspect-square overflow-hidden bg-gray-100 max-[900px]:max-w-[300px] ${
                  isReversed
                    ? 'order-2 justify-self-end max-[900px]:order-none max-[900px]:justify-self-stretch'
                    : ''
                }`}
              >
                <img
                  src={item.image}
                  alt={item.imageAlt}
                  className="w-full h-full object-cover block transition-transform duration-350 ease-out group-hover:scale-[1.02]"
                  loading="lazy"
                />
              </div>

              <div
                className={`max-w-[440px] max-[900px]:max-w-full max-[900px]:p-0 ${
                  isReversed
                    ? 'order-1 justify-self-end max-[900px]:order-none max-[900px]:justify-self-stretch'
                    : ''
                }`}
              >
                <h3 className="m-0 mb-3 font-sans text-[19px] font-bold leading-[1.32] text-ink-900">
                  {item.title}
                </h3>
                <p className="m-0 mb-4 text-[13.5px] leading-[1.62] text-ink-700">
                  {item.description}
                </p>
                <button
                  type="button"
                  className="group/link inline-flex items-center gap-2 p-0 border-0 bg-transparent text-[13.5px] font-bold text-ink-900 transition-colors duration-150 hover:text-sage-700"
                  onClick={() => onSelectSpotlight(item)}
                >
                  <span>{item.meta}</span>
                  <ArrowRight
                    size={15}
                    strokeWidth={2}
                    className="text-sage-700 transition-transform duration-180 group-hover/link:translate-x-1"
                  />
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
