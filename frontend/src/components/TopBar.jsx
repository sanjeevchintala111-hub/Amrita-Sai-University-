import { useState, useRef, useEffect } from 'react';
import { MapPin, Search } from 'lucide-react';
import { TOP_UTILITY_LINKS, SEARCHABLE_PAGES } from '../data/siteData';

function SocialIcons({ onOpenMap }) {
  const linkClass =
    'inline-flex items-center justify-center w-6 h-6 text-sage-100 transition-colors duration-150 hover:text-white';
  return (
    <div
      className="inline-flex items-center gap-1 max-[560px]:hidden"
      aria-label="Social media and location"
    >
      <a
        href="#facebook"
        className={linkClass}
        aria-label="Facebook"
        onClick={(e) => e.preventDefault()}
      >
        <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5Z" />
        </svg>
      </a>
      <a
        href="#instagram"
        className={linkClass}
        aria-label="Instagram"
        onClick={(e) => e.preventDefault()}
      >
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
          <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
        </svg>
      </a>
      <a
        href="#youtube"
        className={linkClass}
        aria-label="YouTube"
        onClick={(e) => e.preventDefault()}
      >
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z" />
          <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" fill="currentColor" stroke="none" />
        </svg>
      </a>
      <a
        href="#linkedin"
        className={linkClass}
        aria-label="LinkedIn"
        onClick={(e) => e.preventDefault()}
      >
        <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6ZM2 9h4v12H2z" />
          <circle cx="4" cy="4" r="2" />
        </svg>
      </a>
      <button
        type="button"
        className={`${linkClass} bg-transparent border-0 p-0`}
        aria-label="Open live Google Map location"
        title="View live campus location on Google Maps"
        onClick={onOpenMap}
      >
        <MapPin size={13} strokeWidth={2.2} />
      </button>
    </div>
  );
}

export default function TopBar({ onSelectSection, overlayMode = false }) {
  const [query, setQuery] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const searchWrapRef = useRef(null);

  const trimmed = query.trim().toLowerCase();
  const matches = trimmed
    ? SEARCHABLE_PAGES.filter(
        (item) =>
          item.title.toLowerCase().includes(trimmed) ||
          item.category.toLowerCase().includes(trimmed)
      )
    : [];

  useEffect(() => {
    function handleOutsideClick(e) {
      if (searchWrapRef.current && !searchWrapRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    }
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  return (
    <div
      className={`top-bar text-white text-[12px] h-9 flex items-center relative z-40 border-b ${
        overlayMode
          ? 'bg-black/65 border-white/15'
          : 'bg-black border-[#cc0000]'
      }`}
    >
      <div className="w-full px-7 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <button
            type="button"
            className="inline-flex items-center gap-1.5 text-white font-normal whitespace-nowrap bg-transparent border-0 p-0 text-[inherit] transition-colors duration-150 hover:text-[#df6500]"
            onClick={() => onSelectSection('location-map')}
          >
            <MapPin size={12} strokeWidth={2} />
            <span>Paritala, Andhra Pradesh</span>
          </button>
          <span
            className="w-px h-3.5 bg-white/25 max-[560px]:hidden"
            aria-hidden="true"
          />
          <SocialIcons onOpenMap={() => onSelectSection('location-map')} />
        </div>

        <div className="flex items-center gap-5">
          <nav
            className="flex items-center gap-[18px] max-[900px]:hidden"
            aria-label="Institutional quick links"
          >
            {TOP_UTILITY_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-white font-medium text-[11.5px] tracking-[0.01em] transition-colors duration-150 whitespace-nowrap hover:text-[#df6500]"
                onClick={(e) => {
                  e.preventDefault();
                  onSelectSection(link.target || link.href.replace('#', ''), link.subTarget || null);
                }}
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="relative" ref={searchWrapRef}>
            <label
              className="flex items-center gap-[7px] bg-[#1a1a1a] border border-white/30 rounded-none px-[11px] py-[5px] w-[196px] max-[560px]:w-[150px] transition-colors duration-150 focus-within:bg-black focus-within:border-[#df6500]"
              aria-label="Search the website"
            >
              <Search size={12} className="text-[#eeeeee] shrink-0" />
              <input
                type="search"
                className="bg-transparent border-none outline-none text-white text-[11.5px] w-full placeholder:text-[#cccccc]"
                placeholder="Search the website"
                value={query}
                onFocus={() => setIsOpen(true)}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setIsOpen(true);
                }}
              />
            </label>

            {isOpen && trimmed && (
              <div
                className="absolute top-[calc(100%+6px)] right-0 w-[280px] bg-white border border-border-soft rounded-lg shadow-[0_14px_32px_rgba(12,35,59,0.18)] p-1.5 z-[60]"
                role="listbox"
              >
                {matches.length > 0 ? (
                  matches.map((item) => (
                    <button
                      key={item.title}
                      type="button"
                      className="w-full text-left bg-transparent border-none rounded-md px-2.5 py-2 flex flex-col gap-0.5 transition-colors duration-120 hover:bg-cream-100"
                      onClick={() => {
                        onSelectSection(item.target);
                        setIsOpen(false);
                        setQuery('');
                      }}
                    >
                      <span className="text-[12.5px] font-semibold text-ink-900">
                        {item.title}
                      </span>
                      <span className="text-[11px] text-ink-500">{item.category}</span>
                    </button>
                  ))
                ) : (
                  <div className="px-3 py-2.5 text-[12px] text-ink-500">
                    No matching sections found for &ldquo;{query}&rdquo;.
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
