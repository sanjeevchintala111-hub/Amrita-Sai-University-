import { useState, useRef, useEffect } from 'react';
import { ChevronDown, Home } from 'lucide-react';
import { NAV_ITEMS } from '../data/siteData';

export default function Navbar({ activeTab, onSelectTab, mobileMenuOpen }) {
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

  return (
    <nav
      ref={navRef}
      className={`main-nav ${mobileMenuOpen ? 'main-nav--open' : ''}`}
      aria-label="Primary navigation"
    >
      <div className="container">
        <ul className="main-nav__list">
          {NAV_ITEMS.map((item) => {
            const isActive = activeTab === item.id;
            const hasDropdown = Boolean(item.subItems?.length);
            const isMenuOpen = openMenuId === item.id;
            const hasNestedColumn =
              hasDropdown && item.subItems.some((sub) => Boolean(sub.children?.length));
            const activeSub = hasDropdown ? item.subItems[activeSubIndex] : null;
            const nestedChildren = activeSub?.children || [];

            return (
              <li
                key={item.id}
                className="main-nav__item"
                onMouseEnter={() => hasDropdown && openMenu(item.id)}
                onMouseLeave={() => hasDropdown && setOpenMenuId(null)}
              >
                <button
                  type="button"
                  className={`main-nav__link ${
                    item.iconOnly ? 'main-nav__link--icon-only' : ''
                  } ${isActive ? 'main-nav__link--active' : ''} ${
                    isMenuOpen ? 'main-nav__link--hovered' : ''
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
                      className={`main-nav__chevron ${isMenuOpen ? 'main-nav__chevron--open' : ''}`}
                    />
                  )}
                </button>

                {hasDropdown && isMenuOpen && (
                  <div
                    className={`main-nav__dropdown ${
                      hasNestedColumn ? 'main-nav__dropdown--mega' : ''
                    } ${item.alignRight ? 'main-nav__dropdown--right' : ''}`}
                    role="menu"
                  >
                    <div className="main-nav__dropdown-col">
                      {item.subItems.map((sub, idx) => {
                        const isSubActive = hasNestedColumn && idx === activeSubIndex;
                        return (
                          <button
                            key={sub.label}
                            type="button"
                            role="menuitem"
                            className={`main-nav__dropdown-item ${
                              isSubActive ? 'main-nav__dropdown-item--active' : ''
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
                                className="main-nav__sub-chevron"
                              />
                            )}
                          </button>
                        );
                      })}
                    </div>

                    {hasNestedColumn && (
                      <div className="main-nav__dropdown-subcol">
                        {nestedChildren.map((childLabel) => (
                          <button
                            key={childLabel}
                            type="button"
                            role="menuitem"
                            className="main-nav__dropdown-item"
                            onClick={() => {
                              setOpenMenuId(null);
                              onSelectTab(item.id, childLabel);
                            }}
                          >
                            <span>{childLabel}</span>
                          </button>
                        ))}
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
