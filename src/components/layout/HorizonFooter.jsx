import React from 'react';
import { useLocation, useNavigate } from 'react-router';
import { AckLogo } from '../branding/AckLogo.jsx';
import { Container, Link } from '../ui/index.js';
import { CONTACT_EMAIL, CONTACT_LINKS, getVerifiedLinks } from '../../data/links.js';
import { NAV_ITEMS } from '../../utils/navigation.js';
import { isSafeUrl } from '../../utils/url.js';

/**
 * Cinematic Horizon Footer — Option B (FR-12 / C18).
 * Features glowing blue horizon atmosphere, metallic ACK wordmark,
 * Amruth C K identity, verified email & social links, navigation shortcuts,
 * dynamic copyright year, and an accessible back-to-top control.
 */
export function HorizonFooter() {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const isHome = pathname === '/';
  const verifiedLinks = getVerifiedLinks(CONTACT_LINKS);
  const hasEmail = CONTACT_EMAIL.verified && isSafeUrl(CONTACT_EMAIL.url);
  const currentYear = new Date().getFullYear();

  const handleShortcutClick = (event, itemId) => {
    if (!isHome) {
      event.preventDefault();
      navigate(`/#${itemId}`);
    }
  };

  const handleBackToTop = () => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!isHome) {
      navigate('/#home');
      return;
    }

    window.scrollTo({
      top: 0,
      behavior: prefersReduced ? 'auto' : 'smooth',
    });
  };

  return (
    <footer className="horizon-footer">
      <div className="horizon-footer__glow" aria-hidden="true" />
      <div className="horizon-footer__arc" aria-hidden="true" />

      <Container className="horizon-footer__inner">
        <div className="horizon-footer__top">
          <div className="horizon-footer__brand">
            <AckLogo size="md" />
            <p className="horizon-footer__identity">
              <strong>Amruth C K</strong> · Artificial Intelligence &amp; Machine Learning
              Engineering Student
            </p>
          </div>

          <nav className="horizon-footer__nav" aria-label="Footer navigation">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={isHome ? item.href : `/${item.href}`}
                className="horizon-footer__nav-link"
                onClick={(event) => handleShortcutClick(event, item.id)}
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="horizon-footer__bottom">
          <p className="horizon-footer__copyright">
            © {currentYear} Amruth C K. All rights reserved.
          </p>

          <div className="horizon-footer__actions">
            {hasEmail && (
              <Link href={CONTACT_EMAIL.url} className="horizon-footer__social">
                Email
              </Link>
            )}
            {verifiedLinks.map((link) => (
              <Link key={link.id} href={link.url} className="horizon-footer__social">
                {link.label} ↗
              </Link>
            ))}

            <button
              type="button"
              className="horizon-footer__top-btn"
              onClick={handleBackToTop}
            >
              Back to top ↑
            </button>
          </div>
        </div>
      </Container>
    </footer>
  );
}
