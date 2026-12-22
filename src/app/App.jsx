import React, { Suspense, lazy, useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router';
import { ThemeProvider } from '../components/theme/ThemeProvider.jsx';
import { FloatingNavbar } from '../components/layout/FloatingNavbar.jsx';
import { HorizonFooter } from '../components/layout/HorizonFooter.jsx';
import { Container } from '../components/ui/index.js';
import { HomePage } from '../pages/HomePage.jsx';
import { getProjectBySlug } from '../data/projects.js';
import { getRouteMeta } from '../utils/seo.js';

const ProjectsPage = lazy(() =>
  import('../pages/ProjectsPage.jsx').then((m) => ({ default: m.ProjectsPage }))
);
const ProjectDetailPage = lazy(() =>
  import('../pages/ProjectDetailPage.jsx').then((m) => ({ default: m.ProjectDetailPage }))
);
const ResumePage = lazy(() =>
  import('../pages/ResumePage.jsx').then((m) => ({ default: m.ResumePage }))
);
const NotFoundPage = lazy(() =>
  import('../pages/NotFoundPage.jsx').then((m) => ({ default: m.NotFoundPage }))
);

function upsertMetaTag(name, content) {
  let tag = document.head.querySelector(`meta[name="${name}"]`);
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute('name', name);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
}

function syncCanonicalTag(canonicalUrl) {
  const existing = document.head.querySelector('link[rel="canonical"]');
  if (!canonicalUrl) {
    if (existing) {
      existing.remove();
    }
    return;
  }

  const link = existing || document.createElement('link');
  link.setAttribute('rel', 'canonical');
  link.setAttribute('href', canonicalUrl);
  if (!existing) {
    document.head.appendChild(link);
  }
}

function RouteMetadata() {
  const { pathname } = useLocation();

  useEffect(() => {
    const siteUrl = import.meta.env.VITE_SITE_URL || '';
    const meta = getRouteMeta(pathname, getProjectBySlug, siteUrl);
    document.title = meta.title;
    upsertMetaTag('description', meta.description);
    upsertMetaTag('robots', meta.robots);
    syncCanonicalTag(meta.canonical);
  }, [pathname]);

  return null;
}

function ScrollManager() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const targetId = hash.slice(1);
      const timer = window.setTimeout(() => {
        document.getElementById(targetId)?.scrollIntoView({ behavior: 'instant' });
      }, 0);
      return () => window.clearTimeout(timer);
    }
    window.scrollTo({ top: 0, behavior: 'instant' });
    return undefined;
  }, [pathname, hash]);

  return null;
}

export function App() {
  return (
    <BrowserRouter>
      <ThemeProvider>
        <RouteMetadata />
        <ScrollManager />
        <a className="skip-link" href="#main-content">
          Skip to main content
        </a>

        <FloatingNavbar />

        <main id="main-content">
          <Suspense
            fallback={
              <Container style={{ paddingBlock: 'var(--space-16)' }}>
                <p>Loading…</p>
              </Container>
            }
          >
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/projects" element={<ProjectsPage />} />
              <Route path="/projects/:slug" element={<ProjectDetailPage />} />
              <Route path="/resume" element={<ResumePage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </Suspense>
        </main>

        <HorizonFooter />
      </ThemeProvider>
    </BrowserRouter>
  );
}
