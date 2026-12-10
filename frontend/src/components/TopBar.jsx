import { useState, useRef, useEffect } from 'react';
import { MapPin, Search } from 'lucide-react';
import { TOP_UTILITY_LINKS, SEARCHABLE_PAGES } from '../data/siteData';

function SocialIcons({ onOpenMap }) {
  return (
    <div className="top-bar__socials" aria-label="Social media and location">
      <a
        href="#facebook"
        className="top-bar__social-link"
        aria-label="Facebook"
        onClick={(e) => e.preventDefault()}
      >
        <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5Z" />
        </svg>
      </a>
      <a
        href="#instagram"
        className="top-bar__social-link"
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
        className="top-bar__social-link"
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
        className="top-bar__social-link"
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
        className="top-bar__social-link top-bar__map-btn"
        aria-label="Open live Google Map location"
        title="View live campus location on Google Maps"
        onClick={onOpenMap}
      >
        <MapPin size={13} strokeWidth={2.2} />
      </button>
    </div>
  );
}

export default function TopBar({ onSelectSection }) {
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
    <div className="top-bar">
      <div className="top-bar__inner">
        <div className="top-bar__left">
          <button
            type="button"
            className="top-bar__location top-bar__location-btn"
            onClick={() => onSelectSection('location-map')}
          >
            <MapPin size={12} strokeWidth={2} />
            <span>Paritala, Andhra Pradesh</span>
          </button>
          <span className="top-bar__divider" aria-hidden="true" />
          <SocialIcons onOpenMap={() => onSelectSection('location-map')} />
        </div>

        <div className="top-bar__right">
          <nav className="top-bar__links" aria-label="Institutional quick links">
            {TOP_UTILITY_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="top-bar__link"
                onClick={(e) => {
                  e.preventDefault();
                  onSelectSection(link.href.replace('#', ''));
                }}
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="top-bar__search-wrap" ref={searchWrapRef}>
            <label className="top-bar__search" aria-label="Search the website">
              <Search size={12} className="top-bar__search-icon" />
              <input
                type="search"
                className="top-bar__search-input"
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
              <div className="search-dropdown" role="listbox">
                {matches.length > 0 ? (
                  matches.map((item) => (
                    <button
                      key={item.title}
                      type="button"
                      className="search-dropdown__item"
                      onClick={() => {
                        onSelectSection(item.target);
                        setIsOpen(false);
                        setQuery('');
                      }}
                    >
                      <span className="search-dropdown__title">{item.title}</span>
                      <span className="search-dropdown__meta">{item.category}</span>
                    </button>
                  ))
                ) : (
                  <div className="search-dropdown__empty">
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
