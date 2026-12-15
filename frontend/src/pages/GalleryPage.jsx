import { useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import AdminHomeImage from '../components/AdminHomeImage';
import PageHero from '../components/PageHero';
import { useCms } from '../utils/CmsContext';
import { TW } from '../utils/tw';

const BASE_GALLERY_IMAGES = [
  { src: '/images/campus-hero-1.webp', title: 'Amrita Sai Main Academic Block' },
  { src: '/images/campus-hero-2.webp', title: 'Green CRDA Campus Panorama' },
  { src: '/images/campus-hero-3.webp', title: 'Convocation & Merit Awards' },
  { src: '/images/campus-hero-4.webp', title: 'AICTE IDEA Lab & Prototyping' },
  { src: '/images/campus-hero-5.webp', title: 'Technical Symposium & Keynotes' },
  { src: '/images/footer-campus-bg.webp', title: 'Campus Aerial View & Fleet' },
  { src: '/images/spotlight-1.webp', title: 'Cyber Resilience Conclave' },
  { src: '/images/spotlight-2.webp', title: 'Student Innovation Expo' },
  { src: '/images/spotlight-3.webp', title: 'Campus Placement Drive' },
  { src: '/images/spotlight-4.webp', title: 'VLSI & Embedded Systems Workshop' },
  { src: '/images/spotlight-5.webp', title: 'Research & Patent Showcase' },
  { src: '/images/spotlight-6.webp', title: 'Annual Cultural & Sports Meet' },
  { src: '/images/dept/dept-cse.webp', title: 'Computer Science Computing Lab' },
  { src: '/images/dept/dept-aiml.webp', title: 'AI & Machine Learning Hub' },
  { src: '/images/dept/dept-aiml-photo.webp', title: 'AI Project Demonstration' },
  { src: '/images/dept/dept-bigdata.webp', title: 'Big Data & Cloud Analytics Lab' },
  { src: '/images/dept/dept-datascience.webp', title: 'Data Science Research Wing' },
  { src: '/images/dept/dept-quantum.webp', title: 'Quantum Computing Centre' },
  { src: '/images/dept/dept-ece.webp', title: 'Electronics & Communication Lab' },
  { src: '/images/dept/dept-ece-photo.webp', title: 'Signal Processing & IoT Bench' },
  { src: '/images/dept/dept-eee.webp', title: 'Electrical Machines & Power Lab' },
  { src: '/images/dept/dept-mech.webp', title: 'Mechanical Engineering Workshop' },
  { src: '/images/dept/dept-civil.webp', title: 'Civil & Structural Testing Lab' },
  { src: '/images/dept/dept-mgmt.webp', title: 'MBA & Management Seminar Hall' },
  { src: '/images/dept/dept-cse-iot.webp', title: 'IoT & Smart Sensors Studio' },
  { src: '/images/dept/dept-obe-photo.webp', title: 'Faculty & Student Mentorship' },
];

// Build 5 columns x 8 unique photos = 40 photos total (each column loops seamlessly)
const GALLERY_COLUMNS = Array.from({ length: 5 }, (_, colIdx) =>
  Array.from({ length: 8 }, (_, rowIdx) => {
    const itemIndex = colIdx * 8 + rowIdx;
    const base = BASE_GALLERY_IMAGES[itemIndex % BASE_GALLERY_IMAGES.length];
    return {
      id: `gal-${colIdx}-${rowIdx}`,
      slotKey: `gallery_5x4_c${colIdx}_r${rowIdx}`,
      src: base.src,
      title: base.title,
      index: itemIndex,
    };
  })
);

const ALL_GALLERY_PHOTOS = GALLERY_COLUMNS.flat();

/**
 * Dedicated Amrita Sai Gallery Page:
 * A single framed 5x4 photo wall displaying 40 campus photos scrolling vertically
 * in alternating directions (top-to-bottom and bottom-to-top) continuously.
 */
export default function GalleryPage() {
  const { isAdminEdit } = useCms();
  const [lightboxIdx, setLightboxIdx] = useState(null);

  const activePhoto = lightboxIdx !== null ? ALL_GALLERY_PHOTOS[lightboxIdx] : null;

  return (
    <div className={TW.innerPage}>
      <PageHero
        eyebrow="CAMPUS MOMENTS & ARCHIVES"
        title="Amrita Sai Gallery"
        subtitle="40 curated moments across campus architecture, research laboratories, symposiums, placements, and student life."
        heroImage="/images/footer-campus-bg.webp"
        heroPosition="center center"
      />

      <section className={TW.bandWhite} aria-label="Amrita Sai Photo Gallery">
        <div className={TW.container}>
          <div className="mb-6 flex items-end justify-between flex-wrap gap-4">
            <div>
              <h2 className="m-0 font-serif text-[clamp(24px,2.5vw,32px)] font-bold text-black">
                Campus Life in Motion (40 Photos)
              </h2>
              <p className="m-0 mt-1.5 text-[14px] text-black">
                {isAdminEdit
                  ? 'Admin Mode: Hover or click any photo box below to replace or crop it.'
                  : 'Hover to pause scrolling • Click any photo to view full size'}
              </p>
            </div>
            <span className="text-[12px] font-bold uppercase tracking-[0.1em] text-[#cc0000]">
              5 Columns &bull; 4 Visible Rows &bull; Live Vertical Loop
            </span>
          </div>

          {/* Single outer frame containing 5x4 vertically scrolling photo grid (or full 40-photo grid in Admin) */}
          <div className="gallery-wall border-2 border-black bg-[#eeeeee] p-3.5 shadow-[0_18px_42px_rgba(0,0,0,0.08)]">
            {isAdminEdit ? (
              <div className="grid grid-cols-5 max-[1024px]:grid-cols-3 max-[640px]:grid-cols-2 gap-3.5">
                {ALL_GALLERY_PHOTOS.map((photo) => (
                  <div
                    key={photo.id}
                    className="photo-frame-3d relative w-full aspect-[4/3] overflow-hidden bg-black group"
                    aria-label={`Upload ${photo.title}`}
                  >
                    <AdminHomeImage
                      slotKey={photo.slotKey}
                      defaultSrc={photo.src}
                      alt={photo.title}
                      className="w-full h-full object-cover block"
                      loading="lazy"
                    />
                    <span className="pointer-events-none absolute top-2 left-2 z-[22] px-2 py-0.5 bg-black/85 border border-white/40 text-white text-[10px] font-extrabold tracking-[0.06em]">
                      Photo #{photo.index + 1} / 40
                    </span>
                  </div>
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-5 gap-3.5 max-[1024px]:grid-cols-3 max-[640px]:grid-cols-2 h-[660px] max-[900px]:h-[540px] max-[560px]:h-[460px] overflow-hidden">
                {GALLERY_COLUMNS.map((colItems, colIdx) => {
                  const isDown = colIdx % 2 === 0;
                  const trackClass = `flex flex-col gap-3.5 will-change-transform ${
                    isDown ? 'animate-gallery-down' : 'animate-gallery-up'
                  }`;
                  const loopItems = [...colItems, ...colItems];

                  return (
                    <div
                      key={`gallery-col-${colIdx}`}
                      className={`h-full overflow-hidden ${
                        colIdx === 4 ? 'max-[1024px]:hidden' : ''
                      } ${colIdx >= 2 ? 'max-[640px]:hidden' : ''}`}
                    >
                      <div className={trackClass}>
                        {loopItems.map((photo, copyIdx) => (
                          <div
                            key={`${photo.id}-${copyIdx}`}
                            role="button"
                            tabIndex={0}
                            onClick={() => setLightboxIdx(photo.index)}
                            onKeyDown={(e) => {
                              if (e.key === 'Enter' || e.key === ' ') {
                                e.preventDefault();
                                setLightboxIdx(photo.index);
                              }
                            }}
                            className="photo-frame-3d relative w-full aspect-[4/3] shrink-0 overflow-hidden bg-black group cursor-pointer"
                            aria-label={`View ${photo.title}`}
                          >
                            <AdminHomeImage
                              slotKey={photo.slotKey}
                              defaultSrc={photo.src}
                              alt={photo.title}
                              className="w-full h-full object-cover block transition-transform duration-300 group-hover:scale-105"
                              loading="lazy"
                            />
                          </div>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </section>

      {activePhoto && (
        <div
          className="fixed inset-0 z-[1500] bg-black/85 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setLightboxIdx(null)}
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.title}
        >
          <div
            className="relative w-full max-w-[860px] bg-black border-2 border-[#df6500] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-4 py-2.5 bg-black text-white border-b border-white/15">
              <span className="text-[13px] font-bold">
                {activePhoto.title} ({activePhoto.index + 1} / {ALL_GALLERY_PHOTOS.length})
              </span>
              <button
                type="button"
                onClick={() => setLightboxIdx(null)}
                aria-label="Close photo preview"
                className="w-7 h-7 bg-[#cc0000] text-white flex items-center justify-center hover:bg-[#df6500]"
              >
                <X size={15} />
              </button>
            </div>
            <div className="relative aspect-[16/10] bg-black overflow-hidden">
              <AdminHomeImage
                slotKey={activePhoto.slotKey}
                defaultSrc={activePhoto.src}
                alt={activePhoto.title}
                className="w-full h-full object-contain block"
              />
              <button
                type="button"
                aria-label="Previous photo"
                onClick={() =>
                  setLightboxIdx(
                    (lightboxIdx - 1 + ALL_GALLERY_PHOTOS.length) % ALL_GALLERY_PHOTOS.length
                  )
                }
                className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/75 border border-white/40 text-white flex items-center justify-center hover:bg-[#df6500]"
              >
                <ChevronLeft size={18} />
              </button>
              <button
                type="button"
                aria-label="Next photo"
                onClick={() => setLightboxIdx((lightboxIdx + 1) % ALL_GALLERY_PHOTOS.length)}
                className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/75 border border-white/40 text-white flex items-center justify-center hover:bg-[#df6500]"
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
