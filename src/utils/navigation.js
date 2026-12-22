/**
 * Active navigation sections currently implemented in the portfolio.
 * Journey and Credentials are included now that Stage 7 sections exist.
 */
export const NAV_ITEMS = Object.freeze([
  Object.freeze({ id: 'home', label: 'Home', href: '#home' }),
  Object.freeze({ id: 'about', label: 'About', href: '#about' }),
  Object.freeze({ id: 'skills', label: 'Skills', href: '#skills' }),
  Object.freeze({ id: 'projects', label: 'Projects', href: '#projects' }),
  Object.freeze({ id: 'services', label: 'Services', href: '#services' }),
  Object.freeze({ id: 'journey', label: 'Journey', href: '#journey' }),
  Object.freeze({ id: 'credentials', label: 'Credentials', href: '#credentials' }),
  Object.freeze({ id: 'contact', label: 'Contact', href: '#contact' }),
]);

/**
 * Resolves the active section ID purely from section bounding rectangles.
 * Ensures the top section is active near scroll 0, the final section is
 * active when scrolled to the bottom of the document, and otherwise selects
 * the last section whose top has crossed the anchor reading line.
 *
 * @param {Array<{ id: string, top: number, bottom: number }>} rects
 * @param {{ scrollY: number, viewportHeight: number, scrollHeight: number, offset?: number }} metrics
 * @returns {string}
 */
export function resolveActiveSection(rects, metrics) {
  if (!Array.isArray(rects) || rects.length === 0) {
    return 'home';
  }

  const { scrollY = 0, viewportHeight = 800, scrollHeight = 0, offset = 128 } = metrics ?? {};

  // Very top of the document always highlights the first section
  if (scrollY <= 16) {
    return rects[0].id;
  }

  // Near the bottom of the document, highlight the final section even if short
  if (scrollHeight > 0 && scrollY + viewportHeight >= scrollHeight - 24) {
    return rects[rects.length - 1].id;
  }

  // Choose the last section whose top edge has passed the reading threshold
  let active = rects[0].id;
  for (const rect of rects) {
    if (rect.top <= offset + 24) {
      active = rect.id;
    }
  }
  return active;
}
