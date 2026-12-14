import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, Eye, EyeOff, Lock, ShieldAlert } from 'lucide-react';
import { apiUrl } from '../utils/apiClient';

/**
 * Full-screen Sign-In gate for Admin Studio (/admin or #admin).
 * Supports Admin Name & Password (ADMIN_USERNAME / ADMIN_PASSWORD)
 * and/or authorized Google Sign-In (GOOGLE_CLIENT_ID / ADMIN_ALLOWED_EMAILS).
 */
export default function AdminAuthGate({
  clientId,
  passwordEnabled = false,
  googleEnabled = false,
  onAuthenticated,
  onCancel,
}) {
  const btnContainerRef = useRef(null);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [verifying, setVerifying] = useState(false);

  useEffect(() => {
    if (!googleEnabled || !clientId) return undefined;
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
  }, [clientId, googleEnabled, onAuthenticated]);

  const handlePasswordSubmit = async (e) => {
    e.preventDefault();
    if (!username.trim() || !password) {
      setErrorMsg('Please enter both admin name and password.');
      return;
    }
    setVerifying(true);
    setErrorMsg('');
    try {
      const res = await fetch(apiUrl('/api/admin-auth'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ username: username.trim(), password }),
      });
      const json = await res.json();
      if (res.ok && json?.authenticated) {
        onAuthenticated(json.email || username.trim());
      } else {
        setErrorMsg(json?.error || 'Invalid admin name or password.');
      }
    } catch {
      setErrorMsg('Unable to reach authentication server.');
    } finally {
      setVerifying(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-[1400] bg-black/75 backdrop-blur-xs flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Admin Studio Sign-In Required"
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
          Enter your authorized admin credentials to open Admin Studio.
        </p>

        {passwordEnabled && (
          <form onSubmit={handlePasswordSubmit} className="mt-5 flex flex-col gap-3 text-left">
            <div>
              <label
                htmlFor="admin-username"
                className="block text-[11.5px] font-bold uppercase tracking-[0.06em] text-black mb-1"
              >
                Admin Name
              </label>
              <input
                id="admin-username"
                type="text"
                autoComplete="username"
                required
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Enter admin name"
                className="w-full px-3 py-2.5 bg-[#eeeeee] border border-[#cccccc] text-[13.5px] text-black focus:outline-none focus:border-[#cc0000]"
              />
            </div>

            <div>
              <label
                htmlFor="admin-password"
                className="block text-[11.5px] font-bold uppercase tracking-[0.06em] text-black mb-1"
              >
                Password
              </label>
              <div className="relative">
                <input
                  id="admin-password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="current-password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter password"
                  className="w-full px-3 py-2.5 pr-10 bg-[#eeeeee] border border-[#cccccc] text-[13.5px] text-black focus:outline-none focus:border-[#cc0000]"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 bg-transparent border-0 p-1 text-black/70 hover:text-black"
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={verifying}
              className="mt-1 w-full py-2.5 bg-[#cc0000] text-white text-[13px] font-bold uppercase tracking-[0.06em] hover:bg-[#df6500] transition-colors disabled:opacity-60"
            >
              {verifying ? 'Verifying...' : 'Sign In to Admin Studio'}
            </button>
          </form>
        )}

        {googleEnabled && (
          <div className="mt-5 flex flex-col items-center justify-center">
            {passwordEnabled && (
              <div className="w-full flex items-center gap-2 mb-4 text-[11px] font-bold uppercase text-black/60">
                <span className="flex-1 h-px bg-[#cccccc]" />
                <span>or</span>
                <span className="flex-1 h-px bg-[#cccccc]" />
              </div>
            )}
            <div ref={btnContainerRef} className="min-h-[44px]" />
          </div>
        )}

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
