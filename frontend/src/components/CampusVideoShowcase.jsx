import { useEffect, useRef, useState } from 'react';
import { Pause, Play, RotateCcw, Upload } from 'lucide-react';

const SAMPLE_SCENES = [
  {
    image: '/images/campus-hero-1.jpg',
    caption: '01 / 05 — Aerial View of Amrita Sai Campus, Paritala',
    sub: '10.39-acre green campus along NH-65 within CRDA limits of Andhra Pradesh',
  },
  {
    image: '/images/campus-hero-2.jpg',
    caption: '02 / 05 — Academic Blocks & Landscaped Lawns',
    sub: 'Smart classrooms, specialized labs, and student learning spaces',
  },
  {
    image: '/images/campus-hero-3.jpg',
    caption: '03 / 05 — National Cyber Fest & Student Excellence',
    sub: 'Fostering innovation, technical fests, and competitive readiness',
  },
  {
    image: '/images/campus-hero-4.jpg',
    caption: '04 / 05 — Annual Convocation & Graduation Ceremony',
    sub: 'Honoring Autonomous engineering and management graduates',
  },
  {
    image: '/images/campus-hero-5.jpg',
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
    return () => {
      if (uploadedVideoUrl) URL.revokeObjectURL(uploadedVideoUrl);
    };
  }, [uploadedVideoUrl]);

  const handleVideoUpload = (file) => {
    if (!file || !file.type.startsWith('video/')) return;
    if (uploadedVideoUrl) URL.revokeObjectURL(uploadedVideoUrl);
    setUploadedVideoUrl(URL.createObjectURL(file));
  };

  const currentScene = SAMPLE_SCENES[sceneIdx];

  return (
    <div className="video-showcase">
      <input
        ref={fileInputRef}
        type="file"
        accept="video/*"
        className="image-slot__input"
        aria-label="Upload campus overview video"
        onChange={(e) => handleVideoUpload(e.target.files?.[0])}
      />

      {uploadedVideoUrl ? (
        <div className="video-showcase__custom">
          <video src={uploadedVideoUrl} controls autoPlay className="video-showcase__video" />
          <div className="video-showcase__toolbar">
            <span className="video-showcase__status">Custom Campus Video</span>
            <div className="video-showcase__controls">
              <button
                type="button"
                className="video-showcase__btn"
                onClick={() => fileInputRef.current?.click()}
              >
                <Upload size={14} />
                <span>Replace Video</span>
              </button>
              <button
                type="button"
                className="video-showcase__btn"
                onClick={() => {
                  URL.revokeObjectURL(uploadedVideoUrl);
                  setUploadedVideoUrl('');
                }}
              >
                <RotateCcw size={14} />
                <span>Reset Sample</span>
              </button>
            </div>
          </div>
        </div>
      ) : (
        <div className="video-showcase__player">
          <div className="video-showcase__stage">
            {SAMPLE_SCENES.map((scene, idx) => (
              <img
                key={scene.image}
                src={scene.image}
                alt={scene.caption}
                className={`video-showcase__frame ${
                  idx === sceneIdx ? 'video-showcase__frame--active' : ''
                } ${isPlaying ? 'video-showcase__frame--playing' : ''}`}
              />
            ))}
            <div className="video-showcase__scrim" aria-hidden="true" />

            <div className="video-showcase__caption-box">
              <span className="video-showcase__badge">CAMPUS FILM PREVIEW</span>
              <h3>{currentScene.caption}</h3>
              <p>{currentScene.sub}</p>
            </div>
          </div>

          <div className="video-showcase__toolbar">
            <div className="video-showcase__controls">
              <button
                type="button"
                className="video-showcase__play-btn"
                onClick={() => setIsPlaying((prev) => !prev)}
                aria-label={isPlaying ? 'Pause video preview' : 'Play video preview'}
              >
                {isPlaying ? <Pause size={15} /> : <Play size={15} fill="currentColor" />}
                <span>{isPlaying ? 'Pause' : 'Play'}</span>
              </button>

              <div className="video-showcase__chapters" role="tablist" aria-label="Video chapters">
                {SAMPLE_SCENES.map((scene, idx) => (
                  <button
                    key={scene.caption}
                    type="button"
                    role="tab"
                    aria-selected={idx === sceneIdx}
                    aria-label={`Chapter ${idx + 1}`}
                    className={`video-showcase__chapter ${
                      idx === sceneIdx ? 'video-showcase__chapter--active' : ''
                    }`}
                    onClick={() => setSceneIdx(idx)}
                  />
                ))}
              </div>
            </div>

            <button
              type="button"
              className="video-showcase__btn"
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
