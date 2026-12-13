import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, Lock, ShieldAlert } from 'lucide-react';
import { apiUrl } from '../utils/apiClient';

/**
 * Full-screen Google Sign-In gate for Admin Studio (/admin or #admin).
 * Only opens Admin Studio when the signed-in Google account matches
 * ADMIN_ALLOWED_EMAILS on the backend.
 */
export default function AdminAuthGate({ clientId, onAuthenticated, onCancel }) {
  const btnContainerRef = useRef(null);
  const [errorMsg, setErrorMsg] = useState('');
  const [verifying, setVerifying] = useState(false);

  useEffect(() => {
    if (!clientId) return undefined;
    let cancelled = false;

    const initGoogleButton = () => {
      if (cancelled || !window.google?.accounts?.id || !btnContainerRef.current) return;
      window.google.accounts.id.initialize({
        client_id: clientId,
        callback: async (response) => {
          if (!response?.credential) return;
          setVerifying(true);
          setErrorMsg('');
          try {
            const res = await fetch(apiUrl('/api/admin-auth'), {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              credentials: 'include',
              body: JSON.stringify({ idToken: response.credential }),
            });
            const json = await res.json();
            if (res.ok && json?.authenticated) {
              onAuthenticated(json.email);
            } else {
              setErrorMsg(
                json?.error || 'Access denied: this Google account is not authorized for Admin.'
              );
            }
          } catch {
            setErrorMsg('Unable to verify Google account with the server.');
          } finally {
            setVerifying(false);
          }
        },
      });
      btnContainerRef.current.innerHTML = '';
      window.google.accounts.id.renderButton(btnContainerRef.current, {
        theme: 'outline',
        size: 'large',
        width: 280,
        text: 'signin_with',
      });
    };

    if (window.google?.accounts?.id) {
      initGoogleButton();
      return () => {
        cancelled = true;
      };
    }

    const existing = document.querySelector('script[data-gsi-client="true"]');
    if (existing) {
      existing.addEventListener('load', initGoogleButton);
      return () => {
        cancelled = true;
        existing.removeEventListener('load', initGoogleButton);
      };
    }

    const script = document.createElement('script');
    script.src = 'https://accounts.google.com/gsi/client';
    script.async = true;
    script.defer = true;
    script.dataset.gsiClient = 'true';
    script.addEventListener('load', initGoogleButton);
    document.head.appendChild(script);

    return () => {
      cancelled = true;
      script.removeEventListener('load', initGoogleButton);
    };
  }, [clientId, onAuthenticated]);

  return (
    <div
      className="fixed inset-0 z-[1400] bg-black/75 backdrop-blur-xs flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Admin Google Sign-In Required"
    >
      <div className="w-full max-w-[440px] bg-white border border-[#cccccc] shadow-[0_24px_60px_rgba(0,0,0,0.4)] p-7 text-center">
        <div className="w-12 h-12 mx-auto mb-4 bg-[#eeeeee] border border-[#cccccc] flex items-center justify-center text-[#cc0000]">
          <Lock size={22} />
        </div>

        <p className="m-0 text-[11px] font-extrabold uppercase tracking-[0.12em] text-[#df6500]">
          Amrita Sai University • Protected Access
        </p>
        <h2 className="m-0 mt-1.5 font-serif text-[24px] font-bold text-black">
          Admin Studio Sign-In
        </h2>
        <p className="m-0 mt-2 text-[13.5px] leading-[1.55] text-black">
          Sign in with the authorized university Google account to open Admin Studio. Other Google
          accounts will be denied access.
        </p>

        <div className="mt-6 flex flex-col items-center justify-center min-h-[48px]">
          <div ref={btnContainerRef} />
          {verifying && (
            <p className="m-0 mt-2 text-[12px] font-semibold text-[#df6500]">
              Verifying Google account...
            </p>
          )}
        </div>

        {errorMsg && (
          <div className="mt-4 p-3 bg-[#eeeeee] border border-[#cc0000] text-left flex items-start gap-2 text-[12.5px] font-semibold text-[#cc0000]">
            <ShieldAlert size={16} className="shrink-0 mt-0.5" />
            <span>{errorMsg}</span>
          </div>
        )}

        <button
          type="button"
          onClick={onCancel}
          className="mt-6 inline-flex items-center justify-center gap-1.5 px-4 py-2 bg-[#eeeeee] border border-[#cccccc] text-[12.5px] font-bold text-black hover:bg-black hover:text-white transition-colors"
        >
          <ArrowLeft size={14} />
          <span>Return to Public Website</span>
        </button>
      </div>
    </div>
  );
}
