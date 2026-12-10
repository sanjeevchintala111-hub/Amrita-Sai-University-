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
      className={`intro-splash ${fading ? 'intro-splash--fading' : ''}`}
      role="status"
      aria-label="Amrita Sai University"
    >
      <img
        src="/images/splash-logo.jpg"
        alt="Amrita Sai University"
        className="intro-splash__img"
        draggable={false}
      />
    </div>
  );
}
