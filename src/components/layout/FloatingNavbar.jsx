import React, { useCallback, useEffect, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router';
import { AckLogo } from '../branding/AckLogo.jsx';
import { ThemeSwitcher } from '../theme/ThemeSwitcher.jsx';
import { NAV_ITEMS, resolveActiveSection } from '../../utils/navigation.js';

const DESKTOP_BREAKPOINT = 1140;

function MenuIcon({ open }) {
  if (open) {
    return (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M18 6 6 18M6 6l12 12" />
      </svg>
    );
  }
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M4 7h16M4 12h16M4 17h16" />
    </svg>
  );
}

/**
 * Floating sticky glass navbar (C05 / FR-02).
 * Includes metallic ACK wordmark, active section indicator, integrated
 * three-mode ThemeSwitcher, responsive mobile menu with Escape-to-close,
 * focus trap while open, and focus restoration to the toggle control.
 */
export function FloatingNavbar() {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const isHome = pathname === '/';

  const [activeId, setActiveId] = useState(() =>
    pathname.startsWith('/projects') ? 'projects' : NAV_ITEMS[0].id
  );
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleRef = useRef(null);
  const panelRef = useRef(null);
  const firstMobileLinkRef = useRef(null);
  const restoreFocusRef = useRef(false);

  const closeMenu = useCallback((shouldRestoreFocus = true) => {
    restoreFocusRef.current = shouldRestoreFocus;
    setMenuOpen(false);
  }, []);

  const handleNavClick = useCallback(
    (event, itemId) => {
      setActiveId(itemId);
      if (menuOpen) closeMenu(false);

      if (!isHome) {
        event.preventDefault();
        navigate(`/#${itemId}`);
      }
    },
    [isHome, menuOpen, closeMenu, navigate]
  );

  // Sync active indicator when visiting /projects or /projects/:slug
  useEffect(() => {
    if (pathname.startsWith('/projects')) {
      setActiveId('projects');
    } else if (pathname === '/') {
      setActiveId(NAV_ITEMS[0].id);
    }
  }, [pathname]);

  // Track scroll position for glass compaction and active section indicator
  useEffect(() => {
    let rafId = 0;

    const updateNavState = () => {
      rafId = 0;
      const scrollY = window.scrollY || window.pageYOffset || 0;
      setScrolled(scrollY > 24);

      if (!isHome) return;

      const rects = NAV_ITEMS.map((item) => {
        const el = document.getElementById(item.id);
        if (!el) return null;
        const rect = el.getBoundingClientRect();
        return { id: item.id, top: rect.top, bottom: rect.bottom };
      }).filter(Boolean);

      if (rects.length > 0) {
        const nextActive = resolveActiveSection(rects, {
          scrollY,
          viewportHeight: window.innerHeight || 800,
          scrollHeight: document.documentElement.scrollHeight || 0,
          offset: window.innerWidth >= DESKTOP_BREAKPOINT ? 132 : 112,
        });
        setActiveId((prev) => (prev === nextActive ? prev : nextActive));
      }
    };

    const scheduleUpdate = () => {
      if (rafId === 0) {
        rafId = window.requestAnimationFrame(updateNavState);
      }
    };

    updateNavState();
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate, { passive: true });

    return () => {
      if (rafId !== 0) {
        window.cancelAnimationFrame(rafId);
      }
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
    };
  }, [isHome]);

  // Close mobile menu when crossing into desktop layout
  useEffect(() => {
    if (!menuOpen) return undefined;

    const handleResize = () => {
      if (window.innerWidth >= DESKTOP_BREAKPOINT) {
        closeMenu(false);
      }
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [menuOpen, closeMenu]);

  // Body scroll lock, Escape handling, initial focus, focus trap, and restoration
  useEffect(() => {
    if (!menuOpen) {
      if (restoreFocusRef.current) {
        restoreFocusRef.current = false;
        toggleRef.current?.focus();
      }
      return undefined;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    // Focus first link inside mobile panel on open
    const focusTimer = window.setTimeout(() => {
      firstMobileLinkRef.current?.focus();
    }, 0);

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        closeMenu(true);
        return;
      }

      if (event.key === 'Tab' && panelRef.current) {
        const focusables = [
          toggleRef.current,
          ...panelRef.current.querySelectorAll('a[href], button:not(:disabled)'),
        ].filter(Boolean);

        if (focusables.length === 0) return;

        // Exclude roving tabIndex="-1" radio items when calculating Tab boundary
        const tabbables = focusables.filter((el) => el.getAttribute('tabindex') !== '-1');
        if (tabbables.length === 0) return;

        const first = tabbables[0];
        const last = tabbables[tabbables.length - 1];

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [menuOpen, closeMenu]);

  return (
    <>
      <header
        className="floating-nav-wrap"
        data-scrolled={scrolled ? 'true' : 'false'}
      >
        <div className="floating-nav">
          <a
            href={isHome ? '#home' : '/#home'}
            className="floating-nav__brand"
            aria-label="ACK — Amruth C K, go to top"
            onClick={(event) => handleNavClick(event, 'home')}
          >
            <AckLogo size="md" decorative />
          </a>

          <nav className="floating-nav__links" aria-label="Primary navigation">
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <a
                  key={item.id}
                  href={isHome ? item.href : `/${item.href}`}
                  className="floating-nav__link"
                  aria-current={isActive ? 'location' : undefined}
                  onClick={(event) => handleNavClick(event, item.id)}
                >
                  <span className="floating-nav__link-text">{item.label}</span>
                  {isActive && (
                    <span className="floating-nav__indicator" aria-hidden="true" />
                  )}
                </a>
              );
            })}
          </nav>

          <div className="floating-nav__actions">
            <ThemeSwitcher className="floating-nav__theme" />
            <button
              ref={toggleRef}
              type="button"
              className="floating-nav__toggle"
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-panel"
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              onClick={() => {
                if (menuOpen) {
                  closeMenu(true);
                } else {
                  setMenuOpen(true);
                }
              }}
            >
              <MenuIcon open={menuOpen} />
            </button>
          </div>
        </div>
      </header>

      {menuOpen && (
        <div className="mobile-nav-root">
          <div
            className="mobile-nav-backdrop"
            aria-hidden="true"
            onClick={() => closeMenu(true)}
          />
          <div
            ref={panelRef}
            id="mobile-nav-panel"
            className="mobile-nav-panel"
            role="dialog"
            aria-modal="true"
            aria-label="Navigation menu"
          >
            <nav className="mobile-nav-panel__links" aria-label="Mobile navigation">
              {NAV_ITEMS.map((item, index) => {
                const isActive = activeId === item.id;
                return (
                  <a
                    key={item.id}
                    ref={index === 0 ? firstMobileLinkRef : undefined}
                    href={isHome ? item.href : `/${item.href}`}
                    className="mobile-nav-panel__link"
                    aria-current={isActive ? 'location' : undefined}
                    onClick={(event) => handleNavClick(event, item.id)}
                  >
                    <span>{item.label}</span>
                    {isActive && (
                      <span className="mobile-nav-panel__dot" aria-hidden="true" />
                    )}
                  </a>
                );
              })}
            </nav>

            <div className="mobile-nav-panel__divider" aria-hidden="true" />

            <div className="mobile-nav-panel__theme">
              <span className="mobile-nav-panel__theme-label">Theme</span>
              <ThemeSwitcher className="mobile-nav-panel__switcher" />
            </div>
          </div>
        </div>
      )}
    </>
  );
}
