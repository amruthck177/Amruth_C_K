const DEFAULT_DESCRIPTION =
  'Professional portfolio of Amruth C K — AI & Machine Learning engineering student building practical web applications and intelligent systems.';

/**
 * Validates an explicitly configured production site URL.
 * Returns the normalized https:// origin (no trailing slash) or null if unset/invalid.
 */
export function validateSiteUrl(rawUrl) {
  if (typeof rawUrl !== 'string') {
    return null;
  }

  const trimmed = rawUrl.trim();
  if (!trimmed || /\\|\s/.test(trimmed)) {
    return null;
  }

  let parsed;
  try {
    parsed = new URL(trimmed);
  } catch {
    return null;
  }

  if (parsed.protocol !== 'https:') {
    return null;
  }
  if (!parsed.hostname || parsed.username || parsed.password) {
    return null;
  }
  if (parsed.search || parsed.hash || parsed.pathname !== '/') {
    return null;
  }

  return parsed.origin;
}

/**
 * Returns the list of indexable route paths for sitemap generation.
 */
export function getSitemapPaths(projects = []) {
  const staticPaths = ['/', '/projects', '/resume'];
  const projectPaths = Array.isArray(projects)
    ? projects
        .filter((project) => project && typeof project.slug === 'string' && project.slug.trim())
        .map((project) => `/projects/${project.slug.trim()}`)
    : [];

  return [...staticPaths, ...projectPaths];
}

function escapeXml(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&apos;');
}

/**
 * Generates sitemap.xml content for a validated production origin, or null if invalid.
 */
export function generateSitemapXml(siteUrl, paths = []) {
  const origin = validateSiteUrl(siteUrl);
  if (!origin) {
    return null;
  }

  const urls = paths
    .map((routePath) => {
      const normalizedPath = routePath.startsWith('/') ? routePath : `/${routePath}`;
      return `  <url>\n    <loc>${escapeXml(`${origin}${normalizedPath}`)}</loc>\n  </url>`;
    })
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
}

/**
 * Resolves route-specific title, description, robots directive, and optional canonical URL.
 */
export function getRouteMeta(pathname, getProjectBySlug, siteUrl = '') {
  const normalizedPath = typeof pathname === 'string' && pathname ? pathname : '/';
  const origin = validateSiteUrl(siteUrl);

  if (normalizedPath === '/') {
    return {
      title: 'ACK | Amruth C K — Portfolio',
      description: DEFAULT_DESCRIPTION,
      robots: 'index, follow',
      canonical: origin ? `${origin}/` : null,
    };
  }

  if (normalizedPath === '/projects') {
    return {
      title: 'Projects | ACK — Amruth C K',
      description:
        'Selected engineering projects and technical case studies by Amruth C K, including AgentGuard 2.0, SlotSync, CampusRedressal, LinkGuard, and AI Resume Analyzer.',
      robots: 'index, follow',
      canonical: origin ? `${origin}/projects` : null,
    };
  }

  if (normalizedPath.startsWith('/projects/')) {
    const slug = normalizedPath.slice('/projects/'.length);
    const project = typeof getProjectBySlug === 'function' ? getProjectBySlug(slug) : null;

    if (project) {
      return {
        title: `${project.title} | Case Study — ACK`,
        description: project.summary || project.tagline || DEFAULT_DESCRIPTION,
        robots: 'index, follow',
        canonical: origin ? `${origin}/projects/${project.slug}` : null,
      };
    }

    return {
      title: 'Case Study Not Found | ACK',
      description: 'The requested project case study could not be found.',
      robots: 'noindex, nofollow',
      canonical: null,
    };
  }

  if (normalizedPath === '/resume') {
    return {
      title: 'Resume | ACK — Amruth C K',
      description:
        'View and download the public resume of Amruth C K — B.Tech Artificial Intelligence and Machine Learning student.',
      robots: 'index, follow',
      canonical: origin ? `${origin}/resume` : null,
    };
  }

  return {
    title: 'Page Not Found | ACK',
    description: 'The requested page could not be found.',
    robots: 'noindex, nofollow',
    canonical: null,
  };
}
