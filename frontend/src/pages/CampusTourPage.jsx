import { useEffect, useRef, useState } from 'react';
import { RotateCcw, Upload, Video } from 'lucide-react';
import PageHero from '../components/PageHero';
import { useCms } from '../utils/CmsContext';
import {
  deleteMediaItem,
  extractMediaSrc,
  getCachedMediaItem,
  getMediaItem,
  saveMediaItem,
} from '../utils/mediaStore';
import { TW } from '../utils/tw';

const CAMPUS_TOUR_VIDEO_KEY = 'asist_campus_tour_video_v1';

export default function CampusTourPage({ onBackHome }) {
  const { isAdminEdit } = useCms();
  const inputRef = useRef(null);
  const [videoUrl, setVideoUrl] = useState('');
  const [syncStatus, setSyncStatus] = useState('');

  useEffect(() => {
    let active = true;
    const objectUrls = [];

    getCachedMediaItem(CAMPUS_TOUR_VIDEO_KEY).then((cached) => {
      if (!active || !cached) return;
      const { src, isObjectUrl } = extractMediaSrc(cached);
      if (src) {
        if (isObjectUrl) objectUrls.push(src);
        setVideoUrl(src);
      }
    });

    getMediaItem(CAMPUS_TOUR_VIDEO_KEY).then((stored) => {
      if (!active || !stored) return;
      const { src, isObjectUrl } = extractMediaSrc(stored);
      if (src) {
        if (isObjectUrl) objectUrls.push(src);
        setVideoUrl(src);
      }
    });

    return () => {
      active = false;
      objectUrls.forEach((u) => URL.revokeObjectURL(u));
    };
  }, []);

  const handleVideoUpload = async (file) => {
    if (!file || !file.type.startsWith('video/')) return;
    if (videoUrl && videoUrl.startsWith('blob:')) {
      URL.revokeObjectURL(videoUrl);
    }
    const nextUrl = URL.createObjectURL(file);
    setVideoUrl(nextUrl);
    setSyncStatus('Saving video...');
    const res = await saveMediaItem(CAMPUS_TOUR_VIDEO_KEY, file);
    setSyncStatus(
      res?.connected
        ? 'Saved to DB!'
        : res?.error
          ? `Local only (${res.error})`
          : 'Saved locally'
    );
    window.setTimeout(() => setSyncStatus(''), 4000);
  };

  const handleVideoReset = () => {
    if (videoUrl && videoUrl.startsWith('blob:')) {
      URL.revokeObjectURL(videoUrl);
    }
    setVideoUrl('');
    if (inputRef.current) inputRef.current.value = '';
    deleteMediaItem(CAMPUS_TOUR_VIDEO_KEY);
  };

  return (
    <div className={TW.innerPage}>
      <PageHero
        eyebrow="PARITALA CAMPUS TOUR"
        title="Campus Tour"
        subtitle="Explore the 10.39-Acre Green Campus, IDEA Labs, Library & Residential Blocks"
        heroImage="/images/campus-hero-2.webp"
        heroPosition="center 36%"
        onBackHome={onBackHome}
      />

      <section className={TW.pageBand}>
        <div className={TW.container}>
          {isAdminEdit && (
            <input
              ref={inputRef}
              type="file"
              accept="video/*"
              className="hidden"
              aria-label="Upload Campus Tour video"
              onChange={(e) => {
                handleVideoUpload(e.target.files?.[0]);
                e.target.value = '';
              }}
            />
          )}

          {/* One big full-width video frame covering the main stage */}
          <div className="photo-frame-3d relative w-full aspect-video max-h-[620px] bg-black overflow-hidden">
            {videoUrl ? (
              <video
                src={videoUrl}
                controls
                autoPlay
                loop
                muted
                playsInline
                className="w-full h-full object-cover block"
              />
            ) : (
              <div className="relative w-full h-full">
                <img
                  src="/images/footer-campus-bg.webp"
                  alt="Amrita Sai Paritala Campus Aerial View"
                  className="w-full h-full object-cover block"
                />
                <div className="absolute inset-0 bg-black/45 flex flex-col items-center justify-center text-center px-6">
                  <span className="w-16 h-16 rounded-full bg-[#cc0000] text-white flex items-center justify-center shadow-lg mb-3">
                    <Video size={28} />
                  </span>
                  <p className="m-0 text-[15px] font-bold text-white">
                    {isAdminEdit
                      ? 'Click "Upload Campus Tour Video" above to add your full campus walkthrough video'
                      : 'Amrita Sai 10.39-Acre Paritala Campus Walkthrough'}
                  </p>
                </div>
              </div>
            )}

            {isAdminEdit && (
              <div className="image-slot absolute top-4 right-4 z-[25] flex flex-col items-end gap-1.5">
                <div className="inline-flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => inputRef.current?.click()}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-black/90 border border-white/70 text-white text-[12px] font-bold hover:bg-[#cc0000]"
                  >
                    <Upload size={13} />
                    <span>{videoUrl ? 'Replace Tour Video' : 'Upload Tour Video'}</span>
                  </button>
                  {videoUrl && (
                    <button
                      type="button"
                      onClick={handleVideoReset}
                      className="inline-flex items-center gap-1 px-3 py-2 bg-black/90 border border-white/70 text-white text-[12px] font-bold hover:bg-[#df6500]"
                      title="Remove custom campus tour video"
                    >
                      <RotateCcw size={13} />
                      <span>Reset</span>
                    </button>
                  )}
                </div>
                {syncStatus && (
                  <span className="px-2.5 py-1 bg-black/90 text-white text-[11px] font-semibold border border-white/40">
                    {syncStatus}
                  </span>
                )}
              </div>
            )}
          </div>

          {/* Clean editorial text below the big video frame */}
          <div className="mt-8 max-w-[920px]">
            <h2 className="m-0 font-serif text-[clamp(24px,2.5vw,32px)] font-bold text-black leading-[1.25]">
              Experience the 10.39-Acre Green Campus at Paritala
            </h2>
            <p className="m-0 mt-3 text-[15px] leading-[1.72] text-black">
              Located along NH-65 in the Capital Region (CRDA) between Vijayawada and Guntur,
              Amrita Sai Institute of Science and Technology spans 10.39 acres of purpose-built
              academic blocks, the ₹90 Lakh AICTE IDEA Lab for 24×7 prototyping, NBA Tier-1
              engineering laboratories, a 45,000+ volume Central Library, Wi-Fi-enabled residential
              hostels, sports grounds, and a dedicated college transport fleet.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
