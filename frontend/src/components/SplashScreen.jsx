import { useEffect, useState } from 'react';

/**
 * Full-screen white intro splash displaying the university logo and title
 * with a small-to-big zoom animation before transitioning to the home page.
 */
export default function SplashScreen({ onComplete }) {
  const [fading, setFading] = useState(false);

  useEffect(() => {
    const fadeTimer = window.setTimeout(() => {
      setFading(true);
    }, 1500);

    const doneTimer = window.setTimeout(() => {
      onComplete();
    }, 1820);

    return () => {
      window.clearTimeout(fadeTimer);
      window.clearTimeout(doneTimer);
    };
  }, [onComplete]);

  return (
    <div
      className={`fixed inset-0 z-[9999] bg-white flex items-center justify-center p-6 border-0 outline-none shadow-none transition-opacity duration-320 ease-out ${
        fading ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
      role="status"
      aria-label="Amrita Sai University"
    >
      <img
        src="/images/splash-logo.webp"
        alt="Amrita Sai University"
        className="block w-[min(560px,88vw)] max-h-[75vh] h-auto object-contain border-0 outline-none shadow-none bg-transparent mix-blend-multiply select-none origin-center animate-[introSplashGrow_1.35s_cubic-bezier(0.22,1,0.36,1)_forwards] motion-reduce:animate-none motion-reduce:opacity-100 motion-reduce:scale-100"
        draggable={false}
      />
    </div>
  );
}
