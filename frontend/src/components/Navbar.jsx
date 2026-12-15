import { useState, useRef, useEffect } from 'react';
import { ChevronDown, Home } from 'lucide-react';
import { NAV_ITEMS } from '../data/siteData';
import { TW } from '../utils/tw';

export default function Navbar({ activeTab, onSelectTab, mobileMenuOpen, overlayMode = false }) {
  const [openMenuId, setOpenMenuId] = useState(null);
  const [activeSubIndex, setActiveSubIndex] = useState(0);
  const navRef = useRef(null);

  useEffect(() => {
    function handleOutsideClick(e) {
      if (navRef.current && !navRef.current.contains(e.target)) {
        setOpenMenuId(null);
      }
    }
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  const openMenu = (itemId) => {
    setOpenMenuId(itemId);
    setActiveSubIndex(0);
  };

  const handleItemClick = (item) => {
    setOpenMenuId(null);
    onSelectTab(item.id);
  };

  const dropdownItemBase =
    'flex items-center justify-between gap-2.5 w-full text-left bg-transparent border-0 rounded-lg px-3.5 py-2.5 text-[13px] font-semibold text-ink-900 leading-[1.35] transition-colors duration-120 hover:bg-sage-100 hover:text-sage-800';

  return (
    <nav
      ref={navRef}
      className={`main-nav relative z-25 border-t border-b ${
        overlayMode
          ? 'bg-black/25 backdrop-blur-[2px] border-white/15 max-[900px]:bg-black/95 max-[900px]:max-h-[75vh] max-[900px]:overflow-y-auto max-[900px]:shadow-2xl'
          : 'bg-sage-50 border-t-sage-100 border-b-sage-300 max-[900px]:max-h-[75vh] max-[900px]:overflow-y-auto max-[900px]:shadow-xl'
      } ${
        mobileMenuOpen ? 'block' : 'max-[900px]:hidden'
      }`}
      aria-label="Primary navigation"
    >
      <div className={TW.container}>
        <ul className="flex items-stretch justify-between list-none m-0 p-0 min-h-[46px] gap-0.5 max-[900px]:flex-col max-[900px]:py-2">
          {NAV_ITEMS.map((item) => {
            const isActive = activeTab === item.id;
            const hasDropdown = Boolean(item.subItems?.length);
            const isMenuOpen = openMenuId === item.id;
            const hasNestedColumn =
              hasDropdown && item.subItems.some((sub) => Boolean(sub.children?.length));
            const activeSub = hasDropdown ? item.subItems[activeSubIndex] : null;
            const nestedChildren = activeSub?.children || [];

            const showRightColumn =
              hasNestedColumn && (item.id === 'about' || nestedChildren.length > 0);

            return (
              <li
                key={item.id}
                className="relative flex items-stretch max-[900px]:flex-col"
                onMouseEnter={() => hasDropdown && openMenu(item.id)}
                onMouseLeave={() => hasDropdown && setOpenMenuId(null)}
              >
                <button
                  type="button"
                  className={`inline-flex items-center gap-1 bg-transparent border-0 border-b-[2.5px] border-b-transparent text-[13px] max-[1120px]:text-[12px] font-semibold transition-colors duration-150 whitespace-nowrap max-[900px]:w-full max-[900px]:px-4 max-[900px]:py-[11px] max-[900px]:border-b-0 max-[900px]:border-l-[3px] max-[900px]:border-l-transparent ${
                    item.iconOnly
                      ? 'px-3.5 max-[1120px]:px-2.5 max-[900px]:justify-start'
                      : 'px-[9px] max-[1120px]:px-1.5 max-[900px]:justify-between'
                  } ${
                    overlayMode
                      ? isActive
                        ? 'bg-white/20 text-white border-b-[#df6500] max-[900px]:border-l-[#df6500]'
                        : 'text-white hover:text-white hover:bg-white/15'
                      : isActive
                        ? 'bg-sage-100 text-ink-900 border-b-sage-700 max-[900px]:border-l-sage-700'
                        : isMenuOpen
                          ? 'text-sage-700 hover:text-ink-900 hover:bg-sage-100'
                          : 'text-ink-900 hover:text-ink-900 hover:bg-sage-100'
                  }`}
                  aria-label={item.iconOnly ? item.label : undefined}
                  aria-current={isActive ? 'page' : undefined}
                  aria-expanded={hasDropdown ? isMenuOpen : undefined}
                  onClick={() => handleItemClick(item)}
                >
                  {item.hasHomeIcon && <Home size={16} strokeWidth={2} />}
                  {!item.iconOnly && <span>{item.label}</span>}
                  {hasDropdown && (
                    <ChevronDown
                      size={13}
                      strokeWidth={2}
                      className={`transition-transform duration-150 shrink-0 ${
                        overlayMode
                          ? isMenuOpen
                            ? 'rotate-180 text-[#df6500]'
                            : 'text-white/80'
                          : isMenuOpen
                            ? 'rotate-180 text-sage-900'
                            : 'text-sage-700'
                      }`}
                    />
                  )}
                </button>

                {hasDropdown && isMenuOpen && (
                  <div
                    className={`absolute top-full z-50 bg-white border border-sage-300 border-t-2 border-t-[#df6500] rounded-none shadow-[0_20px_44px_rgba(0,0,0,0.18)] max-[900px]:static max-[900px]:block max-[900px]:min-w-0 max-[900px]:shadow-none max-[900px]:border-0 max-[900px]:rounded-none max-[900px]:bg-[#eeeeee] max-[900px]:pt-1 max-[900px]:pb-2 max-[900px]:pl-5 ${
                      item.alignRight ? 'left-auto right-0' : 'left-0'
                    } ${
                      showRightColumn
                        ? 'grid grid-cols-[270px_260px] min-w-[550px] p-3 gap-2'
                        : 'min-w-[240px] p-2.5'
                    }`}
                    role="menu"
                  >
                    <div
                      className={`flex flex-col gap-1 ${
                        showRightColumn
                          ? 'pr-2.5 border-r border-sage-100 max-[900px]:pr-0 max-[900px]:border-r-0'
                          : ''
                      }`}
                    >
                      {item.subItems.map((sub, idx) => {
                        const isSubActive = hasNestedColumn && idx === activeSubIndex;
                        const showRightColumn =
              hasNestedColumn && (item.id === 'about' || nestedChildren.length > 0);

            return (
                          <button
                            key={sub.label}
                            type="button"
                            role="menuitem"
                            className={`${dropdownItemBase} ${
                              isSubActive ? 'bg-sage-100 text-sage-800' : ''
                            }`}
                            onMouseEnter={() => setActiveSubIndex(idx)}
                            onClick={() => {
                              setOpenMenuId(null);
                              onSelectTab(item.id, sub.label);
                            }}
                          >
                            <span>{sub.label}</span>
                            {sub.hasChevron && (
                              <ChevronDown
                                size={14}
                                strokeWidth={2}
                                className="text-sage-700 shrink-0"
                              />
                            )}
                          </button>
                        );
                      })}
                    </div>

                    {showRightColumn && (
                      <div className="flex flex-col gap-1 pl-1.5 max-[900px]:pl-3.5">
                        {nestedChildren.length > 0 ? (
                          nestedChildren.map((childLabel) => (
                            <button
                              key={childLabel}
                              type="button"
                              role="menuitem"
                              className={dropdownItemBase}
                              onClick={() => {
                                setOpenMenuId(null);
                                onSelectTab(item.id, childLabel);
                              }}
                            >
                              <span>{childLabel}</span>
                            </button>
                          ))
                        ) : item.id === 'about' ? (
                          <div className="flex flex-col gap-2 pt-1">
                            <p className="m-0 px-3 text-[10.5px] font-extrabold uppercase tracking-[0.12em] text-[#cc0000]">
                              Campus Highlights
                            </p>
                            <button
                              type="button"
                              role="menuitem"
                              className={dropdownItemBase}
                              onClick={() => {
                                setOpenMenuId(null);
                                onSelectTab('gallery');
                              }}
                            >
                              <span>Amrita Sai Gallery</span>
                            </button>
                            <button
                              type="button"
                              role="menuitem"
                              className={dropdownItemBase}
                              onClick={() => {
                                setOpenMenuId(null);
                                onSelectTab('home', 'sec-events');
                              }}
                            >
                              <span>Events</span>
                            </button>
                            <button
                              type="button"
                              role="menuitem"
                              className={dropdownItemBase}
                              onClick={() => {
                                setOpenMenuId(null);
                                onSelectTab('home', 'sec-news');
                              }}
                            >
                              <span>News</span>
                            </button>
                            <button
                              type="button"
                              role="menuitem"
                              className={dropdownItemBase}
                              onClick={() => {
                                setOpenMenuId(null);
                                onSelectTab('daily-news');
                              }}
                            >
                              <span>Daily News</span>
                            </button>
                          </div>
                        ) : null}
                      </div>
                    )}
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </nav>
  );
}
