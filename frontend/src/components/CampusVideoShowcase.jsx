import { useEffect, useRef, useState } from 'react';
import { Pause, Play, RotateCcw, Upload } from 'lucide-react';
import { deleteMediaItem, extractMediaSrc, getMediaItem, saveMediaItem } from '../utils/mediaStore';

const CAMPUS_FILM_KEY = 'asist_campus_film_v1';

const SAMPLE_SCENES = [
  {
    image: '/images/campus-hero-1.webp',
    caption: '01 / 05 — Aerial View of Amrita Sai Campus, Paritala',
    sub: '10.39-acre green campus along NH-65 within CRDA limits of Andhra Pradesh',
  },
  {
    image: '/images/campus-hero-2.webp',
    caption: '02 / 05 — Academic Blocks & Landscaped Lawns',
    sub: 'Smart classrooms, specialized labs, and student learning spaces',
  },
  {
    image: '/images/campus-hero-3.webp',
    caption: '03 / 05 — National Cyber Fest & Student Excellence',
    sub: 'Fostering innovation, technical fests, and competitive readiness',
  },
  {
    image: '/images/campus-hero-4.webp',
    caption: '04 / 05 — Annual Convocation & Graduation Ceremony',
    sub: 'Honoring Autonomous engineering and management graduates',
  },
  {
    image: '/images/campus-hero-5.webp',
    caption: '05 / 05 — Hands-On Science & Engineering Laboratories',
    sub: 'Guided experimentation with experienced faculty mentors',
  },
];

export default function CampusVideoShowcase() {
  const fileInputRef = useRef(null);
  const [uploadedVideoUrl, setUploadedVideoUrl] = useState('');
  const [isPlaying, setIsPlaying] = useState(true);
  const [sceneIdx, setSceneIdx] = useState(0);

  useEffect(() => {
    if (uploadedVideoUrl || !isPlaying) return undefined;
    const timer = window.setInterval(() => {
      setSceneIdx((prev) => (prev + 1) % SAMPLE_SCENES.length);
    }, 3200);
    return () => window.clearInterval(timer);
  }, [isPlaying, uploadedVideoUrl]);

  useEffect(() => {
    let active = true;
    let objectUrl = '';
    getMediaItem(CAMPUS_FILM_KEY).then((stored) => {
      if (!active || !stored) return;
      const { src, isObjectUrl } = extractMediaSrc(stored);
      if (src) {
        if (isObjectUrl) objectUrl = src;
        setUploadedVideoUrl(src);
      }
    });
    return () => {
      active = false;
      if (objectUrl) URL.revokeObjectURL(objectUrl);
    };
  }, []);

  useEffect(() => {
    return () => {
      if (uploadedVideoUrl && uploadedVideoUrl.startsWith('blob:')) {
        URL.revokeObjectURL(uploadedVideoUrl);
      }
    };
  }, [uploadedVideoUrl]);

  const handleVideoUpload = async (file) => {
    if (!file || !file.type.startsWith('video/')) return;
    if (uploadedVideoUrl && uploadedVideoUrl.startsWith('blob:')) {
      URL.revokeObjectURL(uploadedVideoUrl);
    }
    setUploadedVideoUrl(URL.createObjectURL(file));
    await saveMediaItem(CAMPUS_FILM_KEY, file);
  };

  const currentScene = SAMPLE_SCENES[sceneIdx];

  const actionBtnClass =
    'inline-flex items-center gap-[7px] px-3.5 py-[7px] rounded-lg border border-sage-300/35 bg-sage-50/12 text-white text-[12.5px] font-bold transition-colors duration-150 hover:bg-sage-50/22';

  return (
    <div className="rounded-none overflow-hidden border border-sage-300 bg-sage-900 shadow-[0_20px_46px_rgba(43,56,45,0.14)]">
      <input
        ref={fileInputRef}
        type="file"
        accept="video/*"
        className="hidden"
        aria-label="Upload campus overview video"
        onChange={(e) => handleVideoUpload(e.target.files?.[0])}
      />

      {uploadedVideoUrl ? (
        <div>
          <video
            src={uploadedVideoUrl}
            controls
            autoPlay
            className="w-full max-h-[540px] block bg-black"
          />
          <div className="flex items-center justify-between flex-wrap gap-3 px-[18px] py-3 bg-black border-t border-[#cc0000]">
            <span className="text-sage-100 text-[12.5px] font-bold">Custom Campus Video</span>
            <div className="flex items-center gap-3">
              <button
                type="button"
                className={actionBtnClass}
                onClick={() => fileInputRef.current?.click()}
              >
                <Upload size={14} />
                <span>Replace Video</span>
              </button>
              <button
                type="button"
                className={actionBtnClass}
                onClick={() => {
                  if (uploadedVideoUrl && uploadedVideoUrl.startsWith('blob:')) {
                    URL.revokeObjectURL(uploadedVideoUrl);
                  }
                  setUploadedVideoUrl('');
                  deleteMediaItem(CAMPUS_FILM_KEY);
                }}
              >
                <RotateCcw size={14} />
                <span>Reset Sample</span>
              </button>
            </div>
          </div>
        </div>
      ) : (
        <div>
          <div className="relative w-full aspect-video min-h-[400px] max-h-[560px] max-[900px]:min-h-[250px] overflow-hidden bg-sage-900">
            {SAMPLE_SCENES.map((scene, idx) => (
              <img
                key={scene.image}
                src={scene.image}
                alt={scene.caption}
                className={`absolute inset-0 w-full h-full object-cover transition-[opacity,transform] duration-[900ms,4500ms] ease-out ${
                  idx === sceneIdx
                    ? `opacity-100 ${isPlaying ? 'scale-[1.06]' : 'scale-100'}`
                    : 'opacity-0 scale-100'
                }`}
              />
            ))}
            <div
              className="absolute inset-0 pointer-events-none bg-[linear-gradient(180deg,rgba(0,0,0,0)_0%,rgba(0,0,0,0.12)_60%,rgba(0,0,0,0.68)_100%)]"
              aria-hidden="true"
            />

            <div className="absolute left-7 right-7 bottom-6 z-[4] text-white">
              <span className="inline-block px-2.5 py-1 rounded-none bg-sage-100/22 border border-sage-300/55 text-sage-50 text-[10.5px] font-extrabold tracking-[0.1em] mb-2">
                CAMPUS FILM PREVIEW
              </span>
              <h3 className="m-0 mb-1 text-[20px] max-[900px]:text-[16px] font-bold text-white">
                {currentScene.caption}
              </h3>
              <p className="m-0 text-[13.5px] text-slate-200">{currentScene.sub}</p>
            </div>
          </div>

          <div className="flex items-center justify-between flex-wrap gap-3 px-[18px] py-3 bg-black border-t border-[#cc0000]">
            <div className="flex items-center gap-3">
              <button
                type="button"
                className="inline-flex items-center gap-[7px] px-3.5 py-[7px] rounded-none border border-[#df6500] bg-[#df6500] text-white text-[12.5px] font-bold transition-colors duration-150 hover:bg-[#cc0000] hover:border-[#cc0000]"
                onClick={() => setIsPlaying((prev) => !prev)}
                aria-label={isPlaying ? 'Pause video preview' : 'Play video preview'}
              >
                {isPlaying ? <Pause size={15} /> : <Play size={15} fill="currentColor" />}
                <span>{isPlaying ? 'Pause' : 'Play'}</span>
              </button>

              <div className="inline-flex items-center gap-1.5" role="tablist" aria-label="Video chapters">
                {SAMPLE_SCENES.map((scene, idx) => (
                  <button
                    key={scene.caption}
                    type="button"
                    role="tab"
                    aria-selected={idx === sceneIdx}
                    aria-label={`Chapter ${idx + 1}`}
                    className={`h-[5px] rounded-none border-0 p-0 transition-[width,background-color] duration-200 ${
                      idx === sceneIdx ? 'w-9 bg-sage-100' : 'w-6 bg-sage-50/32'
                    }`}
                    onClick={() => setSceneIdx(idx)}
                  />
                ))}
              </div>
            </div>

            <button
              type="button"
              className={actionBtnClass}
              onClick={() => fileInputRef.current?.click()}
            >
              <Upload size={14} />
              <span>Upload MP4 Video</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
