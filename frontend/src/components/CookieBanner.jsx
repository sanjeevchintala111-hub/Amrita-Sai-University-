import { useState } from 'react';
import { Cookie, X } from 'lucide-react';

const COOKIE_STORAGE_KEY = 'asist_cookie_consent_v1';

function hasSavedConsent() {
  try {
    if (typeof window !== 'undefined' && window.localStorage.getItem(COOKIE_STORAGE_KEY)) {
      return true;
    }
    if (typeof document !== 'undefined' && document.cookie.includes(`${COOKIE_STORAGE_KEY}=`)) {
      return true;
    }
  } catch {
    // Ignore storage access errors.
  }
  return false;
}

function persistConsent(choice) {
  try {
    window.localStorage.setItem(COOKIE_STORAGE_KEY, choice);
  } catch {
    // Ignore storage error.
  }
  try {
    document.cookie = `${COOKIE_STORAGE_KEY}=${encodeURIComponent(
      choice
    )}; Path=/; Max-Age=31536000; SameSite=Lax`;
  } catch {
    // Ignore cookie error.
  }
}

/**
 * Bottom-right Cookie Consent widget matching the Black / Crimson / Burnt Orange palette.
 */
export default function CookieBanner() {
  const [visible, setVisible] = useState(() => !hasSavedConsent());

  if (!visible) return null;

  const handleChoice = (choice) => {
    persistConsent(choice);
    setVisible(false);
  };

  return (
    <aside
      className="fixed bottom-4 right-4 z-[1150] w-[min(360px,calc(100vw-32px))] bg-white border border-black border-t-4 border-t-[#cc0000] shadow-[0_18px_42px_rgba(0,0,0,0.22)] p-4 text-black"
      role="dialog"
      aria-label="Cookie consent"
    >
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="w-7 h-7 bg-[#eeeeee] border border-[#cccccc] text-[#cc0000] flex items-center justify-center shrink-0">
            <Cookie size={15} />
          </span>
          <h3 className="m-0 font-serif text-[15px] font-bold text-black">
            Cookie Preferences
          </h3>
        </div>
        <button
          type="button"
          onClick={() => handleChoice('essential')}
          aria-label="Dismiss cookie banner"
          className="bg-transparent border-0 p-1 text-black/60 hover:text-black"
        >
          <X size={15} />
        </button>
      </div>

      <p className="m-0 mt-2.5 text-[12.5px] leading-[1.55] text-black">
        Amrita Sai University uses cookies to enhance portal navigation, remember media settings,
        and keep your session secure.
      </p>

      <div className="mt-3.5 flex items-center gap-2">
        <button
          type="button"
          onClick={() => handleChoice('accepted')}
          className="flex-1 py-2 px-3 bg-[#cc0000] text-white text-[12px] font-bold uppercase tracking-[0.05em] hover:bg-[#df6500] transition-colors"
        >
          Accept All
        </button>
        <button
          type="button"
          onClick={() => handleChoice('essential')}
          className="py-2 px-3 bg-[#eeeeee] border border-[#cccccc] text-black text-[12px] font-bold hover:bg-black hover:text-white transition-colors"
        >
          Essential Only
        </button>
      </div>
    </aside>
  );
}
